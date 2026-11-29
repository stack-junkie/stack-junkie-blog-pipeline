import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const DOUBLE_ESCAPES = { n: '\n', t: '\t', r: '\r', '"': '"', '\\': '\\', '/': '/', 0: '\0' };

function splitFrontmatter(text) {
  const m = text.replace(/^﻿/, '').match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  return m ? { block: m[1], body: text.replace(/^﻿/, '').slice(m[0].length) } : { block: null, body: text };
}

/** Remove a leading YAML frontmatter block, if any, and return the body. */
export function stripFrontmatter(text) {
  return splitFrontmatter(text).body;
}

function parseScalar(raw) {
  const value = raw.trim();
  if (value.startsWith('"')) {
    let out = '';
    for (let i = 1; i < value.length; i += 1) {
      const ch = value[i];
      if (ch === '\\' && i + 1 < value.length) {
        const next = value[i + 1];
        out += DOUBLE_ESCAPES[next] ?? next;
        i += 1;
      } else if (ch === '"') {
        return out;
      } else {
        out += ch;
      }
    }
    return out;
  }
  if (value.startsWith("'")) {
    let out = '';
    for (let i = 1; i < value.length; i += 1) {
      if (value[i] === "'") {
        if (value[i + 1] === "'") {
          out += "'";
          i += 1;
        } else {
          return out;
        }
      } else {
        out += value[i];
      }
    }
    return out;
  }
  return value.replace(/\s+#.*$/, '');
}

/**
 * Read title, summary and draft from the YAML frontmatter of an article.
 * Handles single-line plain, single-quoted and double-quoted scalars; other keys are ignored.
 */
export function parseFrontmatter(text) {
  const { block } = splitFrontmatter(text);
  const result = {};
  if (block === null) return result;
  for (const line of block.split(/\r?\n/)) {
    const m = line.match(/^(title|summary|draft)[ \t]*:[ \t]*(.*)$/);
    if (!m) continue;
    const value = parseScalar(m[2]);
    result[m[1]] = m[1] === 'draft' ? /^true$/i.test(value) : value;
  }
  return result;
}

/** Read every .mdx file in a directory as { slug, title, summary, draft }. */
export function readLibrary(dir) {
  return readdirSync(dir)
    .filter((name) => name.endsWith('.mdx'))
    .sort()
    .map((name) => {
      const fm = parseFrontmatter(readFileSync(path.join(dir, name), 'utf8'));
      return {
        slug: name.slice(0, -'.mdx'.length),
        title: fm.title ?? '',
        summary: fm.summary ?? '',
        draft: fm.draft ?? false,
      };
    });
}
