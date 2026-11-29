import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkLibrary, checkNumbers, checkOverlap } from './context.mjs';
import { lintField, loadPatterns } from './patterns.mjs';

export { parseFrontmatter, readLibrary } from './library.mjs';
export { ban, formatHistory, history, record } from './taste.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)).split(path.sep).join('/');
export const DEFAULT_CONFIG_PATH = path.posix.join(HERE, '..', 'config.default.json');

export class InputError extends Error {
  name = 'InputError';
}

// Arial glyph advances in units per 1000 em, from
// docs/research/rendering/2026-11-28-title-summary-rendering.md section 2.2.
// Characters not listed use 556.
const ADVANCES = {
  a: 556, b: 556, c: 500, d: 556, e: 556, f: 278, g: 556, h: 556, i: 222, j: 222,
  k: 500, l: 222, m: 833, n: 556, o: 556, p: 556, q: 556, r: 333, s: 500, t: 278,
  u: 556, v: 500, w: 722, x: 500, y: 500, z: 500,
  A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278, J: 500,
  K: 667, L: 556, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611,
  U: 722, V: 667, W: 944, X: 667, Y: 667, Z: 611,
  ' ': 278, '.': 278, ',': 278, ':': 278, ';': 278, '-': 333, '|': 260,
  '(': 333, ')': 333, "'": 191, '"': 355, '?': 556, '!': 278, '/': 278,
  '&': 667, '%': 889, '+': 584, '#': 556, '@': 1015, _: 556, '=': 584, '’': 222,
};
const DEFAULT_ADVANCE = 556;

function chars(text) {
  return [...text];
}

function pixelWidth(text, fontSize) {
  let units = 0;
  for (const ch of chars(text)) units += ADVANCES[ch] ?? DEFAULT_ADVANCE;
  return Math.round((units * fontSize) / 1000);
}

function finding(check, severity, message, value) {
  return { check, severity, message, value };
}

function capitalizationStyle(title) {
  const letters = title.replace(/[^A-Za-z]/g, '');
  if (letters.length > 3 && letters === letters.toUpperCase()) return 'upper-case';
  const words = title
    .split(/\s+/)
    .slice(1)
    .map((w) => w.replace(/^[^A-Za-z0-9]+/, ''))
    .filter((w) => /^[A-Za-z]/.test(w) && w.length > 3);
  if (words.length === 0) return 'sentence-case';
  const capitalized = words.filter((w) => /^[A-Z]/.test(w)).length / words.length;
  if (capitalized >= 0.75) return 'title-case';
  if (capitalized <= 0.34) return 'sentence-case';
  return 'mixed';
}

function checkTitle(title, cfg, ctx, out) {
  const count = chars(title).length;
  const suffixCount = count + chars(cfg.siteSuffix).length;
  const pixels = pixelWidth(title, cfg.title.pixelFontSize);
  const measures = { chars: count, charsWithSuffix: suffixCount, pixels };

  if (count > cfg.title.warnChars) {
    out.push(finding('title.length', 'warn', `Title is ${count} characters (${suffixCount} with the suffix); warn above ${cfg.title.warnChars}`, count));
  } else if (count > cfg.title.infoChars) {
    out.push(finding('title.length', 'info', `Title is ${count} characters (${suffixCount} with the suffix); long above ${cfg.title.infoChars}`, count));
  }
  out.push(finding('title.pixels', 'info', `Estimated ${pixels} px at ${cfg.title.pixelFontSize} px Arial (estimate, not a limit)`, pixels));

  const bracket = title.match(/[()[\]]/);
  if (bracket) {
    out.push(finding('title.brackets', 'warn', 'Title contains brackets or parentheses', bracket[0]));
  }

  const separator = /\|/.test(title)
    ? '|'
    : title.toLowerCase().includes(cfg.siteName.toLowerCase())
      ? cfg.siteName
      : null;
  if (separator) {
    out.push(finding('title.separator-or-site', 'warn', 'Title contains a pipe or the site name, which the suffix already supplies', separator));
  }

  const years = (title.match(/\b(?:19|20)\d{2}\b/g) ?? []).map(Number);
  for (const y of years) {
    out.push(finding('title.year', 'info', `Title contains the year ${y}`, y));
    if (y < ctx.year) {
      out.push(finding('title.stale-year', 'warn', `Title contains ${y}, before the current year ${ctx.year}`, y));
    }
  }

  if (title.includes('!')) {
    out.push(finding('title.exclamation', 'warn', 'Title contains an exclamation mark', '!'));
  }

  const words = title.trim().split(/\s+/);
  const opener = words[0].replace(/[^A-Za-z]/g, '').toLowerCase();
  if (cfg.title.fillerOpeners.includes(opener)) {
    out.push(finding('title.filler-opener', 'warn', `Title opens with the filler word "${words[0]}"`, words[0]));
  }
  const firstWords = words.slice(0, 3).join(' ');
  out.push(finding('title.first-words', 'info', 'First three words', firstWords));
  const colons = (title.match(/:/g) ?? []).length;
  out.push(finding('title.colons', 'info', 'Colon count', colons));
  const style = capitalizationStyle(title);
  out.push(finding('title.capitalization', 'info', 'Capitalization style', style));
  return measures;
}

