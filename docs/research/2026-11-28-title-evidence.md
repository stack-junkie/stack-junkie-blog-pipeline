# Evidence for article titles aimed at technical readers

Research date: 2026-11-28. Status: findings only. Nothing here has been applied to any generator or site.

This note extends an earlier broad pass on article metadata (titles, summaries, tags, structured data, AI search). That pass covered the Nature Human Behaviour negativity study, the CHI 2021 clickbait study, Google's title-link guidance and a handful of vendor samples, and read only the abstract of the Marketing Science headline paper. This note goes deeper on titles only.

## Question

What does traceable evidence say makes an article title work for developers and technical hobbyists, across these article types: how-to guides, troubleshooting pages for specific error messages, reference pages, comparisons, reviews, opinion pieces, and first-person build logs? Where does evidence from randomized headline experiments, technical communities, reading research, documentation style standards and newsroom standards agree, and where does it contradict common advice?

## How to read this file

Each finding lists: claim, source URL, source date, confidence label, and how well it transfers to technical blog content.

Confidence labels:
- **Peer-reviewed**: published in a journal or conference with an identifiable dataset.
- **First-party standard**: stated in an organization's own published style guide or documentation.
- **Original dataset**: a public or fully described dataset analysed by its owner, not peer-reviewed.
- **Vendor study**: a vendor's own sample and method. Sample size is given. It is an observation about one sample, not a rule.
- **Secondhand**: a report of a statement or study, not the original text.
- **Informal**: a self-published analysis with a small or loosely described sample.
- **Folklore**: repeated advice with no traceable source. Collected at the end.

Transfer to technical blog content:
- **Direct**: same audience, medium and task.
- **Plausible**: mechanism should carry over, audience or medium differs.
- **Doubtful**: different audience, medium or outcome, treat as a lead only.

Where a page carries no date, the date column says "undated, read 2026-11-28".

Two cautions apply to nearly every row in section 1. The experiments come from news and viral-media feeds (2013 to 2022), where the reader scrolls a feed with no stated need. A developer who pastes an error message into a search box has a stated need. Second, all outcomes are clicks, not satisfaction, trust or task success.

---

## 1. Randomized headline experiments

### 1a. What each study is

| Study | Data | Outcome | Date | Confidence |
|---|---|---|---|---|
| Upworthy Research Archive, descriptor (Scientific Data) | 32,487 randomized headline tests on one media site, January 2013 to April 2015. Earlier tests are flagged as possibly not properly randomized. | Clicks per impression | 2021-08 | Peer-reviewed |
| "The Language That Drives Engagement" (Marketing Science 44(3), 566-592) | Upworthy archive, 42 text constructs from 112 NLP variables. The version I could read in full is the January 2021 preprint on the exploratory subset: 22,666 headline packages from 4,873 tests, 3,346 tests meeting inclusion rules. The preprint states that final results from the confirmatory data "are likely to differ". | Click-through rate, within-test differences, average CTR 1.6% | Preprint 2021-01; journal 2025 | Peer-reviewed (journal version not read in full; preprint read) |
| "Linguistic effects on news headline success" (PLOS ONE, registered report, doi 10.1371/journal.pone.0281682) | Upworthy confirmatory data, pairwise winner prediction, alpha 0.01 | Which of two headlines wins | 2023-03 | Peer-reviewed |
| "Reading dies in complexity" (Science Advances, doi 10.1126/sciadv.adn2555) | Study set 1: 7,371 experiments (19,926 headlines) at one national newspaper, March 2021 to December 2022. Study set 2: 22,664 Upworthy experiments (105,551 headlines). Plus a signal-detection survey (N = 524) and a sample of journalists (N = 225). | CTR (newspaper), clicks per impression (Upworthy) | 2024-06 | Peer-reviewed |
| "Negativity drives online news consumption" (Nature Human Behaviour) | Confirmed Upworthy sample, 12,448 tests, about 5.7 million clicks | Clicks | 2023-03 | Peer-reviewed (covered in the earlier pass) |
| "Anticipating Attention" (Digital Journalism, doi 10.1080/21670811.2021.1984266) | 140,918 A/B tests, 334,976 headline variants, 293 news domains, supplied by an analytics vendor | Normalized CTR lift within a test | 2021 | Peer-reviewed (data not public) |
| Chartbeat headline-convention analysis | About 10,000 A/B tests from more than 100 publishers, about a dozen conventions | CTR | 2015-12 (read through a Poynter newsletter, not the original) | Vendor study, secondhand |

URLs for these rows are in the Sources section.

### 1b. Cue by cue

Directions are for the cue named, relative to the other variant in the same test. "n.s." means not significant at the study's threshold.

| Cue | Marketing Science preprint (exploratory) | PLOS ONE registered report | Science Advances | Digital Journalism analytics-vendor data | Chartbeat 2015 (secondhand) | Nature Human Behaviour |
|---|---|---|---|---|---|---|
| Length (characters or words) | Longer, harder to read, more words: more clicks | Longer headlines win (supported) | Newspaper: n.s. Upworthy: longer gets more clicks | Slightly negative: shorter headlines and shorter words did better (Spearman -0.020 and -0.026) | Long headlines "modestly" better, terse and punchy showed little power | Longer headlines higher CTR (beta 0.040) |
| Simplicity, readability, common words | Contradicts a simplicity rule: more difficult readability clicked more | Higher readability not linked to lower success (not supported) | Simpler headlines get more clicks in both datasets, small effect | Simpler, less information-dense headlines do slightly better | not reported | Text complexity small negative |
| Numbers | Numeric language: positive | not tested | not tested | not tested | not reported | not reported |
| Concreteness | Positive | not tested | not tested | not tested | not reported | not reported |
| Questions and tutorial or interrogative words | Information-seeking cues (interrogative and tutorial words, question mark): negative, contrary to the literature | not tested | not tested | not tested | "Ask questions": little predictive power | not tested |
| Forward reference ("this", "here", unresolved pronouns) | Forward reference: positive | not tested | not tested | "this" positive (Spearman +0.045), "here" negative (-0.028) | Demonstratives ("this", "these") had substantially higher CTR | not tested |
| First-person pronouns | Negative | Singular positive, plural negative | not tested | not tested | not reported | not tested |
| Second person, addressing the reader | The text says directly addressing the reader "backfired"; the Bonferroni column in the preprint table is garbled in my text extraction | Not supported (p = 0.044, threshold 0.01) | not tested | not tested | not reported | not tested |
| Stories about individuals ("social, singular") | Positive; about 6.4% more clicks per standard deviation | Third-person pronouns positive | not tested | not tested | not reported | not tested |
| Sentiment | Positive-emotion words: negative. Emotional intensity: positive. Money words: negative. | Negative-emotion words: supported. Positive-emotion words: not supported (p = 0.071) | not tested | Sentiment about 0 (-0.003). Surprise positive (+0.034). | not reported | Negative words +2.3% per word, positive words -1.0% per word |

### 1c. Findings

