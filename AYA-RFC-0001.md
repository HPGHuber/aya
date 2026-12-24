# AYA-RFC-0001: The AYA° Quantum-Secure Serverless Web4 Standard

- **Status:** Open Living Standard (v1.0.0)
- **Canonical Portal:** https://wodaonce.web.app/standard
- **Canonical Repository:** https://github.com/HPGHuber/aya
- **License:** MIT / Public Open Specification
- **Schemas:**
  - `https://wodaonce.web.app/schemas/ucp-4.0.schema.json`
  - `https://wodaonce.web.app/schemas/aya-did-1.0.schema.json`

---

## Abstract

`AYA-RFC-0001` defines an open, minimal, zero-lock-in protocol stack upgrading the classic client-server World Wide Web (`http://` / `https://`) into a **quantum-secure, serverless, object-native Web4 commons**. It unites four interoperable primitives:

1. **`aya://` Addressing** — identity- and object-native URIs resolved directly on user devices.
2. **`AYA°DID` 1.0** — W3C DID Core compliant, post-quantum hybrid decentralized identifiers.
3. **`ONCE UCP 4.0`** — lightweight living object contracts allowing people, organisations, currencies (such as **NECO**), and identity wallets (such as **EUDI Wallet**) to compose seamlessly.
4. **`ONCE Forge 4.0`** — decentralized, content-addressed SHA-256 DAG collaboration without central Git silos.

---

## §1. `aya://` Addressing Grammar

An AYA URI addresses a living ecosystem, actor, or UCP object independent of any centralized server:

```abnf
aya-uri    = ( "aya://" / "web+aya://" ) authority [ "/" ecosystem [ "/" object ] ] [ "?" query ]
authority  = domain-name / aya-did
aya-did    = "did:aya:pq1-" 20*64HEXDIG
ecosystem  = 1*( ALPHA / DIGIT / "-" / "_" )
object     = 1*( ALPHA / DIGIT / "-" / "_" / "." )
```

### Canonical Examples
- `aya://wodaonce.web.app/neco-currency` — NECO World Currency Organism
- `aya://wodaonce.web.app/eudi-wallet` — Sovereign EUDI Wallet Ecosystem
- `aya://did:aya:pq1-9f8e7d6c5b4a32109876543210ab/commons/solar-coop` — Direct self-certifying DID ecosystem

### Serverless Resolution Pipeline
Conformant runtimes MUST resolve an `aya://` URI through four verifiable stages:
1. **URI Parse & Normalization** (`aya://` or browser `web+aya://` handler).
2. **Local Cache / Offline Service Worker Lookup** (zero origin server required once cached).
3. **Cryptographic Verification** against the publisher's `AYA°DID` document and `SHA-512` payload digest.
4. **Living Object Hydration** into the ONCE 4.0 reactive event bus.

---

## §2. `AYA°DID` 1.0 — Quantum-Secure Decentralized Identity

Every human, phone, browser, developer, or organisation generates a sovereign `AYA°DID` locally with zero central registration:

```text
did:aya:pq1-<28-hex-sha512-fingerprint>
```

### Cryptographic Profile (Hybrid Classical + Post-Quantum)
To protect identities against both present attacks and *Harvest-Now-Decrypt-Later* quantum adversaries, `AYA°DID` 1.0 mandates a hybrid cryptographic profile:
- **Live Browser Signing:** `ECDSA P-384` (Web Crypto API) with `SHA-512` (256-bit post-quantum collision resistance under Grover's algorithm).
- **Post-Quantum Signature Profile:** NIST FIPS 204 **`ML-DSA-87`** (`Dilithium5` hybrid envelope binding).
- **Post-Quantum Key Encapsulation Profile:** NIST FIPS 203 **`ML-KEM-1024`** (`Kyber-1024` hybrid transport key profile).

Every conformant `AYA°DID` Document MUST validate against [`public/schemas/aya-did-1.0.schema.json`](./public/schemas/aya-did-1.0.schema.json) and follow W3C DID Core (`https://www.w3.org/ns/did/v1`).

---

## §3. `ONCE UCP 4.0` — Living Web4 Objects

Every participant in an ecosystem — whether a **Person** (`actorKind: "person"`), **Organisation** (`actorKind: "org"`), or **Protocol** (`actorKind: "protocol"`) — publishes a human-readable UCP 4.0 JSON contract:

```json
{
  "$schema": "https://wodaonce.web.app/schemas/ucp-4.0.schema.json",
  "ucp": "4.0",
  "id": "org.neco.SolarReserve",
  "title": "Alpine Solar NECO Reserve",
  "actorKind": "org",
  "owner": "did:aya:pq1-9f8e7d6c5b4a32109876543210ab",
  "emits": ["neco:mint", "reserve:audited"],
  "listens": ["citizen:deposit", "coop:kwh-verified"],
  "binds": ["citizen.neco.Wallet"],
  "properties": {
    "backingKwh": 124500,
    "verified": true
  }
}
```

Conformant objects MUST validate against [`public/schemas/ucp-4.0.schema.json`](./public/schemas/ucp-4.0.schema.json).

---

## §4. `ONCE Forge 4.0` — Sovereign Version Control DAG

To liberate software and open standards from centralized platform monopolies:
- Every workspace snapshot is hashed with **`SHA-256`** into an immutable Directed Acyclic Graph (DAG).
- Commits and merges carry `AYA°DID` authorship signatures.
- Repositories export/import as portable `.once-repo.json` bundles and synchronize peer-to-peer across browser tabs, local networks, or relay meshes.

---

## §5. Universal Drop-In SDK (`aya-sdk.js`)

Any website or mobile PWA can become `AYA° 4.0 Conformant` in three lines:

```html
<script src="https://wodaonce.web.app/aya-sdk.js"></script>
<script type="module">
  const aya = await AYA.init();
  const obj = AYA.defineObject({ actorKind: 'person', title: 'Sovereign Citizen' });
  const envelope = await aya.sign('aya:hello', obj);
</script>
```

---

## §6. Global Uniting Charter

1. **Human Sovereignty First** — No gatekeepers, no rented identities.
2. **Quantum-Safe by Default** — Post-quantum hybrid resilience for everyone on Earth.
3. **Serverless & Offline Resilient** — Works on any phone or browser, even offline.
4. **People & Organisations as Equals** — Citizens, NECO communities, EUDI wallets, startups, and institutions co-create in one organism.
5. **Open Forever, Zero Lock-In** — Freely implementable in any programming language under the MIT License.