function checkSummary(summary, cfg, out) {
  const count = chars(summary).length;
  const c = cfg.summary;
  const pixels = pixelWidth(summary, c.pixelFontSize);
  if (count < c.warnMinChars) {
    out.push(finding('summary.length', 'warn', `Summary is ${count} characters; warn under ${c.warnMinChars}`, count));
  } else if (count > c.warnMaxChars) {
    out.push(finding('summary.length', 'warn', `Summary is ${count} characters; warn over ${c.warnMaxChars}`, count));
  } else if (count < c.infoMaxChars) {
    out.push(finding('summary.length', 'info', `Summary is ${count} characters; short of ${c.infoMaxChars}`, count));
  }
  out.push(finding('summary.pixels', 'info', `Estimated ${pixels} px at ${c.pixelFontSize} px Arial (estimate, not a limit)`, pixels));
  out.push(finding('summary.cut-120', 'info', 'First 120 characters as cut', chars(summary).slice(0, 120).join('')));
  out.push(finding('summary.cut-80', 'info', 'First 80 characters as cut', chars(summary).slice(0, 80).join('')));
  if (!/[.!?]["')\u2019]*$/.test(summary.trim())) {
    out.push(finding('summary.closing-punctuation', 'warn', 'Summary does not end with closing punctuation', chars(summary.trim()).slice(-1).join('')));
  }
  const opener = summary.trim().match(new RegExp(c.openerPattern, 'i'));
  if (opener) {
    out.push(finding('summary.opener', 'warn', `Summary opens with a content-type or filler phrase "${opener[0]}"`, opener[0]));
  }
  return { chars: count, pixels };
}

const FORMAT_RULES = [
  ['html', 'contains HTML', /<\/?[a-z][^>]*>|&(?:[a-z]+|#\d+);/i],
  ['markdown', 'contains Markdown', /\*\*|__|\x60|\[[^\]]*\]\([^)]*\)/],
  ['line-break', 'contains a line break', /[\r\n]/],
  ['dash', 'contains an em or en dash', /[\u2013\u2014]/],
];

function checkShared(field, text, limit, out) {
  for (const [kind, label, pattern] of FORMAT_RULES) {
    const m = text.match(pattern);
    if (m) out.push(finding(`${field}.${kind}`, 'fail', `${field[0].toUpperCase() + field.slice(1)} ${label}`, m[0]));
  }
  const count = chars(text).length;
  if (count > limit) {
    out.push(finding(`${field}.schema-limit`, 'fail', `${field[0].toUpperCase() + field.slice(1)} is ${count} characters, over the schema limit of ${limit}`, count));
  }
}


/**
 * Check title and summary candidates from their text alone.
 *
 * @param {Array<{id?: string, title?: string, summary?: string}>} candidates
 * @param {object} [options]
 * @param {object} [options.config]  configuration overrides, merged over the shipped defaults
 * @param {number} [options.year]    current year (injectable for tests)
 * @param {string} [options.articleText]  article body (a leading YAML frontmatter block is ignored); enables the number check
 * @param {Array<{slug: string, title: string, summary: string, draft?: boolean}>} [options.library]  existing articles; enables the duplicate checks
 * @param {string} [options.excludeSlug]  slug of the article being checked, left out of the library comparison
 * @param {string} [options.runDir]  run folder; when given, candidates, report and log are written to its headline/ subfolder
 * @returns {{year: number, candidates: Array, totals: object, hasFailure: boolean}}
 */
export function check(candidates, options = {}) {
  validateCandidates(candidates);
  validateContext(options);
  const cfg = loadConfig(options.config);
  const year = options.year ?? new Date().getFullYear();
  const tiers = loadPatterns(cfg.patterns);
  const results = candidates.map((candidate, index) => {
    const findings = [];
    const measures = {};
    if (typeof candidate.title === 'string') {
      measures.title = checkTitle(candidate.title, cfg, { year }, findings);
      checkShared('title', candidate.title, cfg.title.schemaMaxChars, findings);
      findings.push(...lintField('title', candidate.title, tiers, finding));
    }
    if (typeof candidate.summary === 'string') {
      measures.summary = checkSummary(candidate.summary, cfg, findings);
      checkShared('summary', candidate.summary, cfg.summary.schemaMaxChars, findings);
      findings.push(...lintField('summary', candidate.summary, tiers, finding));
    }
    if (typeof options.articleText === 'string') {
      findings.push(...checkNumbers(candidate, options.articleText, finding));
    }
    if (Array.isArray(options.library)) {
      findings.push(
        ...checkLibrary(candidate, options.library, options.excludeSlug, cfg.library.duplicateJaccardWarn, finding),
      );
    }
    findings.push(...checkOverlap(candidate, cfg.summary.titleOverlapMax, finding));
    return { index, ...candidate, measures, findings };
  });
  const totals = { info: 0, warn: 0, fail: 0 };
  for (const r of results) for (const f of r.findings) totals[f.severity] += 1;
  const report = { year, candidates: results, totals, hasFailure: totals.fail > 0 };
  if (options.runDir) writeRunFiles(options.runDir, candidates, report);
  return report;
}

function writeRunFiles(runDir, candidates, report) {
  const dir = path.posix.join(runDir.split(path.sep).join('/'), 'headline');
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.posix.join(dir, 'candidates.json'), JSON.stringify(candidates, null, 2) + '\n');
  writeFileSync(path.posix.join(dir, 'report.json'), JSON.stringify(report, null, 2) + '\n');
  const t = report.totals;
  const n = candidates.length;
  const log = [
    `${new Date().toISOString()} check: ${n} candidate${n === 1 ? '' : 's'}, year ${report.year}`,
    `${t.fail} fail, ${t.warn} warn, ${t.info} info`,
    '',
  ].join('\n');
  writeFileSync(path.posix.join(dir, 'log.txt'), log);
}

