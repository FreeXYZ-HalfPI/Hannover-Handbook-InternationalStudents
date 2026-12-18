/* SPDX-License-Identifier: GPL-3.0-or-later */
/* Copyleft 🄯 2026 ISL and contributors — the search answers a need, not only a word:
   typing "sick", "flat" or "tax" shows the pages that answer it first (assets/search-intents.json),
   each with one line written for that need, and ordinary page results get a one-line
   description (assets/search-summaries.json, built from each page's Purpose section by
   tools/search_hooks.py). */
(function () {
  var intents = [], summaries = {}, titles = {};
  var MAX_INTENT = 3;

  function siteRoot() { return new URL(window.__md_scope || ".", location.href); }
  function squash(text) { return String(text || "").toLowerCase().replace(/[\s\-_.'’]+/g, ""); }
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function load(name, done) {
    fetch(new URL("assets/" + name, siteRoot()).href)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) { if (data) done(data); })
      .catch(function () {});
  }

  /* An exact match of what was typed wins; a longer typed word that starts a need word (min. 3
     letters) is "still typing". */
  function matchIntent(typed) {
    var a = squash(typed);
    if (a.length < 2) return null;
    var i, n;
    for (i = 0; i < intents.length; i++) {
      if (intents[i].words.some(function (w) { return squash(w) === a; })) return intents[i];
    }
    if (a.length < 3) return null;
    for (n = 0; n < intents.length; n++) {
      if (intents[n].words.some(function (w) { return squash(w).indexOf(a) === 0; })) return intents[n];
    }
    return null;
  }

  function keyOf(href) {
    return new URL(href, location.href).pathname.slice(siteRoot().pathname.length).split("#")[0];
  }

  function intentItem(result, rank) {
    var item = el("li", "md-search-result__item");
    item.dataset.islIntent = "1";
    var link = el("a", "md-search-result__link isl-hit");
    link.href = new URL(result[0], siteRoot()).href;
    link.tabIndex = -1;
    var text = el("span", "isl-hit__text");
    text.appendChild(el("span", "isl-hit__title", titles[result[0]] || result[0]));
    text.appendChild(el("span", "isl-hit__summary", result[1]));
    link.appendChild(text);
    item.appendChild(link);
    return item;
  }

  function tidy(list) {
    if (!intents.length) return; /* not loaded yet: tidy() runs again when it is */
    var field = document.querySelector(".md-search__input");
    var typed = ((field && field.value) || "").trim();
    var taken = [];
    if (list.dataset.islIntentFor !== typed || !list.querySelector(":scope > [data-isl-intent]")) {
      list.querySelectorAll(":scope > [data-isl-intent]").forEach(function (n) { n.remove(); });
      list.dataset.islIntentFor = typed;
      var intent = matchIntent(typed);
      if (intent) {
        var first = list.firstChild;
        intent.results.slice(0, MAX_INTENT).forEach(function (result, i) {
          list.insertBefore(intentItem(result, i), first);
        });
      }
    }
    list.querySelectorAll(":scope > [data-isl-intent] a").forEach(function (a) { taken.push(keyOf(a.getAttribute("href"))); });
    list.querySelectorAll(":scope > .md-search-result__item:not([data-isl-intent])").forEach(function (item) {
      var link = item.querySelector("a.md-search-result__link");
      if (!link) return;
      var key = keyOf(link.getAttribute("href"));
      /* a page already shown for the need is not repeated */
      if (taken.indexOf(key) >= 0) { item.remove(); return; }
      var article = item.querySelector("article");
      if (article && summaries[key] && !article.querySelector(".isl-hit__summary") && !article.querySelector(".md-search-result__teaser")) {
        article.appendChild(el("p", "isl-hit__summary", summaries[key]));
      }
    });
  }

  var started = false;
  function init() {
    var box = document.querySelector(".md-search__output");
    if (!box || started) return;
    started = true;
    function again() {
      var list = box.querySelector(".md-search-result__list");
      if (list) tidy(list);
    }
    load("search-intents.json", function (d) { intents = d.intents || []; again(); });
    load("search-summaries.json", function (d) { summaries = d; again(); });
    load("search-pages.json", function (d) { titles = d; again(); });
    var busy = false;
    new MutationObserver(function () {
      if (busy) return;
      var list = box.querySelector(".md-search-result__list");
      if (!list) return;
      busy = true;
      try { tidy(list); } finally { setTimeout(function () { busy = false; }, 0); }
    }).observe(box, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
