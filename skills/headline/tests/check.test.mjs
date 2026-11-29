import { test } from 'node:test';
import assert from 'node:assert/strict';
import { check } from '../scripts/headline.mjs';

const YEAR = 2026;

function findings(candidate, options = {}) {
  const report = check([candidate], { year: YEAR, ...options });
  return report.candidates[0].findings;
}

function find(list, id) {
  return list.find((f) => f.check === id);
}

test('brackets in a title warn and report the measured value', () => {
  const f = find(
    findings({ title: 'Fix 6 Common OpenClaw BlueBubbles Errors (Proven Solutions)' }),
    'title.brackets',
  );
  assert.equal(f.severity, 'warn');
  assert.equal(f.value, '(');
  assert.ok(f.message.length > 0);
});

test('a title without brackets has no bracket finding', () => {
  const list = findings({ title: 'Fix OpenClaw Discord Gateway Error 4014: Missing Intents' });
  assert.equal(find(list, 'title.brackets'), undefined);
});

test('title length is measured with and without the suffix', () => {
  const report = check([{ title: 'Best VPS for OpenClaw in 2026: 5 Providers Compared' }], { year: YEAR });
  const m = report.candidates[0].measures.title;
  assert.equal(m.chars, 51);
  assert.equal(m.charsWithSuffix, 66);
});

test('title length is info above 45 and warn above 55 characters', () => {
  const at45 = 'a'.repeat(45);
  assert.equal(find(findings({ title: at45 }), 'title.length'), undefined);
  const info = find(findings({ title: 'a'.repeat(46) }), 'title.length');
  assert.equal(info.severity, 'info');
  assert.equal(info.value, 46);
  assert.equal(find(findings({ title: 'a'.repeat(55) }), 'title.length').severity, 'info');
  const warn = find(findings({ title: 'a'.repeat(56) }), 'title.length');
  assert.equal(warn.severity, 'warn');
  assert.equal(warn.value, 56);
});

test('title pixel width is an estimate at 20 px and is never a warning', () => {
  const report = check([{ title: 'M'.repeat(80) }], { year: YEAR });
  const f = find(report.candidates[0].findings, 'title.pixels');
  assert.equal(f.severity, 'info');
  assert.equal(f.value, 1333); // 80 x 833 x 20 / 1000 = 1332.8
  assert.equal(report.candidates[0].measures.title.pixels, 1333);
  // ten "i" is 44 px at 20 px (research table)
  const small = check([{ title: 'i'.repeat(10) }], { year: YEAR });
  assert.equal(small.candidates[0].measures.title.pixels, 44);
});

test('summary pixel width is estimated at 14 px, with unknown characters at 556', () => {
  const report = check([{ summary: 'M'.repeat(10) + '\u00e9' }], { year: YEAR });
  // (10 x 833 + 556) x 14 / 1000 = 124.4
  assert.equal(report.candidates[0].measures.summary.pixels, 124);
});

test('a pipe or the site name in a title warns', () => {
  const pipe = find(findings({ title: 'Fix BlueBubbles | OpenClaw' }), 'title.separator-or-site');
  assert.equal(pipe.severity, 'warn');
  const site = find(findings({ title: 'Why stack junkie moved to Next' }), 'title.separator-or-site');
  assert.equal(site.severity, 'warn');
  assert.equal(find(findings({ title: 'Fix OpenClaw Discord Gateway Error 4014: Missing Intents' }), 'title.separator-or-site'), undefined);
});

test('years: before the current year warns, any year is info, current and future are quiet', () => {
  const old = findings({ title: 'Best VPS for OpenClaw in 2024: 5 Providers Compared' });
  assert.equal(find(old, 'title.stale-year').severity, 'warn');
  assert.equal(find(old, 'title.stale-year').value, 2024);
  assert.equal(find(old, 'title.year').severity, 'info');

  const current = findings({ title: 'Best VPS for OpenClaw in 2026: 5 Providers Compared' });
  assert.equal(find(current, 'title.stale-year'), undefined);
  assert.equal(find(current, 'title.year').value, 2026);

  const future = findings({
    title: "Age Verification Laws Are Coming for Your Developer Tools: What's Actually Required Before 2027",
  });
  assert.equal(find(future, 'title.stale-year'), undefined);
  assert.equal(find(future, 'title.year').value, 2027);
});

