/**
 * AYA.WORLD 96-Second Editorial Cinema Film Engine (v2.0)
 * Faithful to aya.interiorsphere.com/#aya-world:
 *  - True 1.4s smooth cross-dissolves across 6 serene scenes
 *  - Swiss/German editorial left-aligned typography with animated 1px rules
 *  - Zero clunky pill boxes or cyberpunk neon
 *  - 4-column AYA.WORLD architectural metric reveals (Privacy × Security + Finale)
 *  - Warm Felt-Piano arpeggio + deep petrol ambient Web Audio score
 *  - Calm, honest DE/EN voiceover narration, clean subtitles & 1-click WebM HD export
 */

const TOTAL_DURATION = 96;
const CROSSFADE_SEC = 1.4;

const SCENES = [
  {
    id: 0,
    start: 0,
    end: 15,
    img: '/media/film/s1.jpg',
    tone: 'light',
    pan: { sx: 1.0, ex: 1.07, dx: -16, dy: -4 },
    de: {
      chapter: '01 · Ausgangslage',
      chapterSub: 'Getrennte Systeme',
      kicker: 'DIE AUSGANGSLAGE',
      headline: ['GETRENNTE', 'SYSTEME.'],
      subline: 'Staat · Bank · Unternehmen · Plattformen — Dutzende Konten, Passwörter und Abhängigkeit.',
      voice: 'Heute läuft unser Leben auf getrennten Systemen. Der Staat verwaltet unsere Identität. Banken unser Geld. Plattformen unsere Daten. Dazwischen liegen Dutzende Konten, Passwörter — und Abhängigkeit.',
      subs: [
        [0.4, 5.2, 'Heute läuft unser Leben auf getrennten Systemen.'],
        [5.2, 10.2, 'Der Staat verwaltet Identität. Banken unser Geld. Plattformen unsere Daten.'],
        [10.2, 14.8, 'Dazwischen liegen Dutzende Konten, Passwörter — und Abhängigkeit.'],
      ],
    },
    en: {
      chapter: '01 · Starting Point',
      chapterSub: 'Separate Systems',
      kicker: 'THE STARTING POINT',
      headline: ['SEPARATE', 'SYSTEMS.'],
      subline: 'States · Banks · Companies · Platforms — dozens of accounts, passwords, and dependency.',
      voice: 'Today our lives run on separate systems. States manage our identity. Banks manage our money. Platforms manage our data. In between lie dozens of accounts, passwords, and dependency.',
      subs: [
        [0.4, 5.2, 'Today our lives run on separate systems.'],
        [5.2, 10.2, 'States manage identity. Banks manage money. Platforms manage data.'],
        [10.2, 14.8, 'In between lie dozens of accounts, passwords, and dependency.'],
      ],
    },
  },
  {
    id: 1,
    start: 15,
    end: 32,
    img: '/media/film/s2.jpg',
    tone: 'light',
    pan: { sx: 1.02, ex: 1.09, dx: 18, dy: -6 },
    de: {
      chapter: '02 · Gemeinsame Wand',
      chapterSub: 'Connecting. Together.',
      kicker: 'DAS PRINZIP',
      headline: ['ENG VERBUNDEN.', 'GANZ EIGENSTÄNDIG.'],
      subline: 'Jede Blase behält ihren eigenen Raum — und teilt ihre Wände mit anderen. So verbindet AYA.WORLD, ohne zu ersetzen.',
      voice: 'Was wäre, wenn eine offene Ebene diese Welten verbindet — ohne sie zu ersetzen? Wie zwei Seifenblasen, die eine gemeinsame Wand teilen und doch ihren eigenen Raum behalten. Genau so ist AYA World gedacht.',
      subs: [
        [15.4, 21.0, 'Eine offene Ebene, die verbindet, was schon da ist — ohne es zu ersetzen.'],
        [21.0, 27.0, 'Wie zwei Seifenblasen: eine gemeinsame Wand, doch jede behält ihren eigenen Raum.'],
        [27.0, 31.8, 'Eng verbunden. Ganz eigenständig. Genau so ist AYA.WORLD gedacht.'],
      ],
    },
    en: {
      chapter: '02 · Shared Wall',
      chapterSub: 'Connecting. Together.',
      kicker: 'THE PRINCIPLE',
      headline: ['CLOSELY CONNECTED.', 'FULLY AUTONOMOUS.'],
      subline: 'Every sphere keeps its own interior space while sharing walls with others — connecting without replacing.',
      voice: 'What if an open layer connected these worlds without replacing them? Like two soap bubbles sharing a translucent wall while each preserves its own space. That is how AYA World is designed.',
      subs: [
        [15.4, 21.0, 'An open layer that connects what already exists — without replacing it.'],
        [21.0, 27.0, 'Like two soap bubbles sharing a wall while each keeps its own interior space.'],
        [27.0, 31.8, 'Closely connected. Fully autonomous. That is AYA.WORLD.'],
      ],
    },
  },
  {
    id: 2,
    start: 32,
    end: 52,
    img: '/media/film/s3.jpg',
    tone: 'petrol',
    pan: { sx: 1.0, ex: 1.08, dx: -14, dy: 4 },
    de: {
      chapter: '03 · Datenschutz × Sicherheit',
      chapterSub: '1 Wallet · Eine Membran',
      kicker: 'DATENSCHUTZ UND SICHERHEIT',
      headline: ['EINE RUHIGE', 'ARCHITEKTUR.'],
      subline: 'Schlüssel bleiben auf deinem Gerät. Daten werden niemals verkauft.',
      metrics: [
        ['EIGENES GERÄT', 'Schlüssel verlassen dein Telefon nicht'],
        ['KEINE FOTOS', 'BioID bestätigt den Menschen ohne Silo'],
        ['POST-QUANTUM', 'W3C DID · eIDAS 2.0 · FIPS 203/204'],
        ['GEHEIM & PRÜFBAR', 'Geheime Wahl · lückenlose Prüfspur'],
      ],
      voice: 'In der AYA Wallet sind Datenschutz und Sicherheit kein Widerspruch mehr. Deine kryptografischen Schlüssel bleiben ausschließlich auf deinem eigenen Gerät. Eine Lebenderkennung bestätigt den Menschen — ganz ohne Fotos zu speichern. Nach außen schützt eine quantensichere, nachprüfbare Architektur. Deine Daten werden niemals verkauft.',
      subs: [
        [32.5, 38.0, 'In der AYA Wallet sind Datenschutz und Sicherheit kein Widerspruch mehr.'],
        [38.0, 44.5, 'Schlüssel bleiben lokal auf deinem Gerät — BioID bestätigt ohne Fotos zu speichern.'],
        [44.5, 51.6, 'Quantensicher nach außen, privat im Inneren. Deine Daten werden niemals verkauft.'],
      ],
    },
    en: {
      chapter: '03 · Privacy × Security',
      chapterSub: '1 Wallet · One Membrane',
      kicker: 'PRIVACY AND SECURITY',
      headline: ['ONE CALM', 'ARCHITECTURE.'],
      subline: 'Keys stay strictly on your device. Your data is never sold.',
      metrics: [
        ['ON YOUR DEVICE', 'Keys never leave your own phone'],
        ['NO PHOTOS STORED', 'BioID verifies one human without silos'],
        ['POST-QUANTUM', 'W3C DID · eIDAS 2.0 · FIPS 203/204'],
        ['PRIVATE & AUDITABLE', 'Secret ballots · unbroken proof trail'],
      ],
      voice: 'Inside the AYA Wallet, privacy and security are no longer opposites. Your cryptographic keys stay exclusively on your own device. Liveness detection verifies one human without ever storing photos. Outside, a post-quantum auditable architecture protects you. Your data is never sold.',
      subs: [
        [32.5, 38.0, 'Inside the AYA Wallet, privacy and security are no longer opposites.'],
        [38.0, 44.5, 'Keys remain strictly on your device — BioID verifies without storing photos.'],
        [44.5, 51.6, 'Quantum-safe outside, private within. Your data is never sold.'],
      ],
    },
  },
  {
    id: 3,
    start: 52,
    end: 68,
    img: '/media/film/s4.jpg',
    tone: 'petrol',
    pan: { sx: 1.03, ex: 1.1, dx: 16, dy: -6 },
    de: {
      chapter: '04 · Offenes Protokoll',
      chapterSub: 'WODA:ONCE & aya://',
      kicker: 'OFFENES PROTOKOLL · AYA UNION',
      headline: ['VERBINDEN, WAS', 'SCHON DA IST.'],
      subline: 'WODA:ONCE macht digitale Dinge zu deinen eigenen WebObjects — erreichbar über punktlose Adressen wie aya://woda, aya://neco und aya://eudi, ganz ohne ICANN.',
      voice: 'Darunter liegt kein Konzern, sondern ein offenes Protokoll: WODA ONCE macht digitale Dinge zu deinen eigenen WebObjects. Über punktlose Adressen wie aya woda, aya neco oder aya eudi greifst du direkt und unabhängig von ICANN zu — getragen von der gemeinnützigen AYA Union.',
      subs: [
        [52.4, 58.2, 'WODA:ONCE macht digitale Dinge zu deinen eigenen WebObjects.'],
        [58.2, 63.5, 'Punktlose Adressen wie aya://woda, aya://neco und aya://eudi — ohne ICANN.'],
        [63.5, 67.8, 'Unabhängig von einzelnen Konzernen — getragen von der gemeinnützigen AYA Union.'],
      ],
    },
    en: {
      chapter: '04 · Open Protocol',
      chapterSub: 'WODA:ONCE & aya://',
      kicker: 'OPEN PROTOCOL · AYA UNION',
      headline: ['CONNECTING WHAT', 'ALREADY EXISTS.'],
      subline: 'WODA:ONCE turns digital assets into user-owned WebObjects — reachable via dotless aya://woda, aya://neco, and aya://eudi with zero ICANN.',
      voice: 'Beneath it sits no monopoly, but an open protocol. WODA ONCE turns digital objects into your own WebObjects. Through dotless addresses like aya woda, aya neco, and aya eudi, you connect directly without ICANN — stewarded by the non-profit AYA Union.',
      subs: [
        [52.4, 58.2, 'WODA:ONCE turns digital things into user-owned WebObjects.'],
        [58.2, 63.5, 'Dotless addresses like aya://woda, aya://neco, and aya://eudi — zero ICANN.'],
        [63.5, 67.8, 'Independent of any single corporation — held by the non-profit AYA Union.'],
      ],
    },
  },
  {
    id: 4,
    start: 68,
    end: 82,
    img: '/media/film/s5.jpg',
    tone: 'documentary',
    pan: { sx: 1.0, ex: 1.07, dx: -12, dy: -4 },
    de: {
      chapter: '05 · Im Alltag',
      chapterSub: 'NECO & Fünfseenland',
      kicker: 'IM ALLTAG · AB FÜNFSEENLAND',
      headline: ['WIR GESTALTEN', 'DEN ÜBERGANG.'],
      subline: 'NECO Positives Geld · Fair vergütete Empathiearbeit · Energie-Genossenschaften · 10 % Gemeinwohl-Quote.',
      voice: 'Und Schritt für Schritt wird daraus Alltag — beginnend in der Region, im Fünfseenland. Mit NECO als positivem Geld für Empathiearbeit, Energie-Genossenschaften und regionale Märkte. Getragen von zwei Säulen: Gemeinwohl und Wirtschaft Hand in Hand.',
      subs: [
        [68.4, 73.5, 'Schritt für Schritt wird daraus Alltag — beginnend im Fünfseenland.'],
        [73.5, 78.2, 'Mit NECO als positivem Geld für Empathiearbeit, Solarparks und regionale Märkte.'],
        [78.2, 81.8, 'Zwei Säulen: Gemeinwohl und Wirtschaft Hand in Hand.'],
      ],
    },
    en: {
      chapter: '05 · Everyday Life',
      chapterSub: 'NECO & Fünfseenland',
      kicker: 'EVERYDAY LIFE · STARTING REGIONALLY',
      headline: ['SHAPING THE', 'TRANSITION.'],
      subline: 'NECO positive money · Fairly rewarded empathy work · Energy cooperatives · 10% commons share.',
      voice: 'Step by step it becomes everyday life — beginning regionally in Fünfseenland. With NECO as positive money for empathy work, solar cooperatives, and local markets. Built on two pillars: commons and business hand in hand.',
      subs: [
        [68.4, 73.5, 'Step by step it becomes everyday life — starting regionally in Fünfseenland.'],
        [73.5, 78.2, 'With NECO positive money for empathy work, clean energy, and local markets.'],
        [78.2, 81.8, 'Two pillars working hand in hand: commons and business.'],
      ],
    },
  },
  {
    id: 5,
    start: 82,
    end: 96,
    img: '/media/film/s3.jpg',
    tone: 'petrol-finale',
    pan: { sx: 1.12, ex: 1.02, dx: 48, dy: 0 },
    de: {
      chapter: '06 · AYA.WORLD',
      chapterSub: 'Das Gemeingut',
      kicker: 'VISION UND KONZEPT',
      headline: ['AYA.WORLD'],
      subline: 'Das digitale Gemeingut der Menschheit · Connecting. Together.',
      metrics: [
        ['1 WALLET', 'für Identität, Geld und Rechte'],
        ['OFFEN', 'Protokoll ohne einzelnen Eigentümer'],
        ['GEMEINNÜTZIG', 'AYA Union als Trägerin'],
        ['SCHRITT FÜR SCHRITT', 'Organisationen docken an'],
      ],
      voice: 'Eine Wallet. Ein offenes Protokoll. Gemeinnützig getragen. Schritt für Schritt. AYA World — das digitale Gemeingut der Menschheit. Connecting. Together.',
      subs: [
        [82.4, 88.5, 'Eine Wallet. Ein offenes Protokoll. Gemeinnützig getragen. Schritt für Schritt.'],
        [88.5, 95.8, 'AYA.WORLD — das digitale Gemeingut der Menschheit. Connecting. Together.'],
      ],
    },
    en: {
      chapter: '06 · AYA.WORLD',
      chapterSub: 'Digital Commons',
      kicker: 'VISION AND CONCEPT',
      headline: ['AYA.WORLD'],
      subline: 'The digital commons of humanity · Connecting. Together.',
      metrics: [
        ['1 WALLET', 'for identity, money, and rights'],
        ['OPEN', 'protocol without a single owner'],
        ['NON-PROFIT', 'stewarded by the AYA Union'],
        ['STEP BY STEP', 'organisations connect at their pace'],
      ],
      voice: 'One wallet. One open protocol. Non-profit stewardship. Step by step. AYA World — the digital commons of humanity. Connecting. Together.',
      subs: [
        [82.4, 88.5, 'One wallet. One open protocol. Non-profit stewardship. Step by step.'],
        [88.5, 95.8, 'AYA.WORLD — the digital commons of humanity. Connecting. Together.'],
      ],
    },
  },
];

