# Hannover Handbook — International Students

**Living in Hannover — A Practical Handbook for International Students at Leibniz University Hannover**

🌐 **Read online:** [freexyz-halfpi.github.io/Hannover-Handbook-InternationalStudents](https://freexyz-halfpi.github.io/Hannover-Handbook-InternationalStudents/)

📥 **Download the PDF:** [Hannover-Handbook-International-Students.pdf](https://github.com/FreeXYZ-HalfPI/Hannover-Handbook-InternationalStudents/releases/latest/download/Hannover-Handbook-International-Students.pdf)

A practical, step-by-step handbook in English for **international students from every country** at Leibniz University Hannover (LUH): from applying while still at home, to arriving in Hannover, studying, working, and staying after graduation. Open to everyone's contributions.

📖 **Start reading:** [handbook/README.md](handbook/README.md)

🌍 **Rules for your nationality:** [Section 8](handbook/08-by-nationality/README.md)

🔖 **Current version:** 1.3.1 (see [Versioning](CONTRIBUTING.md#versioning-semantic-versioning-200))

🏷️ **Latest release (PDF):** [v1.2.0](https://github.com/FreeXYZ-HalfPI/Hannover-Handbook-InternationalStudents/releases/latest)

📄 **PDF:** [pdf/Hannover-Handbook-International-Students.pdf](https://github.com/FreeXYZ-HalfPI/Hannover-Handbook-InternationalStudents/releases/latest/download/Hannover-Handbook-International-Students.pdf)

🔎 **Search both handbooks:** [search/index.html](search/index.html) (download the repository and open it in your browser) or `python3 tools/search.py your words`


> [!CAUTION]
> ### ⚠️ Guidance based on students' experience — not law, not official, legal or medical advice
>
> **Rules, amounts and deadlines can change at any time.** The Iranian Student Association of Leibniz University Hannover (ISL) and the authors accept **no responsibility** for the accuracy or currency of this handbook. Always check with the responsible official office.
>
>
> Follow changes : [CHANGELOG.md](CHANGELOG.md) · **Watch** this repository on GitHub · [ISL Telegram channel](https://t.me/hannover_iranian_students)

---

## What is this handbook?

Each topic has one page, and every page follows the same structure: purpose, who needs it, steps, documents and costs (required or possible), responsible office, official sources with **access date** and the result of a link check, and student experiences.

| Section | Pages |
|---|---|
| [1 — Arriving in Hannover & First Steps](handbook/01-arriving-in-hannover/README.md) | 1–11 |
| [2 — Starting Your Studies at LUH](handbook/02-starting-your-studies/README.md) | 12–20 |
| [3 — University Services & Student Support](handbook/03-university-services/README.md) | 21–29 |
| [4 — Everyday Life in Hannover](handbook/04-everyday-life/README.md) | 30–39 |
| [5 — Work, Finance & Career](handbook/05-work-finance-career/README.md) | 40–47 |
| [6 — Student Community & Engagement](handbook/06-student-community/README.md) | 48–52 |
| [7 — Resources & Appendices](handbook/07-resources/README.md) | 53–57 |
| [8 — Information by Nationality and Specific Needs](handbook/08-by-nationality/README.md) 🌍 | 58–64 |

**Section 8** covers what differs by citizenship or status: EU/EEA and Swiss citizens, visa-free nationalities (Australia, Canada, Israel, Japan, New Zealand, South Korea, UK, USA, …), visa-required countries and the APS certificate (China, India, Vietnam), sanctions and banking restrictions, refugees and people with temporary protection (e.g. Ukraine), and religion, food and home communities.

## Contributing

Everyone can help: correct a figure or deadline, report a broken link, add a personal experience (especially country-specific tips) or write a new page. See [CONTRIBUTING.md](CONTRIBUTING.md). The core rule: **every claim needs an official source, and every source needs an access date.** Please follow the [Code of Conduct](CODE_OF_CONDUCT.md).

🎯 **Goals and status today:** [ROADMAP.md](ROADMAP.md) — measures, open work and ways to help.

> [!WARNING]
> This handbook is general guidance, not legal, tax or medical advice. The responsible official office always has the final word.

---

## Repository layout

| Path | Content |
|---|---|
| `handbook/` | The handbook: one Markdown file per topic, one folder per section |
| `pdf/` | Where `tools/build_pdf.py` writes the PDF; the file is not committed — download it from [Releases](https://github.com/FreeXYZ-HalfPI/Hannover-Handbook-InternationalStudents/releases) |
| `tools/check_links.sh` | Checks every external link in `handbook/` and the root `.md` files (retries; sites that block bots are listed in `tools/link-allowlist.txt`) and writes `link-report.tsv` |
| `tools/check_search_index.py` | Fails when `search/search-index.js` is out of date (used by the Search index workflow) |
| `handbook/news/` | News items shown as cards on the website's home page, one Markdown file each |
| `tools/refresh.py` | Re-checks all links, sets the access date of sources that answer 200 (never the review date, which a person sets after re-reading a page), refreshes the page boxes; `--build` also rebuilds the search index and PDF |
| `tools/search_hooks.py`, `handbook/assets/search-en.js`, `handbook/assets/search-intents.json` | Website search: boilerplate left out of the index, one-line summaries under results, and the pages that answer a need (type «sick», «flat», «tax») shown first. Edit the needs in `search-intents.json` |
| `tools/reviewers.py` | Rebuilds REVIEWERS.md (page, last review date, open ⚠️ items, reviewer) and keeps typed names |
| `tools/build_sources.py` | Regenerates each page's sources table (section 6) from its links and `link-report.tsv` |
| `tools/build_pdf.py` | Builds the PDF (needs pandoc ≥ 3.1 and Chrome/Chromium) |
| `search/index.html` | **Handbook Searcher** — searches both handbooks (English and Persian) in your browser, offline; open the file or serve the folder |
| `tools/build_search.py` | Rebuilds `search/search-index.js` from both handbooks (the sibling repository is included when it is checked out next to this one) |
| `tools/search.py` | The same search in the terminal: `python3 tools/search.py residence permit` |
| `handbook/images/` | Diagrams used in the handbook (SVG) |
| `CONTRIBUTORS.md` | Who has contributed |
| `TEMPLATE.md` | Template for new pages |

```bash
python3 tools/refresh.py          # links, dates and page boxes in one go
bash tools/check_links.sh
python3 tools/build_sources.py
python3 tools/build_search.py
python3 tools/build_pdf.py
```

## Origin

This handbook is an English, nationality-neutral adaptation of the Persian-language [Hannover Handbook — ISL](https://github.com/FreeXYZ-HalfPI/Hannover-Handbook-ISL) by the Iranian Students Association of Leibniz University Hannover (ISL). Content specific to Iran and Iranian students was removed, all other pages were translated and updated, and a new section on nationality-specific needs was added.

## License — Copyleft 🄯

## Contributors

Thank you to everyone who has written, fixed and reviewed pages — see [CONTRIBUTORS.md](CONTRIBUTORS.md). Versions follow [Semantic Versioning](https://semver.org) (`vMAJOR.MINOR.PATCH`); every change is listed in [CHANGELOG.md](CHANGELOG.md).

**Copyleft 🄯 2026 Iranian Student Association of Leibniz University Hannover (ISL) — Iranische Studierendenvereinigung der Leibniz Universität Hannover (ISL) — and contributors.**

Everything in this repository — the handbook text, translations, diagrams, the PDF, the search tool and all code — is **copyleft**, released under the **GNU General Public License, version 3 or (at your option) any later version** (`GPL-3.0-or-later`) — see [LICENSE](LICENSE). In plain words:

- ✅ **You may** use, read, print, copy, share, translate, change and republish it — for free, for any purpose.
- 🔁 **On one condition:** whatever you share or build from it must stay copyleft too — released under the same license, with this notice kept, and with its source (the editable Markdown and code) available to everyone. Nobody may make it closed or proprietary.
- 🤝 **Contributions** to this repository are accepted under the same license.

Facts and links come from the official sources cited on each page; those sources keep their own terms.

<div dir="rtl">

</div>
