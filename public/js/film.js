/**
 * AYA° Ecosystem 90-Second Cinema Image Film Engine (/film)
 * Full-HD 1920x1080 Canvas renderer with smooth Ken Burns camera motion,
 * Apple-Keynote kinetic typography, Privacy × Post-Quantum Security HUD overlays,
 * procedural Web Audio cinematic soundtrack, DE/EN voiceover narration, and WebM export.
 */

const TOTAL_DURATION = 90;

const ACTS = [
  {
    id: 0,
    start: 0,
    end: 16,
    img: '/media/film/act1.jpg',
    pan: { sx: 1.0, ex: 1.11, dx: -16, dy: -6 },
    de: {
      label: '01 · Aufbruch',
      tag: 'Das alte Web vs. heute',
      kicker: 'AKT 01  •  DER WENDEPUNKT',
      headline: 'Ein Web für Menschen — nicht für Konzerne.',
      pills: ['0 Passwörter', '0 Datenbroker', '0 Domain-Miete'],
      voice: 'Jahrzehntelang mussten wir uns entscheiden: Entweder ein sicheres Internet — oder unsere Privatsphäre. Hunderte Passwörter, zentrale Server und Domain-Miete bei ICANN. Doch das Web war nie für Konzerne gedacht. Es war für uns.',
      subs: [
        [0, 5.8, 'Jahrzehntelang mussten wir uns entscheiden: Sicherheit — oder Privatsphäre.'],
        [5.8, 11.4, 'Hunderte Passwörter, zentrale Server und Domain-Miete bei ICANN.'],
        [11.4, 16, 'Doch das Web war nie für Konzerne gedacht. Es war für uns.'],
      ],
    },
    en: {
      label: '01 · Awakening',
      tag: 'Legacy Web vs. Today',
      kicker: 'ACT 01  •  THE TURNING POINT',
      headline: 'A Web built for humans — not gatekeepers.',
      pills: ['0 Passwords', '0 Data Brokers', '0 Domain Rent'],
      voice: 'For decades we were forced to choose between security and privacy. Hundreds of passwords, central servers, and annual domain rent. Yet the Web was never meant for monopolies. It was meant for us.',
      subs: [
        [0, 5.8, 'For decades we were forced to choose between security and privacy.'],
        [5.8, 11.4, 'Hundreds of passwords, central servers, and annual domain rent.'],
        [11.4, 16, 'Yet the Web was never meant for monopolies. It was meant for us.'],
      ],
    },
  },
  {
    id: 1,
    start: 16,
    end: 36,
    img: '/media/film/act2.jpg',
    pan: { sx: 1.04, ex: 1.13, dx: 22, dy: -8 },
    de: {
      label: '02 · aya://woda',
      tag: 'Ohne Punkt & ohne ICANN',
      kicker: 'AKT 02  •  AYA PROTOCOL & ANS 1.0',
      headline: 'aya://woda  ·  aya://neco  ·  aya://eudi',
      pills: ['0 DNS', '0 ICANN', '0 Zertifikatsstellen', '< 1 ms lokal'],
      voice: 'Willkommen im AYA Protocol. Adressen ohne Punkt, ohne Top-Level-Domain und ohne ICANN. Tippe einfach aya woda, aya neco oder aya eudi in den AYA Browser. Keine DNS-Abfrage verrät, wohin du gehst — und kein Angreifer kann eine Adresse fälschen.',
      subs: [
        [16, 22, 'Willkommen im AYA Protocol — Adressen ohne Punkt, ohne TLD und ohne ICANN.'],
        [22, 29, 'Tippe einfach aya://woda, aya://neco oder aya://eudi in den AYA° Browser.'],
        [29, 36, 'Keine DNS-Abfrage verrät, wohin du gehst — verifiziert in unter 1 ms lokal.'],
      ],
    },
    en: {
      label: '02 · aya://woda',
      tag: 'Dotless & ICANN-Free',
      kicker: 'ACT 02  •  AYA PROTOCOL & ANS 1.0',
      headline: 'aya://woda  ·  aya://neco  ·  aya://eudi',
      pills: ['0 DNS', '0 ICANN', '0 Central CAs', '< 1 ms local'],
      voice: 'Welcome to AYA Protocol. Dotless addresses with zero top-level domains and zero ICANN. Simply open aya woda, aya neco, or aya eudi in the AYA Browser. No DNS server tracks where you go, and no attacker can forge a domain.',
      subs: [
        [16, 22, 'Welcome to AYA Protocol — dotless addresses with zero TLD and zero ICANN.'],
        [22, 29, 'Open aya://woda, aya://neco, or aya://eudi directly in AYA° Browser.'],
        [29, 36, 'Zero DNS leaks and zero CA spoofing — verified locally in under 1 ms.'],
      ],
    },
  },
  {
    id: 2,
    start: 36,
    end: 56,
    img: '/media/film/act3.jpg',
    pan: { sx: 1.02, ex: 1.12, dx: -18, dy: 8 },
    de: {
      label: '03 · Datenschutz × Sicherheit',
      tag: 'AYA°DID + Post-Quantum',
      kicker: 'AKT 03  •  DATENSCHUTZ + SICHERHEIT IN EINEM',
      headline: 'Dein Schlüssel bleibt bei dir. Quantensicher geschützt.',
      pills: ['DATENSCHUTZ: Lokal + Zero-Knowledge', 'SICHERHEIT: ML-KEM-1024 + ML-DSA-87 + SHA-512'],
      voice: 'Hier verschmelzen Datenschutz und Sicherheit endlich zu einer Architektur. Deine souveräne AYA-DID entsteht direkt in deiner Hand — dein privater Schlüssel verlässt niemals dein Telefon. Nach außen schützt dich Post-Quantum-Kryptografie nach NIST-Standard. Und mit Zero-Knowledge zeigst du nur, was du freigibst.',
      subs: [
        [36, 42.5, 'Hier verschmelzen Datenschutz und Sicherheit zu einer einzigen Architektur.'],
        [42.5, 49.5, 'Deine AYA°DID entsteht auf deinem Gerät — der private Schlüssel verlässt es nie.'],
        [49.5, 56, 'Post-Quantum (FIPS 203/204) + Zero-Knowledge: maximale Sicherheit, null Preisgabe.'],
      ],
    },
    en: {
      label: '03 · Privacy × Security',
      tag: 'AYA°DID + Post-Quantum',
      kicker: 'ACT 03  •  PRIVACY + SECURITY AS ONE',
      headline: 'Your key stays on your device. Quantum-safe outside.',
      pills: ['PRIVACY: On-Device + Zero-Knowledge', 'SECURITY: ML-KEM-1024 + ML-DSA-87 + SHA-512'],
      voice: 'Here privacy and security finally unite in one architecture. Your sovereign AYA DID is minted right on your device — your private key never leaves your hand. Outside, NIST post-quantum cryptography protects you for decades, while Zero-Knowledge proves only what you choose to share.',
      subs: [
        [36, 42.5, 'Here privacy and security finally unite in one single architecture.'],
        [42.5, 49.5, 'Your AYA°DID is minted locally — your private key never leaves your phone.'],
        [49.5, 56, 'NIST Post-Quantum (FIPS 203/204) + Zero-Knowledge: maximum safety, zero tracking.'],
      ],
    },
  },
  {
    id: 3,
    start: 56,
    end: 76,
    img: '/media/film/act4.jpg',
    pan: { sx: 1.0, ex: 1.1, dx: 18, dy: 6 },
    de: {
      label: '04 · Das Ökosystem',
      tag: 'WODA · NECO · EUDI · Forge',
      kicker: 'AKT 04  •  EIN LEBENDIGER ORGANISMUS',
      headline: 'WODA 4.0  ·  NECO  ·  EUDI Wallet  ·  ONCE Forge',
      pills: ['Menschen & Organisationen', 'NECO Weltwährung', 'EUDI Identität', 'SHA-256 Code DAG'],
      voice: 'Auf diesem Fundament wächst ein lebendiger Organismus: In WODA 4.0 bauen Menschen und Organisationen Seite an Seite. Deine EUDI Wallet schützt deine Identität. NECO verbindet Bürger und Energie-Genossenschaften zu einer ökologisch gedeckten Weltwährung. Und mit ONCE Forge gehört selbst der Code wieder den Entwicklern.',
      subs: [
        [56, 62.5, 'Auf diesem Fundament wächst ein lebendiger Organismus: WODA 4.0 auf ONCE 4.0.'],
        [62.5, 69.5, 'EUDI Wallet schützt deine Identität — NECO verbindet Bürger & saubere Energie.'],
        [69.5, 76, 'Und mit ONCE Forge 4.0 gehört selbst der Code wieder den Entwicklern.'],
      ],
    },
    en: {
      label: '04 · The Ecosystem',
      tag: 'WODA · NECO · EUDI · Forge',
      kicker: 'ACT 04  •  ONE LIVING ORGANISM',
      headline: 'WODA 4.0  ·  NECO  ·  EUDI Wallet  ·  ONCE Forge',
      pills: ['People & Organisations', 'NECO World Currency', 'EUDI Identity', 'SHA-256 Code DAG'],
      voice: 'On this foundation grows one living organism. In WODA 4.0, people and organisations co-create side by side. Your EUDI Wallet protects your identity. NECO unites citizens and solar cooperatives into an eco-backed world currency. And ONCE Forge gives code sovereignty back to builders.',
      subs: [
        [56, 62.5, 'On this foundation grows one living organism: WODA 4.0 on ONCE 4.0.'],
        [62.5, 69.5, 'EUDI Wallet protects identity — NECO unites citizens & clean energy reserves.'],
        [69.5, 76, 'And with ONCE Forge 4.0, code belongs directly to builders — zero silos.'],
      ],
    },
  },
  {
    id: 4,
    start: 76,
    end: 90,
    img: '/media/film/act5.jpg',
    pan: { sx: 1.03, ex: 1.12, dx: -10, dy: -10 },
    de: {
      label: '05 · Weltstandard',
      tag: 'Offen für jeden Menschen',
      kicker: 'AYA-RFC-0001  •  MIT OPEN STANDARD',
      headline: 'AYA° PROTOCOL — Das Internet, das dir gehört.',
      pills: ['aya://woda', 'wodaonce.web.app/browser', 'github.com/HPGHuber/aya'],
      voice: 'Kein Konzern. Kein Schloss. Kein Kompromiss. Adoptierbar in drei Zeilen Code — für jede Website, jede KI, jedes Smartphone und jeden Menschen auf der Erde. AYA Protocol. Das Internet, das endlich dir gehört.',
      subs: [
        [76, 82.5, 'Kein Konzern. Kein Schloss. Adoptierbar in 3 Zeilen Code — für jede Website & KI.'],
        [82.5, 90, 'AYA° PROTOCOL. Das Internet, das endlich dir gehört.'],
      ],
    },
    en: {
      label: '05 · Open Standard',
      tag: 'Open for All Humanity',
      kicker: 'AYA-RFC-0001  •  MIT OPEN STANDARD',
      headline: 'AYA° PROTOCOL — The Internet that belongs to you.',
      pills: ['aya://woda', 'wodaonce.web.app/browser', 'github.com/HPGHuber/aya'],
      voice: 'No monopoly. No lock-in. No compromise. Adoptable in three lines of code — for every website, every AI, every phone, and every human on Earth. AYA Protocol. The Internet that finally belongs to you.',
      subs: [
        [76, 82.5, 'No monopoly. No lock-in. Adoptable in 3 lines of code for every site & AI.'],
        [82.5, 90, 'AYA° PROTOCOL. The Internet that finally belongs to you.'],
      ],
    },
  },
];

