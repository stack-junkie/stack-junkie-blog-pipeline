# How titles and summaries are rendered and rewritten

Research date: 2026-11-28. Status: findings only. Extends the broader pass in `2026-11-28-article-metadata-best-practices.md` (Google title and snippet basics, Search Console leads) and does not repeat it.

## Question

How do search engines and link-preview surfaces actually select, rewrite, truncate and display a page title and summary, in enough numeric detail that a script can check a candidate title and summary? Scope: Google title links and site names, truncation widths, Google and Bing snippets, link previews on X, LinkedIn, Facebook, Slack, Discord, Bluesky, Mastodon, iMessage, WhatsApp, feed readers and Discover, structured data headline and description, and duplicate handling.

Site assumptions used for the checks:
- `<title>` is "<article title>" plus a 15 character suffix (a space, a pipe, a space, and a 12 character site name).
- The article title is also the H1, `og:title`, `twitter:title`, JSON-LD `headline` and RSS title.
- The summary is also the meta description, `og:description`, `twitter:description`, JSON-LD `description`, RSS description and the visible standfirst.
- Site cards clamp the summary to 3 lines.

## How to read this file

Each row gives claim, source, source date (or "read 2026-11-28" for undated pages), and a confidence label:
- **First party**: documentation or code of the system that owns the behavior.
- **Measured study**: published data with sample size and method, by a party that is not the system owner.
- **Vendor study**: an SEO vendor's own sample. One sample, not a rule.
- **Vendor claim**: a number stated by a vendor with no method shown.
- **Folklore**: repeated without a traceable source.

Fetched pages were read through a summarizing fetch tool, so exact wording of quoted phrases was not re-checked against the raw HTML. Where a page could not be fetched, the row says so.

---

## 1. Google title links

### 1.1 Sources and rewrite triggers

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 1.1 | Google generates the title link from: the `<title>` element, the main visual title on the page, heading elements such as `<h1>`, `og:title`, other large prominent text made distinct by styling, other on-page text, anchor text on the page, text of links pointing to the page, and `WebSite` structured data. | https://developers.google.com/search/docs/appearance/title-link | undated, read 2026-11-28 | First party |
| 1.2 | Documented rewrite triggers: half-empty title (for example separator with no page name), obsolete title (old year in the title while the visible heading shows a newer one), inaccurate title (does not match the page), micro-boilerplate (many pages share a title differing by a small detail), no clear main title (several equally prominent headings, first heading is used), language or script mismatch with the page, and duplicated site name (domain-level site name may be dropped from the title link when it repeats the site name already shown). | same | same | First party |
| 1.3 | The title doc gives no character or pixel limit: "truncated ... as needed, typically to fit the device width". | same | same | First party |
| 1.4 | Changes to a title element are picked up only after recrawl and reprocessing, "a few days to a few weeks". Google does not manually change title links for individual sites. | same | same | First party |
| 1.5 | The original announcement lists reasons for rewriting: tags that are very long, stuffed with keywords, missing, or generic ("Home", "Untitled", just the site name). For long titles the system may pick the most relevant part instead of cutting the end. Google may add site names "where that is seen as helpful". HTML title tags remain the most used source, "more than 80% of the time". | https://developers.google.com/search/blog/2021/08/update-to-generating-page-titles | 2021-08-24, updated 2021-09-17 | First party |
| 1.6 | Follow-up: title elements are used about 87% of the time (about 80% before). Four named cases: half-empty, obsolete, inaccurate, micro-boilerplate. Example titles in the post put the site name after the descriptive part ("Product Name | Site Name"). No explicit brand advice. | https://developers.google.com/search/blog/2021/09/more-info-about-titles | 2021-09-17 | First party |
| 1.7 | A Google Search team member said on a podcast on 2021-03-30 that Google does not measure titles by pixels and called the idea a joke; the same podcast said Google reads more of a title tag than the part shown in results. | https://seroundtable.com/google-title-tags-by-pixels-no-31165.html | 2021-03-30 | Secondhand report of first-party statement |

