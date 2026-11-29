import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CLI = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'cli.mjs');
const BLUEBUBBLES = {
  title: 'Fix 6 Common OpenClaw BlueBubbles Errors (Proven Solutions)',
  summary:
    'BlueBubbles drops the OpenClaw connection for six known reasons. Each has a one-command fix, listed here with the log line that identifies it.',
};

function run(args, input) {
  const r = spawnSync(process.execPath, [CLI, ...args], { input, encoding: 'utf8' });
  return { status: r.status, out: r.stdout, err: r.stderr };
}

function tmp() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'headline-cli-'));
}

test('check --json prints a report from standard input, with a bracket warning, and exits 0', () => {
  const r = run(['check', '--json', '--year', '2026'], JSON.stringify([BLUEBUBBLES]));
  assert.equal(r.status, 0);
  const report = JSON.parse(r.out);
  const f = report.candidates[0].findings.find((x) => x.check === 'title.brackets');
  assert.equal(f.severity, 'warn');
  assert.equal(report.hasFailure, false);
});

test('check prints a readable report by default', () => {
  const r = run(['check', '--year', '2026'], JSON.stringify([BLUEBUBBLES]));
  assert.equal(r.status, 0);
  assert.match(r.out, /Candidate 0/);
  assert.match(r.out, /warn\s+title\.brackets/);
  assert.match(r.out, /0 fail/);
});

test('check reads candidates from a file', () => {
  const dir = tmp();
  const file = path.join(dir, 'c.json');
  fs.writeFileSync(file, JSON.stringify([BLUEBUBBLES]));
  const r = run(['check', file, '--json']);
  assert.equal(r.status, 0);
  assert.equal(JSON.parse(r.out).candidates.length, 1);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('exit status is 1 only when a candidate has a failure', () => {
  const bad = run(['check', '--json'], JSON.stringify([{ title: 'One \u2014 two' }]));
  assert.equal(bad.status, 1);
  assert.equal(JSON.parse(bad.out).hasFailure, true);
  const warnOnly = run(['check', '--json'], JSON.stringify([{ title: 'Fix it now!' }]));
  assert.equal(warnOnly.status, 0);
});

test('malformed input and unknown configuration keys exit 2 with a message on stderr', () => {
  const notJson = run(['check'], 'not json');
  assert.equal(notJson.status, 2);
  assert.match(notJson.err, /not valid JSON/);
  const badCandidate = run(['check'], JSON.stringify([{ nope: 1 }]));
  assert.equal(badCandidate.status, 2);
  assert.match(badCandidate.err, /unknown key "nope"/);

  const dir = tmp();
  const cfg = path.join(dir, 'cfg.json');
  fs.writeFileSync(cfg, JSON.stringify({ titel: {} }));
  const badConfig = run(['check', '--config', cfg], JSON.stringify([{ title: 'x' }]));
  assert.equal(badConfig.status, 2);
  assert.match(badConfig.err, /Unknown configuration key "titel"/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('new-run creates runs/YYYYMMDD-HHMMSS-<slug> in the configured location and prints the id', () => {
  const dir = tmp();
  const cfg = path.join(dir, 'cfg.json');
  const runs = path.join(dir, 'runs');
  fs.writeFileSync(cfg, JSON.stringify({ runsDir: runs }));
  const r = run(['new-run', 'my-article', '--config', cfg]);
  assert.equal(r.status, 0);
  const id = r.out.trim();
  assert.match(id, /^\d{8}-\d{6}-my-article$/);
  assert.ok(fs.statSync(path.join(runs, id)).isDirectory());
  fs.rmSync(dir, { recursive: true, force: true });
});

test('new-run rejects a slug that is not a plain slug', () => {
  const r = run(['new-run', '../escape']);
  assert.equal(r.status, 2);
  assert.match(r.err, /slug/);
});

test('check --run writes candidates, report and log into the run folder', () => {
  const dir = tmp();
  const cfg = path.join(dir, 'cfg.json');
  fs.writeFileSync(cfg, JSON.stringify({ runsDir: path.join(dir, 'runs') }));
  const id = run(['new-run', 'demo', '--config', cfg]).out.trim();
  const r = run(['check', '--json', '--run', id, '--config', cfg, '--year', '2026'], JSON.stringify([BLUEBUBBLES]));
  assert.equal(r.status, 0);
  const sub = path.join(dir, 'runs', id, 'headline');
  assert.deepEqual(fs.readdirSync(sub).sort(), ['candidates.json', 'log.txt', 'report.json']);
  assert.equal(JSON.parse(fs.readFileSync(path.join(sub, 'report.json'), 'utf8')).candidates.length, 1);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('check --run with an unknown run id exits 2', () => {
  const dir = tmp();
  const cfg = path.join(dir, 'cfg.json');
  fs.writeFileSync(cfg, JSON.stringify({ runsDir: path.join(dir, 'runs') }));
  const r = run(['check', '--run', '20990101-000000-none', '--config', cfg], JSON.stringify([BLUEBUBBLES]));
  assert.equal(r.status, 2);
  assert.match(r.err, /Run folder not found/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('runs/ is ignored by git', () => {
  const root = path.join(path.dirname(CLI), '..', '..', '..');
  const r = spawnSync('git', ['check-ignore', 'runs/x'], { cwd: root, encoding: 'utf8' });
  assert.equal(r.status, 0);
});

const FIXTURES = path.join(path.dirname(CLI), '..', 'tests', 'fixtures');

test('check with --article, --library and --slug reports a number the article lacks and skips the article itself', () => {
  const candidate = [
    {
      title: 'Fix 7 Common OpenClaw BlueBubbles Errors (Proven Solutions)',
      summary: 'BlueBubbles drops the OpenClaw connection for known reasons, each with a one-command fix.',
    },
  ];
  const r = run(
    [
      'check',
      '--json',
      '--year',
      '2026',
      '--article',
      path.join(FIXTURES, 'bluebubbles-errors.mdx'),
      '--library',
      FIXTURES,
      '--slug',
      'bluebubbles-errors',
    ],
    JSON.stringify(candidate),
  );
  assert.equal(r.status, 0);
  const findings = JSON.parse(r.out).candidates[0].findings;
  const numbers = findings.find((f) => f.check === 'claims.numbers');
  assert.equal(numbers.severity, 'warn');
  assert.match(numbers.value, /7/);
  assert.equal(findings.find((f) => f.check === 'library.duplicate-title'), undefined);
  assert.ok(findings.find((f) => f.check === 'library.nearest-title'));
});

test('check exits 2 when the article file or library directory cannot be read', () => {
  const input = JSON.stringify([{ title: 'Anything at all' }]);
  assert.equal(run(['check', '--article', path.join(FIXTURES, 'missing.mdx')], input).status, 2);
  assert.equal(run(['check', '--library', path.join(FIXTURES, 'missing-dir')], input).status, 2);
});

test('check accepts input that starts with a byte order mark', () => {
  const result = spawnSync(process.execPath, [CLI, 'check', '--json'], {
    input: '﻿[{"title":"OpenClaw on Windows with WSL2"}]',
    encoding: 'utf8',
  });
  assert.equal(result.status, 0);
  assert.equal(JSON.parse(result.stdout).candidates.length, 1);
});
