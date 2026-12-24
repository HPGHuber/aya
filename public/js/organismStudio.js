/**
 * WODA 4.0 Living Organism Studio
 * Apple-clean, object-first, futuristic canvas where People and Organisations
 * co-create, connect, and grow living Web4 ecosystems (NECO World Currency, EUDI Wallet, etc.)
 * as one harmonious organism.
 */

import { escapeHtml } from './highlight.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

const ACTOR_STYLE = {
  person: { label: 'PERSON', color: '#38bdf8', soft: 'rgba(56, 189, 248, 0.14)' },
  org: { label: 'ORGANISATION', color: '#14b8a6', soft: 'rgba(20, 184, 166, 0.14)' },
  core: { label: 'CORE PROTOCOL', color: '#10b981', soft: 'rgba(16, 185, 129, 0.14)' },
};

export class OrganismStudio {
  constructor(elements, callbacks) {
    this.svg = elements.svg;
    this.inspector = elements.inspector;
    this.presenceBar = elements.presenceBar;
    this.flowBar = elements.flowBar;
    this.statsEl = elements.statsEl;
    this.cb = callbacks;

    this.positions = new Map();
    this.selectedId = null;
    this.nodes = [];
    this.edges = [];
    this.drag = null;
    this.activePerspective = { kind: 'person', name: 'You (Person)' };
    this.workspaceMeta = null;
    this.files = {};

    this._bindInteractions();
  }

  setWorkspace(workspaceMeta, files) {
    this.workspaceMeta = workspaceMeta;
    this.files = files;
    this.selectedId = null;
    this.positions.clear();
    this.renderPresence();
    this.renderFlowButtons();
    this.rebuild(files);
  }

  rebuild(files) {
    this.files = files || {};
    const ucpFiles = Object.keys(this.files).filter((f) => f.endsWith('.ucp.json')).sort();

    const nodes = [
      {
        id: 'organism-heart',
        title: this.workspaceMeta?.name?.replace(/ Organism| Ecosystem/, '') || 'ONCE Organism',
        owner: 'Living Shared Core',
        actorKind: 'core',
        isHeart: true,
        file: null,
        meta: null,
        color: '#10b981',
      },
    ];
    const edges = [];

    for (const file of ucpFiles) {
      let meta = {};
      try { meta = JSON.parse(this.files[file]); } catch { meta = {}; }
      const actorKind = meta.actorKind || (meta.type === 'PersonObject' ? 'person' : meta.type === 'OrganisationObject' ? 'org' : 'core');
      const style = ACTOR_STYLE[actorKind] || ACTOR_STYLE.core;

      nodes.push({
        id: file,
        title: meta.title || file.replace('.ucp.json', ''),
        owner: meta.owner || (actorKind === 'person' ? 'Citizen' : actorKind === 'org' ? 'Partner Org' : 'Protocol'),
        actorKind,
        isHeart: false,
        file,
        meta,
        color: meta.properties?.accentColor || style.color,
      });

      // Connect every object organically to the central organism heart and declared UCP bindings
      edges.push({ from: file, to: 'organism-heart', label: (meta.emits || meta.listens || ['sync'])[0] || 'sync' });
      if (Array.isArray(meta.binds)) {
        for (const target of meta.binds) {
          if (target.endsWith('.ucp.json') && this.files[target]) {
            edges.push({ from: file, to: target, label: 'contract' });
          }
        }
      }
    }

    this.nodes = nodes;
    this.edges = edges;
    this._layoutNodes();
    this.renderSvg();
    this.renderInspector();
  }

  _layoutNodes() {
    const w = 680;
    const h = 440;
    const cx = w * 0.5;
    const cy = h * 0.48;
    const orbitNodes = this.nodes.filter((n) => !n.isHeart);

    this.nodes.forEach((n) => {
      if (this.positions.has(n.id)) return;
      if (n.isHeart) {
        this.positions.set(n.id, { x: cx - 98, y: cy - 34 });
      } else {
        const idx = orbitNodes.indexOf(n);
        const angle = (idx / Math.max(1, orbitNodes.length)) * Math.PI * 2 - Math.PI / 2;
        const rx = 228;
        const ry = 152;
        this.positions.set(n.id, {
          x: Math.max(18, Math.min(w - 208, cx + Math.cos(angle) * rx - 94)),
          y: Math.max(24, Math.min(h - 90, cy + Math.sin(angle) * ry - 32)),
        });
      }
    });
  }

