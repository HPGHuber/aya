/**
 * WODA 4.0 Landing Page — Interactive ONCE Graph Preview, Theme Toggle & DE/EN Switch
 */
(function () {
  const I18N = {
    de: {
      'nav.arch': 'Architektur',
      'nav.ai': 'Omni-Mind',
      'nav.compare': 'Vergleich',
      'nav.templates': 'Workspaces',
      'nav.standard': 'Open Standard',
      'nav.cta': 'IDE starten →',
      'hero.eyebrow': 'AYA://WODAONCE.WEB.APP • AYA°DID • ONCE 4.0',
      'hero.title': 'Die Web4 IDE für autonome Systeme und Super-Intelligenz.',
      'hero.lead': 'Entwickle interoperable Web-Objekte (UCP), steuere reaktive Peer-to-Peer-Topologien im visuellen ONCE-Objektgraphen und lass den 4-fach parallelen Omni-Mind Cognitive Council Code live synthetisieren, prüfen und ausführen — direkt im Browser.',
      'hero.ctaPrimary': 'WODA 4.0 IDE öffnen →',
      'hero.ctaSecondary': 'aya:// & AYA°DID Protokoll',
      'hero.m1Label': 'Cognitive Council',
      'hero.m2Label': 'Startzeit im Browser',
      'hero.m3Label': 'Abhängigkeiten',
      'sc.tabGraph': 'ONCE Graph',
      'sc.tabCouncil': 'Omni-Mind 4×',
      'sc.tabUcp': 'UCP Manifest',
      'sc.pulseBtn': 'Pulse senden',
      'sc.openFull': 'Im Vollbild öffnen →',
      'sc.tryNow': 'Jetzt testen →',
      'sc.editCode': 'Code bearbeiten →',
      'arch.eyebrow': 'ARCHITEKTUR DER NÄCHSTEN GENERATION',
      'arch.title': 'Gebaut für echte Web4-Objekte — nicht nur für Textdateien.',
      'arch.sub': 'Während klassische Editoren Codezeilen isoliert betrachten, versteht WODA 4.0 jedes Modul als eigenständiges, kommunizierendes Business-Utility auf dem ONCE-4.0-Superkernel.',
      'p1.title': 'Omni-Mind Cognitive Council',
      'p1.body': 'Vier parallele kognitive Rollen — Architect, Synthesizer, Verifier und Metamodeler — planen, schreiben, auditieren und wenden komplexe Multi-File-Änderungen direkt in deinem Workspace an.',
      'p2.title': 'Interaktiver ONCE 4.0 Objektgraph',
      'p2.body': 'Visualisiere Datenflüsse, Event-Bus-Signale und UCP-Bindungen live als verschiebbare Topologie. Ein Klick auf jeden Knoten öffnet den Zwei-Wege-Property-Editor mit sofortiger Vorschau.',
      'p3.title': 'Sandboxed Live-Runtime & Shell',
      'p3.body': 'Desktop-, Tablet- und Mobile-Viewports mit Hot-Reload, integrierter Konsole für ONCE-Events, interaktiver Superkernel-Shell sowie Echtzeit-Syntax- und Integritätsprüfung.',
      'p4.title': 'ONCE Forge 4.0 (GitHub & GitLab Ersatz)',
      'p4.body': 'Kryptografischer SHA-256 Objekt-DAG, Live-Branching, semantischer + Zeilen-Diff, Change Requests mit Zero-Wait 4-Agenten-CI-Gate, 1-Klick-Merge und dezentraler P2P-Sync — ganz ohne zentralen Git-Server.',
      'p4.link': 'ONCE Forge 4.0 öffnen →',
      'cmp.eyebrow': 'WARUM WODA 4.0 MEHR ALS EIN CHAT IST',
      'cmp.title': 'Direkte Ausführung statt Copy-Paste-Schleifen.',
      'cmp.sub': 'Klassische KI-Assistenten enden bei einem Codeblock im Chat. WODA Omni-Mind arbeitet direkt im lebendigen Dateisystem, im ONCE-Graphen und in der laufenden Vorschau — lokal oder gekoppelt an dein Lieblings-Frontier-Modell.',
      'tbl.col1': 'Fähigkeit',
      'tbl.col3': 'Klassische KI-Chats (Claude, ChatGPT, Grok, Codex)',
      'tbl.r1': 'Paralleler 4-Agenten Cognitive Council',
      'tbl.r1w': 'Architect + Synthesizer + Verifier + Metamodeler',
      'tbl.r1c': 'Einzelner linearer Antwort-Stream',
      'tbl.r2': 'Direkte Multi-File IDE-Mutation & Hot-Reload',
      'tbl.r2w': 'Automatisches Schreiben + sofortige Live-Ausführung',
      'tbl.r2c': 'Manuelles Kopieren oder externe Tool-Kette nötig',
      'tbl.r3': 'Visueller Web4 / ONCE Objektgraph',
      'tbl.r3w': 'Live-Topologie, Event-Pulse & Zwei-Wege-Inspektor',
      'tbl.r3c': 'Kein nativer Objektgraph',
      'tbl.r4': 'Offene Modell-Architektur',
      'tbl.r4w': 'Native 4.0 Engine + Bridge zu Gemini, Claude, OpenAI & Grok',
      'tbl.r4c': 'An einzelnen Anbieter gebunden',
      'tbl.r5': 'Time-Travel & 1-Klick Deployment-Bundle',
      'tbl.r5w': 'Integrierte Snapshots + Standalone HTML-Export',
      'tbl.r5c': 'Keine integrierte Versionierung im Browser',
      'tpl.eyebrow': 'FLAGSHIP LIVING ORGANISMS',
      'tpl.title': 'Menschen & Organisationen bauen als ein Organismus.',
      'tpl.sub': 'Starte direkt in ein lebendiges Web4-Ökosystem — verbinde Personen, Organisationen und Protokolle per Klick und erlebe jede Änderung live.',
      'tpl.m1': 'WORLD CURRENCY • PEOPLE + ORGS',
      'tpl.t1': 'Ökologisch gedeckte Weltwährung: Bürger-Konten, Energie-Kooperativen, Händler und Governance wachsen als ein lebendiger Organismus zusammen.',
      'tpl.t2': 'Souveräne europäische Identität: Bürger-Wallet, staatliche Aussteller, Universitäten und Zero-Knowledge-Prüfer (EuroRail) nahtlos verbunden.',
      'tpl.t3': 'Interaktiver Simulator für systemische Geschäftsmodelle und biosphärische Energiebilanz mit Echtzeit-Canvas-Kurve.',
      'tpl.open': 'Im Organismus öffnen →',
      'evo.eyebrow': 'DER QUANTENSPRUNG',
      'evo.title': 'Von WODA 3.1 zu WODA 4.0 auf ONCE 4.0.',
      'evo.sub': 'Inspiriert von der ursprünglichen Web4-Vision („Objects in the Browser“) — komplett neu konstruiert für maximale Geschwindigkeit, ästhetische Präzision und KI-gestützte Systementwicklung.',
      'evo.old': 'Legacy Bootstrap 3, CodeMirror 5, XML-Ladeketten und statische Property-Formulare.',
      'evo.new': 'Zero-Dependency ES-Modules, Obsidian Slate & Cerulean Studio Design System, interaktiver SVG-Objektgraph, Live-Sandboxed-Runtime und 4-Agenten Omni-Mind Super-Intelligenz.',
      'cta.title': 'Bereit für die nächste Generation von Web4?',
      'cta.sub': 'Kein Login-Zwang, keine Installation. Öffne WODA 4.0 sofort im Browser und erlebe Omni-Mind live.',
      'cta.btn': 'Jetzt WODA 4.0 starten →',
      'ft.ide': 'IDE öffnen',
      'ft.standard': 'AYA° Open Standard',
      'ft.graph': 'ONCE Objektgraph',
      'ft.eco': 'Smart Ecology Demo',
    },
    en: {
      'nav.arch': 'Architecture',
      'nav.ai': 'Omni-Mind',
      'nav.compare': 'Comparison',
      'nav.templates': 'Workspaces',
      'nav.standard': 'Open Standard',
      'nav.cta': 'Launch IDE →',
      'hero.eyebrow': 'AYA://WODAONCE.WEB.APP • AYA°DID • ONCE 4.0',
      'hero.title': 'The Web4 IDE built for autonomous systems and super intelligence.',
      'hero.lead': 'Build interoperable Web4 objects (UCP), orchestrate reactive peer-to-peer topologies in the live ONCE Object Graph, and let the 4-agent Omni-Mind Cognitive Council synthesize, audit, and run multi-file code directly in your browser.',
      'hero.ctaPrimary': 'Open WODA 4.0 IDE →',
      'hero.ctaSecondary': 'aya:// & AYA°DID Protocol',
      'hero.m1Label': 'Cognitive Council',
      'hero.m2Label': 'Browser Boot Time',
      'hero.m3Label': 'Dependencies',
      'sc.tabGraph': 'ONCE Graph',
      'sc.tabCouncil': 'Omni-Mind 4×',
      'sc.tabUcp': 'UCP Manifest',
      'sc.pulseBtn': 'Emit Pulse',
      'sc.openFull': 'Open full screen →',
      'sc.tryNow': 'Try live →',
      'sc.editCode': 'Edit code →',
      'arch.eyebrow': 'NEXT-GENERATION ARCHITECTURE',
      'arch.title': 'Engineered for living Web4 objects — not static text files.',
      'arch.sub': 'Where traditional editors see isolated source lines, WODA 4.0 models every module as a self-describing, communicating business utility on the ONCE 4.0 Superkernel.',
      'p1.title': 'Omni-Mind Cognitive Council',
      'p1.body': 'Four parallel cognitive roles — Architect, Synthesizer, Verifier, and Metamodeler — plan, generate, audit, and apply multi-file changes directly into your active workspace.',
      'p2.title': 'Interactive ONCE 4.0 Object Graph',
      'p2.body': 'Inspect dataflows, bus signals, and UCP bindings on a live draggable topology. Click any node to live-edit its Thinglish properties with instant runtime sync.',
      'p3.title': 'Sandboxed Live Runtime & Shell',
      'p3.body': 'Desktop, Tablet, and Mobile preview viewports with hot reload, integrated ONCE event console, interactive Superkernel CLI, and real-time static integrity scoring.',
      'p4.title': 'ONCE Forge 4.0 (GitHub & GitLab Replacement)',
      'p4.body': 'Cryptographic SHA-256 object DAG, instant branching, semantic + line diffs, Change Requests with a zero-wait 4-agent CI gate, 1-click merge, and P2P mesh sync — zero central Git server.',
      'p4.link': 'Open ONCE Forge 4.0 →',
      'cmp.eyebrow': 'WHY WODA 4.0 GOES BEYOND CHAT',
      'cmp.title': 'Direct execution instead of copy-paste loops.',
      'cmp.sub': 'Ordinary AI chats stop at markdown snippets. WODA Omni-Mind operates directly inside your live file tree, ONCE Object Graph, and preview runtime — natively or bridged to your preferred frontier model.',
      'tbl.col1': 'Capability',
      'tbl.col3': 'Classic AI Chats (Claude, ChatGPT, Grok, Codex)',
      'tbl.r1': 'Parallel 4-Agent Cognitive Council',
      'tbl.r1w': 'Architect + Synthesizer + Verifier + Metamodeler',
      'tbl.r1c': 'Single linear chat stream',
      'tbl.r2': 'Direct Multi-File IDE Mutation & Hot Reload',
      'tbl.r2w': 'Automatic workspace writes + instant live execution',
      'tbl.r2c': 'Manual copy-paste or external tooling required',
      'tbl.r3': 'Visual Web4 / ONCE Object Graph',
      'tbl.r3w': 'Live topology, animated bus pulses & two-way inspector',
      'tbl.r3c': 'No native object graph',
      'tbl.r4': 'Open Model Architecture',
      'tbl.r4w': 'Native 4.0 engine + bridge to Gemini, Claude, OpenAI & Grok',
      'tbl.r4c': 'Locked into one model vendor',
      'tbl.r5': 'Time-Travel & 1-Click Export Bundle',
      'tbl.r5w': 'Built-in snapshots + standalone HTML export',
      'tbl.r5c': 'No built-in browser versioning',
      'tpl.eyebrow': 'FLAGSHIP LIVING ORGANISMS',
      'tpl.title': 'People & Organisations building together as one organism.',
      'tpl.sub': 'Step directly into a living Web4 ecosystem — connect citizens, organisations, and protocols in one click and watch everything respond live.',
      'tpl.m1': 'WORLD CURRENCY • PEOPLE + ORGS',
      'tpl.t1': 'Eco-backed sovereign world currency where citizen accounts, solar co-ops, merchants, and shared governance grow together as one organism.',
      'tpl.t2': 'Self-sovereign European identity connecting citizen wallets, public eID issuers, universities, and zero-knowledge verifiers seamlessly.',
      'tpl.t3': 'Interactive systemic business and biospheric energy equilibrium simulator with real-time Canvas curve.',
      'tpl.open': 'Open Living Organism →',
      'evo.eyebrow': 'THE GENERATIONAL LEAP',
      'evo.title': 'From WODA 3.1 to WODA 4.0 on ONCE 4.0.',
      'evo.sub': 'Inspired by the original Web4 vision ("Objects in the Browser") — re-engineered from scratch for speed, precision craft, and AI-native systems design.',
      'evo.old': 'Legacy Bootstrap 3, CodeMirror 5, fragile XML component loaders, and static property sheets.',
      'evo.new': 'Zero-dependency ES modules, Obsidian Slate & Cerulean Studio themes, interactive SVG Object Graph, sandboxed live runtime, and 4-agent Omni-Mind Super Intelligence.',
      'cta.title': 'Ready for the next generation of Web4?',
      'cta.sub': 'No login wall, no install. Launch WODA 4.0 directly in your browser and try Omni-Mind live.',
      'cta.btn': 'Launch WODA 4.0 Now →',
      'ft.ide': 'Open IDE',
      'ft.standard': 'AYA° Open Standard',
      'ft.graph': 'ONCE Object Graph',
      'ft.eco': 'Smart Ecology Demo',
    },
  };

  let lang = 'de';
  let theme = localStorage.getItem('woda4_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', theme);

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.getElementById('btn-lang').textContent = lang === 'de' ? 'EN' : 'DE';
    const status = document.getElementById('sc-graph-status');
    if (status) {
      status.textContent = lang === 'de'
        ? `ONCE 4.0 Bus aktiv • 5 UCP-Objekte synchronisiert`
        : `ONCE 4.0 Bus online • 5 UCP objects synced`;
    }
  }

  document.getElementById('btn-lang').addEventListener('click', () => applyLang(lang === 'de' ? 'en' : 'de'));
  document.getElementById('btn-theme').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('woda4_theme', theme);
  });

  // Showcase Tabs
  document.querySelectorAll('.sc-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.sc;
      document.querySelectorAll('.sc-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.sc-panel').forEach((p) => {
        p.classList.toggle('active', p.dataset.scPanel === target);
      });
    });
  });

  // Interactive Hero ONCE 4.0 Graph
  const svg = document.getElementById('hero-once-svg');
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const nodes = [
    { id: 'bus', title: 'ONCE 4.0 Bus', sub: 'Superkernel Core', x: 185, y: 132, color: '#14b8a6', w: 170 },
    { id: 'gw', title: 'Cerulean Gateway', sub: 'UCPServiceObject', x: 24, y: 28, color: '#0ea5e9', w: 158 },
    { id: 'eco', title: 'C2 Energy Ledger', sub: 'UCPDataObject', x: 356, y: 28, color: '#2dd4bf', w: 158 },
    { id: 'ai', title: 'Omni-Mind 4x', sub: 'Cognitive Council', x: 24, y: 236, color: '#38bdf8', w: 158 },
    { id: 'ui', title: 'Live Runtime', sub: 'Web4 Surface', x: 356, y: 236, color: '#fb923c', w: 158 },
  ];
  const edges = [
    ['gw', 'bus'],
    ['eco', 'bus'],
    ['ai', 'bus'],
    ['bus', 'ui'],
    ['gw', 'eco'],
  ];

  let pulseLayer;
  let pulseCount = 0;

  function renderHeroGraph() {
    svg.innerHTML = '';
    const edgeG = document.createElementNS(SVG_NS, 'g');
    pulseLayer = document.createElementNS(SVG_NS, 'g');
    const nodeG = document.createElementNS(SVG_NS, 'g');

    edges.forEach(([a, b], i) => {
      const n1 = nodes.find((n) => n.id === a);
      const n2 = nodes.find((n) => n.id === b);
      const x1 = n1.x + n1.w / 2;
      const y1 = n1.y + 27;
      const x2 = n2.x + n2.w / 2;
      const y2 = n2.y + 27;
      const p = document.createElementNS(SVG_NS, 'path');
      p.setAttribute('d', `M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 - 14} ${x2} ${y2}`);
      p.setAttribute('class', 'hg-edge');
      p.setAttribute('id', `hg-e-${i}`);
      edgeG.appendChild(p);
    });

    nodes.forEach((n) => {
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'hg-node');
      g.setAttribute('transform', `translate(${n.x},${n.y})`);
      g.style.cursor = 'pointer';
      g.innerHTML = `
        <rect width="${n.w}" height="54"></rect>
        <circle cx="15" cy="27" r="4.5" fill="${n.color}"></circle>
        <text x="27" y="23" class="hg-title">${n.title}</text>
        <text x="27" y="39" class="hg-sub">${n.sub}</text>
      `;
      g.addEventListener('click', () => emitPulse(n.title));
      nodeG.appendChild(g);
    });

    svg.append(edgeG, pulseLayer, nodeG);
  }

  function emitPulse(origin = 'ONCE Bus') {
    pulseCount++;
    const status = document.getElementById('sc-graph-status');
    status.textContent = lang === 'de'
      ? `Pulse #${pulseCount} von ${origin} • 5 UCP-Objekte synchronisiert`
      : `Pulse #${pulseCount} from ${origin} • 5 UCP objects synced`;

    edges.forEach((_, idx) => {
      const path = svg.querySelector(`#hg-e-${idx}`);
      if (!path) return;
      const total = path.getTotalLength();
      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('r', '4');
      dot.setAttribute('fill', idx % 2 ? '#2dd4bf' : '#38bdf8');
      pulseLayer.appendChild(dot);

      const start = performance.now();
      const dur = 640 + idx * 70;
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const pt = path.getPointAtLength(t * total);
        dot.setAttribute('cx', pt.x);
        dot.setAttribute('cy', pt.y);
        if (t < 1) requestAnimationFrame(step);
        else dot.remove();
      };
      requestAnimationFrame(step);
    });
  }

  renderHeroGraph();
  document.getElementById('sc-pulse-btn').addEventListener('click', () => {
    document.querySelector('.sc-tab[data-sc="graph"]').click();
    emitPulse('Superkernel');
  });
  setTimeout(() => emitPulse('ONCE 4.0 Boot'), 700);
})();
