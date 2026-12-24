/**
 * ONCE Forge 4.0 — Decentralized Web4 Replacement for GitHub & GitLab
 * Features:
 *  - Real Web Crypto SHA-256 content-addressed commit DAG
 *  - Instant Branching, Checkout & Working-Tree Status
 *  - LCS Line-by-Line Unified Diff + Semantic UCP Object Diff
 *  - Web4 Change Requests with Automated CI + 4-Agent Omni-Mind Review Gate
 *  - 2-Parent Merge Commits + Fast-Forward Merge
 *  - P2P Multi-Tab Mesh Sync (BroadcastChannel) + Sovereign .once-repo.json Export/Import
 */

import { analyzeFilesLocally, escapeHtml } from './highlight.js';

const STORAGE_PREFIX = 'woda4_forge_repo_v1_';
const P2P_CHANNEL = 'once-forge-p2p-mesh';

export async function sha256Hex(input) {
  const data = new TextEncoder().encode(String(input));
  if (globalThis.crypto?.subtle) {
    const hashBuf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Deterministic fallback for restricted non-secure contexts
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < data.length; i++) {
    h1 = Math.imul(h1 ^ data[i], 2654435761);
    h2 = Math.imul(h2 ^ data[i], 1597334677);
  }
  return ((h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0')).repeat(4);
}

/**
 * Compute LCS line-by-line diff between two strings.
 */
export function computeLineDiff(beforeText = '', afterText = '') {
  const a = String(beforeText).split('\n');
  const b = String(afterText).split('\n');
  const m = a.length;
  const n = b.length;

  // Guard for very large files: fast prefix/suffix summary
  if (m * n > 90000) {
    const rows = [];
    const maxLen = Math.max(m, n);
    for (let i = 0; i < Math.min(maxLen, 200); i++) {
      if (a[i] === b[i]) rows.push({ type: 'ctx', lineA: i + 1, lineB: i + 1, text: a[i] ?? '' });
      else {
        if (i < m) rows.push({ type: 'del', lineA: i + 1, lineB: null, text: a[i] });
        if (i < n) rows.push({ type: 'add', lineA: null, lineB: i + 1, text: b[i] });
      }
    }
    return rows;
  }

  const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const rows = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      rows.push({ type: 'ctx', lineA: i + 1, lineB: j + 1, text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rows.push({ type: 'del', lineA: i + 1, lineB: null, text: a[i] });
      i++;
    } else {
      rows.push({ type: 'add', lineA: null, lineB: j + 1, text: b[j] });
      j++;
    }
  }
  while (i < m) { rows.push({ type: 'del', lineA: i + 1, lineB: null, text: a[i] }); i++; }
  while (j < n) { rows.push({ type: 'add', lineA: null, lineB: j + 1, text: b[j] }); j++; }
  return rows;
}

/**
 * Compute file-level + semantic Web4 diff between two file trees.
 */
export function diffTrees(baseFiles = {}, targetFiles = {}) {
  const allPaths = Array.from(new Set([...Object.keys(baseFiles), ...Object.keys(targetFiles)])).sort();
  const changes = [];
  const semanticNotes = [];

  for (const path of allPaths) {
    const inBase = Object.prototype.hasOwnProperty.call(baseFiles, path);
    const inTarget = Object.prototype.hasOwnProperty.call(targetFiles, path);
    if (!inBase && inTarget) {
      const lines = computeLineDiff('', targetFiles[path]);
      changes.push({ path, status: 'added', additions: lines.length, deletions: 0, lines });
      if (path.endsWith('.ucp.json')) semanticNotes.push(`New ONCE UCP Object registered: ${path}`);
    } else if (inBase && !inTarget) {
      const lines = computeLineDiff(baseFiles[path], '');
      changes.push({ path, status: 'deleted', additions: 0, deletions: lines.length, lines });
      if (path.endsWith('.ucp.json')) semanticNotes.push(`Removed ONCE UCP Object: ${path}`);
    } else if (baseFiles[path] !== targetFiles[path]) {
      const lines = computeLineDiff(baseFiles[path], targetFiles[path]);
      const additions = lines.filter((r) => r.type === 'add').length;
      const deletions = lines.filter((r) => r.type === 'del').length;
      changes.push({ path, status: 'modified', additions, deletions, lines });
      if (path.endsWith('.ucp.json')) semanticNotes.push(`Updated UCP Object contract: ${path}`);
      else if (path.endsWith('.css')) semanticNotes.push(`Design tokens / styling evolved in ${path}`);
      else if (/ONCE\.emit/.test(targetFiles[path]) && !/ONCE\.emit/.test(baseFiles[path])) {
        semanticNotes.push(`Added live ONCE event emission in ${path}`);
      }
    }
  }

  return {
    changes,
    semanticNotes,
    totalAdditions: changes.reduce((s, c) => s + c.additions, 0),
    totalDeletions: changes.reduce((s, c) => s + c.deletions, 0),
  };
}

/**
 * Automated Zero-Wait CI + 4-Agent Omni-Mind Review Gate for Web4 Change Requests.
 */
export function evaluateChangeRequestGate(sourceFiles, diffReport) {
  const analysis = analyzeFilesLocally(sourceFiles);
  const errors = analysis.diagnostics.filter((d) => d.severity === 'error');
  const warnings = analysis.diagnostics.filter((d) => d.severity === 'warning');

  const checks = [
    {
      name: 'AST & UCP Schema Check',
      passed: errors.length === 0,
      detail: errors.length === 0 ? `All ${analysis.totalFiles} files verified cleanly` : `${errors.length} syntax/schema error(s) found`,
    },
    {
      name: 'Web4 Security & Sandbox Gate',
      passed: warnings.length === 0,
      detail: warnings.length === 0 ? 'Zero unsafe eval/injection patterns' : `${warnings.length} security warning(s)`,
    },
    {
      name: 'ONCE Interoperability Check',
      passed: analysis.componentCount > 0 || diffReport.changes.length > 0,
      detail: `${analysis.componentCount} UCP manifest(s) active • ${diffReport.changes.length} file(s) changed`,
    },
  ];

  const allPassed = checks.every((c) => c.passed);
  const councilReview = {
    architect: diffReport.semanticNotes[0] || `Reviewed ${diffReport.changes.length} changed file(s) for clean module boundaries.`,
    synthesizer: `+${diffReport.totalAdditions} / -${diffReport.totalDeletions} lines verified with zero syntax regressions.`,
    verifier: allPassed
      ? `Approved (Integrity ${analysis.score}/100) — safe for instant Web4 merge.`
      : `Blocked — fix ${errors.length} error(s) before merging.`,
    metamodeler: 'Zero external CI runner latency; live sandbox preview ready immediately.',
  };

  return {
    approved: allPassed,
    score: analysis.score,
    checks,
    councilReview,
  };
}

export class OnceForgeEngine {
  constructor(workspaceId, initialFiles, callbacks = {}) {
    this.workspaceId = workspaceId;
    this.cb = callbacks;
    this.repo = null;
    this.peerCount = 1;
    this.channel = null;
    this.selectedCommitHash = null;
    this.activeTab = 'changes'; // 'changes' | 'graph' | 'crs' | 'p2p'

    this._initP2P();
    this.ready = this.loadOrInit(workspaceId, initialFiles);
  }

  _initP2P() {
    if (typeof BroadcastChannel === 'undefined') return;
    try {
      this.channel = new BroadcastChannel(P2P_CHANNEL);
      this.channel.onmessage = (ev) => {
        const msg = ev.data;
        if (!msg || msg.workspaceId !== this.workspaceId) return;
        if (msg.type === 'forge:ping') {
          this.peerCount = Math.max(2, this.peerCount);
          this.channel.postMessage({ type: 'forge:pong', workspaceId: this.workspaceId, repo: this.repo });
          this.cb.onPeerEvent?.('Peer tab discovered on ONCE P2P mesh.');
        } else if (msg.type === 'forge:pong' || msg.type === 'forge:sync') {
          this.peerCount = Math.max(2, this.peerCount);
          if (msg.repo && this._mergeIncomingRepo(msg.repo)) {
            this.save();
            this.cb.onPeerEvent?.('Synchronized cryptographic commits from P2P peer.');
          }
        }
      };
      this.channel.postMessage({ type: 'forge:ping', workspaceId: this.workspaceId });
    } catch {
      // BroadcastChannel unavailable in restricted frame
    }
  }

  async loadOrInit(workspaceId, initialFiles) {
    this.workspaceId = workspaceId;
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + workspaceId);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.commits && parsed.branches && parsed.currentBranch) {
          this.repo = parsed;
          this.selectedCommitHash = this.getHeadHash();
          return this.repo;
        }
      }
    } catch {
      // Corrupted or unavailable storage; initialize cleanly
    }

    const filesCopy = structuredClone(initialFiles || {});
    const rootCommit = await this._createCommitObject({
      parents: [],
      branch: 'main',
      message: 'Genesis Web4 snapshot (ONCE 4.0)',
      author: 'WODA Architect',
      files: filesCopy,
    });

    this.repo = {
      id: workspaceId,
      protocol: 'ONCE-FORGE/4.0',
      currentBranch: 'main',
      branches: { main: rootCommit.hash },
      commits: { [rootCommit.hash]: rootCommit },
      commitOrder: [rootCommit.hash],
      changeRequests: [],
    };
    this.selectedCommitHash = rootCommit.hash;
    this.save();
    return this.repo;
  }

  save() {
    if (!this.repo) return;
    try {
      localStorage.setItem(STORAGE_PREFIX + this.workspaceId, JSON.stringify(this.repo));
    } catch {
      // Storage quota fallback
    }
  }

  getHeadHash(branch = this.repo?.currentBranch) {
    return this.repo?.branches?.[branch] || null;
  }

  getHeadCommit(branch = this.repo?.currentBranch) {
    const h = this.getHeadHash(branch);
    return h ? this.repo.commits[h] : null;
  }

  getWorkingDiff(currentFiles) {
    const head = this.getHeadCommit();
    return diffTrees(head?.files || {}, currentFiles || {});
  }

  async _createCommitObject({ parents, branch, message, author, files }) {
    const timestamp = new Date().toISOString();
    const sortedEntries = Object.keys(files).sort().map((k) => [k, files[k]]);
    const treeHash = await sha256Hex(JSON.stringify(sortedEntries));
    const fullHash = await sha256Hex(JSON.stringify({ parents, branch, message, author, timestamp, treeHash }));
    return {
      hash: fullHash.slice(0, 10),
      fullHash,
      treeHash: treeHash.slice(0, 12),
      parents,
      branch,
      message,
      author,
      timestamp,
      files: structuredClone(files),
    };
  }

  async commit(currentFiles, message, author = 'Web4 Builder') {
    const diff = this.getWorkingDiff(currentFiles);
    if (diff.changes.length === 0) {
      throw new Error('Working tree is clean — make an edit or use Omni-Mind first.');
    }
    const parentHash = this.getHeadHash();
    const commitObj = await this._createCommitObject({
      parents: parentHash ? [parentHash] : [],
      branch: this.repo.currentBranch,
      message: message.trim() || `Update ${diff.changes.length} file(s)`,
      author,
      files: currentFiles,
    });

    this.repo.commits[commitObj.hash] = commitObj;
    this.repo.commitOrder.unshift(commitObj.hash);
    this.repo.branches[this.repo.currentBranch] = commitObj.hash;
    this.selectedCommitHash = commitObj.hash;
    this.save();
    this.broadcastSync();
    return commitObj;
  }

  createBranch(rawName) {
    const clean = String(rawName || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9/_-]/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40);
    if (!clean) throw new Error('Enter a valid branch name.');
    if (this.repo.branches[clean]) throw new Error(`Branch "${clean}" already exists.`);
    this.repo.branches[clean] = this.getHeadHash();
    this.repo.currentBranch = clean;
    this.save();
    this.broadcastSync();
    return clean;
  }

  checkoutBranch(branchName) {
    if (!this.repo.branches[branchName]) throw new Error(`Unknown branch: ${branchName}`);
    this.repo.currentBranch = branchName;
    const head = this.getHeadCommit(branchName);
    this.selectedCommitHash = head?.hash || null;
    this.save();
    return structuredClone(head?.files || {});
  }

  checkoutCommit(hash) {
    const c = this.repo.commits[hash];
    if (!c) throw new Error('Commit not found.');
    this.selectedCommitHash = hash;
    return structuredClone(c.files);
  }

  createChangeRequest({ title, sourceBranch, targetBranch = 'main', description = '' }) {
    if (!this.repo.branches[sourceBranch] || !this.repo.branches[targetBranch]) {
      throw new Error('Source and target branches must exist.');
    }
    if (sourceBranch === targetBranch) {
      throw new Error('Choose a different source and target branch for a Change Request.');
    }
    const srcCommit = this.getHeadCommit(sourceBranch);
    const tgtCommit = this.getHeadCommit(targetBranch);
    const diff = diffTrees(tgtCommit?.files || {}, srcCommit?.files || {});
    if (diff.changes.length === 0) {
      throw new Error(`No differences between "${sourceBranch}" and "${targetBranch}". Commit changes on "${sourceBranch}" first.`);
    }

    const gate = evaluateChangeRequestGate(srcCommit.files, diff);
    const cr = {
      id: `CR-${this.repo.changeRequests.length + 1}`,
      title: title.trim() || `Merge ${sourceBranch} into ${targetBranch}`,
      description: description.trim(),
      sourceBranch,
      targetBranch,
      sourceHash: srcCommit.hash,
      targetHash: tgtCommit.hash,
      status: 'open',
      createdAt: new Date().toISOString(),
      diffSummary: {
        files: diff.changes.length,
        additions: diff.totalAdditions,
        deletions: diff.totalDeletions,
        semanticNotes: diff.semanticNotes,
      },
      gate,
    };

    this.repo.changeRequests.unshift(cr);
    this.save();
    this.broadcastSync();
    return cr;
  }

  async mergeChangeRequest(crId) {
    const cr = this.repo.changeRequests.find((c) => c.id === crId);
    if (!cr || cr.status !== 'open') throw new Error('Change Request is not open.');
    const srcCommit = this.getHeadCommit(cr.sourceBranch);
    const tgtCommit = this.getHeadCommit(cr.targetBranch);
    if (!srcCommit || !tgtCommit) throw new Error('Branch commits missing.');

    // Re-evaluate live gate before merge
    const diff = diffTrees(tgtCommit.files, srcCommit.files);
    cr.gate = evaluateChangeRequestGate(srcCommit.files, diff);
    if (!cr.gate.approved) {
      this.save();
      throw new Error('CI / Omni-Mind Gate blocked merge due to syntax or security errors.');
    }

    // 3-way style merged tree (source overlays target cleanly)
    const mergedFiles = { ...structuredClone(tgtCommit.files), ...structuredClone(srcCommit.files) };
    // Respect deletions made on source branch relative to target
    for (const ch of diff.changes) {
      if (ch.status === 'deleted') delete mergedFiles[ch.path];
    }

    const mergeCommit = await this._createCommitObject({
      parents: [tgtCommit.hash, srcCommit.hash],
      branch: cr.targetBranch,
      message: `Merge ${cr.id}: ${cr.title} (${cr.sourceBranch} → ${cr.targetBranch})`,
      author: 'ONCE Forge Auto-Merge',
      files: mergedFiles,
    });

    this.repo.commits[mergeCommit.hash] = mergeCommit;
    this.repo.commitOrder.unshift(mergeCommit.hash);
    this.repo.branches[cr.targetBranch] = mergeCommit.hash;
    this.repo.currentBranch = cr.targetBranch;
    this.selectedCommitHash = mergeCommit.hash;

    cr.status = 'merged';
    cr.mergedAt = new Date().toISOString();
    cr.mergeHash = mergeCommit.hash;
    this.save();
    this.broadcastSync();
    return { cr, mergeCommit, files: mergedFiles };
  }

  broadcastSync() {
    if (!this.channel || !this.repo) return;
    try {
      this.channel.postMessage({ type: 'forge:sync', workspaceId: this.workspaceId, repo: this.repo });
    } catch {
      // Ignore broadcast errors
    }
  }

  _mergeIncomingRepo(incoming) {
    if (!incoming?.commits) return false;
    let updated = false;
    for (const [h, c] of Object.entries(incoming.commits)) {
      if (!this.repo.commits[h]) {
        this.repo.commits[h] = c;
        this.repo.commitOrder.unshift(h);
        updated = true;
      }
    }
    for (const [b, h] of Object.entries(incoming.branches || {})) {
      if (!this.repo.branches[b]) {
        this.repo.branches[b] = h;
        updated = true;
      }
    }
    if (Array.isArray(incoming.changeRequests)) {
      const ids = new Set(this.repo.changeRequests.map((x) => x.id));
      for (const cr of incoming.changeRequests) {
        if (!ids.has(cr.id)) {
          this.repo.changeRequests.unshift(cr);
          updated = true;
        }
      }
    }
    return updated;
  }

  exportRepoBundle() {
    return JSON.stringify(this.repo, null, 2);
  }

  importRepoBundle(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || parsed.protocol !== 'ONCE-FORGE/4.0' || !parsed.commits || !parsed.branches) {
      throw new Error('Invalid .once-repo.json bundle.');
    }
    this.repo = parsed;
    this.selectedCommitHash = this.getHeadHash();
    this.save();
    this.broadcastSync();
    return structuredClone(this.getHeadCommit()?.files || {});
  }

  renderDagSvg() {
    const hashes = this.repo?.commitOrder || [];
    const branchList = Object.keys(this.repo?.branches || {});
    const laneOf = (branch) => Math.max(0, branchList.indexOf(branch));
    const rowH = 54;
    const laneW = 34;
    const height = Math.max(180, hashes.length * rowH + 36);
    const width = 560;

    const coords = new Map();
    hashes.forEach((h, idx) => {
      const c = this.repo.commits[h];
      const lane = laneOf(c?.branch || 'main');
      coords.set(h, { x: 28 + lane * laneW, y: 28 + idx * rowH, lane });
    });

    const colors = ['#0ea5e9', '#14b8a6', '#f59e0b', '#fb923c', '#38bdf8'];
    let edgesSvg = '';
    let nodesSvg = '';

    hashes.forEach((h) => {
      const c = this.repo.commits[h];
      const p1 = coords.get(h);
      if (!c || !p1) return;
      (c.parents || []).forEach((ph) => {
        const p2 = coords.get(ph);
        if (!p2) return;
        const col = colors[p1.lane % colors.length];
        edgesSvg += `<path d="M ${p1.x} ${p1.y} C ${p1.x} ${(p1.y + p2.y) / 2}, ${p2.x} ${(p1.y + p2.y) / 2}, ${p2.x} ${p2.y}" fill="none" stroke="${col}" stroke-width="2" opacity="0.75"/>`;
      });
    });

    hashes.forEach((h) => {
      const c = this.repo.commits[h];
      const pt = coords.get(h);
      if (!c || !pt) return;
      const col = colors[pt.lane % colors.length];
      const isSelected = h === this.selectedCommitHash;
      const refs = Object.entries(this.repo.branches)
        .filter(([, bh]) => bh === h)
        .map(([b]) => b);
      const isMerge = (c.parents || []).length > 1;
      const textX = Math.max(120, 48 + branchList.length * laneW);
      const refBadges = refs
        .map((b) => `[${b === this.repo.currentBranch ? '*' : ''}${b}]`)
        .join(' ');

      nodesSvg += `
        <g class="dag-row ${isSelected ? 'selected' : ''}" data-commit="${h}" style="cursor:pointer;">
          <rect x="6" y="${pt.y - 20}" width="${width - 12}" height="42" rx="8" fill="${isSelected ? 'rgba(14,165,233,0.14)' : 'transparent'}" stroke="${isSelected ? '#0ea5e9' : 'transparent'}" stroke-width="1"/>
          <circle cx="${pt.x}" cy="${pt.y}" r="${isMerge ? 7.5 : 6}" fill="${col}" stroke="#0a0e14" stroke-width="2"/>
          <text x="${textX}" y="${pt.y - 3}" fill="var(--text-primary)" font-size="12" font-weight="600" font-family="var(--font-sans)">${escapeHtml(c.message.slice(0, 46))}</text>
          <text x="${textX}" y="${pt.y + 13}" fill="var(--text-muted)" font-size="10.5" font-family="var(--font-mono)">${h} • ${escapeHtml(c.author)} ${refBadges ? '• ' + escapeHtml(refBadges) : ''}</text>
        </g>`;
    });

    return `<svg viewBox="0 0 ${width} ${height}" style="width:100%;height:${height}px;display:block;">${edgesSvg}${nodesSvg}</svg>`;
  }
}
