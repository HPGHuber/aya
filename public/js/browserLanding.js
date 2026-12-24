/**
 * AYA PROTOCOL Landing Page (/browser) — Live Interactive aya:// Resolver Preview,
 * Sovereign AYA°DID Initialization, DE/EN Switch, and Theme Toggle.
 */

import { AyaNameSystem } from './ayaNames.js';

const I18N = {
  de: {
    'nav.benefits': 'Vorteile',
    'nav.compare': 'ICANN vs. AYA°',
    'nav.domains': 'aya:// Welten',
    'nav.standard': 'Open Standard',
    'nav.launch': 'aya://woda starten →',
    'hero.eyebrow': 'AYA PROTOCOL • ANS 1.0 • OHNE PUNKT • OHNE TLD • OHNE ICANN',
    'hero.title': 'Ein neues Internet — ohne Punkt, ohne ICANN und quantensicher ab Werk.',
    'hero.lead': 'Mit AYA PROTOCOL und dem installierbaren AYA° Browser erreichst du aya://woda, aya://neco und aya://eudi direkt ohne .com, ohne DNS-Server und ohne Zertifikatsstellen — geschützt durch Post-Quantum AYA°DID auf jedem Smartphone und Computer.',
    'hero.cta1': 'AYA° Browser öffnen (aya://woda) →',
    'hero.cta2': 'Eigene aya:// Domain sichern',
    'hero.m1': 'DNS & ICANN',
    'hero.m2': 'Auflösung lokal',
    'hero.m3': 'Kryptografie',
    'hero.m4': 'Domain-Gebühr',
    'demo.resolve': 'Auflösen',
    'demo.hint': 'Tipp: Tippe oben jeden freien Namen ein (z. B. berlin oder solar)',
    'demo.open': 'Live im AYA° Browser öffnen →',
    'ben.eyebrow': 'SECHS GRÜNDE FÜR DAS NEUE INTERNET',
    'ben.title': 'Alles, was dem alten Web fehlte — direkt im Protokoll vereint.',
    'ben.sub': 'Kein Flickwerk aus DNS, Passwörtern, Domain-Miete und Cloud-Abhängigkeit. AYA PROTOCOL löst Adressierung, Identität, Vertrauen und Ausführung in einer einzigen sauberen Architektur.',
    'b1.t': 'Ohne Punkt. Ohne TLD. Ohne ICANN.',
    'b1.b': 'Adressen wie aya://woda, aya://neco oder aya://eudi brauchen weder .com noch .de. Namen sind kryptografische ANS-1.0-Records — keine Mietobjekte zentraler Registrare.',
    'b2.t': 'Post-Quantum-sicher mit AYA°DID',
    'b2.b': 'Jeder Mensch und jede Organisation besitzt eine souveräne did:aya:pq1-… Identität mit Hybrid-Schutz aus ML-KEM-1024, ML-DSA-87, ECDSA P-384 und SHA-512 — Schlüssel verlassen niemals dein Gerät.',
    'b3.t': '0 DNS · 0 CA · 0 zentrale Server',
    'b3.b': 'Kein DNS-Spoofing, keine ablaufenden SSL-Zertifikate, kein Server-Ausfall. Auflösung erfolgt lokal in unter 1 ms über den Offline-Service-Worker und P2P-Synchronisation.',
    'b4.t': 'Installierbar wie eine Apple-App',
    'b4.b': 'Der AYA° Browser läuft als native PWA auf iPhone, Android, Mac, Windows und Linux — mit Multi-Tabs, Trust-Inspector, Offline-Modus und direktem web+aya:// Protokoll-Handler.',
    'b5.t': 'Eigene aya:// Domain in 3 Sekunden',
    'b5.b': 'Registriere jeden freien punktlosen Namen (z. B. aya://solar oder aya://muenchen) für 0 € direkt mit deiner AYA°DID, starte sofort eine serverlose Seite und exportiere den signierten Record.',
    'b6.t': 'Offener Weltstandard für Devs & KIs',
    'b6.b': 'MIT-lizenziert auf github.com/HPGHuber/aya, 1-Tag-SDK (aya-sdk.js), offene JSON-Schemas und llms.txt — damit jede Website und jede KI weltweit den Standard sofort nutzen kann.',
    'cmp.eyebrow': 'DER PARADIGMENWECHSEL',
    'cmp.title': 'Klassisches ICANN-Internet vs. AYA PROTOCOL.',
    'tbl.c1': 'Ebene',
    'tbl.c2': 'Klassisches Web (HTTPS + DNS + ICANN)',
    'tbl.r1': 'Domain-Format',
    'tbl.r1a': 'https://beispiel.com (Punkt + TLD-Zwang)',
    'tbl.r1b': 'aya://woda, aya://neco, aya://eudi (punktlos)',
    'tbl.r2': 'Eigentum & Kosten',
    'tbl.r2a': 'Jährliche Miete bei ICANN-Registraren, kündbar',
    'tbl.r2b': 'Kryptografisches Eigentum über deine AYA°DID (0 €)',
    'tbl.r3': 'Vertrauen & Sicherheit',
    'tbl.r3a': 'Zentrale Certificate Authorities (CA) & klassisches RSA/ECDSA',
    'tbl.r3b': 'Selbstzertifizierend • Post-Quantum Hybrid (FIPS 203/204 + SHA-512)',
    'tbl.r4': 'Verfügbarkeit',
    'tbl.r4a': 'Fällt aus bei Server-, Cloud- oder DNS-Störung',
    'tbl.r4b': 'Serverless Offline Service Worker + P2P Mesh (< 1 ms)',
    'tbl.r5': 'Identität & Finanzen',
    'tbl.r5a': 'Hunderte Passwörter, Tracking & abgeschottete Zahlsysteme',
    'tbl.r5b': 'Nativ vereint mit EUDI Wallet & NECO Weltwährung',
    'dom.eyebrow': 'SOFORT ERLEBBAR IM AYA° BROWSER',
    'dom.title': 'Die ersten punktlosen Genesis-Domains — mit einem Klick live.',
    'd.woda': 'Menschen & Organisationen entwickeln gemeinsam in einem lebendigen Web4-Organismus mit 4-Agenten Omni-Mind.',
    'd.neco': 'Ökologisch gedeckte Weltwährung für Bürger, Energie-Genossenschaften, Händler und transparente Governance.',
    'd.eudi': 'Souveräne europäische Identität mit Zero-Knowledge-Nachweisen und Post-Quantum AYA°DID-Bindung.',
    'd.forge': 'Dezentraler GitHub- & GitLab-Ersatz mit SHA-256 Objekt-DAG, 4-Agenten-CI-Gate und P2P-Sync.',
    'd.std': 'Offene Spezifikation, 3-Zeilen-SDK, JSON-Schemas, Live-Validator und Global Uniting Charter.',
    'd.namesTitle': 'Deinen eigenen Namen sichern',
    'd.names': 'Signiere deinen eigenen punktlosen Namen (z. B. aya://solar) sofort mit deiner AYA°DID — kostenlos & ohne ICANN.',
    'u.kicker': 'FÜR MENSCHEN & SMARTPHONES',
    'u.title': 'In 10 Sekunden als App auf deinem Gerät.',
    'u.s1': 'Öffne den AYA° Browser direkt über aya://woda — ohne Account, ohne Passwort.',
    'u.s2': 'Tippe auf „App installieren“ (iPhone: Teilen → Home-Bildschirm · Android/PC: App installieren).',
    'u.s3': 'Deine Post-Quantum AYA°DID wird lokal erzeugt — ab sofort laufen aya://woda, aya://neco und aya://eudi sogar offline.',
    'u.btn1': 'AYA° Browser jetzt starten →',
    'u.btn2': 'Punktlose Domain sichern',
    'dev.kicker': 'FÜR ENTWICKLER, WEBSITES & KIS',
    'dev.title': 'Jede Website spricht AYA PROTOCOL in 3 Zeilen.',
    'dev.copy': 'Snippet kopieren',
    'cta.title': 'Bereit für das Web nach ICANN?',
    'cta.sub': 'Starte jetzt direkt in aya://woda, verbinde dich mit aya://neco oder teile den offenen Standard mit jedem Menschen und Entwickler.',
    'cta.b1': 'AYA° Browser öffnen →',
    'cta.b2': 'AYA-RFC-0001 lesen',
  },
  en: {
    'nav.benefits': 'Benefits',
    'nav.compare': 'ICANN vs. AYA°',
    'nav.domains': 'aya:// Spaces',
    'nav.standard': 'Open Standard',
    'nav.launch': 'Launch aya://woda →',
    'hero.eyebrow': 'AYA PROTOCOL • ANS 1.0 • NO DOTS • NO TLD • NO ICANN',
    'hero.title': 'A new Internet — dotless, ICANN-free, and post-quantum secure by default.',
    'hero.lead': 'With AYA PROTOCOL and the installable AYA° Browser, you open aya://woda, aya://neco, and aya://eudi directly without .com, without DNS servers, and without Certificate Authorities — protected by sovereign Post-Quantum AYA°DID on every phone and computer.',
    'hero.cta1': 'Open AYA° Browser (aya://woda) →',
    'hero.cta2': 'Claim Your aya:// Domain',
    'hero.m1': 'DNS & ICANN',
    'hero.m2': 'Local Resolution',
    'hero.m3': 'Cryptography',
    'hero.m4': 'Domain Rent',
    'demo.resolve': 'Resolve',
    'demo.hint': 'Tip: Type any free dotless name above (e.g. berlin or solar)',
    'demo.open': 'Open Live in AYA° Browser →',
    'ben.eyebrow': 'SIX REASONS FOR THE NEW INTERNET',
    'ben.title': 'Everything the old Web was missing — unified in one open protocol.',
    'ben.sub': 'No more patchwork of DNS, passwords, domain rent, and cloud lock-in. AYA PROTOCOL unifies naming, sovereign identity, cryptographic trust, and serverless execution.',
    'b1.t': 'No Dots. No TLD. No ICANN.',
    'b1.b': 'Addresses like aya://woda, aya://neco, or aya://eudi need no .com or .de. Names are self-certifying ANS 1.0 records — never rented from central registrars.',
    'b2.t': 'Post-Quantum Safe with AYA°DID',
    'b2.b': 'Every person and organisation owns a sovereign did:aya:pq1-… identity combining ML-KEM-1024, ML-DSA-87, live ECDSA P-384, and SHA-512 — private keys never leave your device.',
    'b3.t': '0 DNS · 0 CA · 0 Central Servers',
    'b3.b': 'No DNS spoofing, no expiring SSL certificates, no cloud outage. Resolution runs locally in under 1 ms via offline Service Worker and P2P sync.',
    'b4.t': 'Installable Like an Apple App',
    'b4.b': 'The AYA° Browser installs cleanly as a PWA on iPhone, Android, Mac, Windows, and Linux — with multi-tabs, trust inspector, offline mode, and native web+aya:// protocol support.',
    'b5.t': 'Claim Your aya:// Domain in 3 Seconds',
    'b5.b': 'Sign any unclaimed dotless name (like aya://solar or aya://berlin) for €0 directly with your AYA°DID, launch a live serverless page instantly, and export your signed record.',
    'b6.t': 'Open Global Standard for Devs & AI',
    'b6.b': 'MIT-licensed on github.com/HPGHuber/aya, 1-tag SDK (aya-sdk.js), open JSON schemas, and llms.txt — ready for every website, programmer, and AI agent worldwide.',
    'cmp.eyebrow': 'THE PARADIGM SHIFT',
    'cmp.title': 'Classic ICANN Internet vs. AYA PROTOCOL.',
    'tbl.c1': 'Layer',
    'tbl.c2': 'Classic Web (HTTPS + DNS + ICANN)',
    'tbl.r1': 'Domain Format',
    'tbl.r1a': 'https://example.com (dot + TLD required)',
    'tbl.r1b': 'aya://woda, aya://neco, aya://eudi (dotless)',
    'tbl.r2': 'Ownership & Cost',
    'tbl.r2a': 'Annual registrar rent, revocable by central policy',
    'tbl.r2b': 'Cryptographic ownership via your AYA°DID (€0)',
    'tbl.r3': 'Trust & Security',
    'tbl.r3a': 'Central Certificate Authorities & classical RSA/ECDSA',
    'tbl.r3b': 'Self-Certifying • Post-Quantum Hybrid (FIPS 203/204 + SHA-512)',
    'tbl.r4': 'Resilience',
    'tbl.r4a': 'Breaks when origin servers, clouds, or DNS go down',
    'tbl.r4b': 'Serverless Offline Service Worker + P2P Mesh (< 1 ms)',
    'tbl.r5': 'Identity & Finance',
    'tbl.r5a': 'Hundreds of passwords, trackers & walled payment silos',
    'tbl.r5b': 'Natively unified with EUDI Wallet & NECO World Currency',
    'dom.eyebrow': 'TRY LIVE IN AYA° BROWSER',
    'dom.title': 'The first dotless Genesis domains — live in one click.',
    'd.woda': 'People & Organisations co-creating side-by-side in one living Web4 organism with 4-agent Omni-Mind.',
    'd.neco': 'Ecological sovereign world currency connecting citizens, solar co-ops, merchants, and governance.',
    'd.eudi': 'Self-sovereign European identity with zero-knowledge proofs and post-quantum AYA°DID binding.',
    'd.forge': 'Decentralized GitHub & GitLab replacement with SHA-256 object DAG, 4-agent CI gate, and P2P sync.',
    'd.std': 'Open specification, 3-line SDK, JSON schemas, live Conformance Validator, and Global Charter.',
    'd.namesTitle': 'Claim your own dotless name',
    'd.names': 'Sign your own dotless name (e.g. aya://solar) immediately with your AYA°DID — free & zero ICANN.',
    'u.kicker': 'FOR PEOPLE & PHONES',
    'u.title': 'On your device as an app in 10 seconds.',
    'u.s1': 'Open AYA° Browser straight on aya://woda — zero account, zero password.',
    'u.s2': 'Tap "Install App" (iPhone: Share → Add to Home Screen · Android/PC: Install App).',
    'u.s3': 'Your Post-Quantum AYA°DID is generated locally — aya://woda, aya://neco, and aya://eudi even keep working offline.',
    'u.btn1': 'Launch AYA° Browser Now →',
    'u.btn2': 'Claim Dotless Domain',
    'dev.kicker': 'FOR DEVELOPERS, WEBSITES & AI AGENTS',
    'dev.title': 'Any website speaks AYA PROTOCOL in 3 lines.',
    'dev.copy': 'Copy Snippet',
    'cta.title': 'Ready for the Web after ICANN?',
    'cta.sub': 'Launch straight into aya://woda, connect with aya://neco, or share the open standard with every human and developer.',
    'cta.b1': 'Open AYA° Browser →',
    'cta.b2': 'Read AYA-RFC-0001',
  },
};

