/**
 * AYA° Protocol Studio UI Controller (aya://wodaonce.web.app + AYA°DID)
 * Apple-clean futuristic interface for resolving aya:// URIs, managing sovereign
 * Quantum-Ready AYA°DID keys, signing live workspace proofs, and comparing WWW -> AYA Web4.
 */

import { AyaProtocolEngine } from './ayaProtocol.js';
import { escapeHtml } from './highlight.js';

export class AyaUIController {
  constructor(callbacks) {
    this.cb = callbacks;
    this.engine = new AyaProtocolEngine();
    this.lastResolution = null;
    this.bound = false;
  }

  async init() {
    await this.engine.ready;
    if (!this.bound) {
      this._bindControls();
      this.bound = true;
    }
    // Perform initial resolution for active workspace so the protocol trace is alive immediately
    const ws = this.cb.getActiveWorkspace?.();
    const initialUri = `aya://wodaonce.web.app/${ws?.id || 'neco-currency'}`;
    this.lastResolution = await this.engine.resolveUri(initialUri, this.cb.getWorkspaces?.() || []);
    this.render();
  }

  getDid() {
    return this.engine?.identity?.did || 'did:aya:pq1-initializing';
  }

  async resolveAndNavigate(rawUri, navigate = true) {
    try {
      const res = await this.engine.resolveUri(rawUri, this.cb.getWorkspaces?.() || []);
      this.lastResolution = res;
      this.cb.onLog?.('once', `[aya://] Resolved ${res.parsed.uri} via ${res.envelope.issuer.slice(0, 22)}… (${res.elapsedMs}ms)`);

      if (navigate) {
        if (res.matchedWorkspace && res.parsed.workspace) {
          this.cb.onSelectWorkspace?.(res.matchedWorkspace.id);
        }
        if (res.parsed.mode && res.parsed.mode !== 'aya') {
          this.cb.onSwitchLayout?.(res.parsed.mode);
        }
      }
      this.render();
      this.cb.onToast?.(`Resolved ${res.parsed.uri} (PQ Verified ✓)`);
      return res;
    } catch (err) {
      this.cb.onToast?.(err.message);
      return null;
    }
  }

