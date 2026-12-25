(function () {
  "use strict";

  var STORE_LANG = "ledger.lang";
  var STORE_THEME = "ledger.theme";
  var lang = "en";
  var chipFilter = "all";
  var query = "";
  var activeStoryId = null;
  var lastFocused = null;
  var toastTimer = null;

  var I18N = {
    en: {
      "utility.live": "Live updates",
      "theme.label.dark": "Switch to dark mode",
      "theme.label.light": "Switch to light mode",
      "menu.label": "Menu",
      "search.placeholder": "Search stories",
      "search.label": "Search stories",
      "subscribe": "Subscribe",
      "breaking.label": "Breaking",
      "cat.world": "World",
      "cat.business": "Business",
      "cat.technology": "Technology",
      "cat.politics": "Politics",
      "nav.world": "World",
      "nav.business": "Business",
      "nav.technology": "Technology",
      "nav.politics": "Politics",
      "nav.latest": "Latest",
      "newsletter.title": "The Daily Brief",
      "newsletter.text": "A morning roundup of the stories that matter, in your inbox.",
      "newsletter.label": "Email address",
      "newsletter.placeholder": "you@example.com",
      "newsletter.button": "Subscribe",
      "newsletter.invalid": "Please enter a valid email address.",
      "newsletter.success": "You are subscribed. Look out for the next brief.",
      "modal.close": "Close dialog",
      "modal.share": "Share",
      "modal.print": "Print",
      "empty": "No stories match your search.",
      "filter.label": "Filter by topic",
      "chip.all": "All",
      "count.stories": "stories",
      "footer.blurb": "An independent demonstration news homepage built with plain HTML, CSS and JavaScript.",
      "footer.follow": "Follow",
      "footer.more": "More",
      "footer.rights": "\u00a9 2026 The Daily Ledger. All rights reserved.",
      "footer.demo": "Demo content only \u2014 these stories are fictional.",
      "share.copied": "Link copied to clipboard"
    },
    bn: {
      "utility.live": "লাইভ আপডেট",
      "theme.label.dark": "ডার্ক মোডে যান",
      "theme.label.light": "লাইট মোডে যান",
      "menu.label": "মেনু",
      "search.placeholder": "গল্প খুঁজুন",
      "search.label": "গল্প খুঁজুন",
      "subscribe": "সাবস্ক্রাইব",
      "breaking.label": "সর্বশেষ",
      "cat.world": "বিশ্ব",
      "cat.business": "ব্যবসা",
      "cat.technology": "প্রযুক্তি",
      "cat.politics": "রাজনীতি",
      "nav.world": "বিশ্ব",
      "nav.business": "ব্যবসা",
      "nav.technology": "প্রযুক্তি",
      "nav.politics": "রাজনীতি",
      "nav.latest": "সবশেষ",
      "newsletter.title": "দৈনিক ব্রিফ",
      "newsletter.text": "আপনার ইনবক্সে গুরুত্বপূর্ণ গল্পের সকালের সারসংক্ষেপ।",
      "newsletter.label": "ইমেইল ঠিকানা",
      "newsletter.placeholder": "you@example.com",
      "newsletter.button": "সাবস্ক্রাইব",
      "newsletter.invalid": "একটি সঠিক ইমেইল ঠিকানা দিন।",
      "newsletter.success": "সাবস্ক্রাইব হয়েছে। পরবর্তী ব্রিফ ইনবক্সে আসবে।",
      "modal.close": "ডায়ালগ বন্ধ করুন",
      "modal.share": "শেয়ার",
      "modal.print": "প্রিন্ট",
      "empty": "আপনার অনুসন্ধানের সাথে মিলে কোনো গল্প নেই।",
      "filter.label": "বিষয় অনুযায়ী ফিল্টার",
      "chip.all": "সব",
      "count.stories": "গল্প",
      "footer.blurb": "সাধারণ HTML, CSS ও JavaScript দিয়ে তৈরি একটি স্বাধীন ডেমো নিউজ হোমপেজ।",
      "footer.follow": "ফলো করুন",
      "footer.more": "আরও",
      "footer.rights": "\u00a9 2026 The Daily Ledger. সর্বস্বত্ব সংরক্ষিত।",
      "footer.demo": "শুধু ডেমো কন্টেন্ট \u2014 এই গল্পগুলো কল্পিত।",
      "share.copied": "লিংক ক্লিপবোর্ডে কপি হয়েছে"
    }
  };

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function storyText(story, field) {
    return story[field + "_" + lang] || story[field + "_en"] || "";
  }

  function categoryLabel(catId) {
    var cat = CATEGORIES.find(function (c) { return c.id === catId; });
    return cat ? (lang === "en" ? cat.label_en : cat.label_bn) : catId;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function cardMarkup(story) {
    return '<button type="button" class="card" data-id="' + story.id + '">' +
      '<div class="media"><img src="' + story.image + '" alt="" loading="lazy"></div>' +
      '<div class="body">' +
        '<span class="badge">' + categoryLabel(story.cat) + '</span>' +
        '<h3>' + escapeHtml(storyText(story, "title")) + '</h3>' +
        '<p class="summary">' + escapeHtml(storyText(story, "summary")) + '</p>' +
        '<p class="card-meta"><span>' + escapeHtml(storyText(story, "byline")) + '</span><span>' + escapeHtml(story.time) + '</span></p>' +
      '</div>' +
    '</button>';
  }

  function miniCardMarkup(story) {
    return '<button type="button" class="mini-card" data-id="' + story.id + '">' +
      '<div class="media"><img src="' + story.image + '" alt="" loading="lazy"></div>' +
      '<div class="body">' +
        '<h3>' + escapeHtml(storyText(story, "title")) + '</h3>' +
        '<p class="card-meta"><span>' + escapeHtml(storyText(story, "byline")) + '</span><span>' + escapeHtml(story.time) + '</span></p>' +
      '</div>' +
    '</button>';
  }

  function heroLeadMarkup(story) {
    return '<div class="media"><img src="' + story.image + '" alt=""></div>' +
      '<span class="badge">' + categoryLabel(story.cat) + '</span>' +
      '<h1>' + escapeHtml(storyText(story, "title")) + '</h1>' +
      '<p>' + escapeHtml(storyText(story, "summary")) + '</p>' +
      '<p class="card-meta"><span>' + escapeHtml(storyText(story, "byline")) + '</span><span>' + escapeHtml(story.time) + '</span></p>';
  }

  function getAllStories() {
    try {
      var custom = JSON.parse(localStorage.getItem("ledger.admin_stories") || "[]");
      return custom.concat(STORIES);
    } catch (e) {
      return STORIES;
    }
  }

  function getAllBreaking() {
    try {
      var custom = JSON.parse(localStorage.getItem("ledger.admin_breaking") || "[]");
      return custom.concat(BREAKING);
    } catch (e) {
      return BREAKING;
    }
  }

  function renderHero() {
    var stories = getAllStories();
    var lead = stories.find(function (s) { return s.cat === "world"; }) || stories[0];
    var side = stories.filter(function (s) { return s.cat === "world"; }).slice(1, 3);
    if (!lead) return;
    document.getElementById("heroLead").innerHTML = heroLeadMarkup(lead);
    document.getElementById("heroSide").innerHTML = side.map(miniCardMarkup).join("");
  }

  function renderCategories() {
    var stories = getAllStories();
    CATEGORIES.forEach(function (cat) {
      var grid = document.getElementById(cat.id + "Grid");
      if (grid) grid.innerHTML = stories.filter(function (s) { return s.cat === cat.id; }).map(cardMarkup).join("");
      var count = document.querySelector('[data-count="' + cat.id + '"]');
      if (count) count.textContent = String(stories.filter(function (s) { return s.cat === cat.id; }).length);
    });
  }

  function renderChips() {
    var chips = document.getElementById("chips");
    if (!chips) return;
    var stories = getAllStories();
    var all = { id: "all", label_en: t("chip.all"), label_bn: t("chip.all") };
    var options = [all].concat(CATEGORIES);
    chips.innerHTML = options.map(function (c) {
      var label = lang === "en" ? c.label_en : c.label_bn;
      var count = c.id === "all" ? stories.length : stories.filter(function (s) { return s.cat === c.id; }).length;
      return '<button type="button" class="chip' + (chipFilter === c.id ? " is-active" : "") + '" data-filter="' + c.id + '" aria-pressed="' + (chipFilter === c.id) + '">' +
        escapeHtml(label) + ' <span>' + count + '</span></button>';
    }).join("");
  }

  function syncChips() {
    document.querySelectorAll("#chips .chip").forEach(function (chip) {
      var active = chip.dataset.filter === chipFilter;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  }

  function renderLatest() {
    var grid = document.getElementById("latestGrid");
    if (!grid) return;
    var needle = query.trim().toLowerCase();
    var items = getAllStories().filter(function (s) {
      if (chipFilter !== "all" && s.cat !== chipFilter) return false;
      if (!needle) return true;
      var haystack = [storyText(s, "title"), storyText(s, "summary"), storyText(s, "byline")].join(" ").toLowerCase();
      return haystack.indexOf(needle) !== -1;
    });
    grid.innerHTML = items.map(cardMarkup).join("");
    grid.hidden = items.length === 0;
    var empty = document.getElementById("emptyState");
    if (empty) empty.hidden = items.length > 0;
  }

  function renderTicker() {
    var track = document.getElementById("tickTrack");
    if (!track) return;
    var items = getAllBreaking().map(function (b) { return lang === "en" ? b.en : b.bn; });
    track.innerHTML = items.concat(items).map(function (text) {
      return "<span>" + escapeHtml(text) + "</span>";
    }).join("");
  }

  function fillStory(story) {
    var cat = CATEGORIES.find(function (c) { return c.id === story.cat; });
    document.getElementById("modalBadge").textContent = cat ? (lang === "en" ? cat.label_en : cat.label_bn) : "";
    var image = document.getElementById("modalImage");
    image.src = story.image;
    image.alt = storyText(story, "title");
    document.getElementById("modalTitle").textContent = storyText(story, "title");
    document.getElementById("modalMeta").innerHTML = "<span>" + escapeHtml(storyText(story, "byline")) + "</span><span>" + escapeHtml(story.time) + "</span>";
    document.getElementById("modalBody").innerHTML = storyText(story, "body").map(function (p) {
      return "<p>" + escapeHtml(p) + "</p>";
    }).join("");
  }

  function openModal(id, focusSelector) {
    var modal = document.getElementById(id);
    if (!modal || !modal.hidden) return;
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var target = (focusSelector && modal.querySelector(focusSelector)) || modal.querySelector(".modal-close");
    if (target) target.focus();
  }

  function closeModal(id) {
    var modal = document.getElementById(id);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (!document.querySelector(".modal:not([hidden])")) document.body.classList.remove("modal-open");
    if (id === "articleModal") activeStoryId = null;
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function openArticle(id) {
    var story = getAllStories().find(function (s) { return s.id === id; });
    if (!story) return;
    activeStoryId = id;
    fillStory(story);
    openModal("articleModal");
  }

  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-visible"); }, 2800);
  }

  function shareArticle() {
    if (!activeStoryId) return;
    var story = STORIES.find(function (s) { return s.id === activeStoryId; });
    if (!story) return;
    var url = location.href.split("#")[0] + "#story-" + story.id;
    var shareData = { title: storyText(story, "title"), url: url };
    if (navigator.share) {
      navigator.share(shareData).catch(function (err) {
        if (err && err.name === "AbortError") return;
        copyLink(url);
      });
      return;
    }
    copyLink(url);
  }

  function copyLink(url) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast(t("share.copied"));
      }).catch(function () {
        showToast(url);
      });
      return;
    }
    showToast(url);
  }

  function applyTheme() {
    var saved = localStorage.getItem(STORE_THEME);
    var theme = saved || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    var btn = document.getElementById("themeToggle");
    if (btn) btn.setAttribute("aria-label", t("theme.label." + (theme === "dark" ? "light" : "dark")));
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-t"));
    });
    document.querySelectorAll("[data-t-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-t-aria")));
    });
    document.querySelectorAll("[data-t-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-t-placeholder")));
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    renderTicker();
    renderHero();
    renderChips();
    renderCategories();
    renderLatest();
    if (activeStoryId) {
      var story = STORIES.find(function (s) { return s.id === activeStoryId; });
      if (story) fillStory(story);
    }
  }

  function openFromHash() {
    var match = location.hash.match(/^#story-(.+)$/);
    if (match) openArticle(match[1]);
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.dataset.lang === lang) return;
        lang = btn.dataset.lang;
        localStorage.setItem(STORE_LANG, lang);
        applyLanguage();
      });
    });

    document.getElementById("themeToggle").addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(STORE_THEME, next);
      var btn = document.getElementById("themeToggle");
      if (btn) btn.setAttribute("aria-label", t("theme.label." + (next === "dark" ? "light" : "dark")));
    });

    document.getElementById("menuToggle").addEventListener("click", function () {
      var nav = document.getElementById("mainNav");
      var open = nav.classList.toggle("is-open");
      this.setAttribute("aria-expanded", String(open));
    });

    document.getElementById("mainNav").addEventListener("click", function (e) {
      if (!e.target.closest("a")) return;
      this.classList.remove("is-open");
      document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
    });

    document.getElementById("searchInput").addEventListener("input", function () {
      query = this.value;
      renderLatest();
    });

    document.getElementById("searchForm").addEventListener("submit", function (e) {
      e.preventDefault();
      query = document.getElementById("searchInput").value;
      renderLatest();
      document.getElementById("latest").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.getElementById("chips").addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      chipFilter = chip.dataset.filter;
      syncChips();
      renderLatest();
    });

    document.getElementById("newsletterForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("newsletterEmail");
      var note = document.getElementById("formNote");
      var value = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        note.classList.add("is-error");
        note.textContent = t("newsletter.invalid");
        input.focus();
        return;
      }
      note.classList.remove("is-error");
      note.textContent = "";
      this.reset();
      closeModal("newsletterModal");
      showToast(t("newsletter.success"));
    });

    document.querySelectorAll(".js-subscribe").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openModal("newsletterModal", "#newsletterEmail");
      });
    });

    document.addEventListener("click", function (e) {
      var closer = e.target.closest("[data-close]");
      if (closer) { closeModal(closer.getAttribute("data-close")); return; }
      var card = e.target.closest("[data-id]");
      if (card) { openArticle(card.dataset.id); return; }
      if (e.target.closest("#shareBtn")) { shareArticle(); return; }
      if (e.target.closest("#printBtn")) { window.print(); return; }
    });

    document.addEventListener("keydown", function (e) {
      var modal = document.querySelector(".modal:not([hidden])");
      if (!modal) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal(modal.id);
        return;
      }
      if (e.key !== "Tab") return;
      var focusables = modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("hashchange", openFromHash);
  }

  function init() {
    lang = localStorage.getItem(STORE_LANG) === "bn" ? "bn" : "en";
    applyTheme();
    bindEvents();
    applyLanguage();
    openFromHash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();