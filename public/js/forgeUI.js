/**
 * ONCE Forge 4.0 — Interactive IDE UI Controller
 * Renders Changes & Unified LCS Diff, Cryptographic SHA-256 DAG, Web4 Change Requests
 * with Zero-Wait 4-Agent CI Gate, 1-Click Semantic Merge, and P2P Sovereign Repo Sync.
 */

import { OnceForgeEngine, diffTrees } from './onceForge.js';
import { escapeHtml } from './highlight.js';

export class ForgeUIController {
  constructor(callbacks) {
    this.cb = callbacks;
    this.forge = null;
    this.activeTab = 'changes';
    this.bound = false;
  }

  async init(workspaceId, files) {
    this.forge = new OnceForgeEngine(workspaceId, files, {
      onPeerEvent: (msg) => {
        this.cb.onLog?.('once', `[forge:p2p] ${msg}`);
        this.cb.onToast?.(msg);
        this.refresh();
      },
    });
    await this.forge.ready;
    if (!this.bound) {
      this._bindStaticControls();
      this.bound = true;
    }
    this.refresh();
  }

  async switchWorkspace(workspaceId, files) {
    if (!this.forge) return this.init(workspaceId, files);
    await this.forge.loadOrInit(workspaceId, files);
    this.refresh();
  }

