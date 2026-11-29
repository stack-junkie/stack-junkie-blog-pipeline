# Article metadata best practices: titles, summaries, tags, structured data, AI search

Research date: 2026-11-28. Status: findings only. Nothing here has been applied to the site.

## Question

What does traceable evidence say about writing and structuring article metadata (titles and headlines, summaries and meta descriptions, tags, social and structured-data fields, dates, slugs, image alt text) for a technical blog, including how that metadata behaves in Google, social platforms, feeds, and AI answer engines? The result is meant to ground a skill that generates this metadata.

## How to read this file

Each finding lists: claim, source, source date, confidence label.

Confidence labels:
- **First party**: stated in the documentation of the system that owns the behavior.
- **Peer-reviewed**: published in a journal or conference with an identifiable dataset.
- **Vendor study**: an SEO vendor's own dataset and method (sample size given). Treat as an observation about one sample, not a rule.
- **Secondhand**: a report of a statement by a first party, not the first party's own text.
- **Folklore**: repeated advice with no traceable evidence. Collected at the end.

Where a Google documentation page shows no date, the date column says "undated page, read 2026-11-28".

---

## 1. Titles and headlines

### Findings

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 1.1 | Google sets no character limit for titles. Title links are truncated "as needed, typically to fit the device width". | https://developers.google.com/search/docs/appearance/title-link | undated page, read 2026-11-28 | First party |
| 1.2 | Google builds title links from the `<title>` element, the main visual title, heading elements such as `<h1>`, `og:title`, other prominent text, anchor text from links to the page, and WebSite structured data. | same | same | First party |
| 1.3 | Google may replace a title that is half-empty (for example only a site name), obsolete (outdated date), inaccurate (does not match the page), micro-boilerplate (the same title across many pages), has no clear main title (several equally prominent headings), is in a different language or script than the page, or duplicates the site name. | same; and https://developers.google.com/search/blog/2021/09/more-info-about-titles | 2021-09-17 (blog) | First party |
| 1.4 | After the 2021 update, Google reported using the HTML `<title>` element about 87% of the time (about 80% before refinement). Advice: "focus on creating great HTML title elements". | https://developers.google.com/search/blog/2021/09/more-info-about-titles | 2021-09-17 | First party |
| 1.5 | Google's guidance for brand placement: put the site name at the start or end with a delimiter, and make the main title the most prominent text, for example the first visible `<h1>`. | title-link doc above | undated | First party |
| 1.6 | Google's helpful-content questions ask whether the main heading "provides a descriptive, helpful summary of the content" and "avoids exaggerating or being shocking in nature". | https://developers.google.com/search/docs/fundamentals/creating-helpful-content | undated page, read 2026-11-28 | First party |
| 1.7 | For Google Discover, avoid clickbait: no misleading or exaggerated details in the title and no withholding of information needed to understand the content. Use titles "that capture the essence of the content". | https://developers.google.com/search/docs/appearance/google-discover | undated page, read 2026-11-28 | First party |
| 1.8 | Rewrite rate sample: 61.6% of 80,959 titles from 2,370 sites were rewritten at least partly (data from Q1 2022). Titles of 51 to 60 characters had the lowest rewrite rate (about 39 to 42%). Titles over 70 characters were rewritten 99.9% of the time, titles of 1 to 5 characters 96.6%. | https://zyppy.com/seo/google-title-rewrites/ | data Q1 2022 | Vendor study (n = 80,959) |
| 1.9 | Same sample: bracketed titles rewritten 77.6% of the time (bracket text removed 32.9%). Pipes were removed or replaced 41.0% of the time, dashes 19.7%. When the title had a number and the H1 did not, Google dropped the number 25.8% of the time; when both had it, 97.3% kept it. | same | same | Vendor study (n = 80,959) |
| 1.10 | A different vendor sample reported Google changed 76% of title tags in Q1 2025. Method differs from the 2022 sample; the two rates should not be merged. Sample size not verified here. | https://searchengineland.com/google-changed-76-of-title-tags-in-q1-2025-heres-what-that-means-454847 | 2025 | Vendor study (sample not verified) |
| 1.11 | Experiment data: across 32,487 randomized headline tests (150,817 variants, about 538 million assignments, 8.18 million clicks) on one media site from 2013 to 2015, writers varied headlines, images and summaries per story. Tests from 2013-06-25 to 2014-01-10 may not be properly randomized and are flagged in the dataset. | https://pmc.ncbi.nlm.nih.gov/articles/PMC8329003 (Scientific Data) | 2021-08 | Peer-reviewed (dataset descriptor) |
| 1.12 | In the confirmed sample of that archive (12,448 tests, 53,699 variants, about 5.7 million clicks), each extra negative word in a 15-word headline raised click-through by about 2.3%, each positive word lowered it by about 1.0%. Sadness words raised CTR, joy and fear lowered it, anger had no significant effect. Longer headlines had higher CTR (beta 0.040); text complexity had a small negative effect. Effects were small, concern clicks (not trust or satisfaction), and the audience was one site's readers in 2013 to 2015. Later stories showed lower CTRs, which the authors read as the site's tactics wearing out. | https://pmc.ncbi.nlm.nih.gov/articles/PMC10202797/ (Nature Human Behaviour 7, 812-822) | 2023-03-16 | Peer-reviewed |
| 1.13 | A large-scale analysis of the same headline-experiment data finds that textual cues from prior research and industry advice do change headline performance, but prior advice "does not always provide useful guidance on which direction the effects go". | https://ideas.repec.org/a/inm/ormksc/v44y2025i3p566-592.html (Marketing Science 44(3), 566-592; abstract only was read) | 2025 | Peer-reviewed (abstract read, full text not read) |
| 1.14 | In a lab study (CHI 2021) with 150 and 249 participants, clickbait forms (questions, lists, "Wh" words, demonstratives such as "this", superlatives, modals) mostly did not beat conventional headlines and sometimes did worse. Four machine classifiers agreed on what counts as clickbait only 47% of the time. | https://www.psu.edu/news/research/story/clickbait-headlines-might-not-lure-readers-much-may-confuse-ai | 2021-06-18 (news release on a CHI 2021 paper) | Peer-reviewed (read via university release) |
| 1.15 | A randomized survey experiment found that reading clickbait headlines did not change polarization, retention or trust in media. Another peer-reviewed line reports clickbait lowers perceived credibility of items. Evidence on trust is mixed. | https://pure.psu.edu/en/publications/the-null-effects-of-clickbait-headlines-on-polarization-trust-and/ (abstract level) | 2020 | Peer-reviewed (abstract level, mixed) |
| 1.16 | Front-load the headline: eyetracking studies show readers attend most to the first few words, so the opening words should carry the topic. Prefer clear over clever; idioms can confuse and sound insincere. No numeric limit given. | https://www.nngroup.com/articles/headings-pickup-lines/ | 2015-08-09 | Original research summary (eyetracking, no figures published in this article) |
| 1.17 | Titles of 40 to 60 characters and 6 to 9 words had the highest organic CTR in a Google Search Console and Semrush sample; positive-sentiment titles had about 4% higher CTR than negative; question and non-question titles were not meaningfully different (16.3% vs 15.5%, called not significant by the authors). The same post gives two unreconciled advantages for the length finding (33.3% and 8.9%). | https://backlinko.com/google-ctr-stats | page updated 2025-04-16 | Vendor study (1,312,881 pages, 12,166,560 queries) |

