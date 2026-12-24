/**
 * AYA° Browser Controller — Installable ICANN-Free Web4 Browser PWA
 * Multi-tab browsing for dotless aya://woda, aya://neco, aya://eudi, aya://names,
 * sovereign AYA°DID signing, PWA install prompt, and web+aya:// protocol registration.
 */

import { AyaNameSystem } from './ayaNames.js';

const I18N = {
  de: {
    'top.install': 'App installieren',
    'nav.go': 'Öffnen',
    'nav.claim': '+ aya:// Name',
    'nav.proto': 'web+aya://',
    'inst.title': 'AYA° Browser installieren',
    'inst.desc': 'Installiere den AYA° Browser als eigenständige App auf deinem Smartphone oder Computer — inklusive Offline-Modus und direktem Start auf aya://woda ohne ICANN.',
    'inst.desktop': 'Klicke unten auf „Jetzt installieren“ (oder das Install-Symbol in der Adresszeile) — danach startet AYA° im eigenen Fenster mit web+aya:// Unterstützung.',
    'inst.ios': 'Tippe in Safari auf Teilen → Zum Home-Bildschirm. AYA° erscheint sofort wie eine native Apple-App auf deinem Homescreen.',
    'inst.android': 'Tippe in Chrome auf Menü (⋮) → App installieren. Alle aya://-Räume funktionieren danach sogar offline.',
    'inst.now': 'Jetzt als App installieren',
    'inst.proto': 'web+aya:// im Browser registrieren',
    'start.kicker': 'ICANN-FREIES QUANTENSICHERES WEB4 • ZERO DNS • ZERO TLD',
    'start.title': 'Willkommen im AYA° Browser.',
    'start.sub': 'Tippe einfach einen punktlosen Namen wie aya://woda, aya://neco oder aya://eudi ein — direkt signiert mit Post-Quantum AYA°DID, ganz ohne .com, .de oder ICANN.',
    'start.placeholder': 'aya://woda, aya://neco, oder eigenen Namen eingeben…',
    'start.genesis': 'Genesis Root-Domains (ICANN-frei)',
    'start.custom': 'Deine signierten aya:// Namen',
    'start.bannerTitle': 'Mach aya://woda zu deiner App auf jedem Smartphone & PC',
    'start.bannerDesc': 'Installiere AYA° als PWA und registriere web+aya:// — danach öffnen AYA-Links direkt hier und laufen selbst ohne Internet weiter.',
    'names.kicker': 'AYA° NAME SYSTEM (ANS 1.0) — OHNE PUNKT • OHNE TLD • OHNE ICANN',
    'names.title': 'Sichere dir deine eigene punktlose aya:// Domain.',
    'names.sub': 'Keine Domain-Gebühren, keine ICANN-Zentralstelle. Jeder Name wird direkt auf deinem Gerät kryptografisch mit deiner AYA°DID signiert und ist sofort als Tab aufrufbar.',
  },
  en: {
    'top.install': 'Install App',
    'nav.go': 'Open',
    'nav.claim': '+ aya:// Name',
    'nav.proto': 'web+aya://',
    'inst.title': 'Install AYA° Browser',
    'inst.desc': 'Install AYA° Browser as a standalone app on your phone or computer — complete with offline resilience and instant launch on aya://woda with zero ICANN.',
    'inst.desktop': 'Click "Install App Now" below (or the install icon in your address bar) — AYA° opens in its own window with web+aya:// support.',
    'inst.ios': 'In Safari tap Share → Add to Home Screen. AYA° launches like a native Apple app right from your Home Screen.',
    'inst.android': 'In Chrome tap Menu (⋮) → Install App. Every aya:// space continues working even offline.',
    'inst.now': 'Install App Now',
    'inst.proto': 'Register web+aya:// Protocol',
    'start.kicker': 'ICANN-FREE QUANTUM-SECURE WEB4 • ZERO DNS • ZERO TLD',
    'start.title': 'Welcome to AYA° Browser.',
    'start.sub': 'Type any dotless name like aya://woda, aya://neco, or aya://eudi — cryptographically verified via Post-Quantum AYA°DID with zero .com, zero .de, and zero ICANN.',
    'start.placeholder': 'Enter aya://woda, aya://neco, or claim your own name…',
    'start.genesis': 'Genesis Root Names (ICANN-Free)',
    'start.custom': 'Your Signed aya:// Names',
    'start.bannerTitle': 'Put aya://woda on every phone and desktop',
    'start.bannerDesc': 'Install AYA° as a standalone PWA and enable web+aya:// — links launch directly here and keep running even offline.',
    'names.kicker': 'AYA° NAME SYSTEM (ANS 1.0) — NO DOTS • NO TLD • NO ICANN',
    'names.title': 'Claim your own dotless aya:// domain.',
    'names.sub': 'Zero registrar fees, zero ICANN gatekeepers. Every name is signed locally on your device with your sovereign AYA°DID and opens immediately in a live tab.',
  },
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

class AyaBrowserApp {
  constructor() {
    this.ans = new AyaNameSystem();
    this.aya = null;
    this.tabs = [];
    this.activeTabId = null;
    this.tabSeq = 0;
    this.lang = localStorage.getItem('aya_browser_lang') || 'de';
    this.theme = localStorage.getItem('woda4_theme') || 'dark';
    this.deferredInstallPrompt = null;
  }

  t(key) {
    return I18N[this.lang]?.[key] || I18N.en[key] || key;
  }

  toast(msg) {
    const el = document.getElementById('browser-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
  }

  async init() {
    document.documentElement.setAttribute('data-theme', this.theme);
    document.documentElement.lang = this.lang;

    // Register Service Worker for offline PWA capability
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    // Listen for native PWA install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredInstallPrompt = e;
      document.getElementById('btn-trigger-install')?.classList.remove('hidden');
    });

    await this.ans.init();
    this.ans.onChange(() => {
      this.renderBookmarks();
      this.renderSuggestions();
    });

    // Initialize Sovereign AYA°DID via universal aya-sdk.js
    if (window.AYA?.init) {
      try {
        this.aya = await window.AYA.init();
        const didLbl = document.getElementById('browser-did-label');
        if (didLbl) didLbl.textContent = `${this.aya.did.slice(0, 18)}…`;
      } catch {}
    }

    this._bindChrome();
    this.applyStaticI18n();
    this.renderBookmarks();
    this.renderSuggestions();

    // Determine initial URI from query param (?uri=aya://woda or ?uri=web+aya://neco)
    const params = new URLSearchParams(window.location.search);
    const requestedUri = params.get('uri') || 'aya://woda';

    // Open initial tab cleanly (and also keep Start accessible via Home/+)
    this.openTab(requestedUri, { activate: true });
  }

  _bindChrome() {
    document.getElementById('btn-brand-home')?.addEventListener('click', () => this.navigate('aya://start'));
    document.getElementById('btn-home')?.addEventListener('click', () => this.navigate('aya://start'));
    document.getElementById('btn-new-tab')?.addEventListener('click', () => this.openTab('aya://start', { activate: true }));
    document.getElementById('btn-open-names')?.addEventListener('click', () => this.navigate('aya://names'));

    document.getElementById('btn-did-pill')?.addEventListener('click', () => {
      if (this.aya?.did) this.openTab(`aya://${this.aya.did}`, { activate: true });
    });

    document.getElementById('btn-back')?.addEventListener('click', () => this.goBack());
    document.getElementById('btn-forward')?.addEventListener('click', () => this.goForward());
    document.getElementById('btn-reload')?.addEventListener('click', () => this.reloadActive());

    // Omnibar navigation
    const form = document.getElementById('omnibar-form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('aya-omnibar')?.value;
      if (val) this.navigate(val);
    });

    // Trust popover toggle
    const shieldBtn = document.getElementById('btn-trust-shield');
    const popover = document.getElementById('trust-popover');
    shieldBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = popover.classList.toggle('hidden');
      shieldBtn.setAttribute('aria-expanded', String(!open));
    });
    document.addEventListener('click', (e) => {
      if (popover && !popover.contains(e.target) && e.target !== shieldBtn) {
        popover.classList.add('hidden');
        shieldBtn?.setAttribute('aria-expanded', 'false');
      }
    });

    // Theme & Language toggles
    document.getElementById('btn-theme')?.addEventListener('click', () => {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('woda4_theme', this.theme);
      document.documentElement.setAttribute('data-theme', this.theme);
    });

    document.getElementById('btn-lang')?.addEventListener('click', () => {
      this.lang = this.lang === 'de' ? 'en' : 'de';
      localStorage.setItem('aya_browser_lang', this.lang);
      document.documentElement.lang = this.lang;
      this.applyStaticI18n();
      this.renderActiveViewport();
    });

    // Install PWA Modal
    const modal = document.getElementById('install-modal');
    document.getElementById('btn-install-pwa')?.addEventListener('click', () => {
      modal?.classList.remove('hidden');
    });
    document.getElementById('btn-close-install')?.addEventListener('click', () => {
      modal?.classList.add('hidden');
    });
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });

    document.getElementById('btn-trigger-install')?.addEventListener('click', async () => {
      if (!this.deferredInstallPrompt) return;
      this.deferredInstallPrompt.prompt();
      const res = await this.deferredInstallPrompt.userChoice;
      this.deferredInstallPrompt = null;
      modal?.classList.add('hidden');
      if (res?.outcome === 'accepted') this.toast('AYA° Browser installiert ✓');
    });

    const registerProto = () => {
      try {
        if (typeof navigator.registerProtocolHandler === 'function') {
          navigator.registerProtocolHandler('web+aya', `${window.location.origin}/browser?uri=%s`, 'AYA° Browser');
          this.toast('web+aya:// Handler angefordert — Klicke im Browser-Dialog auf Zulassen ✓');
        } else {
          this.toast('Tipp: Installiere AYA° als PWA auf deinem Gerät für nativen Start.');
        }
      } catch (err) {
        this.toast(`Hinweis: ${err.message || 'Installiere die PWA für web+aya://'}`);
      }
    };
    document.getElementById('btn-register-proto')?.addEventListener('click', registerProto);
    document.getElementById('btn-modal-register-proto')?.addEventListener('click', registerProto);
  }

  applyStaticI18n() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (k) el.textContent = this.t(k);
    });
    const langBtn = document.getElementById('btn-lang');
    if (langBtn) langBtn.textContent = this.lang === 'de' ? 'EN' : 'DE';
  }

  renderSuggestions() {
    const dl = document.getElementById('aya-suggestions');
    if (!dl) return;
    const items = [
      ...this.ans.listAll().map((r) => r.uri),
      'aya://start',
      'aya://names',
    ];
    dl.innerHTML = items.map((u) => `<option value="${esc(u)}"></option>`).join('');
  }

  renderBookmarks() {
    const bar = document.getElementById('bookmarks-bar');
    if (!bar) return;
    const activeUri = this.getActiveTab()?.resolution?.uri || '';
    const all = this.ans.listAll();
    const pills = [
      ...all.map((r) => `
        <button class="bm-pill ${activeUri === r.uri ? 'active' : ''}" type="button" data-bm-uri="${esc(r.uri)}" title="${esc(r.title)}">
          <span class="bm-dot" style="background:${esc(r.accent || '#0EA5E9')}"></span>
          <span>${esc(r.uri)}</span>
        </button>
      `),
      `<button class="bm-pill ${activeUri === 'aya://names' ? 'active' : ''}" type="button" data-bm-uri="aya://names">
        <span class="bm-dot" style="background:#14B8A6"></span>
        <span>aya://names</span>
      </button>`,
    ];
    bar.innerHTML = pills.join('');
    bar.querySelectorAll('[data-bm-uri]').forEach((btn) => {
      btn.addEventListener('click', () => this.navigate(btn.dataset.bmUri));
    });
  }

  getActiveTab() {
    return this.tabs.find((t) => t.id === this.activeTabId) || null;
  }

  openTab(rawUri, { activate = true } = {}) {
    const id = `tab-${++this.tabSeq}`;
    const resolution = this.ans.resolve(rawUri);
    const tab = {
      id,
      history: [resolution.uri],
      historyIndex: 0,
      resolution,
      iframeEl: null,
    };
    this.tabs.push(tab);
    if (activate) this.activeTabId = id;
    this.renderTabs();
    this.renderActiveViewport();
    return tab;
  }

  closeTab(tabId) {
    const idx = this.tabs.findIndex((t) => t.id === tabId);
    if (idx < 0) return;
    const [removed] = this.tabs.splice(idx, 1);
    removed.iframeEl?.remove();
    if (this.tabs.length === 0) {
      this.openTab('aya://start', { activate: true });
      return;
    }
    if (this.activeTabId === tabId) {
      const next = this.tabs[Math.max(0, idx - 1)];
      this.activeTabId = next.id;
    }
    this.renderTabs();
    this.renderActiveViewport();
  }

  switchTab(tabId) {
    if (!this.tabs.some((t) => t.id === tabId)) return;
    this.activeTabId = tabId;
    this.renderTabs();
    this.renderActiveViewport();
  }

  navigate(rawUri, { pushHistory = true } = {}) {
    const tab = this.getActiveTab();
    if (!tab) return this.openTab(rawUri, { activate: true });
    const resolution = this.ans.resolve(rawUri);
    tab.resolution = resolution;

    if (pushHistory) {
      tab.history = tab.history.slice(0, tab.historyIndex + 1);
      if (tab.history[tab.history.length - 1] !== resolution.uri) {
        tab.history.push(resolution.uri);
        tab.historyIndex = tab.history.length - 1;
      }
    }

    // Update browser address query cleanly so bookmarks/reloads preserve aya:// URI
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('uri', resolution.uri);
      window.history.replaceState({}, '', url.toString());
    } catch {}

    this.renderTabs();
    this.renderBookmarks();
    this.renderActiveViewport();
  }

  goBack() {
    const tab = this.getActiveTab();
    if (!tab || tab.historyIndex <= 0) return;
    tab.historyIndex -= 1;
    this.navigate(tab.history[tab.historyIndex], { pushHistory: false });
  }

  goForward() {
    const tab = this.getActiveTab();
    if (!tab || tab.historyIndex >= tab.history.length - 1) return;
    tab.historyIndex += 1;
    this.navigate(tab.history[tab.historyIndex], { pushHistory: false });
  }

  reloadActive() {
    const tab = this.getActiveTab();
    if (!tab) return;
    if (tab.iframeEl && tab.resolution.iframeSrc) {
      tab.iframeEl.src = tab.resolution.iframeSrc;
      this.toast(`Neu geladen: ${tab.resolution.uri}`);
    } else {
      tab.resolution = this.ans.resolve(tab.resolution.uri);
      this.renderActiveViewport();
    }
  }

  renderTabs() {
    const list = document.getElementById('tabs-list');
    if (!list) return;
    list.innerHTML = this.tabs.map((tab) => {
      const active = tab.id === this.activeTabId;
      const accent = tab.resolution?.record?.accent || '#0EA5E9';
      const label = tab.resolution?.uri || 'aya://start';
      return `
        <div class="b-tab ${active ? 'active' : ''}" role="tab" aria-selected="${active}" data-tab-id="${tab.id}" title="${esc(tab.resolution?.title || label)}">
          <span class="tab-dot" style="background:${esc(accent)}"></span>
          <span class="tab-title">${esc(label)}</span>
          <button class="tab-close" type="button" data-close-tab="${tab.id}" aria-label="Close tab">×</button>
        </div>
      `;
    }).join('');

    list.querySelectorAll('[data-tab-id]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-close-tab]')) return;
        this.switchTab(el.dataset.tabId);
      });
    });
    list.querySelectorAll('[data-close-tab]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.closeTab(btn.dataset.closeTab);
      });
    });
  }

  _updateChromeForTab(tab) {
    const res = tab.resolution;
    const omnibar = document.getElementById('aya-omnibar');
    if (omnibar) omnibar.value = res.uri;

    document.title = `${res.uri} — AYA° Browser`;

    const backBtn = document.getElementById('btn-back');
    const fwdBtn = document.getElementById('btn-forward');
    if (backBtn) backBtn.disabled = tab.historyIndex <= 0;
    if (fwdBtn) fwdBtn.disabled = tab.historyIndex >= tab.history.length - 1;

    // Update Trust Shield & Popover
    const trustTxt = document.getElementById('trust-pill-text');
    const tpBadge = document.getElementById('tp-badge');
    const tpUri = document.getElementById('tp-uri');
    const tpOwner = document.getElementById('tp-owner');
    const tpHash = document.getElementById('tp-hash');
    const tpAlgo = document.getElementById('tp-algo');
    const tpTime = document.getElementById('tp-time');

    if (res.icannFree) {
      if (trustTxt) trustTxt.textContent = res.ok ? 'PQ • NO ICANN' : 'UNCLAIMED • FREE';
      if (tpBadge) tpBadge.textContent = res.ok ? '0 DNS • 0 ICANN • PQ VERIFIED' : 'AVAILABLE • 0 € • NO ICANN';
    } else {
      if (trustTxt) trustTxt.textContent = 'LEGACY HTTPS';
      if (tpBadge) tpBadge.textContent = 'CLASSIC DNS / HTTPS';
    }

    if (tpUri) tpUri.textContent = res.uri;
    if (tpOwner) tpOwner.textContent = res.record?.ownerDid || 'Unclaimed (Available for your AYA°DID)';
    if (tpHash) tpHash.textContent = res.record?.rootHash || '—';
    if (tpAlgo) tpAlgo.textContent = res.record?.signature?.algorithm || 'ML-DSA-87 + ECDSA-P384 + SHA-512';
    if (tpTime) tpTime.textContent = `${res.elapsedMs} ms • Serverless Local Root`;
  }

  renderActiveViewport() {
    const tab = this.getActiveTab();
    if (!tab) return;
    this._updateChromeForTab(tab);
    this.renderBookmarks();

    const stack = document.getElementById('iframe-stack');
    const nativeView = document.getElementById('native-view');
    const res = tab.resolution;

    // Hide all iframes first
    stack.querySelectorAll('.tab-frame').forEach((f) => f.classList.remove('active'));

    // Mode 1: Live Ecosystem / External Mirror in persistent per-tab iframe
    if ((res.type === 'ecosystem' || res.type === 'external-https') && res.iframeSrc) {
      nativeView.classList.add('hidden');
      if (!tab.iframeEl) {
        const frame = document.createElement('iframe');
        frame.className = 'tab-frame';
        frame.setAttribute('title', res.title || res.uri);
        frame.setAttribute('allow', 'clipboard-write; clipboard-read');
        stack.appendChild(frame);
        tab.iframeEl = frame;
      }
      if (tab.iframeEl.dataset.loadedSrc !== res.iframeSrc) {
        tab.iframeEl.src = res.iframeSrc;
        tab.iframeEl.dataset.loadedSrc = res.iframeSrc;
      }
      tab.iframeEl.classList.add('active');
      return;
    }

    // Mode 2: Native Serverless Browser Views
    nativeView.classList.remove('hidden');
    if (res.type === 'internal-start') {
      this._renderStartView(nativeView);
    } else if (res.type === 'internal-names') {
      this._renderNamesView(nativeView);
    } else if (res.type === 'unclaimed') {
      this._renderUnclaimedView(nativeView, res.name);
    } else if (res.type === 'serverless-page') {
      this._renderServerlessPage(nativeView, res.record);
    } else if (res.type === 'did-profile') {
      this._renderDidProfile(nativeView, res.did);
    }
  }

  _renderStartView(container) {
    const genesis = this.ans.listGenesis();
    const custom = this.ans.listCustom();
    container.innerHTML = `
      <div class="nv-container">
        <div class="nv-hero">
          <span class="nv-kicker">${esc(this.t('start.kicker'))}</span>
          <h1>${esc(this.t('start.title'))}</h1>
          <p>${esc(this.t('start.sub'))}</p>
          <form class="start-search" id="start-search-form">
            <input id="start-search-input" type="text" placeholder="${esc(this.t('start.placeholder'))}" autocomplete="off" spellcheck="false" />
            <button class="btn-primary" type="submit">${esc(this.t('nav.go'))}</button>
          </form>
        </div>

        <div class="nv-section-title">
          <h2>${esc(this.t('start.genesis'))}</h2>
          <span>${genesis.length} ROOT NAMES • 0 ICANN</span>
        </div>
        <div class="tile-grid">
          ${genesis.map((r) => `
            <button class="aya-tile" type="button" data-open-uri="${esc(r.uri)}">
              <div class="tile-top">
                <span class="tile-uri">${esc(r.uri)}</span>
                <span class="tile-cat">${esc(r.category || r.kind)}</span>
              </div>
              <div class="tile-title">${esc(r.title)}</div>
              <div class="tile-desc">${esc(r.description)}</div>
            </button>
          `).join('')}
        </div>

        ${custom.length ? `
          <div class="nv-section-title">
            <h2>${esc(this.t('start.custom'))}</h2>
            <span>${custom.length} SIGNED WITH YOUR AYA°DID</span>
          </div>
          <div class="tile-grid">
            ${custom.map((r) => `
              <button class="aya-tile" type="button" data-open-uri="${esc(r.uri)}">
                <div class="tile-top">
                  <span class="tile-uri">${esc(r.uri)}</span>
                  <span class="tile-cat">${esc(r.kind)}</span>
                </div>
                <div class="tile-title">${esc(r.title)}</div>
                <div class="tile-desc">${esc(r.description)}</div>
              </button>
            `).join('')}
          </div>
        ` : ''}

        <div class="info-banner">
          <div>
            <h3>${esc(this.t('start.bannerTitle'))}</h3>
            <p>${esc(this.t('start.bannerDesc'))}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-primary" type="button" id="start-btn-claim">${esc(this.t('nav.claim'))}</button>
            <button class="btn-outline" type="button" id="start-btn-install">${esc(this.t('top.install'))}</button>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#start-search-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = container.querySelector('#start-search-input')?.value;
      if (val) this.navigate(val);
    });
    container.querySelectorAll('[data-open-uri]').forEach((btn) => {
      btn.addEventListener('click', () => this.navigate(btn.dataset.openUri));
    });
    container.querySelector('#start-btn-claim')?.addEventListener('click', () => this.navigate('aya://names'));
    container.querySelector('#start-btn-install')?.addEventListener('click', () => {
      document.getElementById('install-modal')?.classList.remove('hidden');
    });
  }

  _renderNamesView(container, prefillName = '') {
    const genesis = this.ans.listGenesis();
    const custom = this.ans.listCustom();
    container.innerHTML = `
      <div class="nv-container">
        <div class="nv-hero" style="margin-bottom:26px;">
          <span class="nv-kicker">${esc(this.t('names.kicker'))}</span>
          <h1>${esc(this.t('names.title'))}</h1>
          <p>${esc(this.t('names.sub'))}</p>
        </div>

        <div class="names-grid">
          <section class="panel-card">
            <h2>Neuen punktlosen Namen registrieren</h2>
            <p class="muted">Ohne <code>.com</code>, ohne <code>.de</code>, ohne ICANN. Direkt signiert mit <code>${esc(this.aya?.did?.slice(0, 26) || 'did:aya:pq1…')}…</code>.</p>

            <form id="ans-claim-form">
              <div class="field">
                <label for="ans-name">AYA° Name (ohne Punkt)</label>
                <div class="prefix-input">
                  <span>aya://</span>
                  <input id="ans-name" type="text" placeholder="solar, muenchen, anna, neco-nord" value="${esc(prefillName)}" required spellcheck="false" />
                </div>
                <div id="ans-error" class="field-error hidden"></div>
              </div>

              <div class="field">
                <label for="ans-title">Titel der Welt / Seite</label>
                <input id="ans-title" class="text-input" type="text" placeholder="z. B. Alpine Solar NECO Genossenschaft" required />
              </div>

              <div class="field">
                <label for="ans-kind">Typ im Web4 Organismus</label>
                <select id="ans-kind" class="select-input">
                  <option value="org">Organisation / Genossenschaft</option>
                  <option value="person">Mensch / Souveräne Identität</option>
                  <option value="currency">NECO / Währungsknoten</option>
                  <option value="app">Serverless Web4 App</option>
                  <option value="protocol">Protokoll / Standard</option>
                </select>
              </div>

              <div class="field">
                <label for="ans-desc">Beschreibung / Serverless-Seiteninhalt</label>
                <textarea id="ans-desc" class="area-input" placeholder="Beschreibe dein Projekt — wird sofort als serverlose aya://-Seite gerendert und kryptografisch signiert."></textarea>
              </div>

              <div class="field">
                <label for="ans-mirror">Optionaler Mirror (HTTPS-URL, sonst 100% Serverless)</label>
                <input id="ans-mirror" class="text-input" type="url" placeholder="Leer lassen für 100% serverlose AYA°-Seite" />
              </div>

              <button id="btn-claim-submit" class="btn-primary" style="width:100%;" type="submit">
                Mit AYA°DID signieren &amp; sofort öffnen →
              </button>
            </form>
          </section>

          <section class="panel-card">
            <h2>Aktive AYA° Root-Registry (${genesis.length + custom.length})</h2>
            <p class="muted">Jeder Eintrag ist punktlos, ICANN-frei und über <code>aya-name-1.0.schema.json</code> verifizierbar.</p>

            ${custom.length ? `
              <div style="margin-bottom:14px;">
                <div class="tp-kicker" style="margin-bottom:8px;">DEINE SIGNIERTEN NAMEN (${custom.length})</div>
                ${custom.map((r) => `
                  <div class="name-row">
                    <div class="name-row-main">
                      <div class="name-row-uri">${esc(r.uri)}</div>
                      <div class="name-row-sub">${esc(r.title)}</div>
                      <div class="name-row-did">Owner: ${esc(r.ownerDid)}</div>
                    </div>
                    <div class="name-row-actions">
                      <button class="btn-primary btn-sm" type="button" data-open-uri="${esc(r.uri)}">Öffnen</button>
                      <button class="btn-outline btn-sm" type="button" data-export-name="${esc(r.name)}">JSON</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <div class="tp-kicker" style="margin-bottom:8px;">GENESIS ROOT NAMES (${genesis.length})</div>
            ${genesis.map((r) => `
              <div class="name-row">
                <div class="name-row-main">
                  <div class="name-row-uri">${esc(r.uri)}</div>
                  <div class="name-row-sub">${esc(r.title)}</div>
                  <div class="name-row-did">Owner: ${esc(r.ownerDid)} • ${esc(r.signature?.algorithm || 'PQ')}</div>
                </div>
                <div class="name-row-actions">
                  <button class="btn-outline btn-sm" type="button" data-open-uri="${esc(r.uri)}">Öffnen →</button>
                </div>
              </div>
            `).join('')}
          </section>
        </div>
      </div>
    `;

    const form = container.querySelector('#ans-claim-form');
    const errEl = container.querySelector('#ans-error');
    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      errEl?.classList.add('hidden');
      const name = container.querySelector('#ans-name')?.value;
      const title = container.querySelector('#ans-title')?.value;
      const kind = container.querySelector('#ans-kind')?.value;
      const desc = container.querySelector('#ans-desc')?.value;
      const targetUrl = container.querySelector('#ans-mirror')?.value;

      try {
        const record = await this.ans.claimName(
          { name, title, description: desc, headline: title, body: desc, kind, targetUrl },
          this.aya,
        );
        this.toast(`Signiert & registriert: ${record.uri} (0 ICANN ✓)`);
        this.openTab(record.uri, { activate: true });
      } catch (err) {
        if (errEl) {
          errEl.textContent = err.message;
          errEl.classList.remove('hidden');
        }
      }
    });

    container.querySelectorAll('[data-open-uri]').forEach((btn) => {
      btn.addEventListener('click', () => this.navigate(btn.dataset.openUri));
    });

    container.querySelectorAll('[data-export-name]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = this.ans.listAll().find((r) => r.name === btn.dataset.exportName);
        if (!rec) return;
        const blob = new Blob([JSON.stringify(rec, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${rec.name}.aya-name.json`;
        a.click();
        this.toast(`Exportiert: ${rec.name}.aya-name.json`);
      });
    });
  }

  _renderUnclaimedView(container, name) {
    const hasDot = String(name).includes('.');
    container.innerHTML = `
      <div class="nv-container">
        <div class="serverless-card">
          <div class="serverless-badge-row">
            <span class="s-pill">0 € • ZERO ICANN</span>
            <span class="s-pill s-pill-blue">AYA° NAME SYSTEM (ANS 1.0)</span>
          </div>
          <h1 style="margin:0 0 10px;font-size:1.9rem;">
            ${hasDot ? `Kein Punkt nötig im AYA° Web!` : `<code>aya://${esc(name)}</code> ist noch frei!`}
          </h1>
          <p style="color:var(--text-secondary);line-height:1.6;margin:0 0 20px;">
            ${hasDot
              ? `Im AYA° Protokoll gibt es keine Top-Level-Domains wie <code>.com</code> oder <code>.de</code> und keine ICANN. Versuche stattdessen einen reinen Namen wie <code>aya://${esc(name.split('.')[0] || 'woda')}</code>.`
              : `Anders als im alten DNS-System kannst du <strong>aya://${esc(name)}</strong> sofort kostenlos und ohne ICANN mit deiner eigenen Post-Quantum <code>AYA°DID</code> signieren und als lebendige serverlose Web4-Seite starten.`}
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button id="btn-unclaimed-claim" class="btn-primary" type="button">
              aya://${esc(name.replace(/\..*$/, ''))} jetzt mit AYA°DID sichern →
            </button>
            <button id="btn-unclaimed-woda" class="btn-outline" type="button">Zu aya://woda wechseln</button>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#btn-unclaimed-claim')?.addEventListener('click', () => {
      const clean = String(name).replace(/\..*$/, '');
      this._renderNamesView(container, clean);
    });
    container.querySelector('#btn-unclaimed-woda')?.addEventListener('click', () => this.navigate('aya://woda'));
  }

  _renderServerlessPage(container, record) {
    container.innerHTML = `
      <div class="nv-container">
        <article class="serverless-card">
          <div class="serverless-badge-row">
            <span class="s-pill">✓ PQ-SIGNED • 0 SERVERS • 0 ICANN</span>
            <span class="s-pill s-pill-blue">${esc(record.uri)}</span>
            <span class="s-pill s-pill-blue">${esc(record.kind.toUpperCase())}</span>
          </div>

          <h1 style="margin:0 0 10px;font-size:2rem;letter-spacing:-0.02em;">${esc(record.target?.headline || record.title)}</h1>
          <p style="color:var(--text-secondary);font-size:15.5px;line-height:1.65;margin:0 0 20px;">
            ${esc(record.target?.body || record.description)}
          </p>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;">
            <button id="btn-sp-neco" class="btn-primary" type="button">Mit aya://neco verbinden →</button>
            <button id="btn-sp-woda" class="btn-outline" type="button">In aya://woda bearbeiten</button>
            <button id="btn-sp-export" class="btn-outline" type="button">Signierten ANS-Record (.json) laden</button>
          </div>

          <div class="tp-kicker">VERIFIZIERTER AYA° NAME RECORD (ANS 1.0 • SHA-512)</div>
          <pre class="code-pre">${esc(JSON.stringify(record, null, 2))}</pre>
        </article>
      </div>
    `;

    container.querySelector('#btn-sp-neco')?.addEventListener('click', () => this.openTab('aya://neco', { activate: true }));
    container.querySelector('#btn-sp-woda')?.addEventListener('click', () => this.openTab('aya://woda', { activate: true }));
    container.querySelector('#btn-sp-export')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(record, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${record.name}.aya-name.json`;
      a.click();
    });
  }

  _renderDidProfile(container, did) {
    const isSelf = this.aya?.did === did;
    const owned = this.ans.listAll().filter((r) => r.ownerDid === did);
    container.innerHTML = `
      <div class="nv-container">
        <article class="serverless-card">
          <div class="serverless-badge-row">
            <span class="s-pill">SELF-CERTIFYING AYA°DID</span>
            ${isSelf ? '<span class="s-pill s-pill-blue">DEIN GERÄTE-SCHLÜSSEL</span>' : ''}
          </div>
          <h1 style="margin:0 0 10px;font-size:1.55rem;font-family:var(--font-mono);word-break:break-all;">${esc(did)}</h1>
          <p style="color:var(--text-secondary);line-height:1.6;margin:0 0 16px;">
            Diese Adresse löst vollständig ohne Domain-Name, ohne DNS und ohne ICANN auf. Der öffentliche Schlüssel selbst ist die Adresse.
          </p>

          <div class="tp-kicker" style="margin-bottom:8px;">SIGNIERTE AYA:// NAMEN DIESER IDENTITÄT (${owned.length})</div>
          ${owned.length ? owned.map((r) => `
            <div class="name-row">
              <div class="name-row-main">
                <div class="name-row-uri">${esc(r.uri)}</div>
                <div class="name-row-sub">${esc(r.title)}</div>
              </div>
              <button class="btn-primary btn-sm" type="button" data-open-uri="${esc(r.uri)}">Öffnen →</button>
            </div>
          `).join('') : '<p style="color:var(--text-muted);font-size:13px;">Noch keine eigenen Namen signiert — klicke oben auf „+ aya:// Name“.</p>'}

          ${isSelf && this.aya?.didDocument ? `
            <div class="tp-kicker" style="margin-top:16px;">LIVE W3C DID CORE + PQ-HYBRID DOKUMENT</div>
            <pre class="code-pre">${esc(JSON.stringify(this.aya.didDocument, null, 2))}</pre>
          ` : ''}
        </article>
      </div>
    `;
    container.querySelectorAll('[data-open-uri]').forEach((btn) => {
      btn.addEventListener('click', () => this.navigate(btn.dataset.openUri));
    });
  }
}

const app = new AyaBrowserApp();
app.init();
