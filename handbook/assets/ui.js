/* SPDX-License-Identifier: GPL-3.0-or-later */
/* Copyleft 🄯 2026 ISL and contributors — the search, easy to find and easy to read (the look of the
   Persian handbook's v2 site, without its Persian-only search helpers):
   (1) every [data-isl-search] button (home page) opens the theme's search,
   (2) on wide screens the header box grows in place and the results drop down
       under it (see search.css): Ctrl+K / ⌘K opens it, and five suggestions show before anything is typed,
   (3) the home page's news cards, the news pages' deadline, the header's quick links. */
(function () {
  var SUGGESTIONS = ["Health insurance", "Anmeldung", "Bank account", "SIM card", "Residence permit"];

  function input() { return document.querySelector(".md-search__input"); }

  function openSearch(focusLater) {
    var toggle = document.querySelector("[data-md-toggle=search]");
    var field = input();
    if (!toggle || !field) return;
    toggle.checked = true;
    toggle.dispatchEvent(new Event("change", { bubbles: true }));
    /* focus inside the click handler: iOS only opens the keyboard for focus that follows a tap;
       never with a scroll (the page should not move under the search) */
    if (!focusLater) field.focus({ preventScroll: true });
  }

  function runQuery(text) {
    var field = input();
    openSearch();
    field.value = text;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.focus();
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function siteRoot() { return new URL(window.__md_scope || ".", location.href); }

  function buildPanel() {
    var result = document.querySelector(".md-search-result");
    var output = document.querySelector(".md-search__output");
    var form = document.querySelector(".md-search__form");
    if (!result || !output || !form || document.querySelector(".isl-suggest")) return;

    input().setAttribute("placeholder", "Search the handbook…");

    /* Before anything is typed: a few common searches and the search across both handbooks. */
    var box = el("div", "isl-suggest");
    box.appendChild(el("p", "isl-suggest__title", "Popular searches"));
    var chips = el("div", "isl-suggest__chips");
    SUGGESTIONS.forEach(function (text) {
      var b = el("button", "isl-suggest__chip", text);
      b.type = "button";
      b.addEventListener("click", function () { runQuery(text); });
      chips.appendChild(b);
    });
    box.appendChild(chips);
    var more = el("p", "isl-suggest__more");
    var a = el("a", null, "Search the English and Persian handbooks together →");
    a.href = new URL("searcher/", siteRoot()).href;
    more.appendChild(a);
    box.appendChild(more);
    /* Outside .md-search-result: the theme's arrow keys move through every link in there. */
    result.parentNode.insertBefore(box, result);

    /* A sense of the search at work (same as the Persian handbook): while the reader pastes or
       picks a whole phrase, a thin moving bar and three shimmering rows with "Searching…";
       shortly after, the results come in one after another (search.css). Typing letter by
       letter shows the results at once. */
    var loading = el("div", "isl-loading");
    loading.setAttribute("role", "status");
    loading.appendChild(el("p", "isl-loading__label", "Searching…"));
    for (var r = 0; r < 3; r++) {
      var row = el("div", "isl-loading__row");
      row.appendChild(el("span", "isl-loading__line"));
      row.appendChild(el("span", "isl-loading__line isl-loading__line--short"));
      loading.appendChild(row);
    }
    result.parentNode.insertBefore(loading, result);
    var wrap = result.closest(".md-search__inner") || document.body, timer = null;
    input().addEventListener("input", function (event) {
      clearTimeout(timer); timer = null;
      wrap.classList.remove("isl-searching", "isl-reveal");
      var whole = !event.inputType || /FromPaste|FromDrop|Replacement|FromYank/.test(event.inputType);
      if (!input().value.trim() || !whole) return;
      wrap.classList.add("isl-searching");
      timer = setTimeout(function () {
        timer = null;
        wrap.classList.remove("isl-searching");
        void wrap.offsetWidth;  /* restart the reveal animation */
        wrap.classList.add("isl-reveal");
      }, 1100);
    });
  }

  /* Closing: mark the moment for half a second, so search.css can fold the results up and
     turn the box back softly (the closed state alone can not tell "just closed" from "closed
     when the page loaded"). */
  function softClose() {
    var toggle = document.querySelector("[data-md-toggle=search]");
    if (!toggle) return;
    var timer = null;
    toggle.addEventListener("change", function () {
      clearTimeout(timer);
      if (toggle.checked) { document.body.classList.remove("isl-closing"); return; }
      document.body.classList.add("isl-closing");
      timer = setTimeout(function () { document.body.classList.remove("isl-closing"); }, 420);
    });
  }

  /* (2026-12) The big box on the home page opens the search right where it is, on every
     screen: while open, the header's search box and its results move into the page in place
     of the big box, and go back to the header when the search closes. On phones the page does
     not move: the box itself glides from its place to the top of the screen, where the results
     have the room above the keyboard, and glides back on closing (search.css .isl-glide; the
     box takes the focus at once, in the tap itself, or iPhones do not show the keyboard). */
  function openHere(button) {
    var inner = document.querySelector(".md-header .md-search__inner");
    var toggle = document.querySelector("[data-md-toggle=search]");
    if (!inner || !toggle) { openSearch(); return; }
    var narrow = !window.matchMedia("(min-width: 60em)").matches;
    var home = inner.parentNode, slot = el("div", "isl-search-slot");
    /* the header keeps a look-alike of its closed box meanwhile, so it does not go empty;
       clicking it opens the search in the header as usual */
    var ghost = el("button", "isl-search-ghost");
    ghost.type = "button";
    ghost.tabIndex = -1;
    ghost.setAttribute("aria-hidden", "true");
    ghost.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5-1.5 1.5-5-5v-.79l-.27-.27A6.52 6.52 0 0 1 9.5 16 6.5 6.5 0 0 1 3 9.5 6.5 6.5 0 0 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14 14 12 14 9.5 12 5 9.5 5"/></svg>';
    ghost.appendChild(el("span", "", input().getAttribute("placeholder") || ""));
    /* the field says what the big box said, so the swap from box to field is not seen */
    var field = input(), placeholder = field.getAttribute("placeholder");
    var said = button.querySelector(".isl-search-btn__text");
    if (said) {
      /* the box's own words (it may show a typed word instead, see back()); on phones the
         example («— e.g. “health insurance”…») is hidden, and copied along it cut the text off */
      if (!button.dataset.islSaid) button.dataset.islSaid = said.innerHTML;
      var shown = el("span"); shown.innerHTML = button.dataset.islSaid;
      var hint = shown.querySelector(".isl-search-btn__hint");
      if (hint && window.matchMedia("(max-width: 44.9375em)").matches) shown.removeChild(hint);
      field.setAttribute("placeholder", shown.textContent);
    }
    /* where the box is now, for the glide to the top (12px) and back */
    var GLIDE_TOP = 12;
    function placeGlide(box) {
      var r = box.getBoundingClientRect();
      slot.style.setProperty("--isl-dy", (r.top - GLIDE_TOP) + "px");
      slot.style.setProperty("--isl-l", r.left + "px");
      slot.style.setProperty("--isl-r", (document.documentElement.clientWidth - r.right) + "px");
    }
    /* Phones: the keyboard. Focused where it is now, in the middle of the screen, the field
       made the browser scroll the page up above the keyboard (a jump under the glide, and the
       page stayed there, even after a reload). So the tap focuses a stand-in field that already
       sits where the box ends up, at the top (the keyboard opens, nothing scrolls), and the
       box takes the focus and anything typed meanwhile once it has arrived. The page's place
       is kept and given back on closing, whatever the browser did. */
    var scrolled = window.scrollY, stand = null;
    if (narrow) {
      placeGlide(button);
      document.documentElement.classList.add("isl-glide");
      stand = document.createElement("input");
      stand.className = "isl-stand-in";
      stand.setAttribute("aria-hidden", "true");
      stand.tabIndex = -1;
      document.body.appendChild(stand);
      stand.focus({ preventScroll: true });
    }
    button.parentNode.insertBefore(slot, button.nextSibling);
    slot.appendChild(inner);
    home.appendChild(ghost);
    document.documentElement.classList.add("isl-search-inline");
    void inner.offsetHeight;   /* lay out the closed card first, so opening is one smooth transition */
    openSearch(!!stand);
    if (stand) {
      /* what is typed into the stand-in shows in the box at once */
      var before = field.value;
      var mirror = function () {
        field.value = before + stand.value;
        field.dispatchEvent(new Event("input", { bubbles: true }));
      };
      stand.addEventListener("input", mirror);
      setTimeout(function () {
        stand.removeEventListener("input", mirror);
        if (toggle.checked) {
          field.focus({ preventScroll: true });
          field.setSelectionRange(field.value.length, field.value.length);
        }
        stand.parentNode.removeChild(stand);
      }, 440);
    }
    /* closed with the mouse (click outside): give focus back without the keyboard ring */
    var byPointer = false;
    function pointer() { byPointer = true; }
    document.addEventListener("pointerdown", pointer, true);
    function back() {
      if (toggle.checked) return;
      toggle.removeEventListener("change", back);
      /* the page back where it was before the search (the theme's scroll lock gives back the
         place kept in body.top, so that is set; without the lock, the page is scrolled back) */
      if (document.body.hasAttribute("data-md-scrolllock")) document.body.style.top = -scrolled + "px";
      else if (Math.abs(window.scrollY - scrolled) > 1) window.scrollTo({ top: scrolled, behavior: "instant" });
      /* phones: glide back to where the box is now */
      if (narrow) placeGlide(slot);
      /* the box gets the searched word now, while hidden, so the field and the box show the
         same text the moment they swap */
      if (said) {
        var query = field.value.trim();
        if (query) said.textContent = query; else said.innerHTML = button.dataset.islSaid;
        button.classList.toggle("isl-search-btn--query", !!query);
      }
      /* only after the soft close is over (softClose: .isl-closing for 420 ms): moved back
         earlier, the results folded up a second time in the header box */
      setTimeout(function () {
        if (toggle.checked) { toggle.addEventListener("change", back); return; }
        home.replaceChild(inner, ghost);
        if (placeholder !== null) field.setAttribute("placeholder", placeholder);
        slot.parentNode.removeChild(slot);
        document.documentElement.classList.remove("isl-search-inline", "isl-glide");
        document.removeEventListener("pointerdown", pointer, true);
        button.focus({ preventScroll: true, focusVisible: !byPointer });
      }, 470);
    }
    toggle.addEventListener("change", back);
  }

  /* Home page: the header shows only once the big title and search have scrolled away
     (site.css «Home page header»). Watched on the row under the search box, which is always
     laid out (the box itself is hidden while the search is open in its place). */
  function homeBar() {
    var mark = document.querySelector(".isl-head__actions");
    if (!mark || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (entries) {
      var e = entries[entries.length - 1];
      document.documentElement.classList.toggle("isl-home-bar", !e.isIntersecting && e.boundingClientRect.top < 0);
    }).observe(mark);
  }


  function init() {
    homeBar();
    if (!input()) return;
    softClose();
    document.querySelectorAll("[data-isl-search]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (document.documentElement.classList.contains("isl-search-inline")) { openSearch(); return; }
        openHere(b);
      });
    });
    buildPanel();
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.code === "KeyK" || e.key === "k" || e.key === "K")) {
        e.preventDefault();
        /* home page (no header there): the big box, scrolled into view first if needed */
        var big = document.querySelector(".isl-head [data-isl-search]");
        if (!big || document.documentElement.classList.contains("isl-search-inline") ||
            document.documentElement.classList.contains("isl-home-bar") ||
            !window.matchMedia("(min-width: 60em)").matches) { openSearch(); return; }
        var r = big.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= window.innerHeight) { openHere(big); return; }
        big.scrollIntoView({ block: "center", behavior: "smooth" });
        setTimeout(function () { openHere(big); }, 450);
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* Home page: a reload opens at the top, with the big title, not where the page last was (the
   browser gives back the last scroll place, which left the search box at the top of the screen
   and the title out of sight). Back and forward still return to where the reader was. */
