import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ban, check, formatHistory, history, newRun, record } from '../scripts/headline.mjs';

const CLI = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'cli.mjs');
const TITLE = 'Fix 6 Common OpenClaw BlueBubbles Errors (Proven Solutions)';

function setup() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'headline-taste-'));
  const config = {
    tasteLog: path.join(dir, 'taste', 'log.jsonl'),
    patterns: { house: path.join(dir, 'taste', 'house.json') },
    runsDir: path.join(dir, 'runs'),
  };
  return { dir, config, done: () => fs.rmSync(dir, { recursive: true, force: true }) };
}

function cli(args, { cwd, input } = {}) {
  const r = spawnSync(process.execPath, [CLI, ...args], { cwd, input, encoding: 'utf8' });
  return { status: r.status, out: r.stdout, err: r.stderr };
}

const DECISION = {
  slug: 'bluebubbles-errors',
  field: 'title',
  picked: 'Six BlueBubbles errors and their fixes',
  rejected: [{ text: 'Fix 6 Errors (Proven Solutions)', reason: 'stock phrase' }, { text: 'Errors galore' }],
  liked: [{ text: 'BlueBubbles, fixed', reason: 'short' }],
  note: 'prefers plain nouns',
};

test('record then history returns the entry, newest first', () => {
  const t = setup();
  record(DECISION, { config: t.config, now: new Date('2026-11-01T10:00:00Z') });
  record({ ...DECISION, slug: 'second', field: 'summary', picked: null }, { config: t.config, now: new Date('2026-11-02T10:00:00Z') });
  const entries = history({ config: t.config });
  assert.equal(entries.length, 2);
  assert.equal(entries[0].slug, 'second');
  assert.equal(entries[0].picked, null);
  assert.equal(entries[1].slug, 'bluebubbles-errors');
  assert.equal(entries[1].date, '2026-11-01');
  assert.deepEqual(entries[1].rejected[0], { text: 'Fix 6 Errors (Proven Solutions)', reason: 'stock phrase' });
  t.done();
});

test('history filters by field and limits the count', () => {
  const t = setup();
  for (let i = 0; i < 5; i += 1) {
    record({ ...DECISION, slug: `a${i}`, field: i % 2 ? 'summary' : 'title' }, { config: t.config });
  }
  assert.deepEqual(history({ config: t.config, field: 'summary' }).map((e) => e.slug), ['a3', 'a1']);
  assert.deepEqual(history({ config: t.config, limit: 2 }).map((e) => e.slug), ['a4', 'a3']);
  assert.equal(history({ config: t.config }).length, 5);
  t.done();
});

test('history of a missing log is empty, and a malformed line is skipped with a warning', () => {
  const t = setup();
  assert.deepEqual(history({ config: t.config }), []);
  record(DECISION, { config: t.config });
  fs.appendFileSync(t.config.tasteLog, 'not json\n');
  const warnings = [];
  const entries = history({ config: t.config, onWarning: (m) => warnings.push(m) });
  assert.equal(entries.length, 1);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /line 2/);
  t.done();
});

test('record rejects bad decisions with clear messages', () => {
  const t = setup();
  const bad = (d, re) => assert.throws(() => record(d, { config: t.config }), re);
  bad({ ...DECISION, extra: 1 }, /unknown key "extra"/);
  bad({ ...DECISION, field: 'headline' }, /"field"/);
  bad({ ...DECISION, slug: '' }, /"slug"/);
  bad({ ...DECISION, picked: 3 }, /"picked"/);
  bad({ ...DECISION, rejected: 'x' }, /"rejected"/);
  bad({ ...DECISION, rejected: [{ text: 'a', why: 'b' }] }, /unknown key "why"/);
  bad({ ...DECISION, liked: [{ reason: 'b' }] }, /"text"/);
  assert.equal(fs.existsSync(t.config.tasteLog), false);
  t.done();
});

test('record with a run id also writes headline/decisions.jsonl in the run folder', () => {
  const t = setup();
  const id = newRun('bluebubbles-errors', { config: t.config });
  record(DECISION, { config: t.config, runId: id });
  const file = path.join(t.config.runsDir, id, 'headline', 'decisions.jsonl');
  const lines = fs.readFileSync(file, 'utf8').trim().split('\n');
  assert.equal(lines.length, 1);
  assert.equal(JSON.parse(lines[0]).slug, 'bluebubbles-errors');
  t.done();
});

test('ban then check warns with lint.house; a missing house file is an empty list', () => {
  const t = setup();
  const candidates = [{ title: TITLE }];
  const before = check(candidates, { config: t.config, year: 2026 });
  assert.equal(before.candidates[0].findings.filter((f) => f.check === 'lint.house').length, 0);
  const entry = ban('Proven Solutions', { config: t.config });
  assert.equal(entry.appliesTo, 'both');
  assert.equal(entry.pattern, '\\bProven Solutions\\b');
  const after = check(candidates, { config: t.config, year: 2026 });
  const hits = after.candidates[0].findings.filter((f) => f.check === 'lint.house');
  assert.equal(hits.length, 1);
  assert.equal(hits[0].severity, 'warn');
  t.done();
});