/* ---------- PROCEDURAL CINEMA AMBIENT SOUNDTRACK (WEB AUDIO) ---------- */
class CinemaAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.dest = null;
    this.oscs = [];
    this.enabled = true;
    this.running = false;
    this.currentAct = -1;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 920;

    this.dest = this.ctx.createMediaStreamDestination();
    filter.connect(this.master);
    this.master.connect(this.ctx.destination);
    this.master.connect(this.dest);

    // 4 warm detuned sine/triangle voices forming a serene cinematic pad
    const baseFreqs = [130.81, 196.0, 233.08, 293.66]; // Cm9
    this.oscs = baseFreqs.map((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      const g = this.ctx.createGain();
      g.gain.value = idx === 0 ? 0.24 : 0.12;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      return { osc, gain: g };
    });
  }

  setActChord(actIdx) {
    if (!this.ctx || actIdx === this.currentAct) return;
    this.currentAct = actIdx;
    const chords = [
      [130.81, 196.0, 233.08, 293.66], // Act 1: Cm9 (reflective)
      [103.83, 155.56, 207.65, 261.63], // Act 2: Abmaj7 (opening)
      [155.56, 233.08, 293.66, 349.23], // Act 3: Ebmaj9 (secure & warm)
      [116.54, 174.61, 233.08, 311.13], // Act 4: Bbsus4 (living expansion)
      [155.56, 233.08, 311.13, 392.0],  // Act 5: Eb5+maj (uplifting horizon)
    ];
    const target = chords[actIdx] || chords[0];
    const now = this.ctx.currentTime;
    this.oscs.forEach((v, i) => {
      v.osc.frequency.cancelScheduledValues(now);
      v.osc.frequency.linearRampToValueAtTime(target[i], now + 1.4);
    });

    // Subtle crystal bell accent on act transition
    if (this.running && this.enabled) {
      const chime = this.ctx.createOscillator();
      const cg = this.ctx.createGain();
      chime.type = 'sine';
      chime.frequency.value = target[3] * 2;
      cg.gain.setValueAtTime(0.0001, now);
      cg.gain.exponentialRampToValueAtTime(0.07, now + 0.08);
      cg.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
      chime.connect(cg);
      cg.connect(this.master);
      chime.start(now);
      chime.stop(now + 1.9);
    }
  }

  play(actIdx) {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.running = true;
    this.setActChord(actIdx);
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.linearRampToValueAtTime(this.enabled ? 0.34 : 0.0001, now + 0.8);
  }

  pause() {
    this.running = false;
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.linearRampToValueAtTime(0.0001, now + 0.4);
  }

  setEnabled(flag) {
    this.enabled = flag;
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.linearRampToValueAtTime(this.running && this.enabled ? 0.34 : 0.0001, now + 0.35);
  }
}