  _bindStaticControls() {
    const $ = (id) => document.getElementById(id);

    document.querySelectorAll('.forge-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        this.activeTab = tab.dataset.ftab;
        document.querySelectorAll('.forge-tab').forEach((t) => t.classList.toggle('active', t === tab));
        this.renderMainPane();
      });
    });

    $('btn-open-forge-full')?.addEventListener('click', () => this.cb.onOpenForgeMode?.());

    $('forge-branch-select')?.addEventListener('change', (e) => {
      const target = e.target.value;
      if (!target || target === this.forge.repo.currentBranch) return;
      try {
        const branchFiles = this.forge.checkoutBranch(target);
        this.cb.onReplaceFiles(branchFiles, `Switched branch to ${target}`);
        this.refresh();
      } catch (err) {
        this.cb.onToast?.(err.message);
      }
    });

    $('btn-forge-new-branch')?.addEventListener('click', () => {
      const suggested = `feat/web4-${Object.keys(this.forge.repo.branches).length + 1}`;
      const name = window.prompt('New ONCE Forge branch name:', suggested);
      if (!name) return;
      try {
        const created = this.forge.createBranch(name);
        this.cb.onLog?.('once', `[forge:branch] Created and switched to "${created}"`);
        this.cb.onToast?.(`Created branch "${created}"`);
        this.refresh();
      } catch (err) {
        this.cb.onToast?.(err.message);
      }
    });

    $('btn-forge-sync')?.addEventListener('click', () => {
      this.forge.broadcastSync();
      this.cb.onLog?.('once', `[forge:p2p] Broadcast SHA-256 DAG (${this.forge.repo.commitOrder.length} commits) to ONCE P2P mesh.`);
      this.cb.onToast?.('P2P mesh sync broadcast sent');
      this.refresh();
    });

    $('btn-forge-export')?.addEventListener('click', () => this.exportBundle());
  }

  exportBundle() {
    const json = this.forge.exportRepoBundle();
    const blob = new Blob([json], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${this.forge.workspaceId}.once-repo.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    this.cb.onToast?.(`Exported ${this.forge.workspaceId}.once-repo.json`);
  }

  refresh() {
    if (!this.forge?.repo) return;
    const $ = (id) => document.getElementById(id);
    const currentFiles = this.cb.getFiles();
    const diff = this.forge.getWorkingDiff(currentFiles);
    const openCRs = this.forge.repo.changeRequests.filter((c) => c.status === 'open').length;

    // Update rail & tab badges
    const badge = $('forge-badge');
    if (badge) {
      badge.textContent = String(diff.changes.length);
      badge.classList.toggle('hidden', diff.changes.length === 0);
    }
    const dirtyCount = $('forge-dirty-count');
    if (dirtyCount) dirtyCount.textContent = String(diff.changes.length);
    const crCount = $('forge-cr-count');
    if (crCount) crCount.textContent = String(openCRs);

    // Update branch select & HEAD pill
    const sel = $('forge-branch-select');
    if (sel) {
      sel.innerHTML = Object.keys(this.forge.repo.branches)
        .map((b) => `<option value="${escapeHtml(b)}" ${b === this.forge.repo.currentBranch ? 'selected' : ''}>⎇ ${escapeHtml(b)}</option>`)
        .join('');
    }
    const headPill = $('forge-head-pill');
    if (headPill) {
      const h = this.forge.getHeadHash() || '—';
      headPill.textContent = `SHA-256 • ${h}`;
    }

    this.renderSidebar(diff, openCRs);
    this.renderMainPane(diff);
  }

  renderSidebar(diff, openCRs) {
    const el = document.getElementById('forge-sidebar-body');
    if (!el) return;
    const branch = this.forge.repo.currentBranch;
    const head = this.forge.getHeadHash();
    const commits = this.forge.repo.commitOrder.length;

    el.innerHTML = `
      <div class="mini-card">
        <div class="mini-card-head">
          <span class="mini-card-title">⎇ ${escapeHtml(branch)}</span>
          <span class="tag-pill">${head}</span>
        </div>
        <div class="mini-card-meta">${commits} SHA-256 commits • ${openCRs} open CR</div>
      </div>

      <form id="forge-side-commit-form" class="forge-side-form">
        <input id="forge-side-msg" type="text" placeholder="Commit message…" autocomplete="off" />
        <button class="btn btn-primary" style="width:100%;" type="submit" ${diff.changes.length ? '' : 'disabled'}>
          Commit ${diff.changes.length ? `(${diff.changes.length})` : '(Clean)'}
        </button>
      </form>

      <div style="margin-top:10px;">
        <div class="sidebar-title" style="padding:4px 2px 6px;">Modified Files (${diff.changes.length})</div>
        ${diff.changes.length
          ? diff.changes.map((c) => `
              <div class="file-item" data-forge-open-file="${escapeHtml(c.path)}">
                <div class="file-item-left">
                  <span class="forge-stat-badge st-${c.status}">${c.status[0].toUpperCase()}</span>
                  <span class="file-name">${escapeHtml(c.path)}</span>
                </div>
                <span class="forge-delta">+${c.additions} -${c.deletions}</span>
              </div>`).join('')
          : '<div class="mini-card"><div class="mini-card-meta">Working tree matches HEAD. Edit any file or ask Omni-Mind to create changes.</div></div>'
        }
      </div>
    `;

    el.querySelector('#forge-side-commit-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = el.querySelector('#forge-side-msg').value;
      try {
        const c = await this.forge.commit(this.cb.getFiles(), msg);
        this.cb.onLog?.('once', `[forge:commit] ${c.hash} (${c.branch}): ${c.message}`);
        this.cb.onToast?.(`Committed ${c.hash} on ${c.branch}`);
        this.refresh();
      } catch (err) {
        this.cb.onToast?.(err.message);
      }
    });

    el.querySelectorAll('[data-forge-open-file]').forEach((row) => {
      row.addEventListener('click', () => this.cb.onOpenFile?.(row.dataset.forgeOpenFile));
    });
  }

  renderMainPane(precomputedDiff) {
    const container = document.getElementById('forge-content');
    if (!container || !this.forge?.repo) return;
    const diff = precomputedDiff || this.forge.getWorkingDiff(this.cb.getFiles());

    if (this.activeTab === 'changes') {
      this._renderChangesTab(container, diff);
    } else if (this.activeTab === 'dag') {
      this._renderDagTab(container);
    } else if (this.activeTab === 'crs') {
      this._renderChangeRequestsTab(container);
    } else {
      this._renderP2PTab(container);
    }
  }

  _renderChangesTab(container, diff) {
    const branch = this.forge.repo.currentBranch;
    const semanticHtml = diff.semanticNotes.length
      ? `<div class="forge-semantic-bar">
          <strong>ONCE Semantic Summary:</strong> ${diff.semanticNotes.map((n) => `<span class="tag-pill">${escapeHtml(n)}</span>`).join(' ')}
        </div>`
      : '';

    const diffBlocks = diff.changes.length
      ? diff.changes.map((ch) => `
          <article class="diff-file-card">
            <div class="diff-file-head">
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="forge-stat-badge st-${ch.status}">${ch.status.toUpperCase()}</span>
                <strong>${escapeHtml(ch.path)}</strong>
              </div>
              <span class="forge-delta"><b class="d-add">+${ch.additions}</b> <b class="d-del">-${ch.deletions}</b></span>
            </div>
            <div class="diff-lines">
              ${ch.lines.slice(0, 120).map((r) => `
                <div class="diff-line diff-${r.type}">
                  <span class="diff-ln">${r.lineA ?? ''}</span>
                  <span class="diff-ln">${r.lineB ?? ''}</span>
                  <span class="diff-sign">${r.type === 'add' ? '+' : r.type === 'del' ? '-' : ' '}</span>
                  <span class="diff-code">${escapeHtml(r.text)}</span>
                </div>`).join('')}
            </div>
          </article>`).join('')
      : `<div class="forge-empty">
          <h3>Working tree on <code>${escapeHtml(branch)}</code> is clean</h3>
          <p>Every file matches SHA-256 commit <code>${this.forge.getHeadHash()}</code>. Edit files in Split mode, install a UCP component, or ask Omni-Mind to synthesize a feature — then commit or open a Web4 Change Request here.</p>
          <div style="display:flex;gap:8px;justify-content:center;margin-top:12px;">
            <button id="forge-quick-branch" class="btn btn-primary" type="button">+ Create Feature Branch</button>
            <button id="forge-go-split" class="btn btn-ghost" type="button">Back to Code Editor</button>
          </div>
        </div>`;

    container.innerHTML = `
      <div class="forge-commit-bar">
        <form id="forge-main-commit-form" class="forge-commit-form">
          <input id="forge-commit-msg" type="text" placeholder="Describe your semantic Web4 commit on ${escapeHtml(branch)}…" autocomplete="off" />
          <button class="btn btn-primary" type="submit" ${diff.changes.length ? '' : 'disabled'}>
            Sign &amp; Commit SHA-256 (${diff.changes.length})
          </button>
        </form>
      </div>
      ${semanticHtml}
      <div class="forge-scroll">${diffBlocks}</div>
    `;

    container.querySelector('#forge-main-commit-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msg = container.querySelector('#forge-commit-msg').value;
      try {
        const c = await this.forge.commit(this.cb.getFiles(), msg);
        this.cb.onLog?.('once', `[forge:commit] SHA-256 ${c.hash} on ${c.branch}: ${c.message}`);
        this.cb.onToast?.(`Signed commit ${c.hash} on ${c.branch}`);
        this.refresh();
      } catch (err) {
        this.cb.onToast?.(err.message);
      }
    });

    container.querySelector('#forge-quick-branch')?.addEventListener('click', () => {
      document.getElementById('btn-forge-new-branch')?.click();
    });
    container.querySelector('#forge-go-split')?.addEventListener('click', () => {
      this.cb.onSwitchLayout?.('split');
    });
  }

  _renderDagTab(container) {
    const selected = this.forge.repo.commits[this.forge.selectedCommitHash] || this.forge.getHeadCommit();
    const parentCommit = selected?.parents?.[0] ? this.forge.repo.commits[selected.parents[0]] : null;
    const commitDiff = selected ? diffTrees(parentCommit?.files || {}, selected.files) : { changes: [] };

    container.innerHTML = `
      <div class="forge-dag-grid">
        <div class="forge-dag-canvas">
          <div class="forge-section-label">Content-Addressed SHA-256 Commit DAG (${this.forge.repo.commitOrder.length} commits)</div>
          ${this.forge.renderDagSvg()}
        </div>
        <aside class="forge-commit-detail">
          ${selected ? `
            <div class="forge-section-label">Selected Commit</div>
            <h3 style="margin:0 0 6px;font-size:14px;">${escapeHtml(selected.message)}</h3>
            <div class="mini-card-meta" style="font-family:var(--font-mono);margin-bottom:10px;">
              Hash: ${selected.hash}<br/>
              Tree: ${selected.treeHash}<br/>
              Branch: ${escapeHtml(selected.branch)}<br/>
              Parents: ${(selected.parents || []).join(', ') || 'genesis'}
            </div>
            <button id="btn-checkout-commit" class="btn btn-primary" style="width:100%;margin-bottom:12px;" type="button">Time-Travel Checkout ${selected.hash}</button>
            <div class="forge-section-label">Changed Files (${commitDiff.changes.length})</div>
            ${commitDiff.changes.map((c) => `
              <div class="op-row" style="padding:4px 0;border-bottom:1px solid var(--border);">
                <span>${escapeHtml(c.path)}</span>
                <span class="forge-delta">+${c.additions} -${c.deletions}</span>
              </div>`).join('') || '<div class="mini-card-meta">Genesis snapshot</div>'}
          ` : ''}
        </aside>
      </div>
    `;

    container.querySelectorAll('.dag-row').forEach((row) => {
      row.addEventListener('click', () => {
        this.forge.selectedCommitHash = row.dataset.commit;
        this._renderDagTab(container);
      });
    });

    container.querySelector('#btn-checkout-commit')?.addEventListener('click', () => {
      if (!selected) return;
      const files = this.forge.checkoutCommit(selected.hash);
      this.cb.onReplaceFiles(files, `Checked out SHA-256 commit ${selected.hash}`);
      this.refresh();
    });
  }

  _renderChangeRequestsTab(container) {
    const branches = Object.keys(this.forge.repo.branches);
    const otherBranches = branches.filter((b) => b !== 'main');
    const crs = this.forge.repo.changeRequests;

    container.innerHTML = `
      <div class="forge-scroll" style="padding:14px;">
        <div class="forge-cr-composer">
          <div class="forge-section-label">Open Web4 Change Request (Replaces GitHub PR / GitLab MR)</div>
          <form id="forge-cr-form" class="forge-cr-form">
            <input id="cr-title" type="text" placeholder="Change Request title (e.g. Add C2 Telemetry Bus)" required />
            <div class="forge-cr-row">
              <select id="cr-source">
                ${(otherBranches.length ? otherBranches : branches).map((b) => `<option value="${escapeHtml(b)}" ${b === this.forge.repo.currentBranch ? 'selected' : ''}>from: ${escapeHtml(b)}</option>`).join('')}
              </select>
              <span>→</span>
              <select id="cr-target">
                ${branches.map((b) => `<option value="${escapeHtml(b)}" ${b === 'main' ? 'selected' : ''}>into: ${escapeHtml(b)}</option>`).join('')}
              </select>
              <button class="btn btn-primary" type="submit">Run Omni-Mind Gate &amp; Open CR</button>
            </div>
          </form>
        </div>

        <div class="forge-section-label" style="margin-top:16px;">Change Requests (${crs.length})</div>
        ${crs.length
          ? crs.map((cr) => `
              <article class="forge-cr-card ${cr.status === 'merged' ? 'is-merged' : ''}">
                <div class="forge-cr-head">
                  <div>
                    <span class="tag-pill">${escapeHtml(cr.id)}</span>
                    <strong style="margin-left:6px;font-size:13.5px;">${escapeHtml(cr.title)}</strong>
                    <div class="mini-card-meta" style="margin-top:3px;font-family:var(--font-mono);">
                      ${escapeHtml(cr.sourceBranch)} (${cr.sourceHash}) → ${escapeHtml(cr.targetBranch)} • ${cr.diffSummary.files} file(s) (+${cr.diffSummary.additions} -${cr.diffSummary.deletions})
                    </div>
                  </div>
                  <span class="cr-status st-${cr.status}">${cr.status.toUpperCase()}</span>
                </div>

                <div class="cr-checks">
                  ${(cr.gate?.checks || []).map((ck) => `
                    <div class="cr-check-row">
                      <span class="${ck.passed ? 'status-ok' : 'status-err'}">${ck.passed ? '✓' : '✕'} ${escapeHtml(ck.name)}</span>
                      <span class="mini-card-meta">${escapeHtml(ck.detail)}</span>
                    </div>`).join('')}
                </div>

                <div class="council-trace" style="margin-top:8px;">
                  ${Object.entries(cr.gate?.councilReview || {}).map(([role, text]) => `
                    <div class="trace-row">
                      <span class="trace-role">${escapeHtml(role)}</span>
                      <span>${escapeHtml(text)}</span>
                    </div>`).join('')}
                </div>

                <div class="forge-cr-actions">
                  <span class="mini-card-meta">Omni-Mind Readiness: <strong>${cr.gate?.score ?? 100}/100</strong></span>
                  ${cr.status === 'open'
                    ? `<button class="btn btn-primary" data-merge-cr="${escapeHtml(cr.id)}" type="button">1-Click Semantic Merge into ${escapeHtml(cr.targetBranch)}</button>`
                    : `<span class="status-ok" style="font-family:var(--font-mono);font-size:11.5px;">Merged commit ${cr.mergeHash} ✓</span>`
                  }
                </div>
              </article>`).join('')
          : '<div class="mini-card"><div class="mini-card-meta">No Change Requests yet. Create a branch (+ Branch), commit a change, and open a CR to run the zero-wait 4-agent Omni-Mind CI &amp; Merge Gate.</div></div>'
        }
      </div>
    `;

    container.querySelector('#forge-cr-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const cr = this.forge.createChangeRequest({
          title: container.querySelector('#cr-title').value,
          sourceBranch: container.querySelector('#cr-source').value,
          targetBranch: container.querySelector('#cr-target').value,
        });
        this.cb.onLog?.('once', `[forge:cr] Opened ${cr.id} (${cr.sourceBranch} → ${cr.targetBranch}) — Integrity ${cr.gate.score}/100`);
        this.cb.onToast?.(`Opened ${cr.id} with Omni-Mind Review`);
        this.refresh();
      } catch (err) {
        this.cb.onToast?.(err.message);
      }
    });

    container.querySelectorAll('[data-merge-cr]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          const { cr, mergeCommit, files } = await this.forge.mergeChangeRequest(btn.dataset.mergeCr);
          this.cb.onReplaceFiles(files, `Merged ${cr.id} into ${cr.targetBranch} (${mergeCommit.hash})`);
          this.cb.onLog?.('once', `[forge:merge] Created 2-parent merge commit ${mergeCommit.hash} on ${cr.targetBranch}.`);
          this.refresh();
        } catch (err) {
          this.cb.onToast?.(err.message);
        }
      });
    });
  }

  _renderP2PTab(container) {
    const repo = this.forge.repo;
    container.innerHTML = `
      <div class="forge-scroll" style="padding:14px;display:grid;gap:12px;">
        <div class="mini-card" style="padding:14px;">
          <div class="mini-card-head">
            <span class="mini-card-title">ONCE P2P Mesh Sync (Zero Central Git Server)</span>
            <span class="tag-pill">${this.forge.peerCount} active peer(s)</span>
          </div>
          <p class="mini-card-meta" style="margin:6px 0 12px;">
            Open WODA 4.0 in a second browser tab or share a signed <code>.once-repo.json</code> bundle. Commits, branches, and Change Requests replicate peer-to-peer with SHA-256 integrity — zero GitHub or GitLab lock-in.
          </p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="p2p-broadcast-btn" class="btn btn-primary" type="button">Broadcast DAG to Mesh Peers</button>
            <button id="p2p-export-btn" class="btn btn-ghost" type="button">Export .once-repo.json</button>
            <label class="btn btn-ghost" style="cursor:pointer;">
              Import .once-repo.json
              <input id="p2p-import-input" type="file" accept=".json" style="display:none;" />
            </label>
          </div>
        </div>

        <div class="mini-card" style="padding:14px;">
          <div class="mini-card-head">
            <span class="mini-card-title">Sovereign Repository Metadata</span>
            <span class="tag-pill">${escapeHtml(repo.protocol)}</span>
          </div>
          <div class="mini-card-meta" style="font-family:var(--font-mono);line-height:1.7;margin-top:6px;">
            Workspace ID: ${escapeHtml(repo.id)}<br/>
            Current Branch: ${escapeHtml(repo.currentBranch)}<br/>
            HEAD SHA-256: ${this.forge.getHeadCommit()?.fullHash || '—'}<br/>
            Total Commits: ${repo.commitOrder.length} • Branches: ${Object.keys(repo.branches).length} • CRs: ${repo.changeRequests.length}
          </div>
        </div>
      </div>
    `;

    container.querySelector('#p2p-broadcast-btn')?.addEventListener('click', () => {
      this.forge.broadcastSync();
      this.cb.onToast?.('Broadcasted SHA-256 DAG to P2P peers');
    });
    container.querySelector('#p2p-export-btn')?.addEventListener('click', () => this.exportBundle());
    container.querySelector('#p2p-import-input')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const importedFiles = this.forge.importRepoBundle(text);
        this.cb.onReplaceFiles(importedFiles, `Imported sovereign repo ${file.name}`);
        this.refresh();
      } catch (err) {
        this.cb.onToast?.(err.message);
      }
    });
  }
}