test('ban options: regex, appliesTo, label and note; boundaries only at word characters', () => {
  const t = setup();
  const a = ban('C++', { config: t.config, appliesTo: 'title', label: 'cpp', note: 'n' });
  assert.equal(a.pattern, '\\bC\\+\\+');
  assert.deepEqual([a.label, a.appliesTo, a.note], ['cpp', 'title', 'n']);
  const b = ban('game[- ]changer', { config: t.config, regex: true });
  assert.equal(b.pattern, 'game[- ]changer');
  const list = JSON.parse(fs.readFileSync(t.config.patterns.house, 'utf8'));
  assert.equal(list.length, 2);
  t.done();
});

test('ban rejects duplicates, invalid regular expressions and bad scopes', () => {
  const t = setup();
  ban('Proven Solutions', { config: t.config });
  assert.throws(() => ban('Proven Solutions', { config: t.config }), /already/);
  assert.throws(() => ban('(', { config: t.config, regex: true }), /regular expression/);
  assert.throws(() => ban('x', { config: t.config, appliesTo: 'body' }), /appliesTo|applies-to/);
  assert.throws(() => ban('  ', { config: t.config }), /phrase/);
  assert.equal(JSON.parse(fs.readFileSync(t.config.patterns.house, 'utf8')).length, 1);
  t.done();
});

test('formatHistory prints one compact block per decision', () => {
  const t = setup();
  record(DECISION, { config: t.config, now: new Date('2026-11-01T10:00:00Z') });
  const text = formatHistory(history({ config: t.config }));
  assert.equal(
    text,
    [
      'bluebubbles-errors | title | 2026-11-01',
      'picked: Six BlueBubbles errors and their fixes',
      'liked: BlueBubbles, fixed (short)',
      'rejected: Fix 6 Errors (Proven Solutions) (stock phrase)',
      'rejected: Errors galore',
      'note: prefers plain nouns',
      '',
    ].join('\n'),
  );
  t.done();
});

test('CLI: headline.config.json in the working directory is used, record then history and ban then check work', () => {
  const t = setup();
  fs.writeFileSync(path.join(t.dir, 'headline.config.json'), JSON.stringify(t.config));
  const ban1 = cli(['ban', 'Proven Solutions'], { cwd: t.dir });
  assert.equal(ban1.status, 0, ban1.err);
  assert.equal(cli(['ban', 'Proven Solutions'], { cwd: t.dir }).status, 2);
  const checked = cli(['check', '--json', '--year', '2026'], { cwd: t.dir, input: JSON.stringify([{ title: TITLE }]) });
  assert.ok(JSON.parse(checked.out).candidates[0].findings.some((f) => f.check === 'lint.house'));
  const rec = cli(['record'], { cwd: t.dir, input: JSON.stringify(DECISION) });
  assert.equal(rec.status, 0, rec.err);
  assert.match(rec.out, /^Recorded /);
  const file = path.join(t.dir, 'decision.json');
  fs.writeFileSync(file, JSON.stringify({ ...DECISION, slug: 'from-file' }));
  assert.equal(cli(['record', file], { cwd: t.dir }).status, 0);
  const hist = cli(['history', '--limit', '1'], { cwd: t.dir });
  assert.match(hist.out, /^from-file \| title \| \d{4}-\d{2}-\d{2}\npicked: Six/);
  const json = JSON.parse(cli(['history', '--json', '--field', 'title'], { cwd: t.dir }).out);
  assert.equal(json.length, 2);
  t.done();
});

test('CLI: history with no log prints nothing and exits 0; a bad line warns on stderr', () => {
  const t = setup();
  fs.writeFileSync(path.join(t.dir, 'headline.config.json'), JSON.stringify(t.config));
  const none = cli(['history'], { cwd: t.dir });
  assert.deepEqual([none.status, none.out, none.err], [0, '', '']);
  fs.mkdirSync(path.dirname(t.config.tasteLog), { recursive: true });
  fs.writeFileSync(t.config.tasteLog, 'oops\n');
  const bad = cli(['history'], { cwd: t.dir });
  assert.equal(bad.status, 0);
  assert.match(bad.err, /line 1/);
  t.done();
});

test('CLI: --config wins over headline.config.json', () => {
  const t = setup();
  fs.writeFileSync(path.join(t.dir, 'headline.config.json'), JSON.stringify({ tasteLog: path.join(t.dir, 'wrong.jsonl') }));
  const cfg = path.join(t.dir, 'other.json');
  fs.writeFileSync(cfg, JSON.stringify(t.config));
  assert.equal(cli(['record', '--config', cfg], { cwd: t.dir, input: JSON.stringify(DECISION) }).status, 0);
  assert.equal(fs.existsSync(t.config.tasteLog), true);
  assert.equal(fs.existsSync(path.join(t.dir, 'wrong.jsonl')), false);
  t.done();
});
