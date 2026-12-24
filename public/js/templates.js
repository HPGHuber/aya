/**
 * WODA 4.0 Living Organism Workspaces & One-Click ONCE 4.0 UCP Registry
 * Flagship Usecases:
 *  1. NECO World Currency Organism (People + Organisations + Ecological Reserve)
 *  2. EUDI Wallet Ecosystem (Self-Sovereign Citizen + EU Issuer + ZKP Verifier)
 *  3. ONCE 4.0 Autonomous Mesh
 *  4. Smart Ecology & C² Metamodel
 */

export const STARTER_WORKSPACES = [
  {
    id: 'neco-currency',
    name: 'NECO World Currency Organism',
    tagline: 'Sovereign eco-backed world currency co-created by citizens, enterprises, and ecological oracles.',
    actors: [
      { id: 'person-maya', name: 'Maya Lin', kind: 'person', role: 'Verified Citizen' },
      { id: 'org-mint', name: 'NECO Reserve Guild', kind: 'org', role: 'Reserve Steward' },
      { id: 'org-solar', name: 'Helios Solar Coop', kind: 'org', role: 'Energy Producer' },
      { id: 'org-market', name: 'Terra Commons Market', kind: 'org', role: 'Merchant Network' },
    ],
    flows: [
      { id: 'eco-mint', label: 'Log Clean MWh → Mint NECO Reserve', path: ['EcologyOracle.ucp.json', 'NecoReserve.ucp.json', 'CitizenAccount.ucp.json'], topic: 'neco:eco-mint' },
      { id: 'p2p-pay', label: 'Instant Citizen → Enterprise Settlement', path: ['CitizenAccount.ucp.json', 'NecoReserve.ucp.json', 'EnterpriseNode.ucp.json'], topic: 'neco:settle' },
      { id: 'gov-vote', label: 'Co-Create Governance Proposal', path: ['GovernanceCircle.ucp.json', 'NecoReserve.ucp.json'], topic: 'neco:govern' },
    ],
    files: {
      'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NECO World Currency — Living Web4 Organism</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <main class="neco-app">
    <header class="neco-head">
      <div>
        <span class="kicker">NECO WORLD CURRENCY • LIVING MONETARY ORGANISM</span>
        <h1 id="app-title">NECO Sovereign Reserve</h1>
        <p class="sub">People, organisations, and biospheric sensors co-operating in one transparent, zero-friction real-value currency.</p>
      </div>
      <div class="reserve-badge">
        <span>Backing Ratio</span>
        <strong id="backing-ratio">104.2%</strong>
      </div>
    </header>

    <section class="balance-grid" id="balance-grid"></section>

    <section class="action-bar">
      <button id="btn-settle" class="btn-main">Send 25 NECO → Merchant</button>
      <button id="btn-mint" class="btn-teal">+ Log 10 MWh Solar → Mint NECO</button>
      <button id="btn-ubi" class="btn-soft">Distribute Citizen UBI (+12 NECO)</button>
    </section>

    <section class="ledger-card">
      <div class="ledger-head">
        <h2>Live Organism Ledger</h2>
        <span id="tx-count" class="pill">0 settlements</span>
      </div>
      <div id="ledger-list" class="ledger-list"></div>
    </section>
    <section id="ucp-mount" class="ucp-mount"></section>
  </main>
  <script src="app.js"></script>
</body>
</html>`,
      'styles.css': `:root {
  --accent: #0ea5e9;
  --teal: #14b8a6;
  --bg: #080d14;
  --surface: #111924;
  --text: #f8fafc;
  --muted: #94a3b8;
  --radius: 16px;
}
* { box-sizing: border-box; }
body {
  margin: 0; min-height: 100vh; background: var(--bg); color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, sans-serif;
  padding: 22px; -webkit-font-smoothing: antialiased;
}
.neco-app { max-width: 920px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }
.neco-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px; }
.kicker { font-size: 11px; letter-spacing: 0.09em; color: var(--teal); font-weight: 700; }
h1 { margin: 5px 0 6px; font-size: 28px; letter-spacing: -0.03em; }
.sub { margin: 0; color: var(--muted); font-size: 14px; max-width: 540px; line-height: 1.5; }
.reserve-badge {
  background: rgba(20,184,166,0.12); border: 1px solid rgba(20,184,166,0.32);
  border-radius: 14px; padding: 10px 16px; text-align: right;
}
.reserve-badge span { display: block; font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; }
.reserve-badge strong { font-size: 22px; color: #2dd4bf; font-variant-numeric: tabular-nums; }
.balance-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(185px, 1fr)); gap: 12px; }
.bal-card {
  background: var(--surface); border: 1px solid rgba(148,163,184,0.14);
  border-radius: var(--radius); padding: 16px; display: flex; flex-direction: column; gap: 5px;
}
.bal-role { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--teal); font-weight: 600; }
.bal-name { font-size: 13px; color: var(--muted); }
.bal-val { font-size: 24px; font-weight: 700; font-variant-numeric: tabular-nums; margin-top: 2px; }
.action-bar { display: flex; flex-wrap: wrap; gap: 10px; }
button {
  height: 38px; padding: 0 15px; border-radius: 10px; font-weight: 600; font-size: 13px;
  cursor: pointer; border: none; transition: transform 120ms ease, filter 140ms ease;
}
button:hover { filter: brightness(1.1); transform: translateY(-1px); }
.btn-main { background: var(--accent); color: #fff; }
.btn-teal { background: var(--teal); color: #042f2e; }
.btn-soft { background: rgba(148,163,184,0.14); color: var(--text); border: 1px solid rgba(148,163,184,0.22); }
.ledger-card {
  background: var(--surface); border: 1px solid rgba(148,163,184,0.14);
  border-radius: var(--radius); padding: 16px;
}
.ledger-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.ledger-head h2 { margin: 0; font-size: 14px; font-weight: 600; }
.pill { font-size: 11.5px; color: var(--muted); font-family: monospace; }
.ledger-list { display: flex; flex-direction: column; gap: 8px; }
.tx-row {
  display: flex; justify-content: space-between; align-items: center; gap: 10px;
  padding: 10px 12px; border-radius: 10px; background: rgba(255,255,255,0.025); font-size: 13px;
}
.tx-meta { color: var(--muted); font-size: 11.5px; }
.tx-amt { font-weight: 700; color: #38bdf8; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ucp-mount { display: grid; gap: 12px; }`,
      'app.js': `const state = {
  citizen: 480,
  enterprise: 2340,
  reserve: 124500,
  cleanMWh: 842,
  txs: [
    { from: 'Helios Solar Coop', to: 'NECO Reserve', note: 'Verified 15 MWh solar surplus', amount: '+150 NECO' },
    { from: 'NECO Reserve', to: 'Maya Lin (Citizen)', note: 'Biometric Basic Dividend', amount: '+40 NECO' },
  ],
};

function render() {
  const ratio = (100 + (state.cleanMWh / 200)).toFixed(1) + '%';
  document.getElementById('backing-ratio').textContent = ratio;
  document.getElementById('tx-count').textContent = state.txs.length + ' settlements';

  document.getElementById('balance-grid').innerHTML = [
    { role: 'Person • Biometric ID', name: 'Maya Lin Wallet', val: state.citizen.toLocaleString() + ' NECO' },
    { role: 'Organisation • Merchant', name: 'Terra Commons Market', val: state.enterprise.toLocaleString() + ' NECO' },
    { role: 'Core • World Reserve', name: 'NECO Sovereign Pool', val: state.reserve.toLocaleString() + ' NECO' },
    { role: 'Ecology • Oracle', name: 'Clean Energy Reserve', val: state.cleanMWh.toLocaleString() + ' MWh' },
  ].map((b) => \`
    <article class="bal-card">
      <span class="bal-role">\${b.role}</span>
      <span class="bal-name">\${b.name}</span>
      <strong class="bal-val">\${b.val}</strong>
    </article>
  \`).join('');

  document.getElementById('ledger-list').innerHTML = state.txs.slice(0, 6).map((t) => \`
    <div class="tx-row">
      <div><strong>\${t.from} → \${t.to}</strong><div class="tx-meta">\${t.note}</div></div>
      <span class="tx-amt">\${t.amount}</span>
    </div>
  \`).join('');
}

document.getElementById('btn-settle').onclick = () => {
  if (state.citizen < 25) return;
  state.citizen -= 25;
  state.enterprise += 25;
  state.txs.unshift({ from: 'Maya Lin', to: 'Terra Commons Market', note: 'Zero-fee instant Web4 settlement', amount: '25 NECO' });
  window.ONCE.emit('neco:settle', { amount: 25, citizen: state.citizen, enterprise: state.enterprise });
  render();
};

document.getElementById('btn-mint').onclick = () => {
  state.cleanMWh += 10;
  state.reserve += 100;
  state.txs.unshift({ from: 'Helios Solar Coop', to: 'NECO Reserve', note: 'Verified +10 MWh renewable generation', amount: '+100 NECO' });
  window.ONCE.emit('neco:eco-mint', { mwh: 10, minted: 100, reserve: state.reserve });
  render();
};

document.getElementById('btn-ubi').onclick = () => {
  state.reserve -= 12;
  state.citizen += 12;
  state.txs.unshift({ from: 'NECO Reserve', to: 'Maya Lin (Citizen)', note: 'Sybil-resistant Biometric Allocation', amount: '+12 NECO' });
  window.ONCE.emit('neco:ubi', { amount: 12, citizen: state.citizen });
  render();
};

console.log('NECO World Currency Organism booted — People, Orgs & Ecology synced.');
render();`,
      'NecoReserve.ucp.json': JSON.stringify({
        id: 'org.neco.WorldCurrency.ReserveCore',
        version: '4.0.0',
        type: 'CoreProtocol',
        actorKind: 'core',
        title: 'NECO Reserve Core',
        owner: 'NECO Reserve Guild',
        emits: ['neco:eco-mint', 'neco:ubi'],
        listens: ['neco:settle', 'neco:govern'],
        binds: ['app.js'],
        properties: { title: 'NECO Sovereign Reserve', accentColor: '#0ea5e9', backingStandard: '100% Eco-Energy + Commons', settlementMs: 42 },
      }, null, 2),
      'CitizenAccount.ucp.json': JSON.stringify({
        id: 'person.neco.BiometricCitizenWallet',
        version: '4.0.0',
        type: 'PersonObject',
        actorKind: 'person',
        title: 'Maya Lin (Citizen)',
        owner: 'Maya Lin',
        emits: ['neco:settle'],
        listens: ['neco:ubi'],
        binds: ['NecoReserve.ucp.json'],
        properties: { biometricIdentity: 'Verified Unique Human', monthlyDividend: 40, accentColor: '#38bdf8' },
      }, null, 2),
      'EnterpriseNode.ucp.json': JSON.stringify({
        id: 'org.neco.TerraCommonsMerchant',
        version: '4.0.0',
        type: 'OrganisationObject',
        actorKind: 'org',
        title: 'Terra Commons Market',
        owner: 'Terra Commons Coop',
        listens: ['neco:settle'],
        binds: ['NecoReserve.ucp.json'],
        properties: { feeRate: '0.00%', sector: 'Local & Global Commerce', accentColor: '#14b8a6' },
      }, null, 2),
      'EcologyOracle.ucp.json': JSON.stringify({
        id: 'org.neco.HeliosSolarOracle',
        version: '4.0.0',
        type: 'OrganisationObject',
        actorKind: 'org',
        title: 'Helios Solar Coop',
        owner: 'Helios Energy Guild',
        emits: ['neco:eco-mint'],
        binds: ['NecoReserve.ucp.json'],
        properties: { sensorType: 'Smart Grid MWh Oracle', ratePerMWh: '10 NECO', accentColor: '#2dd4bf' },
      }, null, 2),
      'GovernanceCircle.ucp.json': JSON.stringify({
        id: 'org.neco.CoCreationGovernance',
        version: '4.0.0',
        type: 'CoreProtocol',
        actorKind: 'core',
        title: 'Governance Circle',
        owner: 'Citizens + Organisations',
        emits: ['neco:govern'],
        binds: ['NecoReserve.ucp.json'],
        properties: { quorum: 'People + Orgs Dual-Consent', proposalCycle: 'Continuous', accentColor: '#10b981' },
      }, null, 2),
    },
  },
  {
    id: 'eudi-wallet',
    name: 'EUDI Wallet Ecosystem',
    tagline: 'European Digital Identity co-built by citizens, public issuers, and zero-knowledge verifiers.',
    actors: [
      { id: 'person-elena', name: 'Elena Vance', kind: 'person', role: 'EU Citizen' },
      { id: 'org-issuer', name: 'EU Trust Anchor', kind: 'org', role: 'eID Issuer' },
      { id: 'org-rail', name: 'EuroRail Mobility', kind: 'org', role: 'Relying Verifier' },
      { id: 'org-uni', name: 'TU Munich Node', kind: 'org', role: 'Academic Issuer' },
    ],
    flows: [
      { id: 'issue-pid', label: 'Issue Verifiable EU eID Credential', path: ['FederalIssuer.ucp.json', 'CitizenWallet.ucp.json'], topic: 'eudi:issued' },
      { id: 'zkp-verify', label: 'Zero-Knowledge Age Proof → EuroRail', path: ['CitizenWallet.ucp.json', 'RelyingVerifier.ucp.json', 'TrustRegistry.ucp.json'], topic: 'eudi:zkp-verified' },
    ],
    files: {
      'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>EUDI Wallet — Living Web4 Identity Organism</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <main class="eudi-app">
    <header class="eudi-head">
      <div>
        <span class="kicker">EUDI WALLET • eIDAS 2.0 ZERO-KNOWLEDGE ORGANISM</span>
        <h1 id="app-title">Elena’s Sovereign EU Wallet</h1>
        <p class="sub">Hold government, academic, and mobility credentials locally. Share only cryptographic Zero-Knowledge proofs — never raw personal data.</p>
      </div>
      <div class="trust-pill" id="trust-state">eIDAS Trust Anchor • Verified</div>
    </header>

    <section class="cred-grid" id="cred-grid"></section>

    <section class="verify-card">
      <div>
        <h2>Live Relying Party Request: EuroRail Youth Pass</h2>
        <p class="muted">Requests proof: <strong>Resident of EU = true</strong> &amp; <strong>Age ≥ 18 = true</strong> (Name, Birthdate &amp; Address stay private).</p>
      </div>
      <div class="btn-row">
        <button id="btn-issue" class="btn-outline">+ Issue University Diploma</button>
        <button id="btn-zkp" class="btn-primary">Approve ZKP Proof</button>
      </div>
      <div id="zkp-result" class="zkp-result hidden"></div>
    </section>
    <section id="ucp-mount" class="ucp-mount"></section>
  </main>
  <script src="app.js"></script>
</body>
</html>`,
      'styles.css': `:root {
  --accent: #0ea5e9;
  --teal: #14b8a6;
  --bg: #080d14;
  --surface: #111925;
  --text: #f8fafc;
  --muted: #94a3b8;
  --radius: 16px;
}
* { box-sizing: border-box; }
body {
  margin: 0; min-height: 100vh; background: var(--bg); color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, sans-serif;
  padding: 22px; -webkit-font-smoothing: antialiased;
}
.eudi-app { max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }
.eudi-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px; }
.kicker { font-size: 11px; letter-spacing: 0.09em; color: var(--teal); font-weight: 700; }
h1 { margin: 5px 0 6px; font-size: 27px; letter-spacing: -0.03em; }
.sub, .muted { margin: 0; color: var(--muted); font-size: 13.5px; line-height: 1.5; max-width: 560px; }
.trust-pill {
  background: rgba(16,185,129,0.13); border: 1px solid rgba(16,185,129,0.34);
  color: #34d399; padding: 8px 14px; border-radius: 99px; font-size: 12px; font-weight: 600;
}
.cred-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(225px, 1fr)); gap: 12px; }
.cred-card {
  background: var(--surface); border: 1px solid rgba(148,163,184,0.16);
  border-radius: var(--radius); padding: 16px; display: flex; flex-direction: column; gap: 8px;
}
.cred-top { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: var(--teal); font-weight: 700; text-transform: uppercase; }
.cred-title { font-size: 16px; font-weight: 700; }
.cred-meta { font-size: 12px; color: var(--muted); }
.verify-card {
  background: var(--surface); border: 1px solid rgba(14,165,233,0.28);
  border-radius: var(--radius); padding: 18px; display: flex; flex-direction: column; gap: 14px;
}
.verify-card h2 { margin: 0 0 4px; font-size: 16px; }
.btn-row { display: flex; flex-wrap: wrap; gap: 10px; }
button { height: 38px; padding: 0 15px; border-radius: 10px; font-size: 13px; font-weight: 600; cursor: pointer; }
.btn-primary { background: var(--accent); color: #fff; border: none; }
.btn-outline { background: transparent; color: var(--text); border: 1px solid rgba(148,163,184,0.3); }
.zkp-result {
  padding: 12px 14px; border-radius: 10px; background: rgba(16,185,129,0.12);
  border: 1px solid rgba(16,185,129,0.3); font-size: 12.5px; color: #a7f3d0; font-family: monospace;
}
.hidden { display: none; }`,
      'app.js': `const credentials = [
  { id: 'pid-eu', kind: 'PID • SD-JWT', title: 'European Digital ID', issuer: 'EU Federal Trust Anchor', status: 'Active • Biometric Bound' },
  { id: 'mdl-eu', kind: 'mDL • ISO 18013-5', title: 'EU Mobile Driving License', issuer: 'Mobility Authority DE', status: 'Active • Selective Disclosure' },
];

function render() {
  document.getElementById('cred-grid').innerHTML = credentials.map((c) => \`
    <article class="cred-card">
      <div class="cred-top"><span>\${c.kind}</span><span>✓ Verified</span></div>
      <div class="cred-title">\${c.title}</div>
      <div class="cred-meta">Issuer: \${c.issuer}</div>
      <div class="cred-meta">\${c.status}</div>
    </article>
  \`).join('');
}

document.getElementById('btn-issue').onclick = () => {
  if (!credentials.some((c) => c.id === 'diploma-tum')) {
    credentials.push({ id: 'diploma-tum', kind: 'EAA • W3C VC', title: 'M.Sc. Systems Architecture', issuer: 'TU Munich Trust Node', status: 'Issued live via ONCE 4.0' });
    window.ONCE.emit('eudi:issued', { credential: 'M.Sc. Systems Architecture', issuer: 'TU Munich' });
    render();
  }
};

document.getElementById('btn-zkp').onclick = () => {
  const proofHash = 'zkp_' + Math.random().toString(16).slice(2, 14);
  const el = document.getElementById('zkp-result');
  el.classList.remove('hidden');
  el.textContent = \`✓ ZKP Proof \${proofHash} verified by EuroRail • Claims: { euResident: true, ageOver18: true } • Zero PII disclosed.\`;
  window.ONCE.emit('eudi:zkp-verified', { verifier: 'EuroRail', proofHash, piiDisclosed: false });
};

console.log('EUDI Wallet Ecosystem booted with', credentials.length, 'verifiable credentials.');
render();`,
      'CitizenWallet.ucp.json': JSON.stringify({
        id: 'person.eudi.CitizenWallet',
        version: '4.0.0',
        type: 'PersonObject',
        actorKind: 'person',
        title: 'Elena’s EUDI Wallet',
        owner: 'Elena Vance (Citizen)',
        emits: ['eudi:zkp-verified'],
        listens: ['eudi:issued'],
        binds: ['app.js', 'RelyingVerifier.ucp.json'],
        properties: { title: 'Elena’s Sovereign EU Wallet', accentColor: '#0ea5e9', selectiveDisclosure: 'Zero-Knowledge (SD-JWT)' },
      }, null, 2),
      'FederalIssuer.ucp.json': JSON.stringify({
        id: 'org.eudi.FederalTrustAnchor',
        version: '4.0.0',
        type: 'OrganisationObject',
        actorKind: 'org',
        title: 'EU Trust Anchor',
        owner: 'Public eID Issuer',
        emits: ['eudi:issued'],
        binds: ['CitizenWallet.ucp.json'],
        properties: { standard: 'eIDAS 2.0 ARF', credentialTypes: 'PID, mDL, QES', accentColor: '#14b8a6' },
      }, null, 2),
      'RelyingVerifier.ucp.json': JSON.stringify({
        id: 'org.eudi.EuroRailVerifier',
        version: '4.0.0',
        type: 'OrganisationObject',
        actorKind: 'org',
        title: 'EuroRail Verifier',
        owner: 'EuroRail Mobility Org',
        listens: ['eudi:zkp-verified'],
        binds: ['TrustRegistry.ucp.json'],
        properties: { requestedClaims: 'euResident, ageOver18', storesPII: 'Never', accentColor: '#38bdf8' },
      }, null, 2),
      'TrustRegistry.ucp.json': JSON.stringify({
        id: 'eu.eudi.QTSPTrustRegistry',
        version: '4.0.0',
        type: 'CoreProtocol',
        actorKind: 'core',
        title: 'QTSP Trust Registry',
        owner: 'EU Member States',
        listens: ['eudi:zkp-verified'],
        binds: ['FederalIssuer.ucp.json'],
        properties: { cryptography: 'Ed25519 + BBS+ ZKP', status: 'Active & Audited', accentColor: '#10b981' },
      }, null, 2),
    },
  },
  {
    id: 'woda-mesh-studio',
    name: 'ONCE 4.0 Autonomous Mesh',
    tagline: 'Live peer-to-peer Web4 object studio running on the ONCE 4.0 reactive event bus.',
    actors: [
      { id: 'person-arch', name: 'System Architect', kind: 'person', role: 'Lead Builder' },
      { id: 'org-cerulean', name: 'Cerulean Circle', kind: 'org', role: 'ONCE Core' },
    ],
    flows: [
      { id: 'mesh-pulse', label: 'Broadcast Mesh Pulse', path: ['MeshGateway.ucp.json', 'EcologyLedger.ucp.json'], topic: 'mesh:pulse' },
    ],
    files: {
      'index.html': `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ONCE 4.0 Autonomous Web4 Mesh</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <main class="shell">
    <header class="hero">
      <div>
        <p class="eyebrow">WODA 4.0 • ONCE SUPERKERNEL</p>
        <h1 id="app-title">Autonomous Object Mesh</h1>
        <p class="lead">Every card below is a self-describing Web4 UCP object exchanging real-time state over the browser-native ONCE bus.</p>
      </div>
      <div class="controls">
        <button id="btn-broadcast" class="btn-primary">Broadcast Pulse</button>
        <button id="btn-spawn" class="btn-outline">+ Spawn Node</button>
      </div>
    </header>
    <section class="metrics" id="metrics-row"></section>
    <section class="mesh-grid" id="mesh-grid"></section>
    <section id="ucp-mount" class="ucp-mount"></section>
  </main>
  <script src="MeshKernel.js"></script>
  <script src="app.js"></script>
</body>
</html>`,
      'styles.css': `:root { --accent: #0ea5e9; --teal: #14b8a6; --bg: #0b111a; --surface: #121b27; --text: #f1f5f9; --muted: #94a3b8; --radius: 12px; }
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; background: var(--bg); color: var(--text); font-family: Inter, -apple-system, sans-serif; padding: 24px; }
.shell { max-width: 980px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; }
.hero { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; padding-bottom: 18px; border-bottom: 1px solid rgba(148,163,184,0.16); }
.eyebrow { margin: 0 0 6px; font-size: 11px; letter-spacing: 0.1em; color: var(--teal); font-weight: 700; }
h1 { margin: 0 0 6px; font-size: 28px; letter-spacing: -0.03em; }
.lead { margin: 0; color: var(--muted); max-width: 560px; font-size: 14px; line-height: 1.5; }
.controls { display: flex; gap: 10px; }
.btn-primary, .btn-outline { height: 36px; padding: 0 14px; border-radius: 8px; font-weight: 600; font-size: 13px; cursor: pointer; }
.btn-primary { background: var(--accent); color: #fff; border: none; }
.btn-outline { background: transparent; color: var(--text); border: 1px solid rgba(148,163,184,0.3); }
.metrics { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 12px; }
.metric-card { background: var(--surface); border: 1px solid rgba(148,163,184,0.14); border-radius: var(--radius); padding: 14px 16px; }
.metric-label { font-size: 11.5px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; }
.metric-value { font-size: 26px; font-weight: 700; margin-top: 4px; font-variant-numeric: tabular-nums; }
.mesh-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px; }
.node-card { background: var(--surface); border: 1px solid rgba(148,163,184,0.14); border-radius: var(--radius); padding: 15px; display: flex; flex-direction: column; gap: 10px; }
.node-head { display: flex; align-items: center; justify-content: space-between; }
.node-name { font-weight: 600; font-size: 14px; }
.node-badge { font-size: 11px; padding: 2px 8px; border-radius: 99px; background: rgba(20,184,166,0.15); color: var(--teal); font-weight: 600; }
.node-bar { height: 6px; border-radius: 99px; background: rgba(148,163,184,0.15); overflow: hidden; }
.node-bar > span { display: block; height: 100%; background: var(--accent); transition: width 280ms ease; }
.node-meta { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); }
.ucp-mount { display: grid; gap: 12px; }`,
      'MeshKernel.js': `window.MeshKernel = {
  nodes: [
    { id: 'ucp-gateway', name: 'Cerulean Gateway', role: 'Edge Router', load: 34, latency: 8 },
    { id: 'ucp-ledger', name: 'C2 Energy Ledger', role: 'Settlement', load: 52, latency: 11 },
    { id: 'ucp-synth', name: 'Neural Synthesizer', role: 'Inference', load: 68, latency: 14 },
    { id: 'ucp-ecology', name: 'Ecology Sensor', role: 'Telemetry', load: 29, latency: 6 },
  ],
  pulses: 0,
  spawnNode() {
    const idx = this.nodes.length + 1;
    const roles = ['P2P Relay', 'State Vault', 'UCP Worker', 'Metamodel'];
    const node = { id: 'ucp-node-' + idx, name: 'Autonomous Node ' + idx, role: roles[idx % roles.length], load: 20 + Math.floor(Math.random() * 65), latency: 4 + Math.floor(Math.random() * 14) };
    this.nodes.push(node);
    window.ONCE.emit('mesh:node-spawned', node);
    return node;
  },
  broadcastPulse() {
    this.pulses++;
    this.nodes.forEach((n) => {
      n.load = Math.max(12, Math.min(96, n.load + Math.floor((Math.random() - 0.48) * 22)));
      n.latency = Math.max(3, Math.min(28, n.latency + Math.floor((Math.random() - 0.5) * 6)));
    });
    window.ONCE.emit('mesh:pulse', { pulse: this.pulses, activeNodes: this.nodes.length });
  },
};`,
      'app.js': `const metricsEl = document.getElementById('metrics-row');
const gridEl = document.getElementById('mesh-grid');
function render(highlight = false) {
  const nodes = window.MeshKernel.nodes;
  const avgLoad = Math.round(nodes.reduce((s, n) => s + n.load, 0) / nodes.length);
  const avgLat = Math.round(nodes.reduce((s, n) => s + n.latency, 0) / nodes.length);
  metricsEl.innerHTML = [
    { label: 'Active Web4 Objects', value: nodes.length },
    { label: 'Mean Mesh Load', value: avgLoad + '%' },
    { label: 'Peer Latency', value: avgLat + ' ms' },
    { label: 'ONCE Bus Pulses', value: window.MeshKernel.pulses },
  ].map((m) => \`<div class="metric-card"><div class="metric-label">\${m.label}</div><div class="metric-value">\${m.value}</div></div>\`).join('');
  gridEl.innerHTML = nodes.map((n) => \`<article class="node-card \${highlight ? 'pulsed' : ''}"><div class="node-head"><span class="node-name">\${n.name}</span><span class="node-badge">\${n.role}</span></div><div class="node-bar"><span style="width:\${n.load}%"></span></div><div class="node-meta"><span>Load: \${n.load}%</span><span>\${n.latency} ms</span></div></article>\`).join('');
}
document.getElementById('btn-broadcast').addEventListener('click', () => window.MeshKernel.broadcastPulse());
document.getElementById('btn-spawn').addEventListener('click', () => window.MeshKernel.spawnNode());
window.ONCE.on('mesh:pulse', () => render(true));
window.ONCE.on('mesh:node-spawned', () => render(true));
console.log('WODA 4.0 Autonomous Mesh booted with', window.MeshKernel.nodes.length, 'ONCE objects.');
render(false);`,
      'MeshGateway.ucp.json': JSON.stringify({
        id: 'com.ceruleanCircle.WODA.MeshGateway', version: '4.0.0', type: 'CoreProtocol', actorKind: 'core',
        title: 'Cerulean Gateway', owner: 'Cerulean Circle', emits: ['mesh:pulse', 'mesh:node-spawned'], binds: ['MeshKernel.js', 'app.js'],
        properties: { title: 'Autonomous Object Mesh', accentColor: '#0ea5e9', autoSyncMs: 3000, protocol: 'ONCE-P2P/4.0' },
      }, null, 2),
      'EcologyLedger.ucp.json': JSON.stringify({
        id: 'com.ceruleanCircle.WODA.EcologyLedger', version: '4.0.0', type: 'OrganisationObject', actorKind: 'org',
        title: 'C2 Energy Ledger', owner: 'Smart Ecology Network', listens: ['mesh:pulse'], binds: ['MeshKernel.js'],
        properties: { unit: 'Joules (C2)', efficiencyTarget: 94, status: 'balanced', accentColor: '#14b8a6' },
      }, null, 2),
    },
  },
  {
    id: 'smart-ecology-sim',
    name: 'Smart Ecology & C² Metamodel',
    tagline: 'Interactive systemic business & biospheric energy equilibrium simulator.',
    actors: [
      { id: 'org-bio', name: 'Biosphere Lab', kind: 'org', role: 'Ecology Steward' },
      { id: 'person-eco', name: 'Systems Designer', kind: 'person', role: 'Metamodeler' },
    ],
    flows: [
      { id: 'eco-sim', label: 'Run Equilibrium Pulse', path: ['EcologyModel.ucp.json'], topic: 'ecology:updated' },
    ],
    files: {
      'index.html': `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Smart Ecology & C² Energy Metamodel</title><link rel="stylesheet" href="styles.css" /></head>
<body>
  <main class="eco-app">
    <header class="eco-header">
      <div><span class="kicker">SYSTEMIC METAMODELING • C² JOULES STANDARD</span><h1 id="app-title">Biospheric Balance Simulator</h1></div>
      <div class="score-pill">Net Balance: <strong id="net-score">+18.4 MJ</strong></div>
    </header>
    <section class="eco-grid">
      <div class="panel">
        <h2>Systemic Levers</h2>
        <label class="slider-row"><span>Renewable Capture <b id="v-renew">72%</b></span><input id="s-renew" type="range" min="10" max="100" value="72" /></label>
        <label class="slider-row"><span>Circular Reuse <b id="v-reuse">64%</b></span><input id="s-reuse" type="range" min="10" max="100" value="64" /></label>
        <label class="slider-row"><span>Compute Demand <b id="v-load">46%</b></span><input id="s-load" type="range" min="10" max="100" value="46" /></label>
        <label class="slider-row"><span>Regeneration Rate <b id="v-regen">58%</b></span><input id="s-regen" type="range" min="10" max="100" value="58" /></label>
      </div>
      <div class="panel chart-panel"><h2>12-Month Embodied Energy Curve</h2><canvas id="eco-canvas" width="540" height="230"></canvas></div>
    </section>
    <section id="ucp-mount"></section>
  </main>
  <script src="app.js"></script>
</body>
</html>`,
      'styles.css': `:root { --accent: #14b8a6; --bg: #0a1017; --surface: #121c27; --text: #f1f5f9; --muted: #94a3b8; --radius: 12px; }
* { box-sizing: border-box; }
body { margin: 0; padding: 24px; background: var(--bg); color: var(--text); font-family: Inter, -apple-system, sans-serif; }
.eco-app { max-width: 960px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }
.eco-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; }
.kicker { font-size: 11px; letter-spacing: 0.09em; color: var(--accent); font-weight: 700; }
h1 { margin: 4px 0 0; font-size: 26px; letter-spacing: -0.02em; }
h2 { margin: 0 0 14px; font-size: 14px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.06em; }
.score-pill { background: rgba(20,184,166,0.14); border: 1px solid rgba(20,184,166,0.35); color: #5eead4; padding: 8px 14px; border-radius: 99px; font-size: 13px; }
.eco-grid { display: grid; grid-template-columns: minmax(260px, 1fr) minmax(320px, 1.4fr); gap: 16px; }
@media (max-width: 700px) { .eco-grid { grid-template-columns: 1fr; } }
.panel { background: var(--surface); border: 1px solid rgba(148,163,184,0.14); border-radius: var(--radius); padding: 18px; }
.slider-row { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; font-size: 13px; }
.slider-row span { display: flex; justify-content: space-between; color: var(--muted); }
.slider-row b { color: var(--text); }
.slider-row input { width: 100%; accent-color: var(--accent); }
canvas { width: 100%; height: auto; display: block; border-radius: 8px; background: #0b131d; }`,
      'app.js': `const canvas = document.getElementById('eco-canvas'), ctx = canvas.getContext('2d');
const ids = ['renew', 'reuse', 'load', 'regen'];
function simulate() {
  const vals = Object.fromEntries(ids.map((k) => { const v = Number(document.getElementById('s-' + k).value); document.getElementById('v-' + k).textContent = v + '%'; return [k, v]; }));
  const net = (vals.renew * 0.45 + vals.reuse * 0.3 + vals.regen * 0.35) - vals.load * 0.85;
  document.getElementById('net-score').textContent = (net >= 0 ? '+' : '') + net.toFixed(1) + ' MJ';
  window.ONCE.emit('ecology:updated', { net: Number(net.toFixed(1)), ...vals });
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(148,163,184,0.2)'; ctx.beginPath(); ctx.moveTo(24, h * 0.55); ctx.lineTo(w - 20, h * 0.55); ctx.stroke();
  const points = Array.from({ length: 13 }, (_, i) => { const t = i / 12; return { x: 24 + t * (w - 44), y: Math.max(22, Math.min(h - 22, h * 0.55 - net * t * 1.45 - Math.sin(t * Math.PI * 2) * 14)) }; });
  ctx.beginPath(); points.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.strokeStyle = net >= 0 ? '#2dd4bf' : '#fb7185'; ctx.lineWidth = 2.6; ctx.stroke();
  points.forEach((p) => { ctx.beginPath(); ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2); ctx.fillStyle = '#38bdf8'; ctx.fill(); });
}
ids.forEach((k) => document.getElementById('s-' + k).addEventListener('input', simulate));
simulate();`,
      'EcologyModel.ucp.json': JSON.stringify({
        id: 'com.ceruleanCircle.SmartEcology.Metamodel', version: '4.0.0', type: 'CoreProtocol', actorKind: 'core',
        title: 'Biospheric Balance Simulator', owner: 'Biosphere Lab', emits: ['ecology:updated'], binds: ['app.js'],
        properties: { title: 'Biospheric Balance Simulator', accentColor: '#14b8a6', horizonMonths: 12 },
      }, null, 2),
    },
  },
];

