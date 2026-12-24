/**
 * WODA 4.0 on ONCE 4.0 — Main IDE Controller
 */

import { STARTER_WORKSPACES, UCP_STORE_CATALOG } from './templates.js';
import { detectLanguage, highlightCode, analyzeFilesLocally, escapeHtml } from './highlight.js';
import { OrganismStudio } from './organismStudio.js';
import { runOmniMind } from './omniMind.js';
import { ForgeUIController } from './forgeUI.js';
import { AyaUIController } from './ayaUI.js';

const state = {
  workspaces: STARTER_WORKSPACES.map((w) => structuredClone(w)),
  activeWorkspaceId: STARTER_WORKSPACES[0].id,
  files: structuredClone(STARTER_WORKSPACES[0].files),
  openTabs: Object.keys(STARTER_WORKSPACES[0].files).slice(0, 3),
  activeFile: 'index.html',
  snapshots: [],
  logs: [],
  layout: 'organism',
  theme: localStorage.getItem('woda4_theme') || 'dark',
  bridgeConfig: { provider: 'native', model: '', apiKey: '', endpoint: '' },
  messages: [],
};

const $ = (id) => document.getElementById(id);

let organismStudio;
let forgeUI;
let ayaUI;
let previewTimer = null;

function getActiveWorkspaceMeta() {
  return state.workspaces.find((w) => w.id === state.activeWorkspaceId) || state.workspaces[0];
}

function replaceWorkspaceFiles(newFiles, reason) {
  state.files = structuredClone(newFiles);
  const keys = Object.keys(state.files);
  state.openTabs = keys.slice(0, 3);
  state.activeFile = keys[0] || '';
  renderFileTree();
  renderTabs();
  syncEditorContent();
  renderOnceObjectList();
  renderPropertyEditor();
  renderPreview();
  runAudit();
  organismStudio?.rebuild(state.files);
  if (reason) toast(reason);
}

function init() {
  applyTheme(state.theme);
  // Keep Explorer cleanly tucked away in Organism mode for Apple-like calm focus (1-click toggle on rail)
  $('sidebar-panel')?.classList.add('collapsed');

  organismStudio = new OrganismStudio(
    {
      svg: $('organism-svg'),
      inspector: $('organism-inspector'),
      presenceBar: $('organism-presence'),
      flowBar: $('organism-flows'),
      statsEl: $('organism-stats'),
    },
    {
      getFiles: () => state.files,
      onUpdateObject: (file, newJson, key, val) => {
        state.files[file] = newJson;
        if (key === 'accentColor' && state.files['styles.css']) {
          state.files['styles.css'] = state.files['styles.css'].replace(/--accent:\s*[^;]+;/, `--accent: ${val};`);
        }
        if (key === 'title' && state.files['index.html'] && file === Object.keys(state.files).find((f) => f.endsWith('.ucp.json'))) {
          state.files['index.html'] = state.files['index.html'].replace(/(<h1[^>]*id="app-title"[^>]*>)([\s\S]*?)(<\/h1>)/, `$1${val}$3`);
        }
        if (state.activeFile === file) syncEditorContent();
        schedulePreview();
        renderPropertyEditor();
      },
      onOpenCode: (file) => {
        $('sidebar-panel')?.classList.remove('collapsed');
        openFile(file);
        setLayout('split');
      },
      onPulseObject: (node) => {
        addConsoleLog('once', `[organism:pulse] ${node.title} (${node.owner}) pulsed the ONCE 4.0 bus.`);
        toast(`Pulsed ${node.title}`);
      },
      onTriggerFlow: (flow) => {
        addConsoleLog('once', `[${flow.topic}] Simulated live flow: ${flow.label}`);
        toast(`Flow active: ${flow.label}`);
      },
      onPerspectiveChange: (p) => {
        addConsoleLog('once', `[co-create] Active perspective switched to ${p.name}`);
        toast(`Now building as ${p.name}`);
      },
      onQuickCommit: async (message, author) => {
        try {
          const didTag = ayaUI?.getDid ? ` [${ayaUI.getDid().slice(0, 18)}…]` : '';
          const c = await forgeUI.forge.commit(state.files, message, `${author}${didTag}`);
          forgeUI.refresh();
          addConsoleLog('once', `[forge:commit] SHA-256 ${c.hash} by ${author}: ${c.message}`);
          toast(`Committed ${c.hash} as ${author}`);
        } catch (err) {
          toast(err.message);
        }
      },
      onToast: (msg) => toast(msg),
    }
  );

  forgeUI = new ForgeUIController({
    getFiles: () => state.files,
    onReplaceFiles: (files, msg) => replaceWorkspaceFiles(files, msg),
    onOpenFile: (file) => { openFile(file); setLayout('split'); },
    onOpenForgeMode: () => setLayout('forge'),
    onSwitchLayout: (m) => setLayout(m),
    onLog: (lvl, msg) => addConsoleLog(lvl, msg),
    onToast: (msg) => toast(msg),
  });

  ayaUI = new AyaUIController({
    getWorkspaces: () => state.workspaces,
    getActiveWorkspace: () => getActiveWorkspaceMeta(),
    getFiles: () => state.files,
    onSelectWorkspace: (wsId) => {
      switchWorkspace(wsId);
      $('workspace-select').value = wsId;
    },
    onSwitchLayout: (m) => setLayout(m),
    onLog: (lvl, msg) => addConsoleLog(lvl, msg),
    onToast: (msg) => toast(msg),
  });

  renderWorkspaceSelect();
  renderFileTree();
  renderTabs();
  syncEditorContent();
  renderUcpStore();
  renderOnceObjectList();
  renderPropertyEditor();
  captureSnapshot('Initial Web4 Boot');
  bindEvents();
  seedWelcomeMessage();
  runAudit();
  renderPreview();

  // Deep-link support (?workspace=<id>&mode=<organism|aya|forge|split|preview>&aya=aya://...)
  const params = new URLSearchParams(window.location.search);
  const wsParam = params.get('workspace');
  if (wsParam && state.workspaces.some((w) => w.id === wsParam)) {
    switchWorkspace(wsParam);
    $('workspace-select').value = wsParam;
  } else {
    organismStudio.setWorkspace(getActiveWorkspaceMeta(), state.files);
  }
  forgeUI.init(state.activeWorkspaceId, state.files);
  ayaUI.init().then(() => {
    const ayaParam = params.get('aya');
    if (ayaParam) {
      ayaUI.resolveAndNavigate(ayaParam, true);
    }
  });

  const rawMode = params.get('mode');
  const modeParam = rawMode === 'graph' ? 'organism' : rawMode;
  if (modeParam && ['organism', 'aya', 'code', 'split', 'forge', 'preview'].includes(modeParam)) {
    setLayout(modeParam);
  } else {
    setLayout('organism');
  }
}