const REPO_ROOT = path.posix.join(HERE, '..', '..', '..');

/** Resolve the runs directory from configuration; relative paths are relative to the repository root. */
export function resolveRunsDir(config) {
  const runsDir = loadConfig(config).runsDir;
  return path.isAbsolute(runsDir) ? runsDir : path.posix.join(REPO_ROOT, runsDir);
}

function pad(n, width = 2) {
  return String(n).padStart(width, '0');
}

/**
 * Create runs/YYYYMMDD-HHMMSS-<slug> in local time and return its id.
 *
 * @param {string} slug
 * @param {{config?: object, now?: Date}} [options]
 */
export function newRun(slug, options = {}) {
  if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new InputError('Run slug must be lowercase letters, digits and single hyphens, such as "my-article"');
  }
  const d = options.now ?? new Date();
  const id =
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-` +
    `${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}-${slug}`;
  mkdirSync(path.posix.join(resolveRunsDir(options.config), id), { recursive: true });
  return id;
}

/** Find an existing run folder by id. */
export function findRun(id, options = {}) {
  if (!/^[0-9]{8}-[0-9]{6}-[a-z0-9-]+$/.test(id)) throw new InputError(`Run id "${id}" is not a valid run id`);
  const dir = path.posix.join(resolveRunsDir(options.config), id);
  if (!existsSync(dir)) throw new InputError(`Run folder not found: ${dir}`);
  return dir;
}

const MARK = { fail: 'FAIL', warn: 'warn', info: 'info' };

/** Render a report as terminal text. */
export function formatReport(report) {
  const lines = [];
  for (const c of report.candidates) {
    lines.push(`Candidate ${c.index}${c.id ? ` (${c.id})` : ''}`);
    if (c.title !== undefined) lines.push(`  title:   ${c.title}`);
    if (c.summary !== undefined) lines.push(`  summary: ${c.summary}`);
    for (const f of c.findings) {
      lines.push(`  ${MARK[f.severity].padEnd(5)} ${f.check.padEnd(30)} ${f.message} [${f.value}]`);
    }
    lines.push('');
  }
  const t = report.totals;
  lines.push(`${report.candidates.length} candidate(s): ${t.fail} fail, ${t.warn} warn, ${t.info} info`);
  return lines.join('\n') + '\n';
}

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function mergeConfig(defaults, overrides, prefix = '') {
  const merged = { ...defaults };
  for (const [key, value] of Object.entries(overrides)) {
    const name = prefix + key;
    if (!(key in defaults)) throw new InputError(`Unknown configuration key "${name}"`);
    const base = defaults[key];
    if (isPlainObject(base)) {
      if (!isPlainObject(value)) throw new InputError(`Configuration "${name}" must be an object`);
      merged[key] = mergeConfig(base, value, name + '.');
    } else if (Array.isArray(base)) {
      if (!Array.isArray(value) || value.some((x) => typeof x !== 'string')) {
        throw new InputError(`Configuration "${name}" must be a list of strings`);
      }
      merged[key] = value.map((x) => x.toLowerCase());
    } else if (typeof value !== typeof base) {
      throw new InputError(`Configuration "${name}" must be a ${typeof base}`);
    } else {
      merged[key] = value;
    }
  }
  return merged;
}

/** Load the shipped defaults and apply validated overrides. */
export function loadConfig(overrides = {}) {
  const defaults = JSON.parse(readFileSync(DEFAULT_CONFIG_PATH, 'utf8'));
  if (!isPlainObject(overrides)) throw new InputError('Configuration must be a JSON object');
  const merged = mergeConfig(defaults, overrides);
  try {
    new RegExp(merged.summary.openerPattern);
  } catch {
    throw new InputError('Configuration "summary.openerPattern" is not a valid regular expression');
  }
  return merged;
}

const CANDIDATE_KEYS = new Set(['id', 'title', 'summary']);

function validateCandidates(candidates) {
  if (!Array.isArray(candidates)) throw new InputError('Candidates must be a JSON array');
  candidates.forEach((c, i) => {
    if (!isPlainObject(c)) throw new InputError(`Candidate ${i} must be an object`);
    for (const key of Object.keys(c)) {
      if (!CANDIDATE_KEYS.has(key)) throw new InputError(`Candidate ${i}: unknown key "${key}"`);
    }
    for (const key of ['id', 'title', 'summary']) {
      if (key in c && typeof c[key] !== 'string') throw new InputError(`Candidate ${i}: "${key}" must be a string`);
    }
    if (!('title' in c) && !('summary' in c)) throw new InputError(`Candidate ${i} needs a title, a summary or both`);
  });
}

function validateContext(options) {
  if (options.articleText !== undefined && typeof options.articleText !== 'string') {
    throw new InputError('Option "articleText" must be a string');
  }
  if (options.excludeSlug !== undefined && typeof options.excludeSlug !== 'string') {
    throw new InputError('Option "excludeSlug" must be a string');
  }
  if (options.library !== undefined) {
    if (!Array.isArray(options.library)) throw new InputError('Option "library" must be an array');
    options.library.forEach((e, i) => {
      if (!isPlainObject(e) || typeof e.slug !== 'string') throw new InputError(`Library entry ${i} needs a slug`);
    });
  }
}
