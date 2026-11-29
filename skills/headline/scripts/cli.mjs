#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { check, findRun, formatReport, InputError, newRun } from './headline.mjs';

const USAGE = `Usage:
  cli.mjs check [file] [--json] [--year N] [--run ID] [--config FILE]
      Check title and summary candidates (JSON array) from a file, or standard input when no file is given.
  cli.mjs new-run <slug> [--config FILE]
      Create runs/YYYYMMDD-HHMMSS-<slug> and print its id.
`;

function readJson(source, label) {
  let text;
  try {
    text = readFileSync(source, 'utf8');
  } catch (error) {
    throw new InputError(`Cannot read ${label}: ${error.message}`);
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new InputError(`${label} is not valid JSON: ${error.message}`);
  }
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
      help: { type: 'boolean', default: false },
    },
  });
  const [command, arg] = positionals;
  if (values.help || !command) {
    process.stdout.write(USAGE);
    return command ? 0 : 2;
  }
  const config = values.config ? readJson(values.config, 'Configuration file') : undefined;

  if (command === 'new-run') {
    process.stdout.write(`${newRun(arg, { config })}\n`);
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
    const report = check(candidates, { config, year, runDir });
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
