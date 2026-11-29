# Summaries and machine tells: evidence for a summary and title generator

Research date: 2026-11-28. Status: findings only. Nothing here has been implemented.

This note extends the broad pass in `2026-11-28-article-metadata-best-practices.md` (Google snippet and title documentation, Open Graph, RSS and Atom, headline experiments). It does not repeat those findings. Where a finding below depends on one there, it cites the earlier note.

## Question

1. What evidence and craft standards exist for the single string of about 120 to 160 characters that serves as meta description, social card description, RSS description and visible standfirst on a technical blog?
2. Which measurable signs mark short copy as machine-written, which of those can a deterministic script detect on a title or a one to two sentence summary, and how often will it be wrong?

## How to read this file

Confidence labels used in every table:

- **Peer-reviewed**: journal or conference paper with an identifiable dataset.
- **Preprint**: arXiv or similar, not yet confirmed as reviewed by this note.
- **First-party standard**: a style guide, specification or documentation page published by the organization that owns the practice.
- **Curated catalog**: a maintained list of observed patterns, with no measurement attached to each entry.
- **Vendor study**: an SEO or marketing vendor's own data. Sample size and date given.
- **Opinion**: a practitioner's advice with no data.
- **Folklore**: repeated advice that could not be traced (collected at the end).

Where a page shows no date, the date column says "undated, read 2026-11-28". The phrase "not read in full" means only an abstract, excerpt or summary was available to this note.

---

## Area A: Summaries

### A1. Journalism and content-design craft (standfirst, dek, summary)

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| A1.1 | The Guardian Foundation glossary describes a standfirst as the words that link the headline to the story, set larger than body text and smaller than the headline. | https://theguardianfoundation.org/assets/files/newspaper-terminology-october-2022.pdf (seen through a search excerpt, not read in full) | 2022-10 | First-party standard (excerpt) |
| A1.2 | Guardian and Observer style guide: use active verbs, particularly in news headlines. No text on standfirsts was retrieved. The guide's own site blocked fetching; the entry was seen on a mirror. | https://www.inkl.com/news/guardian-and-observer-style-guide-h (mirror) | undated | First-party standard (mirror, partial) |
| A1.3 | A university style guide says the subhead should not reuse words from the main headline and should tell the reader something the headline does not. | https://olemiss.edu/marcomm/news-and-media/copy-style-guide/headlines-cutlines-bylines/ | undated, read 2026-11-28 | Opinion (one institution's style sheet, not a news organization) |
| A1.4 | A checklist attributed to the American Press Institute asks for concrete nouns and active, present-tense verbs in headlines. Seen only in a secondary excerpt, not on the institute's own site. | https://pressbooks.ccconline.org/medianewsandreporting/chapter/writing-headlines/ and search excerpt | undated | Opinion (secondary) |
| A1.5 | A Poynter piece argues a fresh verb can lift a headline's click rate. No dataset was named in the excerpt. | https://www.poynter.org/news/9-tips-writing-stronger-headlines (excerpt) | not verified | Opinion |
| A1.6 | GOV.UK publishing guidance on summaries: keep to 160 characters including spaces; put the main point inside the first 160; use as few words from the title as possible; include keywords the title lacks; write in the active voice with a verb; do not name the content type or open with "this consultation is about"; end with a full stop. | https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/summaries/ | undated, read 2026-11-28 | First-party standard |
| A1.7 | GOV.UK title guidance: 65 characters or fewer; put common search terms first; do not repeat yourself; do not name the content type; avoid vague titles. | https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-titles/ | undated, read 2026-11-28 | First-party standard |
| A1.8 | A GOV.UK blog post says summaries should show whether the page is what the user wants, be plain, about 140 characters, and end with a full stop. The post says it draws on a meeting with editors and cites no usability or analytics data. | https://insidegovuk.blog.gov.uk/2013/11/28/bypass-the-blurb/ | 2013-11-28 | First-party standard (no data behind it) |
| A1.9 | A US federal web standard asks for a unique, plain-language description of 50 to 160 characters with the most important information first. Status "Pending". | https://standards.digital.gov/standards/meta-page-description/ | 2024-09-26 | First-party standard |

Search did not return BBC News, AP Stylebook or Reuters handbook text on standfirsts or summaries. Their position is unknown to this note.

### A2. Nielsen Norman Group

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| A2.1 | Microcontent (titles, headlines, summaries, subject lines) must make sense out of context, use plain language, avoid puns and cute wording, and put keywords first. Page titles 40 to 60 characters. Summaries "introduce long content" and give a shortcut to the main points. Little quantitative data in the article. | https://www.nngroup.com/articles/microcontent-how-to-write-headlines-page-titles-and-subject-lines/ | 2017-01-29 | First-party standard (original research org, guidance article) |
| A2.2 | Inverted pyramid: the first sentence carries the main point; put a summary or key-point list near the top; readers who skim can stop at any point and still get the main point. No sample sizes given. | https://www.nngroup.com/articles/inverted-pyramid/ | 2018-02-11 | First-party standard (guidance article) |
| A2.3 | Original 1997 test: 79% of users always scanned new pages. In the writing comparison, usability improved over a promotional-language control by 58% (concise), 47% (scannable), 27% (objective, not promotional) and 124% (all three combined). The article does not state the number of participants. | https://www.nngroup.com/articles/how-users-read-on-the-web/ | 1997-09-30 | Original research (old, sample size not stated) |
| A2.4 | Front-loaded headlines: eyetracking shows readers attend to the first words. See earlier note, finding 1.16. | https://www.nngroup.com/articles/headings-pickup-lines/ | 2015-08-09 | First-party standard |
| A2.5 | People often share or judge from headlines and summaries without reading further. NN/g cites the Social Clicks study, which found 59% of shared links on one platform got no clicks (2.8 million shares, 9.6 million clicks, 59,088 resources). | Gabielkov et al., https://hal.archives-ouvertes.fr/hal-01281190 (figures from search snippets, paper not read in full) | 2016 | Peer-reviewed (conference paper, not read in full) |