### Notes on conflicts

- Peer-reviewed headline data (1.12) says negative words raise clicks; the vendor sample (1.17) says positive sentiment raises clicks. The samples differ (an experiment on one site's feed against organic search results). Neither is a rule for a technical blog.
- Google's documentation (1.6, 1.7) steers away from exaggerated or withholding headlines. That is guidance, not a documented ranking penalty.

### What this means for a generator

1. Put the primary topic or tool name in the first words of the title. (1.16)
2. Treat 50 to 60 characters as the target for the `<title>` and keep it under 70; this follows the lowest observed rewrite rate and the absence of a hard limit, not a Google rule. (1.1, 1.8)
3. Keep the `<title>` and the page `<h1>` saying the same thing, including numbers and version names. (1.2, 1.9)
4. Make titles specific to the page. Never emit a title that other pages could share (micro-boilerplate), never a site-name-only title. (1.3)
5. Avoid square brackets and heavy separator chains; use a single colon or dash, or none. (1.9; vendor study, so a soft rule)
6. The title must describe what the article delivers. Do not withhold the answer ("you won't believe") and do not exaggerate. (1.6, 1.7, 1.14)
7. Do not use negativity or emotion words as a tactic. The effect is small, old, and about clicks on one site. (1.12)
8. Do not rely on question marks, list formats or "this/these" as lift devices. Evidence does not support them. (1.14, 1.17)
9. Brand name at the end after a delimiter, once. (1.3, 1.5)
10. If a title contains a year or version, confirm it is still current, since obsolete dates trigger rewrites. (1.3)
11. Produce more than one candidate and let a human choose; no source gives a formula that wins reliably. (1.13)

---

## 2. Summaries and meta descriptions

### Findings

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 2.1 | Google generates snippets mostly from page content, matched to the query. It uses the meta description when that describes the page more accurately than the page text. | https://developers.google.com/search/docs/appearance/snippet | undated page, read 2026-11-28 | First party |
| 2.2 | No length limit for meta descriptions. Snippets are truncated to fit the device width. `max-snippet:[n]` controls length; `nosnippet` and `data-nosnippet` block text. | same | same | First party |
| 2.3 | Guidance: unique per page, summarize the whole page, specific enough to be useful, descriptive summaries and not keyword lists, may include author or date where relevant. Programmatic descriptions are acceptable if human-readable and page-specific. | same | same | First party |
| 2.4 | The SEO starter guide: "A good meta description is short, unique to one particular page, and includes the most relevant points of the page." | https://developers.google.com/search/docs/fundamentals/seo-starter-guide | undated page, read 2026-11-28 | First party |
| 2.5 | A sample of 20,000 keywords found Google replaced the hardcoded description 62.78% of the time; the description was shown about 37% of the time. Length made little difference (61.46% rewritten when too long, 63.69% otherwise). Post last updated October 2020. | https://ahrefs.com/blog/meta-description-study/ | 2020-10 | Vendor study (20,000 keywords) |
| 2.6 | A separate vendor sample reported higher replacement rates on first-page results (71% mobile, 68% desktop). | https://portent.com/blog/seo/how-often-google-ignores-our-meta-descriptions.htm | not verified | Vendor study (sample not verified) |
| 2.7 | Open Graph protocol: `og:description` is "a one to two sentence description"; no character limit. | https://ogp.me/ | undated | First party |
| 2.8 | Facebook's webmaster doc: `og:title` should be the article title without site branding; `og:description` "usually between 2 and 4 sentences"; no character limits; images are cached by URL, so a changed image needs a new URL. | https://developers.facebook.com/docs/sharing/webmasters | undated page, read 2026-11-28 | First party |
| 2.9 | X Cards markup: `twitter:title` max 70 characters, `twitter:description` max 200 characters (the official text was not fetchable directly; limits were reported from a search of the official markup page). Falls back to Open Graph tags when twitter tags are absent (not re-verified). | https://developer.x.com/cards/markup (search excerpt only) | not verified | First party (excerpt only) |
| 2.10 | RSS 2.0: item `title` and `description` are both optional but at least one must be present; item `description` is a synopsis if the item links to a longer story and the full text if the item is complete in itself. Entity-encoded HTML is allowed. | https://www.rssboard.org/rss-specification | spec page, undated | First party (spec) |
| 2.11 | Atom (RFC 4287): `atom:summary` is a short summary or excerpt; it is not advisable for it to duplicate title or content; producers should include one when there is no `atom:content`. | https://www.rfc-editor.org/rfc/rfc4287 | 2005-12 | First party (spec) |

### What this means for a generator

1. Write one description per article, specific to its content, in plain sentences. (2.3, 2.4)
2. Aim for roughly 120 to 160 characters so the full text usually survives truncation, but treat this as a convenience target, not a limit. Put the most important fact first. (2.2, 2.5)
3. State what the reader will get or learn, including the concrete tool, version, or outcome. Include author or date only if useful. (2.3)
4. Do not stuff keywords and do not repeat the title as the description. (2.3, 2.11)
5. Expect Google to replace the description about half the time or more, so make the first paragraph of the article carry a usable summary too. (2.1, 2.5)
6. Keep `og:description` to one or two sentences and fit within 200 characters so the same text works on X. (2.7, 2.9)
7. For RSS, emit a short description (a synopsis) when the item links to the full post; full content belongs in the full-text field only if the feed is meant to carry it. (2.10, 2.11)
8. Never add promotional or clickbait phrasing to the description that the article does not support. (1.6, 1.7)

---

## 3. Tags and taxonomy

### Findings

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 3.1 | Google does not use the keywords meta tag. | https://developers.google.com/search/docs/fundamentals/seo-starter-guide | undated page, read 2026-11-28 | First party |
| 3.2 | Keyword stuffing is against Google's spam policies. | same | same | First party |
| 3.3 | Google's search relations contact said tag and category pages with almost no traffic or visibility can be removed without a real effect on search traffic, and suggested checking the Performance report in Search Console before deleting or redirecting. | https://www.seroundtable.com/google-seo-delete-tag-or-category-pages-31518.html | about 2021-05-28 (hangout), reported 2021-06-02 | Secondhand (report of a hangout answer) |
| 3.4 | Tag archives that list mostly the same articles are duplicate or thin pages; using tags to help readers find similar content is fine. Tag links are not necessarily a ranking help. | https://www.searchenginejournal.com/google-john-mueller-tags-seo/396114/ | not verified | Secondhand (report of Google statements) |
| 3.5 | Open Graph defines `article:tag` (array of strings) and `article:section` (one high-level section). | https://ogp.me/ | undated | First party |
| 3.6 | Atom `atom:category` requires a `term` attribute and allows a human-readable `label`; RSS `category` allows an optional `domain` naming the taxonomy. | RFC 4287 and RSS 2.0 spec above | spec pages | First party (spec) |
| 3.7 | General taxonomy practice: categories are broad and structured (a table of contents), tags are granular (an index); a controlled vocabulary keeps labels consistent. Sources found were documentation and practitioner guides, not controlled studies. | https://make.wordpress.org/support/user-manual/categories-and-tags/ and https://ec.europa.eu/component-library/eu/components/tag/usage/ | undated | Practitioner guidance (not research) |

No peer-reviewed or first-party evidence was found for an ideal number of tags per post.

### What this means for a generator

1. Choose tags only from the site's registered list; never invent a tag. A controlled list prevents near-duplicate tag pages. (3.7, 3.4)
2. Assign a small number of tags (the site's own pages must each have enough articles to be useful). Number per post is a product decision, not an evidence-backed number. (3.4; unknown, see end)
3. One broad section or category per article, plus specific tags for tools, techniques and article kind. (3.5, 3.7)
4. Do not treat tags as search keywords. Tags do not feed Google's ranking through a keywords tag. (3.1, 3.2)
5. Flag any tag that would produce a page with one or two articles, since thin tag archives are the documented risk. (3.3, 3.4)
6. Emit tags in feed `category` and in `article:tag` from the same list. (3.5, 3.6)

---

## 4. Other metadata: Open Graph, X cards, structured data, dates, slugs, author, alt text

### Findings

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 4.1 | Open Graph required properties: `og:title`, `og:type`, `og:image`, `og:url`. Optional: `og:description`, `og:site_name`, `og:image:alt` (description of the image, "not a caption", should be set whenever `og:image` is), `og:image:width`, `og:image:height`. Article namespace: `article:published_time`, `article:modified_time`, `article:author`, `article:section`, `article:tag`. | https://ogp.me/ | undated | First party |
| 4.2 | Facebook: specify image width and height; use https; formats jpeg, gif, png. 1200x630 is widely cited but was not found in the fetched doc, so it is not confirmed here. | https://developers.facebook.com/docs/sharing/webmasters | undated page, read 2026-11-28 | First party (partial) |
| 4.3 | X Cards: images under 5 MB in JPG, PNG, WEBP or GIF. No official aspect ratio was found; guides cluster around 1.91:1 (1200x628 or 1200x630). | https://developer.x.com/cards/markup (search excerpt) | not verified | First party (excerpt) / guides |
| 4.4 | Google Article structured data has no required properties. Recommended: `author` (name, url or sameAs), `datePublished`, `dateModified`, `headline`, `image`. Headline should be concise because long titles may be truncated. Each author as a separate entry with only the name in `author.name`. Images in 16x9, 4x3 and 1x1, at least 50K pixels, crawlable. ISO 8601 dates with time zone. | https://developers.google.com/search/docs/appearance/structured-data/article | undated page, read 2026-11-28 | First party |
| 4.5 | Google determines dates from several signals, not one. Show a prominent visible date labeled "Published" or "Last updated"; use `datePublished` and `dateModified`; visible and structured dates must match; do not use future dates or dates of events described in the article; include time zone. | https://developers.google.com/search/docs/appearance/publication-dates | undated page, read 2026-11-28 | First party |
| 4.6 | Google's helpful-content questions include: "Are you changing the date of pages to make them seem fresh when the content has not substantially changed?" | https://developers.google.com/search/docs/fundamentals/creating-helpful-content | undated | First party |
| 4.7 | URLs: use readable words, separate with hyphens (not underscores), Google treats `/APPLE` and `/apple` as different URLs. No length guidance. Keywords in the URL path have little ranking effect. | https://developers.google.com/search/docs/crawling-indexing/url-structure ; https://developers.google.com/search/docs/fundamentals/seo-starter-guide | undated | First party |
| 4.8 | Image alt text: "the most important attribute" for image metadata; write informative, page-relevant text with keywords used naturally; avoid stuffing. Example progression: `puppy` is better than missing, `Dalmatian puppy playing fetch` is best. Use short descriptive file names. | https://developers.google.com/search/docs/appearance/google-images | undated page, read 2026-11-28 | First party |
| 4.9 | Google Discover: large images at least 1200 px wide, more than 300,000 pixels, 16:9; enable `max-image-preview:large`; specify the image in schema or `og:image`; avoid logos and text-heavy images. | https://developers.google.com/search/docs/appearance/google-discover | undated page, read 2026-11-28 | First party |
| 4.10 | Author markup: bylines that link to author background are part of Google's "who, how, why" questions. | https://developers.google.com/search/docs/fundamentals/creating-helpful-content | undated | First party |

### What this means for a generator

1. Emit `datePublished` once and never change it; set `dateModified` only on a substantive revision, and keep it equal to the visible "last updated" date. (4.4, 4.5, 4.6)
2. Use full ISO 8601 with a time zone offset. (4.4, 4.5)
3. Slug: lowercase, hyphen-separated, readable words that name the topic, no IDs or dates that will go stale, short. Do not rename a published slug without a redirect. (4.7)
4. `headline` in structured data should match the visible `<h1>`; keep it concise. (4.4, 1.2)
5. Provide `og:title`, `og:description`, `og:image` (with width, height and `og:image:alt`), `og:url`, `og:type` = article, plus `article:published_time`, `article:modified_time`, `article:section`, `article:tag`. (4.1)
6. Hero image: 16:9, at least 1200 px wide, about 1200x630 to satisfy social cards and Discover together; keep key content centered since platforms crop; avoid the logo and text-heavy images. (4.2, 4.3, 4.9)
7. Alt text: one plain descriptive sentence saying what the image shows and why it is in the article. No "image of", no keyword lists. (4.8)
8. One `author` entry per author, name only in `name`, plus a profile URL. (4.4)
9. Do not add `keywords` meta tag content for Google's sake. (3.1)

---

## 5. AI search and answer engines

### Findings

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 5.1 | For Google AI Overviews and AI Mode, the page must be indexed and eligible to show with a snippet. "There are no additional requirements to appear in AI Overviews or AI Mode, nor other special optimizations necessary." No special schema.org markup is needed; no new machine-readable or AI text files. Structured data should match visible text. | https://developers.google.com/search/docs/appearance/ai-features | undated page, read 2026-11-28 | First party |
| 5.2 | Google's guidance for AI experiences: unique valuable content, good page experience, crawlable pages, deliberate preview controls (`nosnippet`, `max-snippet`), multimedia support, structured data that matches visible content. | https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search | 2025-05-21 | First party |
| 5.3 | OpenAI documents three agents: OAI-SearchBot (surfaces sites in ChatGPT search; allow it in robots.txt to appear), GPTBot (training), ChatGPT-User (user-triggered fetches). The page says nothing about titles, descriptions or structured data. | https://developers.openai.com/api/docs/bots | undated page, read 2026-11-28 | First party |
| 5.4 | Microsoft Advertising's guidance on AI search: titles should summarize what the content delivers in natural language; H1 should match or reflect the title; descriptions should explain value or outcome without stuffing; keep title, H1 and description aligned; specific headings; JSON-LD schema; short self-contained answers, lists and tables are easier to lift; do not hide key answers in tabs or images. | https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers | 2025-10-08 | First party (vendor guidance, not documented ranking mechanics) |
| 5.5 | A Bing product manager reportedly said at a March 2025 conference that schema markup helps Microsoft's LLMs understand content. The report is relayed from a social post, with a thin confirmation. It does not cover Google, ChatGPT or Perplexity. | https://www.seroundtable.com/schema-llms-copilot-bing-microsoft-39093.html | 2025-03-20 | Secondhand |
| 5.6 | A KDD 2024 paper introduced a benchmark and tested content-rewriting strategies for visibility in generative engine answers; it reports visibility gains of "up to 40%" and that effectiveness varies by domain. The abstract names no specific tactic; the results are on a research benchmark and not on production engines. | https://arxiv.org/abs/2311.09735 | 2023-11-16, revised 2024-06-28 | Peer-reviewed (abstract only read) |
| 5.7 | Perplexity: no first-party documentation on source selection was found. Claims in the many third-party posts conflict (citations per answer range from about 5 to about 22). | search results only | n/a | Folklore until sourced |

### Evidence versus speculation

- Evidence (first party): Google says no special markup or AI-specific optimization is needed (5.1). Eligibility depends on being indexed and snippet-eligible. OpenAI's search crawler must be allowed (5.3).
- Evidence (first party, guidance): Microsoft recommends aligned title, H1 and description, and extractable short answers (5.4).
- Speculation: that any specific title pattern, description length, or schema type increases citation in Google's AI features, ChatGPT search, or Perplexity. No first-party or large-dataset evidence was found.

### What this means for a generator

1. Do not generate AI-specific metadata. The same title, description and Article markup serve classic search and AI features. (5.1)
2. Keep title, H1 and description aligned and descriptive. This matches both Google's title behavior and Microsoft's guidance. (1.2, 5.4)
3. Put a one or two sentence direct answer near the top of the article body and use descriptive H2s; the generator can propose that summary text as a by-product. (5.4)
4. Keep structured data identical in substance to visible text. (5.1, 5.2)
5. Do not block OAI-SearchBot or Google's crawlers in robots.txt if citation is wanted. (5.1, 5.3)

---

## 6. Headlines that read as AI-written or formulaic

### Findings

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 6.1 | No study or large dataset was found that measures reader trust or performance of specific formulaic patterns such as "The Ultimate Guide to", "X That Actually Works", colon-subtitle constructions, or "Here's why". | searches across the sources above | 2026-11-28 | Absence of evidence |
| 6.2 | In the experiment archive literature, the effect of headline features is small, drifts over time, and prior industry advice does not reliably predict direction. This is the closest evidence that formulaic tactics lose value. | 1.12, 1.13 | 2023, 2025 | Peer-reviewed |
| 6.3 | A 2025 survey study (624 students in one country) found clickbait headlines were rated misleading or manipulative regardless of whether a person or an AI wrote them; AI-written informative headlines were rated most trustworthy by over half. | https://mdpi.com/2078-2489/16/2/150 | 2025-02 | Peer-reviewed (single-country student sample, abstract level) |
| 6.4 | A PNAS Nexus study (n = 4,976, US and UK) found that labeling a headline as AI-generated lowered perceived accuracy and willingness to share, though by about a third of the effect of labeling it false. | https://academic.oup.com/pnasnexus/article/3/10/pgae403/7795946 | 2024-10 | Peer-reviewed (abstract level) |
| 6.5 | Google asks whether automated or AI content is disclosed and whether the main heading avoids exaggeration. | creating-helpful-content doc (1.6) | undated | First party |
| 6.6 | Machine detection of clickbait is unreliable: four classifiers agreed 47% of the time. | 1.14 | 2021 | Peer-reviewed |

### What this means for a generator

1. There is no evidence-backed ban list. A style rule against stock constructions is an editorial choice, not a research result; label it that way. (6.1)
2. The defensible rule is specificity: name the tool, the task, the version, the result. Generic superlatives and stock frames add no information, which is what the title and heading guidance penalizes. (1.3, 1.6, 1.16)
3. Avoid headline frames that withhold the answer or promise more than the article delivers. (1.7, 6.3)
4. Do not rely on a classifier to check "clickbait"; reviewers should read the headline against the article. (6.6)
5. A human first-person build log can state what was built and what happened in the title, which is the most specific form available. (1.16, 6.2)

---

## Folklore, unverified

Advice found repeatedly that could not be traced to a first-party statement or a dataset with method:

- Titles must be under 60 characters and descriptions under 155 or 160 characters as hard cut-offs. Google says truncation depends on device width and gives no fixed limit (1.1, 2.2). The 51 to 60 character observation (1.8) is a vendor sample.
- Numbers in titles raise CTR. Not traced to a dataset; the only related evidence is that a number in the title that is missing from the H1 gets dropped 25.8% of the time (1.9).
- "Power words", "ultimate", "complete", and brackets such as "[2026]" or "[Guide]" boost clicks. The one vendor sample found shows bracketed titles are rewritten more (1.9).
- Question titles lift CTR. The best-sampled vendor result found no meaningful difference (1.17); the lab study found no advantage (1.14).
- Google penalizes clickbait in rankings. Google's pages advise against it (1.6, 1.7) and Discover may filter it, but no documented ranking penalty was found.
- Four-to-five tags per post is ideal; more tags dilute. No evidence for any number.
- Schema markup increases citations in ChatGPT, Perplexity, or Google AI Overviews. Only a secondhand Microsoft-only statement exists (5.5); Google says it is not needed (5.1).
- A `llms.txt` file or other AI-specific files help. Google states no such files are needed (5.1); no evidence for other engines.
- Visitors scan only the first 11 characters of a headline. Reported secondhand as a Nielsen estimate; the original column was not found.
- A keyword in the URL path improves ranking. Google says the effect is small (4.7). A vendor post reports 45% higher CTR for URLs similar to the query, with no sample size for that comparison (1.17 source).
- Updating `dateModified` periodically keeps content fresh. Google's guidance says the opposite (4.6).

## Sources

First party and specifications
- Google, Title links: https://developers.google.com/search/docs/appearance/title-link
- Google, Snippets and meta descriptions: https://developers.google.com/search/docs/appearance/snippet
- Google, Publication dates: https://developers.google.com/search/docs/appearance/publication-dates
- Google, Article structured data: https://developers.google.com/search/docs/appearance/structured-data/article
- Google, SEO starter guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google, AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Google, Succeeding in AI search (2025-05-21): https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search
- Google, Title update (2021-08-24) and follow-up (2021-09-17): https://developers.google.com/search/blog/2021/08/update-to-generating-page-titles and https://developers.google.com/search/blog/2021/09/more-info-about-titles
- Google, Creating helpful content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google, Discover: https://developers.google.com/search/docs/appearance/google-discover
- Google, URL structure: https://developers.google.com/search/docs/crawling-indexing/url-structure
- Google, Image best practices: https://developers.google.com/search/docs/appearance/google-images
- Open Graph protocol: https://ogp.me/
- Facebook sharing for webmasters: https://developers.facebook.com/docs/sharing/webmasters
- X Cards markup: https://developer.x.com/cards/markup (not directly fetchable; limits taken from a search excerpt)
- OpenAI crawler documentation: https://developers.openai.com/api/docs/bots
- Microsoft Advertising, AI search content guidance (2025-10-08): https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers
- RSS 2.0 specification: https://www.rssboard.org/rss-specification
- Atom Syndication Format, RFC 4287: https://www.rfc-editor.org/rfc/rfc4287

Peer-reviewed and original research
- Upworthy Research Archive, Scientific Data (2021): https://pmc.ncbi.nlm.nih.gov/articles/PMC8329003
- Negativity drives online news consumption, Nature Human Behaviour (2023): https://pmc.ncbi.nlm.nih.gov/articles/PMC10202797/
- The Language That Drives Engagement, Marketing Science (2025): https://ideas.repec.org/a/inm/ormksc/v44y2025i3p566-592.html
- Clickbait lab and classifier study, CHI 2021 (release): https://www.psu.edu/news/research/story/clickbait-headlines-might-not-lure-readers-much-may-confuse-ai
- Null effects of clickbait headlines: https://pure.psu.edu/en/publications/the-null-effects-of-clickbait-headlines-on-polarization-trust-and/
- Human vs AI headlines survey, Information (2025): https://mdpi.com/2078-2489/16/2/150
- AI labels and headlines, PNAS Nexus (2024): https://academic.oup.com/pnasnexus/article/3/10/pgae403/7795946
- GEO: Generative Engine Optimization, KDD 2024: https://arxiv.org/abs/2311.09735
- Nielsen Norman Group, headings: https://www.nngroup.com/articles/headings-pickup-lines/

Vendor studies (sample sizes above)
- Title rewrite study: https://zyppy.com/seo/google-title-rewrites/
- CTR study: https://backlinko.com/google-ctr-stats
- Meta description rewrite study: https://ahrefs.com/blog/meta-description-study/
- Title change study 2025: https://searchengineland.com/google-changed-76-of-title-tags-in-q1-2025-heres-what-that-means-454847

Secondhand reports
- Mueller on tag pages: https://www.seroundtable.com/google-seo-delete-tag-or-category-pages-31518.html and https://www.searchenginejournal.com/google-john-mueller-tags-seo/396114/
- Bing schema statement: https://www.seroundtable.com/schema-llms-copilot-bing-microsoft-39093.html

## Remaining unknowns

- The full text of the Marketing Science headline paper was not read; which specific cues (numbers, questions, specificity, length) help or hurt in that dataset is unknown to this note.
- No evidence on tags per post, on tag archive indexation rules beyond secondhand statements, or on tag page performance for small blogs.
- The official X Cards page was unreachable; the 70 and 200 character limits and aspect-ratio guidance should be re-checked against the live docs.
- Facebook's 1200x630 recommendation is not confirmed in the fetched doc.
- No first-party statement on how Perplexity chooses sources, and none from OpenAI or Google on whether titles or descriptions affect citation.
- The Search Engine Land 2025 title-change study's sample size and method were not read.
- No evidence on formulaic headline patterns specific to technical blogs or on how developer audiences respond.
- All headline experiments found are from news and viral media in 2013 to 2015 or from general web results; none targets developer content.
- Google documentation pages carry no visible dates, so currency can only be stated as "read 2026-11-28".

