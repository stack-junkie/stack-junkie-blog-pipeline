import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { check } from '../scripts/headline.mjs';

const YEAR = 2026;

function findings(candidate, options = {}) {
  return check([candidate], { year: YEAR, ...options }).candidates[0].findings;
}
function all(list, id) {
  return list.filter((f) => f.check === id);
}

test('a measured vocabulary hit warns and names the label, the matched text and the field', () => {
  const list = findings({ summary: 'This setup delves into every OpenClaw gateway option you can change.' });
  const hits = all(list, 'lint.measured');
  assert.equal(hits.length, 1);
  assert.equal(hits[0].severity, 'warn');
  assert.match(hits[0].message, /summary/);
  assert.match(hits[0].message, /delves/);
  assert.match(hits[0].value, /delves/);
  assert.match(hits[0].value, /summary/);
  assert.match(hits[0].message, /measured/i);
});

test('word boundaries keep "underscore" in an identifier and "just" in "adjust" from matching', () => {
  const list = findings({
    title: 'Adjust the my_underscore_var setting',
    summary: 'You adjust the my_underscore_var value in the config file to match your host.',
  });
  assert.equal(all(list, 'lint.measured').length, 0);
  assert.equal(all(list, 'lint.count-only').length, 0);
  const hit = findings({ summary: 'We underscore the point here, and we just ship it to the host machine now.' });
  assert.equal(all(hit, 'lint.measured').length, 1);
  assert.ok(all(hit, 'lint.count-only').some((f) => /just/.test(f.value)));
});

test('count-only hits are info', () => {
  const list = findings({ title: 'A Deep Dive into Gateway Retries' });
  const hits = all(list, 'lint.count-only');
  assert.ok(hits.length >= 1);
  assert.ok(hits.every((f) => f.severity === 'info'));
  assert.ok(hits.some((f) => /Deep Dive/.test(f.value)));
});

test('appliesTo limits an entry to its field', () => {
  const list = findings({
    title: 'Fix 6 Errors, Fast and Clean',
    summary: 'Gateway drops are common, fixes are short, and each one is explained in order.',
  });
  // the colon-subtitle entry applies to titles only; the triad entry to summaries only
  assert.ok(all(list, 'lint.count-only').every((f) => !/triad/i.test(f.message) || /summary/.test(f.value)));
});

test('the house list ships empty and pattern files are read from configured paths', () => {
  const shipped = JSON.parse(fs.readFileSync(new URL('../patterns/house.json', import.meta.url), 'utf8'));
  assert.deepEqual(shipped, []);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'headline-pat-'));
  const file = path.join(dir, 'house.json');
  fs.writeFileSync(file, JSON.stringify([{ label: 'no flux', pattern: '\\bflux\\b', appliesTo: 'both', note: 'test' }]));
  const list = findings(
    { title: 'Flux capacitor setup for OpenClaw', summary: 'Wire the capacitor and check the readings on the bench.' },
    { config: { patterns: { house: file } } },
  );
  const hits = all(list, 'lint.house');
  assert.equal(hits.length, 1);
  assert.equal(hits[0].severity, 'warn');
  assert.match(hits[0].value, /no flux/);
  assert.match(hits[0].value, /Flux/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('a malformed pattern file is rejected with a message', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'headline-pat-'));
  const file = path.join(dir, 'bad.json');
  fs.writeFileSync(file, JSON.stringify([{ label: 'x', pattern: '(', appliesTo: 'both', note: '' }]));
  assert.throws(() => check([{ title: 'Anything' }], { config: { patterns: { house: file } } }), /pattern/i);
  fs.rmSync(dir, { recursive: true, force: true });
});