### A3. Meta description studies

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| A3.1 | Google's own examples. Bad: a keyword list ("Sewing supplies, yarn, colored pencils..."). Better: "Get everything you need to sew your next garment." Bad: the same line on every article. Better: a line specific to one article. Bad: "Eggs are a source of joy in everyone's life." Better: a line that says what the page teaches and the time it takes. Bad: "Mechanical pencil" (too short). Better: one with a specific benefit. Google states descriptions should "accurately summarize the whole page". Note that Google's own good example for the egg page uses the phrase "complete guide", so a ban on that phrase has no support in Google's text. | https://developers.google.com/search/docs/appearance/snippet | undated, read 2026-11-28 | First-party standard |
| A3.2 | Microsoft Learn contributor guide: description of 120 to 165 characters including spaces; describe the specific scenario or benefit; "entice users to click"; primary keyword near the start; be specific about product, feature and error names. States an effect on click rate without data. | https://learn.microsoft.com/en-us/contribute/content/seo-reference | page dated 2023-12-04, updated 2024-03-05 | First-party standard (no data behind the click-rate claim) |
| A3.3 | Description replacement and length findings (20,000 keywords, 62.78% replaced; length had little effect). Already recorded as earlier note finding 2.5. | https://ahrefs.com/blog/meta-description-study/ | 2020-10 | Vendor study (n = 20,000 keywords) |
| A3.4 | An SEO vendor's survey of about 500 people: 62.9% named the meta description as the factor that most influenced their click. Self-report, not behavior; the write-up itself doubts the sample is large enough. | https://www.improvemysearchranking.com/survey-reveals-meta-description-branding-meta-title-influence-search-ctr/ and https://www.elixirrdigital.com/2020/02/26/search-click-through-rates-the-power-of-meta-descriptions/ | 2020-02 | Vendor study (survey, n about 500) |
| A3.5 | A vendor page reports 28,534 data points and equal average click rate for descriptions of 120 to 155 and 155 to 200 characters. Method is not described. | https://seojuice.com/tools/seo-mythbusters/does-meta-description-length-matter/ | not verified | Vendor study (method not described, treat as weak) |
| A3.6 | No study was found that isolates the effect of query terms, a number, a concrete outcome or a call to action in a description on click rate with randomization or a stated method. The search for it returned only surveys and observational data. | searches 2026-11-28 | n/a | Absence of evidence |

### A4. Technical documentation standards for short descriptions

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| A4.1 | DITA 1.3 `shortdesc`: purpose is link previews and search results; "one or two sentences of no more than 50 words"; complete sentences for concept and task topics; must not simply repeat the title; for a task, say what it helps the user accomplish or why it matters; for a concept, answer "What is this?" and state the main point. | https://docs.oasis-open.org/dita/dita/v1.3/errata02/os/complete/part3-all-inclusive/langRef/base/shortdesc.html | OASIS standard, errata 02 | First-party standard |
| A4.2 | MDN: the description meta tag is "a short and accurate summary of the content of the page". No length limit, no social-sharing guidance on that page. | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name | undated, read 2026-11-28 | First-party standard |
| A4.3 | Google developer documentation style guide, headings page: sentence case; descriptive and unique; task titles start with a bare infinitive; avoid leading -ing forms; one h1 per page. The page has no rule for summaries or descriptions. | https://developers.google.com/style/headings | undated, read 2026-11-28 | First-party standard |
| A4.4 | Microsoft Learn: meta title 30 to 65 characters and written in title case. Conflicts with Google's sentence-case rule, so capitalization style is a house choice, not a settled standard. | https://learn.microsoft.com/en-us/contribute/content/seo-reference | 2024-03-05 | First-party standard |
| A4.5 | npm `package.json`: `description` is a string that helps people find the package in npm search. No length or style rule was found. | https://docs.npmjs.com/cli/v10/configuring-npm/package-json/ (seen through search, not read in full) | undated | First-party standard (partial) |
| A4.6 | GitHub repository description: the README docs page says nothing about the repository description field. The 350 character limit and style advice were not verified. | https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes | undated, read 2026-11-28 | Not established |
| A4.7 | The Microsoft Writing Style Guide itself (as opposed to the Learn contributor SEO page) was not found to cover meta descriptions. | https://learn.microsoft.com/en-us/style-guide/welcome/ (search only) | n/a | Not established |

