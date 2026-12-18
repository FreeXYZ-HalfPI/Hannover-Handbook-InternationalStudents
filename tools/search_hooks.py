# SPDX-License-Identifier: GPL-3.0-or-later
# Copyleft 🄯 2026 ISL and contributors
"""MkDocs hook (runs after tools/mkdocs_hooks.py) for the site search. English version of the
hook in the Persian handbook:
- drops text that every page repeats (disclaimer, footer, comment box, key line) from the
  search index, so a search for "experience" or "GitHub" finds real content;
- writes assets/search-pages.json (page → title) and assets/search-summaries.json (page → one
  line, the first sentence of the page's "Purpose" section), which assets/search-en.js shows
  under the results and for the needs in assets/search-intents.json."""
import html as htmllib
import json
import re
from pathlib import Path

CHUNK = re.compile(r"<(p|ol|ul)>.*?</\1>", re.S)
PAGE_NOISE = [
    re.compile(r"<p>Links and sources last checked:.*?</p>", re.S),
    re.compile(r"⚠?This handbook is guidance based on students' experience — not law and not official advice(?!\.)"),
    re.compile(r"<p>Rules, amounts, deadlines and procedures can change at any time.*?</p>", re.S),
    re.compile(r"<p>An open handbook — you can help:.*?</p>", re.S),
    re.compile(r"On this page\s*<ol>.*?</ol>", re.S),
    re.compile(r"<p>Last reviewed:.*?</p>", re.S),
    re.compile(r"<p>Key:.*?</p>", re.S),
]
COMMON = 8       # a paragraph or list found on this many pages or more is boilerplate
COMMON_NOTE = 5  # a paragraph repeated this often is a standard note (e.g. the medical disclaimer)

TAGS = re.compile(r"<[^>]+>")
PURPOSE = re.compile(r'<h2 id="1-purpose"[^>]*>.*?</h2>\s*<p>(.*?)</p>', re.S)
_summaries = {}


def strip_boilerplate(docs):
    pages = {}
    for doc in docs:
        for chunk in {m.group(0) for m in CHUNK.finditer(doc["text"])}:
            pages.setdefault(chunk, set()).add(doc["location"].split("#")[0])
    common = {chunk for chunk, where in pages.items()
              if len(where) >= COMMON or (len(where) >= COMMON_NOTE and chunk.startswith("<p>"))}
    for doc in docs:
        text = doc["text"]
        for pattern in PAGE_NOISE:
            text = pattern.sub(" ", text)
        text = CHUNK.sub(lambda m: " " if m.group(0) in common else m.group(0), text)
        doc["text"] = re.sub(r"\s{2,}", " ", text).strip()


def summary(fragment):
    """First sentences (about 70 characters or more) of the Purpose paragraph, without links' addresses or bracketed sources."""
    text = htmllib.unescape(TAGS.sub("", fragment))
    text = re.sub(r"\s*\([^()]*\)", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    first = ""
    for sentence in re.split(r"(?<=[.!?])\s+(?=[A-Z])", text):
        first = (first + " " + sentence).strip()
        if len(first) >= 70:
            break
    if len(first) > 170:
        first = first[:167].rsplit(" ", 1)[0].rstrip(",;:") + "…"
    return first


def on_page_content(html, page, **kwargs):
    found = PURPOSE.search(html)
    if found and page.url:
        _summaries[page.url] = summary(found.group(1))
    return html


def on_post_build(config, **kwargs):
    site = Path(config["site_dir"])
    index = site / "search" / "search_index.json"
    if not index.exists():
        return
    data = json.loads(index.read_text(encoding="utf-8"))
    strip_boilerplate(data["docs"])
    titles = {doc["location"]: doc["title"] for doc in data["docs"] if "#" not in doc["location"]}
    intents = json.loads((site / "assets" / "search-intents.json").read_text(encoding="utf-8"))["intents"]
    for need in intents:
        for path, _ in need["results"]:
            if path not in titles:
                print(f"WARNING -  search: assets/search-intents.json points to {path}, which is not a page of the site")
    (site / "assets" / "search-pages.json").write_text(
        json.dumps(titles, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    (site / "assets" / "search-summaries.json").write_text(
        json.dumps(_summaries, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    # ASCII-escaped like the search plugin writes it: servers that omit the charset still decode it.
    index.write_text(json.dumps(data, ensure_ascii=True, separators=(",", ":")), encoding="utf-8")
