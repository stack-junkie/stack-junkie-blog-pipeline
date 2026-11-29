import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url)).split(path.sep).join('/');
const REPO_ROOT = path.posix.join(HERE, '..', '..', '..');

const TIERS = [
  ['measured', 'warn'],
  ['house', 'warn'],
  ['count-only', 'info'],
];
const APPLIES = new Set(['title', 'summary', 'both']);

function fail(message) {
  const error = new Error(message);
  error.name = 'InputError';
  return error;
}

export function resolvePath(file) {
  return path.isAbsolute(file) ? file : path.posix.join(REPO_ROOT, file.split(path.sep).join('/'));
}

/** Read one pattern file: a JSON list of { label, pattern, appliesTo, note }. */
export function loadPatternFile(file, tier) {
  const resolved = resolvePath(file);
  if (tier === 'house' && !existsSync(resolved)) return [];
  let list;
  try {
    list = JSON.parse(readFileSync(resolved, 'utf8'));
  } catch (error) {
    throw fail(`Cannot read ${tier} pattern file ${resolved}: ${error.message}`);
  }
  if (!Array.isArray(list)) throw fail(`The ${tier} pattern file ${resolved} must be a JSON list`);
  return list.map((entry, i) => {
    const where = `${tier} pattern ${i} in ${resolved}`;
    if (entry === null || typeof entry !== 'object') throw fail(`The ${where} must be an object`);
    if (typeof entry.label !== 'string' || !entry.label) throw fail(`The ${where} needs a label`);
    if (!APPLIES.has(entry.appliesTo)) throw fail(`The ${where} needs appliesTo of title, summary or both`);
    let regex;
    try {
      regex = new RegExp(entry.pattern, 'i');
    } catch {
      throw fail(`The ${where} has an invalid pattern`);
    }
    return { label: entry.label, regex, appliesTo: entry.appliesTo };
  });
}

/** Load all three tiers from the configured paths. */
export function loadPatterns(patternsConfig) {
  return TIERS.map(([tier, severity]) => ({
    tier,
    severity,
    entries: loadPatternFile(patternsConfig[tier], tier),
  }));
}

/** Lint one field of text; returns findings for every entry that matches. */
export function lintField(field, text, tiers, makeFinding) {
  const out = [];
  for (const { tier, severity, entries } of tiers) {
    for (const entry of entries) {
      if (entry.appliesTo !== 'both' && entry.appliesTo !== field) continue;
      const m = text.match(entry.regex);
      if (!m) continue;
      out.push(
        makeFinding(
          `lint.${tier}`,
          severity,
          `${tier} pattern "${entry.label}" matched "${m[0]}" in the ${field}`,
          `${field}: ${entry.label}: ${m[0]}`,
        ),
      );
    }
  }
  return out;
}