(function () {
  if (!document.querySelector(".isl-head") || location.hash) return;
  var nav = window.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (!nav || nav.type !== "reload") return;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  var top = function () { window.scrollTo(0, 0); };
  top();
  window.addEventListener("load", function () { top(); requestAnimationFrame(top); });
  /* the next visit restores as usual */
  window.addEventListener("pagehide", function () { history.scrollRestoration = "auto"; });
})();

/* Header: a soft shadow once the page has scrolled (site.css «Header»). */
(function () {
  var header = document.querySelector(".md-header");
  if (!header) return;
  var ticking = false;
  function update() { ticking = false; header.classList.toggle("isl-scrolled", window.scrollY > 4); }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();


/* Phone menu: it fills the screen, so each level gets a close button in its top bar
   (a label for the theme's drawer toggle, next to the bar and not inside it). */
(function () {
  var X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>';
  document.querySelectorAll(".md-nav--primary, .md-nav--primary .md-nav").forEach(function (nav) {
    var title = nav.querySelector(":scope > .md-nav__title");
    if (!title || nav.classList.contains("md-nav--secondary")) return;
    var close = document.createElement("label");
    close.className = "isl-drawer-close";
    close.htmlFor = "__drawer";
    close.title = "Close menu";
    close.setAttribute("aria-label", "Close menu");
    close.tabIndex = 0;
    close.innerHTML = X;
    close.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); close.click(); }
    });
    title.after(close);
  });
  document.addEventListener("keydown", function (e) {
    var drawer = document.getElementById("__drawer");
    if (e.key === "Escape" && drawer && drawer.checked) { drawer.checked = false; drawer.dispatchEvent(new Event("change")); }
  });
})();
/* «News» on the home page: hide items whose `until` has passed since the last build (the whole
   block when none is left) and show «3 days ago» instead of the date for recent ones. */
