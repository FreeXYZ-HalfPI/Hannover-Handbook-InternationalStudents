# Changelog

To stay informed: check this page, click **Watch** on GitHub (or Watch → Custom → Releases) to get e-mail notifications, or follow the [ISL Telegram channel](https://t.me/hannover_iranian_students). Every single change: [commit history](https://github.com/FreeXYZ-HalfPI/Hannover-Handbook-InternationalStudents/commits/main).

> [!CAUTION]
> This handbook is guidance based on students' experience and may be out of date. ISL accepts no responsibility for its currency.

## 2026-12-29 — Unreleased: urgent corrections for 2027

- **Exam registration** (pages 18, 65): the old "15–31 May" and "mid to 30 November" were wrong. Now the official dates: 3–16 May and 8–21 November 2027, plus the second exam period and course-related exams.
- **Semester fee** (pages 3, 12, 13, 23, 30, 56): summer 2027 costs €478.16, due 30 January 2027, with the new payment reference. The winter 2027/28 deadline is 24 July 2027.
- **Annual calendar** (page 65): Deutschlandstipendium period and Christmas break corrected.
- **Student health insurance** (pages 7, 56): it ends at the end of the semester in which you turn 30, not on your birthday; TK contributions from 1 January 2027 added.
- **2027 amounts:** Minijob limit €633 (pages 42, 53) and EU Blue Card salaries (page 46; calculated, ⚠️ official notice still to be confirmed).
- **Links replaced** because they led to a login or start page: minimum wage (40), pension refund (47), consular protection (64), language cafés (71).

## 2026-12-21 — v1.5.1: link check and roadmap status

Version **1.5.1** (PATCH).

- Links re-checked and source access dates refreshed (397 links answered 200).
- The German foreign-office sites (`auswaertiges-amt.de` and `*.diplo.de`) answer the automatic check with a bot challenge but open in a browser; added to `tools/link-allowlist.txt`.
- `ROADMAP.md` status table brought up to date.
- Check and ideas report: [reports/2026-12-21-check-and-ideas.md](reports/2026-12-21-check-and-ideas.md).

## 2026-12-18 — v1.5.0: map of Hannover for students

Version **1.5.0** (MINOR: a new page; existing page numbers are unchanged).

- **New page 71 — Map of Hannover for Students** (section 6): a simple schematic map of the city with 13 numbered places — free or under-€5 spots, museums that are free on Fridays, student discounts, and language cafés (Sprachcafé) for meeting locals. It does not replace Google Maps: every place links to Google Maps. Prices and hours come from official pages; uncertain items are marked ⚠️.
- **A «City map» button** on the website's home page, next to «Where do I start?» and the PDF download, opens this page.
- New tool `tools/build_map.py` draws the map (`handbook/images/hannover-student-map.svg`); the same file is used in the Persian handbook (page 69).
- The page is linked from the section 6 list, the handbook contents, search and `REVIEWERS.md`.

## 2026-12-18 — v1.4.1: mobile layout fixes

Version **1.4.1** (PATCH).

UI/UX check of both sites at 320, 360, 375, 414 and 768 px on every page (84 English, 82 Persian pages):

- **Footer links** («Stay informed», Telegram, GitHub) were wider than a phone screen in English and made every page scroll sideways by about 80 px; they now wrap.
- **Section start pages** (card grid) and the **news page** (card footer with «Source» and «Deadline») overflowed on 320 px phones; the grid columns can now shrink and the footer wraps.
- The same CSS fixes are in the Persian handbook (`handbook/assets/site.css`), which had no visible overflow but shares the rules.
- After the fixes: no page scrolls sideways at any of those widths, on either site.

## 2026-12-18 — v1.4.0: compact search like the Persian handbook

Version **1.4.0** (MINOR). Also includes everything of v1.3.1 below (it was never published on its own).

- **Search results look like the Persian handbook's** (`handbook/assets/search-en.js`, `handbook/assets/ui.js`): at most five results, each a title and one line (the sentence that contains your word, otherwise the page's description) instead of long snippets; the home page is dropped when other pages match; the line above says «5 relevant results»; and while a pasted or picked phrase is searched, a short «Searching…» animation shows before the results come in one by one. Typing letter by letter shows results at once.
- Comparison of the two sites (2026-12-18): site code (`site.css`, `ui.js`, `mkdocs_hooks.py`, overrides) is the same apart from language, text direction, arrow direction, the sixth situation card «Which rules apply to me?» and Section 8 (by nationality instead of the association). The Persian-only search helpers (German words in Persian letters, people and doctors by name) have no English counterpart.

