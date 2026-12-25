import express from 'express';
import path from 'node:path';
import vm from 'node:vm';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const STORE_PATH = path.join(__dirname, '.woda-workspaces.json');

app.use(express.json({ limit: '5mb' }));
app.use(express.static(PUBLIC_DIR, { extensions: ['html'] }));

/**
 * Load persisted workspace snapshots safely from disk (fallback to in-memory map).
 */
let memoryWorkspaces = new Map();

async function loadWorkspaceStore() {
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      memoryWorkspaces = new Map(parsed.map((w) => [w.id, w]));
    }
  } catch {
    // Store not created yet; start cleanly.
  }
}

async function persistWorkspaceStore() {
  try {
    const list = Array.from(memoryWorkspaces.values());
    await fs.writeFile(STORE_PATH, JSON.stringify(list, null, 2), 'utf8');
  } catch {
    // Read-only filesystem fallback: keep in memory.
  }
}

await loadWorkspaceStore();

/**
 * Health and runtime capability check.
 */
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'online',
    engine: 'WODA 4.0 on ONCE 4.0',
    kernel: 'Superkernel v4.0.0',
    timestamp: new Date().toISOString(),
  });
});

/**
 * List saved workspaces.
 */
app.get('/api/workspaces', (_req, res) => {
  const items = Array.from(memoryWorkspaces.values())
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  res.json({ workspaces: items });
});

/**
 * Save or update a workspace snapshot.
 */
app.post('/api/workspaces', async (req, res) => {
  const { id, name, description, files } = req.body || {};
  if (!name || typeof name !== 'string' || !files || typeof files !== 'object') {
    return res.status(400).json({ error: 'Workspace name and files map are required.' });
  }
  const cleanId = (typeof id === 'string' && id.trim())
    ? id.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64)
    : `ws_${Date.now().toString(36)}`;
  const record = {
    id: cleanId,
    name: name.trim().slice(0, 100),
    description: typeof description === 'string' ? description.trim().slice(0, 300) : '',
    files,
    updatedAt: new Date().toISOString(),
  };
  memoryWorkspaces.set(cleanId, record);
  await persistWorkspaceStore();
  res.json({ workspace: record });
});

/**
 * Delete a saved workspace.
 */
app.delete('/api/workspaces/:id', async (req, res) => {
  const { id } = req.params;
  if (!memoryWorkspaces.has(id)) {
    return res.status(404).json({ error: 'Workspace not found.' });
  }
  memoryWorkspaces.delete(id);
  await persistWorkspaceStore();
  res.json({ deleted: id });
});

/**
 * Real static analysis & syntax verification engine for JS, JSON/UCP, CSS, and HTML.
 */
