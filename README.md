# nafiulazim.com

Personal site and passion project: weekly dashboards on global development data.


## ⚠️ DATA ACCURACY: THE MOST IMPORTANT RULE (read before building anything)
Credible, correct numbers matter more than design, speed or anything else. A dashboard with one wrong number is worse than no dashboard. If in doubt, leave it out.
1. SOURCE: only credible public sources (original UN/World Bank/OECD/IMF/national statistics reports and datasets, peer institutions, established news outlets). Every number must be confirmed in the ORIGINAL report/dataset, or by at least two independent reputable sources that agree exactly. Leave out anything that can't be confirmed or where sources disagree.
2. CROSS-CHECK BEFORE BUILDING: write a validation log (number, unit, period, scope, source URLs, exact quote/table where found). Then do a second, separate pass: re-open each source and re-check every value, unit (million vs billion, % vs percentage points), year/period, geography and definition (e.g. "provided and mobilised" vs "provided"; "people in need" vs "people targeted").
3. CONSISTENCY CHECKS (all must pass): parts add up to totals; shares match their numerators and denominators (recompute every %); no two numbers on the page contradict each other; the same figure is written identically everywhere (headline, takeaways, charts, tooltips, preview image, brief, data files, homepage card, LinkedIn post); derived numbers show their formula in the tooltip; rounding never changes meaning, and rounded values say "about".
4. AUTOMATED CHECK: run `python3 tools/check_numbers.py <issue-slug>` after building. It must report 0 problems (every number in the headline, takeaways, social tags, homepage card/tile and data.csv must appear in a data-tip with a data-src). Fix and rerun until clean.
5. REPORT: in the PR, include the validation log, the consistency checks you did (with the sums/percentages recomputed), the checker output, and the numbers you left out and why.


## Audience angle (required for every dashboard and LinkedIn post)
Nafiul's LinkedIn network is mostly UNFPA, public health, SRHR, gender and M&E (monitoring & evaluation) professionals. Posts on topics far from their work get little reach.
- For EVERY topic, choose the angle most relevant to health, gender, SRHR, population data and M&E professionals, as long as credible, validated data supports it (e.g. climate disasters → who is affected, including women, girls and health impacts; climate finance → whether money reaches people and services). Never force an angle the data can't support, and never add unvalidated claims to make it fit.
- Make that angle visible in the headline, takeaways and at least one chart where the data allows.
- Aim for about 2 of every 3 dashboards to be squarely in these areas (health, gender/GBV, SRHR, population, HIV, maternal and child health, humanitarian health, data/M&E); the rest can be broader topics with a people/health bridge.
- LinkedIn question: write it for this audience, ideally about measurement, indicators, data quality or what practitioners see in the field (e.g. "Which indicator would you track to know adaptation money reached communities?").

## Structure
```
index.html                                  homepage (nafiulazim.com)
CNAME                                       custom domain, do not delete
assets/site.css                             shared design
assets/site.js                              shared animations + reviews (settings at the top)
devdataweekly/issues/YYYY-MM-DD-topic/      one folder per weekly dashboard
```

## Adding a new dashboard
1. Add the folder `devdataweekly/issues/2026-11-04-climate-finance/index.html`
2. In `index.html`, copy one `<a class="panel card">` block to the top of the Dashboards list and update it
3. Commit. The site updates in about 1 minute.

## Reviews (approve before they appear)
Reviews go to a Google Form. You tick "Approved" in the Google Sheet, and only approved rows show on the site.
Settings live at the top of `assets/site.js` (`REVIEWS_CONFIG`).

## Data rules (for every dashboard)
- Only publish numbers that can be validated from a credible primary source (OECD, UN agencies, World Bank, IMF, CPI, national statistics or central banks, or the report itself).
- Each number must be confirmed by opening the primary source, or by at least two independent reputable reports of it that agree. If sources disagree or the figure can't be validated, leave it out.
- Use the newest edition of a dataset; don't publish outdated figures when a newer edition exists.
- Don't publish derived numbers (own arithmetic) unless clearly labelled as such.
- If not enough validated numbers are available, make a smaller dashboard and say so in the PR, rather than filling gaps.