/* ==========================================================================
   THEMING & LAYOUT
   ========================================================================== */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('woda4_theme', theme);
}

function setLayout(mode) {
  const normalized = mode === 'graph' ? 'organism' : mode;
  state.layout = normalized;
  $('woda-app').setAttribute('data-layout', normalized);
  document.querySelectorAll('.mode-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mode === normalized);
  });
  if (normalized === 'organism') {
    requestAnimationFrame(() => organismStudio?.rebuild(state.files));
  } else if (normalized === 'aya') {
    ayaUI?.render();
  } else if (normalized === 'forge') {
    forgeUI?.refresh();
  } else if (normalized === 'split' || normalized === 'code') {
    $('sidebar-panel')?.classList.remove('collapsed');
  }
}

/* ==========================================================================
   WORKSPACES & FILES
   ========================================================================== */
function renderWorkspaceSelect() {
  const sel = $('workspace-select');
  sel.innerHTML = state.workspaces
    .map((w) => `<option value="${w.id}" ${w.id === state.activeWorkspaceId ? 'selected' : ''}>${escapeHtml(w.name)}</option>`)
    .join('');
}

function switchWorkspace(wsId) {
  const ws = state.workspaces.find((w) => w.id === wsId);
  if (!ws) return;
  state.activeWorkspaceId = ws.id;
  state.files = structuredClone(ws.files);
  const keys = Object.keys(state.files);
  state.openTabs = keys.slice(0, 3);
  state.activeFile = keys[0];
  renderFileTree();
  renderTabs();
  syncEditorContent();
  renderOnceObjectList();
  renderPropertyEditor();
  captureSnapshot(`Loaded ${ws.name}`);
  runAudit();
  renderPreview();
  organismStudio?.setWorkspace(ws, state.files);
  forgeUI?.switchWorkspace(ws.id, state.files);
  toast(`Opened ${ws.name}`);
}

function renderFileTree() {
  const tree = $('file-tree');
  const filenames = Object.keys(state.files).sort((a, b) => {
    const score = (n) => (n === 'index.html' ? 0 : n.endsWith('.ucp.json') ? 1 : 2);
    return score(a) - score(b) || a.localeCompare(b);
  });

  tree.innerHTML = filenames.map((name) => {
    const lang = detectLanguage(name);
    return `
      <div class="file-item ${name === state.activeFile ? 'active' : ''}" data-file="${escapeHtml(name)}" role="treeitem">
        <div class="file-item-left">
          <span class="file-ext ${lang.cls}">${lang.badge}</span>
          <span class="file-name">${escapeHtml(name)}</span>
        </div>
        ${name !== 'index.html' ? `<button class="file-del" data-del="${escapeHtml(name)}" title="Delete ${escapeHtml(name)}" type="button">✕</button>` : ''}
      </div>`;
  }).join('');

  tree.querySelectorAll('.file-item').forEach((row) => {
    row.addEventListener('click', (e) => {
      if (e.target.closest('.file-del')) return;
      openFile(row.dataset.file);
    });
  });

  tree.querySelectorAll('.file-del').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = btn.dataset.del;
      delete state.files[target];
      state.openTabs = state.openTabs.filter((t) => t !== target);
      if (state.activeFile === target) state.activeFile = Object.keys(state.files)[0] || '';
      renderFileTree();
      renderTabs();
      syncEditorContent();
      renderOnceObjectList();
      schedulePreview();
      toast(`Deleted ${target}`);
    });
  });
}

function openFile(name) {
  if (!state.files[name]) return;
  if (!state.openTabs.includes(name)) state.openTabs.push(name);
  state.activeFile = name;
  renderFileTree();
  renderTabs();
  syncEditorContent();
}

function renderTabs() {
  const strip = $('editor-tabs');
  strip.innerHTML = state.openTabs.map((name) => {
    const lang = detectLanguage(name);
    return `
      <div class="editor-tab ${name === state.activeFile ? 'active' : ''}" data-tab="${escapeHtml(name)}" role="tab">
        <span class="file-ext ${lang.cls}">${lang.badge}</span>
        <span>${escapeHtml(name)}</span>
        ${state.openTabs.length > 1 ? `<button class="tab-close" data-close-tab="${escapeHtml(name)}" type="button" aria-label="Close ${escapeHtml(name)}">✕</button>` : ''}
      </div>`;
  }).join('');

  strip.querySelectorAll('.editor-tab').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('.tab-close')) return;
      openFile(el.dataset.tab);
    });
  });
  strip.querySelectorAll('.tab-close').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const t = btn.dataset.closeTab;
      state.openTabs = state.openTabs.filter((x) => x !== t);
      if (state.activeFile === t) state.activeFile = state.openTabs[state.openTabs.length - 1] || Object.keys(state.files)[0];
      renderTabs();
      renderFileTree();
      syncEditorContent();
    });
  });
}

