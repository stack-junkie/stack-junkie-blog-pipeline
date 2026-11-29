import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, readLibrary, parseFrontmatter } from '../scripts/headline.mjs';

const YEAR = 2026;
const FIXTURES = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');

function findings(candidate, options = {}) {
  return check([candidate], { year: YEAR, ...options }).candidates[0].findings;
}
function find(list, id) {
  return list.find((f) => f.check === id);
}

const BODY = `
1. First fix.
2. Second fix.
3. Third fix.
4. Fourth fix.
5. Fifth fix.
6. Sixth fix.
The plan costs $6/month, saves 4,600 requests, runs on 3.1 and 16.3.6, and passed 82% of 400+ tries. Price $1.00 flat.
`;

// ---- numbers ----

test('a number in the title that the article never mentions warns and is listed', () => {
  const f = find(findings({ title: 'Fix 7 Common Gateway Errors' }, { articleText: BODY }), 'claims.numbers');
  assert.equal(f.severity, 'warn');
  assert.match(f.value, /\b7\b/);
  assert.match(f.message, /7/);
});

test('numbers present in the body pass: integers, decimals, versions, prices, percentages, plus counts, thousands', () => {
  const list = findings(
    { title: 'Run it for $6 on 3.1 and 16.3.6', summary: 'Pays 4,600 requests, 82% pass, 400+ tries, $1.00 flat, 6 fixes.' },
    { articleText: BODY },
  );
  assert.equal(find(list, 'claims.numbers'), undefined);
});

test('a token that is part of a longer body token does not count', () => {
  const f = find(findings({ title: '6 ways' }, { articleText: 'There are 16 options and version 6.5 is out.' }), 'claims.numbers');
  assert.ok(f);
  assert.equal(find(findings({ title: '$6 plan' }, { articleText: 'It costs $6/month.' }), 'claims.numbers'), undefined);
});

test('a numeral from one to twenty matches its spelled-out word, larger numbers do not', () => {
  assert.equal(find(findings({ title: '7 tips' }, { articleText: 'Seven tips follow.' }), 'claims.numbers'), undefined);
  assert.equal(find(findings({ title: '20 tips' }, { articleText: 'Twenty tips follow.' }), 'claims.numbers'), undefined);
  assert.ok(find(findings({ title: '21 tips' }, { articleText: 'Twenty-one tips follow.' }), 'claims.numbers'));
});

test('frontmatter is not part of the body', () => {
  const article = '---\ntitle: "Fix 9 things"\n---\nOnly the body counts here, with 3 items.\n';
  const f = find(findings({ title: 'Fix 9 things' }, { articleText: article }), 'claims.numbers');
  assert.ok(f);
});

test('without article text the number check is skipped', () => {
  assert.equal(find(findings({ title: 'Fix 7 errors' }), 'claims.numbers'), undefined);
});

// ---- library ----

const LIB = [
  { slug: 'a', title: 'Fix 6 Common OpenClaw BlueBubbles Errors (Proven Solutions)', summary: 'Six fixes for the connection drops.', draft: false },
  { slug: 'b', title: 'Run OpenClaw on DigitalOcean: $6/Month VPS Setup', summary: 'A cheap droplet runs OpenClaw all day long.', draft: false },
  { slug: 'c', title: 'Job Search Tools That Helped After 400+ Applications', summary: 'Tools that survived a long search.', draft: true },
  { slug: 'd', title: 'Gemini 3.1 Pro Coding Benchmarks: Developer Results', summary: 'Pass rates on real repository tasks.', draft: false },
];

test('an exact duplicate title fails, ignoring case and whitespace', () => {
  const f = find(
    findings({ title: '  fix 6 common openclaw   bluebubbles errors (proven solutions)' }, { library: LIB }),
    'library.duplicate-title',
  );
  assert.equal(f.severity, 'fail');
  assert.match(f.value, /a/);
});

test('an exact duplicate summary fails', () => {
  const f = find(findings({ summary: 'six fixes for the connection drops.' }, { library: LIB }), 'library.duplicate-summary');
  assert.equal(f.severity, 'fail');
});

test('content word Jaccard at or above 0.8 warns, below it does not', () => {
  const near = find(
    findings({ title: 'Fix 6 Common OpenClaw BlueBubbles Errors Proven Solutions Today' }, { library: LIB }),
    'library.duplicate-title',
  );
  // 8 content words shared out of 9 distinct: 0.89
  assert.equal(near.severity, 'warn');
  const far = find(findings({ title: 'Fix 6 OpenClaw BlueBubbles Errors Today' }, { library: LIB }), 'library.duplicate-title');
  assert.equal(far, undefined);
});

test('the threshold is configurable', () => {
  const list = findings(
    { title: 'Fix 6 OpenClaw BlueBubbles Errors Today' },
    { library: LIB, config: { library: { duplicateJaccardWarn: 0.5 } } },
  );
  assert.equal(find(list, 'library.duplicate-title').severity, 'warn');
});

test('the three nearest titles and summaries are always reported with two decimal scores, drafts included', () => {
  const list = findings({ title: 'Brand new idea about oscilloscopes', summary: 'Something about scopes.' }, { library: LIB });
  const t = find(list, 'library.nearest-title');
  assert.equal(t.severity, 'info');
  assert.equal(t.value.split(';').length, 3);
  assert.match(t.value, /\b\w+ 0\.\d\d/);
  assert.ok(find(list, 'library.nearest-summary'));
  const withDraft = find(findings({ title: 'Job Search Tools That Helped After 400+ Applications' }, { library: LIB }), 'library.duplicate-title');
  assert.equal(withDraft.severity, 'fail');
  assert.match(withDraft.value, /c/);
});

