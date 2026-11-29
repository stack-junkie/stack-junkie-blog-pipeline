#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { ban, check, findRun, formatHistory, formatReport, history, InputError, newRun, readLibrary, record } from './headline.mjs';

const USAGE = `Usage:
  cli.mjs check [file] [--json] [--year N] [--run ID] [--config FILE]
            [--article FILE] [--library DIR] [--slug SLUG]
      Check title and summary candidates (JSON array) from a file, or standard input when no file is given.
      --article checks numbers against the article body, --library compares against the .mdx files in a directory,
      --slug leaves that article out of the comparison.
  cli.mjs new-run <slug> [--config FILE]
      Create runs/YYYYMMDD-HHMMSS-<slug> and print its id.
  cli.mjs record [file] [--run ID] [--config FILE]
      Append one decision (JSON from a file or standard input) to the taste log.
  cli.mjs ban "<phrase or regex>" [--regex] [--applies-to title|summary|both] [--label TEXT] [--note TEXT] [--config FILE]
      Add a phrase to the house pattern list, so check warns on it.
  cli.mjs history [--field title|summary] [--limit N] [--json] [--config FILE]
      Print the most recent taste log entries, newest first.

Without --config, headline.config.json in the current directory is used when it exists.
`;

function readJson(source, label) {
  let text;
  try {
    text = readFileSync(source, 'utf8');
  } catch (error) {
    throw new InputError(`Cannot read ${label}: ${error.message}`);
  }
  try {
    // PowerShell pipes and some editors put a byte order mark first.
    return JSON.parse(text.replace(/^FEFF/, ''));
  } catch (error) {
    throw new InputError(`${label} is not valid JSON: ${error.message}`);
  }
}

function readText(file, label) {
  try {
    return readFileSync(file, 'utf8');
  } catch (error) {
    throw new InputError(`Cannot read ${label}: ${error.message}`);
  }
}

function loadLibrary(dir) {
  try {
    return readLibrary(dir);
  } catch (error) {
    throw new InputError(`Cannot read library directory ${dir}: ${error.message}`);
  }
}

const USER_CONFIG = 'headline.config.json';

function loadUserConfig(file) {
  if (file) return readJson(file, 'Configuration file');
  const local = path.join(process.cwd(), USER_CONFIG);
  return existsSync(local) ? readJson(local, `Configuration file ${local}`) : undefined;
}

function main(argv) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      json: { type: 'boolean', default: false },
      year: { type: 'string' },
      run: { type: 'string' },
      config: { type: 'string' },
      article: { type: 'string' },
      library: { type: 'string' },
      slug: { type: 'string' },
      regex: { type: 'boolean', default: false },
      'applies-to': { type: 'string' },
      label: { type: 'string' },
      note: { type: 'string' },
      field: { type: 'string' },
      limit: { type: 'string' },
      help: { type: 'boolean', default: false },
    },
  });
  const [command, arg] = positionals;
  if (values.help || !command) {
    process.stdout.write(USAGE);
    return command ? 0 : 2;
  }
  const config = loadUserConfig(values.config);

  if (command === 'new-run') {
    process.stdout.write(`${newRun(arg, { config })}\n`);
    return 0;
  }

  if (command === 'record') {
    const decision = arg && arg !== '-' ? readJson(arg, `Decision file ${arg}`) : readJson(0, 'Standard input');
    const entry = record(decision, { config, runId: values.run });
    process.stdout.write(`Recorded ${entry.field} decision for ${entry.slug} on ${entry.date}
`);
    return 0;
  }

  if (command === 'ban') {
    const entry = ban(arg, { config, regex: values.regex, appliesTo: values['applies-to'], label: values.label, note: values.note });
    process.stdout.write(`Banned ${entry.pattern} (${entry.appliesTo})
`);
    return 0;
  }

  if (command === 'history') {
    let limit;
    if (values.limit !== undefined) {
      limit = Number(values.limit);
      if (!Number.isInteger(limit)) throw new InputError(`--limit must be a whole number, got "${values.limit}"`);
    }
    const entries = history({ config, field: values.field, limit, onWarning: (m) => process.stderr.write(`${m}
`) });
    process.stdout.write(values.json ? `${JSON.stringify(entries, null, 2)}
` : formatHistory(entries));
    return 0;
  }

  if (command === 'check') {
    let year;
    if (values.year !== undefined) {
      year = Number(values.year);
      if (!Number.isInteger(year)) throw new InputError(`--year must be a whole number, got "${values.year}"`);
    }
    const candidates = arg && arg !== '-' ? readJson(arg, `Candidates file ${arg}`) : readJson(0, 'Standard input');
    const runDir = values.run ? findRun(values.run, { config }) : undefined;
    const articleText = values.article ? readText(values.article, `Article file ${values.article}`) : undefined;
    const library = values.library ? loadLibrary(values.library) : undefined;
    const report = check(candidates, { config, year, runDir, articleText, library, excludeSlug: values.slug });
    process.stdout.write(values.json ? `${JSON.stringify(report, null, 2)}\n` : formatReport(report));
    return report.hasFailure ? 1 : 0;
  }

  throw new InputError(`Unknown command "${command}"\n${USAGE}`);
}

try {
  process.exitCode = main(process.argv.slice(2));
} catch (error) {
  if (error instanceof InputError || error.code === 'ERR_PARSE_ARGS_UNKNOWN_OPTION') {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 2;
  } else {
    throw error;
  }
}