/* ==========================================================================
   CODE EDITOR + LIVE SYNTAX HIGHLIGHTING
   ========================================================================== */
function syncEditorContent() {
  const input = $('code-input');
  const code = state.files[state.activeFile] ?? '';
  input.value = code;
  updateHighlight();
  updateEditorStatus();
}

function updateHighlight() {
  const code = $('code-input').value;
  $('code-highlight-inner').innerHTML = highlightCode(code, state.activeFile) + '\n';
  const lines = code.split('\n').length;
  $('line-gutter').textContent = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
  $('status-lines').textContent = `${lines} lines`;
}

function updateEditorStatus() {
  const input = $('code-input');
  const lang = detectLanguage(state.activeFile);
  $('status-lang').textContent = lang.label;
  const before = input.value.slice(0, input.selectionStart || 0).split('\n');
  $('status-cursor').textContent = `Ln ${before.length}, Col ${before[before.length - 1].length + 1}`;
}

/* ==========================================================================
   LIVE SANDBOXED PREVIEW + ONCE 4.0 MICROKERNEL RUNTIME
   ========================================================================== */
function schedulePreview() {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(() => {
    renderPreview();
    runAudit();
    forgeUI?.refresh();
    organismStudio?.rebuild(state.files);
  }, 260);
}

function buildRuntimeBundle() {
  let html = state.files['index.html'] || '<!DOCTYPE html><html><body><p>Create index.html to render.</p></body></html>';

  // Inline local stylesheets
  html = html.replace(/<link[^>]+href=["']([^"']+)["'][^>]*>/gi, (match, href) => {
    if (state.files[href]) {
      return `<style data-woda-file="${href}">\n${state.files[href]}\n</style>`;
    }
    return match;
  });

  // Inline local scripts
  html = html.replace(/<script[^>]+src=["']([^"']+)["'][^>]*><\/script>/gi, (match, src) => {
    if (state.files[src]) {
      return `<script data-woda-file="${src}">\n${state.files[src]}\n<\/script>`;
    }
    return match;
  });

  // Inject ONCE 4.0 Microkernel + Console Telemetry Bridge
  const onceRuntime = `<script>
(function(){
  const listeners = new Map();
  const anyListeners = new Set();
  function send(level, args) {
    try { parent.postMessage({ source: 'woda4-preview', level, args: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)) }, '*'); } catch {}
  }
  window.ONCE = {
    version: '4.0.0',
    on(topic, fn) {
      if (!listeners.has(topic)) listeners.set(topic, new Set());
      listeners.get(topic).add(fn);
    },
    onAny(fn) { anyListeners.add(fn); },
    emit(topic, payload) {
      send('once', ['[' + topic + ']', payload ?? '']);
      (listeners.get(topic) || []).forEach(fn => { try { fn(payload); } catch(e) { console.error(e); } });
      anyListeners.forEach(fn => { try { fn(topic, payload); } catch(e) { console.error(e); } });
    }
  };
  ['log','warn','error'].forEach(lvl => {
    const orig = console[lvl].bind(console);
    console[lvl] = (...a) => { send(lvl, a); orig(...a); };
  });
  window.addEventListener('error', (e) => send('error', [e.message + ' (line ' + e.lineno + ')']));
})();
<\/script>`;

  if (html.includes('<head>')) {
    html = html.replace('<head>', '<head>\n' + onceRuntime);
  } else {
    html = onceRuntime + html;
  }
  return html;
}

function renderPreview() {
  const frame = $('preview-frame');
  frame.srcdoc = buildRuntimeBundle();
  $('preview-url').textContent = `aya://wodaonce.web.app/${state.activeWorkspaceId}`;
}

/* ==========================================================================
   SIDEBAR VIEWS: ONCE OBJECTS, UCP STORE, SNAPSHOTS, AUDIT
   ========================================================================== */
function renderOnceObjectList() {
  const list = $('once-object-list');
  const ucpFiles = Object.keys(state.files).filter((f) => f.endsWith('.ucp.json'));
  if (!ucpFiles.length) {
    list.innerHTML = '<div class="mini-card"><div class="mini-card-meta">No .ucp.json objects yet. Spawn one or install from the UCP Registry.</div></div>';
    return;
  }
  list.innerHTML = ucpFiles.map((file) => {
    let meta = {};
    try { meta = JSON.parse(state.files[file]); } catch { meta = {}; }
    return `
      <div class="mini-card" data-open-ucp="${escapeHtml(file)}" style="cursor:pointer;">
        <div class="mini-card-head">
          <span class="mini-card-title">${escapeHtml(meta.title || file)}</span>
          <span class="tag-pill">${escapeHtml(meta.type || 'UCP')}</span>
        </div>
        <div class="mini-card-meta">${escapeHtml(meta.id || file)}</div>
      </div>`;
  }).join('');

  list.querySelectorAll('[data-open-ucp]').forEach((el) => {
    el.addEventListener('click', () => openFile(el.dataset.openUcp));
  });
}

function renderUcpStore() {
  const list = $('ucp-store-list');
  list.innerHTML = UCP_STORE_CATALOG.map((item) => {
    const installed = Boolean(state.files[`${item.id}.ucp.json`]);
    return `
      <div class="mini-card">
        <div class="mini-card-head">
          <span class="mini-card-title">${escapeHtml(item.title)}</span>
          <span class="tag-pill">${escapeHtml(item.category)}</span>
        </div>
        <div class="mini-card-meta" style="margin-bottom:8px;">${escapeHtml(item.description)}</div>
        <button class="btn-mini ${installed ? '' : 'btn-mini-primary'}" data-install="${item.id}" type="button">
          ${installed ? 'Installed ✓' : '+ Install into ONCE'}
        </button>
      </div>`;
  }).join('');

  list.querySelectorAll('[data-install]').forEach((btn) => {
    btn.addEventListener('click', () => installUcpComponent(btn.dataset.install));
  });
}