test('the current year is injectable', () => {
  const title = 'Best VPS for OpenClaw in 2026: 5 Providers Compared';
  const later = check([{ title }], { year: 2027 }).candidates[0].findings;
  assert.equal(find(later, 'title.stale-year').severity, 'warn');
});

test('an error code is not a year', () => {
  const list = findings({ title: 'Fix OpenClaw Discord Gateway Error 4014: Missing Intents' });
  assert.equal(find(list, 'title.year'), undefined);
  assert.equal(find(list, 'title.stale-year'), undefined);
  assert.equal(find(findings({ title: 'Error 12026 in 1999' }), 'title.year').value, 1999);
});

test('an exclamation mark warns', () => {
  assert.equal(find(findings({ title: 'Fix it now!' }), 'title.exclamation').severity, 'warn');
});

test('a filler opener warns, a plain "A" does not', () => {
  const f = find(findings({ title: 'Understanding OpenClaw Gateways' }), 'title.filler-opener');
  assert.equal(f.severity, 'warn');
  assert.equal(f.value, 'Understanding');
  const junior = findings({ title: 'A Junior Dev Got Fired for AI Code. His Manager Used AI to Review It.' });
  assert.equal(find(junior, 'title.filler-opener'), undefined);
});

test('first three words, colon count and capitalization style are info', () => {
  const list = findings({ title: 'Fix OpenClaw Discord Gateway Error 4014: Missing Intents' });
  assert.deepEqual(
    [find(list, 'title.first-words').severity, find(list, 'title.first-words').value],
    ['info', 'Fix OpenClaw Discord'],
  );
  assert.equal(find(list, 'title.colons').value, 1);
  assert.equal(find(list, 'title.capitalization').value, 'title-case');
  const sentence = findings({ title: 'How I fixed the Discord gateway error after an update' });
  assert.equal(find(sentence, 'title.capitalization').value, 'sentence-case');
  assert.equal(find(findings({ title: 'Fix 6 Common OpenClaw BlueBubbles Errors (Proven Solutions)' }), 'title.colons').value, 0);
});

test('the real fixture titles produce no failure', () => {
  const titles = [
    'Fix 6 Common OpenClaw BlueBubbles Errors (Proven Solutions)',
    'Fix OpenClaw Discord Gateway Error 4014: Missing Intents',
    '5 Budget Oscilloscopes for Hobbyists (Under $100)',
    'Best VPS for OpenClaw in 2026: 5 Providers Compared',
    'A Junior Dev Got Fired for AI Code. His Manager Used AI to Review It.',
    "Age Verification Laws Are Coming for Your Developer Tools: What's Actually Required Before 2027",
  ];
  const report = check(titles.map((title) => ({ title })), { year: YEAR });
  assert.equal(report.hasFailure, false);
});

const GOOD_SUMMARY =
  'BlueBubbles drops the OpenClaw connection for six known reasons. Each has a one-command fix, listed here with the log line that identifies it.';

test('summary length: warn under 70 and over 160, info under 120', () => {
  const s = (n) => 'word '.repeat(Math.ceil(n / 5)).slice(0, n - 1) + '.';
  assert.equal(find(findings({ summary: s(69) }), 'summary.length').severity, 'warn');
  assert.equal(find(findings({ summary: s(70) }), 'summary.length').severity, 'info');
  assert.equal(find(findings({ summary: s(119) }), 'summary.length').severity, 'info');
  assert.equal(find(findings({ summary: s(120) }), 'summary.length'), undefined);
  assert.equal(find(findings({ summary: s(160) }), 'summary.length'), undefined);
  const long = find(findings({ summary: s(161) }), 'summary.length');
  assert.equal(long.severity, 'warn');
  assert.equal(long.value, 161);
});