## Issue design log (each new issue must differ from the last two)
| Issue | Accent | Chart types | Layout |
|---|---|---|---|
| #01 Aid gap (28 Oct 2026) | coral / teal | KPI cards, dot grid (waffle), funnel bars, ranked horizontal bars, before/after pairs, "on the ground" cards | KPI row → wide + narrow panels → two panels → card row → perspective panel |
| #02 Climate finance (4 Nov 2026) | green (#2f8a3e / #6fd685) | line/area trend with target, scorecard rail, donut + year table, proportional circles, slope chart, stat strip, comparison table with inline bars, needs progress band | full-width lead chart with scorecard rail → donut/circles split → slope + stat strip → comparison table → big-number band |
| #03 Climate disaster exposure (11 Nov 2026) | amber (#b5720a / #f2b54a) | big-number scorecard grid, ranked tile grid shaded by rank + ranked side list, small-multiple 100% stacked bars, stacked column chart, ratio bars, horizontal bars in a story column | scorecard grid (1 tall + 4) → full-width tile grid with side panel → small-multiples panel → columns / vulnerability split → single tall story column (i–iii) |
| #04 Child malnutrition (18 Nov 2026) | violet (#5b4bd1 / #a99bff), magenta secondary | treemap-style proportional tiles (nested severe-wasting strip), 100-dot waffle grid, health scorecards, dumbbell pairs (two shared scales), funnel bars, heat-shaded tiles, paired horizontal bars | full-width treemap lead → waffle / health scorecards split → full-width dumbbell panel → three-column poverty row (scorecard, funnel, heat tiles) → crossover band |
| #05 Gender-based violence (27 Nov 2026) | coral (#d6432d / #ff6e5a) | proportional circles (nested, areas to scale), "clock" rail scorecards, ranked horizontal bars with count/rate filter, comparison table with inline bars, slope-chart small multiples, concentric rings, big-number aid card | full-width circles lead with clock rail → full-width filterable bars + side note → full-width comparison table → two slope panels side by side → narrow single story column (rings + aid stat) |
| #06 HIV funding gap (2 Dec 2026) | sky (#2b62c7 / #86b6ff), coral for cuts/gap | column chart with stacked "gap to need" segment and need line, 100% stacked share bars, diverging change bars, line trend (inline SVG) with 6-group filter, donut, bullet-bar small multiples (95-95-95 with target mark), heatmap table with sort pills, vertical timeline, paired before/after bars | full-width column-chart lead with big-number side → split (stacked shares / diverging bars) → full-width filterable line trend with donut + callout side column → 4-up small multiples → full-width heatmap table → timeline / services split |
| #07 Global Humanitarian Overview 2027 (9 Dec 2026) | magenta (#b0337d / #ff7ac6) | funnel bars with 2026 dashed reference bars + year-on-year stat strip, squarified treemap with metric filter (funding / people in need / targeted) + ranked legend, 100-dot waffle grid + 100% stacked bar, stacked horizontal bars (health facilities), big-number scorecard grid with mini bars, dumbbell (Ebola days to 1,000 cases) with side stat cards | full-width funnel lead → full-width filterable treemap with side list → split (waffle | stacked bars) → 3×2 scorecard grid → full-width dumbbell panel with side stats |
| #08 Forced displacement and migration (16 Dec 2026) | amber (#b5720a / #f2b54a) | population pyramid (butterfly bars, refugees by age and sex) with side comparison bars + born-as-refugees callout, proportional circles (areas to scale) + stat strip, ranked horizontal bars with 4-view filter (hosts / fled abroad / returned / IDPs), 100% income-group bar + LDC GDP-vs-refugees comparison bars, resettlement need-vs-arrivals bars, slope-chart small multiples (4 panels, own zero-based scales), horizontal bar lists with side stat cards (migrant deaths, stateless Rohingya) | full-width pyramid lead with side column → full-width circles + stat strip → full-width filterable ranked bars → split (hosting income groups / resettlement) → 4-up slope small multiples → full-width migrant-deaths panel (bar list + side cards, migrants stat strip) → full-width Rohingya/statelessness panel (bar list + side cards; added 16 Dec after review) |
| #09 2026 in 10 development charts (23 Dec 2026) | teal (#0a8f88 / #45d6cd), coral for worsening | diverging change bars (overview), lollipops, area trend, climate stripes, waterfall, descending step columns, line trend, column chart with hatched nowcasts, donut + table, semicircle gauge, hanging bars | full-width diverging-bar overview → filterable month-by-month vertical timeline (date rail with dots) of ten two-column entries, text and chart alternating sides |