function installUcpComponent(id) {
  const item = UCP_STORE_CATALOG.find((c) => c.id === id);
  if (!item) return;
  const ucpFile = `${item.id}.ucp.json`;
  const jsFile = `${item.id}.js`;
  state.files[ucpFile] = JSON.stringify(item.manifest, null, 2);
  state.files[jsFile] = item.code;
  if (state.files['index.html'] && !state.files['index.html'].includes(jsFile)) {
    state.files['index.html'] = state.files['index.html'].replace(
      '</body>',
      `  <script src="${jsFile}"></script>\n</body>`
    );
  }
  renderFileTree();
  renderOnceObjectList();
  renderUcpStore();
  renderPropertyEditor();
  openFile(ucpFile);
  renderPreview();
  organismStudio?.rebuild(state.files);
  forgeUI?.refresh();
  addConsoleLog('once', `Installed Web4 UCP component ${item.title} into ONCE 4.0 bus.`);
  toast(`Installed ${item.title}`);
}

function captureSnapshot(label) {
  const snap = {
    id: 'snap_' + Date.now().toString(36),
    label: label || `Snapshot #${state.snapshots.length + 1}`,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    fileCount: Object.keys(state.files).length,
    files: structuredClone(state.files),
  };
  state.snapshots.unshift(snap);
  if (state.snapshots.length > 20) state.snapshots.pop();
  renderSnapshots();
}

function renderSnapshots() {
  const list = $('snapshot-list');
  list.innerHTML = state.snapshots.map((s) => `
    <div class="mini-card">
      <div class="mini-card-head">
        <span class="mini-card-title">${escapeHtml(s.label)}</span>
        <span class="mini-card-meta">${s.time}</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
        <span class="mini-card-meta">${s.fileCount} files</span>
        <button class="btn-mini" data-restore="${s.id}" type="button">Restore</button>
      </div>
    </div>
  `).join('');

  list.querySelectorAll('[data-restore]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const snap = state.snapshots.find((s) => s.id === btn.dataset.restore);
      if (!snap) return;
      state.files = structuredClone(snap.files);
      state.activeFile = Object.keys(state.files)[0];
      state.openTabs = Object.keys(state.files).slice(0, 3);
      renderFileTree();
      renderTabs();
      syncEditorContent();
      renderOnceObjectList();
      renderPropertyEditor();
      renderPreview();
      toast(`Restored "${snap.label}"`);
    });
  });
}

function runAudit() {
  const report = analyzeFilesLocally(state.files);

  const badge = $('diag-badge');
  const errCount = report.diagnostics.filter((d) => d.severity === 'error').length;
  badge.textContent = String(report.diagnostics.length);
  badge.classList.toggle('hidden', report.diagnostics.length === 0);

  const syn = $('status-syntax');
  syn.textContent = errCount ? `${errCount} Syntax Error${errCount > 1 ? 's' : ''}` : `Integrity ${report.score}/100`;
  syn.className = errCount ? 'status-err' : 'status-ok';

  $('audit-score-card').innerHTML = `
    <div>
      <div class="sidebar-title">Integrity Score</div>
      <div class="mini-card-meta">${report.totalFiles} files • ${report.componentCount} UCP objects</div>
    </div>
    <div class="score-num">${report.score}</div>
  `;

  $('diagnostics-list').innerHTML = report.diagnostics.length
    ? report.diagnostics.map((d) => `
      <div class="mini-card" style="cursor:pointer;" data-diag-file="${escapeHtml(d.file)}">
        <div class="mini-card-head">
          <span class="mini-card-title">${escapeHtml(d.file)}:${d.line}</span>
          <span class="tag-pill">${escapeHtml(d.severity)}</span>
        </div>
        <div class="mini-card-meta">${escapeHtml(d.message)}</div>
      </div>`).join('')
    : '<div class="mini-card"><div class="mini-card-meta">All Web4 files and UCP manifests pass static verification.</div></div>';

  $('diagnostics-list').querySelectorAll('[data-diag-file]').forEach((el) => {
    el.addEventListener('click', () => openFile(el.dataset.diagFile));
  });
}

/* ==========================================================================
   BOTTOM DRAWER: CONSOLE, SUPERKERNEL SHELL, TWO-WAY PROPERTY EDITOR
   ========================================================================== */
function addConsoleLog(level, message) {
  const ts = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  state.logs.push({ ts, level, message });
  if (state.logs.length > 150) state.logs.shift();
  $('console-count').textContent = String(state.logs.length);
  const out = $('console-output');
  const row = document.createElement('div');
  row.className = 'log-row';
  row.innerHTML = `<span class="log-ts">${ts}</span><span class="log-lvl lvl-${level}">${level}</span><span class="log-msg">${escapeHtml(message)}</span>`;
  out.appendChild(row);
  out.scrollTop = out.scrollHeight;
  if (level === 'once' && state.layout === 'organism') organismStudio?.pulseAll();
}