test('the first 120 and first 80 characters are reported as cut', () => {
  const report = check([{ summary: GOOD_SUMMARY }], { year: YEAR });
  const list = report.candidates[0].findings;
  assert.equal(find(list, 'summary.cut-120').value, GOOD_SUMMARY.slice(0, 120));
  assert.equal(find(list, 'summary.cut-80').value, GOOD_SUMMARY.slice(0, 80));
  assert.equal(find(list, 'summary.cut-80').severity, 'info');
});

test('a summary without closing punctuation warns', () => {
  const f = find(findings({ summary: GOOD_SUMMARY.replace(/\.$/, '') }), 'summary.closing-punctuation');
  assert.equal(f.severity, 'warn');
  assert.equal(find(findings({ summary: GOOD_SUMMARY }), 'summary.closing-punctuation'), undefined);
  assert.equal(find(findings({ summary: GOOD_SUMMARY.replace(/\.$/, '?') }), 'summary.closing-punctuation'), undefined);
});

test('a content-type opener warns', () => {
  const f = find(findings({ summary: 'This article explains how to fix six common BlueBubbles errors in OpenClaw.' }), 'summary.opener');
  assert.equal(f.severity, 'warn');
  assert.equal(f.value, 'This article');
  assert.equal(find(findings({ summary: GOOD_SUMMARY }), 'summary.opener'), undefined);
});

test('HTML, Markdown, line breaks and dashes fail in titles and summaries', () => {
  const cases = [
    ['html', 'Fix <b>bold</b> errors', 'title'],
    ['html', 'Fish &amp; chips', 'title'],
    ['markdown', 'Fix **bold** errors', 'title'],
    ['markdown', 'See [the docs](https://example.com) for the fix.', 'summary'],
    ['markdown', 'Run `npm test` first.', 'summary'],
    ['line-break', 'Two\nlines', 'title'],
    ['dash', 'One \u2014 two', 'title'],
    ['dash', 'Pages 3\u20135 cover the fix.', 'summary'],
  ];
  for (const [kind, text, field] of cases) {
    const report = check([{ [field]: text }], { year: YEAR });
    const f = find(report.candidates[0].findings, `${field}.${kind}`);
    assert.ok(f, `${field}.${kind} for ${JSON.stringify(text)}`);
    assert.equal(f.severity, 'fail');
    assert.equal(report.hasFailure, true);
  }
});

test('text over the schema limits fails: 200 for a title, 500 for a summary', () => {
  assert.equal(find(findings({ title: 'a'.repeat(200) }), 'title.schema-limit'), undefined);
  const t = find(findings({ title: 'a'.repeat(201) }), 'title.schema-limit');
  assert.equal(t.severity, 'fail');
  assert.equal(t.value, 201);
  assert.equal(find(findings({ summary: 'a'.repeat(500) }), 'summary.schema-limit'), undefined);
  assert.equal(find(findings({ summary: 'a'.repeat(501) }), 'summary.schema-limit').severity, 'fail');
});

test('a candidate may carry only a title or only a summary', () => {
  const report = check([{ title: 'Fix it' }, { summary: GOOD_SUMMARY }], { year: YEAR });
  assert.equal(report.candidates[0].measures.summary, undefined);
  assert.equal(report.candidates[1].measures.title, undefined);
  assert.ok(report.candidates[0].findings.every((f) => f.check.startsWith('title.')));
  assert.ok(report.candidates[1].findings.every((f) => f.check.startsWith('summary.')));
});