## 2026-12-18 — v1.3.1: full repository check, Minijob limit 2027

PATCH release (fixes and maintenance only). Everything was re-checked: both sites build with `mkdocs build --strict`; all 13,000+ links in the built site and all relative Markdown links resolve (the only exceptions are the placeholder examples in CONTRIBUTING and TEMPLATE); all Python and shell tools parse; all JSON files are valid; 396 external links answer 200 or are on the bot-blocking list.

- **Page 40:** the Minijob limit rises to **€633 per month (€7,596 per year) on 1 January 2027** with the new minimum wage of €14.60 ([Deutsche Rentenversicherung](https://www.deutsche-rentenversicherung.de/DRV/DE/Ueber-uns-und-Presse/Presse/Meldungen/2026/261209_minijob_grenze_erhoeht)). The page now says so next to the 2026 figure.
- **Tooling:** `mkdocs-material` 9.6.23 → 9.8.3 (strict build checked); GitHub Actions `checkout`, `setup-python` and `upload-artifact` moved to v7. The Pages actions are unchanged. Note: Material for MkDocs reaches end of life on 5 May 2027; a move to its successor (Zensical) should be planned before then.
- Search index rebuilt.

## Version history (Semantic Versioning)

| Version | Date | Bump | What it contained |
|---|---|---|---|
| **v1.5.1** | 2026-12-21 | PATCH | Link check, foreign-office hosts allowlisted, ROADMAP status, ideas report |
| **v1.5.0** | 2026-12-18 | MINOR | Page 71: map of Hannover for students (free and cheap places, language cafés, Google Maps links) |
| **v1.4.1** | 2026-12-18 | PATCH | Mobile layout fixes (footer, section cards, news page) |
| **v1.4.0** | 2026-12-18 | MINOR | Compact search results like the Persian handbook (includes v1.3.1) |
| **v1.3.1** | 2026-12-18 | PATCH | Full repository check, Minijob limit 2027, tooling updates |
| **v1.3.0** | 2026-12-18 | MINOR | New website design, a page for every news item, Section 9 (download, copyleft), need-based search, a hardened link check, links re-checked (entries of 2026-12-07 and 2026-12-18) |
| **v1.2.0** | 2026-11-28 | MINOR | Contributors list; links re-checked; version number aligned with the Persian handbook |
| **v1.1.1** | 2026-11-15 | MINOR (see note) | New look, official sources, reviewers, honest dates, PDF moved to Releases |
| **v1.0.0** | 2026-10-27 | first release | The handbook as first published (entries of 2026-10-24 to 2026-10-29) |

Note: v1.1.0 of this repository was used by an empty first attempt and a released tag can never be reused, so the MINOR release of 2026-11-15 is v1.1.1. Rules: [CONTRIBUTING.md](CONTRIBUTING.md#versioning-semantic-versioning-200).

## 2026-12-18 — v1.3.0: links re-checked, smarter search

Version **1.3.0** (MINOR: new site design, news pages, Section 9 and need-based search since v1.2.0; no pages renumbered). Includes the entries of 2026-12-07 and 2026-12-18 below.

Brought over from the Persian handbook's latest version.

- **Links re-checked:** 396 links; 390 answered 200 and 6 are on the bot-blocking list (esn.org, goethe.de, 116117.de, github.com/signup, LinkedIn, tiho-hannover.de) and open in a browser. Source access dates were refreshed on 68 pages (the *Last reviewed* date is unchanged: nobody re-read the pages).
- **Three broken links fixed:** the Hausmarke card (page 31) now points to visit-hannover.com; free legal advice (page 67) to the Studentenwerk's legal-advice page; the EU Entry/Exit System (page 39) to `travel-europe.europa.eu/en/ees`.
- **Search answers a need, not only a word** (`tools/search_hooks.py`, `handbook/assets/search-en.js`, `handbook/assets/search-intents.json`): typing «sick», «flat», «tax», «visa» and about 40 other everyday words shows the pages that answer that need first, each with a line written for it; every other result shows a one-line description taken from the page's *Purpose* section; text repeated on every page (disclaimer, key line, footer) is no longer indexed, so searches find real content. The Persian-only parts of the master's search (Persian spelling of German words, doctors and people by name) are not part of this version.
- Search index rebuilt.

## 2026-12-07 — New site design, news pages, Section 9

Ideas brought over from the Persian handbook's latest version (its changes of 2026-11-29 to 2026-12-05).

- **New website look** (`tools/mkdocs_hooks.py`, `handbook/assets/site.css`, `search.css`, `ui.js`, `marks.js`, `tables.js`, `overrides/`): a calm home page (situation cards, "first week" list, stage map, news cards), a header with quick links (*Where do I start?*, *News*, *Emergency*), a side menu with quiet numbers, the page's warning as one folded red note under the title, sources as numbered notes [3] that jump to the sources table, ℹ️/⚠️ as small icons, "→ page" pointers as one "More" button, contact facts as rows, section start pages as card grids, a new footer and site icon. The Markdown files are unchanged apart from the items below.
- **News:** every card under *News* on the home page has its own page (`handbook/news/`, one Markdown file per item, with a deadline and days left, a box naming the official source and the date it was read, and a link to the handbook page). *All news* lists everything; old items are marked, not deleted. Three items to start: re-registration for summer 2027, summer 2027 semester dates, and this redesign. The site is rebuilt daily so expired items leave the home page. Field guide: `handbook/news/README.md` and CONTRIBUTING.
- **Section 9 — Download and Licence:** new pages [69. Free & copyleft](handbook/09-download/69-free-copyleft.md) and [70. Download the whole handbook as one PDF](handbook/09-download/70-download-pdf.md); the home page tag "free & copyleft" links to page 69.
- **One honest date under each title:** the top line of every page now has *Sources accessed* (the newest access date in its sources table), and the site shows "Links and sources last checked" instead of the review date. `tools/refresh.py` keeps it in step.
- **Page 28 (Mensa):** tables of all canteens and cafés with map links and websites.
- **Page 1:** the uni-assist handling-fees link points to the current page.
- **Link check hardened** (`tools/check_links.sh`, `tools/link-allowlist.txt`, `.github/workflows/links.yml`): retries on no connection and rate limiting, bot-blocking sites are listed as SKIP, only the bot's own issue is touched, and the run fails when links are broken. A new workflow and `tools/check_search_index.py` fail a pull request whose search index is out of date.

## 2026-11-28 — v1.2.0: link refresh and contributors

- **Links re-checked:** 344 links; 339 answered 200 when the access dates were refreshed (68 pages). Five did not: `esn.org/sections`, `goethe.de/en/spr/ueb.html` and `116117-termine.de` block automated requests (403), `github.com/signup` (403) and the LinkedIn page (999); open them in a browser. Five other links that showed "no connection" in the first run (asta-hannover.de semesterticket, two auswaertiges-amt.de pages, a bamf.de page, BGB § 540) answered 200 when retried.
- **[CONTRIBUTORS.md](CONTRIBUTORS.md) added** and linked from the README; the README now shows v1.2.0 (it still said v1.0.0 although v1.1.1 was published).
- **Versioning:** [SemVer](https://semver.org) — first number for a change of structure or licence, second for new sections or features, third for small fixes. The version matches the Persian handbook's v1.2.0.
- Search index rebuilt.

## 2026-11-15 — New look, official sources, reviewers and honest dates

- **Page 54:** a "First week: do these 5 things first" box now opens the checklist (the same five tasks as the "First week" list on that page, each linked to its page); the "Where do I start?" button on the start page leads here.
- **v1.1.1 and the PDF in Releases:** the PDF is no longer committed (every rebuild added about 6 MB to the history); download links use `releases/latest/download/` and download directly. Steps for cutting a release are in CONTRIBUTING. (v1.1.0 of this repository was used by an empty first attempt and cannot be reused, so this is v1.1.1.)
- **Comment box on the website:** under *7. Student experiences (unofficial)* every page now has a comment box (utterances). Comments are stored as issue comments in this repository, are public under the commenter's GitHub name, and the box loads only after a click. Rules: [COMMENTS.md](COMMENTS.md). It needs the utterances GitHub app installed on this repository.
- **Code of Conduct:** [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) added.
- **New look for the website:** the start page has a hero (title, short intro, "Where do I start?" and PDF buttons, page count) and section cards; every page gets a one-line header for the review date and section, bolder titles, striped tables, rounder boxes and dates that no longer break across lines; calmer blue palette with a bluer dark mode, font Inter. The Markdown files are unchanged (`tools/mkdocs_hooks.py`, `handbook/assets/site.css`, `mkdocs.yml`).
- **Page 35 sources:** the VHS Hannover site answered HTTP 504 on 2026-11-15 (down for everyone), so its three source rows are marked as failing and the page warns readers to confirm before they go. TestDaF's English start page returned HTTP 500/503; the page now links the working German page. Goethe-Institut only blocks scripts and opens in a browser.

- **Secondary source replaced (page 40):** the iww.de article behind the minijob limit is replaced by the Minijob-Zentrale page, which states €603 per month and €7,236 per year.
- **Blocked account by embassy (page 2):** the German Embassy Tehran's study leaflet describes a signed Sperrkontoerklärung with the account opened after arrival, and the Federal Foreign Office says citizens of Iran, Sudan, North Korea and Syria must apply for the visa first. A warning was added that procedures differ by embassy; check your embassy's current rules.

- **Reviewers:** new [REVIEWERS.md](REVIEWERS.md) lists every page with its last review date and open ⚠️ items and a column for the reviewer's name; `tools/reviewers.py` rebuilds it and keeps typed names. A "Become a reviewer" issue form was added.


- **"Last reviewed" dates corrected.** Every link check used to set the review date of 69 pages although nobody had re-read the content. The dates are now rebuilt from Git history (the last real content change of each page: 2026-10-24 to 2026-11-10). `tools/refresh.py` no longer touches this date; it only updates the source access dates.
- **Page 0 (first 14 days checklist) removed:** it overlapped with [page 54](handbook/07-resources/54-checklist.md) and disagreed with it on the order of tasks. Page 54 is the single timed checklist.

## 2026-11-10 — Goals and link re-check

- **New [ROADMAP.md](ROADMAP.md):** main goal, principles, today's figures and seven goals with open tasks; linked from the README and CONTRIBUTING.
- **New page 0 — First 14 days checklist:** the order of the first two weeks with a link to each task's page; added to the Section 1 contents and the README.
- **⚠️ tracking:** 33 issues (#2 to #34) cover the 56 open ⚠️ items, labelled `needs-verification` and `needs-owner`.
- **All external links re-checked** (342 checked, 321 answered 200; access dates are now 2026-11-10). The remaining failures are blocked or unreachable sites: `esn.org`, `github.com/signup`, 116117 appointments, Goethe-Institut, TestDaF (HTTP 500) and LinkedIn; 15 `gesetze-im-internet.de` addresses did not answer from the check machine but open in a browser.
- **AStA refund row (30):** one link still pointed to the 404 "translate-to-english-semesterticket" address; it now points to the current Semester ticket page.

## 2026-11-08 — Link re-check and fixes

- **All external links re-checked** (333 that answered 200 now carry the access date 2026-11-08).
- **AStA semester-ticket page (30):** the English address returned 404; it now points to the current "Semester ticket" and "Refunds & Exemptions" pages.
- **Minijob source (40):** the iww.de article returned HTTP 500 on the check date and is marked as failing; the official Deutsche Rentenversicherung source on the same page gives the same figure.
- **README PDF link:** the link text and URL were split over two lines and did not render on GitHub; fixed.
- **CONTRIBUTING:** the issue link is now the full GitHub address.
- **Still open:** TestDaF (HTTP 500), ESN section finder and Goethe-Institut (bot protection), LinkedIn (needs a login), `github.com/signup` (bot protection).

## 2026-11-03 — Link re-check and status update

- **All external links re-checked** (331 unique addresses). Pages with confirmed links now carry the access date 2026-11-03.
- **Replaced a dead link:** the Federal Ministry of the Interior naturalisation page (page 46) returned "page not found" after the BMI site redesign. It now points to the BAMF page [Naturalisation in Germany](https://www.bamf.de/EN/Themen/Integration/ZugewanderteTeilnehmende/Einbuergerung/einbuergerung.html).
- **Status changed from "blocks automated checks" to opened** after manual browser checks: Goethe-Institut practice page (page 35), 116117 appointment service (page 29), MHH psychotherapy counselling (page 29), KZVN dentist search (page 33).
- **Still open:** TestDaF returned HTTP 503 on the check date; ESN section finder shows a Cloudflare challenge in automated browsers; LinkedIn requires a login.
- **Website and automation:** the handbook is published at [freexyz-halfpi.github.io/Hannover-Handbook-InternationalStudents](https://freexyz-halfpi.github.io/Hannover-Handbook-InternationalStudents/) with a strict build check, a weekly link check, and a release-PDF job, all as in the ISL repository.
- **`tools/refresh.py`:** one command re-checks the links, updates access and review dates, refreshes the page boxes and, with `--build`, rebuilds the search index and PDF.
- **Refugee information (page 63)** now links to the canonical Study in Germany page.


## 2026-10-29

- **Feedback buttons on every page:** the box at the top of each page now has one-click links to report an error, suggest an idea, share an experience or edit the page; each opens a GitHub issue with the page's path in the title. New "Idea or feedback" issue template, and a "tell us" link at the bottom of the Handbook Searcher.

## v1.0.0 — 2026-10-27 — first release

- **Copyleft:** all text, diagrams, the PDF and code under the GNU GPL v3 or later; "Copyright" replaced by "Copyleft 🄯".
- Repository description and topics on GitHub.
- **Large disclaimer** at the top of every page, with the page's last update date.
- **Medical disclaimer** on pages 7 (health insurance), 29 (counselling), 33 (doctors and pharmacies) and 37 (emergency).
- This changelog.

Download the PDF of this version: [Releases](https://github.com/FreeXYZ-HalfPI/Hannover-Handbook-InternationalStudents/releases/latest)

## 2026-10-26

- Ported the ISL handbook's October updates (19 pages) and added pages 65 (annual calendar), 66 (passport, documents, translations and certified copies), 67 (consumer rights and free legal help) and 68 (GitHub guide).
- **Handbook Searcher** (`search/index.html`, `tools/search.py`): searches this handbook and the Persian ISL handbook together.

## 2026-10-25

- Re-checked all links; fixed the dead Bundesnetzagentur link.

## 2026-10-24

- First version: 64 pages for international students of every nationality, PDF and tools.
