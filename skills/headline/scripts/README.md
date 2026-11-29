# headline scripts

Checks title and summary candidates from their text alone. Node 24, no installed dependencies.

## Commands

```
node skills/headline/scripts/cli.mjs check [file] [--json] [--year N] [--run ID] [--config FILE]
node skills/headline/scripts/cli.mjs new-run <slug> [--config FILE]
```

- `check` reads a JSON array of candidates from a file, or from standard input when no file is given. Each candidate is `{ "id"?, "title"?, "summary"? }` with at least a title or a summary.
- `--json` prints the report as JSON. Without it the report is plain text.
- `--year` sets the current year (default: the system year).
- `--run ID` writes `candidates.json`, `report.json` and `log.txt` into `<run folder>/headline/`.
- `new-run <slug>` creates `runs/YYYYMMDD-HHMMSS-<slug>/` in local time and prints the id. `runs/` is ignored by git.
- Exit status: 0 normally, 1 when any candidate has a `fail` finding, 2 for malformed input or configuration.

## Entry function

```js
import { check } from './headline.mjs';
const report = check(candidates, { config, year, runDir });
```

Candidates and an options object go in, a report comes out. Further inputs (article text, a library of existing articles, pattern lists) are added as options without changing the call shape.

Report shape:

```
{
  year, hasFailure,
  totals: { info, warn, fail },
  candidates: [{
    index, id?, title?, summary?,
    measures: { title?: { chars, charsWithSuffix, pixels }, summary?: { chars, pixels } },
    findings: [{ check, severity: 'info' | 'warn' | 'fail', message, value }]
  }]
}
```

## Configuration

Shipped defaults live in `skills/headline/config.default.json`. A file passed with `--config` (or the `config` option) overrides any subset of keys. Unknown keys, wrong types and an invalid `summary.openerPattern` are rejected with a message. A relative `runsDir` is resolved against the repository root.

The `notes` object in the default file has one entry per setting, naming the research file it rests on or saying it is a house threshold. The title length thresholds apply to the title without the suffix, so 45 and 55 correspond to the research file's 60 and 70 character title tag bands with the 15 character suffix.

| Setting | Default | Basis |
|---------|---------|-------|
| `siteSuffix` | `" \| Stack Junkie"` | House value |
| `siteName` | `Stack Junkie` | House value |
| `runsDir` | `runs` | House value |
| `title.infoChars` / `title.warnChars` | 45 / 55 | docs/research/rendering/2026-11-28-title-summary-rendering.md, check C1 |
| `title.schemaMaxChars` | 200 | House threshold (content schema) |
| `title.pixelFontSize` | 20 | Same file, section 2.2 and check C2. Estimate only, never warned on |
| `title.fillerOpeners` | stoplist | docs/research/titles/2026-11-28-title-evidence.md |
| `summary.warnMinChars` | 70 | House threshold, same file as above, check C12 |
| `summary.infoMaxChars` / `summary.warnMaxChars` | 120 / 160 | Rendering file, check C12 and section 2.6 |
| `summary.schemaMaxChars` | 500 | House threshold (content schema) |
| `summary.pixelFontSize` | 14 | Rendering file, section 2.2 and check C13. Estimate only |
| `summary.openerPattern` | content-type openers | docs/research/summaries/2026-11-28-summaries-and-machine-tells.md |

## Checks

Title: `title.length`, `title.pixels`, `title.brackets`, `title.separator-or-site`, `title.year`, `title.stale-year`, `title.exclamation`, `title.filler-opener`, `title.first-words`, `title.colons`, `title.capitalization`.

Summary: `summary.length`, `summary.pixels`, `summary.cut-120`, `summary.cut-80`, `summary.closing-punctuation`, `summary.opener`.

Both (`title.` or `summary.` prefix): `html`, `markdown`, `line-break`, `dash` (em or en dash) and `schema-limit`, all `fail`.

Only four digit tokens starting with 19 or 20 count as years, so an error code such as 4014 is not a year. A year before the current year warns; the current year and later years do not.
