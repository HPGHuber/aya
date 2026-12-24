/**
 * WODA 4.0 Syntax Highlighter, Language Detector & Client-Side Static Verifier
 */

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function detectLanguage(filename = '') {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.ucp.json')) return { id: 'ucp', label: 'ONCE UCP', badge: 'UCP', cls: 'ext-ucp' };
  if (lower.endsWith('.json')) return { id: 'json', label: 'JSON', badge: 'JSON', cls: 'ext-json' };
  if (lower.endsWith('.html') || lower.endsWith('.htm')) return { id: 'html', label: 'HTML5', badge: 'HTML', cls: 'ext-html' };
  if (lower.endsWith('.css')) return { id: 'css', label: 'CSS3', badge: 'CSS', cls: 'ext-css' };
  return { id: 'js', label: 'JavaScript', badge: 'JS', cls: 'ext-js' };
}

export function highlightCode(code, filename = '') {
  const lang = detectLanguage(filename).id;
  const src = String(code || '');

  if (lang === 'html') {
    return escapeHtml(src)
      .replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="tok-com">$1</span>')
      .replace(/(&lt;\/?[a-zA-Z0-9-]+)([\s\S]*?)(\/?&gt;)/g, (_m, open, attrs, close) => {
        const coloredAttrs = attrs.replace(
          /([a-zA-Z0-9:-]+)(=)("[^"]*"|'[^']*')/g,
          '<span class="tok-attr">$1</span>$2<span class="tok-str">$3</span>'
        );
        return `<span class="tok-tag">${open}</span>${coloredAttrs}<span class="tok-tag">${close}</span>`;
      });
  }

  if (lang === 'css') {
    return escapeHtml(src)
      .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="tok-com">$1</span>')
      .replace(/([a-zA-Z-]+)(\s*:)/g, '<span class="tok-attr">$1</span>$2')
      .replace(/(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|%|ms|s)?\b)/g, '<span class="tok-num">$1</span>');
  }

  if (lang === 'json' || lang === 'ucp') {
    return escapeHtml(src)
      .replace(/("(?:\\.|[^"\\])*")(\s*:)/g, '<span class="tok-attr">$1</span>$2')
      .replace(/:\s*("(?:\\.|[^"\\])*")/g, ': <span class="tok-str">$1</span>')
      .replace(/\b(true|false|null)\b/g, '<span class="tok-kw">$1</span>')
      .replace(/\b(-?\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
  }

  // JavaScript single-pass tokenizer (safe against HTML collisions)
  const tokenRe = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:const|let|var|function|return|if|else|for|of|in|while|class|new|import|export|from|async|await|try|catch|true|false|null|undefined|this|window|document)\b|\b\d+(?:\.\d+)?\b|\b([A-Za-z_$][\w$]*)(?=\s*\())/g;

  let out = '';
  let last = 0;
  let match;
  while ((match = tokenRe.exec(src)) !== null) {
    out += escapeHtml(src.slice(last, match.index));
    const tok = match[0];
    if (tok.startsWith('//') || tok.startsWith('/*')) {
      out += `<span class="tok-com">${escapeHtml(tok)}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) {
      out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
    } else if (/^\d/.test(tok)) {
      out += `<span class="tok-num">${escapeHtml(tok)}</span>`;
    } else if (match[2]) {
      out += `<span class="tok-fn">${escapeHtml(tok)}</span>`;
    } else {
      out += `<span class="tok-kw">${escapeHtml(tok)}</span>`;
    }
    last = tokenRe.lastIndex;
  }
  out += escapeHtml(src.slice(last));
  return out;
}

/**
 * Fast client-side fallback static analyzer (mirrors server.js /api/analyze)
 */
export function analyzeFilesLocally(files) {
  const diagnostics = [];
  let totalLines = 0;
  let componentCount = 0;

  for (const [filename, content] of Object.entries(files || {})) {
    if (typeof content !== 'string') continue;
    const lines = content.split('\n');
    totalLines += lines.length;

    if (filename.endsWith('.json') || filename.endsWith('.ucp.json')) {
      if (filename.endsWith('.ucp.json')) componentCount++;
      try {
        const parsed = JSON.parse(content);
        if (filename.endsWith('.ucp.json') && (!parsed.id || !parsed.type)) {
          diagnostics.push({
            file: filename,
            line: 1,
            severity: 'warning',
            rule: 'ucp/schema',
            message: 'UCP manifest should declare "id" and "type".',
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
    } else if (filename.endsWith('.js')) {
      try {
        const stripped = content
          .replace(/^\s*import\s+.*$/gm, '')
          .replace(/^\s*export\s+(default\s+)?/gm, '');
        // eslint-disable-next-line no-new-func
        new Function(stripped);
      } catch (err) {
        diagnostics.push({
          file: filename,
          line: 1,
          severity: 'error',
          rule: 'js/syntax',
          message: err.message,
        });
      }
      if (/\beval\s*\(/.test(content)) {
        diagnostics.push({
          file: filename,
          line: 1,
          severity: 'warning',
          rule: 'security/no-eval',
          message: 'Avoid eval(); use ONCE reactive bindings instead.',
        });
      }
    } else if (filename.endsWith('.html')) {
      if (!/<!doctype html>/i.test(content)) {
        diagnostics.push({
          file: filename,
          line: 1,
          severity: 'info',
          rule: 'html/doctype',
          message: 'Add <!DOCTYPE html> for standards-mode rendering.',
        });
      }
    }
  }

  const errors = diagnostics.filter((d) => d.severity === 'error').length;
  const warnings = diagnostics.filter((d) => d.severity === 'warning').length;
  const score = Math.max(0, 100 - errors * 25 - warnings * 8 - (diagnostics.length - errors - warnings) * 2);

  return {
    score,
    totalFiles: Object.keys(files || {}).length,
    totalLines,
    componentCount,
    diagnostics,
  };
}