export const UCP_STORE_CATALOG = [
  {
    id: 'EudiZkpVerifier',
    title: 'EudiZkpVerifier.ucp',
    category: 'EUDI Identity',
    description: 'Drop-in eIDAS 2.0 Zero-Knowledge proof verifier widget for any relying organisation.',
    manifest: {
      id: 'eu.eudi.UCP.ZkpVerifier',
      version: '4.0.0',
      type: 'OrganisationObject',
      actorKind: 'org',
      title: 'ZKP Proof Verifier',
      owner: 'Partner Organisation',
      listens: ['eudi:zkp-verified'],
      binds: ['EudiZkpVerifier.js'],
      properties: { title: 'Zero-Knowledge Gate', protocol: 'SD-JWT / BBS+', accentColor: '#0ea5e9' },
    },
    code: `(function mountEudiVerifier() {
  const host = document.getElementById('ucp-mount') || document.body;
  const el = document.createElement('div');
  el.style.cssText = 'background:#111925;border:1px solid rgba(14,165,233,0.34);border-radius:14px;padding:14px 16px;color:#f8fafc;font-family:-apple-system,Inter,sans-serif;display:flex;justify-content:space-between;align-items:center;gap:12px;';
  let verified = 0;
  const draw = () => {
    el.innerHTML = \`<div><div style="font-size:10.5px;color:#38bdf8;font-weight:700;">EUDI ZKP VERIFIER</div><strong style="font-size:14px;">Zero-Knowledge Trust Gate</strong><div style="font-size:12px;color:#94a3b8;">Verified proofs: \${verified} • Zero PII stored</div></div><button id="zkp-ping" style="background:#0ea5e9;color:#fff;border:none;border-radius:9px;padding:7px 12px;font-weight:600;cursor:pointer;">Verify Now</button>\`;
    el.querySelector('#zkp-ping').onclick = () => { verified++; window.ONCE && window.ONCE.emit('eudi:zkp-verified', { count: verified }); draw(); };
  };
  host.appendChild(el); draw();
})();`,
  },
  {
    id: 'NecoSettlementRail',
    title: 'NecoSettlementRail.ucp',
    category: 'NECO Currency',
    description: 'Instant zero-fee NECO P2P settlement widget linking citizens and enterprises.',
    manifest: {
      id: 'org.neco.UCP.SettlementRail',
      version: '4.0.0',
      type: 'CoreProtocol',
      actorKind: 'core',
      title: 'NECO Settlement Rail',
      owner: 'NECO Commons',
      emits: ['neco:settle'],
      binds: ['NecoSettlementRail.js'],
      properties: { title: 'NECO Instant Rail', fee: '0.00%', accentColor: '#14b8a6' },
    },
    code: `(function mountNecoRail() {
  const host = document.getElementById('ucp-mount') || document.body;
  const el = document.createElement('div');
  el.style.cssText = 'background:#111925;border:1px solid rgba(20,184,166,0.34);border-radius:14px;padding:14px 16px;color:#f8fafc;font-family:-apple-system,Inter,sans-serif;display:flex;justify-content:space-between;align-items:center;gap:12px;';
  let vol = 125;
  const draw = () => {
    el.innerHTML = \`<div><div style="font-size:10.5px;color:#2dd4bf;font-weight:700;">NECO INSTANT RAIL</div><strong style="font-size:14px;">\${vol} NECO settled</strong><div style="font-size:12px;color:#94a3b8;">0.00% fee • Eco-backed finality</div></div><button id="neco-send" style="background:#14b8a6;color:#042f2e;border:none;border-radius:9px;padding:7px 12px;font-weight:700;cursor:pointer;">+ 15 NECO</button>\`;
    el.querySelector('#neco-send').onclick = () => { vol += 15; window.ONCE && window.ONCE.emit('neco:settle', { amount: 15, total: vol }); draw(); };
  };
  host.appendChild(el); draw();
})();`,
  },
  {
    id: 'TelemetryPulse',
    title: 'TelemetryPulse.ucp',
    category: 'Observability',
    description: 'Live SVG sparkline & throughput widget listening to every ONCE bus event.',
    manifest: {
      id: 'com.ceruleanCircle.UCP.TelemetryPulse',
      version: '4.0.0',
      type: 'CoreProtocol',
      actorKind: 'core',
      title: 'Telemetry Pulse',
      owner: 'Organism Core',
      listens: ['*'],
      binds: ['TelemetryPulse.js'],
      properties: { title: 'Live ONCE Telemetry', accentColor: '#0ea5e9', windowSize: 20 },
    },
    code: `(function mountTelemetryPulse() {
  const host = document.getElementById('ucp-mount') || document.body;
  const el = document.createElement('div');
  el.style.cssText = 'background:rgba(15,23,42,0.88);border:1px solid rgba(56,189,248,0.3);border-radius:12px;padding:14px 16px;color:#e2e8f0;font-family:Inter,sans-serif;';
  const history = [18, 24, 21, 35, 42, 38, 55, 49, 62, 58];
  const render = (lastTopic = 'kernel:ready') => {
    const pts = history.map((v, i) => \`\${(i / (history.length - 1)) * 280},\${52 - (v / 100) * 44}\`).join(' ');
    el.innerHTML = \`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><strong style="font-size:13px;">ONCE Live Telemetry Pulse</strong><span style="font-size:11px;color:#2dd4bf;font-family:monospace;">\${lastTopic}</span></div><svg viewBox="0 0 280 56" style="width:100%;height:56px;display:block;"><polyline fill="none" stroke="#38bdf8" stroke-width="2.2" points="\${pts}" /></svg>\`;
  };
  host.appendChild(el); render();
  if (window.ONCE && window.ONCE.onAny) {
    window.ONCE.onAny((topic) => { history.push(25 + Math.floor(Math.random() * 70)); if (history.length > 20) history.shift(); render(topic); });
  }
})();`,
  },
];
