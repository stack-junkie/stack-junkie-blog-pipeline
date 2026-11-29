import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { findRun, InputError, loadConfig } from './headline.mjs';
import { resolvePath } from './patterns.mjs';

const FIELDS = new Set(['title', 'summary']);
const APPLIES = new Set(['title', 'summary', 'both']);
const DECISION_KEYS = new Set(['slug', 'field', 'picked', 'rejected', 'liked', 'note']);
const REACTION_KEYS = new Set(['text', 'reason']);

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function posix(file) {
  return file.split(path.sep).join('/');
}

function appendLine(file, entry) {
  mkdirSync(path.posix.dirname(posix(file)), { recursive: true });
  appendFileSync(file, `${JSON.stringify(entry)}\n`);
}

function validateReactions(list, name) {
  if (!Array.isArray(list)) throw new InputError(`Decision "${name}" must be a list`);
  return list.map((item, i) => {
    const where = `Decision "${name}" item ${i}`;
    if (!isPlainObject(item)) throw new InputError(`${where} must be an object`);
    for (const key of Object.keys(item)) {
      if (!REACTION_KEYS.has(key)) throw new InputError(`${where}: unknown key "${key}"`);
    }
    if (typeof item.text !== 'string' || !item.text.trim()) throw new InputError(`${where} needs a "text" string`);
    if ('reason' in item && typeof item.reason !== 'string') throw new InputError(`${where}: "reason" must be a string`);
    return 'reason' in item ? { text: item.text, reason: item.reason } : { text: item.text };
  });
}

function validateDecision(d) {
  if (!isPlainObject(d)) throw new InputError('Decision must be a JSON object');
  for (const key of Object.keys(d)) {
    if (!DECISION_KEYS.has(key)) throw new InputError(`Decision: unknown key "${key}"`);
  }
  if (typeof d.slug !== 'string' || !d.slug.trim()) throw new InputError('Decision needs a "slug" string');
  if (!FIELDS.has(d.field)) throw new InputError('Decision "field" must be "title" or "summary"');
  if (!('picked' in d) || (d.picked !== null && typeof d.picked !== 'string')) {
    throw new InputError('Decision "picked" must be a string, or null when nothing was picked');
  }
  if (!('rejected' in d)) throw new InputError('Decision needs a "rejected" list (it may be empty)');
  const rejected = validateReactions(d.rejected, 'rejected');
  const liked = 'liked' in d ? validateReactions(d.liked, 'liked') : undefined;
  if ('note' in d && typeof d.note !== 'string') throw new InputError('Decision "note" must be a string');
  return { slug: d.slug, field: d.field, picked: d.picked, rejected, ...(liked ? { liked } : {}), ...('note' in d ? { note: d.note } : {}) };
}

function tasteLogPath(config) {
  return resolvePath(loadConfig(config).tasteLog);
}

/**
 * Append one decision to the taste log, and to the run folder when a run id is given.
 *
 * @param {object} decision  { slug, field, picked, rejected, liked?, note? }
 * @param {{config?: object, runId?: string, now?: Date}} [options]
 * @returns {object} the stored entry, with its date
 */
export function record(decision, options = {}) {
  const valid = validateDecision(decision);
  const runDir = options.runId ? findRun(options.runId, { config: options.config }) : undefined;
  const date = (options.now ?? new Date()).toISOString().slice(0, 10);
  const entry = { date, ...valid };
  appendLine(tasteLogPath(options.config), entry);
  if (runDir) appendLine(path.posix.join(posix(runDir), 'headline', 'decisions.jsonl'), entry);
  return entry;
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function readHouseList(file) {
  if (!existsSync(file)) return [];
  let list;
  try {
    list = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    throw new InputError(`Cannot read house pattern file ${file}: ${error.message}`);
  }
  if (!Array.isArray(list)) throw new InputError(`The house pattern file ${file} must be a JSON list`);
  return list;
}

/**
 * Add a phrase (or regular expression) to the house pattern list.
 *
 * @param {string} phrase
 * @param {{config?: object, regex?: boolean, appliesTo?: 'title'|'summary'|'both', label?: string, note?: string}} [options]
 * @returns {object} the new pattern entry
 */
export function ban(phrase, options = {}) {
  if (typeof phrase !== 'string' || !phrase.trim()) throw new InputError('ban needs a phrase');
  const appliesTo = options.appliesTo ?? 'both';
  if (!APPLIES.has(appliesTo)) throw new InputError('appliesTo must be title, summary or both');
  let pattern = phrase;
  if (!options.regex) {
    pattern = escapeRegExp(phrase.trim());
    if (/^\w/.test(phrase.trim())) pattern = `\\b${pattern}`;
    if (/\w$/.test(phrase.trim())) pattern = `${pattern}\\b`;
  }
  try {
    new RegExp(pattern, 'i');
  } catch {
    throw new InputError(`"${phrase}" is not a valid regular expression`);
  }
  const file = resolvePath(loadConfig(options.config).patterns.house);
  const list = readHouseList(file);
  if (list.some((e) => e && e.pattern === pattern)) throw new InputError(`The pattern ${pattern} is already in ${file}`);
  const entry = { label: options.label ?? phrase.trim(), pattern, appliesTo, note: options.note ?? '' };
  list.push(entry);
  mkdirSync(path.posix.dirname(posix(file)), { recursive: true });
  writeFileSync(file, `${JSON.stringify(list, null, 2)}\n`);
  return entry;
}

/**
 * Read the most recent taste log entries, newest first.
 *
 * @param {{config?: object, field?: 'title'|'summary', limit?: number, onWarning?: (message: string) => void}} [options]
 */
export function history(options = {}) {
  const { field, limit = 20, onWarning = () => {} } = options;
  if (field !== undefined && !FIELDS.has(field)) throw new InputError('field must be title or summary');
  if (!Number.isInteger(limit) || limit < 1) throw new InputError('limit must be a positive whole number');
  const file = tasteLogPath(options.config);
  if (!existsSync(file)) return [];
  const entries = [];
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (!line.trim()) return;
      try {
        const entry = JSON.parse(line);
        if (!isPlainObject(entry)) throw new Error('not an object');
        entries.push(entry);
      } catch {
        onWarning(`Skipped malformed line ${i + 1} in ${file}`);
      }
    });
  return entries.filter((e) => !field || e.field === field).reverse().slice(0, limit);
}

function withReason(item) {
  return item.reason ? `${item.text} (${item.reason})` : item.text;
}

/** Render history entries as compact blocks an agent can read as examples. */
export function formatHistory(entries) {
  const blocks = entries.map((e) => {
    const lines = [`${e.slug} | ${e.field} | ${e.date}`, `picked: ${e.picked === null ? '(none)' : e.picked}`];
    for (const item of e.liked ?? []) lines.push(`liked: ${withReason(item)}`);
    for (const item of e.rejected ?? []) lines.push(`rejected: ${withReason(item)}`);
    if (e.note) lines.push(`note: ${e.note}`);
    return lines.join('\n');
  });
  return blocks.length ? `${blocks.join('\n\n')}\n` : '';
}