| # | Claim | Source | Date | Confidence | Transfer |
|---|---|---|---|---|---|
| 1.1 | Textual cues change headline performance, but effects are small and the research literature predicted their direction poorly: of 21 constructs with a clear prediction, 7 matched (5 significant) and 14 went the other way (8 significant). Most effects were within about -3.1% to +3.1% of CTR per standard deviation. | Marketing Science preprint, https://ssrn.com/abstract=3770366 ; journal https://pubsonline.informs.org/doi/fpi/10.1287/mksc.2021.0018 | 2021-01 preprint; 2025 journal | Peer-reviewed (preprint read) | Plausible: the main lesson, that folk rules are unreliable, transfers. Individual cue signs do not. |
| 1.2 | Information-seeking cues (interrogative words, tutorial words, question marks) lowered clicks in the Upworthy feed. This runs against the intuition that "how to" and question forms help. | same | same | Peer-reviewed (preprint) | Doubtful: feed readers without a task. A reader with a stated problem is a different case. No technical data tests it. |
| 1.3 | Numbers, concreteness and forward reference raised clicks in the Bonferroni-corrected model. | same | same | Peer-reviewed (preprint) | Plausible for numbers and concreteness, doubtful for forward reference (conflicts with every technical standard below). |
| 1.4 | In the confirmatory data, longer headlines, negative emotion words, first-person singular pronouns, third-person pronouns and indefinite articles predicted winners. The linguistic features together picked the winner of a pair 54.42% of the time (chance is 50%). Stated limits: one site, 2013 to 2015, a distinctive house style that omits articles, English only, topics mostly everyday life and entertainment, dictionary measures, no one-variable-at-a-time manipulation. | https://pmc.ncbi.nlm.nih.gov/articles/PMC10038272/ | 2023-03 | Peer-reviewed | Doubtful |
| 1.5 | A simplicity index (common words, plain analytic style, readability) was positively associated with clicks in both datasets. Newspaper: r = 0.055, mixed model B = 0.008, marginal R squared 0.092. Upworthy: r = 0.022, marginal R squared 0.00003. The authors call the effects small in absolute terms. They illustrate a move from 2.0% to 2.1% CTR (about 5% relative). Newspaper tests had no true control group and no user-level data. | https://pmc.ncbi.nlm.nih.gov/articles/PMC11152133/ | 2024-06 | Peer-reviewed | Plausible: the newspaper dataset is recent (2021 to 2022) and reflects a mainstream audience. Whether developers prefer plainer words is untested. |
| 1.6 | In the same paper, character count did not replicate: no effect in the newspaper data, positive in the Upworthy data. In a lab survey (N = 524) simple headlines were selected 34.8% of the time against 15.3% for control headlines (odds ratio 2.83). Journalists (N = 225) showed no preference. | same | same | Peer-reviewed | Plausible (the writer-versus-reader gap matters for anyone who writes their own titles) |
| 1.7 | Headline features are weak predictors overall. A model on 1,212 features picked the winner of two-variant tests 61% of the time. Repeating the same test replicated the winner only 74% of the time for two variants (56.4% for four), and tests with identical variants changed winners 26% to 43.6% of the time. Authors conclude any one headline-writing approach has a marginal impact. | https://par.nsf.gov/servlets/purl/10301845 (Digital Journalism, doi above) | 2021 | Peer-reviewed | Plausible: shows how much of a title's result is noise, so single-title rules deserve low confidence. |
| 1.8 | Among 12 conventions tested on about 10,000 tests from more than 100 publishers, questions, terse headlines and name-dropping had little predictive power, demonstratives ("this", "these") had substantially higher CTR and long headlines did modestly better. Testing six variants gave a winner 2.6 times the average. | https://www.poynter.org/newsletters/2015/none-of-your-headline-writing-tricks-work-except-this-one/ | 2015-12 | Vendor study, secondhand (per-feature numbers not published in that text) | Doubtful for the demonstrative result; plausible for "conventions rarely predict wins" |
| 1.9 | Negative words raised CTR about 2.3% each in a 15-word headline and positive words lowered it about 1.0%. Small, one site, clicks only. | https://pmc.ncbi.nlm.nih.gov/articles/PMC10202797/ | 2023-03 | Peer-reviewed | Doubtful |
| 1.10 | Archive caveat: Upworthy's own tactics wore out; later stories showed lower CTRs. Effects from 2013 to 2015 should not be treated as stable. | same | 2023-03 | Peer-reviewed | Plausible |
| 1.11 | Lab study with 150 and 249 participants (CHI 2021): clickbait forms (questions, lists, "Wh" words, demonstratives, superlatives) mostly did not beat conventional headlines and sometimes did worse. Four classifiers agreed on what counts as clickbait 47% of the time. | https://www.psu.edu/news/research/story/clickbait-headlines-might-not-lure-readers-much-may-confuse-ai | 2021-06 | Peer-reviewed (read through a university release) | Plausible |

---

## 2. Technical audiences

| # | Claim | Source | Date | Confidence | Transfer |
|---|---|---|---|---|---|
| 2.1 | Stack Overflow's help center: the title is the first thing answerers see and without a good title people may not find the question. "Pretend you're talking to a busy colleague and have to sum up your entire question in one sentence." Include error messages, key APIs and unusual circumstances. Do not put tags in the title; name the language, library or tool "in regular English, not as a bracketed tag". If stuck, write the title last. Examples: bad "C# Math Confusion", good "Why does using float instead of int give me different results when all of my inputs are integers?" | https://stackoverflow.com/help/how-to-ask | undated, read 2026-11-28 | First-party standard | Direct for troubleshooting titles; plausible for others |
| 2.2 | Analysis of more than 87,000 Stack Overflow questions found that successful questions are shorter, include code, avoid overuse of capitals and keep a neutral tone, whatever the asker's reputation. The abstract I read does not mention titles, so title features are not established by it. | https://arxiv.org/abs/1710.04692 | 2017 | Peer-reviewed or preprint (abstract level) | Plausible: whole-question traits, not title traits |
| 2.3 | A line of research on automatic Stack Overflow title generation (Code2Que 2021, SOTitle 2022 and later) rests on the premise that low-quality titles hurt answering, and evaluates titles on clearness, fitness and willingness to respond by human raters. I found no published estimate of how much title wording changes answer rate. | https://arxiv.org/pdf/2202.09789 ; https://arxiv.org/abs/2007.10851 | 2020 to 2024 | Peer-reviewed (premise only) | Plausible |
| 2.4 | Hacker News submission rules: use the original title unless misleading or linkbait; do not editorialize; "Please don't do things to make titles stand out, like using uppercase or exclamation points"; remove the site name; crop gratuitous numbers and number-plus-adjective phrases ("14 Amazing Ys" becomes "Ys") but keep meaningful ones ("The 5 Platonic Solids"); append [video] or [pdf] for those formats. The text I read says nothing on years or "Show HN". | https://news.ycombinator.com/newsguidelines.html | undated, read 2026-11-28 | First-party standard | Direct for the community's tolerance of hype |
| 2.5 | No controlled experiment or peer-reviewed study of Hacker News title wording was found. Public analyses are informal: one 2014 post of 31 posts suggested about 50 to 52 characters (the author says the sample is too small); a 2026 blog reports a fine-tuned model reaching AUC 0.685 from titles alone, with timing and submitter context left out; a 2011 student project found keywords mattered. | https://gwern.net/hn (no title findings); https://philippdubach.com/posts/social-media-success-prediction-bert-models-for-post-titles/ | 2011 to 2026 | Informal | Doubtful |
| 2.6 | Reddit title effects (ICWSM 2022): comparing posts in the same community within 30 minutes of each other, a title model beat baselines by 1 to 3 points, pairwise accuracy about 0.58 to 0.70 by community, with the title mattering most for science and sports communities. Which words help differs by community. Sixteen communities studied, none a programming community. Authors highlight "personal storytelling" and sentiment alignment. | https://arxiv.org/pdf/2112.12191 | 2022 | Peer-reviewed | Doubtful |
| 2.7 | A self-published comparison of the top 100 against 194 other dev.to posts from one 30-day window found nearly identical rates of first-person titles (25% vs 24%) and question titles (12% vs 12%), a slight lean toward numbers (33% vs 25%) and "you" (16% vs 12%). The author concludes there is no title formula and calls the gaps a nudge. A separate analysis of over one million dev.to articles does not analyze titles. | https://dev.to/ronin13/i-measured-300-top-dev-posts-looking-for-the-title-formula-there-isnt-one-16kf ; https://dev.to/marina_eremina/i-analyzed-1-million-devto-articles-2022-2026-heres-what-the-data-reveals-44gm | 2025 or 2026 (post date not given) | Informal | Direct audience, weak method |
| 2.8 | No study was found on README titles, GitHub issue title wording versus resolution, or documentation search success by page title. Issue-title research I found (iTAPE and successors, trained on 922,730 issues) addresses generation of titles from bodies, not outcomes. | search results | 2026-11-28 | Absence of evidence | n/a |