test('every finding has a check id, severity, message and value', () => {
  const report = check(
    [{ title: 'Understanding (the) Stack Junkie!', summary: 'This article is short' }],
    { year: YEAR },
  );
  for (const f of report.candidates[0].findings) {
    assert.match(f.check, /^(title|summary)\./);
    assert.ok(['info', 'warn', 'fail'].includes(f.severity));
    assert.equal(typeof f.message, 'string');
    assert.ok('value' in f);
  }
});

test('the totals count findings by severity', () => {
  const report = check([{ title: 'Fix it now! (fast)' }], { year: YEAR });
  assert.equal(report.totals.warn, 2);
  assert.equal(report.totals.fail, 0);
  assert.ok(report.totals.info >= 1);
});

test('configuration overrides replace shipped defaults', () => {
  const report = check([{ title: 'a'.repeat(31) }], {
    year: YEAR,
    config: { title: { warnChars: 30 }, siteSuffix: ' - Other' },
  });
  const list = report.candidates[0].findings;
  assert.equal(find(list, 'title.length').severity, 'warn');
  assert.equal(report.candidates[0].measures.title.charsWithSuffix, 39);
});

test('unknown or mistyped configuration keys are rejected with a clear message', () => {
  assert.throws(() => check([{ title: 'x' }], { config: { titel: {} } }), {
    name: 'InputError',
    message: /Unknown configuration key "titel"/,
  });
  assert.throws(() => check([{ title: 'x' }], { config: { title: { warnChar: 1 } } }), {
    message: /Unknown configuration key "title.warnChar"/,
  });
  assert.throws(() => check([{ title: 'x' }], { config: { title: { warnChars: 'many' } } }), {
    message: /"title.warnChars" must be a number/,
  });
  assert.throws(() => check([{ title: 'x' }], { config: { summary: { openerPattern: '(' } } }), {
    message: /"summary.openerPattern" is not a valid regular expression/,
  });
});

test('malformed candidates are rejected with a clear message', () => {
  assert.throws(() => check({ title: 'x' }), { name: 'InputError', message: /array/ });
  assert.throws(() => check([{}]), { message: /Candidate 0 needs a title, a summary or both/ });
  assert.throws(() => check([{ title: 5 }]), { message: /Candidate 0: "title" must be a string/ });
  assert.throws(() => check([{ title: 'x', body: 'y' }]), { message: /Candidate 0: unknown key "body"/ });
  assert.throws(() => check(['x']), { message: /Candidate 0 must be an object/ });
});

test('the shipped configuration has a note for every threshold', async () => {
  const { readFileSync } = await import('node:fs');
  const config = JSON.parse(readFileSync(new URL('../config.default.json', import.meta.url), 'utf8'));
  const leaves = [];
  for (const [k, v] of Object.entries(config)) {
    if (k === 'notes') continue;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      for (const inner of Object.keys(v)) leaves.push(`${k}.${inner}`);
    } else leaves.push(k);
  }
  for (const leaf of leaves) {
    assert.match(config.notes[leaf] ?? '', /research|House/, `note for ${leaf}`);
  }
});

test('with a run folder the entry function writes candidates, report and log under headline/', async () => {
  const fs = await import('node:fs');
  const os = await import('node:os');
  const path = await import('node:path');
  const runDir = fs.mkdtempSync(path.join(os.tmpdir(), 'headline-run-'));
  const candidates = [{ title: 'Fix 6 Common OpenClaw BlueBubbles Errors (Proven Solutions)' }];
  const report = check(candidates, { year: YEAR, runDir });
  const dir = path.join(runDir, 'headline');
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, 'candidates.json'), 'utf8')), candidates);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, 'report.json'), 'utf8')), report);
  assert.match(fs.readFileSync(path.join(dir, 'log.txt'), 'utf8'), /1 candidate.*0 fail/s);
  fs.rmSync(runDir, { recursive: true, force: true });
});

test('without a run folder nothing is written', () => {
  assert.doesNotThrow(() => check([{ title: 'Fix it' }], { year: YEAR }));
});
