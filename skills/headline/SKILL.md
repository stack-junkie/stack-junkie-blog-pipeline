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

Then write two things and show them to the user:

- **The point**: one or two sentences saying what the article is about, in the article's own terms. Compare it against the final section. Articles often end somewhere other than where they began, and the point has to cover where it ends.
- **The elements**: the three to six concrete things the article turns on, such as a name, an event, a quoted line or a figure, each in the author's wording.

Done when the user has confirmed or corrected both. Every candidate is built from them, so a wrong point makes every candidate wrong.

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

Every candidate states the point and carries as many of the elements as it can hold. Build candidates out of the author's own phrases and keep the article's register: a first-person account with jokes gets a title that sounds like its author.

Keep the article's current title and summary in the list, marked as current. When the author wrote the current title, also include a version of it with the smallest repair it needs, such as adding the name of the thing it is about.

The taste log outranks the craft rules below wherever they disagree. Write toward the picked and liked entries, and away from the rejected ones and their stated reasons.

### 3. Check

Start a run, then check the candidates against the article and the site's other articles:

```
node scripts/cli.mjs new-run <article-slug>
node scripts/cli.mjs check candidates.json --article <article file> --library <folder holding the site's articles> --slug <article-slug> --run <run id>
```

Rewrite and recheck until both hold:

- Every candidate reads cold. Go through each one noun by noun as a stranger would, and for each ask "what is that?" and "about what?". A candidate that leaves either unanswered is rewritten.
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

- Carry the point and the elements first. The rules below rank under that.
- Deliver what it promises. Every count, fix, test and verdict in the title is in the article.
- Name the thing the article is about: the tool, the game, the error or the task.
- Reads **cold**. The reader has seen nothing but the title. Each noun in it is either a name they know or is explained by the words around it. A reference only the article explains, such as "my hook", "the 100%" or "ask me first", gets replaced with a plain description of what it is and what it was for.
- Gives a reason to read: the problem the reader recognizes, and that the article has the way out.
- Concrete nouns and active verbs, in the author's words.
- Length follows content. Search results show roughly the first 45 to 55 characters, so put the name and the strongest element there when the wording allows, and tell the user where a long title gets cut.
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