---

## 3. Information scent and scanning

| # | Claim | Source | Date | Confidence | Transfer |
|---|---|---|---|---|---|
| 3.1 | Information scent is "the user's imperfect estimate of the value that the source will deliver", derived from the label and context. Rules: succinct and accurate description of the destination; self-explanatory names; avoid jargon the audience will not know; do not rely on surrounding context; no clickbait because misleading titles erode trust. | https://www.nngroup.com/articles/information-scent/ | 2020-02-02 | Original research summary (theory plus practice, no new data in the page) | Direct |
| 3.2 | A usability study with 80 participants truncated 20 links to their first 11 characters. For 35% of links, users seeing only that text had no idea where the link led. "Gift Cards" was predicted correctly by 85%; "Introducing" was picked by only 15% when asked to find a matching destination. Advice: front-load user and action terms, avoid bland openers, show numbers as numerals, make the full link distinct. The 11-character cut was chosen for uniformity, not because users see exactly that many characters. | https://nngroup.com/articles/first-2-words-a-signal-for-scanning | 2009-04-06 | Original dataset (usability study, young and college-educated users over-represented) | Plausible: it studied link lists, not search results |
| 3.3 | Headlines and page titles are microcontent that must work out of context. Make them specific, front-load the key phrase, drop leading articles in page titles, keep page titles short (the article suggests 40 to 60 characters, offered as expert guidance, not as a measured result), and do not use teasers the page fails to deliver. | https://www.nngroup.com/articles/microcontent-how-to-write-headlines-page-titles-and-subject-lines/ | 2017-01-29 | First-party standard (expert recommendation) | Direct |
| 3.4 | Eyetracking summary: readers attend most to the first few words of headings, so front-loading and clarity beat cleverness. | https://www.nngroup.com/articles/headings-pickup-lines/ | 2015-08-09 | Original research summary (no figures in the page) | Direct |
| 3.5 | About 79% of test users scanned pages and 16% read word by word. Sample size not stated. | https://www.nngroup.com/articles/how-users-read-on-the-web/ | 1997-09-30 | Original dataset (old, small) | Plausible |
| 3.6 | Search result pages are scanned non-linearly. In a 2010 eyetracking study 59% of people did not look beyond the third result and in a later project the sixth position still got looks 36% of the time. Both numbers were taken from a search excerpt of the NN/g page, not from the page itself. | https://www.nngroup.com/articles/pinball-pattern-search-behavior/ | about 2010 and later | Original dataset (excerpt only) | Plausible |
| 3.7 | Eyetracking of a search engine's result page (MSN Search): richer snippets improved performance on informational tasks and degraded it on navigational tasks. | https://www.microsoft.com/en-us/research/?p=154180 | about 2007 | Peer-reviewed (abstract level) | Plausible: developer lookups are mostly informational |
| 3.8 | Click logs show that simple caption features such as whether all query terms appear, snippet readability and URL length change search behaviour. | https://www.microsoft.com/en-us/research/?p=150854 | 2007-07 | Peer-reviewed (abstract level) | Plausible |
| 3.9 | In a small eyetracking study of sixth graders, readers looked at the title first and were more likely to read the snippet when the title looked relevant. | https://jyx.jyu.fi/jyx/Record/jyx_123456789_60303 | 2018 | Peer-reviewed (search excerpt only) | Doubtful (children) |

What this establishes: in lists, the first two or three words carry most of the decision, and a title that cannot be understood from its start loses scanners. It does not establish a character count. "First 11 characters" is the cut chosen for one usability test.

---

## 4. Style standards by article type

### 4a. What each organization prescribes

| Topic | Google developer documentation style guide | Microsoft Writing Style Guide and Learn contributor guide | Diataxis | Red Hat supplementary style guide | GitLab docs | Write the Docs |
|---|---|---|---|---|---|---|
| Capitalization | Sentence case | Sentence case in the style guide. The Learn SEO reference says meta titles should be in title case, which conflicts. | not addressed | Sentence case, not headline style | not addressed in the pages read | not addressed |
| How-to or task titles | Bare infinitive ("Create an instance"), not gerund | Infinitive phrase ("To create a heading") | "How to ..." with a title that says exactly what the guide shows; gerund titles can be read as a decision, not a method; bare topics are ambiguous | Imperative ("Install the OpenShift CLI"), not gerund. The older Red Hat modular documentation guide says procedure titles are gerund phrases, so Red Hat has changed its rule. | Active verb plus noun ("Create an issue") | not addressed |
| Troubleshooting titles | not addressed in the page read | Be specific with exact terms for errors that match queries (Learn SEO reference) | not addressed | not addressed in the part read (561,438 characters, only the first 100,000 read) | Include at least part of the output message. If over 70 characters, include the most important text or describe it. Start with the message type (`Error:`, `Warning:`). Exact message in backticks. If the title has only part of the message, give the whole message in the body. | not addressed |
| Concept titles | Noun phrase not starting with an -ing verb | Noun phrase | "About X" test: an implicit "about" should fit before the title | Noun phrase, not "Understanding ..." | not addressed in the page read | not addressed |
| Reference titles | not addressed | Noun phrase | not addressed | Noun or noun phrase, specific ("Installation configuration parameters for AWS", not "Configuration parameters") | not addressed | not addressed |
| Length | not stated | Keep headings short, important idea first. Meta title 30 to 65 characters including suffix. | not stated | 3 to 11 words, roughly 60 to 75 characters | not stated for task titles | "descriptive and concise" |
| Questions | not addressed | A question mark is allowed "if it's needed for meaning" | not addressed | not addressed | not addressed | not addressed |
| Numbers | Do not use numbers to show sequence | Not addressed beyond keeping ranges short | not addressed | not addressed | not addressed | not addressed |
| Versions and years | not addressed | Not addressed | not addressed | Hard-code a version only if it never changes, otherwise use attributes | not addressed | not addressed |
| Other | No code in headings unless a descriptive noun is added; no links in headings; do not repeat the page title as a heading | Do not talk about products, features or commands in headings in most cases; use words customers use; use "vs." not "versus"; avoid ampersands and hyphens | Search engines "appreciate good titles just as much as humans do" | Avoid generic "Introduction", "About" and "Overview" titles | Do not put links in titles | Start sections with the key concept; write "like a newspaper instead of a novel" |