### A5. Abstracts and summaries that transfer

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| A5.1 | Structured abstracts are generally longer, more informative and easier to search than traditional abstracts. Readability gains were weaker when abstracts were equated for length and the early studies used simplified abstracts and students. Applies to 150 to 250 word journal abstracts; no result for 160-character strings. | Hartley 2004 review, https://pmc.ncbi.nlm.nih.gov/articles/PMC442180 (abstract level) | 2004 | Peer-reviewed (abstract level) |
| A5.2 | "Bottom line up front" and the inverted pyramid are first-party style advice from NN/g and GOV.UK (A1.6, A2.2). No controlled study of BLUF for 1 to 2 sentence summaries was found. | searches 2026-11-28 | n/a | Absence of evidence |
| A5.3 | No readability study specific to one or two sentence summaries was found. DITA's 50 word ceiling and GOV.UK's 160 character cap are standards, not experimental results. | A1.6, A4.1 | n/a | Absence of evidence |

### A6. Division of work between title and summary

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| A6.1 | DITA: the short description must not simply repeat the title. | A4.1 | OASIS errata 02 | First-party standard |
| A6.2 | GOV.UK: use as few title words as possible in the summary and add keywords the title lacks. | A1.6 | undated | First-party standard |
| A6.3 | Atom RFC 4287: a summary should not duplicate title or content. Already recorded as earlier note finding 2.11. | https://www.rfc-editor.org/rfc/rfc4287 | 2005-12 | First-party standard |
| A6.4 | Microsoft Learn: the h1 may copy the meta title; the title and description serve different jobs (title says what, description says scenario or benefit). | A3.2, A4.4 | 2024-03-05 | First-party standard |
| A6.5 | Google (Discover): titles should "capture the essence" and must not withhold information needed to understand the content. See earlier note finding 1.7. Teasing that withholds the answer is against Google's stated guidance; no experiment on answer versus tease in summaries was found. | https://developers.google.com/search/docs/appearance/google-discover | undated | First-party standard |
| A6.6 | Lab study (CHI 2021, 150 and 249 participants): clickbait forms mostly did not beat conventional headlines. See earlier note finding 1.14. | https://www.psu.edu/news/research/story/clickbait-headlines-might-not-lure-readers-much-may-confuse-ai | 2021-06-18 | Peer-reviewed (release) |

### A7. Email preheaders and newsletter blurbs

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| A7.1 | No randomized preheader test with a published method (arms, sample per arm, significance) was found. Vendor guides recommend about 1,800 to 2,000 or more recipients per variant and warn that auto-loaded images and bots inflate open rates. | https://www.omnisend.com/blog/email-ab-testing/ and search results | undated | Vendor study (guidance, no preheader data) |
| A7.2 | A vendor reports a test of over 300 million emails where a feature-focused subject line gave a 7% lift in opens and a 46% lift in clicks. It is a subject-line test, not a preheader test, and the method is not fully published. | https://www.hostgator.com/blog/2016/08/18/what-we-learned-from-ab-testing-over-300-million-emails/ | 2016-08-18 | Vendor study (n > 300 million emails, method partial) |

Conclusion for A7: there is no usable evidence on preheaders. Do not transfer any rule from it.

---

## Area B: Measurable signs of machine-written short copy