### 1.2 Brand suffix and the site name feature

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 1.8 | Brand placement guidance: the home page title may carry extra descriptive branding; other pages should carry only the site name, at the start or end, separated by a delimiter such as hyphen, colon or pipe. Repeating a long tagline on every page looks repetitive. | title-link doc above | read 2026-11-28 | First party |
| 1.9 | Site names are shown separately from the per-page title link. Google derives the site name from the home page: `WebSite` structured data (`name`, `url`, optional `alternateName`) carries the most weight, with `og:site_name`, the home page `<title>`, headings and other home page text also considered. Markup goes on the home page only. Domain and subdomain home pages are supported; subdirectory home pages are not. One site name per site. Available on mobile and desktop in all Search languages. | https://developers.google.com/search/docs/appearance/site-names | undated, read 2026-11-28 | First party |
| 1.10 | The site names doc says nothing about how a brand suffix in inner-page titles affects the site name. | same | same | First party (absence) |
| 1.11 | A brand suffix is therefore: allowed and recommended in position and delimiter terms (1.8); a possible target for removal when it duplicates the displayed site name (1.2); not listed as a rewrite trigger by itself. Google's titles are not documented to strip the suffix routinely. | 1.2, 1.8 | read 2026-11-28 | First party (inference from the docs, not a quote) |
| 1.12 | Vendor sample: 61.6% of 80,959 titles from 2,370 sites rewritten at least partly (data Q1 2022). Pipes removed or replaced 41.0% of the time, dashes 19.7%, brackets cause 77.6% rewrite. Titles over 70 characters rewritten 99.9%, 51 to 55 characters about 40% (lowest). Desktop shows at least about 30 characters (285 px) and observed some titles near 1000 px on some devices. Page updated 2026-07-01. | https://zyppy.com/seo/google-title-rewrites/ and https://zyppy.com/title-tag-tool/ | data Q1 2022, page updated 2026-07-01 | Vendor study (n = 80,959 titles) |
| 1.13 | Measured study: 1,469,373 URLs from over 32,000 non-brand keywords (STAT data, first 100 organic results per keyword). Rewrite counted when the snippet title differed from the page's title tag. Rewrite rate 63% all devices, 67% desktop, 59% mobile. Truncation rate 9% (12% desktop, 6% mobile). Titles of 40 to 65 characters most likely shown as written. Desktop rewrites begin after about 60 characters, mobile after about 70. The author notes Google often removes brand names and may re-add them after truncating; this was not measured and truncate-then-re-add cases were not detected. | https://portent.com/blog/seo/how-often-google-rewrites-our-title-tags.htm | 2022-02-28 | Measured study (n = 1,469,373 URLs, no JavaScript rendering) |

Reading of 1.12 and 1.13 together: a rewrite is more likely beyond 60 characters on desktop and 70 on mobile, and the two datasets agree on the 40 to 65 character band. Neither measures a "| Brand" suffix as its own variable.

---

## 2. Truncation in practice