function runShellCommand(cmd) {
  const out = $('terminal-output');
  const print = (text) => {
    const div = document.createElement('div');
    div.style.marginBottom = '4px';
    div.textContent = text;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  };
  print(`once@woda4:~$ ${cmd}`);
  const [bin, ...args] = cmd.trim().split(/\s+/);
  switch (bin) {
    case 'help':
      print('Commands: ls, cat <file>, once status, once emit <topic> <data>, ucp list, ai audit, snapshot <name>, export, clear');
      break;
    case 'ls':
      print(Object.keys(state.files).join('   '));
      break;
    case 'cat':
      print(state.files[args[0]] ? state.files[args[0]].slice(0, 400) : `File not found: ${args[0] || ''}`);
      break;
    case 'once':
      if (args[0] === 'status') {
        const ucp = Object.keys(state.files).filter((f) => f.endsWith('.ucp.json')).length;
        print(`ONCE 4.0 Superkernel ONLINE • ${Object.keys(state.files).length} files • ${ucp} mounted UCP objects`);
      } else if (args[0] === 'emit') {
        addConsoleLog('once', `[${args[1] || 'manual:pulse'}] ${args.slice(2).join(' ') || 'ok'}`);
        print(`Emitted ONCE event "${args[1] || 'manual:pulse'}".`);
      } else {
        print('Usage: once status | once emit <topic> <payload>');
      }
      break;
    case 'ucp':
      print(Object.keys(state.files).filter((f) => f.endsWith('.ucp.json')).join('\n') || 'No UCP manifests.');
      break;
    case 'ai':
      runAudit().then(() => print('Static audit completed. Open Diagnostics rail to review.'));
      break;
    case 'snapshot':
      captureSnapshot(args.join(' ') || 'CLI Snapshot');
      print('Time-Travel snapshot captured.');
      break;
    case 'export':
      exportStandaloneHtml();
      print('Exported standalone Web4 HTML bundle.');
      break;
    case 'clear':
      out.innerHTML = '';
      break;
    default:
      print(`Unknown command "${bin}". Type "help" for available Superkernel commands.`);
  }
}

function renderPropertyEditor() {
  const grid = $('property-editor-grid');
  const css = state.files['styles.css'] || '';
  const extractVar = (name, fallback) => {
    const m = css.match(new RegExp(`${name}:\\s*([^;]+);`));
    return m ? m[1].trim() : fallback;
  };
  const accent = extractVar('--accent', '#0ea5e9');
  const bg = extractVar('--bg', '#0b111a');
  const radius = parseInt(extractVar('--radius', '12px'), 10) || 12;
  const titleMatch = (state.files['index.html'] || '').match(/<h1[^>]*id="app-title"[^>]*>([\s\S]*?)<\/h1>/);
  const appTitle = titleMatch ? titleMatch[1].trim() : 'WODA Web4 App';

  grid.innerHTML = `
    <div class="prop-card">
      <label>App Headline <span>#app-title</span></label>
      <input id="prop-title" type="text" value="${escapeHtml(appTitle)}" />
    </div>
    <div class="prop-card">
      <label>Primary Accent <span>--accent</span></label>
      <input id="prop-accent" type="color" value="${accent.startsWith('#') ? accent : '#0ea5e9'}" />
    </div>
    <div class="prop-card">
      <label>Canvas Background <span>--bg</span></label>
      <input id="prop-bg" type="color" value="${bg.startsWith('#') ? bg : '#0b111a'}" />
    </div>
    <div class="prop-card">
      <label>Corner Radius <span id="prop-rad-val">${radius}px</span></label>
      <input id="prop-radius" type="range" min="0" max="24" value="${radius}" />
    </div>
  `;

  $('prop-title').addEventListener('input', (e) => {
    if (!state.files['index.html']) return;
    state.files['index.html'] = state.files['index.html'].replace(
      /(<h1[^>]*id="app-title"[^>]*>)([\s\S]*?)(<\/h1>)/,
      `$1${e.target.value}$3`
    );
    if (state.activeFile === 'index.html') syncEditorContent();
    schedulePreview();
  });

  const updateCssToken = (token, value) => {
    if (!state.files['styles.css']) return;
    if (new RegExp(`${token}:`).test(state.files['styles.css'])) {
      state.files['styles.css'] = state.files['styles.css'].replace(new RegExp(`${token}:\\s*[^;]+;`), `${token}: ${value};`);
    }
    if (state.activeFile === 'styles.css') syncEditorContent();
    schedulePreview();
  };

  $('prop-accent').addEventListener('input', (e) => updateCssToken('--accent', e.target.value));
  $('prop-bg').addEventListener('input', (e) => updateCssToken('--bg', e.target.value));
  $('prop-radius').addEventListener('input', (e) => {
    $('prop-rad-val').textContent = `${e.target.value}px`;
    updateCssToken('--radius', `${e.target.value}px`);
  });
}

/* ==========================================================================
   WODA OMNI-MIND SUPER INTELLIGENCE UI
   ========================================================================== */
function seedWelcomeMessage() {
  appendAiMessage({
    council: {
      architect: 'ONCE 4.0 kernel mounted with live reactive UCP graph.',
      synthesizer: 'Direct multi-file IDE synthesis & hot-reload enabled.',
      verifier: 'Real-time JS/JSON/HTML static integrity auditing active.',
      metamodeler: 'Ready to evolve any Web4 app, component, or systemic workflow.',
    },
    summary: 'Welcome to WODA 4.0 Omni-Mind. Describe any Web4 app, UCP object, UI redesign, or audit — the 4-agent Cognitive Council will architect, synthesize, verify, and apply it live into your workspace.',
    operations: [],
  });
}

function setCouncilThinking(active) {
  document.querySelectorAll('.agent-pill').forEach((pill, i) => {
    pill.classList.remove('thinking', 'done');
    if (active) {
      setTimeout(() => pill.classList.add('thinking'), i * 70);
    } else {
      pill.classList.add('done');
    }
  });
}

function appendUserMessage(text) {
  const el = document.createElement('div');
  el.className = 'msg msg-user';
  el.textContent = text;
  $('ai-messages').appendChild(el);
  $('ai-messages').scrollTop = $('ai-messages').scrollHeight;
}

