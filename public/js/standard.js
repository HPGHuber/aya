/**
 * AYA° Global Open Standard Portal Controller
 * Executes the real /aya-sdk.js live for 1-click user AYA°DID creation,
 * live 3-line builder SDK playground, and real UCP 4.0 / AYA°DID conformance validation.
 */
(async function () {
  const I18N = {
    en: {
      'nav.start': 'Quickstart',
      'nav.validator': 'Validator',
      'nav.spec': 'AYA-RFC-0001',
      'nav.charter': 'Global Charter',
      'nav.overview': 'Overview',
      'nav.open': 'Open WODA 4.0 →',
      'hero.eyebrow': 'AYA-RFC-0001 • PUBLIC DOMAIN & MIT OPEN STANDARD',
      'hero.title': 'One simple open standard uniting the Web, its builders, and every human on Earth.',
      'hero.lead': 'Just as HTML and HTTP united the first Web, aya://, AYA°DID, and ONCE UCP 4.0 give every person, developer, and organisation one effortless, quantum-secure, serverless grammar — zero gatekeepers, zero vendor lock-in, adoptable in three lines of code.',
      'hero.cta1': 'Start in 10 Seconds ↓',
      'hero.cta2': 'Open AYA:// Protocol Studio →',
      'hero.cta3': 'Download aya-sdk.js',
      'qs.eyebrow': 'EFFORTLESS ADOPTION FOR EVERYONE',
      'qs.title': 'As simple as an Apple app for Users. Three lines for Builders.',
      'qs.sub': 'Experience both sides of the global standard — running live right now with zero accounts or servers required.',
      'u.kicker': 'FOR PEOPLE & CITIZENS',
      'u.title': 'Own your quantum-secure AYA°DID in one tap.',
      'u.desc': 'No password, no central provider, no data broker. Generate your personal AYA°DID directly on your device and use it across EUDI Wallets, NECO World Currency, and any AYA-conformant app.',
      'u.btnNew': 'Create Fresh AYA°DID',
      'u.btnDl': 'Download Identity Card',
      'u.linkEudi': 'Use in EUDI Wallet →',
      'u.linkNeco': 'Use in NECO Currency →',
      'b.kicker': 'FOR BUILDERS & ORGANISATIONS',
      'b.title': 'Add aya:// & AYA°DID to any website in 10 seconds.',
      'b.desc': 'Include one open, CORS-enabled script tag — zero build step, zero npm bloat. Works in React, Vue, Next.js, plain HTML, or WODA 4.0.',
      'b.btnRun': 'Run Live SDK Now',
      'b.btnCopy': 'Copy Snippet',
      'val.eyebrow': 'OPEN STANDARD CONFORMANCE ENGINE',
      'val.title': 'Validate any UCP 4.0 Object or AYA°DID Document live.',
      'val.sub': 'Verify interoperability against the open JSON schemas and generate an official AYA°4.0 Conformant badge for your project or organisation.',
      'val.btn': 'Validate Standard',
      'val.copyBadge': 'Copy AYA°4.0 Conformant Badge (SVG)',
      'spec.title': 'Four small primitives that replace the entire fragmented Web2 stack.',
      'spec.sub': 'Every layer is intentionally minimal, human-readable JSON, cryptographically verifiable, and freely implementable in any programming language.',
      'ch.eyebrow': 'THE GLOBAL UNITING CHARTER',
      'ch.title': 'Five principles keeping the Web4 commons open forever.',
      'cta.title': 'Build and grow the Web4 organism together.',
      'cta.sub': 'Launch NECO World Currency, EUDI Wallet, ONCE Forge, or your own ecosystem right inside WODA 4.0.',
      'cta.btn1': 'Open Living Organism →',
      'cta.btn2': 'Open ONCE Forge 4.0',
    },
    de: {
      'nav.start': 'Schnellstart',
      'nav.validator': 'Validator',
      'nav.spec': 'AYA-RFC-0001',
      'nav.charter': 'Welt-Charta',
      'nav.overview': 'Übersicht',
      'nav.open': 'WODA 4.0 öffnen →',
      'hero.eyebrow': 'AYA-RFC-0001 • OFFENER WELT-STANDARD (CC0 / MIT)',
      'hero.title': 'Ein einfacher offener Standard, der das Web, seine Builder und alle Menschen vereint.',
      'hero.lead': 'So wie HTML und HTTP das erste Web vereint haben, geben aya://, AYA°DID und ONCE UCP 4.0 jedem Menschen, Entwickler und jeder Organisation eine mühelose, quantensichere, serverlose Sprache — ohne Gatekeeper, ohne Lock-in, in drei Zeilen Code nutzbar.',
      'hero.cta1': 'In 10 Sekunden starten ↓',
      'hero.cta2': 'AYA:// Protokoll-Studio →',
      'hero.cta3': 'aya-sdk.js laden',
      'qs.eyebrow': 'MÜHELOSE ADOPTION FÜR ALLE',
      'qs.title': 'So einfach wie eine Apple-App für Nutzer. Drei Zeilen für Builder.',
      'qs.sub': 'Erlebe beide Seiten des globalen Standards — direkt live im Browser ohne Konto und ohne zentralen Server.',
      'u.kicker': 'FÜR MENSCHEN & BÜRGER',
      'u.title': 'Besitze deine quantensichere AYA°DID mit einem Klick.',
      'u.desc': 'Kein Passwort, kein zentraler Anbieter, kein Datenhandel. Erstelle deine persönliche AYA°DID direkt auf deinem Gerät für EUDI Wallet, NECO World Currency und jede AYA-App.',
      'u.btnNew': 'Neue AYA°DID erstellen',
      'u.btnDl': 'Identitätskarte laden',
      'u.linkEudi': 'In EUDI Wallet nutzen →',
      'u.linkNeco': 'In NECO Currency nutzen →',
      'b.kicker': 'FÜR BUILDER & ORGANISATIONEN',
      'b.title': 'Integriere aya:// & AYA°DID in 10 Sekunden auf jeder Website.',
      'b.desc': 'Ein offenes, CORS-fähiges Script-Tag — kein Build-Schritt, kein Lock-in. Funktioniert in React, Next.js, Vue, reinem HTML oder WODA 4.0.',
      'b.btnRun': 'SDK jetzt live ausführen',
      'b.btnCopy': 'Code kopieren',
      'val.eyebrow': 'OFFENE STANDARD-PRÜFUNG',
      'val.title': 'Prüfe jedes UCP-4.0-Objekt oder AYA°DID-Dokument live.',
      'val.sub': 'Verifiziere Konformität gegen die offenen JSON-Schemas und kopiere das offizielle AYA°4.0-Conformant-Badge für dein Projekt.',
      'val.btn': 'Standard prüfen',
      'val.copyBadge': 'AYA°4.0 Conformant Badge kopieren (SVG)',
      'spec.title': 'Vier schlanke Bausteine ersetzen den gesamten fragmentierten Web2-Stack.',
      'spec.sub': 'Jede Schicht ist minimal, menschenlesbares JSON, kryptografisch prüfbar und frei in jeder Programmiersprache implementierbar.',
      'ch.eyebrow': 'DIE GLOBALE VEREINIGUNGS-CHARTA',
      'ch.title': 'Fünf Prinzipien, die das Web4-Gemeingut für immer offen halten.',
      'cta.title': 'Lass uns den Web4-Organismus gemeinsam wachsen lassen.',
      'cta.sub': 'Starte NECO World Currency, EUDI Wallet, ONCE Forge oder dein eigenes Ökosystem direkt in WODA 4.0.',
      'cta.btn1': 'Living Organism öffnen →',
      'cta.btn2': 'ONCE Forge 4.0 öffnen',
    },
  };

  let lang = 'en';
  let theme = localStorage.getItem('woda4_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', theme);

  const $ = (id) => document.getElementById(id);

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    const d = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (d[k]) el.textContent = d[k];
    });
    $('btn-lang').textContent = lang === 'en' ? 'DE' : 'EN';
  }

  $('btn-lang').onclick = () => applyLang(lang === 'en' ? 'de' : 'en');
  $('btn-theme').onclick = () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('woda4_theme', theme);
  };

  // 1. Live AYA° Universal SDK Initialization
  let aya = await window.AYA.init();
  $('std-user-did').textContent = aya.did;

  $('btn-std-new-did').onclick = async () => {
    aya = await window.AYA.init({ fresh: true });
    $('std-user-did').textContent = aya.did;
  };

  $('btn-std-download-did').onclick = () => {
    const blob = new Blob([JSON.stringify(aya.didDocument, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${aya.did.replace(/:/g, '_')}.aya-did.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  // 2. Live 3-Line Builder SDK Runner
  $('btn-run-sdk-demo').onclick = async () => {
    const obj = window.AYA.defineObject({
      actorKind: 'org',
      title: 'Global Commons Node',
      owner: aya.did,
      emits: ['commons:unite'],
      properties: { standard: 'AYA-RFC-0001', quantumReady: true },
    });
    const proof = await aya.sign('org:join', obj);
    const out = $('sdk-live-output');
    out.classList.remove('hidden');
    out.textContent = `✓ AYA.init() → ${aya.did}\n✓ AYA.defineObject() → ${obj.id} (UCP 4.0)\n✓ aya.sign('org:join') → SHA-512 ${proof.sha512}… • Verified: ${proof.verified}`;
  };

  $('btn-copy-sdk').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('sdk-snippet').textContent);
      $('btn-copy-sdk').textContent = 'Copied ✓';
      setTimeout(() => { $('btn-copy-sdk').textContent = lang === 'en' ? 'Copy Snippet' : 'Code kopieren'; }, 1600);
    } catch {}
  };

  // 3. Live Conformance Validator + Copyable SVG Badge
  const SAMPLES = {
    neco: {
      id: 'org.neco.WorldCurrency.ReserveCore',
      version: '4.0.0',
      type: 'CoreProtocol',
      actorKind: 'core',
      title: 'NECO Reserve Core',
      owner: 'NECO Reserve Guild',
      emits: ['neco:eco-mint', 'neco:ubi'],
      properties: { backingStandard: '100% Eco-Energy + Commons', accentColor: '#0ea5e9' },
    },
    eudi: {
      id: 'person.eudi.CitizenWallet',
      version: '4.0.0',
      type: 'PersonObject',
      actorKind: 'person',
      title: 'Elena’s EUDI Wallet',
      owner: 'Elena Vance (Citizen)',
      emits: ['eudi:zkp-verified'],
      properties: { selectiveDisclosure: 'Zero-Knowledge (SD-JWT)', accentColor: '#14b8a6' },
    },
  };

  function makeBadgeSvg(valid, score) {
    const color = valid ? '#10b981' : '#f59e0b';
    const label = valid ? `CONFORMANT ${score}%` : `DRAFT ${score}%`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="218" height="28" role="img" aria-label="AYA°4.0 ${label}"><rect width="218" height="28" rx="6" fill="#10161f"/><rect x="100" width="118" height="28" rx="6" fill="${color}"/><text x="50" y="18" fill="#f8fafc" font-family="Inter,sans-serif" font-size="11" font-weight="700" text-anchor="middle">AYA° 4.0</text><text x="159" y="18" fill="#06101b" font-family="Inter,sans-serif" font-size="11" font-weight="700" text-anchor="middle">${label}</text></svg>`;
  }

  let latestBadgeSvg = '';

  function runValidation() {
    const raw = $('val-input').value;
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      $('val-score-badge').textContent = '0 / 100';
      $('val-status-title').textContent = 'Invalid JSON syntax';
      $('val-checks-list').innerHTML = `<div class="val-row"><span class="err">✕</span><span>${e.message}</span></div>`;
      latestBadgeSvg = makeBadgeSvg(false, 0);
      $('val-svg-preview').innerHTML = latestBadgeSvg;
      return;
    }

    const isDid = Boolean(parsed['@context'] || (typeof parsed.id === 'string' && parsed.id.startsWith('did:aya:')));
    const res = isDid ? window.AYA.validateDid(parsed) : window.AYA.validateUcp(parsed);

    $('val-score-badge').textContent = `${res.score} / 100`;
    $('val-status-title').textContent = res.valid
      ? `✓ Valid ${isDid ? 'AYA°DID 1.0 Document' : 'ONCE UCP 4.0 Object'}`
      : `✕ Non-conformant (${res.errors.length} issue${res.errors.length === 1 ? '' : 's'})`;

    const rows = [
      ...res.errors.map((m) => `<div class="val-row"><span class="err">✕</span><span>${m}</span></div>`),
      ...res.warnings.map((m) => `<div class="val-row"><span class="warn">!</span><span>${m}</span></div>`),
    ];
    if (rows.length === 0) {
      rows.push(`<div class="val-row"><span class="ok">✓</span><span>Passes all required and recommended ${isDid ? 'AYA°DID 1.0 (W3C DID Core + PQ Hybrid)' : 'UCP 4.0 Living Object'} standard rules.</span></div>`);
    }
    $('val-checks-list').innerHTML = rows.join('');
    latestBadgeSvg = makeBadgeSvg(res.valid, res.score);
    $('val-svg-preview').innerHTML = latestBadgeSvg;
  }

  document.querySelectorAll('[data-val-sample]').forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll('[data-val-sample]').forEach((b) => b.classList.toggle('active', b === btn));
      const key = btn.dataset.valSample;
      const sample = key === 'did' ? aya.didDocument : SAMPLES[key];
      $('val-input').value = JSON.stringify(sample, null, 2);
      runValidation();
    };
  });

  $('btn-validate').onclick = runValidation;
  $('btn-copy-badge').onclick = async () => {
    try {
      await navigator.clipboard.writeText(latestBadgeSvg);
      $('btn-copy-badge').textContent = 'SVG Badge Copied ✓';
      setTimeout(() => { $('btn-copy-badge').textContent = lang === 'en' ? 'Copy AYA°4.0 Conformant Badge (SVG)' : 'AYA°4.0 Conformant Badge kopieren (SVG)'; }, 1600);
    } catch {}
  };

  $('val-input').value = JSON.stringify(SAMPLES.neco, null, 2);
  runValidation();
})();