const UI_I18N = {
  de: {
    'nav.protocol': 'AYA Protocol',
    'nav.browser': 'aya://woda',
    'nav.standard': 'Open Standard',
    'intro.crumb': 'START / AYA.WORLD / IMAGEFILM',
    'intro.title': 'AYA.WORLD IN 96 SEKUNDEN.',
    'intro.lead': 'Wie getrennte Systeme durch eine offene Ebene zusammenwachsen — und warum Datenschutz und Sicherheit in der AYA Wallet kein Widerspruch mehr sind.',
    'ui.playTitle': 'FILM ABSPIELEN · 1:36',
    'ui.playSub': 'Ruhiges Felt-Piano · Sprechertext · Untertitel',
    'ui.recording': 'HD-Export läuft · Datei wird am Ende automatisch geladen',
    'ui.export': '↓ Video (.webm)',
    'det.kicker': 'DATENSCHUTZ UND SICHERHEIT · IM DETAIL',
    'det.title': 'Eng verbunden. Ganz eigenständig.',
    'det.intro': 'Wie zwei Seifenblasen, die eine gemeinsame Wand teilen und doch ihren eigenen Raum behalten, verbindet AYA.WORLD Identität, Geld, Eigentum und Mitbestimmung — ohne zentrale Datensilos.',
    'p1.t': 'Schlüssel bleiben auf deinem Gerät.',
    'p1.b': 'Kryptografische Schlüssel entstehen direkt in deiner Hand (W3C DID, eIDAS 2.0 / walt.id, Post-Quantum-Hybrid). Passwortloses Anmelden, KYC ohne Datensilos — deine Daten werden niemals verkauft.',
    'p2.t': 'Mensch bestätigt — keine Fotos gespeichert.',
    'p2.b': 'Eine einmalige Lebenderkennung schützt vor Bots und Doppelkonten, ohne biometrische Datenbanken aufzubauen. Es werden ausdrücklich keine Fotos gespeichert.',
    'p3.t': 'WODA:ONCE, aya:// und Prüfspur.',
    'p3.b': 'Punktlose Adressen wie aya://woda, aya://neco und aya://eudi laufen ohne ICANN und ohne DNS-Tracking. Jede Änderung bleibt kryptografisch nachprüfbar — wo eine Wahl geheim sein muss, bleibt sie geheim.',
    'p4.t': 'Gemeinnützig getragen, offen für alle.',
    'p4.b': 'Die gemeinnützige AYA Union hält das offene Protokoll unabhängig von einzelnen Konzernen oder Banken; die AYA Holding speist eine feste 10-%-Gemeinwohl-Quote in AYA Commons und den regionalen Übergang ab Münsing im Fünfseenland.',
    'next.title': 'Direkt in AYA.WORLD und aya://woda eintauchen.',
    'next.b1': 'aya://woda im AYA° Browser →',
    'next.b2': 'AYA Protocol Übersicht',
  },
  en: {
    'nav.protocol': 'AYA Protocol',
    'nav.browser': 'aya://woda',
    'nav.standard': 'Open Standard',
    'intro.crumb': 'START / AYA.WORLD / IMAGE FILM',
    'intro.title': 'AYA.WORLD IN 96 SECONDS.',
    'intro.lead': 'How separate systems connect through one open layer — and why privacy and security inside the AYA Wallet are no longer opposites.',
    'ui.playTitle': 'PLAY FILM · 1:36',
    'ui.playSub': 'Soft Felt Piano · Voiceover · Subtitles',
    'ui.recording': 'HD export running · file will download automatically at end',
    'ui.export': '↓ Video (.webm)',
    'det.kicker': 'PRIVACY AND SECURITY · IN DETAIL',
    'det.title': 'Closely connected. Fully autonomous.',
    'det.intro': 'Like two soap bubbles sharing a wall while keeping their own space, AYA.WORLD unites identity, money, assets, and participation without central data silos.',
    'p1.t': 'Keys remain on your device.',
    'p1.b': 'Cryptographic keys are minted directly in your hand (W3C DID, eIDAS 2.0 / walt.id, post-quantum hybrid). Passwordless sign-in, KYC without data silos — your data is never sold.',
    'p2.t': 'Human verified — no photos stored.',
    'p2.b': 'One-time BioID liveness detection prevents bots and duplicate accounts without building a biometric surveillance database. No photos are stored.',
    'p3.t': 'WODA:ONCE, aya://, and audit trail.',
    'p3.b': 'Dotless addresses like aya://woda, aya://neco, and aya://eudi run without ICANN or DNS tracking. Every change stays cryptographically auditable — and secret ballots remain secret.',
    'p4.t': 'Non-profit stewardship, open to all.',
    'p4.b': 'The non-profit AYA Union stewards the open protocol independent of any corporation or bank; AYA Holding channels a fixed 10% commons share into AYA Commons, starting regionally in Fünfseenland.',
    'next.title': 'Explore AYA.WORLD and aya://woda live.',
    'next.b1': 'Open aya://woda in AYA° Browser →',
    'next.b2': 'AYA Protocol Overview',
  },
};