### 4b. Findings

| # | Claim | Source | Date | Confidence | Transfer |
|---|---|---|---|---|---|
| 4.1 | Task headings use a bare infinitive and concept headings use a noun phrase that does not start with -ing. | https://developers.google.com/style/headings | undated, read 2026-11-28 | First-party standard | Direct |
| 4.2 | Keep headings as short as possible and put the most important idea first, "especially critical in blogs and social media". Use parallel structure, infinitive phrases for task headings, noun phrases otherwise. | https://learn.microsoft.com/en-us/style-guide/scannable-content/headings | page date 2018-07-24, updated 2026-10-15 | First-party standard | Direct |
| 4.3 | Microsoft Learn SEO reference: meta title 30 to 65 characters including suffix, primary keyword near the start, "terms that address intent", exact terms for products, features and errors, H1 may copy the meta title, description 120 to 165 characters. Same page prescribes title case for meta titles while the style quick start says sentence case. | https://learn.microsoft.com/en-us/contribute/content/seo-reference | updated 2024-03-05 | First-party standard | Direct |
| 4.4 | How-to guide titles should say exactly what the guide shows and use "How to ..." phrasing. The stated reason is that a gerund or bare topic is ambiguous between how, whether and what. | https://diataxis.fr/how-to-guides/ | undated, read 2026-11-28 | First-party standard | Direct |
| 4.5 | Explanation titles should work with an implicit "about" ("About user authentication"). | https://diataxis.fr/explanation/ | undated, read 2026-11-28 | First-party standard | Direct |
| 4.6 | Procedure titles imperative, concept and reference titles noun phrases, avoid "Understanding", "Introduction", "About", "Overview", 3 to 11 words. | https://redhat-documentation.github.io/supplementary-style-guide/ | undated, read 2026-11-28 | First-party standard | Direct |
| 4.7 | Older Red Hat modular documentation guide: procedure module title is a gerund phrase. Conflicts with 4.6. | https://redhat-documentation.github.io/modular-docs/ | undated, read 2026-11-28 | First-party standard (superseded in part) | Direct, shows the rule is a convention, not a finding |
| 4.8 | Troubleshooting reference headings carry the message or a description of it; a troubleshooting task is titled like any task ("Run debug tools"); explain with symptom, cause, solution. | https://docs.gitlab.com/development/documentation/topic_types/troubleshooting/ | undated, read 2026-11-28 | First-party standard | Direct |
| 4.9 | Task topics: "active verb + noun", example "Create an issue". | https://docs.gitlab.com/development/documentation/topic_types/task/ | undated, read 2026-11-28 | First-party standard | Direct |
| 4.10 | Headings should be descriptive and concise; start paragraphs and list items with the key concept. | https://www.writethedocs.org/guide/writing/docs-principles/ | undated, read 2026-11-28 | First-party standard | Direct |

Common pattern: every standard separates the title of a task from the title of an idea, uses sentence case, and puts the key noun early. The disagreements are small and conventional: bare imperative against "How to" against gerund. No standard publishes data for its choice. These are consistency rules for documentation sets, not click-performance findings.

---

## 5. News and magazine headline craft

| # | Claim | Source | Date | Confidence | Transfer |
|---|---|---|---|---|---|
| 5.1 | News agency handbook: headlines "must be sharp, clear and informative"; short words over long; active voice; present tense; avoid unfamiliar abbreviations; "better to convey one idea crisply and clearly rather than cram in two ideas awkwardly"; spot stories carry the basic information a reader needs to act. A warning appears in the editing system at 64 characters including the tag. A single tag labels the story type (for example ANALYSIS or INSIGHT) and an analysis piece "must be based on reportage and not simply on the author's own ideas". The handbook describes itself as principles, not rules. | https://www.mediareform.org.uk/wp-content/uploads/2015/12/Reuters_Handbook_of_Journalism.pdf | 2008-04 (second online edition) | First-party standard | Plausible: spot-news constraints differ from evergreen tutorials, but the clarity rules carry |
| 5.2 | Guardian style guide: use active verbs, "Editor updates style guidelines" beats "Style guidelines updated"; avoid tabloid cliches ("bid", "slam", "dub") and their broadsheet equivalents; imagine describing the event aloud to real people; take care over ambiguity from stacked nouns; never use exclamation marks; avoid question marks and quotation marks unless essential; do not replace "and" with a comma; puns are fine if fresh and not overused; take care with pop-culture allusions; retire formulaic headlines; write for readers, "not for our own amusement". | https://www.theguardian.com/guardian-observer-style-guide-h | undated, read 2026-11-28 | First-party standard | Plausible |
| 5.3 | BBC: in a ruling on a shortened social-media headline, the BBC Trust's editorial standards committee said the accuracy guidelines "apply to all content wherever and however it is received" and that space limits do not excuse inaccuracy. The BBC's own pages were not fetchable and the ruling is read through a trade-press report. | https://www.journalism.co.uk/bbc-editorial-standards-committee-upholds-twitter-headline-complaint/ | date not verified | Secondhand | Plausible: a title is a claim the page must keep |
| 5.4 | An applied-ethics module for newsrooms (version 1) gives a story-level checklist: drop any headline that contradicts or sets up false expectations for the story's findings; do not elevate a claim already debunked in the story; send candidate headlines to the reporter. It cites research (not checked here) that an accurate headline gives the best recognition and comprehension and that a correction inside the article does not undo a clickbait headline's effect. | https://www.scu.edu/ethics/focus-areas/journalism-and-media-ethics/resources/guardrails-for-news-headlining/ | 2025-05 | First-party standard (ethics-centre guidance, not a newsroom's own standard; cited studies not verified) | Plausible |
| 5.5 | Question headlines: an editor of a newspaper's debate section defends them to start discussion; the public editor tests the adage that a question headline can be answered "no". Poynter reports no formal rule and frames it as editorial judgment. | https://www.poynter.org/reporting-editing/2013/are-question-headlines-too-vague-to-use/ | 2013-03-27 | Secondhand | Doubtful |
| 5.6 | Not obtained: the AP Stylebook headline entries, the NYT standards text on headlines, the BBC News Styleguide text. Search results carried only secondary summaries (single quotation marks in headlines; sentence case; match tone to the story), which I do not rely on. | n/a | 2026-11-28 | n/a | n/a |

---