const ans = new AyaNameSystem();
let lang = localStorage.getItem('aya_browser_lang') || 'de';
let theme = localStorage.getItem('woda4_theme') || 'dark';

function showToast(msg) {
  const el = document.getElementById('landing-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window._ayaLandingToast);
  window._ayaLandingToast = setTimeout(() => el.classList.add('hidden'), 2800);
}

function applyLang(next) {
  lang = next;
  localStorage.setItem('aya_browser_lang', lang);
  document.documentElement.lang = lang;
  const dict = I18N[lang] || I18N.de;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });
  const btn = document.getElementById('btn-lang');
  if (btn) btn.textContent = lang === 'de' ? 'EN' : 'DE';
}

function renderDemoResolution(rawUri) {
  const res = ans.resolve(rawUri);
  const input = document.getElementById('demo-uri-input');
  const shield = document.getElementById('demo-shield');
  const badge = document.getElementById('demo-badge');
  const ms = document.getElementById('demo-ms');
  const title = document.getElementById('demo-title');
  const desc = document.getElementById('demo-desc');
  const owner = document.getElementById('demo-owner');
  const hash = document.getElementById('demo-hash');
  const openBtn = document.getElementById('demo-open-real');

  if (input) input.value = res.uri;

  document.querySelectorAll('[data-demo-uri]').forEach((t) => {
    t.classList.toggle('active', t.dataset.demoUri === res.uri);
  });

  if (res.ok && res.record) {
    if (shield) shield.textContent = '● PQ • 0 ICANN';
    if (badge) badge.textContent = '0 DNS • 0 ICANN • PQ VERIFIED';
    if (ms) ms.textContent = `${res.elapsedMs} ms • Serverless Local Root`;
    if (title) title.textContent = res.record.title;
    if (desc) desc.textContent = res.record.description || 'Serverless AYA° Web4 Living Ecosystem.';
    if (owner) owner.textContent = res.record.ownerDid;
    if (hash) hash.textContent = res.record.rootHash || 'sha512-verified';
    if (openBtn) {
      openBtn.href = `/aya?uri=${encodeURIComponent(res.uri)}`;
      openBtn.textContent = lang === 'de' ? `${res.uri} live öffnen →` : `Open ${res.uri} live →`;
    }
  } else {
    const cleanLabel = String(res.name || '').replace(/\..*$/, '');
    if (shield) shield.textContent = '● FREE • 0 €';
    if (badge) badge.textContent = 'AVAILABLE • 0 € • ZERO ICANN';
    if (ms) ms.textContent = `${res.elapsedMs} ms • Instant AYA°DID Claim`;
    if (title) title.textContent = lang === 'de' ? `aya://${cleanLabel} ist noch frei!` : `aya://${cleanLabel} is available!`;
    if (desc) {
      desc.textContent = lang === 'de'
        ? 'Keine Domain-Miete, keine ICANN. Sichere dir diesen punktlosen Namen sofort kostenlos mit deiner Post-Quantum AYA°DID.'
        : 'Zero registrar fees, zero ICANN. Sign and claim this dotless name right now with your Post-Quantum AYA°DID.';
    }
    if (owner) owner.textContent = 'Unclaimed (Available for your AYA°DID)';
    if (hash) hash.textContent = 'Ready to sign with SHA-512 + ECDSA-P384';
    if (openBtn) {
      openBtn.href = `/aya?uri=${encodeURIComponent(`aya://${cleanLabel}`)}`;
      openBtn.textContent = lang === 'de' ? `aya://${cleanLabel} jetzt sichern →` : `Claim aya://${cleanLabel} now →`;
    }
  }
}

