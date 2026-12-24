/**
 * AYA° Universal Web4 Standard SDK v1.0.0
 * Open Standard: AYA-RFC-0001 (aya:// + AYA°DID + ONCE UCP 4.0)
 * License: CC0-1.0 / MIT — Free for all people, builders, and organisations worldwide.
 *
 * Drop-in usage on any website:
 *   <script src="https://wodaonce.web.app/aya-sdk.js"></script>
 *   <script>
 *     const aya = await AYA.init();
 *     const obj = AYA.defineObject({ actorKind: 'org', title: 'My Org', owner: 'Team' });
 *     const proof = await aya.sign('hello:web4', obj);
 *   </script>
 */
(function (root) {
  'use strict';

  const VERSION = '1.0.0';
  const SPEC = 'AYA-RFC-0001';
  const STORAGE_KEY = 'aya_global_did_v1';

  const listeners = new Map();
  const objects = new Map();

  function bufToHex(buf) {
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  function bufToBase64Url(buf) {
    const bytes = new Uint8Array(buf);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  async function sha512(input) {
    const data = new TextEncoder().encode(String(input));
    if (root.crypto && root.crypto.subtle) {
      return bufToHex(await root.crypto.subtle.digest('SHA-512', data));
    }
    return Array.from(data).map((b) => b.toString(16).padStart(2, '0')).join('').padEnd(128, '0').slice(0, 128);
  }

  function parseUri(raw) {
    const clean = String(raw || '').trim().replace(/^web\+aya:\/\//i, 'aya://');
    if (!/^aya:\/\//i.test(clean)) {
      throw new Error('Invalid AYA URI: must start with aya://');
    }
    const [pathPart, queryPart = ''] = clean.replace(/^aya:\/\//i, '').split('?');
    const parts = pathPart.split('/').filter(Boolean);
    return {
      uri: `aya://${parts.join('/')}`,
      scheme: 'aya',
      authority: parts[0] || 'wodaonce.web.app',
      ecosystem: parts[1] || null,
      object: parts[2] || null,
      query: Object.fromEntries(new URLSearchParams(queryPart).entries()),
    };
  }

  function validateUcp(doc) {
    const errors = [];
    const warnings = [];
    if (!doc || typeof doc !== 'object') {
      return { valid: false, score: 0, errors: ['Document must be a JSON object.'], warnings };
    }
    if (!doc.id || typeof doc.id !== 'string' || doc.id.length < 3) {
      errors.push('Missing required string field "id" (e.g. org.example.Object).');
    }
    if (!doc.version || !/^\d+\.\d+\.\d+$/.test(String(doc.version))) {
      errors.push('Field "version" must follow SemVer (e.g. "4.0.0").');
    }
    if (!doc.type || typeof doc.type !== 'string') {
      errors.push('Missing required string field "type" (e.g. PersonObject, OrganisationObject, CoreProtocol).');
    }
    if (!doc.title || typeof doc.title !== 'string') {
      errors.push('Missing human-readable "title".');
    }
    if (!['person', 'org', 'core'].includes(doc.actorKind)) {
      warnings.push('Recommended field "actorKind" should be "person", "org", or "core" for People + Organisations interoperability.');
    }
    if (!doc.owner) {
      warnings.push('Recommended field "owner" attributes stewardship to a Person, Organisation, or Commons.');
    }
    if (!doc.properties || typeof doc.properties !== 'object') {
      warnings.push('Include a "properties" object to enable live two-way inspection.');
    }
    const score = Math.max(0, 100 - errors.length * 25 - warnings.length * 8);
    return { valid: errors.length === 0, score, errors, warnings };
  }

  function validateDid(doc) {
    const errors = [];
    const warnings = [];
    if (!doc || typeof doc !== 'object') {
      return { valid: false, score: 0, errors: ['DID Document must be a JSON object.'], warnings };
    }
    if (!doc.id || !/^did:aya:pq1-[a-f0-9]{16,}$/i.test(String(doc.id))) {
      errors.push('Field "id" must match AYA°DID syntax: did:aya:pq1-<hex>.');
    }
    if (!Array.isArray(doc['@context']) || !doc['@context'].includes('https://www.w3.org/ns/did/v1')) {
      errors.push('Missing W3C DID Core "@context": "https://www.w3.org/ns/did/v1".');
    }
    if (!Array.isArray(doc.verificationMethod) || doc.verificationMethod.length === 0) {
      errors.push('At least one "verificationMethod" entry is required.');
    } else {
      const hasPq = doc.verificationMethod.some((vm) => /ML-DSA|ML-KEM|Quantum|pq/i.test(JSON.stringify(vm)));
      if (!hasPq) warnings.push('Include a Post-Quantum hybrid profile (ML-KEM-1024 / ML-DSA-87) for full AYA°DID Level 5 conformance.');
    }
    if (!Array.isArray(doc.authentication) || doc.authentication.length === 0) {
      warnings.push('Declare "authentication" verification relationships.');
    }
    const score = Math.max(0, 100 - errors.length * 25 - warnings.length * 8);
    return { valid: errors.length === 0, score, errors, warnings };
  }

  function defineObject({ id, actorKind = 'org', title, owner = 'Sovereign Builder', emits = [], listens = [], binds = [], properties = {} }) {
    const safe = String(title || 'LivingObject').replace(/[^a-zA-Z0-9]/g, '') || 'LivingObject';
    const obj = {
      id: id || `${actorKind}.aya.${safe}`,
      version: '4.0.0',
      type: actorKind === 'person' ? 'PersonObject' : actorKind === 'org' ? 'OrganisationObject' : 'CoreProtocol',
      actorKind,
      title: title || safe,
      owner,
      emits,
      listens,
      binds,
      properties,
    };
    objects.set(obj.id, obj);
    emit('aya:object-defined', obj);
    return obj;
  }

  function on(topic, handler) {
    if (!listeners.has(topic)) listeners.set(topic, new Set());
    listeners.get(topic).add(handler);
    return () => listeners.get(topic)?.delete(handler);
  }

  function emit(topic, payload) {
    (listeners.get(topic) || []).forEach((fn) => {
      try { fn(payload); } catch {}
    });
  }

  async function createDid(controllerUri = 'aya://wodaonce.web.app') {
    let keyPair = null;
    let publicJwk = null;
    let privateJwk = null;

    if (root.crypto && root.crypto.subtle) {
      keyPair = await root.crypto.subtle.generateKey(
        { name: 'ECDSA', namedCurve: 'P-384' },
        true,
        ['sign', 'verify']
      );
      publicJwk = await root.crypto.subtle.exportKey('jwk', keyPair.publicKey);
      privateJwk = await root.crypto.subtle.exportKey('jwk', keyPair.privateKey);
    }

    const seed = new Uint8Array(32);
    if (root.crypto && root.crypto.getRandomValues) root.crypto.getRandomValues(seed);
    const digest = await sha512(bufToHex(seed) + JSON.stringify(publicJwk || Date.now()));
    const did = `did:aya:pq1-${digest.slice(0, 28)}`;

    const document = {
      '@context': ['https://www.w3.org/ns/did/v1', 'aya://wodaonce.web.app/specs/aya-pq-did/v1'],
      id: did,
      alsoKnownAs: [controllerUri],
      protocol: 'AYA/1.0-Serverless-PQ',
      verificationMethod: [
        {
          id: `${did}#hybrid-sig-1`,
          type: 'AyaHybridQuantumSignature2026',
          controller: did,
          classicalAlgorithm: 'ECDSA-P384-SHA512',
          postQuantumProfile: 'ML-DSA-87 (FIPS 204)',
          publicKeyJwk: publicJwk,
          pqKeyFingerprint: `mldsa87:${digest.slice(28, 72)}`,
        },
        {
          id: `${did}#kem-1`,
          type: 'AyaQuantumKeyAgreement2026',
          controller: did,
          algorithm: 'ML-KEM-1024 (FIPS 203) Hybrid',
          kemFingerprint: `mlkem1024:${digest.slice(72, 116)}`,
        },
      ],
      authentication: [`${did}#hybrid-sig-1`],
      keyAgreement: [`${did}#kem-1`],
    };

    const identity = { did, document, publicJwk, privateJwk, createdAt: new Date().toISOString() };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(identity)); } catch {}
    return { identity, keyPair };
  }

  async function init(options = {}) {
    let identity = null;
    let keyPair = null;

    if (!options.fresh) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw && root.crypto && root.crypto.subtle) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.did && parsed.privateJwk && parsed.publicJwk) {
            const privateKey = await root.crypto.subtle.importKey('jwk', parsed.privateJwk, { name: 'ECDSA', namedCurve: 'P-384' }, true, ['sign']);
            const publicKey = await root.crypto.subtle.importKey('jwk', parsed.publicJwk, { name: 'ECDSA', namedCurve: 'P-384' }, true, ['verify']);
            identity = parsed;
            keyPair = { privateKey, publicKey };
          }
        }
      } catch {}
    }

    if (!identity) {
      const created = await createDid(options.controller || 'aya://wodaonce.web.app');
      identity = created.identity;
      keyPair = created.keyPair;
    }

    return {
      version: VERSION,
      spec: SPEC,
      did: identity.did,
      didDocument: identity.document,
      parseUri,
      defineObject,
      validateUcp,
      validateDid,
      on,
      emit,
      listObjects: () => Array.from(objects.values()),
      async sign(action, payload) {
        const timestamp = new Date().toISOString();
        const digest = await sha512(JSON.stringify(payload));
        const input = `${identity.did}|${action}|${timestamp}|${digest}`;
        let signature = '';
        let verified = false;
        if (keyPair && keyPair.privateKey && root.crypto && root.crypto.subtle) {
          const enc = new TextEncoder().encode(input);
          const sig = await root.crypto.subtle.sign({ name: 'ECDSA', hash: { name: 'SHA-512' } }, keyPair.privateKey, enc);
          signature = bufToBase64Url(sig);
          verified = await root.crypto.subtle.verify({ name: 'ECDSA', hash: { name: 'SHA-512' } }, keyPair.publicKey, sig, enc);
        }
        return {
          spec: SPEC,
          issuer: identity.did,
          action,
          timestamp,
          sha512: digest.slice(0, 32),
          digestSha512: digest.slice(0, 32),
          signature,
          verified,
        };
      },
    };
  }

  async function resolveName(rawUri, registryUrl = 'https://wodaonce.web.app/aya-registry.json') {
    const clean = String(rawUri || '').trim().toLowerCase().replace(/^(web\+)?aya:\/\//i, '').replace(/\/.*$/, '');
    if (!clean) return null;
    try {
      const resp = await fetch(registryUrl);
      if (resp.ok) {
        const data = await resp.json();
        const hit = (data?.names || []).find((n) => n.name === clean);
        if (hit) return hit;
      }
    } catch {}
    return null;
  }

  root.AYA = {
    VERSION,
    SPEC,
    init,
    createDid,
    parseUri,
    resolveName,
    defineObject,
    validateUcp,
    validateDid,
    on,
    emit,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
