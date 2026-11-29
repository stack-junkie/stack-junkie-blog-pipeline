import { stripFrontmatter } from './library.mjs';

const STOP_WORDS = new Set(
  'a an the and or but of to in on for with at by from as is are was were be it its this that these those your you our we how what why when'.split(
    ' ',
  ),
);

const NUMBER_WORDS = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty',
];

const NUMBER_TOKEN = /\$?\d+(?:,\d{3})*(?:\.\d+)*\+?%?/g;

/** Lowercase alphanumeric tokens minus a small English stop list, as a set. */
export function contentWords(text) {
  const words = text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return new Set(words.filter((w) => !STOP_WORDS.has(w)));
}

function normalizeText(text) {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / (a.size + b.size - shared);
}

function normalizeNumber(token) {
  return token.replace(/[$%,]/g, '').replace(/\+$/, '').replace(/\.00$/, '');
}

/** Check that every number in the title and summary appears in the article body. */
export function checkNumbers(candidate, articleText, finding) {
  const body = stripFrontmatter(articleText);
  const bodyTokens = new Set((body.match(NUMBER_TOKEN) ?? []).map(normalizeNumber));
  const bodyLower = body.toLowerCase();
  const missing = [];
  const seen = new Set();
  for (const field of ['title', 'summary']) {
    const text = candidate[field];
    if (typeof text !== 'string') continue;
    for (const token of text.match(NUMBER_TOKEN) ?? []) {
      const norm = normalizeNumber(token);
      if (seen.has(`${field}:${norm}`)) continue;
      seen.add(`${field}:${norm}`);
      if (bodyTokens.has(norm)) continue;
      const n = /^\d+$/.test(norm) ? Number(norm) : NaN;
      if (n >= 1 && n <= 20 && new RegExp(`\\b${NUMBER_WORDS[n]}\\b`).test(bodyLower)) continue;
      missing.push({ field, token });
    }
  }
  if (missing.length === 0) return [];
  const list = [...new Set(missing.map((m) => m.token))].join(', ');
  const where = [...new Set(missing.map((m) => m.field))].join(' and ');
  return [
    finding('claims.numbers', 'warn', `Not found in the article body (${where}): ${list}`, list),
  ];
}

function score(a) {
  return Math.round(a * 100) / 100;
}

/** Compare title and summary against the library; returns findings. */
export function checkLibrary(candidate, library, excludeSlug, threshold, finding) {
  const entries = library.filter((e) => e.slug !== excludeSlug);
  const out = [];
  if (entries.length === 0) return out;
  for (const field of ['title', 'summary']) {
    const text = candidate[field];
    if (typeof text !== 'string') continue;
    const normalized = normalizeText(text);
    const words = contentWords(text);
    const scored = [];
    for (const e of entries) {
      const other = e[field];
      if (typeof other !== 'string' || other.trim() === '') continue;
      const isExact = normalizeText(other) === normalized;
      const similarity = isExact ? 1 : jaccard(words, contentWords(other));
      scored.push({ slug: e.slug, draft: Boolean(e.draft), similarity, isExact });
    }
    for (const s of scored) {
      const label = `${s.slug}${s.draft ? ' (draft)' : ''}`;
      if (s.isExact) {
        out.push(finding(`library.duplicate-${field}`, 'fail', `${field[0].toUpperCase()}${field.slice(1)} is identical to the ${field} of ${label}`, s.slug));
      } else if (s.similarity >= threshold) {
        out.push(
          finding(
            `library.duplicate-${field}`,
            'warn',
            `${field[0].toUpperCase()}${field.slice(1)} is close to the ${field} of ${label} (content word similarity ${score(s.similarity).toFixed(2)}, warn at ${threshold})`,
            `${s.slug} ${score(s.similarity).toFixed(2)}`,
          ),
        );
      }
    }
    scored.sort((a, b) => b.similarity - a.similarity || a.slug.localeCompare(b.slug));
    const nearest = scored.slice(0, 3).map((s) => `${s.slug}${s.draft ? ' (draft)' : ''} ${score(s.similarity).toFixed(2)}`);
    if (nearest.length > 0) {
      out.push(finding(`library.nearest-${field}`, 'info', `Three nearest ${field === "title" ? "titles" : "summaries"} in the library`, nearest.join('; ')));
    }
  }
  return out;
}

/** Warn when the summary repeats the title or shares too many of its content words. */
export function checkOverlap(candidate, maxShare, finding) {
  const { title, summary } = candidate;
  if (typeof title !== 'string' || typeof summary !== 'string') return [];
  const titleWords = contentWords(title);
  const summaryWords = contentWords(summary);
  let shared = 0;
  for (const w of titleWords) if (summaryWords.has(w)) shared += 1;
  const share = titleWords.size === 0 ? 0 : shared / titleWords.size;
  const contains = normalizeText(title) !== '' && normalizeText(summary).includes(normalizeText(title));
  if (contains) {
    return [finding('summary.repeats-title', 'warn', 'Summary contains the title', `contains title; share ${share.toFixed(2)}`)];
  }
  if (share > maxShare) {
    return [
      finding(
        'summary.repeats-title',
        'warn',
        `Summary shares ${share.toFixed(2)} of the title's content words (warn above ${maxShare})`,
        share.toFixed(2),
      ),
    ];
  }
  return [];
}