test('the article being checked is excluded from the comparison', () => {
  const list = findings(
    { title: 'Fix 6 Common OpenClaw BlueBubbles Errors (Proven Solutions)' },
    { library: LIB, excludeSlug: 'a' },
  );
  assert.equal(find(list, 'library.duplicate-title'), undefined);
  assert.ok(!/\ba 1\.00/.test(find(list, 'library.nearest-title').value));
});

test('without a library the duplicate checks are skipped', () => {
  const list = findings({ title: 'Anything at all here' });
  assert.equal(list.filter((f) => f.check.startsWith('library.')).length, 0);
});

// ---- title and summary overlap ----

test('a summary that contains the title warns', () => {
  const f = find(
    findings({ title: 'Gateway Error 4014 Fix', summary: 'Gateway Error 4014 fix steps for a bot that cannot connect to the service.' }),
    'summary.repeats-title',
  );
  assert.equal(f.severity, 'warn');
});

test('a summary sharing more than half the title content words warns and reports the share', () => {
  const f = find(
    findings({ title: 'Run OpenClaw on DigitalOcean cheaply', summary: 'Run OpenClaw on DigitalOcean with a small droplet and a short setup.' }),
    'summary.repeats-title',
  );
  assert.equal(f.severity, 'warn');
  assert.match(f.value, /0\.75/);
});

test('exactly half is not enough', () => {
  const f = find(
    findings({ title: 'Alpha beta gamma delta', summary: 'Alpha beta then something unrelated entirely appears here.' }),
    'summary.repeats-title',
  );
  assert.equal(f, undefined);
});

// ---- library reader ----

function writeDir(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'headline-lib-'));
  for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), text);
  return dir;
}

test('frontmatter scalars: plain, single quoted and double quoted, with escaped quotes', () => {
  const fm = parseFrontmatter(
    [
      '---',
      'title: Fix Error 4014: Missing Intents',
      "summary: 'It''s a single quoted summary.'",
      'draft: true',
      '---',
      'body',
    ].join('\n'),
  );
  assert.equal(fm.title, 'Fix Error 4014: Missing Intents');
  assert.equal(fm.summary, "It's a single quoted summary.");
  assert.equal(fm.draft, true);
  const dq = parseFrontmatter('---\ntitle: "Say \\"hi\\" to [brackets]: now"\nsummary: "Back\\\\slash"\n---\n');
  assert.equal(dq.title, 'Say "hi" to [brackets]: now');
  assert.equal(dq.summary, 'Back\\slash');
  assert.equal(dq.draft, undefined);
});

test('the library reader returns slug, title, summary and draft for every mdx file', () => {
  const dir = writeDir({
    'one.mdx': '---\ntitle: One\nsummary: First.\n---\nBody',
    'two.mdx': '---\r\ntitle: "Two"\r\nsummary: \'Second.\'\r\ndraft: true\r\n---\r\nBody',
    'notes.txt': 'ignored',
  });
  const lib = readLibrary(dir).sort((a, b) => a.slug.localeCompare(b.slug));
  assert.deepEqual(lib, [
    { slug: 'one', title: 'One', summary: 'First.', draft: false },
    { slug: 'two', title: 'Two', summary: 'Second.', draft: true },
  ]);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('the fixture library reads with real titles, including one written without quotes', () => {
  const lib = readLibrary(FIXTURES);
  assert.equal(lib.length, 7);
  const by = Object.fromEntries(lib.map((a) => [a.slug, a]));
  assert.equal(by['discord-gateway-4014'].title, 'Fix OpenClaw Discord Gateway Error 4014: Missing Intents');
  assert.match(by['discord-gateway-4014'].summary, /OpenClaw's gateway/);
  assert.equal(by['bluebubbles-errors'].title, 'Fix 6 Common OpenClaw BlueBubbles Errors (Proven Solutions)');
  assert.equal(by['godot-ai-slop'].draft, true);
  assert.equal(by['godot-ai-slop'].title, '4,600 Junk PRs: The Real Truth About AI Slop Hitting Godot');
  assert.equal(by['budget-oscilloscopes'].draft, false);
});

test('a fixture article checked against the fixture library excludes itself', () => {
  const lib = readLibrary(FIXTURES);
  const article = fs.readFileSync(path.join(FIXTURES, 'bluebubbles-errors.mdx'), 'utf8');
  const own = { title: 'Fix 6 Common OpenClaw BlueBubbles Errors (Proven Solutions)' };
  const withSelf = findings(own, { library: lib });
  assert.equal(find(withSelf, 'library.duplicate-title').severity, 'fail');
  const excluded = findings(own, { library: lib, excludeSlug: 'bluebubbles-errors', articleText: article });
  assert.equal(find(excluded, 'library.duplicate-title'), undefined);
  assert.equal(find(excluded, 'claims.numbers'), undefined);
});

test('the shipped fixture titles pass the number check against their own bodies', () => {
  for (const f of fs.readdirSync(FIXTURES)) {
    const text = fs.readFileSync(path.join(FIXTURES, f), 'utf8');
    const title = parseFrontmatter(text).title;
    const list = findings({ title }, { articleText: text });
    assert.equal(find(list, 'claims.numbers'), undefined, `${f}: ${find(list, 'claims.numbers')?.value}`);
  }
});