function appendAiMessage(res, applied = false) {
  const el = document.createElement('div');
  el.className = 'msg msg-ai';

  const traceRows = res.council
    ? `<div class="council-trace">
        ${Object.entries(res.council).map(([role, text]) => `
          <div class="trace-row">
            <span class="trace-role">${escapeHtml(role)}</span>
            <span>${escapeHtml(text)}</span>
          </div>`).join('')}
      </div>`
    : '';

  const ops = Array.isArray(res.operations) ? res.operations : [];
  const opsHtml = ops.length
    ? `<div class="ops-card">
        <div class="ops-head">
          <span>${ops.length} Workspace Change${ops.length > 1 ? 's' : ''}</span>
          <button class="btn-mini btn-mini-primary" data-apply-ops type="button">${applied ? 'Applied ✓' : 'Apply to IDE'}</button>
        </div>
        <div class="ops-list">
          ${ops.map((op) => `
            <div class="op-row">
              <span>${escapeHtml(op.path)}</span>
              <span class="op-tag">${state.files[op.path] ? 'UPDATE' : 'CREATE'}</span>
            </div>`).join('')}
        </div>
      </div>`
    : '';

  el.innerHTML = `${traceRows}<div class="msg-body"><p>${escapeHtml(res.summary || '').replace(/\n/g, '<br>')}</p></div>${opsHtml}`;

  const applyBtn = el.querySelector('[data-apply-ops]');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      applyFileOperations(ops);
      applyBtn.textContent = 'Applied ✓';
    });
  }

  $('ai-messages').appendChild(el);
  $('ai-messages').scrollTop = $('ai-messages').scrollHeight;
}

function applyFileOperations(operations) {
  if (!operations?.length) return;
  captureSnapshot('Before Omni-Mind Synthesis');
  for (const op of operations) {
    if (op.path && typeof op.content === 'string') {
      state.files[op.path] = op.content;
      if (!state.openTabs.includes(op.path)) state.openTabs.push(op.path);
    }
  }
  state.activeFile = operations[0].path;
  renderFileTree();
  renderTabs();
  syncEditorContent();
  renderOnceObjectList();
  renderPropertyEditor();
  renderPreview();
  runAudit();
  forgeUI?.refresh();
  organismStudio?.rebuild(state.files);
  if (state.layout === 'organism') {
    organismStudio?.pulseAll();
  }
  addConsoleLog('once', `Omni-Mind applied ${operations.length} file update(s) live.`);
  toast(`Applied ${operations.length} file update(s)`);
}

async function handleAiSubmit(promptText) {
  const prompt = promptText.trim();
  if (!prompt) return;
  appendUserMessage(prompt);
  setCouncilThinking(true);
  $('ai-send-btn').disabled = true;

  // Brief natural cadence so council roles animate cleanly
  await new Promise((r) => setTimeout(r, 320));
  const res = await runOmniMind({
    prompt,
    mode: $('ai-mode-select').value,
    files: state.files,
    activeFile: state.activeFile,
    bridgeConfig: state.bridgeConfig,
  });

  setCouncilThinking(false);
  $('ai-send-btn').disabled = false;

  const autoApply = $('ai-auto-apply').checked && Array.isArray(res.operations) && res.operations.length > 0;
  if (autoApply) applyFileOperations(res.operations);
  appendAiMessage(res, autoApply);
}

/* ==========================================================================
   EXPORT & COMMAND PALETTE
   ========================================================================== */