(function () {
  function news() {
    var now = new Date(), today = now.toISOString().slice(0, 10);
    document.querySelectorAll(".isl-news").forEach(function (box) {
      box.querySelectorAll(".isl-news__card").forEach(function (card) {
        if (card.dataset.until < today && !card.closest(".isl-news__list--old")) card.remove();
      });
      if (!box.querySelector(".isl-news__card")) { box.remove(); return; }
      box.querySelectorAll(".isl-news__when[data-date]").forEach(function (el) {
        var days = Math.floor((now - new Date(el.dataset.date + "T00:00:00")) / 864e5), t;
        if (days < 0 || days > 27) return;
        var weeks = Math.floor(days / 7);
        t = days === 0 ? "today" : days === 1 ? "yesterday" : days < 7 ? days + " days ago" : weeks + (weeks === 1 ? " week ago" : " weeks ago");
        var time = el.querySelector("time");
        if (time) { time.title = time.textContent; time.textContent = t; }
      });
    });
    /* a news page: «57 days left» under the deadline, and the «old news» note once `until` has passed */
    var page = document.querySelector(".isl-newspage");
    if (!page) return;
    var stale = page.querySelector(".isl-stale");
    if (stale && page.dataset.until < today) stale.hidden = false;
    var due = page.querySelector(".isl-due[data-due]");
    if (due) {
      var left = Math.ceil((new Date(due.dataset.due + "T23:59:59") - now) / 864e5);
      due.querySelector(".isl-due__left").textContent = left < 0 ? "deadline has passed" : left === 0 ? "last day today" : left + (left === 1 ? " day left" : " days left");
      if (left < 0) due.classList.add("isl-due--past");
    }
  }
  if (window.document$) document$.subscribe(news); else document.addEventListener("DOMContentLoaded", news);
})();

