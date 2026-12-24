# AYA° — The Open Global Standard for a Quantum-Secure Serverless Web

[![AYA° 4.0 Conformant](https://img.shields.io/badge/AYA°_Standard-AYA--RFC--0001-0EA5E9?style=flat-square)](https://wodaonce.web.app/standard)
[![Post-Quantum Hybrid](https://img.shields.io/badge/Crypto-ML--KEM--1024_%2B_ML--DSA--87_%2B_ECDSA--P384-14B8A6?style=flat-square)](./AYA-RFC-0001.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](./LICENSE)
[![Live Portal](https://img.shields.io/badge/Live-wodaonce.web.app%2Fstandard-0284C7?style=flat-square)](https://wodaonce.web.app/standard)

> **One effortless open standard uniting the Web, its builders, every phone, and every human on Earth — together with NECO World Currency and sovereign digital identity (`EUDI Wallet` + `AYA°DID`).**
>
> *Ein offener, quantensicherer, serverloser Web4-Standard, der Menschen, Organisationen, Entwickler, Websites und Smartphones ohne Gatekeeper verbindet — mit `aya://`, `AYA°DID`, `ONCE UCP 4.0`, `ONCE Forge` und `WODA 4.0`.*

---

## Live Ecosystem

| Portal | Live URL | Purpose |
| :--- | :--- | :--- |
| **AYA PROTOCOL Landing Page** | https://wodaonce.web.app/browser | Overview of ICANN-free `aya://woda`, `aya://neco`, `aya://eudi`, Post-Quantum `AYA°DID` & interactive preview |
| **AYA° Browser (Installable PWA • `aya://woda`)** | https://wodaonce.web.app/aya | Live ICANN-free, dotless Web4 browser resolving `aya://woda`, `aya://neco`, `aya://eudi` & custom names |
| **AYA° Global Open Standard (`AYA-RFC-0001`)** | https://wodaonce.web.app/standard | 1-click `AYA°DID`, 3-line SDK runner, live Conformance Validator & Charter |
| **WODA 4.0 Living Organism IDE** | https://wodaonce.web.app | Apple-clean Web4 IDE where People & Organisations co-create live |
| **NECO World Currency Organism** | https://wodaonce.web.app/?workspace=neco-currency | Ecological world currency connecting citizens, co-ops, merchants & governance |
| **EUDI Wallet Ecosystem** | https://wodaonce.web.app/?workspace=eudi-wallet | Sovereign European identity with zero-knowledge verification |
| **AYA° Protocol Studio (`aya://`)** | https://wodaonce.web.app/?mode=aya | Interactive `aya://` resolver, `AYA°DID` manager & cryptographic proof log |
| **ONCE Forge 4.0** | https://wodaonce.web.app/?mode=forge | Decentralized SHA-256 DAG GitHub/GitLab replacement with 4-agent CI gate |
| **Overview Landing Page (DE / EN)** | https://wodaonce.web.app/landing | Bilingual introduction & interactive ONCE Object Graph |

---

## Adopt AYA° on Any Website or Phone in 10 Seconds

Drop **one zero-dependency, CORS-enabled script tag** into any HTML page, mobile web app (PWA), React, Vue, Svelte, or Next.js project — **no build step, no API key, no central account required**:

```html
<script src="https://wodaonce.web.app/aya-sdk.js"></script>
<script type="module">
  // 1. Mint or load the user's quantum-secure sovereign AYA°DID locally on device
  const aya = await AYA.init();

  // 2. Define a living ONCE UCP 4.0 Object (Person, Organisation, NECO Node, or Protocol)
  const necoNode = AYA.defineObject({
    actorKind: 'org',
    title: 'Local NECO Solar Co-op',
    owner: aya.did,
    emits: ['neco:mint', 'energy:verified'],
    listens: ['citizen:join'],
  });

  // 3. Sign a verifiable cryptographic envelope directly in the browser (0 servers)
  const proof = await aya.sign('neco:join', necoNode);
  console.log('Sovereign DID:', aya.did);
  console.log('Verified:', proof.verified, 'SHA-512:', proof.digestSha512);
</script>
```

Try the standalone single-file example in [`examples/hello-aya.html`](./examples/hello-aya.html) — open it on any phone or desktop browser and run it immediately.

---

## Why `aya://` + `AYA°DID` Upgrades the World Wide Web

| Web Layer | Classic World Wide Web (HTTP/1–3) | AYA° Web4 Standard (`AYA-RFC-0001`) |
| :--- | :--- | :--- |
| **Addressing** | Location-bound URL (`https://server/file`) | Identity & Living Object URI (`aya://wodaonce.web.app/neco-currency`) |
| **Trust & Identity** | Central DNS + Certificate Authorities (CA) | Self-Certifying **`AYA°DID`** (`did:aya:pq1-…`, Zero CA) |
| **Cryptography** | Classical RSA / ECDSA (quantum-vulnerable) | **Hybrid `ML-KEM-1024` (FIPS 203) + `ML-DSA-87` (FIPS 204) + live Web Crypto `ECDSA P-384` + `SHA-512`** |
| **Execution** | Client → Central Server → Siloed Database | **Serverless Browser Superkernel + Offline Service Worker + P2P Mesh** |
| **Payload** | Static documents & isolated silos | **Living UCP 4.0 Objects** (People, Organisations, **NECO Currency**, **EUDI Wallet**) |
| **Collaboration** | Centralized Git platforms | **ONCE Forge 4.0** — SHA-256 object DAG + `.once-repo.json` + P2P sync |

---

## The Four Primitives of `AYA-RFC-0001`

Full specification: **[`AYA-RFC-0001.md`](./AYA-RFC-0001.md)**

1. **`aya://` Addressing** — Human-readable, identity-bound URIs (`aya://<authority|did:aya:pq1-...>/<ecosystem>/<object>`) resolved locally with offline Service Worker resilience.
2. **`AYA°DID` Quantum-Secure Identity** — W3C DID Core JSON-LD identity generated directly on every person's device (`public/schemas/aya-did-1.0.schema.json`).
3. **`ONCE UCP 4.0` Living Objects** — Minimal JSON contracts (`public/schemas/ucp-4.0.schema.json`) allowing citizens, cooperatives, startups, cities, and protocols to connect as one living organism.
4. **`ONCE Forge 4.0` Sovereign DAG** — Content-addressed SHA-256 version control, semantic UCP + line diffs, 4-agent Omni-Mind verification gate, and zero-server P2P sync.

---

## Public Open Schemas, AI Discovery & SDK

- **Universal Browser SDK:** [`public/aya-sdk.js`](./public/aya-sdk.js) → https://wodaonce.web.app/aya-sdk.js
- **AI Agent / LLM Index (`llms.txt`):** [`llms.txt`](./llms.txt) → https://wodaonce.web.app/llms.txt
- **Machine-Readable Discovery Manifest:** [`public/.well-known/aya.json`](./public/.well-known/aya.json) → https://wodaonce.web.app/.well-known/aya.json
- **UCP 4.0 Schema (Draft 2020-12):** [`public/schemas/ucp-4.0.schema.json`](./public/schemas/ucp-4.0.schema.json) → https://wodaonce.web.app/schemas/ucp-4.0.schema.json
- **`AYA°DID` 1.0 Schema (Draft 2020-12):** [`public/schemas/aya-did-1.0.schema.json`](./public/schemas/aya-did-1.0.schema.json) → https://wodaonce.web.app/schemas/aya-did-1.0.schema.json

---

## Run Locally (Self-Host Anywhere)

```bash
git clone https://github.com/HPGHuber/aya.git
cd aya
npm install
npm start
```

Open `http://localhost:3000` for **WODA 4.0**, `http://localhost:3000/standard` for the **AYA° Global Open Standard Portal**, or host `public/` directly on any static host, IPFS, CDN, or local phone server.

---

## Repository Structure

```text
aya/
├── AYA-RFC-0001.md                     # Formal Open Standard Specification
├── CONTRIBUTING.md                     # How people, devs & orgs can contribute
├── LICENSE                             # MIT Open License (zero lock-in)
├── examples/
│   └── hello-aya.html                  # 1-file copy-paste demo for any browser/phone
├── public/
│   ├── aya-sdk.js                      # Universal zero-dependency CORS-open SDK
│   ├── schemas/
│   │   ├── ucp-4.0.schema.json         # ONCE UCP 4.0 JSON Schema
│   │   └── aya-did-1.0.schema.json     # AYA°DID 1.0 PQ-Hybrid JSON Schema
│   ├── standard.html                   # Global Open Standard Portal (/standard)
│   ├── index.html                      # WODA 4.0 Living Organism IDE + AYA:// + ONCE Forge
│   ├── landing.html                    # Bilingual Overview Landing Page (/landing)
│   ├── sw.js                           # Serverless Offline Service Worker
│   ├── css/                            # Obsidian Slate & Cerulean Studio stylesheets
│   └── js/                             # ONCE Kernel, Organism Studio, Omni-Mind, Forge & AYA engines
├── server.js                           # Lightweight Express host for local/self-hosted deployments
└── firebase.json                       # Static hosting routes, CORS headers & redirects
```

---

## The Global Uniting Charter

1. **Human Sovereignty First.** Every person controls their own `AYA°DID`, credentials, and value — never rented from a tech monopoly.
2. **Quantum-Safe by Default.** Post-quantum hybrid cryptography belongs in the base protocol for everyone, not behind an enterprise paywall.
3. **Serverless & Offline Resilient.** Living ecosystems run directly on every person's browser and phone and sync peer-to-peer even when central clouds fail.
4. **People & Organisations as Equals.** Citizens, NECO communities, EUDI issuers, cooperatives, developers, and institutions build side-by-side in one shared organism.
5. **Open Standard, Zero Lock-In.** MIT-licensed, human-readable JSON & open schemas — free to implement in JavaScript, Rust, Go, Swift, Kotlin, Python, or any future runtime.

---

*Built with care for humanity — open forever under the [MIT License](./LICENSE).*