### B8. Measured vocabulary and style shifts

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| B8.1 | Excess-vocabulary analysis of over 15 million PubMed abstracts, 2010 to 2024, comparing 2024 frequency with a counterfactual trend from earlier years. At least 13.5% of 2024 abstracts were LLM-processed (lower bound), up to about 40% in some subcorpora. 454 excess words in 2024 (190 in 2021). Of 379 excess style words in 2024, 66% were verbs and 14% adjectives. Highest excess ratios: delves (r = 28.0), underscores (13.8), showcasing (10.7), each with inflections. Largest frequency gaps among common words: potential (0.052), findings (0.041), crucial (0.037). Intricate and pivotal are in the 2024 excess style word list; the other words in the paper's list were not read in full. | Kobak et al., Science Advances 11(27), https://arxiv.org/abs/2406.07016 (v5, 2025-07-03) | 2025-07-02 | Peer-reviewed (figures from the arXiv HTML text) |
| B8.2 | Large-scale estimate over 950,965 papers (2020 to Feb 2024) in the preprint and 1,121,912 in the journal version, using word-distribution modeling. Adjectives and adverbs found unusually frequent after 2022 include commendable, innovative, meticulous, intricate, meticulously, innovatively, pivotal. Word list taken from secondary re-analyses, original table not read. | Liang et al., https://arxiv.org/abs/2404.01268 ; Nature Human Behaviour 2025, https://nlp.stanford.edu/~manning/papers/Liang_et_al-2025-Nature_Human_Behaviour.pdf | 2024-04 and 2025 | Peer-reviewed (list second-hand) |
| B8.3 | Juzek and Ward identify 21 focal words overused in scientific abstracts and test causes. They find no support for architecture, algorithm or training data as the cause, and mixed evidence for RLHF. In a human study, participants reacted much more negatively to "delve" than to the other focal words. | https://aclanthology.org/2025.coling-main.426 | COLING 2025 | Peer-reviewed (abstract level) |
| B8.4 | Grammatical shifts: instruction-tuned models (Llama 3 variants, GPT-4o) used present participial clauses about 2 to 5 times as often as human text and nominalizations about 1.5 to 2 times as often. Differences are larger for instruction-tuned than base models. Numbers taken from the preprint abstract coverage and a university release, not from the paper's tables. | Reinhart et al., PNAS 122(8), e2422455122, https://arxiv.org/abs/2410.16107 | 2025-02 | Peer-reviewed (figures second-hand) |
| B8.5 | 50 research articles (2000, from ten medical journals): titles regenerated by ChatGPT-4 from the same structured abstracts were longer (median 16 vs 12.5 words, p < 0.001) and had a colon in 100% of cases vs 30% for the human titles (p < 0.001). Titles from one domain, one model and one prompt; not news or blog headlines. | Sebo et al., J Med Libr Assoc, https://jmla.pitt.edu/ojs/jmla/article/view/2266 | 2025 | Peer-reviewed (abstract level) |
| B8.6 | Interrupted time series over about 451 million news headlines and links with 175 features found limited effect of ChatGPT and Copilot on headline style. 44 features showed no change; 91 appeared to change but lost significance after controlling for earlier LLM release dates; the status of the remaining features was not in the abstract. This is evidence that real-world headlines have not visibly shifted much, which limits how far lab-measured tics transfer. | https://arxiv.org/abs/2503.23811 | 2025-03 | Preprint |
| B8.7 | Em dash frequency varies sharply by model: reported from zero per 1,000 words in Llama models to 9.1 for GPT-4.1 under suppression, and the rate depends on fine-tuning. A separate cross-model blog test found Llama family at zero and wide variation elsewhere. Neither source was read in full. A student summary quotes 3.28 times the human rate for GPT-4.1; not verified. | https://arxiv.org/pdf/2603.27006 (PDF unreadable here; seen through search) ; https://dev.to/aws/dash-it-all-is-ai-em-dash-addiction-real-40bh | 2026 | Preprint and vendor blog (not verified) |
| B8.8 | A reported finding that about 65% of tells are unique to one model family and that newer models use em dashes much less. Seen only in a news report of a vendor study. | https://www.inc.com/chris-morris/wondering-if-ai-wrote-that-document-these-are-the-surprising-new-clues/91413963 | 2025 | Vendor study (secondhand) |

Reading across B8: measured, peer-reviewed shifts are about verbs and adjectives in scientific abstracts (delve, showcase, underscore, intricate, pivotal, meticulous, commendable), participial clauses and nominalizations, and colon-heavy generated titles in one domain. Word lists drift with each model generation, so a fixed list ages.

### B9. Reader reactions

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| B9.1 | Two preregistered experiments, 4,976 participants (US and UK): labeling a headline as AI-generated lowered perceived accuracy and willingness to share regardless of whether it was true or human-made. Effect 2.66 points, about a third of the 9.33 point effect of labeling a headline false. Authors attribute it to readers assuming full automation. Already recorded as earlier note finding 6.4. | https://academic.oup.com/pnasnexus/article/3/10/pgae403/7795946 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC11443540 | 2024-10 | Peer-reviewed |
| B9.2 | Two preregistered experiments on representative US samples (N = 4,034): AI-written news headlines were rated less accurate and less trusted than human-written ones; the Darden summary reports 7 to 14 percentage points lower trust when labeled AI-generated. The 7 to 14 figure is from the authors' summary. | Longoni et al., FAccT 2022, https://facctconference.org/static/pdfs_2022/facct22-3533077.pdf ; https://ideas.darden.virginia.edu/AI-disclosure-dilemma | 2022-06 | Peer-reviewed (paper not read in full) |
| B9.3 | Six experiments, 4,600 participants: people could not tell AI-written self-descriptions from human-written ones, and used flawed heuristics (first-person pronouns, contractions, family topics). AI text tuned to those heuristics was rated more human than real human text. Consequence for this tool: a reader's felt sense of machine style is unreliable, so the lint list targets observed measured tics, not intuition. | Jakesch et al., PNAS 120(11), https://pmc.ncbi.nlm.nih.gov/articles/PMC10089155 | 2023-03-07 | Peer-reviewed |
| B9.4 | A Romanian student survey (n = 624): clickbait headlines were rated misleading regardless of author; AI-written informative headlines were rated most trustworthy by over half. Already recorded as earlier note finding 6.3. | https://mdpi.com/2078-2489/16/2/150 | 2025-02 | Peer-reviewed (single-country student sample) |
| B9.5 | Human favoritism in marketing copy: when the source was known, people favored human-created content, but showed no aversion to AI-created content as such. Seen through a news summary only. | https://mitsloan.mit.edu/node/46186 (summary) | 2023 | Peer-reviewed (summary only) |
| B9.6 | No study was found that measures reader click or trust response to specific machine-sounding headline or summary constructions. The reader-reaction evidence concerns labels (B9.1, B9.2) or buzzwords such as "delve" in abstracts (B8.3), not unlabeled summaries. | searches 2026-11-28 | n/a | Absence of evidence |

### B10. Catalogs of LLM stylistic habits

Support type for each pattern: **measured** (peer-reviewed or preprint data on that pattern), **catalog** (appears in a curated list with no per-item data), **opinion** (practitioner claim only).

