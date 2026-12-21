# Goals & Roadmap

This page says what the handbook is for, what we want it to reach and where we are now. Every goal has a number you can count, so anyone can see whether we are really making progress. **Status as of 2026-11-10.**

## 1. Main goal

**Reduce the problems of new international students in Hannover:** fewer missed deadlines, less searching through scattered information, and every administrative step done in the right order with an official source.

## 2. Principles

1. **Every claim has an official source, and every source has an access date.** If there is no official source, the line is marked ⚠️ or "unofficial source" and is never hidden.
2. **Guidance, not legal advice.** The responsible authority always has the last word.
3. **Anyone can correct it.** The repository is free and copyleft; contribute through an issue or a pull request.
4. **Quality is measurable.** Links are checked automatically and ⚠️ items are tracked.

## 3. Status today

| Measure | Status |
|---|---|
| Content pages | 71 |
| Content size | about 70,000 words |
| External links checked | 419; 397 answered 200 |
| Links with a problem | 22 do not answer the automatic check: German foreign-office sites (bot challenge, open in a browser), DAAD and Study in Germany (maintenance on 2026-12-21, answer later), and allowlisted sites such as LinkedIn and `github.com/signup` |
| Open ⚠️ items | about 65 on 36 pages (counted from the page text on 2026-12-21; issues #2 to #34) |
| Automatic link check | every Monday with GitHub Actions; result in issue #1 |
| Website | live; rebuilt on every change |

## 4. Goals and plan

### Goal 1 — a clear path for the first weeks
- ✅ A timed checklist (before you travel, first week, first month, first semester, end of studies) on [page 54](handbook/07-resources/54-checklist.md).

### Goal 2 — no open ⚠️ items
- **Measure:** number of open ⚠️ items; today 56, target 0 (or each with a clear reason "no official source").
- **Method:** one issue per page with the label `needs-verification`; a volunteer takes it, adds the official source and removes the ⚠️.
- ✅ One issue per page (#2 to #34), labelled `needs-verification` and `needs-owner`.
- ✅ Every issue has an owner (the `needs-owner` label is removed); anyone can take an issue over.

### Goal 3 — healthy links
- **Measure:** failing links other than bot blocking; today 6, all known.
- ✅ Weekly automatic check and `python3 tools/refresh.py`.
- ⬜ Find alternative official sources for the blocked pages where one exists.

### Goal 4 — coverage of missing topics
Questions students ask often that do not yet have their own page. Suggestions to check against what is already covered:
- ⬜ Housing benefit (Wohngeld)
- ⬜ Household contents and liability insurance
- ⬜ Erasmus and exchange
- ⬜ Doctoral studies
- ⬜ Childcare and pregnancy
- ⬜ Unemployment and job search after graduation
- ⬜ Bicycles (buying, locks, theft)
- ⬜ Library and university resources

Start any of them with the "Suggest a new topic" issue template.

### Goal 5 — country-specific information (Section 8)
- ⬜ More tested tips per nationality or status: visa waiting times, document legalisation, home-country scholarships, banking.
- ⬜ Reviewers who recently went through the same process.

### Goal 6 — trust and review
- 🟨 A reviewer for each legal or administrative page: the process and table exist ([REVIEWERS.md](REVIEWERS.md)); the reviewer column is still empty.
- ⬜ A language review of the English text.
- ✅ Release v1.1.1 published with the PDF attached (v1.1.0 was burned by an empty first attempt; immutable releases cannot reuse a tag).

### Goal 7 — both languages in step
- ✅ Comment box under *Student experiences* (rules in [COMMENTS.md](COMMENTS.md)); it needs the utterances GitHub app on this repository.
- ⬜ Keep this handbook in step with the Persian one (headings and links).
- ⬜ An automatic check for differences between the two repositories.

## 5. How can I help?

- Take a ⚠️ item: [issues labelled `needs-verification`](https://github.com/FreeXYZ-HalfPI/Hannover-Handbook-InternationalStudents/issues?q=is%3Aissue+is%3Aopen+label%3Aneeds-verification), or fix one directly with a pull request.
- Suggest a topic: [new issue](https://github.com/FreeXYZ-HalfPI/Hannover-Handbook-InternationalStudents/issues/new/choose)
- Writing rules: [CONTRIBUTING.md](CONTRIBUTING.md)

## 6. Keeping this page current

Update the status table (section 3) after every link check (`python3 tools/refresh.py`) and whenever the ⚠️ items change. Changes are recorded in the [changelog](CHANGELOG.md).