/* ---------- WARM FELT-PIANO & PETROL-PAD WEB AUDIO SCORE ---------- */
class FeltPianoScore {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.dest = null;
    this.padOscs = [];
    this.enabled = true;
    this.running = false;
    this.sceneIdx = 0;
    this.noteTimer = null;
    this.step = 0;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();

    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;

    this.dest = this.ctx.createMediaStreamDestination();
    this.master.connect(this.ctx.destination);
    this.master.connect(this.dest);

    // Very soft deep petrol ambient warmth underneath the felt piano
    const padFilter = this.ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 540;
    padFilter.connect(this.master);

    [146.83, 220.0, 293.66].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const g = this.ctx.createGain();
      g.gain.value = i === 0 ? 0.14 : 0.07;
      osc.connect(g);
      g.connect(padFilter);
      osc.start();
      this.padOscs.push(osc);
    });
  }

  _playPianoNote(freq, velocity = 0.16) {
    if (!this.ctx || !this.running || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.value = freq;
    osc2.frequency.value = freq * 2;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 2.2);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 2.9);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(env);
    env.connect(this.master);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 3.0);
    osc2.stop(now + 3.0);
  }

  setScene(idx) {
    this.sceneIdx = idx;
    if (!this.ctx) return;
    const padRoots = [
      [146.83, 220.0, 261.63], // D minor 7 (contemplative)
      [130.81, 196.0, 246.94], // C maj7 (clarity)
      [110.0, 164.81, 220.0],  // A minor 9 (deep petrol calm)
      [116.54, 174.61, 220.0], // Bb maj7 (warm expansion)
      [130.81, 196.0, 261.63], // C sus2 / Fünfseenland morning
      [146.83, 220.0, 293.66], // D add9 (serene resolution)
    ];
    const target = padRoots[idx] || padRoots[0];
    const now = this.ctx.currentTime;
    this.padOscs.forEach((osc, i) => {
      osc.frequency.cancelScheduledValues(now);
      osc.frequency.linearRampToValueAtTime(target[i], now + 1.5);
    });
  }

  play(sceneIdx) {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.running = true;
    this.setScene(sceneIdx);
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.linearRampToValueAtTime(this.enabled ? 0.42 : 0.0001, now + 0.8);

    clearInterval(this.noteTimer);
    const arpeggios = [
      [293.66, 349.23, 440.0, 523.25], // Dm7
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [233.08, 293.66, 349.23, 440.0], // Bbmaj7
      [261.63, 329.63, 392.0, 523.25], // C
      [293.66, 369.99, 440.0, 587.33], // Dmaj (gentle uplifting finale)
    ];
    this._playPianoNote(arpeggios[this.sceneIdx][0], 0.14);
    this.noteTimer = setInterval(() => {
      if (!this.running || !this.enabled) return;
      const notes = arpeggios[this.sceneIdx] || arpeggios[0];
      const note = notes[this.step % notes.length];
      this.step += 1;
      this._playPianoNote(note, 0.11 + (this.step % 2) * 0.03);
    }, 930); // ~64 BPM serene felt piano pulse
  }

  pause() {
    this.running = false;
    clearInterval(this.noteTimer);
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.linearRampToValueAtTime(0.0001, now + 0.5);
  }

  setEnabled(flag) {
    this.enabled = flag;
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.linearRampToValueAtTime(this.running && this.enabled ? 0.42 : 0.0001, now + 0.4);
  }
}

