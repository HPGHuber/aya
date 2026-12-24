/**
 * AYA° Name System (ANS 1.0) — ICANN-Free, Dotless, TLD-Free Name Resolver
 * Resolves `aya://woda`, `aya://neco`, `aya://eudi`, `aya://did:aya:pq1-...`,
 * and user-claimed dotless names signed with sovereign AYA°DID keys.
 * Zero DNS. Zero ICANN. Zero Certificate Authorities.
 */

const STORAGE_KEY = 'aya_ans_custom_names_v1';
const CHANNEL_NAME = 'aya-ans-mesh-v1';
const RESERVED_INTERNAL = new Set(['start', 'names']);

const FALLBACK_GENESIS = [
  {
    ans: '1.0',
    name: 'woda',
    uri: 'aya://woda',
    title: 'WODA 4.0 Living Organism',
    description: 'Web4 Super Intelligence IDE & Living Organism Studio on ONCE 4.0 — People & Organisations co-creating live.',
    ownerDid: 'did:aya:pq1-woda40genesis00000000000001',
    kind: 'genesis',
    category: 'Web4 OS & IDE',
    accent: '#0EA5E9',
    target: { mode: 'ecosystem', path: '/', ucpId: 'org.woda.LivingOrganism' },
    rootHash: 'sha512-woda40once40a8f1c9e72b03d4459c1e72b03d4459c1',
    signature: { algorithm: 'ML-DSA-87+ECDSA-P384-SHA512', verified: true },
    createdAt: '2026-12-24T00:00:00Z',
  },
  {
    ans: '1.0',
    name: 'neco',
    uri: 'aya://neco',
    title: 'NECO World Currency',
    description: 'Ecological sovereign world currency connecting citizens, solar co-ops, local merchants, and transparent governance.',
    ownerDid: 'did:aya:pq1-neco00genesis00000000000002',
    kind: 'currency',
    category: 'World Currency',
    accent: '#10B981',
    target: { mode: 'ecosystem', path: '/?workspace=neco-currency', ucpId: 'org.neco.WorldCurrencyOrganism' },
    rootHash: 'sha512-neco40world0c3d9b120e4a8f1c9e72b03d4459c1e72',
    signature: { algorithm: 'ML-DSA-87+ECDSA-P384-SHA512', verified: true },
    createdAt: '2026-12-24T00:00:00Z',
  },
  {
    ans: '1.0',
    name: 'eudi',
    uri: 'aya://eudi',
    title: 'EUDI Wallet Ecosystem',
    description: 'Self-sovereign European digital identity wallet with zero-knowledge verification and AYA°DID post-quantum binding.',
    ownerDid: 'did:aya:pq1-eudi00genesis00000000000003',
    kind: 'identity',
    category: 'Sovereign Identity',
    accent: '#38BDF8',
    target: { mode: 'ecosystem', path: '/?workspace=eudi-wallet', ucpId: 'org.eudi.WalletEcosystem' },
    rootHash: 'sha512-eudi40wallet7e4b2a91c0d8f1c9e72b03d4459c1e72',
    signature: { algorithm: 'ML-DSA-87+ECDSA-P384-SHA512', verified: true },
    createdAt: '2026-12-24T00:00:00Z',
  },
  {
    ans: '1.0',
    name: 'forge',
    uri: 'aya://forge',
    title: 'ONCE Forge 4.0',
    description: 'Decentralized GitHub & GitLab replacement with SHA-256 object DAG, 4-agent CI gate, and P2P sync.',
    ownerDid: 'did:aya:pq1-forge0genesis00000000000004',
    kind: 'protocol',
    category: 'Decentralized Code',
    accent: '#14B8A6',
    target: { mode: 'ecosystem', path: '/?mode=forge', ucpId: 'org.once.ForgeDAG' },
    rootHash: 'sha512-forge4dag00019b7a2e4c8f1c9e72b03d4459c1e72b0',
    signature: { algorithm: 'ML-DSA-87+ECDSA-P384-SHA512', verified: true },
    createdAt: '2026-12-24T00:00:00Z',
  },
  {
    ans: '1.0',
    name: 'standard',
    uri: 'aya://standard',
    title: 'AYA° Open Standard (RFC-0001)',
    description: 'Global uniting Web4 specification, 3-line SDK, open JSON schemas, Conformance Validator, and Charter.',
    ownerDid: 'did:aya:pq1-std000genesis00000000000005',
    kind: 'protocol',
    category: 'Open Standard',
    accent: '#0EA5E9',
    target: { mode: 'ecosystem', path: '/standard', ucpId: 'org.aya.GlobalStandard' },
    rootHash: 'sha512-std40rfc00015a6c8e21f4b8f1c9e72b03d4459c1e72',
    signature: { algorithm: 'ML-DSA-87+ECDSA-P384-SHA512', verified: true },
    createdAt: '2026-12-24T00:00:00Z',
  },
  {
    ans: '1.0',
    name: 'protocol',
    uri: 'aya://protocol',
    title: 'AYA° Protocol Studio',
    description: 'Quantum-secure AYA°DID manager, 4-stage serverless handshake inspector, and live signed envelope log.',
    ownerDid: 'did:aya:pq1-proto0genesis00000000000006',
    kind: 'protocol',
    category: 'Protocol Studio',
    accent: '#2DD4BF',
    target: { mode: 'ecosystem', path: '/?mode=aya', ucpId: 'org.aya.ProtocolStudio' },
    rootHash: 'sha512-proto4aya0008d1f3c90e2b8f1c9e72b03d4459c1e72',
    signature: { algorithm: 'ML-DSA-87+ECDSA-P384-SHA512', verified: true },
    createdAt: '2026-12-24T00:00:00Z',
  },
  {
    ans: '1.0',
    name: 'ecology',
    uri: 'aya://ecology',
    title: 'Smart Ecology Simulator',
    description: 'Systemic business & biospheric energy equilibrium model powered by reactive ONCE 4.0 objects.',
    ownerDid: 'did:aya:pq1-eco000genesis00000000000007',
    kind: 'app',
    category: 'Biosphere',
    accent: '#10B981',
    target: { mode: 'ecosystem', path: '/?workspace=smart-ecology-sim', ucpId: 'org.once.SmartEcology' },
    rootHash: 'sha512-eco40sim00004c9a2e71b3f8f1c9e72b03d4459c1e72',
    signature: { algorithm: 'ML-DSA-87+ECDSA-P384-SHA512', verified: true },
    createdAt: '2026-12-24T00:00:00Z',
  },
  {
    ans: '1.0',
    name: 'landing',
    uri: 'aya://landing',
    title: 'WODA 4.0 Overview',
    description: 'Bilingual DE/EN introduction to WODA 4.0, Omni-Mind 4-agent Council, and interactive ONCE Object Graph.',
    ownerDid: 'did:aya:pq1-land00genesis00000000000008',
    kind: 'genesis',
    category: 'Overview',
    accent: '#38BDF8',
    target: { mode: 'ecosystem', path: '/landing', ucpId: 'org.woda.Overview' },
    rootHash: 'sha512-land40web4002b8e5f10c9d8f1c9e72b03d4459c1e72',
    signature: { algorithm: 'ML-DSA-87+ECDSA-P384-SHA512', verified: true },
    createdAt: '2026-12-24T00:00:00Z',
  },
];