/* ---------- MAIN FILM CONTROLLER ---------- */
class AyaFilmPlayer {
  constructor() {
    this.canvas = document.getElementById('film-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.audio = new CinemaAudio();
    this.images = new Map();
    this.lang = localStorage.getItem('aya_browser_lang') || 'de';
    this.playing = false;
    this.currentTime = 0;
    this.lastFrameTs = 0;
    this.lastSpokenAct = -1;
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

  async init() {
    await this._preloadImages();
    this._renderActCards();
    this._bindControls();
    this._updateLangUi();
    this._drawFrame(0);
    requestAnimationFrame((ts) => this._tick(ts));
  }

  async _preloadImages() {
    await Promise.all(
      ACTS.map((act) => new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => { this.images.set(act.id, img); resolve(); };
        img.onerror = () => resolve();
        img.src = act.img;
      })),
    );
  }

  _getAct(t) {
    return ACTS.find((a) => t >= a.start && t < a.end) || ACTS[ACTS.length - 1];
  }

  _speakAct(act) {
    if (!this.voiceEnabled || !('speechSynthesis' in window)) return;
    if (this.lastSpokenAct === act.id) return;
    this.lastSpokenAct = act.id;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(act[this.lang].voice);
      utter.lang = this.lang === 'de' ? 'de-DE' : 'en-US';
      utter.rate = 0.96;
      utter.pitch = 0.98;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  _stopSpeech() {
    try { window.speechSynthesis?.cancel(); } catch {}
  }

  play() {
    if (this.currentTime >= TOTAL_DURATION - 0.1) {
      this.currentTime = 0;
      this.lastSpokenAct = -1;
    }
    this.playing = true;
    this.lastFrameTs = performance.now();
    document.getElementById('big-play-btn')?.classList.add('hidden');
    const act = this._getAct(this.currentTime);
    this.audio.play(act.id);
    this._speakAct(act);
    this._updateButtons();
  }

  pause() {
    this.playing = false;
    this.audio.pause();
    this._stopSpeech();
    this._updateButtons();
  }

  seek(sec) {
    this.currentTime = Math.max(0, Math.min(TOTAL_DURATION, Number(sec) || 0));
    this.lastSpokenAct = -1;
    const act = this._getAct(this.currentTime);
    if (this.playing) {
      this.audio.setActChord(act.id);
      this._speakAct(act);
    }
    this._drawFrame(this.currentTime);
    this._updateTimeline();
  }

  _tick(ts) {
    if (this.playing) {
      const dt = Math.min(0.1, (ts - this.lastFrameTs) / 1000);
      this.lastFrameTs = ts;
      this.currentTime += dt;
      if (this.currentTime >= TOTAL_DURATION) {
        this.currentTime = TOTAL_DURATION;
        this.pause();
        if (this.recorder && this.recorder.state === 'recording') {
          this.recorder.stop();
        }
      } else {
        const act = this._getAct(this.currentTime);
        this.audio.setActChord(act.id);
        this._speakAct(act);
      }
      this._drawFrame(this.currentTime);
      this._updateTimeline();
    }
    requestAnimationFrame((next) => this._tick(next));
  }

  _drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  _drawFrame(t) {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    const act = this._getAct(t);
    const localT = t - act.start;
    const dur = act.end - act.start;
    const p = Math.max(0, Math.min(1, localT / dur));
    const copy = act[this.lang];

    // Background fill
    ctx.fillStyle = '#070A0F';
    ctx.fillRect(0, 0, W, H);

    // Draw cinematic keyframe with smooth Ken Burns zoom/pan
    const img = this.images.get(act.id);
    if (img) {
      const scale = act.pan.sx + (act.pan.ex - act.pan.sx) * p;
      const drawW = W * scale;
      const drawH = H * scale;
      const ox = (W - drawW) / 2 + act.pan.dx * p;
      const oy = (H - drawH) / 2 + act.pan.dy * p;
      ctx.save();
      ctx.globalAlpha = 0.88;
      ctx.drawImage(img, ox, oy, drawW, drawH);
      ctx.restore();
    }

    // Subtle cinema gradient vignette for crisp Apple-keynote typography readability
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(7, 10, 15, 0.56)');
    grad.addColorStop(0.35, 'rgba(7, 10, 15, 0.16)');
    grad.addColorStop(0.72, 'rgba(7, 10, 15, 0.52)');
    grad.addColorStop(1, 'rgba(7, 10, 15, 0.90)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Cross-fade transitions at act start & end
    let alpha = 1;
    if (localT < 0.7) alpha = localT / 0.7;
    if (dur - localT < 0.6 && act.id < ACTS.length - 1) alpha = Math.min(alpha, (dur - localT) / 0.6);

    // Top-left subtle Brand Watermark
    ctx.save();
    ctx.font = '700 22px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
    ctx.fillStyle = 'rgba(248, 250, 252, 0.78)';
    ctx.fillText('AYA° PROTOCOL', 72, 68);
    ctx.font = '600 18px "SF Mono", ui-monospace, monospace';
    ctx.fillStyle = 'rgba(20, 184, 166, 0.92)';
    ctx.fillText(copy.kicker, 72, 104);
    ctx.restore();

    // Act-specific crisp Apple HUD / Headline block
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    const slideY = (1 - Math.min(1, localT / 0.9)) * 22;

    // Main Headline
    ctx.font = '700 66px -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, sans-serif';
    ctx.fillStyle = '#F8FAFC';
    ctx.textAlign = 'center';
    ctx.fillText(copy.headline, W / 2, H - 255 + slideY);

    // Crisp Pills Row
    const pills = copy.pills;
    ctx.font = '700 22px "SF Mono", ui-monospace, monospace';
    const gap = 18;
    const widths = pills.map((txt) => ctx.measureText(txt).width + 44);
    const totalW = widths.reduce((a, b) => a + b, 0) + gap * (pills.length - 1);
    let px = (W - totalW) / 2;
    const py = H - 208 + slideY;

    pills.forEach((txt, idx) => {
      const pw = widths[idx];
      const isSecurity = act.id === 2 && idx === 1;
      const isPrivacy = act.id === 2 && idx === 0;
      ctx.fillStyle = isSecurity ? 'rgba(16, 185, 129, 0.20)' : isPrivacy ? 'rgba(14, 165, 233, 0.22)' : 'rgba(15, 23, 42, 0.72)';
      ctx.strokeStyle = isSecurity ? 'rgba(16, 185, 129, 0.65)' : 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 2;
      this._drawRoundedRect(ctx, px, py, pw, 48, 24);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isSecurity ? '#34D399' : '#7DD3FC';
      ctx.textAlign = 'center';
      ctx.fillText(txt, px + pw / 2, py + 31);
      px += pw + gap;
    });

    // Cinema Subtitles (bottom)
    if (this.subsEnabled) {
      const subHit = copy.subs.find(([s, e]) => t >= s && t <= e);
      if (subHit) {
        const subText = subHit[2];
        ctx.font = '500 30px -apple-system, BlinkMacSystemFont, Inter, sans-serif';
        const sw = Math.min(W - 140, ctx.measureText(subText).width + 64);
        ctx.fillStyle = 'rgba(7, 10, 15, 0.80)';
        this._drawRoundedRect(ctx, (W - sw) / 2, H - 118, sw, 64, 14);
        ctx.fill();
        ctx.fillStyle = '#F1F5F9';
        ctx.textAlign = 'center';
        ctx.fillText(subText, W / 2, H - 76);
      }
    }
    ctx.restore();

    // Ultra-thin progress bar on canvas bottom edge
    ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.fillRect(0, H - 6, W, 6);
    ctx.fillStyle = '#0EA5E9';
    ctx.fillRect(0, H - 6, W * (t / TOTAL_DURATION), 6);
  }

  _formatTime(sec) {
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  }

  _updateTimeline() {
    const seek = document.getElementById('seek-bar');
    if (seek) seek.value = String(this.currentTime.toFixed(1));
    const disp = document.getElementById('time-display');
    if (disp) disp.textContent = `${this._formatTime(this.currentTime)} / 1:30`;

    const activeAct = this._getAct(this.currentTime);
    document.querySelectorAll('.act-card').forEach((card) => {
      card.classList.toggle('active', Number(card.dataset.actId) === activeAct.id);
    });
  }

  _updateButtons() {
    const btn = document.getElementById('btn-play-pause');
    if (btn) {
      btn.textContent = this.playing
        ? (this.lang === 'de' ? '❚❚ Pause' : '❚❚ Pause')
        : (this.lang === 'de' ? '▶ Abspielen' : '▶ Play');
    }
  }

  _renderActCards() {
    const grid = document.getElementById('acts-grid');
    const markers = document.getElementById('chapter-markers');
    if (grid) {
      grid.innerHTML = ACTS.map((a) => `
        <button class="act-card ${a.id === 0 ? 'active' : ''}" type="button" data-act-id="${a.id}">
          <div class="act-time">${this._formatTime(a.start)} – ${this._formatTime(a.end)}</div>
          <div class="act-name">${a[this.lang].label}</div>
          <div class="act-tag">${a[this.lang].tag}</div>
        </button>
      `).join('');
      grid.querySelectorAll('.act-card').forEach((card) => {
        card.addEventListener('click', () => {
          const act = ACTS[Number(card.dataset.actId)];
          if (act) {
            this.seek(act.start + 0.05);
            if (!this.playing) this.play();
          }
        });
      });
    }
    if (markers) {
      markers.innerHTML = ACTS.map((a) => `<span>${this._formatTime(a.start)} ${a[this.lang].label}</span>`).join('');
    }
  }

  _updateLangUi() {
    document.documentElement.lang = this.lang;
    const langBtn = document.getElementById('btn-lang');
    if (langBtn) langBtn.textContent = this.lang === 'de' ? 'EN' : 'DE';
    const heroLabel = document.querySelector('[data-i18n="ui.playHero"]');
    const heroSub = document.querySelector('[data-i18n="ui.playSub"]');
    if (heroLabel) heroLabel.textContent = this.lang === 'de' ? 'Imagefilm abspielen (1:30)' : 'Play Image Film (1:30)';
    if (heroSub) heroSub.textContent = this.lang === 'de'
      ? 'Mit Soundtrack, deutschem Voiceover & Untertiteln'
      : 'With ambient soundtrack, voiceover & subtitles';
    this._renderActCards();
    this._updateButtons();
    this._drawFrame(this.currentTime);
  }

  _startExportWebm() {
    if (typeof MediaRecorder === 'undefined' || !this.canvas.captureStream) {
      this.toast('Video-Export wird von diesem Browser leider nicht unterstützt.');
      return;
    }
    if (this.recorder && this.recorder.state === 'recording') {
      this.recorder.stop();
      return;
    }

    this.audio.init();
    const videoStream = this.canvas.captureStream(30);
    const tracks = [...videoStream.getVideoTracks()];
    if (this.audio.dest) {
      tracks.push(...this.audio.dest.stream.getAudioTracks());
    }
    const combined = new MediaStream(tracks);
    this.recChunks = [];

    const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm';
    this.recorder = new MediaRecorder(combined, { mimeType: mime, videoBitsPerSecond: 6000000 });
    this.recorder.ondataavailable = (e) => { if (e.data.size > 0) this.recChunks.push(e.data); };
    this.recorder.onstop = () => {
      document.getElementById('rec-badge')?.classList.add('hidden');
      const blob = new Blob(this.recChunks, { type: 'video/webm' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `AYA-Ecosystem-Imagefilm-${this.lang.toUpperCase()}.webm`;
      a.click();
      this.toast('Imagefilm als HD .webm Video gespeichert ✓');
    };

    this.seek(0);
    this.recorder.start();
    document.getElementById('rec-badge')?.classList.remove('hidden');
    this.play();
    this.toast('HD-Aufnahme gestartet — spielt 90s ab und lädt die Videodatei automatisch herunter.');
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
    document.getElementById('seek-bar')?.addEventListener('input', (e) => {
      this.seek(e.target.value);
    });

    const musicBtn = document.getElementById('btn-music');
    musicBtn?.addEventListener('click', () => {
      const next = !this.audio.enabled;
      this.audio.setEnabled(next);
      musicBtn.classList.toggle('active', next);
      musicBtn.textContent = next ? '♪ Musik: AN' : '♪ Musik: AUS';
    });

    const voiceBtn = document.getElementById('btn-voice');
    voiceBtn?.addEventListener('click', () => {
      this.voiceEnabled = !this.voiceEnabled;
      if (!this.voiceEnabled) this._stopSpeech();
      voiceBtn.classList.toggle('active', this.voiceEnabled);
      voiceBtn.textContent = this.voiceEnabled ? '◉ Stimme: AN' : '◉ Stimme: AUS';
    });

    const subsBtn = document.getElementById('btn-subs');
    subsBtn?.addEventListener('click', () => {
      this.subsEnabled = !this.subsEnabled;
      subsBtn.classList.toggle('active', this.subsEnabled);
      subsBtn.textContent = this.subsEnabled ? 'CC: AN' : 'CC: AUS';
      this._drawFrame(this.currentTime);
    });

    document.getElementById('btn-lang')?.addEventListener('click', () => {
      this.lang = this.lang === 'de' ? 'en' : 'de';
      localStorage.setItem('aya_browser_lang', this.lang);
      this.lastSpokenAct = -1;
      this._updateLangUi();
      if (this.playing) this._speakAct(this._getAct(this.currentTime));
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

const player = new AyaFilmPlayer();
player.init();