/* ---------- MAIN EDITORIAL CINEMA PLAYER ---------- */
class AyaWorldFilmPlayer {
  constructor() {
    this.canvas = document.getElementById('film-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.score = new FeltPianoScore();
    this.images = new Map();
    this.lang = localStorage.getItem('aya_browser_lang') || 'de';
    this.playing = false;
    this.currentTime = 0;
    this.lastTs = 0;
    this.lastSpokenScene = -1;
    this.voiceEnabled = true;
    this.subsEnabled = true;
    this.recorder = null;
    this.recChunks = [];
  }

  toast(msg) {
    const el = document.getElementById('film-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
  }

  init() {
    this._renderActIndex();
    this._bindControls();
    this._applyLang();
    this._drawFrame(0);
    // Load scenes asynchronously so page load never blocks
    this._loadImagesAsync();
    requestAnimationFrame((ts) => this._tick(ts));
  }

  _loadImagesAsync() {
    const uniqueSrcs = [...new Set(SCENES.map((s) => s.img))];
    uniqueSrcs.forEach((src) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        this.images.set(src, img);
        if (!this.playing) this._drawFrame(this.currentTime);
      };
      img.src = src;
    });
  }

  _easeOutCubic(x) {
    const c = Math.max(0, Math.min(1, x));
    return 1 - Math.pow(1 - c, 3);
  }