### 2.1 Title and snippet widths

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 2.1 | Google publishes no pixel or character limit for titles (see 1.3) or snippets (see 3.1). | Google docs above | read 2026-11-28 | First party |
| 2.2 | Desktop title limit about 580 px; mobile title limit about 920 px. Desktop titles in Arial, mobile in Roboto. Method not stated, no sample size. Published 2024-01-11, modified 2025-07-07. | https://www.sistrix.com/?p=151231 | 2025-07-07 | Vendor claim |
| 2.3 | Desktop title budget about 600 px (checker targets 580 to 600), with a separate mention of 650 px; the author's own numbers are not consistent. | https://zyppy.com/title-tag-tool/ | page updated 2026-07-01 | Vendor claim (inconsistent) |
| 2.4 | Historical measurement: desktop title 482 px, desktop description 928 px, mobile title 550 px, mobile description 757 px; a later note said Google then used 18px Arial for titles (previously 16px). Only a search excerpt was read because the page returned HTTP 403. | https://www.screamingfrog.co.uk/an-update-on-pixel-width-in-google-serp-snippets | 2014 era, not current | Measured study (method not read) |
| 2.5 | Title checkers commonly budget about 580 to 600 px desktop; one tool budgets about 480 to 520 px mobile. Descriptions are commonly cited at about 960 px desktop and 680 px mobile. These numbers conflict with 2.2 and 2.4 and no primary test was found. | search results (several tool and blog pages) | n/a | Folklore until tied to a dated test |
| 2.6 | Measured study of description cutoffs (about 30,000 keywords, STAT desktop and mobile, snippets scraped and compared with the page's first meta description; published 2020-09-10): desktop without date, displays peak at 156 characters and drop after 165; desktop with a date shown, peak 142, safe target 138 to 148; mobile without date, peak 118 and drop after 121; mobile with date, 95 to 105 most common. Rewritten snippets: desktop peak 160, drop after 167; with date peak 147; mobile peak 118; with date about 100. Rewritten snippets also reach 150, 175, 200, 250 and 320 characters occasionally. | https://portent.com/blog/seo/how-often-google-ignores-our-meta-descriptions.htm | 2020-09-10 | Measured study (about 30,000 keywords, first-page, no JavaScript rendering) |
| 2.7 | Google confirmed in 2018 that it had shortened snippets after expanding them the previous December. The page could not be fetched (HTTP 403); only the search excerpt was seen. | https://searchengineland.com/google-confirms-it-shortened-search-results-snippets-after-expanding-them-last-december-298196 | 2018 | Secondhand (excerpt only) |

### 2.2 Estimating pixel width in a script

Glyph advance widths for Arial, measured on 2026-11-28 from the Arial regular font file on a Windows 11 machine, in units per 1000 em. Pixel width of a string = sum of advances x font size in px / 1000. Characters not in the table: use 556.

| Group | Advances (per 1000 em) |
|-------|------------------------|
| Lowercase | a 556, b 556, c 500, d 556, e 556, f 278, g 556, h 556, i 222, j 222, k 500, l 222, m 833, n 556, o 556, p 556, q 556, r 333, s 500, t 278, u 556, v 500, w 722, x 500, y 500, z 500 |
| Uppercase | A 667, B 667, C 722, D 722, E 667, F 611, G 778, H 722, I 278, J 500, K 667, L 556, M 833, N 722, O 778, P 667, Q 778, R 722, S 667, T 611, U 722, V 667, W 944, X 667, Y 667, Z 611 |
| Digits | 0 to 9: 556 each |
| Punctuation | space 278, period 278, comma 278, colon 278, semicolon 278, hyphen 333, pipe 260, parentheses 333 each, apostrophe 191, straight double quote 355, question mark 556, exclamation 278, slash 278, ampersand 667, percent 889, plus 584, hash 556, at sign 1015, underscore 556, equals 584, right single quotation mark 222 |

Reference values computed with that table (no kerning):
- The 15 character suffix " | Stack Junkie" is about 130 px at 20 px, 117 px at 18 px, 91 px at 14 px.
- A prose title averages about 0.455 em per character, so about 9.1 px per character at 20 px. A 66 character prose title is about 600 px at 20 px.
- Extremes: ten "M" is 167 px at 20 px; ten "i" is 44 px at 20 px. Character count alone can be off by a factor of three on adversarial strings.

Reliability, stated plainly:
- The table is exact for Arial advances. What is not known is which font and size Google uses on its current results page. One vendor says desktop Arial and mobile Roboto (2.2); a 2014 measurement says 18 px Arial for titles at that time (2.4); the common 20 px figure was not traced to a source in this pass.
- No first-party pixel budget exists, and the 2021 Google statement (1.7) says titles are not measured by pixels. The vendor budgets (580 to 600 px desktop) and the measured character bands (60 characters desktop, 70 mobile in 1.13) are consistent with each other at about 9 px per character, which is the only reason to use them.
- Kerning, ligatures and non-Latin scripts were not measured. Expect error in the low single digits of percent for plain Latin text and larger for text with many capitals or digits.
- Use pixel width as a warning signal for risk of truncation, never as a pass or fail gate.

---

## 3. Snippets

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 3.1 | Snippets are created mainly from page content and are query dependent: "different searches" can produce different snippets for one page. Google "sometimes" uses the meta description when it describes the page more accurately than the page content. Google cannot manually change snippets for a site. No length limit; truncated to fit the device width. | https://developers.google.com/search/docs/appearance/snippet | undated, read 2026-11-28 | First party |
| 3.2 | Description advice: unique per page; short, relevant summary of the whole page, not a passing anecdote; keyword lists are "less likely to be shown as a snippet"; may include author, date or key facts in clearly separated fields; programmatic generation is acceptable if human-readable and page-specific; very short descriptions ("Mechanical pencil") are called bad. Identical descriptions across articles are the documented bad example. | same | same | First party |
| 3.3 | `nosnippet`: no text snippet or video preview; applies to web search, Images, Discover, AI Overviews and AI Mode. `max-snippet:[n]`: maximum characters for the text snippet; 0 equals nosnippet; -1 lets Google choose; ignored if no parseable number; also limits what AI Overviews and AI Mode may use. | https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag | undated, read 2026-11-28 | First party |
| 3.4 | `data-nosnippet`: allowed on `span`, `div`, `section` only; boolean attribute (any value ignored); HTML must be valid with tags closed, since an unclosed `div` can swallow later content; do not add or remove it with JavaScript on existing nodes. Whether it affects AI features is not stated. | same | same | First party |
| 3.5 | "Read more" deep links to a page section appear only if the content is visible (not hidden in expandable sections or tabs), the page does not force scroll position on load, and any hash in the URL is kept. | snippet doc above | same | First party |
| 3.6 | Meta description replacement: in a 20,000 keyword sample Google replaced the hardcoded description 62.78% of the time; length made little difference (61.46% when too long, 63.69% otherwise). Last updated October 2020. | https://ahrefs.com/blog/meta-description-study/ | 2020-10 | Vendor study (n = 20,000 keywords) |
| 3.7 | First-page replacement: 71% mobile, 68% desktop (about 30,000 keywords). Replacement rose for lower-volume and longer queries. | https://portent.com/blog/seo/how-often-google-ignores-our-meta-descriptions.htm | 2020-09-10 | Measured study |
| 3.8 | Google states nothing about whether the visible first paragraph or standfirst matching the meta description affects selection. The only first-party connection is that snippets are drawn from page content and the description is used only when it is the more accurate summary (3.1). No test of a matching standfirst was found. | searches 2026-11-28 | n/a | Absence of evidence |
| 3.9 | Bing captions can come from the meta description, a directory description, or text generated from the page; Bing recommends a meta description on every page but "can't guarantee" it will be picked, and advises page-specific descriptions. | https://blogs.bing.com/webmaster/2010/10/25/anatomy-of-a-bing-caption | 2010-10-25 | First party (old) |
| 3.10 | Bing introduced `max-snippet`, `max-image-preview` and `max-video-preview` in April 2020 alongside `nosnippet`; `max-snippet:0` shows no text snippet. | https://blogs.bing.com/webmaster/april-2020/Announcing-new-options-for-webmasters-to-control-their-snippets-at-Bing | 2020-04 | First party (read via search excerpt) |
| 3.11 | Bing announced generative AI captions in November 2023: captions can be tailored per query and may not mirror the page's wording; Bing respects `max-snippet` and `nosnippet`; `nocache` or `noarchive` can block generative captions. | https://blogs.bing.com/webmaster/november-2023/Announcing-Generative-AI-Captions | 2023-11 | First party (read via search excerpt) |
| 3.12 | Bing title selection: a rule set combining many signals; besides the HTML title Bing may use Open Graph data, prominent text and anchor text; long titles can be truncated, so elements may be reordered; Bing may show a shorter title on mobile; no character limit given; the brand was moved to the front in the post's example to protect it from truncation. Avoid vague labels. | https://blogs.bing.com/webmaster/June-2014/How-Does-Bing-Choose-The-Title-For-My-Web-Page/ | 2014-06-24 | First party (old) |
| 3.13 | A checker vendor states Bing documents no maximum title length (as of March 2023) and that an older Bing recommendation was under 65 characters for titles and under 160 for descriptions. Not traced to a current Bing page; the Bing Webmaster Guidelines page could not be read (returned only its heading). | https://www.powermapper.com/products/sortsite/rules/seobingtitlelength (search excerpt) | 2023-03 | Vendor claim |

What makes a description more likely to be shown, from the evidence: the documented cues are accuracy against the page and the query (3.1), summarizing the whole page and being specific (3.2), and avoiding keyword lists (3.2). Measured replacement rates show most descriptions are replaced regardless of length (3.6, 3.7). No source shows a way to force use.

---

## 4. Link previews and feeds

| Surface | Fields read | Title limit | Description limit | Image notes | Source | Confidence |
|---------|-------------|-------------|-------------------|-------------|--------|-----------|
| X cards | `twitter:*`, falls back to `og:*` | 70 characters | 200 characters | under 5 MB; aspect ratio guidance not confirmed | https://developer.x.com/cards/markup | Search excerpt only; page returned HTTP 402 and docs.x.com paths returned 404. Unverified against the live page. |
| LinkedIn | `og:title`, `og:image`, `og:description`, `og:url` required | not documented | not documented | minimum 1200 x 627, ratio 1.91:1, max 5 MB; under 401 px wide shows a thumbnail | https://www.linkedin.com/help/linkedin/answer/46687 | First party (image); title and description limits unverifiable. Third-party claims of 150 characters or about 70 visible conflict and were not traced. |
| Facebook | `og:title`, `og:description`, `og:image` | none stated; `og:title` should be the article title without site branding | "usually 2 to 4 sentences"; no limit | width and height tags advised; images cached by URL; scraped content refreshes about every 24 hours, Sharing Debugger refreshes sooner; image link ads minimum 600 px wide, 1080 px wide advised | https://developers.facebook.com/docs/sharing/webmasters and https://developers.facebook.com/docs/sharing/best-practices/ | First party. Display truncation: no statement found. 1200 x 630 not confirmed. |
| Slack | classic unfurl reads "common OpenGraph and X Card metadata" | not documented | not documented | not documented | https://docs.slack.dev/messaging/unfurling-links-in-messages/ | First party for the tag families only. Limits: unverifiable. Anecdote: Slack shows titles in full, Discord cuts them (support thread, not documentation). |
| Discord | title: `og:title`, `twitter:title` (first non-empty), fallback `<title>` plus meta description as a pair only when no OG or Twitter title or description exists; description: `og:description`, `twitter:description` | 70 bytes or 3 lines, then trimmed | 350 bytes or 20 lines, then trimmed; plain text, HTML tags appear literally | width and height tags advised; cache about 30 minutes; one GET, 5 redirects, 50 MB, 10 seconds; `og:site_name` over 256 characters or a URL over 2,048 characters gives no preview | https://docs.discord.com/developers/link-previews/overview | First party (read 2026-11-28) |
| Bluesky | client builds `app.bsky.embed.external` with required `uri`, `title`, `description` and optional `thumb` blob up to about 1,000,000 bytes | no `maxLength` found | no `maxLength` found | thumb size from a community mirror of the lexicon | https://docs.rs/crate/bisky/0.2.2/source/src/lexicon/app/bsky/embed.rs and search results for the lexicon | Folklore until checked against the official lexicon file (raw and API fetches returned 404). The card text is built by whichever client posts, so page tags are read by that client, not by Bluesky itself. |
| Mastodon | title: JSON-LD `headline`, then `og:title`, then `<title>`; description: JSON-LD `description`, then `og:description`, then meta description; Twitter tags are not used | no truncation or validation in the extractor or model code | none in code | image file size limit 8 MB in the model; HTML over 1 MB reported to fail | https://raw.githubusercontent.com/mastodon/mastodon/main/app/lib/link_details_extractor.rb , `.../app/models/preview_card.rb` , https://github.com/mastodon/mastodon/issues/14983 | First party source code (main branch read 2026-11-28 through a summarizing tool). Client display truncation: unverifiable. API docs also list no limit: https://docs.joinmastodon.org/entities/PreviewCard/ |
| iMessage | Messages reads `og:title`, `og:url`, `og:site_name`, `og:image` per a developer forum report; the current Apple note TN3156 could not be read (only its title came back) | not documented; forum reports say Messages strips site names | description reportedly not shown | archived note TN2444 (2017) advised short distinguishing titles with no branding in `og:title`, main resource capped at 1 MB, sub-resources 10 MB total (read through search excerpt) | https://developer.apple.com/library/archive/technotes/tn2444/_index.html and https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages | Partly first party (2017 note via excerpt); current behavior unverifiable here |
| WhatsApp | `og:title`, `og:description`, `og:url`, `og:image` must be in `<head>`, non-empty, within the first 300 KB of HTML | title shown bold on at most 2 lines; `og:title` should carry no branding | shown on 1 to 2 lines; "80 characters will suffice" | `og:image` absolute URL, under 600 KB, width 300 px or more, aspect ratio 4:1 or less; crawler user agent `WhatsApp/2.x.x.x` | https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/ | First party (read 2026-11-28). Character truncation: not stated. |
| Feedly | RSS or Atom `summary` and `content`; when there is no content, Feedly copies the summary into the content field | not documented | not documented; preview summary chosen by priority: search context, highlights, AI Feeds, keyword alerts, AI summary, default summary | not documented | https://docs.feedly.com/article/345-why-do-i-see-a-different-summary-in-the-preview-and-in-the-article-itself and https://docs.feedly.com/article/572-what-is-the-difference-between-the-article-content-and-article-summary-fields | First party; length: unverifiable |
| NetNewsWire, Inoreader | not found | not found | not found | not found | search 2026-11-28 | Unverifiable. A 2004 post and a changelog excerpt suggest NetNewsWire's fallback behavior changed over time; not usable. |
| Google Discover | uses titles, snippets and images; the doc does not say whether `og:title` or `<title>` is used | not documented | not documented | large image 1200 px wide or more, over 300,000 pixels, 16:9, `max-image-preview:large`; `og:image` or schema image; avoid logos and text-heavy images; avoid clickbait, misleading or exaggerated details, and withholding information needed to understand the content | https://developers.google.com/search/docs/appearance/google-discover | First party; title display limits unverifiable |

Open Graph and Twitter conventions that matter for this site: because the same string is used for `og:title` and `twitter:title` and carries no site name, the Facebook, WhatsApp and Apple guidance to leave branding out of `og:title` is already met.

---

## 5. Structured data

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 5.1 | Article, NewsArticle and BlogPosting share one Google doc. `headline` is defined as "The title of the article. Consider using a concise title, as long titles may be truncated on some devices." The doc has no required properties and no character limit. | https://developers.google.com/search/docs/appearance/structured-data/article | read 2026-11-28 | First party |
| 5.2 | The 110 character limit for `headline` was removed from the Article documentation in January 2023 (reported 2023-01-04). Replacement text is the "concise title" sentence in 5.1. Errors for long headlines no longer apply. | https://www.seroundtable.com/google-limit-article-headline-structured-data-34681.html and https://searchengineland.com/google-drops-the-character-limit-for-headlines-in-article-structured-data-390937 | 2023-01 | Secondhand report of first-party change |
| 5.3 | A Google News publisher help page was still reported to say headlines should not exceed 110 characters. Not verified against the live page; treat as a stale or separate guideline. | https://support.google.com/news/publisher-center/answer/9607104 (search excerpt) | not verified | Unverified |
| 5.4 | The Article doc defines no `description` property for Google rich results. `description` is a valid schema.org property but Google gives no use or limit for it in Article. | doc in 5.1 | read 2026-11-28 | First party (absence) |
| 5.5 | Google lists `WebSite` structured data among title-link sources (1.1) and as the strongest site name signal (1.9). | docs above | read 2026-11-28 | First party |
| 5.6 | Mastodon prefers JSON-LD `headline` and `description` over Open Graph (Section 4). | Mastodon source | read 2026-11-28 | First party (code) |

---

## 6. Duplicate and near-duplicate titles and descriptions

| # | Claim | Source | Date | Confidence |
|---|-------|--------|------|-----------|
| 6.1 | Titles shared across many pages that differ only by a small detail are "micro-boilerplate"; Google may replace the title using prominent page text. Generic titles ("Home", "Untitled", site name only) are named as rewrite causes. | 1.2, 1.5 | 2021, read 2026-11-28 | First party |
| 6.2 | The snippet doc says to avoid identical or similar descriptions across pages; the news example reusing one description on every article is labeled bad. It gives no penalty. | 3.2 | read 2026-11-28 | First party |
| 6.3 | A Google search liaison said on 2018-04-26 that the Search Console duplicate meta description reports were "just for your information, they're not a sign that anything is broken." A 2013 statement that no description is better than duplicates is also reported. The reports themselves are reported to have been removed from Search Console; not verified. | https://www.seroundtable.com/google-duplicate-meta-descriptions-25635.html | 2018-04-26 | Secondhand report of first-party statement |
| 6.4 | Bing: use unique descriptions (3.9). | Bing 2010 post | 2010-10-25 | First party (old) |
| 6.5 | No first-party document gives a similarity threshold or a count of duplicate titles at which handling changes. Any numeric near-duplicate threshold is a project choice. | searches 2026-11-28 | n/a | Absence of evidence |

---

## Checks a script can run

Thresholds marked "project choice" have no source. Every `warn` check should print the computed value so a human can overrule it.

Definitions: `T` = article title (the H1 string); `TAG` = `<title>` content (T plus the 15 character suffix); `D` = summary string; `px(s, size)` = Arial pixel width per Section 2.2; chars counted as Unicode code points; bytes counted as UTF-8.

| # | Check | Threshold and action | Rests on |
|---|-------|---------------------|----------|
| C1 | Title tag character count | `len(TAG)` over 60: report. Over 70: warn. | 1.12 (over 70 rewritten 99.9%), 1.13 (desktop rewrites begin after 60, mobile after 70). Vendor and measured studies, not Google limits. |
| C2 | Title pixel width, desktop | `px(T, 20)` over 600: warn. `px(TAG, 20)` over 600: report only (the suffix is the part that gets cut). Also report `px(T, 18)` for the lower estimate. | 2.2, 2.3, 2.4. No first-party budget; label the output "estimate". |
| C3 | Front-loading | Report the position of the first word of the primary subject (tool, error code or product name from the article's tags or a provided key term) in `T`. Warn if it is not within the first 45 characters or the first 400 px. | 1.13 (Sections 2.2 truncation lands at the end); the 45 character figure is a project choice derived from the 600 px budget minus the 130 px suffix. |
| C4 | Title and H1 agree | `T` must equal `TAG` with the suffix removed, and equal `og:title`, `twitter:title`, JSON-LD `headline` and the feed title. Fail on mismatch. | 1.1, 1.2 (inaccurate title; `<h1>` and `og:title` are sources) |
| C5 | Obsolete or mismatched dates and numbers | Every 4 digit year in `T` from 2000 to 2100 must be at least the current year minus 1 unless the article is marked historical; warn otherwise. Report every number in `T` that does not appear in the article body. | 1.2 (obsolete title), 1.12 (number dropped when missing from the H1) |
| C6 | Brackets | `[` or `]` in `T`: warn. | 1.12 (brackets 77.6% rewritten). Vendor study. |
| C7 | Separators inside the title | Count of ` | `, ` - `, ` : ` style separators in `T`: report if 1, warn if 2 or more or if `T` contains a pipe. | 1.8 (delimiter between title and site name), 1.12 (pipes removed 41.0%, dashes 19.7%). The suffix already uses one pipe. |
| C8 | Site name inside the title | `T` must not contain the site name (case-insensitive): warn. | 1.2 (duplicated site name), 1.8 |
| C9 | Suffix well formed | `TAG` must end with the exact suffix string and the suffix must appear once. Fail otherwise. | 1.8 |
| C10 | Title uniqueness across the site | Normalize `T` (lowercase, strip punctuation). Exact duplicate: fail. Near duplicate: Jaccard similarity of word sets at 0.8 or more, or equal after removing digits and version tokens: warn. | 1.2, 6.1 (micro-boilerplate). The 0.8 threshold is a project choice. |
| C11 | Description uniqueness | Exact duplicate of another article's `D`: fail. Jaccard of word sets at 0.8 or more: warn. | 3.2, 6.2. Threshold is a project choice. |
| C12 | Description length, characters | `len(D)`: under 70 warn (project choice, avoids the "too short" example in 3.2); 70 to 120 pass; over 120 report (mobile drop-off after 121); over 160 warn (desktop display peaks at 156 and drops after 165). | 2.6 (measured, 2020), 3.2 |
| C13 | Description pixel width | `px(D, 14)` against a desktop budget of about 920 px for 1 line; report the estimated line count at 920 px and at 680 px. Informational. | 2.4, 2.5. Folklore-grade budgets; no first-party number. Do not warn. |
| C14 | Key information early | Report the first 120 characters of `D`; warn if `D` begins with the title text or contains `T` verbatim, or if the first 8 words repeat the first 8 words of `T`. | 3.2, 3.9, Atom guidance in the earlier file (summary should not duplicate title) |
| C15 | Keyword list | Warn if `D` has more than 3 comma separated fragments of 3 words or fewer each, or no verb. | 3.2 (keyword lists less likely to be shown). Heuristic, project choice. |
| C16 | Plain text only | `D` and `T` contain no `<`, `>`, backtick, `**`, markdown link syntax, or double-escaped entities such as `&amp;amp;`, and no newline. Fail. | 4 (Discord shows HTML tags literally; descriptions are plain text everywhere else) |
| C17 | Discord limits | `bytes(T)` over 70: warn. `bytes(D)` over 350: warn. | 4 (Discord first-party limits) |
| C18 | X limits | `len(T)` over 70 or `len(D)` over 200: warn, labeled "unverified against live X docs". | 4 (X row; excerpt only) |
| C19 | WhatsApp and Messages | Report whether the first 80 characters of `D` read as a complete thought. Informational. | 4 (WhatsApp "80 characters will suffice"; no truncation rule stated) |
| C20 | JSON-LD headline | `headline` equals `T`; do not enforce a length. Report if `len(headline)` over 110 for the Google News guideline. | 5.1, 5.2, 5.3 |
| C21 | Standfirst equals description | Visible standfirst must equal `D` exactly; fail if different. No claim is made that a match helps Google. | Site design; 3.8 (no evidence either way) |
| C22 | Card clamp | Estimate lines for `D` in the card width and font in use: needs the card's pixel width and font, which were not supplied. Report `ceil(px(D, size) / width)`; warn above 3. | Site fact (3-line clamp); width and size must be added to the script config |
| C23 | Year or date in summary | Report if `D` contains a date or relative date; Google may show a date and shorten the snippet. | 2.6 (a shown date lowers displayed characters by about 10 on desktop) |

Notes on severity: fail is for structural mismatches the site controls completely (C4, C9, C16, C21 and exact duplicates). Everything derived from vendor or measured studies warns or reports, because the sources describe observed rewrite rates in a sample and not rules.

---

## Folklore, unverified

- "Titles must be under 60 characters and descriptions under 160 as hard limits." Google says width-based, no fixed limit (1.3, 3.1). Measured bands exist (1.13, 2.6) but are rates, not cutoffs.
- "Mobile titles can be 920 px." One vendor figure with no method (2.2).
- "Google sets titles at 20px Arial." Not traced to a first-party or dated measurement in this pass.
- "A matching H1 or visible first paragraph makes Google use the meta description." No source (3.8).
- "Google always strips the brand suffix." Google lists a duplicated site name as a rewrite case (1.2) and displays site names separately (1.9), but nothing documents routine stripping.
- LinkedIn "150 characters" or "about 70 visible" for `og:title`. Conflicting third-party claims, no first-party source.
- Slack and Discord relative truncation anecdotes. Discord is documented (Section 4); Slack is not.

## Sources

First party and specifications
- Google, title links: https://developers.google.com/search/docs/appearance/title-link
- Google, site names: https://developers.google.com/search/docs/appearance/site-names
- Google, snippets: https://developers.google.com/search/docs/appearance/snippet
- Google, robots meta tag and data-nosnippet: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
- Google, Article structured data: https://developers.google.com/search/docs/appearance/structured-data/article
- Google, Discover: https://developers.google.com/search/docs/appearance/google-discover
- Google, title update posts: https://developers.google.com/search/blog/2021/08/update-to-generating-page-titles and https://developers.google.com/search/blog/2021/09/more-info-about-titles
- Bing, caption anatomy (2010): https://blogs.bing.com/webmaster/2010/10/25/anatomy-of-a-bing-caption
- Bing, title selection (2014): https://blogs.bing.com/webmaster/June-2014/How-Does-Bing-Choose-The-Title-For-My-Web-Page/
- Bing, snippet controls (2020): https://blogs.bing.com/webmaster/april-2020/Announcing-new-options-for-webmasters-to-control-their-snippets-at-Bing
- Bing, generative captions (2023): https://blogs.bing.com/webmaster/november-2023/Announcing-Generative-AI-Captions
- Discord link previews: https://docs.discord.com/developers/link-previews/overview
- WhatsApp link previews: https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/
- Facebook sharing: https://developers.facebook.com/docs/sharing/webmasters and https://developers.facebook.com/docs/sharing/best-practices/
- LinkedIn sharing: https://www.linkedin.com/help/linkedin/answer/46687
- Slack unfurling: https://docs.slack.dev/messaging/unfurling-links-in-messages/
- Mastodon source and API: https://github.com/mastodon/mastodon (app/lib/link_details_extractor.rb, app/models/preview_card.rb, app/services/fetch_link_card_service.rb) and https://docs.joinmastodon.org/entities/PreviewCard/
- Feedly help: https://docs.feedly.com/article/345-why-do-i-see-a-different-summary-in-the-preview-and-in-the-article-itself
- Apple, Messages previews: https://developer.apple.com/library/archive/technotes/tn2444/_index.html and https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages

Measured and vendor studies
- Title rewrite measured study (n = 1,469,373 URLs, 2022-02-28): https://portent.com/blog/seo/how-often-google-rewrites-our-title-tags.htm
- Description rewrite and cutoff measured study (about 30,000 keywords, 2020-09-10): https://portent.com/blog/seo/how-often-google-ignores-our-meta-descriptions.htm
- Title rewrite vendor study (n = 80,959, Q1 2022 data): https://zyppy.com/seo/google-title-rewrites/ and https://zyppy.com/title-tag-tool/
- Description replacement vendor study (n = 20,000 keywords, 2020-10): https://ahrefs.com/blog/meta-description-study/
- Pixel claims: https://www.sistrix.com/?p=151231 (vendor claim), https://www.screamingfrog.co.uk/an-update-on-pixel-width-in-google-serp-snippets (2014 era, excerpt only)

Secondhand reports
- Pixel statement: https://seroundtable.com/google-title-tags-by-pixels-no-31165.html
- Headline limit removal: https://www.seroundtable.com/google-limit-article-headline-structured-data-34681.html and https://searchengineland.com/google-drops-the-character-limit-for-headlines-in-article-structured-data-390937
- Duplicate descriptions: https://www.seroundtable.com/google-duplicate-meta-descriptions-25635.html
- Snippet shortening 2018: https://searchengineland.com/google-confirms-it-shortened-search-results-snippets-after-expanding-them-last-december-298196
- X cards markup (excerpt only): https://developer.x.com/cards/markup

## Remaining unknowns

- The live X Cards documentation: the 70 and 200 character limits, summary versus summary_large_image cropping and image ratio, rest on a search excerpt.
- Current Google SERP font and size on desktop and mobile, and whether a measured 2025 or 2026 pixel budget exists. None was found; Screaming Frog's current tables were not readable (HTTP 403).
- Whether a "| Brand" suffix is removed or reduced when Google already shows the site name. The docs list duplicate site names as a rewrite case but give no rate.
- Any test showing that a visible standfirst or first paragraph matching the meta description changes Google's snippet choice.
- Current Bing title and description limits and the live Bing Webmaster Guidelines text.
- Title and description truncation on LinkedIn, Facebook, Slack, iMessage, Bluesky clients, Mastodon clients, Feedly, NetNewsWire, Inoreader and Discover feed cards.
- The official Bluesky lexicon for `app.bsky.embed.external` (any `maxLength` or `maxGraphemes` on title and description).
- Apple's current TN3156 text (only its title was returned).
- The 2018 Search Engine Land snippet-shortening article, the 2014 Screaming Frog tables and the Search Console duplicate report status were seen only in excerpts or secondhand.
- Kerning error of the Arial table against rendered widths in a real browser was not measured.
- Mastodon source was read through a summarizing tool on the main branch on 2026-11-28; the version running on any given instance may differ.