## LinkedIn GIF log (each new GIF must differ from the last two in chart form, composition AND motion)
| Issue | Finding shown | Chart form | Composition | Motion idea | Background |
|---|---|---|---|---|---|
| #06 HIV funding gap (3 Dec 2026) | HIV resources vs 2030 need, $4.3B gap | columns + dashed need line + hatched coral gap | headline top → punchline → chart → teaser card → footer | bars grow → line draws → gap grows → pulse → card slides up | dark navy #131c2c with soft glows |
| #07 Humanitarian appeal 2027 (10 Dec 2026) | 35% of people targeted in 2026 not reached (50.4M) | two stacked columns (reached + hatched coral gap) with dashed target caps | same as #06 (headline top → punchline → chart → teaser card → footer) | same as #06 | dark navy #131c2c with soft glows |
| #08 Forced displacement (17 Dec 2026) | 39% of refugees are children vs 29% of the world population | 10×10 unit/dot grid (100 dots) with white comparison rings | giant number top-left → hook line → dot grid left + stacked side stats right → pill bottom-right → footer | dots light up one by one → side stat fades in → rings draw over 29 dots → second stat fades in → pill pops in | dark navy #131c2c with soft amber/teal glows |
| #09 2026 development data recap (24 Dec 2026) | all 10 charts of the year: one headline number per release, aid −20.5% highlighted | 2×5 grid of stat tiles, each with a mini chart (bars, sparklines, warming stripes, diverging bars), colour-coded improved / worsened / read with care | giant centred "10" intro → header top-left → 2×5 tile grid in release order → legend + pill bottom → footer | intro fades out → header fades in → tiles rise in one by one with mini charts revealing → aid tile glows → legend, then pill pops in | dark navy #131c2c with teal glow top and coral glow bottom-right |

## Homepage rules for each new issue
- The hero "Latest" bento tile and the issue's card thumbnail must show a small version of THAT issue's main chart (its own chart type) in its own accent colour, as inline SVG with an `acc-<colour>` class defining `--a`/`--a-rgb` for light and dark. Never reuse another issue's preview visual (e.g. don't reuse the dot grid).
- The first card in the Dashboards list is the featured one (full width); new issues go first.
- Each issue's og.jpg must show that issue's own main chart and accent; give it a new file name if it replaces an older image (so social sites refresh their previews).

## Theme
Dark is the default on every page. The theme script in each page's <head> sets data-theme="dark" unless the visitor chose light with the toggle (saved in localStorage). Copy this script unchanged into new issues.

## Countdown
The homepage "Next dashboard drops in" tile has `data-latest="YYYY-MM-DD"`. Set it to the date of the newest published issue; the timer then counts down to 12 pm (noon) Bangkok, seven days later.

## Themes and tags (required for every new dashboard)
Theme keys: humanitarian, climate, health, children, gender, migration, finance. Region keys: global, asiapac, africa, mena, latam, europe.
1. Add an entry at the TOP of `window.DDW` in `assets/dashboards.js` (n, title, url, date, topic, also[≤2], region, one-line summary), then bump `dashboards.js?v=` on all pages.
2. Homepage card: add `data-topics="<main> <also…>"` on the `<a class="panel card">` and a `<div class="tags">` with `<span class="ttag t-<key>">icon Label</span>` chips after the `.meta` line. Upcoming cards get tags too.
3. Issue page hero `.metaline`: add `<span class="ttag t-<main>">icon Full label</span><span class="rtag">Region</span>`.
4. Issue page: add `<section class="tight gut" data-related="<this page url>"></section>` right before the Sources section, and include `<script src="/assets/dashboards.js?v=N"></script>` after site.js.
The homepage filter pills and "More on this theme" links build themselves from these.

## Takeaways, data download and citation (required for every new dashboard)
- Right after `</header>`: a `.takeaways` section with exactly 3 takeaways, using only figures that appear on the page with data-tip/data-src.
- TAKEAWAYS MUST BE SELF-EXPLANATORY: each one is understood on its own by someone who reads nothing else. Say WHAT was measured, FOR WHOM and WHEN (e.g. "climate finance for developing countries in 2024", "share of government humanitarian funding"); plain words, no jargon (explain any technical term in a few words, e.g. "adapt (for example flood defences)"); when comparing figures from different periods, say so; never link two facts with "after", "because" or "due to" unless the source states that link; add no claims that are not validated on the page. Max ~35 words each.
- Before the related section: the "Use this data" `.reuse` section (copy from Issue 02) with the CSV link, the copy-citation button and the citation `Azim, N. (YEAR). TITLE. Dev Data Weekly #NN, DATE. URL`.
- Data files in the issue folder, in TIDY format: `data.xlsx` (sheets "Data" + "Notes") and `data.csv` (same Data sheet, UTF-8 with BOM). Columns: Indicator, Value (plain number only), Unit, Year, Country / group, Type (Reported or Calculated), Source, Source link (direct URL to the original), Note (formula for calculated values, caveats like "approximate"). One number per row; split ranges and before/after pairs into separate rows. Only figures that appear on the page. Copy the generator approach used for Issues 01–02 and update the "All N figures" count. Buttons: Excel (primary) + CSV.