## 6. First-person and story-form titles

| # | Claim | Source | Date | Confidence | Transfer |
|---|---|---|---|---|---|
| 6.1 | No study was found that compares first-person narrative titles against descriptive titles for technical or any other content as a manipulated variable. | search results | 2026-11-28 | Absence of evidence | n/a |
| 6.2 | Upworthy data give conflicting signs for first person: negative in the exploratory preprint, positive for singular and negative for plural in the registered report. Third-person individual-story language (the preprint's "social, singular", and the registered report's third-person pronouns) was positive in both. | 1.1 to 1.4 sources | 2021 and 2023 | Peer-reviewed | Doubtful |
| 6.3 | Reddit title model: personal storytelling and sentiment alignment drive popularity in some communities. | https://arxiv.org/pdf/2112.12191 | 2022 | Peer-reviewed | Doubtful |
| 6.4 | Informal dev.to sample: first-person titles were equally common among top and other posts (25% and 24%). | 2.7 source | 2025 or 2026 | Informal | Direct audience, weak method |
| 6.5 | Specificity is the shared principle across the scent, style and news sources: a title that states what happened and what resulted is more informative than a label. A build log title such as "X deleted my site: how I recovered" is specific by that standard. No source tests its click performance. | 3.1, 3.3, 5.2 | various | Inference from first-party standards | Plausible |

---

## 7. Search intent matching

| # | Claim | Source | Date | Confidence | Transfer |
|---|---|---|---|---|---|
| 7.1 | Google says title links give "a quick insight into the content of a result and why it's relevant to their query". It does not say the title should repeat the searcher's wording. | https://developers.google.com/search/docs/appearance/title-link | undated, read 2026-11-28 | First-party standard | Direct |
| 7.2 | Click-log research found a caption that contains all query terms changes click behaviour. | https://www.microsoft.com/en-us/research/?p=150854 | 2007-07 | Peer-reviewed (abstract level) | Plausible |
| 7.3 | Split test, 2,800 e-commerce URLs (1,301 control, 1,305 variant), adding the transactional phrase "for sale" to match intent: clicks up 6.8% at 97% confidence. One site, test dates and duration not stated, vendor author. The test count does not reconcile (1,301 + 1,305 + 184 excluded = 2,790). | https://www.semrush.com/blog/seo-split-test-the-effect-of-search-intent-specific-keywords-in-your-title | 2022-11-11 | Vendor study | Doubtful (transactional queries) |
| 7.4 | Richer snippets help informational tasks and hurt navigational ones. | 3.7 | about 2007 | Peer-reviewed | Plausible |
| 7.5 | Layout of the result page matters more than rank alone. The first organic result averaged 28.5% CTR across more than 80 million keywords; with a featured snippet in position one, the position-one CTR fell to 23.3% against 34.2% for purely organic results. The study page does not give the collection date. | https://www.sistrix.com/ask-sistrix/data-studies/these-are-the-ctrs-for-various-types-of-google-search-result/ | 2020-09-30, modified 2025-07-07 | Vendor study (more than 80 million keywords) | Plausible: pages whose answer shows in the result, such as short definitions, lose clicks whatever the title says. Matches the earlier pass's Search Console leads for reference pages. |
| 7.6 | Google rewrote the title tag for 33.4% of 953,276 top-10 pages in one vendor study, and used the H1 about half the time when it did not use the title tag. A title matching the H1 was rewritten less. Read through a search excerpt only. | https://ahrefs.com/blog/title-tags-study | date not verified | Vendor study (excerpt only) | Plausible |
| 7.7 | No large published CTR study with a stated method compares how-to, error-lookup, comparison and best-of title forms. | search results | 2026-11-28 | Absence of evidence | n/a |

---

## 8. Years and freshness markers

| # | Claim | Source | Date | Confidence | Transfer |
|---|---|---|---|---|---|
| 8.1 | Google lists obsolete titles as a reason it may substitute a title: a page reused year after year whose `<title>` was not updated. It may use the visible title's date instead. | https://developers.google.com/search/docs/appearance/title-link | undated, read 2026-11-28 | First-party standard | Direct |
| 8.2 | A Google Search Advocate said at office hours that a date in a title tag is optional and "I don't think it changes anything". For news-like daily pages a dated title is fine and gives no ranking boost. Dates on a page should change only when the content is substantially revised. | https://www.searchenginejournal.com/google-on-the-seo-impact-of-dates-in-title-tags/437397 | 2022-02-10 | Secondhand (trade press report of a hangout) | Direct |
| 8.3 | The same Google Search Advocate mocked relabeling a guide from one year to the next as an SEO hack and said in 2018 that visibly relabeled old content hurts trust in the author. | https://www.seroundtable.com/google-mocks-seo-strategy-2020-content-28787.html | 2020-01-06 | Secondhand | Direct |
| 8.4 | Google's helpful-content questions ask whether dates are changed to look fresh when content has not substantially changed. | https://developers.google.com/search/docs/fundamentals/creating-helpful-content | undated | First-party standard (from the earlier pass) | Direct |
| 8.5 | Split test on listing pages, adding the current month and year to titles: organic sessions up 5%, called conclusive. One client, a high-turnover listings site in a January peak, sample and duration not given, vendor author. | https://www.searchpilot.com/resources/case-studies/seo-split-test-lessons-adding-month-year-to-title-tags | 2020-12-03 | Vendor study | Doubtful |
| 8.6 | Split test on e-commerce pages, adding "(Updated) 2022" at the start: 503 variant URLs against 489 control URLs for 25 days, no significant effect. Variant titles were 88 characters against 71, which may have pushed keywords later or triggered rewrites. | https://www.semrush.com/blog/does-adding-updated-and-the-year-to-your-title-tag-help-with-organic-traffic/ | 2022-08-24 | Vendor study | Doubtful |
| 8.7 | No evidence was found on years in titles for technical content specifically, and none from 2024 to 2026. | search results | 2026-11-28 | Absence of evidence | n/a |

---

## Where evidence contradicts common advice

