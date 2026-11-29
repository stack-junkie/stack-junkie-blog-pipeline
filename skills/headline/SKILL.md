---
name: headline
description: Shortlist of checked titles and summaries for an article, picked by the user. Use when an article needs a title, headline, summary, meta description or standfirst, or when the user wants an existing one reconsidered.
---

# Headline

Write a shortlist of titles and summaries for one article, measure every candidate with the checker, and let the user pick. The model writes, the scripts measure, the user decides. The pick and the rejections go into the taste log, which the next run reads.

The checker is `scripts/cli.mjs` in this skill's folder. Its commands, flags and report format are in [scripts/README.md](scripts/README.md).

## Steps

### 1. Read

Read the whole article, and the brief if the run has one. Then read the taste log:

```
node scripts/cli.mjs history --limit 30
```

Done when you can write two sentences: what the reader has or knows at the end of the article, and who that reader is. Compare the first sentence against the article's final section. Articles often end somewhere other than where they began, and the title has to cover where it ends.

### 2. Draft

Read the section for this article's type in [references/by-type.md](references/by-type.md). Then write 8 titles and 3 summaries.

Each title takes a different **angle**. Use at least five of these, and label each candidate with its angle:

- **Event**: the thing that happened, stated as it happened.
- **Quote**: a line from the article, word for word.
- **Description**: what the piece is and what it covers.
- **Task**: what the reader will be able to do.
- **Finding**: the conclusion, stated as a claim.
- **Number**: the figure from the article that carries the story.
- **Ending**: what the article arrives at in its last section.

Keep the article's current title and summary in the list, marked as current.

The taste log outranks the craft rules below wherever they disagree. Write toward the picked and liked entries, and away from the rejected ones and their stated reasons.

### 3. Check

Start a run, then check the candidates against the article and the site's other articles:

```
node scripts/cli.mjs new-run <article-slug>
node scripts/cli.mjs check candidates.json --article <article file> --library <folder holding the site's articles> --slug <article-slug> --run <run id>
```

Rewrite and recheck until both hold:

- No candidate has a `fail`.
- Every remaining `warn` has a one-line reason you can give the user for keeping the candidate as written.

A `claims.numbers` warn means a figure in the candidate is absent from the article body. Find the figure in the article yourself. Keep the candidate only when the article supports it, and say where.

### 4. Present

Show the shortlist as a table per field: code, text, character count, angle, and any remaining warns with your reason. State your top pick for the title and for the summary, each with one sentence of reasoning. Then wait for the user's reactions.

The user approves exact wording. A reaction such as "like A3 but shorter" starts another round of steps 2 to 4 for that candidate.

### 5. Record

Record the outcome once per field, in the user's own words for each reason:

```
node scripts/cli.mjs record decision.json --run <run id>
```

When a rejection names a phrase or a pattern, propose a `ban` for it and run it on the user's yes.

Hand the approved title and summary back to whoever asked. Write them into the article file only when asked to.

## Craft rules

These hold for every article type.

**Title**

- Deliver what it promises. Every count, fix, test and verdict in the title is in the article.
- Subject in the first three words: the tool, the error or the task the reader has in hand.
- Stands alone. A reader who sees only the title knows what the thing is and what they get.
- Concrete nouns and active verbs, in plain words the reader would type.
- One idea, with plain punctuation.
- 45 to 55 characters is the target. Go longer when each extra word carries a fact.
- Capitalize the way the site's most recent articles do.
- A year belongs only in an article that is dated by design, such as a price comparison.
- Use numerals for numbers.

**Summary**

- Add what the title lacks. Reuse as few of the title's words as you can.
- The first 120 characters carry the point and name the concrete subject. Total length is 120 to 160.
- One or two complete sentences, ending with a period.
- State the outcome or the answer.
- Use the same grammatical person as the article.

**Both**

- Write the candidate a person would write on a first try at a plain statement. The checker's `lint` findings name wording that readers associate with machine writing.
- The research behind these rules is in `docs/research/` of the pipeline repository. Studies of what raises clicks are weak and mostly from news sites, so treat the rules as editorial standards and let the user's picks settle the rest.