## Analytics
Every page must include the Cloudflare Web Analytics snippet just before `</body>` (copy it from any existing page).

## Newsletter
Every dashboard page includes `<section data-subscribe></section>` just before the related section (dashboards.js renders the Buttondown form for `nafiulazim`).

## Brief and chart images (required for every new dashboard)
After the page is final, run `python3 tools/build_assets.py <issue-slug>`. It renders `charts/chart-N.png` (light theme, with source and nafiulazim.com footer) for every panel that has a heading and 2+ data-tip marks, and `brief.pdf` (one A4 page: title, lede, takeaways, first two charts, sources, link). Open brief.pdf and check it is ONE page and readable; if a chart is cut off, adjust and rerun. Commit charts/ and brief.pdf.
The "Take it with you" reuse section (copy from Issue 02): primary button = brief.pdf, Copy citation, and a small "For analysts" line linking data.xlsx and data.csv. Chart ↓ PNG icons are added automatically by dashboards.js.

## Titles: state the finding, not the topic (required)
Every dashboard headline must NAME THE TOPIC and STATE THE FINDING (e.g. "in climate finance", "humanitarian aid"), so a reader who sees only the first line knows both what it is about and what the data says. This applies to the headline (h1), homepage card title, registry title, <title>, og:title/twitter:title, preview image headline and citation must STATE THE FINDING with a validated number, not name the topic.
Test: if someone reads only the title, do they know what the data says? "Climate finance: promised vs delivered" fails; "Rich countries delivered $136.7 billion. The poorest got 7%." passes.
- h1: 1-2 short sentences, max ~12 words each, the key number or contrast highlighted in <em class="serif">.
- Card/registry title: the same finding in under ~70 characters. The homepage hero "Latest" tile (.b-main: .b-title, mini chart, legend, source line) must use the same finding headline and a mini chart that shows that finding.
- The headline must match the main message of the preview image and the LinkedIn hook.
- Never let the headline imply the opposite of the finding (e.g. leading with a bigger promise when the story is under-delivery).

## Link previews stay fresh (required)
- Every preview image has a unique file name (og.jpg for a new issue; if it ever changes, og-v2.jpg, og-v3.jpg …). Never overwrite an existing preview image under the same name: LinkedIn, Facebook and WhatsApp cache images by URL.
- Whenever a headline changes, update og:title, twitter:title, og:image:alt AND re-render the preview image under a new file name in the same commit.