1. **"How to" and question forms as click boosters.** The only randomized evidence on interrogative and tutorial wording found it negative for feed clicks (1.2), questions showed no predictive power at the analytics vendor (1.8), a lab study found no clickbait advantage (1.11) and a vendor sample found no question effect (earlier pass). The documentation standards recommend task wording for consistency (4.4), not for clicks. Treat "How to" as a labeling convention, not a lift device.
2. **Ideal length of 40 to 60 characters.** The numbers come from expert opinion (3.3), a vendor CTR sample (earlier pass) and a vendor rewrite sample (earlier pass). Randomized data disagree about direction: longer wins at Upworthy (1.4, 1.5, 1.9), is null at a newspaper (1.6), and is slightly worse at the analytics vendor (1.7). Standards disagree on the range: 30 to 65 characters (Microsoft), 60 to 75 (Red Hat).
3. **Simpler is better.** True in the newspaper data (1.5), but the exploratory Upworthy preprint found harder readability clicked more (1.1) and its sign is the reverse of the simplicity finding.
4. **Numbers.** Upworthy cue analysis says numeric language helps (1.3). Hacker News asks submitters to crop gratuitous numbers (2.4). Two vendor split tests disagree: removing numbers from listicle titles cost an estimated 16% of organic traffic on an editorial site (SearchPilot, 2021-02-25, one site), while removing them from icon category pages raised clicks 7.3% at 99% confidence (SplitSignal, 2022-09-08, about 14,000 pages). Both are single-site tests.
5. **Forward-reference wording ("this", "here's why").** Positive for clicks in two datasets (1.3, 1.8) and contrary to every technical standard and to scent guidance (3.1, 4.2, 2.4). Clicks are not reader satisfaction.
6. **Second person ("you").** Common advice says to address the reader. The preprint says it backfired (1.1) and the registered report did not support it (1.4).
7. **Positive framing.** Common advice favours positive wording. Upworthy data show negative words win clicks (1.9), and a vendor sample shows positive sentiment +4% (earlier pass). Neither tests technical content.
8. **Years in titles.** Vendor tests show +5% to null (8.5, 8.6) while Google says dates in titles change nothing and stale ones get rewritten (8.1, 8.2).
9. **Title case.** Microsoft's own SEO reference prescribes title case for meta titles, while its style guide prescribes sentence case (4.3).
10. **Gerund versus imperative.** Red Hat reversed its own rule between guides (4.6, 4.7). The Google, GitLab and Microsoft guides prefer the bare form, and the older Red Hat guide used a gerund.
11. **Formulas generally.** Winners are only weakly predicted by text and a test repeats its winner only 74% of the time for two variants (1.7). Rules built from this literature will be wrong often, so a generator should produce several candidates and check them rather than apply a formula.

---

## Rules for a title generator

Support levels: **strong** means a first-party standard or independent sources agree and the mechanism fits technical readers. **moderate** means one solid source or two partial ones. **weak** means one weak source or inference. Support is for the rule's value as an editorial or findability rule, not as a proven click gain.

### All article types