  _getSceneAt(t) {
    return SCENES.find((s) => t >= s.start && t < s.end) || SCENES[SCENES.length - 1];
  }

  _speakScene(scene) {
    if (!this.voiceEnabled || !('speechSynthesis' in window)) return;
    if (this.lastSpokenScene === scene.id) return;
    this.lastSpokenScene = scene.id;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(scene[this.lang].voice);
      u.lang = this.lang === 'de' ? 'de-DE' : 'en-US';
      u.rate = 0.93; // Calm, unhurried editorial delivery
      u.pitch = 0.98;
      window.speechSynthesis.speak(u);
    } catch {}
  }

  _stopSpeech() {
    try { window.speechSynthesis?.cancel(); } catch {}
  }

  play() {
    if (this.currentTime >= TOTAL_DURATION - 0.1) {
      this.currentTime = 0;
      this.lastSpokenScene = -1;
    }
    this.playing = true;
    this.lastTs = performance.now();
    document.getElementById('big-play-btn')?.classList.add('hidden');
    const scene = this._getSceneAt(this.currentTime);
    this.score.play(scene.id);
    this._speakScene(scene);
    this._updatePlayButton();
  }

  pause() {
    this.playing = false;
    this.score.pause();
    this._stopSpeech();
    this._updatePlayButton();
  }

  seek(sec) {
    this.currentTime = Math.max(0, Math.min(TOTAL_DURATION, Number(sec) || 0));
    this.lastSpokenScene = -1;
    const scene = this._getSceneAt(this.currentTime);
    if (this.playing) {
      this.score.setScene(scene.id);
      this._speakScene(scene);
    }
    this._drawFrame(this.currentTime);
    this._updateTimeline();
  }

  _tick(ts) {
    if (this.playing) {
      const dt = Math.min(0.1, (ts - this.lastTs) / 1000);
      this.lastTs = ts;
      this.currentTime += dt;
      if (this.currentTime >= TOTAL_DURATION) {
        this.currentTime = TOTAL_DURATION;
        this.pause();
        if (this.recorder && this.recorder.state === 'recording') this.recorder.stop();
      } else {
        const scene = this._getSceneAt(this.currentTime);
        this.score.setScene(scene.id);
        this._speakScene(scene);
      }
      this._drawFrame(this.currentTime);
      this._updateTimeline();
    }
    requestAnimationFrame((next) => this._tick(next));
  }

  _drawImageCover(ctx, img, scene, p, alpha) {
    if (!img || alpha <= 0.005) return;
    const W = this.canvas.width;
    const H = this.canvas.height;
    const scale = scene.pan.sx + (scene.pan.ex - scene.pan.sx) * p;
    const drawW = W * scale;
    const drawH = H * scale;
    const ox = (W - drawW) / 2 + scene.pan.dx * p;
    const oy = (H - drawH) / 2 + scene.pan.dy * p;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, ox, oy, drawW, drawH);
    ctx.restore();
  }

  _wrapText(ctx, text, x, y, maxW, lineH) {
    const words = text.split(/\s+/);
    let line = '';
    let cy = y;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, cy);
        line = words[i];
        cy += lineH;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, cy);
    return cy + lineH;
  }

  _drawSceneTypography(ctx, scene, localT, dur, alpha) {
    if (alpha <= 0.01) return;
    const W = this.canvas.width;
    const H = this.canvas.height;
    const copy = scene[this.lang];
    const isLight = scene.tone === 'light';
    const isDoc = scene.tone === 'documentary';
    const isFinale = scene.tone === 'petrol-finale';

    const reveal = this._easeOutCubic(localT / 1.15);
    const slideY = (1 - reveal) * 20;

    ctx.save();
    ctx.globalAlpha = alpha * Math.min(1, localT / 0.75);

    // Subtle readability scrim tailored to light vs petrol vs documentary scene
    if (isLight) {
      const g = ctx.createLinearGradient(0, 0, W * 0.62, 0);
      g.addColorStop(0, 'rgba(247, 248, 246, 0.88)');
      g.addColorStop(0.68, 'rgba(247, 248, 246, 0.45)');
      g.addColorStop(1, 'rgba(247, 248, 246, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    } else if (isDoc) {
      const g = ctx.createLinearGradient(0, H * 0.35, 0, H);
      g.addColorStop(0, 'rgba(0, 37, 47, 0)');
      g.addColorStop(0.62, 'rgba(0, 37, 47, 0.56)');
      g.addColorStop(1, 'rgba(0, 37, 47, 0.86)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    } else {
      const g = ctx.createLinearGradient(0, 0, W * 0.65, 0);
      g.addColorStop(0, 'rgba(0, 37, 47, 0.76)');
      g.addColorStop(0.65, 'rgba(0, 37, 47, 0.28)');
      g.addColorStop(1, 'rgba(0, 37, 47, 0.04)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Subtle bottom scrim for metrics & subtitles
      const gb = ctx.createLinearGradient(0, H * 0.6, 0, H);
      gb.addColorStop(0, 'rgba(0, 37, 47, 0)');
      gb.addColorStop(1, 'rgba(0, 37, 47, 0.72)');
      ctx.fillStyle = gb;
      ctx.fillRect(0, 0, W, H);
    }

    const inkMain = isLight ? '#172D32' : '#F4F7F9';
    const inkSoft = isLight ? '#4E6266' : 'rgba(232, 238, 246, 0.82)';
    const inkMono = isLight ? '#006C84' : '#A9D3D8';
    const ruleColor = isLight ? '#006C84' : 'rgba(169, 211, 216, 0.62)';

    const leftX = 112;

    // Top-left delicate editorial brand marker
    ctx.textAlign = 'left';
    ctx.font = '400 18px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillStyle = inkMono;
    ctx.fillText('AYA.WORLD   ·   CONNECTING. TOGETHER.', leftX, 76);

    if (isFinale) {
      // Iconic 4-column AYA.WORLD finale layout matching aya.interiorsphere.com/#aya-world
      const topY = 230 + slideY;
      ctx.font = '300 104px "Fira Sans", -apple-system, sans-serif';
      ctx.fillStyle = '#F7F8F6';
      ctx.fillText('AYA.WORLD', leftX, topY);

      ctx.font = '300 32px "Fira Sans", -apple-system, sans-serif';
      ctx.fillStyle = 'rgba(232, 238, 246, 0.86)';
      ctx.fillText(copy.subline, leftX, topY + 58);

      // 4-column Swiss metrics strip with animated 1px top rules
      this._drawFourColumns(ctx, copy.metrics, leftX, 560, W - leftX * 2, localT, '#F7F8F6', '#A9D3D8', 'rgba(169, 211, 216, 0.55)');

      ctx.font = '400 18px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillStyle = '#9EEAD0';
      ctx.fillText(copy.kicker, leftX, 825);
    } else if (copy.metrics) {
      // Act 3: Privacy × Security — Headline upper-left + 4-column Swiss proof strip
      const baseY = 235 + slideY;
      ctx.fillStyle = ruleColor;
      ctx.fillRect(leftX, baseY - 64, 140 * reveal, 2);

      ctx.font = '400 18px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillStyle = inkMono;
      ctx.fillText(copy.kicker, leftX, baseY - 28);

      ctx.font = '300 78px "Fira Sans", -apple-system, sans-serif';
      ctx.fillStyle = inkMain;
      copy.headline.forEach((ln, i) => ctx.fillText(ln, leftX, baseY + 54 + i * 86));

      ctx.font = '300 28px "Fira Sans", -apple-system, sans-serif';
      ctx.fillStyle = inkSoft;
      this._wrapText(ctx, copy.subline, leftX, baseY + 215, 860, 40);

      // 4-column Privacy × Security architectural strip
      this._drawFourColumns(ctx, copy.metrics, leftX, 615, W - leftX * 2, localT, '#F7F8F6', '#9EEAD0', 'rgba(158, 234, 208, 0.5)');
    } else {
      // Editorial left-aligned composition (Acts 1, 2, 4, 5)
      const baseY = isDoc ? 560 + slideY : 365 + slideY;
      ctx.fillStyle = ruleColor;
      ctx.fillRect(leftX, baseY - 66, 150 * reveal, 2);

      ctx.font = '400 18px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillStyle = inkMono;
      ctx.fillText(copy.kicker, leftX, baseY - 28);

      ctx.font = '300 84px "Fira Sans", -apple-system, sans-serif';
      ctx.fillStyle = inkMain;
      copy.headline.forEach((ln, i) => ctx.fillText(ln, leftX, baseY + 56 + i * 94));

      ctx.font = '300 29px "Fira Sans", -apple-system, sans-serif';
      ctx.fillStyle = inkSoft;
      this._wrapText(ctx, copy.subline, leftX, baseY + 90 + copy.headline.length * 90, 780, 44);
    }

    ctx.restore();
  }

  _drawFourColumns(ctx, metrics, x, y, totalW, localT, titleColor, subColor, ruleColor) {
    // Soft horizontal petrol scrim so text stays razor-sharp even across bright sphere rims
    const bandGrad = ctx.createLinearGradient(0, y - 34, 0, y + 175);
    bandGrad.addColorStop(0, 'rgba(0, 37, 47, 0)');
    bandGrad.addColorStop(0.28, 'rgba(0, 37, 47, 0.56)');
    bandGrad.addColorStop(0.85, 'rgba(0, 37, 47, 0.62)');
    bandGrad.addColorStop(1, 'rgba(0, 37, 47, 0)');
    ctx.fillStyle = bandGrad;
    ctx.fillRect(0, y - 34, this.canvas.width, 210);

    const gap = 42;
    const colW = (totalW - gap * 3) / 4;
    metrics.forEach(([title, desc], idx) => {
      const colReveal = this._easeOutCubic((localT - 0.5 - idx * 0.35) / 0.85);
      if (colReveal <= 0.01) return;
      const cx = x + idx * (colW + gap);
      ctx.save();
      ctx.globalAlpha *= colReveal;
      ctx.fillStyle = ruleColor;
      ctx.fillRect(cx, y, colW * colReveal, 1.5);

      ctx.font = '300 38px "Fira Sans", -apple-system, sans-serif';
      ctx.fillStyle = titleColor;
      ctx.fillText(title, cx, y + 60);

      ctx.font = '300 22px "Fira Sans", -apple-system, sans-serif';
      ctx.fillStyle = subColor;
      this._wrapText(ctx, desc, cx, y + 102, colW - 8, 30);
      ctx.restore();
    });
  }

  _drawFrame(t) {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    const scene = this._getSceneAt(t);
    const localT = t - scene.start;
    const dur = scene.end - scene.start;
    const p = Math.max(0, Math.min(1, localT / dur));

    // Base fill matching scene tone
    ctx.fillStyle = scene.tone === 'light' ? '#F7F8F6' : '#00252F';
    ctx.fillRect(0, 0, W, H);

    // True dual-image cross-dissolve during first CROSSFADE_SEC of every scene after Scene 0
    if (scene.id > 0 && localT < CROSSFADE_SEC) {
      const prev = SCENES[scene.id - 1];
      const mix = this._easeOutCubic(localT / CROSSFADE_SEC);
      this._drawImageCover(ctx, this.images.get(prev.img), prev, 1.0, 1 - mix);
      this._drawImageCover(ctx, this.images.get(scene.img), scene, p, mix);
      this._drawSceneTypography(ctx, prev, prev.end - prev.start, prev.end - prev.start, 1 - mix);
      this._drawSceneTypography(ctx, scene, localT, dur, mix);
    } else {
      this._drawImageCover(ctx, this.images.get(scene.img), scene, p, 1);
      const fadeOut = scene.id < SCENES.length - 1 && (dur - localT) < 0.35
        ? Math.max(0.25, (dur - localT) / 0.35)
        : 1;
      this._drawSceneTypography(ctx, scene, localT, dur, fadeOut);
    }

    // Subtle cinema subtitles (restrained, no heavy box)
    if (this.subsEnabled) {
      const copy = scene[this.lang];
      const hit = copy.subs.find(([s, e]) => t >= s && t <= e);
      if (hit) {
        const subText = hit[2];
        const isLight = scene.tone === 'light' && !(scene.id > 0 && localT < CROSSFADE_SEC * 0.5);
        ctx.save();
        ctx.textAlign = 'center';
        ctx.font = '400 28px "Fira Sans", -apple-system, sans-serif';
        if (isLight) {
          const g = ctx.createLinearGradient(0, H - 150, 0, H);
          g.addColorStop(0, 'rgba(247, 248, 246, 0)');
          g.addColorStop(1, 'rgba(247, 248, 246, 0.92)');
          ctx.fillStyle = g;
          ctx.fillRect(0, H - 150, W, 150);
          ctx.fillStyle = '#172D32';
        } else {
          ctx.fillStyle = 'rgba(247, 248, 246, 0.94)';
        }
        ctx.fillText(subText, W / 2, H - 56);
        ctx.restore();
      }
    }

    // Hairline progress indicator on bottom edge
    ctx.fillStyle = scene.tone === 'light' ? 'rgba(0, 108, 132, 0.16)' : 'rgba(169, 211, 216, 0.2)';
    ctx.fillRect(0, H - 4, W, 4);
    ctx.fillStyle = scene.tone === 'light' ? '#006C84' : '#9EEAD0';
    ctx.fillRect(0, H - 4, W * (t / TOTAL_DURATION), 4);
  }

  _fmt(sec) {
    const s = Math.floor(sec);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  _updateTimeline() {
    const seek = document.getElementById('seek-bar');
    if (seek) seek.value = String(this.currentTime.toFixed(1));
    const disp = document.getElementById('time-display');
    if (disp) disp.textContent = `${this._fmt(this.currentTime)} / 1:36`;

    const active = this._getSceneAt(this.currentTime);
    document.querySelectorAll('.act-item').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.sceneId) === active.id);
    });
  }

  _updatePlayButton() {
    const btn = document.getElementById('btn-play-pause');
    if (!btn) return;
    btn.textContent = this.playing
      ? '❚❚ Pause'
      : (this.lang === 'de' ? '▶ Abspielen' : '▶ Play');
  }

  _renderActIndex() {
    const grid = document.getElementById('acts-grid');
    if (!grid) return;
    grid.innerHTML = SCENES.map((s) => `
      <button class="act-item ${s.id === 0 ? 'active' : ''}" type="button" data-scene-id="${s.id}">
        <div class="act-num">${this._fmt(s.start)} – ${this._fmt(s.end)}</div>
        <div class="act-title">${s[this.lang].chapter}</div>
        <div class="act-sub">${s[this.lang].chapterSub}</div>
      </button>
    `).join('');

    grid.querySelectorAll('.act-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sc = SCENES[Number(btn.dataset.sceneId)];
        if (sc) {
          this.seek(sc.start + 1.5); // Land cleanly after cross-dissolve so title is sharp
          if (!this.playing) this.play();
        }
      });
    });
  }

  _applyLang() {
    document.documentElement.lang = this.lang;
    localStorage.setItem('aya_browser_lang', this.lang);
    document.getElementById('lang-de')?.classList.toggle('active', this.lang === 'de');
    document.getElementById('lang-en')?.classList.toggle('active', this.lang === 'en');

    const dict = UI_I18N[this.lang] || UI_I18N.de;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    this._renderActIndex();
    this._updatePlayButton();
    this._updateTimeline();
    this._drawFrame(this.currentTime);
  }

  _startExportWebm() {
    if (typeof MediaRecorder === 'undefined' || !this.canvas.captureStream) {
      this.toast('Video-Export wird von diesem Browser nicht unterstützt.');
      return;
    }
    if (this.recorder && this.recorder.state === 'recording') {
      this.recorder.stop();
      return;
    }
    this.score.init();
    const vStream = this.canvas.captureStream(30);
    const tracks = [...vStream.getVideoTracks()];
    if (this.score.dest) tracks.push(...this.score.dest.stream.getAudioTracks());
    const combined = new MediaStream(tracks);
    this.recChunks = [];

    const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm';
    this.recorder = new MediaRecorder(combined, { mimeType: mime, videoBitsPerSecond: 7000000 });
    this.recorder.ondataavailable = (e) => { if (e.data.size > 0) this.recChunks.push(e.data); };
    this.recorder.onstop = () => {
      document.getElementById('rec-badge')?.classList.add('hidden');
      const blob = new Blob(this.recChunks, { type: 'video/webm' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `AYA-WORLD-Imagefilm-${this.lang.toUpperCase()}.webm`;
      a.click();
      this.toast('AYA.WORLD Imagefilm als HD .webm gespeichert ✓');
    };

    this.seek(0);
    this.recorder.start();
    document.getElementById('rec-badge')?.classList.remove('hidden');
    this.play();
    this.toast('HD-Export gestartet — 96 Sekunden laufen ab und laden die Datei automatisch.');
  }

  _bindControls() {
    document.getElementById('big-play-btn')?.addEventListener('click', () => this.play());
    document.getElementById('btn-play-pause')?.addEventListener('click', () => {
      if (this.playing) this.pause(); else this.play();
    });
    document.getElementById('btn-restart')?.addEventListener('click', () => {
      this.seek(0);
      this.play();
    });
    document.getElementById('seek-bar')?.addEventListener('input', (e) => this.seek(e.target.value));

    const musicBtn = document.getElementById('btn-music');
    musicBtn?.addEventListener('click', () => {
      const next = !this.score.enabled;
      this.score.setEnabled(next);
      musicBtn.classList.toggle('active', next);
      musicBtn.textContent = next ? 'MUSIK: AN' : 'MUSIK: AUS';
    });

    const voiceBtn = document.getElementById('btn-voice');
    voiceBtn?.addEventListener('click', () => {
      this.voiceEnabled = !this.voiceEnabled;
      if (!this.voiceEnabled) this._stopSpeech();
      voiceBtn.classList.toggle('active', this.voiceEnabled);
      voiceBtn.textContent = this.voiceEnabled ? 'SPRECHER: AN' : 'SPRECHER: AUS';
    });

    const subsBtn = document.getElementById('btn-subs');
    subsBtn?.addEventListener('click', () => {
      this.subsEnabled = !this.subsEnabled;
      subsBtn.classList.toggle('active', this.subsEnabled);
      subsBtn.textContent = this.subsEnabled ? 'UNTERTITEL: AN' : 'UNTERTITEL: AUS';
      this._drawFrame(this.currentTime);
    });

    document.getElementById('lang-de')?.addEventListener('click', () => {
      this.lang = 'de';
      this.lastSpokenScene = -1;
      this._applyLang();
      if (this.playing) this._speakScene(this._getSceneAt(this.currentTime));
    });
    document.getElementById('lang-en')?.addEventListener('click', () => {
      this.lang = 'en';
      this.lastSpokenScene = -1;
      this._applyLang();
      if (this.playing) this._speakScene(this._getSceneAt(this.currentTime));
    });

    document.getElementById('btn-export-webm')?.addEventListener('click', () => this._startExportWebm());
    document.getElementById('btn-fullscreen')?.addEventListener('click', () => {
      const frame = document.getElementById('cinema-frame');
      if (!document.fullscreenElement) frame?.requestFullscreen?.().catch(() => {});
      else document.exitFullscreen?.().catch(() => {});
    });

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        if (this.playing) this.pause(); else this.play();
      }
    });
  }
}

const player = new AyaWorldFilmPlayer();
player.init();