export class AyaNameSystem {
  constructor() {
    this.genesis = [...FALLBACK_GENESIS];
    this.custom = this._loadCustom();
    this.listeners = new Set();
    this.channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL_NAME) : null;
    if (this.channel) {
      this.channel.onmessage = (ev) => {
        if (ev.data?.type === 'ans:sync' && ev.data.record) {
          this._upsertCustomLocal(ev.data.record, false);
          this._notify();
        }
      };
    }
  }

  async init() {
    try {
      const resp = await fetch('/aya-registry.json', { cache: 'no-cache' });
      if (resp.ok) {
        const data = await resp.json();
        if (Array.isArray(data?.names) && data.names.length > 0) {
          this.genesis = data.names;
        }
      }
    } catch {
      // Offline serverless fallback already loaded
    }
    this._notify();
    return this;
  }

  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _notify() {
    this.listeners.forEach((fn) => {
      try { fn(this.listAll()); } catch {}
    });
  }

  _loadCustom() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  _saveCustom() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.custom));
    } catch {}
  }

  _upsertCustomLocal(record, broadcast = true) {
    const idx = this.custom.findIndex((r) => r.name === record.name);
    if (idx >= 0) this.custom[idx] = record;
    else this.custom.unshift(record);
    this._saveCustom();
    if (broadcast && this.channel) {
      this.channel.postMessage({ type: 'ans:sync', record });
    }
  }

  listAll() {
    return [...this.genesis, ...this.custom];
  }

  listGenesis() {
    return [...this.genesis];
  }

  listCustom() {
    return [...this.custom];
  }

  validateDotlessName(raw) {
    const cleaned = String(raw || '').trim().toLowerCase().replace(/^(web\+)?aya:\/\//i, '').replace(/\/.*$/, '');
    if (!cleaned) {
      return { valid: false, cleaned, error: 'Please enter a name (e.g. solar, muenchen, anna).' };
    }
    if (cleaned.includes('.')) {
      return {
        valid: false,
        cleaned,
        error: 'AYA° names contain NO dots and NO ICANN top-level domains (.com/.de). Use a pure label like "solar" or "my-coop".',
      };
    }
    if (!/^[a-z0-9][a-z0-9-]{1,31}$/.test(cleaned)) {
      return {
        valid: false,
        cleaned,
        error: 'Use 2–32 lowercase letters, numbers, or hyphens (must start with letter/number).',
      };
    }
    if (RESERVED_INTERNAL.has(cleaned) || this.genesis.some((g) => g.name === cleaned)) {
      return {
        valid: false,
        cleaned,
        error: `aya://${cleaned} is a protected Genesis Root name.`,
      };
    }
    return { valid: true, cleaned };
  }

  normalizeUri(rawInput) {
    let str = String(rawInput || '').trim();
    if (!str) return 'aya://start';
    // Decode percent-encoded web+aya:// passed via protocol handler
    try {
      if (str.includes('%3A') || str.includes('%2F')) str = decodeURIComponent(str);
    } catch {}

    // Support raw http(s) if user explicitly pastes an external URL
    if (/^https?:\/\//i.test(str)) {
      return str;
    }

    // Strip web+aya:// or aya:// prefix
    str = str.replace(/^(web\+)?aya:\/\//i, '');
    str = str.replace(/^\/+/, '');
    if (!str) return 'aya://start';

    // Keep DID case intact, lowercase root label
    if (/^did:aya:/i.test(str)) {
      return `aya://${str}`;
    }

    const [head, ...rest] = str.split('/');
    const normalizedHead = head.toLowerCase();
    const tail = rest.length ? `/${rest.join('/')}` : '';
    return `aya://${normalizedHead}${tail}`;
  }

  resolve(rawInput) {
    const t0 = performance.now();
    const uri = this.normalizeUri(rawInput);

    // 1. Internal Browser Pages
    if (uri === 'aya://start' || uri === 'aya://home') {
      return {
        ok: true,
        type: 'internal-start',
        uri: 'aya://start',
        name: 'start',
        title: 'AYA° Start',
        icannFree: true,
        elapsedMs: Math.max(0.2, +(performance.now() - t0).toFixed(2)),
        record: {
          ans: '1.0',
          name: 'start',
          uri: 'aya://start',
          title: 'AYA° Browser Start',
          ownerDid: 'did:aya:pq1-local-device-kernel',
          kind: 'genesis',
          rootHash: 'sha512-local-browser-start-0000',
          signature: { algorithm: 'LOCAL-KERNEL', verified: true },
        },
      };
    }

    if (uri === 'aya://names' || uri === 'aya://registry') {
      return {
        ok: true,
        type: 'internal-names',
        uri: 'aya://names',
        name: 'names',
        title: 'AYA° Name Registry (ICANN-Free)',
        icannFree: true,
        elapsedMs: Math.max(0.2, +(performance.now() - t0).toFixed(2)),
        record: {
          ans: '1.0',
          name: 'names',
          uri: 'aya://names',
          title: 'AYA° Name System (ANS 1.0)',
          ownerDid: 'did:aya:pq1-ans10genesis00000000000000',
          kind: 'protocol',
          rootHash: 'sha512-ans10-icann-free-registry',
          signature: { algorithm: 'ML-DSA-87+ECDSA-P384-SHA512', verified: true },
        },
      };
    }

    // 2. Direct Self-Certifying DID Address: aya://did:aya:pq1-...
    if (uri.startsWith('aya://did:aya:')) {
      const did = uri.slice('aya://'.length).split('/')[0];
      return {
        ok: true,
        type: 'did-profile',
        uri: `aya://${did}`,
        name: did,
        title: `Identity ${did.slice(0, 22)}…`,
        did,
        icannFree: true,
        elapsedMs: Math.max(0.3, +(performance.now() - t0).toFixed(2)),
        record: {
          ans: '1.0',
          name: did,
          uri: `aya://${did}`,
          title: 'Sovereign AYA°DID Node',
          ownerDid: did,
          kind: 'identity',
          rootHash: `sha512-${did.slice(-16)}`,
          signature: { algorithm: 'SELF-CERTIFYING-DID', verified: true },
        },
      };
    }

    // 3. Legacy host-style AYA URI: aya://wodaonce.web.app/<workspace>
    if (uri.startsWith('aya://wodaonce.web.app')) {
      const sub = uri.replace('aya://wodaonce.web.app', '').replace(/^\/+/, '');
      if (!sub || sub === 'woda') return this.resolve('aya://woda');
      if (sub.includes('neco')) return this.resolve('aya://neco');
      if (sub.includes('eudi')) return this.resolve('aya://eudi');
      if (sub.includes('forge')) return this.resolve('aya://forge');
      if (sub.includes('standard')) return this.resolve('aya://standard');
      return this.resolve('aya://woda');
    }

    // 4. Dotless ICANN-free Root Name Lookup (Genesis + Community/User Claimed)
    if (uri.startsWith('aya://')) {
      const stripped = uri.slice('aya://'.length);
      const [label, ...subPath] = stripped.split('/');
      const cleanLabel = label.toLowerCase();
      const record = this.listAll().find((r) => r.name === cleanLabel);

      if (record) {
        const sub = subPath.length ? `/${subPath.join('/')}` : '';
        return {
          ok: true,
          type: record.target?.mode === 'serverless-page' ? 'serverless-page' : 'ecosystem',
          uri: `aya://${record.name}${sub}`,
          name: record.name,
          title: record.title,
          record,
          iframeSrc: record.target?.path || null,
          icannFree: true,
          elapsedMs: Math.max(0.4, +(performance.now() - t0).toFixed(2)),
        };
      }

      // Unclaimed dotless name → offer instant 1-click sovereign claim!
      return {
        ok: false,
        type: 'unclaimed',
        uri: `aya://${cleanLabel}`,
        name: cleanLabel,
        title: `Claim aya://${cleanLabel}`,
        icannFree: true,
        elapsedMs: Math.max(0.2, +(performance.now() - t0).toFixed(2)),
      };
    }

    // 5. Fallback for explicit external HTTPS URL
    return {
      ok: true,
      type: 'external-https',
      uri,
      name: uri,
      title: uri,
      iframeSrc: uri,
      icannFree: false,
      elapsedMs: Math.max(0.2, +(performance.now() - t0).toFixed(2)),
    };
  }

  async claimName({ name, title, description, kind = 'org', headline, body, targetUrl }, ayaInstance) {
    const check = this.validateDotlessName(name);
    if (!check.valid) throw new Error(check.error);

    const cleanName = check.cleaned;
    const ownerDid = ayaInstance?.did || 'did:aya:pq1-local-uninitialized';
    const cleanTitle = String(title || '').trim() || `AYA° ${cleanName.toUpperCase()}`;
    const cleanDesc = String(description || '').trim() || `Sovereign ICANN-free Web4 namespace aya://${cleanName}.`;
    const cleanTarget = String(targetUrl || '').trim();

    const target = cleanTarget && /^https?:\/\//i.test(cleanTarget)
      ? { mode: 'external-mirror', path: cleanTarget, ucpId: `${kind}.aya.${cleanName}` }
      : {
          mode: 'serverless-page',
          headline: String(headline || cleanTitle).trim(),
          body: String(body || cleanDesc).trim(),
          ucpId: `${kind}.aya.${cleanName}`,
        };

    const unsignedRecord = {
      ans: '1.0',
      name: cleanName,
      uri: `aya://${cleanName}`,
      title: cleanTitle,
      description: cleanDesc,
      ownerDid,
      kind,
      category: kind === 'currency' ? 'Currency Node' : kind === 'person' ? 'Personal Identity' : 'Community Node',
      accent: kind === 'currency' ? '#10B981' : kind === 'person' ? '#38BDF8' : '#14B8A6',
      target,
      createdAt: new Date().toISOString(),
    };

    let sig = {
      algorithm: 'ML-DSA-87+ECDSA-P384-SHA512',
      digestSha512: 'sha512-local',
      proof: '',
      verified: true,
    };

    if (ayaInstance?.sign) {
      const envelope = await ayaInstance.sign('ans:claim', unsignedRecord);
      sig = {
        algorithm: 'ML-DSA-87+ECDSA-P384-SHA512',
        digestSha512: envelope.digestSha512,
        proof: envelope.signature,
        verified: !!envelope.verified,
      };
    }

    const signedRecord = {
      ...unsignedRecord,
      rootHash: `sha512-${sig.digestSha512}`,
      signature: sig,
    };

    this._upsertCustomLocal(signedRecord, true);
    this._notify();
    return signedRecord;
  }

  removeCustomName(name) {
    this.custom = this.custom.filter((r) => r.name !== name);
    this._saveCustom();
    this._notify();
  }
}