  renderPresence() {
    if (!this.presenceBar) return;
    const actors = this.workspaceMeta?.actors || [];
    const pills = actors.slice(0, 4).map((a) => `
      <span class="actor-chip kind-${a.kind}" title="${escapeHtml(a.role)}">
        <span class="actor-dot"></span>${escapeHtml(a.name)}
      </span>`).join('');

    this.presenceBar.innerHTML = `
      <div class="presence-group">
        <span class="presence-label">Co-Creating:</span>
        ${pills}
      </div>
      <label class="perspective-wrap" title="Switch who you build as — stamped automatically onto new Objects and ONCE Forge commits">
        <span>Build as</span>
        <select id="org-perspective-select" class="perspective-select">
          <option value="person:You (Person)" ${this.activePerspective.kind === 'person' ? 'selected' : ''}>Person (Citizen)</option>
          <option value="org:Partner Organisation" ${this.activePerspective.kind === 'org' ? 'selected' : ''}>Organisation</option>
          <option value="core:Co-Architect" ${this.activePerspective.kind === 'core' ? 'selected' : ''}>Co-Architect</option>
        </select>
      </label>
    `;

    this.presenceBar.querySelector('#org-perspective-select')?.addEventListener('change', (e) => {
      const [kind, name] = e.target.value.split(':');
      this.activePerspective = { kind, name };
      this.cb.onPerspectiveChange?.(this.activePerspective);
    });
  }