| Pattern | Support | Source and what it says |
|---------|---------|-------------------------|
| "AI vocabulary" words: delve, showcase, underscore, pivotal, intricate, meticulous, vibrant, tapestry, crucial, leverage, additionally | Measured for delve, showcase, underscore, intricate, pivotal, meticulous, commendable, crucial, potential, findings (B8.1, B8.2). Catalog for tapestry, vibrant, leverage, additionally. | https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing (catalog, read 2026-11-28; says one or two words may be coincidence, a cluster in a lede is "one of the strongest tells", lists shift by model era). |
| Trailing "-ing" analysis clauses (highlighting, underscoring, emphasizing, fostering, contributing to) | Measured in general form (present participial clauses 2 to 5 times human rate, B8.4); catalog for the specific verbs. | Same Wikipedia page, "superficial analyses". |
| Significance puffery: "serves as", "stands as", "a testament to", "plays a pivotal role", "evolving landscape" | Catalog | Wikipedia page. It also notes a decline in "is/are" copulas, marks that section outdated. |
| Negative parallelism: "not just X, but Y", "it's not X, it's Y", "no X, no Y, just Z" | Catalog | Wikipedia page: stereotypically an AI sign, but common in human "myth busting" lists. No measured frequency found. |
| Rule of three, "adjective, adjective, adjective" lists | Catalog | Wikipedia page: stronger where a flourish is unexpected. |
| Title case in headings (instead of sentence case) | Catalog | Wikipedia page. Conflicts with Microsoft Learn, which prescribes title case (A4.4). |
| Colon subtitle titles | Measured in one domain (B8.5: 100% vs 30% for medical article titles). Citation studies find colon titles not linked to more citations and sometimes fewer. | Jamali and Nikzad 2011, https://link.springer.com/content/pdf/10.1007/s11192-011-0412-z.pdf ; Hartley 2007 (search results, not read in full). Not on the Wikipedia page as a tell. |
| Em dash overuse | Catalog and preprint. Wikipedia lists it under "historical indicators (2022 to September 2026)", says it is most useful combined with other signs, and says newer models were reportedly pushed away from it. Preprint data show model-to-model variation from zero to high (B8.7). | Wikipedia page; arXiv 2603.27006. |
| Promotional, advertisement-like language | Catalog, marked historical (2023 to 2025). | Wikipedia page: less common in newer output unless requested. |
| Vague attributions ("experts argue", "industry reports") | Catalog, marked possibly outdated. | Wikipedia page. |
| Transition words (additionally, notably) | Catalog says "not a strong tell". | Wikipedia page, "ineffective indicators". |
| Perfect grammar, "bland" prose, formal register | Catalog says not reliable. | Wikipedia page, "ineffective indicators". |
| Hedging adverbs and intensifiers ("actually", "really", "truly", "genuinely") | Opinion. Not on the Wikipedia page as a tell. No measured study found. | Searches 2026-11-28. |
| "Comprehensive / ultimate / complete guide" | Opinion. "Comprehensive" appears on Wikipedia only inside quoted examples. Google's own good description example contains "complete guide". | A3.1 and Wikipedia page. |
| "Everything you need to know", "what you need to know" | Opinion. No catalog or study found. | Searches 2026-11-28. |
| "Here's why", "Let's" | Opinion. Present only inside quoted examples on Wikipedia. | Wikipedia page. |
| "Explained" suffix, "demystified", "unlocking" | Opinion. Not on the Wikipedia page. Unlock is not in the retrieved catalog text. | Searches 2026-11-28. |
| "Deep dive" | Catalog (listed among AI vocabulary words). | Wikipedia page. |

The Wikipedia page is a project guide for editors. It states its list is descriptive and not prescriptive, that human judgment and detectors both have error, that human writing is becoming more LLM-like, and that some punctuation and formatting signs may not carry over outside Wikipedia. About two thirds of the page (the 2026 timeline and parts of the "ineffective indicators" and "historical" sections) was read; the rest was not.

### B11. What a deterministic script can detect

A word list or regex can detect exact tokens and fixed phrases (em dash, listed vocabulary, "here's why", colon in title, "not just ... but"). It cannot detect meaning-level habits (tone, vague attribution, whether a flourish is unexpected). Expected false positives are listed per pattern in the lint table. A flag from the script means "review", not "machine-written"; the research above shows human readers and detectors both err (B9.3), and word lists age (B8, Wikipedia timeline).

---

## Rules for a summary generator

Support levels: **strong** = several independent first-party standards or measured data agree; **moderate** = one or two first-party standards, or measured data in an adjacent domain; **weak** = catalog, opinion or inference.