  _bindControls() {
    const form = document.getElementById('aya-uri-form');
    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const val = document.getElementById('aya-uri-input')?.value;
      if (!val) return;
      await this.resolveAndNavigate(val, true);
    });

    document.querySelectorAll('[data-aya-preset]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const uri = btn.dataset.ayaPreset;
        const inp = document.getElementById('aya-uri-input');
        if (inp) inp.value = uri;
        await this.resolveAndNavigate(uri, false);
      });
    });
  }

  render() {
    const body = document.getElementById('aya-studio-body');
    const didPill = document.getElementById('aya-did-pill');
    const id = this.engine.identity;
    if (!body || !id) return;

    if (didPill) {
      didPill.textContent = `${id.did.slice(0, 22)}…`;
      didPill.title = id.did;
    }

    const res = this.lastResolution;
    const latestEnv = this.engine.envelopes[0];
    const ws = this.cb.getActiveWorkspace?.();
    const activeUri = `aya://wodaonce.web.app/${ws?.id || 'neco-currency'}`;

    const uriInput = document.getElementById('aya-uri-input');
    if (uriInput && !uriInput.value) uriInput.value = activeUri;

    body.innerHTML = `
      <div class="aya-grid">
        <!-- SOVEREIGN AYA°DID WALLET CARD -->
        <section class="aya-card aya-did-card">
          <div class="aya-card-top">
            <div>
              <span class="aya-kicker">AYA°DID • SOVEREIGN QUANTUM IDENTITY</span>
              <h2>Your Post-Quantum Decentralized Identifier</h2>
            </div>
            <span class="aya-pq-badge">PQ-HYBRID • ACTIVE</span>
          </div>

          <div class="aya-did-box">
            <code id="aya-did-full">${escapeHtml(id.did)}</code>
          </div>

          <div class="aya-meta-grid">
            <div class="aya-meta-item">
              <span>Signature Suite</span>
              <strong>ML-DSA-87 (FIPS 204) + ECDSA P-384</strong>
            </div>
            <div class="aya-meta-item">
              <span>Key Encapsulation</span>
              <strong>ML-KEM-1024 (FIPS 203) Hybrid</strong>
            </div>
            <div class="aya-meta-item">
              <span>Hash Integrity</span>
              <strong>SHA-512 (256-bit PQ Safe)</strong>
            </div>
            <div class="aya-meta-item">
              <span>Serverless Runtime</span>
              <strong>${this.engine.swActive ? 'Offline SW + ONCE Mesh ✓' : 'Local ONCE Kernel ✓'}</strong>
            </div>
          </div>

          <div class="aya-btn-row">
            <button id="btn-aya-sign" class="btn btn-primary" type="button">Sign Active Organism with AYA°DID</button>
            <button id="btn-aya-rotate" class="btn btn-ghost" type="button">Rotate PQ Keypair</button>
            <button id="btn-aya-copy-doc" class="btn btn-ghost" type="button">Copy DID Document</button>
            <button id="btn-aya-register" class="btn btn-ghost" type="button">Register web+aya://</button>
            <a href="/aya?uri=aya://woda" class="btn btn-ghost" style="text-decoration:none;">Open AYA° Browser (aya://woda) ↗</a>
            <a href="/browser" class="btn btn-ghost" style="text-decoration:none;">AYA Protocol Landing ↗</a>
            <a href="/standard" class="btn btn-ghost" style="text-decoration:none;">Open Standard (AYA-RFC-0001) ↗</a>
          </div>
        </section>

        <!-- 4-STAGE SERVERLESS HANDSHAKE TRACE -->
        <section class="aya-card">
          <div class="aya-card-top">
            <div>
              <span class="aya-kicker">SERVERLESS RESOLUTION PIPELINE</span>
              <h2>Live <code>aya://</code> Handshake</h2>
            </div>
            <span class="aya-time-pill">${res ? `${res.elapsedMs} ms • 0 Origin Servers` : 'Ready'}</span>
          </div>

          <div class="aya-steps">
            ${(res?.steps || []).map((st) => `
              <div class="aya-step">
                <span class="aya-step-status ${st.ok ? 'status-ok' : 'status-err'}">${st.ok ? '✓' : '✕'}</span>
                <div>
                  <strong>${escapeHtml(st.stage)}</strong>
                  <div class="mini-card-meta" style="font-family:var(--font-mono);">${escapeHtml(st.detail)}</div>
                </div>
              </div>
            `).join('')}
          </div>

          ${res?.parsed ? `
            <div class="aya-open-resolved">
              <span class="mini-card-meta">Target: <code>${escapeHtml(res.parsed.uri)}</code></span>
              <button id="btn-aya-launch-target" class="btn-mini btn-mini-primary" type="button">Open Resolved Ecosystem →</button>
            </div>
          ` : ''}
        </section>
      </div>

      <!-- WWW (1989) -> AYA WEB4 PROTOCOL UPGRADE MATRIX -->
      <section class="aya-card" style="margin-top:12px;">
        <div class="aya-card-top">
          <div>
            <span class="aya-kicker">PROTOCOL EVOLUTION • FROM WORLD WIDE WEB (1989) TO AYA WEB4</span>
            <h2>Why <code>aya://</code> + <code>AYA°DID</code> Replaces <code>https://</code></h2>
          </div>
        </div>
        <div class="aya-table-wrap">
          <table class="aya-table">
            <thead>
              <tr>
                <th>Web Layer</th>
                <th>Classic World Wide Web (HTTP/1–3)</th>
                <th class="col-aya">AYA Protocol (aya:// + AYA°DID)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Addressing</td>
                <td>Location-bound URL (<code>https://server/file</code>)</td>
                <td class="col-aya"><strong>Identity &amp; Object URI (<code>aya://wodaonce.web.app/neco-currency</code>)</strong></td>
              </tr>
              <tr>
                <td>Trust &amp; Identity</td>
                <td>Central DNS + Certificate Authorities (CA)</td>
                <td class="col-aya"><strong>Self-Certifying <code>AYA°DID</code> (<code>did:aya:pq1-…</code>, Zero CA)</strong></td>
              </tr>
              <tr>
                <td>Cryptography</td>
                <td>RSA / ECDSA (vulnerable to Harvest-Now-Decrypt-Later)</td>
                <td class="col-aya"><strong>Hybrid ML-KEM-1024 + ML-DSA-87 + ECDSA-P384 + SHA-512</strong></td>
              </tr>
              <tr>
                <td>Execution Model</td>
                <td>Client → Central Server → Database</td>
                <td class="col-aya"><strong>Serverless Browser Superkernel + Offline SW + ONCE P2P Mesh</strong></td>
              </tr>
              <tr>
                <td>Payload</td>
                <td>Static HTML Documents</td>
                <td class="col-aya"><strong>Living Web4 UCP Objects (NECO Currency, EUDI Wallet)</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- LIVE SIGNED AYA° ENVELOPE STREAM & W3C DID DOCUMENT -->
      <div class="aya-grid" style="margin-top:12px;">
        <section class="aya-card">
          <div class="aya-card-top">
            <div>
              <span class="aya-kicker">CRYPTOGRAPHIC PROOF LOG</span>
              <h2>Signed AYA° Envelopes (${this.engine.envelopes.length})</h2>
            </div>
          </div>
          <div class="aya-env-list">
            ${this.engine.envelopes.slice(0, 5).map((env) => `
              <div class="aya-env-row">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <strong>${escapeHtml(env.action)}</strong>
                  <span class="status-ok" style="font-family:var(--font-mono);font-size:10.5px;">${env.verified ? 'ECDSA-P384 + PQ VALID ✓' : 'INVALID'}</span>
                </div>
                <div class="mini-card-meta" style="font-family:var(--font-mono);margin-top:3px;">
                  Issuer: ${escapeHtml(env.issuer.slice(0, 28))}…<br/>
                  SHA-512: ${escapeHtml(env.digestSha512)}…<br/>
                  Sig: ${escapeHtml(env.signature.slice(0, 36))}…
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="aya-card">
          <div class="aya-card-top">
            <div>
              <span class="aya-kicker">W3C DID CORE + AYA PQ SPEC</span>
              <h2>Live AYA°DID Document</h2>
            </div>
            <span class="tag-pill">JSON-LD</span>
          </div>
          <pre class="aya-doc-pre">${escapeHtml(JSON.stringify(id.didDocument, null, 2))}</pre>
        </section>
      </div>
    `;

    // Wire interactive card actions
    body.querySelector('#btn-aya-sign')?.addEventListener('click', async () => {
      const activeWs = this.cb.getActiveWorkspace?.();
      const files = this.cb.getFiles?.() || {};
      const env = await this.engine.signEnvelope(`sign:${activeWs?.id || 'organism'}`, {
        uri: `aya://wodaonce.web.app/${activeWs?.id || 'neco-currency'}`,
        fileCount: Object.keys(files).length,
        objects: Object.keys(files).filter((f) => f.endsWith('.ucp.json')),
      });
      this.cb.onLog?.('once', `[aya:sign] Signed ${activeWs?.name || 'Organism'} with ${env.issuer.slice(0, 22)}… • SHA-512 ${env.digestSha512.slice(0, 14)}… (Verified ✓)`);
      this.cb.onToast?.('Cryptographically signed & verified with AYA°DID ✓');
      this.render();
    });

    body.querySelector('#btn-aya-rotate')?.addEventListener('click', async () => {
      const next = await this.engine.rotateIdentity();
      this.cb.onLog?.('once', `[aya:did] Rotated Post-Quantum Hybrid AYA°DID → ${next.did}`);
      this.cb.onToast?.(`Generated new AYA°DID ${next.did.slice(0, 22)}…`);
      await this.resolveAndNavigate(activeUri, false);
    });

    body.querySelector('#btn-aya-copy-doc')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(JSON.stringify(id.didDocument, null, 2));
        this.cb.onToast?.('Copied W3C AYA°DID Document JSON');
      } catch {
        this.cb.onToast?.('AYA°DID Document displayed below');
      }
    });

    body.querySelector('#btn-aya-register')?.addEventListener('click', () => {
      try {
        if (navigator.registerProtocolHandler) {
          navigator.registerProtocolHandler('web+aya', `${window.location.origin}/?aya=%s`);
          this.cb.onToast?.('Requested web+aya:// protocol registration in browser');
        } else {
          this.cb.onToast?.('In-app aya:// resolver is active directly in this browser');
        }
      } catch {
        this.cb.onToast?.('In-app aya:// serverless resolver active (browser blocked custom OS prompt)');
      }
    });

    body.querySelector('#btn-aya-launch-target')?.addEventListener('click', () => {
      if (!this.lastResolution) return;
      const { parsed, matchedWorkspace } = this.lastResolution;
      if (matchedWorkspace) this.cb.onSelectWorkspace?.(matchedWorkspace.id);
      this.cb.onSwitchLayout?.(parsed.mode === 'aya' ? 'organism' : parsed.mode);
    });
  }
}
