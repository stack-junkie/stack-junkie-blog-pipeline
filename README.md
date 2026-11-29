# Stack Junkie blog pipeline

Agent skills and scripts for producing Stack Junkie articles. Each stage of the pipeline is a separate module that can run alone.

## Modules

| Module | Status | What it does |
|---|---|---|
| `headline` | In progress | Proposes article titles and summaries as a shortlist, checks each candidate with scripts, and learns from which ones get picked. |

## Layout

- `skills/<module>/` holds each installable skill: its `SKILL.md`, reference files and scripts.
- `docs/research/` holds the research each module's rules are based on, with sources.