| # | Rule | Traces to | Support |
|---|------|-----------|---------|
| R1 | Put the main point, with the concrete subject (tool, version, error, task), in the first 120 characters. Total target 120 to 160 characters, never relying on a hard truncation limit. | A1.6, A1.9, A3.2, A2.1, earlier note 2.2 | Strong for front-loading; moderate for the numeric target (convention: GOV.UK 160, Microsoft 120 to 165, digital.gov 50 to 160, no Google limit) |
| R2 | One or two sentences, complete, with a verb, in the active voice, ending in a full stop. | A1.6, A4.1 | Moderate |
| R3 | Summarize the whole article accurately and specifically to this article. Never use a keyword list or reusable boilerplate. | A3.1, earlier note 2.3 | Strong |
| R4 | Do not repeat the title. Use as few title words as practical and add facts the title lacks (the outcome, the condition, the scope, the version). | A1.6, A4.1, A6.1 to A6.3 | Strong (four independent standards) |
| R5 | Say what the reader gets or learns, as a concrete outcome. State the answer instead of teasing it. | A3.1, A3.2, A4.1, A6.5, A2.2 | Moderate (standards agree; no experiment on tease versus answer) |
| R6 | Plain, objective wording. No boastful or subjective claims. | A2.3, A2.1, A1.6 | Moderate (the 1997 test gave objective language a 27% usability gain over promotional text, sample size not stated, old) |
| R7 | Avoid the measured LLM-favored vocabulary (delve, showcase, underscore, intricate, pivotal, meticulous, commendable) and filler verbs. Use the plain word. | B8.1 to B8.3 | Moderate (measured in scientific abstracts; transfer to blog summaries is not measured) |
| R8 | Avoid trailing "-ing" analysis clauses ("..., highlighting how ..."). Split into a second plain sentence or cut. | B8.4, B10 | Moderate (measured in long text; catalog for the verbs) |
| R9 | Avoid contrast frames ("not just X but Y", "it is not X, it is Y"). State what the thing is. | B10 | Weak (catalog only) |
| R10 | Do not default to a colon-subtitle title. Use one only where the part before the colon is a product, tool or error name that a reader would search for. | B8.5, Jamali and Nikzad, A1.7 | Weak to moderate (measured tendency of generated titles in one domain; citation data are in another domain) |
| R11 | Do not use the em dash or en dash character at all. | B10, B8.7, house rule | Weak as evidence (catalog, decaying); the ban itself is a house style decision |
| R12 | Do not add disclaimers that the article is machine- or human-written. Perceived AI authorship lowers accuracy judgments for headlines. | B9.1, B9.2 | Moderate (effect is for labeled headlines) |
| R13 | Do not rely on readers or detectors to catch machine style; run the lint list and then have a person read the string. | B9.3, B10, B11 | Moderate |
| R14 | Use at most one number or concrete quantity only when the article states it. No evidence that numbers, questions or calls to action raise click rate in descriptions. | A3.6, earlier notes 1.17 and folklore list | Weak (absence of evidence either way) |
| R15 | Produce two or three candidate summaries per article for human selection. | Earlier note 1.13 | Weak to moderate |
| R16 | Keep the title front-loaded with the topic words, 65 characters or fewer, and sentence case unless the house style says otherwise. | A1.7, A2.1, A4.3, earlier notes 1.1 and 1.8 | Moderate (capitalization is contested: A4.3 vs A4.4) |

---

## Pattern list for a lint script

In the table, `\|` stands for the regex alternation bar (escaped so the table renders). Apply case-insensitively. "Apply to" is title, summary or both. Any hit means "flag for review", not "reject". The em dash is Unicode U+2014 and the en dash is U+2013; both are named by code point to keep this file free of them.