| Rule | Basis | Support |
|---|---|---|
| Put the primary subject (tool, error, task) in the first two or three words. Do not open with a filler word such as "Introducing", "Understanding" or "Ultimate". | 3.2, 3.3, 3.4, 4.2, 4.3, 4.6 | strong |
| Make the title specific enough to stand alone out of context: name the tool, the object and the outcome. | 3.1, 3.3, 5.1, 5.2, 2.1 | strong |
| Keep the title true to the article. Do not state a result, a fix, a test or a count the article does not deliver. | 3.1, 5.3, 5.4, 8.4 | strong |
| Use sentence case. | 4.1, 4.2, 4.6 | strong (Microsoft's SEO page conflicts, 4.3) |
| Do not use exclamation marks, all-caps words, or praise adjectives. | 2.4, 5.2 | strong |
| Do not put site name, tag or category in brackets inside the title. | 2.1, 2.4 | moderate |
| Keep the `<title>` and the H1 consistent, including numbers and version names. | 4.3, 7.6 and the earlier pass (title rewriting) | moderate |
| Aim for a title that fits roughly 30 to 65 characters without cutting meaning. Treat the number as a convenience, not a finding. | 3.3, 4.3, 4.6, contradictions 2 | weak |
| Do not rely on a formula; generate several candidates and have a person or a test pick. | 1.1, 1.7, 1.8 | strong |
| Avoid stacked-noun phrases that can be read two ways, and avoid acronyms the audience will not know. | 5.2, 3.1, 4.3 | moderate |
| Avoid puns, idioms and cultural allusions that obscure the topic. If used, they must be fresh and the subject must still be in the title. | 5.2, 3.4 | moderate |
| Do not use demonstrative or forward-reference openings ("This is why", "Here's what happened") that withhold the answer. | 3.1, 2.4, 5.2, 1.11 | moderate |
| Avoid links, code-only titles and ampersands in titles. If code must appear, add a plain noun next to it. | 4.1, 4.2, 4.8 | moderate |

### Guide (how-to)

| Rule | Basis | Support |
|---|---|---|
| State the task as a verb phrase with an object and, when it matters, the tool and context ("Set up X on Y"). Use one convention across the site: a bare imperative, or "How to ...". | 4.1, 4.4, 4.9, 4.6 | strong for consistency, weak for either choice |
| Avoid a gerund opener ("Setting up X") for tasks, because it reads as a topic or a decision. | 4.1, 4.4, 4.6 | moderate |
| Say what the reader ends up with when the task alone is ambiguous. | 3.1, 4.4 | moderate |
| Do not add "ultimate", "complete" or "step-by-step" unless the article is exactly that. | 5.2, 1.1, folklore list | weak |

### Troubleshooting

| Rule | Basis | Support |
|---|---|---|
| Quote the distinctive part of the error message, or the code, in the title. If it is over about 70 characters, use the most identifying fragment or describe it. | 4.8, 2.1, 4.3 | strong |
| Pair the error with the tool or context so the title stands alone ("X error Y in Z"). | 2.1, 4.3 | strong |
| Put the symptom or error first and the fix after, so the error string is in the first words. | 3.2, 3.3, 4.8 | moderate |
| Do not promise a fix in the title unless the article contains a verified one. | 5.3, 3.1 | strong |
| Prefer the exact message text in a code span in the body and a short description in the title when the message is long or contains paths or IDs. | 4.8 | moderate |
| Do not append a year to an error title. | 8.1, 8.2 | moderate |

### Reference

| Rule | Basis | Support |
|---|---|---|
| Use a specific noun phrase: the thing, its scope and, when needed, the version or platform. | 4.6, 4.1, 4.2 | strong |
| Avoid "Overview", "Introduction" and "About" titles for reference pages. | 4.6 | moderate |
| Do not use an -ing opener or "Understanding". | 4.1, 4.6 | moderate |
| Expect reference pages whose answer shows in the result to lose clicks regardless of title. Do not tune for CTR. | 7.5 | weak |

### Comparison

| Rule | Basis | Support |
|---|---|---|
| Name both (or all) items in the title and say what is compared when it is not obvious. Use "vs." as the separator. | 4.2, 3.1 | moderate |
| Put the item names in the first words, ahead of the qualifier. | 3.2, 3.3 | moderate |
| If the title names a count or a winner, the body must show the count or the verdict. | 5.3, 3.1 | strong |
| Avoid a year unless the comparison depends on current versions, and then use the version or product name. | 8.1, 8.2 | moderate |

### Review

| Rule | Basis | Support |
|---|---|---|
| Name the product and the claim the review actually supports (what was tested, for how long, on what). | 3.1, 5.3 | moderate |
| Avoid superlatives the article does not demonstrate. | 5.3, 5.4 | strong |
| Keep the verdict out of the title only if the article gives it near the top. Do not withhold it as a hook. | 3.1, 2.4 | moderate |

### News analysis

| Rule | Basis | Support |
|---|---|---|
| Use active verbs and a named subject: who did what. | 5.1, 5.2 | strong |
| Use a label or a plain frame that tells the reader this is analysis, not reporting. | 5.1 | weak |
| Do not imply a cause the article does not establish. | 5.4, 5.3 | strong |
| Avoid quotation marks and question marks unless needed. | 5.2 | moderate |
| Avoid the news clichés a style guide names ("slam", "bid", "signal"). | 5.2 | moderate |

### Opinion

| Rule | Basis | Support |
|---|---|---|
| State the position or the thesis, not only the topic. | 3.1, 5.2 | weak |
| A title that implies a fact claim must have that claim supported in the article. | 5.3, 5.4 | strong |
| A question title is acceptable only when the article answers it and the answer is not obvious. Otherwise prefer a statement. | 5.2, 5.5, 1.8 | weak |
| Do not use contrarian or inflated wording as a hook. | 2.4, 3.1 | moderate |

### Project update and first-person build log

| Rule | Basis | Support |
|---|---|---|
| Say what was built or what happened and the result, in concrete terms. First person is allowed where the account is the content. | 3.1, 6.5, 6.4 | weak |
| Include the tool or project name in the first words. | 3.2, 3.3 | moderate |
| Do not use story teasers that withhold the outcome ("What happened next"). | 3.1, 5.2, 2.4 | moderate |
| Do not rely on first person as a click lever. Evidence on it is conflicting and none of it covers technical content. | 6.2, 6.3, 6.4 | strong (as a "no evidence" rule) |

### Years, versions and numbers (any type)

| Rule | Basis | Support |
|---|---|---|
| Add a year only for content that goes out of date by design (best-of lists, price or version comparisons) and plan to revise it. Never add a year to relabel an old article. | 8.1 to 8.4 | moderate |
| Prefer a version number (such as "v5" or the product release) over a year when the page depends on a version. Update it only with a substantive revision. | 8.1, 4.6 | weak |
| Include a number only when it is a real count the body supports ("5 ..."). Do not add numbers to look specific. | 2.4, 1.3, contradictions 4 | weak |
| Use numerals for numbers. | 3.2 | moderate |

---

## Checks a script can run

Each check uses only the title string and the article text or frontmatter. The basis column points to findings.

| Check | How | Basis |
|---|---|---|
| Length | Count characters and words. Warn above about 65 characters or below about 20, as a soft flag. | 3.3, 4.3, 4.6 |
| Front-loading | Is a registered tool, product or error term inside the first three words or first 30 characters? | 3.2, 3.3, 4.3 |
| Filler opener | First word is in a stoplist ("Introducing", "Understanding", "Ultimate", "Overview", "About"). | 3.2, 4.6 |
| Verb form for guide type | First word is an imperative verb, "How", or a gerund. Flag a gerund opener on guides. | 4.1, 4.4, 4.6 |
| Sentence case | Count capitalized words after the first, excluding names in the tool and tag registry. Flag title case. | 4.1, 4.2, 4.6 |
| Error present in troubleshooting | A substring of the title (at least 12 characters) appears verbatim in an error or code span in the article body. Flag titles where none does. | 4.8, 2.1 |
| Error length | Error fragment in the title over about 70 characters. | 4.8 |
| Title and H1 agree | Numbers, versions and the main noun phrase match the H1. | 4.3, 7.6 |
| Count claim | A numeral in the title equals the number of list items or H2 sections it names in the body. | 5.3, 3.1 |
| Version claim | Version strings in the title also appear in the body and in any declared version field. | 5.3, 8.1 |
| Year in title | Year is present, differs from the current year or the article's last-updated year, or the article type is evergreen. Flag. | 8.1 to 8.4 |
| Promise check | Title verbs "fix", "solve", "works", "tested", "benchmark" require a heading or section in the body with a matching word (fix, solution, results, method). | 5.3, 5.4 |
| Comparison check | For comparison titles, each named item appears in the body at least a set number of times and the title uses "vs." | 4.2, 3.1 |
| First-person agreement | A title with "I", "my" or "we" requires first-person pronouns in the body, and a build-log title requires them above a threshold. | 6.5 |
| Withheld answer | Title matches patterns for forward reference ("this is why", "here's what", "you won't believe", "what happened next"). | 3.1, 2.4, 1.11 |
| Hype and punctuation | Exclamation mark, all-caps word of 3 or more letters, praise adjective stoplist, square brackets, more than one separator (colon, pipe, dash). | 2.4, 5.2 and earlier pass |
| Question mark | Flag, with a reason line (question titles allowed only when the article answers the question in its first screen). | 5.2, 1.8 |
| Specificity | Count registered entity names (tools, products, error codes) and generic words ("guide", "tips", "things", "stuff"). Require at least one entity. | 3.1, 5.1 |
| Uniqueness | Edit distance and shared-opening checks against existing titles on the site, to avoid micro-boilerplate. | earlier pass (1.3 in that note) |
| Readability proxy | Average word length, stop-word share and a reading-ease score, reported not enforced, because the evidence on direction conflicts. | 1.1, 1.5, 1.7 |
| Site and tag text | Title contains the site name or a bracketed tag. | 2.1, 2.4 |
| Dash characters | Title contains an em dash or en dash. This is a house style rule of the project, not a research finding. | n/a |

Not checkable from text alone: whether the article truly delivers a promise, whether a pun is fresh, whether the audience understands the vocabulary, and whether the title will win clicks. The last needs a test (1.7, 1.8).

---

## Folklore, unverified

- "Titles under 60 characters", "60 to 70 characters is ideal" as hard limits. Sources give ranges that disagree (3.3, 4.3, 4.6); Google says truncation depends on width.
- "Odd numbers get 20% more clicks". Attributed to a study in a vendor article with no named source in the results I read.
- "Power words" and brackets such as "[2026]" or "[Guide]" boost clicks. No method found; one vendor sample shows bracketed titles are rewritten more (earlier pass).
- "Any headline that ends in a question mark can be answered with no." A named adage, not an empirical result.
- "Visitors read only the first 11 characters." The number is the cut used in one usability test (3.2).
- "Question and how-to titles lift CTR for developers." No developer data; the only randomized evidence runs the other way (1.2).
- "Adding the year to a title always lifts clicks." Vendor tests range from +5% to null (8.5, 8.6) and Google says it changes nothing (8.2).
- "Developers prefer plain, first-person, experience-based titles over tutorial-style titles." A single informal post claims this without a sample breakdown; the one informal comparison with numbers found no difference (2.7).
- "Clickbait detection by classifier is reliable." Four classifiers agreed 47% of the time (1.11).
- "Question headlines reaching the reader are the most effective." Reported in a search excerpt of a business-school experiment; I could not read it.

---

## Sources

Randomized and large-sample headline studies
- Upworthy Research Archive, Scientific Data: https://pmc.ncbi.nlm.nih.gov/articles/PMC8329003
- The Language That Drives Engagement, Marketing Science 2025: https://pubsonline.informs.org/doi/fpi/10.1287/mksc.2021.0018 ; preprint (exploratory subset, January 2021): https://ssrn.com/abstract=3770366
- Linguistic effects on news headline success, PLOS ONE 2023: https://pmc.ncbi.nlm.nih.gov/articles/PMC10038272/
- Reading dies in complexity, Science Advances 2024: https://pmc.ncbi.nlm.nih.gov/articles/PMC11152133/ (publisher page returned 403: https://www.science.org/doi/10.1126/sciadv.adn2555)
- Negativity drives online news consumption, Nature Human Behaviour 2023: https://pmc.ncbi.nlm.nih.gov/articles/PMC10202797/
- Anticipating Attention, Digital Journalism 2021: https://par.nsf.gov/servlets/purl/10301845
- Chartbeat conventions analysis via Poynter, 2015: https://www.poynter.org/newsletters/2015/none-of-your-headline-writing-tricks-work-except-this-one/
- Clickbait CHI 2021 via university release: https://www.psu.edu/news/research/story/clickbait-headlines-might-not-lure-readers-much-may-confuse-ai

Technical audiences
- Stack Overflow, How do I ask a good question: https://stackoverflow.com/help/how-to-ask
- How to ask for technical help (question features): https://arxiv.org/abs/1710.04692
- SOTitle: https://arxiv.org/pdf/2202.09789 ; Code2Que line: https://arxiv.org/abs/2007.10851
- Hacker News guidelines: https://news.ycombinator.com/newsguidelines.html
- Hacker News analysis: https://gwern.net/hn ; https://philippdubach.com/posts/social-media-success-prediction-bert-models-for-post-titles/
- Reddit title popularity, ICWSM 2022: https://arxiv.org/pdf/2112.12191
- dev.to top 100 vs rest: https://dev.to/ronin13/i-measured-300-top-dev-posts-looking-for-the-title-formula-there-isnt-one-16kf
- dev.to one-million article analysis: https://dev.to/marina_eremina/i-analyzed-1-million-devto-articles-2022-2026-heres-what-the-data-reveals-44gm

Reading and scanning
- NN/g, Information scent: https://www.nngroup.com/articles/information-scent/
- NN/g, First 2 words: https://nngroup.com/articles/first-2-words-a-signal-for-scanning
- NN/g, Microcontent: https://www.nngroup.com/articles/microcontent-how-to-write-headlines-page-titles-and-subject-lines/
- NN/g, Headings pickup lines: https://www.nngroup.com/articles/headings-pickup-lines/
- NN/g, How users read on the web: https://www.nngroup.com/articles/how-users-read-on-the-web/
- NN/g, Pinball pattern: https://www.nngroup.com/articles/pinball-pattern-search-behavior/
- Eye tracking in MSN Search: https://www.microsoft.com/en-us/research/?p=154180
- Caption features and clickthrough: https://www.microsoft.com/en-us/research/?p=150854
- Sixth graders eyetracking: https://jyx.jyu.fi/jyx/Record/jyx_123456789_60303

Style standards
- Google developer documentation style guide, headings: https://developers.google.com/style/headings
- Microsoft Writing Style Guide, headings: https://learn.microsoft.com/en-us/style-guide/scannable-content/headings
- Microsoft Learn SEO reference: https://learn.microsoft.com/en-us/contribute/content/seo-reference
- Microsoft Style Guide, search and writing: https://learn.microsoft.com/en-us/style-guide/search-writing
- Diataxis, how-to guides: https://diataxis.fr/how-to-guides/ ; explanation: https://diataxis.fr/explanation/
- Red Hat supplementary style guide: https://redhat-documentation.github.io/supplementary-style-guide/ ; modular documentation: https://redhat-documentation.github.io/modular-docs/
- GitLab docs, troubleshooting topics: https://docs.gitlab.com/development/documentation/topic_types/troubleshooting/ ; task topics: https://docs.gitlab.com/development/documentation/topic_types/task/
- Write the Docs, docs principles: https://www.writethedocs.org/guide/writing/docs-principles/

Newsroom standards
- Reuters Handbook of Journalism (second online edition, April 2008): https://www.mediareform.org.uk/wp-content/uploads/2015/12/Reuters_Handbook_of_Journalism.pdf
- Guardian style guide, H: https://www.theguardian.com/guardian-observer-style-guide-h
- BBC accuracy ruling on a headline (trade press): https://www.journalism.co.uk/bbc-editorial-standards-committee-upholds-twitter-headline-complaint/
- Guardrails for News Headlining, May 2025: https://www.scu.edu/ethics/focus-areas/journalism-and-media-ethics/resources/guardrails-for-news-headlining/
- Poynter on question headlines, 2013: https://www.poynter.org/reporting-editing/2013/are-question-headlines-too-vague-to-use/

Search behaviour and freshness
- Google, Title links: https://developers.google.com/search/docs/appearance/title-link
- Google, Creating helpful content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Date in title tags, office hours report: https://www.searchenginejournal.com/google-on-the-seo-impact-of-dates-in-title-tags/437397
- Relabeling years report: https://www.seroundtable.com/google-mocks-seo-strategy-2020-content-28787.html
- SearchPilot, month and year in titles: https://www.searchpilot.com/resources/case-studies/seo-split-test-lessons-adding-month-year-to-title-tags
- SearchPilot, removing numbers from listicle titles: https://www.searchpilot.com/resources/case-studies/seo-split-test-lessons-removing-numbers-from-article-titles
- SplitSignal, updated and year: https://www.semrush.com/blog/does-adding-updated-and-the-year-to-your-title-tag-help-with-organic-traffic/
- SplitSignal, numbers in titles: https://www.semrush.com/blog/seo-split-test-result-do-numbers-in-title-tags-affect-ctrs/
- SplitSignal, intent keyword: https://www.semrush.com/blog/seo-split-test-the-effect-of-search-intent-specific-keywords-in-your-title
- SISTRIX CTR study: https://www.sistrix.com/ask-sistrix/data-studies/these-are-the-ctrs-for-various-types-of-google-search-result/
- Ahrefs title tag study (excerpt only): https://ahrefs.com/blog/title-tags-study

---

## Remaining unknowns

- The published Marketing Science text (confirmatory data) was not read. Cue signs in 1b come from the January 2021 exploratory preprint and may differ in the journal version.
- The Science Advances publisher page returned 403, so the read used the open PubMed Central copy. A supplement table the text cites (per-measure coefficients) was not read.
- The Chartbeat 2015 per-convention results were read only through a secondhand newsletter; the original post and any per-feature numbers were not.
- No randomized or logged study of technical-audience titles (Hacker News, Stack Overflow, dev.to, documentation search) was found. The title-specific effect on Stack Overflow answer rates is unmeasured in what I found.
- Primary texts for the BBC News Styleguide, AP Stylebook and New York Times standards on headlines were not obtained. The BBC's own site and the NPR question-headline guidance (timeout) were not readable here.
- Red Hat's supplementary guide was read for the first 100,000 of 561,438 characters, so troubleshooting or version rules deeper in it may exist. Google's developer style guide pages on error messages and troubleshooting were not read.
- Diataxis gives no title guidance for tutorials or reference.
- Microsoft Learn has two conflicting description length ranges (120 to 165 and 115 to 145) in different pages; not reconciled.
- The NN/g pinball-pattern statistics and the Ahrefs rewrite study were taken from search excerpts.
- Vendor split tests give no confidence intervals or durations in the pages read (SearchPilot) and are single-site.
- No evidence at all on years in technical titles for 2024 to 2026, on how-to versus statement forms for developers, or on first-person build-log titles as such.
- Whether title wording changes satisfaction, return visits or trust, as opposed to clicks, is unmeasured in every randomized source above.