  renderFlowButtons() {
    if (!this.flowBar) return;
    const flows = this.workspaceMeta?.flows || [];
    this.flowBar.innerHTML = flows.map((f) => `
      <button class="flow-pill" data-flow-id="${escapeHtml(f.id)}" type="button">
        <span class="flow-dot"></span>${escapeHtml(f.label)}
      </button>
    `).join('');

    this.flowBar.querySelectorAll('[data-flow-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const flow = flows.find((x) => x.id === btn.dataset.flowId);
        if (!flow) return;
        this.pulseFlow(flow.path);
        this.cb.onTriggerFlow?.(flow);
      });
    });
  }

  renderSvg() {
    if (!this.svg) return;
    this.svg.setAttribute('viewBox', '0 0 680 440');
    this.svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    this.svg.innerHTML = '';

    const defs = document.createElementNS(SVG_NS, 'defs');
    defs.innerHTML = `
      <radialGradient id="org-aura" cx="50%" cy="48%" r="48%">
        <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.14"/>
        <stop offset="60%" stop-color="#14b8a6" stop-opacity="0.05"/>
        <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/>
      </radialGradient>
    `;
    this.svg.appendChild(defs);

    const aura = document.createElementNS(SVG_NS, 'ellipse');
    aura.setAttribute('cx', '340');
    aura.setAttribute('cy', '212');
    aura.setAttribute('rx', '290');
    aura.setAttribute('ry', '190');
    aura.setAttribute('fill', 'url(#org-aura)');
    this.svg.appendChild(aura);

    const edgeLayer = document.createElementNS(SVG_NS, 'g');
    const pulseLayer = document.createElementNS(SVG_NS, 'g');
    const nodeLayer = document.createElementNS(SVG_NS, 'g');
    this.pulseLayer = pulseLayer;

    this.edges.forEach((edge, i) => {
      const p1 = this.positions.get(edge.from);
      const p2 = this.positions.get(edge.to);
      if (!p1 || !p2) return;
      const x1 = p1.x + 94;
      const y1 = p1.y + 32;
      const x2 = p2.x + 94;
      const y2 = p2.y + 32;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 - 20;

      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`);
      path.setAttribute('class', 'org-edge');
      path.setAttribute('id', `org-edge-${i}`);
      edgeLayer.appendChild(path);
    });

    this.nodes.forEach((node) => {
      const pos = this.positions.get(node.id) || { x: 40, y: 40 };
      const style = ACTOR_STYLE[node.actorKind] || ACTOR_STYLE.core;
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', `org-node ${node.isHeart ? 'is-heart' : ''} ${this.selectedId === node.id ? 'selected' : ''}`);
      g.setAttribute('transform', `translate(${pos.x}, ${pos.y})`);
      g.dataset.nodeId = node.id;

      const w = node.isHeart ? 196 : 188;
      const h = node.isHeart ? 68 : 64;

      g.innerHTML = `
        <rect width="${w}" height="${h}" rx="16"></rect>
        <circle cx="20" cy="${h / 2}" r="${node.isHeart ? 7 : 5.5}" fill="${node.color}"></circle>
        <text x="35" y="22" class="org-node-kind" fill="${style.color}">${node.isHeart ? 'LIVING ORGANISM' : style.label}</text>
        <text x="35" y="39" class="org-node-title">${escapeHtml(node.title.slice(0, 20))}</text>
        <text x="35" y="53" class="org-node-owner">${escapeHtml(node.owner.slice(0, 24))}</text>
      `;

      nodeLayer.appendChild(g);
    });

    this.svg.append(edgeLayer, pulseLayer, nodeLayer);

    if (this.statsEl) {
      const people = this.nodes.filter((n) => !n.isHeart && n.actorKind === 'person').length;
      const orgs = this.nodes.filter((n) => !n.isHeart && n.actorKind === 'org').length;
      const cores = this.nodes.filter((n) => !n.isHeart && n.actorKind === 'core').length;
      this.statsEl.textContent = `${people} Person • ${orgs} Org • ${cores} Core`;
    }
  }

  pulseAll() {
    if (!this.pulseLayer) return;
    this.edges.forEach((_, idx) => this._animateEdge(idx, idx * 45));
  }

  pulseFlow(pathIds = []) {
    if (!this.pulseLayer) return;
    let fired = 0;
    this.edges.forEach((edge, idx) => {
      if (pathIds.includes(edge.from) || pathIds.includes(edge.to)) {
        this._animateEdge(idx, fired * 140);
        fired++;
      }
    });
    if (fired === 0) this.pulseAll();
  }

  _animateEdge(edgeIdx, delayMs = 0) {
    const pathEl = this.svg.querySelector(`#org-edge-${edgeIdx}`);
    if (!pathEl) return;
    setTimeout(() => {
      const total = pathEl.getTotalLength();
      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('r', '4.5');
      dot.setAttribute('fill', edgeIdx % 2 === 0 ? '#38bdf8' : '#2dd4bf');
      this.pulseLayer.appendChild(dot);

      const t0 = performance.now();
      const dur = 760;
      const step = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        const pt = pathEl.getPointAtLength(t * total);
        dot.setAttribute('cx', pt.x);
        dot.setAttribute('cy', pt.y);
        dot.setAttribute('opacity', String(1 - t * 0.25));
        if (t < 1) requestAnimationFrame(step);
        else dot.remove();
      };
      requestAnimationFrame(step);
    }, delayMs);
  }

  renderInspector() {
    if (!this.inspector) return;
    const node = this.nodes.find((n) => n.id === this.selectedId);
    if (!node || node.isHeart) {
      this.inspector.classList.add('hidden');
      return;
    }

    this.inspector.classList.remove('hidden');
    const style = ACTOR_STYLE[node.actorKind] || ACTOR_STYLE.core;
    const props = node.meta?.properties || {};
    const otherObjects = this.nodes.filter((n) => !n.isHeart && n.id !== node.id);

    this.inspector.innerHTML = `
      <div class="apple-sheet-head">
        <div>
          <span class="sheet-badge" style="background:${style.soft};color:${style.color};">${style.label}</span>
          <h3>${escapeHtml(node.title)}</h3>
        </div>
        <button id="sheet-close" class="icon-btn" type="button" aria-label="Close">✕</button>
      </div>

      <div class="sheet-section">
        <label>Object Name</label>
        <input id="sheet-title" type="text" value="${escapeHtml(node.meta.title || node.title)}" />
      </div>
      <div class="sheet-section">
        <label>Steward (Person or Organisation)</label>
        <input id="sheet-owner" type="text" value="${escapeHtml(node.meta.owner || node.owner)}" />
      </div>

      ${Object.entries(props).map(([k, v]) => `
        <div class="sheet-section">
          <label>${escapeHtml(k)}</label>
          <input data-prop="${escapeHtml(k)}" type="${String(v).startsWith('#') ? 'color' : 'text'}" value="${escapeHtml(v)}" />
        </div>
      `).join('')}

      ${otherObjects.length ? `
        <div class="sheet-section">
          <label>Connect Live Contract</label>
          <div style="display:flex;gap:6px;">
            <select id="sheet-connect-target" style="flex:1;">
              ${otherObjects.map((o) => `<option value="${escapeHtml(o.file)}">${escapeHtml(o.title)}</option>`).join('')}
            </select>
            <button id="sheet-connect-btn" class="btn-mini btn-mini-primary" type="button">Link</button>
          </div>
        </div>
      ` : ''}

      <div class="sheet-actions">
        <button id="sheet-pulse" class="btn btn-primary" type="button">Pulse Live Flow</button>
        <button id="sheet-commit" class="btn btn-ghost" type="button">Save to ONCE Forge</button>
        <button id="sheet-code" class="btn btn-ghost" type="button">Inspect Code (${escapeHtml(node.file)})</button>
      </div>
    `;

    this.inspector.querySelector('#sheet-close').onclick = () => {
      this.selectedId = null;
      this.inspector.classList.add('hidden');
      this.renderSvg();
    };

    const persistMeta = (changedKey, changedVal) => {
      this.cb.onUpdateObject(node.file, JSON.stringify(node.meta, null, 2), changedKey, changedVal);
      this.rebuild(this.cb.getFiles());
    };

    this.inspector.querySelector('#sheet-title').addEventListener('input', (e) => {
      node.meta.title = e.target.value;
      persistMeta('title', e.target.value);
    });
    this.inspector.querySelector('#sheet-owner').addEventListener('input', (e) => {
      node.meta.owner = e.target.value;
      persistMeta('owner', e.target.value);
    });
    this.inspector.querySelectorAll('[data-prop]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const k = inp.dataset.prop;
        const val = /^\d+$/.test(inp.value) ? Number(inp.value) : inp.value;
        node.meta.properties[k] = val;
        persistMeta(k, val);
      });
    });

    this.inspector.querySelector('#sheet-connect-btn')?.addEventListener('click', () => {
      const target = this.inspector.querySelector('#sheet-connect-target').value;
      node.meta.binds = Array.isArray(node.meta.binds) ? node.meta.binds : [];
      if (!node.meta.binds.includes(target)) {
        node.meta.binds.push(target);
        persistMeta('binds', target);
        this.pulseFlow([node.file, target]);
        this.cb.onToast?.(`Connected ${node.title} ↔ ${target.replace('.ucp.json', '')}`);
      }
    });

    this.inspector.querySelector('#sheet-pulse').onclick = () => {
      this.pulseFlow([node.file]);
      this.cb.onPulseObject?.(node);
    };
    this.inspector.querySelector('#sheet-commit').onclick = () => {
      this.cb.onQuickCommit?.(`Evolve ${node.title} (${this.activePerspective.name})`, this.activePerspective.name);
    };
    this.inspector.querySelector('#sheet-code').onclick = () => {
      this.cb.onOpenCode?.(node.file);
    };
  }

  _bindInteractions() {
    this.svg.addEventListener('pointerdown', (e) => {
      const g = e.target.closest('.org-node');
      if (!g) return;
      const id = g.dataset.nodeId;
      const pos = this.positions.get(id);
      if (!pos) return;
      const rect = this.svg.getBoundingClientRect();
      this.drag = {
        id,
        sx: e.clientX,
        sy: e.clientY,
        ox: pos.x,
        oy: pos.y,
        kx: 680 / Math.max(1, rect.width),
        ky: 440 / Math.max(1, rect.height),
        moved: false,
      };
      this.svg.setPointerCapture(e.pointerId);
    });

    this.svg.addEventListener('pointermove', (e) => {
      if (!this.drag) return;
      const dx = e.clientX - this.drag.sx;
      const dy = e.clientY - this.drag.sy;
      if (Math.hypot(dx, dy) > 5) {
        this.drag.moved = true;
        this.positions.set(this.drag.id, {
          x: Math.max(12, Math.min(480, this.drag.ox + dx * this.drag.kx)),
          y: Math.max(16, Math.min(365, this.drag.oy + dy * this.drag.ky)),
        });
        this.renderSvg();
      }
    });

    this.svg.addEventListener('pointerup', () => {
      if (!this.drag) return;
      const { id, moved } = this.drag;
      this.drag = null;
      if (!moved) {
        this.selectedId = id;
        this.renderSvg();
        this.renderInspector();
      }
    });
  }
}