## Theme: dark frame + light content (Nov 2026, replaces "dark default")
- Default view = LIGHT content with an always-DARK frame: nav, homepage hero (.hero), dashboard headline area (.d-hero), closing CTA (.closing) and footer. The frame tokens live in assets/site.css ("Dark frame + light content").
- The toggle switches the content to full dark (localStorage theme="dark"). The theme script in every page head: data-theme = "dark" only if localStorage says "dark", otherwise "light".
- Every issue page must define its dark accent for the hero: on :root add --issue-d and --issue-d-rgb (the dark-mode values of --issue), e.g. :root{--issue-d:#6fd685;--issue-d-rgb:111,214,133;--issue:#2f8a3e;...}.
- Homepage hero tiles using an accent class need a dark value inside .hero (e.g. .hero .acc-green{--a:#6fd685;--a-rgb:111,214,133}).
- Check every new page in BOTH modes: light (default) and dark (toggle).

## Newsletter feed (required for every new dashboard)
After the dashboard is final, run `python3 tools/build_feed.py` and commit `feed.xml`. Buttondown watches https://nafiulazim.com/feed.xml and emails each new dashboard (headline as subject, the 3 key takeaways and the link) to all subscribers once it is live on main. Never edit old feed items' links (that could resend them).

## Search engines (required for every new dashboard)
After the dashboard is final, run `python3 tools/build_seo.py` and commit the result. It updates sitemap.xml, robots.txt and the JSON-LD structured data (Article + Dataset) on the homepage and every dashboard. Every dashboard also needs a specific <meta name="description"> (finding + topic + "interactive dashboard", under ~160 characters) and plain-language words people search for (e.g. "child stunting", "climate finance") in the headline, intro and chart titles.

## Rank for searches (required for every new dashboard)
Goal: when people search for the topic of a dashboard, it should appear as high as possible. For every dashboard:
1. KEYWORD: before writing, pick ONE main search phrase people actually use (plain words, e.g. "child stunting 2024", "climate finance low income countries", "femicide statistics 2025") plus 2-3 related phrases. Check what Google suggests (WebSearch) and choose specific long-tail phrases over broad ones. Record them in the PR description.
3. <title>: "<Topic keyword>: <finding with number> · Nafiul Azim" (main keyword first, ideally under ~65 characters before " · Nafiul Azim").
4. Use the main phrase naturally in the h1 or intro paragraph, the meta description, at least one h2 chart title, and the og:image:alt. Use related phrases in other chart titles and takeaways. Write for people first; never stuff keywords.
5. Folder slug uses the main keyword words (e.g. 2026-12-02-hiv-funding-gap).
6. Link to 1-2 related earlier dashboards in the text where relevant (the "Keep exploring" section does this automatically too).
7. Run tools/build_seo.py (sitemap + structured data).
After publishing, nothing else is needed: Google re-reads the sitemap. Every 1st and 15th Nafiul shares Search Console screenshots; use them to improve titles of pages that get impressions but few clicks.

## Read-next link
dashboards.js adds a "Related dashboard" link after the last chart, just above the "Take it with you" download section, automatically (best topic match among dashboards this reader has NOT opened yet, remembered in localStorage "ddw-seen"; if all are seen, the one seen longest ago). It only needs the new dashboard registered at the top of window.DDW and the page to have the .takeaways box and the data-related section.

## Homepage cards layout
The featured (first, full-width) card style applies only when no theme filter is active (`.cards:not(.filtered)>.card:first-child`). When a filter is on, every card uses the normal layout, so the newest dashboard never gets squeezed. Keep this selector when editing card styles.

## Homepage after the Dec 2026 redesign (replaces the bento / "Latest" tile rules)
- The hero has NO "latest" tile, stat tiles or marquee any more. The latest dashboard is the featured first card in #dashboards.
- Each week update in the hero meta row: `<span id="next-topic">` (next topic) and `data-latest="YYYY-MM-DD"` on `#meta-when` (date of the newest dashboard). The count and sources update automatically. Keep the single "Get it every week, free" button.
- Dashboard pages: dashboards.js builds the "On this page" contents and numbers each chart section automatically from every panel/.ph that has an .eyebrow and an h2/h3 between the takeaways and the downloads. Give every chart section a short eyebrow (2-5 words) so the contents read well.

## Homepage polish (Dec 2026)
- The hero's right column (#hero-latest) is filled automatically by dashboards.js with a copy of the newest card; in the "All" view that card is hidden from the list (.is-hero). Nothing to update by hand.
- The hero meta row (#meta-count, #next-topic, #meta-when data-latest, #meta-src) uses window.DDW length (dashboard count) and window.DDW_ORG_COUNT (number of distinct source organisations) from assets/site-stats.js, which tools/build_seo.py regenerates. Run tools/build_seo.py for every new dashboard and commit assets/site-stats.js.
- Logo subtitle is "Dev Data Weekly" on every page (not "Data Storyteller").

## Archive page and homepage limit (Dec 2026)
- /dashboards/ lists every dashboard from window.DDW (search, topic filter, grouped by month, thumbnails from window.DDW_IMG). Nothing to edit by hand: register the dashboard in window.DDW and run tools/build_seo.py (updates DDW_IMG and the sitemap).
- The homepage shows the latest 6 live cards in the "All" view, then "See all N dashboards →". Keep adding new cards at the top of .cards as before.
- All "Dashboards" nav links point to /dashboards/.
- Search: a search icon in every page's menu opens /dashboards/#search (cursor in the box). The homepage has a search box above the topic filters. Links like /dashboards/?q=HIV open with results. New pages must include the search-btn link before the theme button.
- Theme (Dec 2026): the light/dark button is removed. Every page is fixed to the current look (dark top and footer, light content), whatever the visitor's device setting. Pages set data-theme="light" in the head; do not add the theme button back.
- One-page brief (tools/build_assets.py): header "Dev Data Weekly", two charts side by side, sources split into "Data" (primary) and "Also cited (news)", and a QR code to the dashboard. Add any new news outlet's domain to NEWS in the script.
- The brief picks the 2 charts that best match the headline (numbers and words from the title), not simply the first two.
