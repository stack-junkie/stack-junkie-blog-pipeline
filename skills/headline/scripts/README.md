# headline scripts

Checks title and summary candidates from their text alone. Node 24, no installed dependencies.

## Commands

```
node skills/headline/scripts/cli.mjs check [file] [--json] [--year N] [--run ID] [--config FILE] [--article FILE] [--library DIR] [--slug SLUG]
node skills/headline/scripts/cli.mjs new-run <slug> [--config FILE]
```

- `check` reads a JSON array of candidates from a file, or from standard input when no file is given. Each candidate is `{ "id"?, "title"?, "summary"? }` with at least a title or a summary.
- `--json` prints the report as JSON. Without it the report is plain text.
- `--year` sets the current year (default: the system year).
- `--article FILE` is the article (an .mdx file; a leading frontmatter block is ignored). It turns on the number check.
- `--library DIR` is a directory of existing .mdx articles, read for `title`, `summary` and `draft` from their frontmatter (plain, single-quoted and double-quoted single-line values). The slug is the file name without the extension. It turns on the duplicate checks.
- `--slug SLUG` leaves that library entry out of the comparison, so the article being checked is not compared with itself.
- A check whose input is missing is skipped without a message.
- `--run ID` writes `candidates.json`, `report.json` and `log.txt` into `<run folder>/headline/`.
- `new-run <slug>` creates `runs/YYYYMMDD-HHMMSS-<slug>/` in local time and prints the id. `runs/` is ignored by git.
- Exit status: 0 normally, 1 when any candidate has a `fail` finding, 2 for malformed input or configuration.

## Entry function

```js
import { check } from './headline.mjs';
const report = check(candidates, { config, year, runDir, articleText, library, excludeSlug });
```

Candidates and an options object go in, a report comes out. The context options are all optional:

- `articleText`: the article as a string. Enables `claims.numbers`.
- `library`: an array of `{ slug, title, summary, draft }`. Enables the `library.*` checks. Drafts are compared too.
- `excludeSlug`: the slug to leave out of the library comparison.

`readLibrary(dir)` and `parseFrontmatter(text)` are exported for callers that read files themselves.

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
| `summary.titleOverlapMax` | 0.5 | Same file, title and summary overlap row |
| `library.duplicateJaccardWarn` | 0.8 | House threshold |
| `patterns.measured` / `patterns.house` / `patterns.count-only` | `skills/headline/patterns/<tier>.json` | House values. Relative paths resolve against the repository root; absolute paths may point anywhere |

## Checks

Title: `title.length`, `title.pixels`, `title.brackets`, `title.separator-or-site`, `title.year`, `title.stale-year`, `title.exclamation`, `title.filler-opener`, `title.first-words`, `title.colons`, `title.capitalization`.

Summary: `summary.length`, `summary.pixels`, `summary.cut-120`, `summary.cut-80`, `summary.closing-punctuation`, `summary.opener`.

Both (`title.` or `summary.` prefix): `html`, `markdown`, `line-break`, `dash` (em or en dash) and `schema-limit`, all `fail`.

Only four digit tokens starting with 19 or 20 count as years, so an error code such as 4014 is not a year. A year before the current year warns; the current year and later years do not.

Context checks (each runs only when its input is given, except the pattern lists and the overlap check, which need only the candidate text):

- `lint.measured` (warn), `lint.house` (warn), `lint.count-only` (info): one finding per pattern and field. The message and value name the tier, the pattern label, the matched text and the field.
- `claims.numbers` (warn): numbers in the title or summary that do not appear in the article body. Needs `articleText`.
- `library.duplicate-title`, `library.duplicate-summary`: fail on an exact match after case and whitespace normalization, warn when content word Jaccard similarity is at or above `library.duplicateJaccardWarn`. Needs `library`.
- `library.nearest-title`, `library.nearest-summary` (info): the three nearest entries with scores to two decimals. Needs `library` with at least one other entry.
- `summary.repeats-title` (warn): the summary contains the title, or more than `summary.titleOverlapMax` of the title's content words appear in the summary. Needs both fields on a candidate.

## Number check

Numeric tokens are integers, decimals, versions such as 3.1 or 16.3.6, prices such as $6 or $1.00, percentages, counts with a plus sign such as 400+, and numbers with thousands separators such as 4,600. Tokens are normalized by stripping currency symbols, percent signs, thousands separators, a trailing plus sign and a trailing ".00", then looked up among the normalized numeric tokens of the body. A token inside a longer body token does not count, so 6 does not match 16 or 6.5, while $6 matches "$6/month". A numeral from 1 to 20 also matches its spelled-out word. Missing tokens are listed in the finding value.

Content words are lowercase alphanumeric tokens with a small English stop list removed.

## Pattern lists

Three JSON files under `skills/headline/patterns/`, each a list of `{ "label", "pattern", "appliesTo", "note" }`. `pattern` is a regular expression source matched case-insensitively; `appliesTo` is `title`, `summary` or `both`. `measured.json` holds rows backed by a measured study, `house.json` ships empty, and `count-only.json` holds catalog, opinion and high false positive rows. A hit means review, not rejection.
