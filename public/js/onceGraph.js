/**
 * ONCE 4.0 Live Web4 Object Graph Engine
 * Visualizes UCP components, JS modules, UI surfaces, and live peer bus pulses.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

export class OnceGraphEngine {
  constructor(svgEl, inspectorEl, statsEl, callbacks) {
    this.svg = svgEl;
    this.inspector = inspectorEl;
    this.stats = statsEl;
    this.cb = callbacks;
    this.positions = new Map();
    this.selectedId = null;
    this.nodes = [];
    this.edges = [];
    this.dragState = null;

    this._bindDrag();
  }

  buildModel(files) {
    const nodes = [
      {
        id: 'once-bus',
        title: 'ONCE 4.0 Superkernel Bus',
        sub: 'P2P Reactive Event Core',
        kind: 'kernel',
        file: null,
        color: '#14b8a6',
      },
    ];
    const edges = [];

    const filenames = Object.keys(files || {});
    for (const file of filenames) {
      if (file.endsWith('.ucp.json')) {
        let meta = {};
        try { meta = JSON.parse(files[file]); } catch { meta = {}; }
        nodes.push({
          id: file,
          title: meta.title || file.replace('.ucp.json', ''),
          sub: meta.type || 'UCPObject',
          kind: 'ucp',
          file,
          meta,
          color: meta.properties?.accentColor || '#0ea5e9',
        });
        edges.push({ from: file, to: 'once-bus', label: (meta.emits || meta.listens || ['bus'])[0] || 'sync' });
        if (Array.isArray(meta.binds)) {
          for (const target of meta.binds) {
            if (files[target]) edges.push({ from: file, to: target, label: 'binds' });
          }
        }
      } else if (file.endsWith('.html')) {
        nodes.push({ id: file, title: file, sub: 'Web4 UI Surface', kind: 'html', file, color: '#fb923c' });
        edges.push({ from: 'once-bus', to: file, label: 'mounts' });
      } else if (file.endsWith('.css')) {
        nodes.push({ id: file, title: file, sub: 'Design Tokens & CSS', kind: 'css', file, color: '#38bdf8' });
        if (files['index.html']) edges.push({ from: file, to: 'index.html', label: 'styles' });
      } else if (file.endsWith('.js')) {
        nodes.push({ id: file, title: file, sub: 'Executable Module', kind: 'js', file, color: '#f59e0b' });
        edges.push({ from: file, to: 'once-bus', label: 'runtime' });
      }
    }

    this.nodes = nodes;
    this.edges = edges;
    this._layoutNodes();
    this.render(files);
  }

  _layoutNodes() {
    const w = 640;
    const h = 420;
    const cx = w * 0.5;
    const cy = h * 0.5;

    this.nodes.forEach((n, idx) => {
      if (this.positions.has(n.id)) return;
      if (n.id === 'once-bus') {
        this.positions.set(n.id, { x: cx - 97, y: cy - 28 });
      } else {
        const angle = ((idx - 1) / Math.max(1, this.nodes.length - 1)) * Math.PI * 2 - Math.PI / 2;
        const rx = 205;
        const ry = 148;
        this.positions.set(n.id, {
          x: Math.max(18, Math.min(w - 196, cx + Math.cos(angle) * rx - 88)),
          y: Math.max(18, Math.min(h - 74, cy + Math.sin(angle) * ry - 28)),
        });
      }
    });
  }

  render(files) {
    this.files = files;
    this.svg.setAttribute('viewBox', '0 0 640 420');
    this.svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    this.svg.innerHTML = '';

    // Defs for arrowheads
    const defs = document.createElementNS(SVG_NS, 'defs');
    const marker = document.createElementNS(SVG_NS, 'marker');
    marker.setAttribute('id', 'once-arrow');
    marker.setAttribute('viewBox', '0 0 10 10');
    marker.setAttribute('refX', '9');
    marker.setAttribute('refY', '5');
    marker.setAttribute('markerWidth', '6');
    marker.setAttribute('markerHeight', '6');
    marker.setAttribute('orient', 'auto-start-reverse');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', 'M 0 1.5 L 9 5 L 0 8.5 z');
    path.setAttribute('fill', '#64748b');
    marker.appendChild(path);
    defs.appendChild(marker);
    this.svg.appendChild(defs);

    const edgeLayer = document.createElementNS(SVG_NS, 'g');
    const pulseLayer = document.createElementNS(SVG_NS, 'g');
    const nodeLayer = document.createElementNS(SVG_NS, 'g');
    this.pulseLayer = pulseLayer;

    // Draw edges
    this.edges.forEach((edge, i) => {
      const p1 = this.positions.get(edge.from);
      const p2 = this.positions.get(edge.to);
      if (!p1 || !p2) return;
      const x1 = p1.x + 88;
      const y1 = p1.y + 28;
      const x2 = p2.x + 88;
      const y2 = p2.y + 28;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 - 18;

      const curve = document.createElementNS(SVG_NS, 'path');
      curve.setAttribute('d', `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`);
      curve.setAttribute('class', 'graph-edge');
      curve.setAttribute('id', `once-edge-${i}`);
      curve.setAttribute('marker-end', 'url(#once-arrow)');
      edgeLayer.appendChild(curve);
    });

    // Draw nodes
    this.nodes.forEach((node) => {
      const pos = this.positions.get(node.id) || { x: 40, y: 40 };
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', `graph-node${this.selectedId === node.id ? ' selected' : ''}`);
      g.setAttribute('transform', `translate(${pos.x}, ${pos.y})`);
      g.dataset.nodeId = node.id;

      const box = document.createElementNS(SVG_NS, 'rect');
      box.setAttribute('width', node.id === 'once-bus' ? '194' : '176');
      box.setAttribute('height', '56');
      g.appendChild(box);

      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('cx', '16');
      dot.setAttribute('cy', '28');
      dot.setAttribute('r', '5');
      dot.setAttribute('fill', node.color);
      g.appendChild(dot);

      const title = document.createElementNS(SVG_NS, 'text');
      title.setAttribute('x', '29');
      title.setAttribute('y', '24');
      title.setAttribute('class', 'graph-node-title');
      title.textContent = node.title.length > 20 ? node.title.slice(0, 19) + '…' : node.title;
      g.appendChild(title);

      const sub = document.createElementNS(SVG_NS, 'text');
      sub.setAttribute('x', '29');
      sub.setAttribute('y', '41');
      sub.setAttribute('class', 'graph-node-sub');
      sub.textContent = node.sub;
      g.appendChild(sub);

      nodeLayer.appendChild(g);
    });

    this.svg.appendChild(edgeLayer);
    this.svg.appendChild(pulseLayer);
    this.svg.appendChild(nodeLayer);

    if (this.stats) {
      this.stats.textContent = `${this.nodes.length} nodes • ${this.edges.length} links`;
    }
    this._renderInspector();
  }

  selectNode(id) {
    this.selectedId = id;
    this.render(this.files);
    const node = this.nodes.find((n) => n.id === id);
    if (node?.file && this.cb?.onSelectFile) {
      this.cb.onSelectFile(node.file);
    }
  }

  emitVisualPulse() {
    if (!this.pulseLayer) return;
    this.edges.forEach((_edge, idx) => {
      const pathEl = this.svg.querySelector(`#once-edge-${idx}`);
      if (!pathEl) return;
      const total = pathEl.getTotalLength();
      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('r', '4');
      dot.setAttribute('fill', idx % 2 === 0 ? '#38bdf8' : '#2dd4bf');
      this.pulseLayer.appendChild(dot);

      const start = performance.now();
      const dur = 680 + (idx % 3) * 140;
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const pt = pathEl.getPointAtLength(t * total);
        dot.setAttribute('cx', pt.x);
        dot.setAttribute('cy', pt.y);
        dot.setAttribute('opacity', String(1 - t * 0.35));
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          dot.remove();
        }
      };
      requestAnimationFrame(step);
    });
  }

  _renderInspector() {
    const node = this.nodes.find((n) => n.id === this.selectedId);
    if (!node) {
      this.inspector.classList.add('hidden');
      return;
    }

    this.inspector.classList.remove('hidden');
    const props = node.meta?.properties || {};
    const propFields = Object.entries(props).map(([k, v]) => `
      <div class="field" style="margin-bottom:8px;">
        <label>${k}</label>
        <input data-prop-key="${k}" type="${String(v).startsWith('#') ? 'color' : 'text'}" value="${String(v).replace(/"/g, '&quot;')}" />
      </div>
    `).join('');

    this.inspector.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="font-size:12.5px;">${node.title}</strong>
        <button id="insp-close" class="icon-btn" type="button" aria-label="Close inspector">✕</button>
      </div>
      <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);margin-bottom:10px;">${node.sub}</div>
      ${propFields || '<div style="font-size:11.5px;color:var(--text-muted);margin-bottom:10px;">Select a .ucp.json object to live-edit its Thinglish properties.</div>'}
      ${node.file ? `<button id="insp-open-code" class="btn btn-primary" style="width:100%;margin-top:4px;" type="button">Edit ${node.file}</button>` : ''}
    `;

    this.inspector.querySelector('#insp-close')?.addEventListener('click', () => {
      this.selectedId = null;
      this.inspector.classList.add('hidden');
      this.render(this.files);
    });

    this.inspector.querySelector('#insp-open-code')?.addEventListener('click', () => {
      if (this.cb?.onOpenInEditor && node.file) this.cb.onOpenInEditor(node.file);
    });

    this.inspector.querySelectorAll('input[data-prop-key]').forEach((inp) => {
      inp.addEventListener('input', () => {
        if (!node.file || !node.meta) return;
        const key = inp.dataset.propKey;
        const val = /^\d+$/.test(inp.value) ? Number(inp.value) : inp.value;
        node.meta.properties[key] = val;
        if (this.cb?.onUpdateUcpProperty) {
          this.cb.onUpdateUcpProperty(node.file, JSON.stringify(node.meta, null, 2), key, val);
        }
      });
    });
  }

  _bindDrag() {
    this.svg.addEventListener('pointerdown', (e) => {
      const g = e.target.closest('.graph-node');
      if (!g) return;
      const id = g.dataset.nodeId;
      const pos = this.positions.get(id);
      if (!pos) return;
      const rect = this.svg.getBoundingClientRect();
      const scaleX = 640 / Math.max(1, rect.width);
      const scaleY = 420 / Math.max(1, rect.height);
      this.dragState = { id, startX: e.clientX, startY: e.clientY, origX: pos.x, origY: pos.y, scaleX, scaleY, moved: false };
      this.svg.setPointerCapture(e.pointerId);
    });

    this.svg.addEventListener('pointermove', (e) => {
      if (!this.dragState) return;
      const { id, startX, startY, origX, origY, scaleX, scaleY } = this.dragState;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 5) {
        this.dragState.moved = true;
        this.positions.set(id, {
          x: Math.max(10, Math.min(450, origX + dx * scaleX)),
          y: Math.max(10, Math.min(355, origY + dy * scaleY)),
        });
        this.render(this.files);
      }
    });

    this.svg.addEventListener('pointerup', (e) => {
      if (!this.dragState) return;
      const { id, moved } = this.dragState;
      this.dragState = null;
      if (!moved) {
        this.selectNode(id);
      }
    });
  }
}