async function init() {
  document.documentElement.setAttribute('data-theme', theme);
  applyLang(lang);

  await ans.init();
  renderDemoResolution('aya://woda');

  // Initialize live device AYA°DID via aya-sdk.js
  if (window.AYA?.init) {
    try {
      const aya = await window.AYA.init();
      const userDidEl = document.getElementById('demo-user-did');
      if (userDidEl) userDidEl.textContent = aya.did;
    } catch {}
  }

  document.querySelectorAll('[data-demo-uri]').forEach((btn) => {
    btn.addEventListener('click', () => renderDemoResolution(btn.dataset.demoUri));
  });

  document.getElementById('demo-omnibar-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('demo-uri-input')?.value;
    if (val) renderDemoResolution(val);
  });

  document.getElementById('btn-lang')?.addEventListener('click', () => {
    applyLang(lang === 'de' ? 'en' : 'de');
    renderDemoResolution(document.getElementById('demo-uri-input')?.value || 'aya://woda');
  });

  document.getElementById('btn-theme')?.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('woda4_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  });

  document.getElementById('btn-copy-snippet')?.addEventListener('click', async () => {
    const code = document.getElementById('dev-snippet')?.textContent || '';
    try {
      await navigator.clipboard.writeText(code);
      showToast(lang === 'de' ? 'AYA PROTOCOL SDK-Snippet kopiert ✓' : 'AYA PROTOCOL SDK snippet copied ✓');
    } catch {
      showToast('Copy failed — please select manually.');
    }
  });
}

init();