| Pattern | Regex or word list | Apply to | Support | Expected false positives |
|---------|--------------------|----------|---------|--------------------------|
| Em dash and en dash characters | character class of code points U+2014 and U+2013 | both | Catalog and preprint (B10, B8.7); house rule | Numeric ranges in titles that use an en dash; quoted text. In a house that bans both characters the false positive rate is zero. |
| Measured LLM vocabulary | `\b(delv(e\|es\|ed\|ing)\|showcas(e\|es\|ed\|ing)\|underscor(e\|es\|ed\|ing)\|intricate(ly)?\|pivotal\|meticulous(ly)?\|commendable\|innovative(ly)?)\b` | both | Measured (B8.1, B8.2, B8.3) | "showcase" for a demo page or "showcase" as a proper noun; "underscore" the character in code (`_`); "intricate" used literally about a circuit. |
| Catalog AI vocabulary | `\b(tapestry\|vibrant\|testament\|realm\|seamless(ly)?\|elevate\|foster(s\|ed\|ing)?\|harness(es\|ed\|ing)?\|leverag(e\|es\|ed\|ing)\|unlock(s\|ed\|ing)?\|navigat(e\|es\|ed\|ing) the)\b` | both | Catalog (B10); "leverage" is catalog as a later-era word | "navigate" in UI or file tree titles, "unlock" a bootloader or phone, "leverage" in finance or physics, "harness" as a hardware wiring harness or test harness. |
| Weak vocabulary, review only | `\b(crucial\|robust\|landscape\|comprehensive\|additionally\|moreover\|furthermore)\b` | both | Measured for crucial (B8.1 gap 0.037); catalog or opinion for the rest. Wikipedia calls transition words "not a strong tell". | "robust" in statistics and engineering, "landscape" as page orientation, "comprehensive" in test coverage, "crucial" in a plain sentence. Expect many hits; use as a count, not a block. |
| Deep dive | `\bdeep[- ]dive\b` | both | Catalog (B10) | Legitimate in a technical article about "dive" tools; low. |
| Negative parallelism | `\bnot (just\|only\|merely\|simply)\b[^.;]{0,80}\bbut\b` and `\b(it'?s\|it is\|this is\|isn'?t\|is not)\b[^.;]{1,50}[,;] ?(it'?s\|it is\|but)\b` | summary (title if over 5 words) | Catalog (B10) | Genuine contrasts such as "Does not support X, but works with Y" or "not just a number but a version". Moderate. |
| Trailing -ing analysis clause | `,\s+(highlighting\|underscoring\|emphasi[sz]ing\|showcasing\|reflecting\|fostering\|enabling\|ensuring\|allowing\|making it)\b` | summary | Measured in general form (B8.4); catalog for the verbs | "ensuring" and "enabling" often carry real technical meaning ("..., ensuring the file is flushed"). Moderate. |
| Significance puffery | `\b(serves as\|stands as\|is a testament\|plays an? (crucial\|pivotal\|key\|vital) role\|ever[- ]evolving\|evolving landscape\|game[- ]chang(er\|ing)\|in today'?s\|in the world of\|in the realm of)\b` | both | Catalog (B10) | "serves as" in an architecture description ("the proxy serves as a cache"). Low to moderate. |
| Colon subtitle in title | `^[^:]{3,}:\s+\S` | title | Measured tendency in generated titles, one domain (B8.5); opinion for blog titles | Product-prefix titles ("Docker: ..."), error strings ("TypeError: ..."), "Show HN" style, version labels ("Python 3.13: what changed"). High. |
| Guide-frame titles | `\b(the )?(ultimate\|complete\|comprehensive\|definitive\|essential\|beginner'?s) (guide\|handbook)\b` | title | Opinion. Google's own good description example contains "complete guide" (A3.1). | Real reference guides where the word describes scope; high. |
| "Everything you need to know" frames | `\b(everything\|all\|what) (you\|one) (need\|needs\|should know)( to know)?\b`, `\bwhat you need to know\b` | both | Opinion | Rare in legitimate technical titles; low. |
| "Here's why" frames | `\b(here'?s (why\|how\|what)\|this is why\|let'?s (dive\|explore\|break))\b` | both | Opinion | Low. "Here's how" in a how-to; moderate. |
| "Explained", "demystified", "unlocking", "mastering", "dive into" | `\b(demystif(y\|ied\|ying)\|unlocking\|mastering\|dive into\|diving into\|explained)\b` | title | Opinion | "explained" is a standard technical-article word ("X explained" for a reference page) and the site already uses it; very high. Treat "explained" as informational only. |
| Hedging adverbs and intensifiers | `\b(actually\|really\|truly\|genuinely\|incredibly\|remarkably\|effortlessly\|simply\|just)\b` | both | Opinion; Wikipedia treats unfocused transitions as weak | "actually" correcting a misconception; "just" inside a command ("just in time"); very high for "just" and "simply". |
| Triad lists | `\b[\w-]+, [\w-]+,? (and\|or) [\w-]+\b` | summary | Catalog (rule of three) | Very high: lists of three tools, versions or platforms are normal in technical copy. Report as a count only; do not block. |
| Filler openers | `^(this (article\|guide\|post\|tutorial)\b\|in this (article\|guide\|post\|tutorial)\b\|learn (how\|about)\b\|discover\b)` | summary | GOV.UK advises against content-type openers (A1.6); no evidence on "learn how" (Google's good example uses it, A3.1) | "Learn how to" is accepted by Google's example; treat only the "this article" family as a strong flag. |
| Title case in title | script test: more than 60% of words of 4 or more letters start with a capital letter | title | Catalog (Wikipedia, section titles); contested style (A4.3 vs A4.4) | Product and proper nouns (many tool names are capitalized); titles of 3 words or fewer. Moderate. |
| Title and summary overlap | script test: share of the summary's content words (stop words removed, stemmed) that also occur in the title above 0.5 | summary | Standards (A6.1 to A6.3), moderate | Short titles; proper-noun-heavy titles that must be repeated. Moderate. |
| Length bounds | script test: summary under 120 or over 160 characters; title over 65 characters | both | Convention (A1.6, A1.7, A3.2); not a Google limit | Intentionally short or long strings. Low. |
| Hard-stop checks | script test: no ending full stop on summary; no verb (cannot be done by regex; use a part-of-speech tagger or manual review) | summary | Standard (A1.6, A4.1) | Full stop test is exact; the verb test is not deterministic with a regex. |

---

## Folklore, unverified

Advice found repeatedly that could not be traced to a standard or dataset with method:

- Meta descriptions must be under 155 or 160 characters. GOV.UK states 160 as its own rule and Microsoft Learn states 120 to 165; Google states no limit (earlier note 2.2). The number is convention.
- Numbers, brackets, "power words", or a call to action in a description or title raise click rate. No randomized test with method was found (A3.6).
- Question-form titles and summaries raise engagement. The only controlled evidence found shows no advantage (earlier notes 1.14, 1.17).
- A hedging adverb ("actually", "really") or an intensifier marks AI text. No measured study; Wikipedia treats transition words as a weak tell.
- "Everything you need to know", "ultimate guide", "unlocking", "demystified", "explained" mark AI-generated headlines. No study or catalog entry was found for these phrases (earlier note finding 6.1 and B10 above).
- An em dash proves AI authorship. Wikipedia and a human-detection study say it is weak alone, models differ widely, and recent models reduce it.
- Preheader text of a given length or style raises opens. No test with method was found (A7).
- 59% of links go unread (A2.5) means summaries are read instead of articles. The figure measures clicks on one platform in one period, not reading of summaries.

## Sources

First-party standards and documentation
- Google, snippets and descriptions: https://developers.google.com/search/docs/appearance/snippet
- Google, Discover: https://developers.google.com/search/docs/appearance/google-discover
- Google developer documentation style guide, headings: https://developers.google.com/style/headings
- GOV.UK, summaries: https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/summaries/
- GOV.UK, clear titles: https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-titles/
- GOV.UK blog, bypass the blurb (2013-11-28): https://insidegovuk.blog.gov.uk/2013/11/28/bypass-the-blurb/
- US digital.gov meta page description standard: https://standards.digital.gov/standards/meta-page-description/
- Microsoft Learn SEO quick reference: https://learn.microsoft.com/en-us/contribute/content/seo-reference
- OASIS DITA 1.3 shortdesc: https://docs.oasis-open.org/dita/dita/v1.3/errata02/os/complete/part3-all-inclusive/langRef/base/shortdesc.html
- MDN, meta name: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name
- npm package.json: https://docs.npmjs.com/cli/v10/configuring-npm/package-json/
- Atom RFC 4287: https://www.rfc-editor.org/rfc/rfc4287
- Guardian Foundation newspaper terminology: https://theguardianfoundation.org/assets/files/newspaper-terminology-october-2022.pdf
- Nielsen Norman Group: https://www.nngroup.com/articles/microcontent-how-to-write-headlines-page-titles-and-subject-lines/ ; https://www.nngroup.com/articles/inverted-pyramid/ ; https://www.nngroup.com/articles/how-users-read-on-the-web/ ; https://www.nngroup.com/articles/headings-pickup-lines/

Peer-reviewed and preprint research
- Kobak et al., excess vocabulary, Science Advances 2025: https://arxiv.org/abs/2406.07016
- Liang et al., LLM use in scientific papers: https://arxiv.org/abs/2404.01268
- Juzek and Ward, COLING 2025: https://aclanthology.org/2025.coling-main.426
- Reinhart et al., PNAS 2025: https://arxiv.org/abs/2410.16107
- Sebo et al., ChatGPT titles, JMLA 2025: https://jmla.pitt.edu/ojs/jmla/article/view/2266
- Headline style time series, 2025: https://arxiv.org/abs/2503.23811
- Em dash cross-model preprint: https://arxiv.org/pdf/2603.27006
- Altay and Gilardi, PNAS Nexus 2024: https://pmc.ncbi.nlm.nih.gov/articles/PMC11443540
- Longoni et al., FAccT 2022: https://facctconference.org/static/pdfs_2022/facct22-3533077.pdf
- Jakesch et al., PNAS 2023: https://pmc.ncbi.nlm.nih.gov/articles/PMC10089155
- Hartley, structured abstracts review 2004: https://pmc.ncbi.nlm.nih.gov/articles/PMC442180
- Jamali and Nikzad, article titles and citations: https://link.springer.com/content/pdf/10.1007/s11192-011-0412-z.pdf
- Gabielkov et al., Social Clicks: https://hal.archives-ouvertes.fr/hal-01281190

Curated catalog
- Wikipedia, Signs of AI writing: https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing

Vendor studies
- Meta description survey: https://www.improvemysearchranking.com/survey-reveals-meta-description-branding-meta-title-influence-search-ctr/
- Meta description length data: https://seojuice.com/tools/seo-mythbusters/does-meta-description-length-matter/
- Email subject-line test: https://www.hostgator.com/blog/2016/08/18/what-we-learned-from-ab-testing-over-300-million-emails/
- Cross-model em dash blog test: https://dev.to/aws/dash-it-all-is-ai-em-dash-addiction-real-40bh

## Remaining unknowns

- BBC News, AP Stylebook and Reuters guidance on standfirsts or summaries was not retrieved. The Guardian's own style guide site could not be fetched, so its standfirst entry was not read.
- No controlled study of description content (query terms, numbers, outcomes, calls to action) against click rate. No randomized preheader test.
- Kobak et al.: the full excess-word tables (all 2024 style words and their ratios) were not read; only the headline words and counts above. Liang et al. word list and Reinhart et al. effect sizes come from secondary coverage.
- The cross-model em dash preprint PDF could not be decoded; its numbers and the 3.28 times figure are unverified. Reported dates for the em dash material come from search results.
- The Wikipedia page was read in two partial passes (about two thirds). Its sections on the rest of the timeline were not seen.
- How measured LLM tics in scientific abstracts and generated medical titles transfer to developer-blog summaries and titles is not measured anywhere found.
- Whether reader trust falls for unlabeled text that merely sounds machine-written is not measured. The reader-reaction evidence concerns labels.
- GitHub repository description rules and the npm description length are unverified.
- NN/g's 1997 comparison does not report a sample size, and the 124% figure is from a single old study.