app.post('/api/analyze', (req, res) => {
  const { files } = req.body || {};
  if (!files || typeof files !== 'object') {
    return res.status(400).json({ error: 'Files object is required.' });
  }

  const diagnostics = [];
  let totalLines = 0;
  let componentCount = 0;

  for (const [filename, content] of Object.entries(files)) {
    if (typeof content !== 'string') continue;
    const lines = content.split('\n');
    totalLines += lines.length;

    if (filename.endsWith('.js') || filename.endsWith('.mjs')) {
      try {
        // Strip ES module import/export for syntax verification in vm.Script
        const checkable = content
          .replace(/^\s*import\s+.*$/gm, '')
          .replace(/^\s*export\s+(default\s+)?/gm, '');
        new vm.Script(checkable, { filename });
      } catch (err) {
        const match = err.stack?.match(/:(\d+)/);
        diagnostics.push({
          file: filename,
          line: match ? Number(match[1]) : 1,
          severity: 'error',
          rule: 'js/syntax',
          message: err.message,
        });
      }

      if (/\beval\s*\(/.test(content)) {
        diagnostics.push({
          file: filename,
          line: findLine(lines, /\beval\s*\(/),
          severity: 'warning',
          rule: 'security/no-eval',
          message: 'Avoid eval() inside Web4 components; use ONCE reactive bindings instead.',
        });
      }
      if (/document\.write\s*\(/.test(content)) {
        diagnostics.push({
          file: filename,
          line: findLine(lines, /document\.write\s*\(/),
          severity: 'warning',
          rule: 'perf/no-document-write',
          message: 'document.write blocks rendering; mount via DOM APIs or ONCE surface.',
        });
      }
    } else if (filename.endsWith('.json') || filename.endsWith('.ucp.json')) {
      if (filename.endsWith('.ucp.json')) componentCount++;
      try {
        const parsed = JSON.parse(content);
        if (filename.endsWith('.ucp.json') && (!parsed.id || !parsed.type)) {
          diagnostics.push({
            file: filename,
            line: 1,
            severity: 'warning',
            rule: 'ucp/schema',
            message: 'UCP component manifest should declare "id" and "type" properties.',
          });
        }
      } catch (err) {
        diagnostics.push({
          file: filename,
          line: 1,
          severity: 'error',
          rule: 'json/syntax',
          message: err.message,
        });
      }
    } else if (filename.endsWith('.html')) {
      if (!/<!doctype html>/i.test(content)) {
        diagnostics.push({
          file: filename,
          line: 1,
          severity: 'info',
          rule: 'html/doctype',
          message: 'Include <!DOCTYPE html> for standards-mode rendering.',
        });
      }
      if (!/<meta[^>]+viewport/i.test(content)) {
        diagnostics.push({
          file: filename,
          line: 1,
          severity: 'info',
          rule: 'a11y/viewport',
          message: 'Add a responsive viewport meta tag for mobile Web4 interoperability.',
        });
      }
    }
  }

  const errors = diagnostics.filter((d) => d.severity === 'error').length;
  const warnings = diagnostics.filter((d) => d.severity === 'warning').length;
  const score = Math.max(0, 100 - errors * 25 - warnings * 8 - (diagnostics.length - errors - warnings) * 2);

  res.json({
    score,
    totalFiles: Object.keys(files).length,
    totalLines,
    componentCount,
    diagnostics,
  });
});

function findLine(lines, regex) {
  const idx = lines.findIndex((l) => regex.test(l));
  return idx >= 0 ? idx + 1 : 1;
}

/**
 * Optional Live Frontier LLM Bridge for Omni-Mind Council.
 * Supports Gemini, OpenAI, Anthropic, xAI Grok, or any OpenAI-compatible API
 * using an ephemeral user-supplied API key in the request body (never logged or persisted).
 */
app.post('/api/ai/council', async (req, res) => {
  const { provider, model, apiKey, endpoint, prompt, mode, files, activeFile } = req.body || {};
  if (!apiKey || typeof apiKey !== 'string') {
    return res.status(400).json({ error: 'API key required for external frontier bridge.' });
  }
  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Prompt is required.' });
  }

  const fileContext = Object.entries(files || {})
    .slice(0, 12)
    .map(([name, code]) => `--- FILE: ${name} ---\n${String(code).slice(0, 4000)}`)
    .join('\n\n');

  const systemPrompt = `You are WODA Omni-Mind, the Web4 Super Intelligence inside WODA 4.0 IDE (running on ONCE 4.0).
You operate as a 4-agent Cognitive Council (Architect, Synthesizer, Verifier, Metamodeler).
Active file: ${activeFile || 'index.html'}. Mode: ${mode || 'council'}.
Respond ONLY with valid JSON matching this exact schema:
{
  "council": {
    "architect": "1 concise sentence of architectural intent",
    "synthesizer": "1 concise sentence of implementation strategy",
    "verifier": "1 concise sentence of validation & edge-case checks",
    "metamodeler": "1 concise sentence of UX / Web4 interoperability impact"
  },
  "summary": "Clear, helpful response explaining what was built or analyzed.",
  "operations": [
    { "action": "upsert", "path": "filename.ext", "content": "complete updated file content" }
  ]
}
If no file edits are requested (e.g. a pure question), return an empty "operations" array.`;

  const userMessage = `WORKSPACE FILES:\n${fileContext}\n\nUSER REQUEST:\n${prompt}`;

  try {
    let rawText = '';

    if (provider === 'gemini') {
      const targetModel = model || 'gemini-2.5-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userMessage }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.35 },
        }),
      });
      const data = await r.json();
      if (!r.ok) {
        return res.status(r.status).json({ error: data?.error?.message || 'Gemini API error' });
      }
      rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    } else if (provider === 'anthropic') {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: model || 'claude-sonnet-4-20250514',
          max_tokens: 4096,
          system: systemPrompt,
          messages: [{ role: 'user', content: userMessage }],
        }),
      });
      const data = await r.json();
      if (!r.ok) {
        return res.status(r.status).json({ error: data?.error?.message || 'Anthropic API error' });
      }
      rawText = data?.content?.[0]?.text || '';
    } else {
      // OpenAI, xAI Grok, or Custom OpenAI-compatible endpoint
      const baseUrl = provider === 'grok'
        ? 'https://api.x.ai/v1/chat/completions'
        : (provider === 'custom' && endpoint ? endpoint : 'https://api.openai.com/v1/chat/completions');
      const targetModel = model || (provider === 'grok' ? 'grok-3-mini' : 'gpt-4.1-mini');
      const r = await fetch(baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: targetModel,
          temperature: 0.35,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userMessage },
          ],
        }),
      });
      const data = await r.json();
      if (!r.ok) {
        return res.status(r.status).json({ error: data?.error?.message || 'LLM API error' });
      }
      rawText = data?.choices?.[0]?.message?.content || '';
    }

    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.json({
        council: {
          architect: 'Analyzed live workspace structure via external model.',
          synthesizer: 'Synthesized direct advisory response.',
          verifier: 'Validated response integrity.',
          metamodeler: 'Evaluated Web4 system alignment.',
        },
        summary: rawText.trim() || 'Response received.',
        operations: [],
      });
    }

    const parsed = JSON.parse(jsonMatch[0]);
    return res.json(parsed);
  } catch (err) {
    return res.status(502).json({ error: `Bridge request failed: ${err.message}` });
  }
});

// Clean routes for AYA PROTOCOL Landing (/browser), Live AYA° Browser PWA (/aya), Global Open Standard, and Landing
app.get(['/browser', '/BROWSER', '/aya-protocol'], (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'browser.html'));
});
app.get(['/aya', '/AYA'], (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'aya.html'));
});
app.get(['/film', '/FILM', '/video', '/VIDEO'], (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'film.html'));
});
app.get(['/standard', '/STANDARD', '/rfc', '/spec'], (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'standard.html'));
});
app.get(['/landing', '/LANDING'], (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'landing.html'));
});

// Fallback to IDE shell
app.get('*', (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`WODA 4.0 Web4 IDE listening at http://localhost:${PORT}`);
});