/* Header quick links: drop news whose `until` passed since the build from the «News» badge, and
   copy the three links to the top of the phone/tablet menu (site.css «Header quick links»). */
(function () {
  function quick() {
    var nav = document.querySelector(".md-header .isl-hnav");
    if (!nav) return;
    var badge = nav.querySelector(".isl-hnav__badge");
    if (badge) {
      var today = new Date().toISOString().slice(0, 10);
      var n = badge.dataset.until.split(" ").filter(function (d) { return d >= today; }).length;
      if (!n) badge.remove();
      else { badge.firstChild.textContent = n; badge.lastChild.textContent = ", " + n + " current"; }
    }
    /* every level of the menu (it opens on the current section's level, not the top one) */
    if (document.querySelector(".isl-dnav")) return;
    document.querySelectorAll(".md-nav--primary[data-md-level] > .md-nav__list, .md-nav--primary .md-nav[data-md-level] > .md-nav__list").forEach(function (list) {
      var copy = nav.cloneNode(true);
      copy.className = "isl-dnav";
      copy.querySelectorAll("[title]").forEach(function (a) { a.removeAttribute("title"); });
      list.before(copy);
    });
  }
  if (window.document$) document$.subscribe(quick); else document.addEventListener("DOMContentLoaded", quick);
})();