function exportStandaloneHtml() {
  const bundle = buildRuntimeBundle();
  const blob = new Blob([bundle], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${state.activeWorkspaceId || 'woda4-app'}.html`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('Exported standalone Web4 HTML bundle');
}

function openPalette() {
  $('modal-palette').classList.remove('hidden');
  const inp = $('palette-input');
  inp.value = '';
  renderPaletteItems('');
  setTimeout(() => inp.focus(), 20);
}

function renderPaletteItems(query) {
  const q = query.toLowerCase();
  const commands = [
    ...Object.keys(state.files).map((f) => ({ label: `Open ${f}`, cat: 'File', run: () => openFile(f) })),
    { label: 'Open ONCE Forge 4.0 (Decentralized GitHub/GitLab Replacement)', cat: 'Forge', run: () => setLayout('forge') },
    { label: 'ONCE Forge: Export Sovereign .once-repo.json Bundle', cat: 'Forge', run: () => forgeUI?.exportBundle() },
    { label: 'Switch to ONCE 4.0 Live Object Graph', cat: 'View', run: () => setLayout('graph') },
    { label: 'Switch to Split Studio', cat: 'View', run: () => setLayout('split') },
    { label: 'Switch to Full Preview', cat: 'View', run: () => setLayout('preview') },
    { label: 'Toggle Theme (Obsidian Slate / Cerulean Studio)', cat: 'Theme', run: () => applyTheme(state.theme === 'dark' ? 'light' : 'dark') },
    { label: 'Omni-Mind: Audit & Optimize Workspace', cat: 'AI', run: () => handleAiSubmit('Audit all workspace files and fix any issues.') },
    { label: 'Capture Time-Travel Snapshot', cat: 'History', run: () => { captureSnapshot('Palette Snapshot'); toast('Snapshot saved'); } },
    { label: 'Export Standalone HTML Bundle', cat: 'Export', run: exportStandaloneHtml },
  ].filter((c) => !q || c.label.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q));

  const list = $('palette-results');
  list.innerHTML = commands.map((c, idx) => `
    <div class="palette-item ${idx === 0 ? 'selected' : ''}" data-cmd-idx="${idx}">
      <span>${escapeHtml(c.label)}</span>
      <span class="palette-cat">${escapeHtml(c.cat)}</span>
    </div>
  `).join('');

  list.querySelectorAll('.palette-item').forEach((el) => {
    el.addEventListener('click', () => {
      commands[Number(el.dataset.cmdIdx)].run();
      $('modal-palette').classList.add('hidden');
    });
  });
}

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  $('toast-region').appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

/* ==========================================================================
   EVENT BINDINGS
   ========================================================================== */
function bindEvents() {
  $('workspace-select').addEventListener('change', (e) => switchWorkspace(e.target.value));
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLayout(btn.dataset.mode));
  });

  $('btn-run').addEventListener('click', () => { renderPreview(); toast('Runtime hot-reloaded'); });
  $('btn-reload-preview').addEventListener('click', renderPreview);
  $('btn-popout-preview').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([buildRuntimeBundle()], { type: 'text/html' }));
    window.open(url, '_blank', 'noopener');
  });
  $('btn-snapshot-side')?.addEventListener('click', () => { captureSnapshot(); toast('Snapshot saved'); });
  $('btn-export').addEventListener('click', exportStandaloneHtml);
  $('btn-theme').addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));

  $('btn-toggle-ai').addEventListener('click', () => {
    const panel = $('ai-panel');
    const hidden = panel.classList.toggle('collapsed');
    $('btn-toggle-ai').classList.toggle('active', !hidden);
  });

  // Activity Rail
  document.querySelectorAll('.rail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.rail;
      const sidebar = $('sidebar-panel');
      if (btn.classList.contains('active') && !sidebar.classList.contains('collapsed')) {
        sidebar.classList.add('collapsed');
        return;
      }
      sidebar.classList.remove('collapsed');
      document.querySelectorAll('.rail-btn').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.sidebar-view').forEach((v) => v.classList.toggle('active', v.dataset.view === target));
      if (target === 'audit') runAudit();
    });
  });

  // Code Editor events
  const codeInput = $('code-input');
  codeInput.addEventListener('input', () => {
    state.files[state.activeFile] = codeInput.value;
    updateHighlight();
    updateEditorStatus();
    schedulePreview();
  });
  codeInput.addEventListener('scroll', () => {
    $('code-highlight').scrollTop = codeInput.scrollTop;
    $('code-highlight').scrollLeft = codeInput.scrollLeft;
    $('line-gutter').scrollTop = codeInput.scrollTop;
  });
  codeInput.addEventListener('keyup', updateEditorStatus);
  codeInput.addEventListener('click', updateEditorStatus);
  codeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = codeInput.selectionStart;
      const end = codeInput.selectionEnd;
      codeInput.value = codeInput.value.slice(0, s) + '  ' + codeInput.value.slice(end);
      codeInput.selectionStart = codeInput.selectionEnd = s + 2;
      codeInput.dispatchEvent(new Event('input'));
    }
  });

  // Find Bar
  $('btn-find').addEventListener('click', () => {
    $('find-bar').classList.toggle('hidden');
    if (!$('find-bar').classList.contains('hidden')) $('find-input').focus();
  });
  $('find-close').addEventListener('click', () => $('find-bar').classList.add('hidden'));
  $('find-input').addEventListener('input', () => {
    const q = $('find-input').value;
    if (!q) { $('find-count').textContent = '0 matches'; return; }
    const count = (codeInput.value.toLowerCase().split(q.toLowerCase()).length - 1);
    $('find-count').textContent = `${count} match${count === 1 ? '' : 'es'}`;
  });
  $('find-next').addEventListener('click', () => {
    const q = $('find-input').value;
    if (!q) return;
    const idx = codeInput.value.toLowerCase().indexOf(q.toLowerCase(), codeInput.selectionEnd);
    const hit = idx >= 0 ? idx : codeInput.value.toLowerCase().indexOf(q.toLowerCase());
    if (hit >= 0) {
      codeInput.focus();
      codeInput.setSelectionRange(hit, hit + q.length);
    }
  });

  // Format button
  $('btn-format').addEventListener('click', () => {
    if (state.activeFile.endsWith('.json')) {
      try {
        state.files[state.activeFile] = JSON.stringify(JSON.parse(state.files[state.activeFile]), null, 2);
        syncEditorContent();
        toast('Formatted JSON manifest');
      } catch {
        toast('Cannot format invalid JSON');
      }
    } else {
      state.files[state.activeFile] = state.files[state.activeFile].split('\n').map((l) => l.replace(/\s+$/, '')).join('\n');
      syncEditorContent();
      toast('Cleaned trailing whitespace');
    }
  });

  // Preview Device Switcher
  document.querySelectorAll('.device-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.device-btn').forEach((b) => b.classList.toggle('active', b === btn));
      $('preview-canvas').setAttribute('data-device', btn.dataset.device);
    });
  });

  // Living Organism Apple Creation Dock
  const openNewFileModal = (presetKind = 'org') => {
    $('modal-new-file').classList.remove('hidden');
    $('new-file-name').value = '';
    if ($('new-file-kind')) $('new-file-kind').value = presetKind;
    setTimeout(() => $('new-file-name').focus(), 20);
  };
  $('dock-add-person')?.addEventListener('click', () => openNewFileModal('person'));
  $('dock-add-org')?.addEventListener('click', () => openNewFileModal('org'));
  $('dock-add-core')?.addEventListener('click', () => openNewFileModal('ucp'));
  $('dock-pulse')?.addEventListener('click', () => {
    organismStudio?.pulseAll();
    addConsoleLog('once', '[organism:pulse] Broadcast harmonic life pulse across all People, Organisations & Protocols.');
    toast('Organism pulsed live');
  });

  // Bottom Drawer
  document.querySelectorAll('.drawer-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $('bottom-drawer').classList.remove('collapsed');
      document.querySelectorAll('.drawer-tab').forEach((t) => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.drawer-panel').forEach((p) => p.classList.toggle('active', p.dataset.panel === tab.dataset.drawer));
      if (tab.dataset.drawer === 'properties') renderPropertyEditor();
    });
  });
  $('btn-toggle-drawer').addEventListener('click', () => $('bottom-drawer').classList.toggle('collapsed'));
  $('btn-clear-console').addEventListener('click', () => {
    state.logs = [];
    $('console-output').innerHTML = '';
    $('console-count').textContent = '0';
  });

  $('terminal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('terminal-input');
    if (inp.value.trim()) runShellCommand(inp.value);
    inp.value = '';
  });

  // Omni-Mind Composer
  $('ai-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = $('ai-input').value;
    $('ai-input').value = '';
    handleAiSubmit(val);
  });
  $('ai-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      $('ai-form').requestSubmit();
    }
  });
  $('quick-chips').querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => handleAiSubmit(chip.dataset.prompt));
  });
  $('btn-ai-clear').addEventListener('click', () => {
    $('ai-messages').innerHTML = '';
    seedWelcomeMessage();
  });

  // Save workspace to server (or browser localStorage on static hosting)
  $('btn-save-cloud').addEventListener('click', async () => {
    try {
      const ws = state.workspaces.find((w) => w.id === state.activeWorkspaceId);
      const r = await fetch('/api/workspaces', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: state.activeWorkspaceId, name: ws?.name || 'WODA Workspace', files: state.files }),
      });
      const ct = r.headers.get('content-type') || '';
      if (r.ok && ct.includes('application/json')) { toast('Workspace saved to WODA server'); return; }
    } catch {
      // Static Firebase Hosting fallback
    }
    localStorage.setItem('woda4_saved_ws', JSON.stringify(state.files));
    toast('Workspace saved to browser storage');
  });

  // New File / Living Object Modal
  $('btn-new-file').addEventListener('click', () => openNewFileModal('org'));
  $('btn-spawn-object-side').addEventListener('click', () => openNewFileModal('org'));
  $('new-file-form').addEventListener('submit', (e) => {
    e.preventDefault();
    let rawName = $('new-file-name').value.trim();
    const kind = $('new-file-kind').value;
    if (!rawName) return;
    const isObject = kind === 'org' || kind === 'person' || kind === 'ucp';
    let name = rawName;
    if (isObject) {
      const cleanId = rawName.replace(/[^a-zA-Z0-9]/g, '') || 'LivingObject';
      name = cleanId.endsWith('.ucp.json') ? cleanId : `${cleanId}.ucp.json`;
    } else {
      if (kind === 'js' && !name.endsWith('.js')) name += '.js';
      if (kind === 'css' && !name.endsWith('.css')) name += '.css';
      if (kind === 'html' && !name.endsWith('.html')) name += '.html';
    }

    const base = rawName.replace(/\.ucp\.json$|\.[^.]+$/, '');
    if (isObject) {
      const actorKind = kind === 'person' ? 'person' : kind === 'org' ? 'org' : 'core';
      const existingCore = Object.keys(state.files).find((f) => f.endsWith('.ucp.json'));
      state.files[name] = JSON.stringify({
        id: `${actorKind}.woda.${base.replace(/\s+/g, '')}`,
        version: '4.0.0',
        type: actorKind === 'person' ? 'PersonObject' : actorKind === 'org' ? 'OrganisationObject' : 'CoreProtocol',
        actorKind,
        title: base,
        owner: organismStudio?.activePerspective?.name || (actorKind === 'person' ? 'Verified Citizen' : 'Partner Organisation'),
        emits: [`${base.toLowerCase().replace(/\s+/g, '')}:pulse`],
        binds: existingCore ? [existingCore] : [],
        properties: {
          title: base,
          role: actorKind === 'person' ? 'Sovereign Citizen' : actorKind === 'org' ? 'Partner Organisation' : 'Shared Protocol',
          accentColor: actorKind === 'person' ? '#38bdf8' : actorKind === 'org' ? '#14b8a6' : '#10b981',
        },
      }, null, 2);
    } else {
      state.files[name] = kind === 'js' ? `// ${name} — ONCE 4.0 Module\nwindow.ONCE.emit('${base}:loaded', { ok: true });\n` : '';
    }
    $('modal-new-file').classList.add('hidden');
    renderFileTree();
    renderOnceObjectList();
    openFile(name);
    organismStudio?.rebuild(state.files);
    organismStudio?.pulseAll();
    forgeUI?.refresh();
    toast(`Added ${base} to Living Organism`);
  });

  // Settings Modal
  $('btn-settings').addEventListener('click', () => $('modal-settings').classList.remove('hidden'));
  $('cfg-provider').addEventListener('change', (e) => {
    const ext = e.target.value !== 'native';
    $('cfg-external-fields').classList.toggle('hidden', !ext);
    $('cfg-endpoint-wrap').classList.toggle('hidden', e.target.value !== 'custom');
  });
  $('btn-save-settings').addEventListener('click', () => {
    const provider = $('cfg-provider').value;
    state.bridgeConfig = {
      provider,
      model: $('cfg-model').value.trim(),
      endpoint: $('cfg-endpoint').value.trim(),
      apiKey: $('cfg-apikey').value.trim(),
    };
    const labels = {
      native: 'Native Superkernel',
      gemini: 'Gemini Bridge',
      openai: 'OpenAI / Codex',
      anthropic: 'Claude Bridge',
      grok: 'Grok Bridge',
      custom: 'Custom Bridge',
    };
    $('ai-engine-badge').textContent = labels[provider] || 'Native Superkernel';
    $('modal-settings').classList.add('hidden');
    toast(`Omni-Mind engine set to ${labels[provider]}`);
  });

  // Modals close + Palette
  document.querySelectorAll('.modal-close').forEach((btn) => {
    btn.addEventListener('click', () => $(btn.dataset.close).classList.add('hidden'));
  });
  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => { if (e.target === bd) bd.classList.add('hidden'); });
  });
  $('cmd-palette-trigger').addEventListener('click', openPalette);
  $('palette-input').addEventListener('input', (e) => renderPaletteItems(e.target.value));
  $('btn-run-audit').addEventListener('click', runAudit);

  // Global Shortcuts
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); renderPreview(); toast('Runtime hot-reloaded'); }
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
    }
  });

  // Preview iframe console/ONCE event listener
  window.addEventListener('message', (e) => {
    if (e.data && e.data.source === 'woda4-preview') {
      addConsoleLog(e.data.level || 'log', (e.data.args || []).join(' '));
    }
  });
}

init();
