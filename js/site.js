/* Aeternis Energy Capital — site behaviour: i18n, language menu, nav, config rendering, demo form. */
(function () {
  "use strict";
  var CFG = window.AETC_CONFIG;
  var STORE_KEY = "aetc.lang";
  var dict = {};
  var current = CFG.defaultLang;
  window.AETC_I18N = window.AETC_I18N || {};

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function langMeta(code) {
    for (var i = 0; i < CFG.languages.length; i++) if (CFG.languages[i].code === code) return CFG.languages[i];
    return CFG.languages[0];
  }
  function t(key) { return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (window.AETC_I18N.en && window.AETC_I18N.en[key]) || ""; }

  /* ---------- language loading ---------- */
  function loadLang(code, cb) {
    if (window.AETC_I18N[code]) { cb(); return; }
    var s = document.createElement("script");
    s.src = (document.documentElement.getAttribute("data-root") || "") + "i18n/" + code + ".js";
    s.onload = cb;
    s.onerror = function () { console.warn("Language file missing: " + code); cb(); };
    document.head.appendChild(s);
  }

  function applyLang(code) {
    var meta = langMeta(code);
    code = meta.code;
    dict = window.AETC_I18N[code] || window.AETC_I18N.en || {};
    current = code;
    document.documentElement.lang = code;
    document.documentElement.dir = meta.dir || "ltr";
    try { localStorage.setItem(STORE_KEY, code); } catch (e) {}

    $$("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = t(key);
      if (val === "" && key !== "brand.cn") return;
      if (el.hasAttribute("data-i18n-attr")) {
        el.setAttribute(el.getAttribute("data-i18n-attr"), val);
      } else {
        el.innerHTML = val;
      }
    });
    var page = document.body.getAttribute("data-page");
    if (page) {
      var title = t(page + ".meta.title");
      if (title) document.title = title;
      var desc = t(page + ".meta.desc");
      var md = $('meta[name="description"]');
      if (desc && md) md.setAttribute("content", desc);
    }
    renderConfig();
    $$("[data-lang-current]").forEach(function (el) { el.textContent = meta.native; });
    $$("[data-lang-option]").forEach(function (b) {
      var on = b.getAttribute("data-lang-option") === code;
      b.setAttribute("aria-current", on ? "true" : "false");
    });
    document.dispatchEvent(new CustomEvent("aetc:lang", { detail: { lang: code } }));
  }

  function setLang(code) {
    loadLang(code, function () { applyLang(code); });
  }

  /* ---------- config-driven content ---------- */
  function renderConfig() {
    // Project status
    $$("[data-project-status]").forEach(function (el) {
      var id = el.getAttribute("data-project-status");
      var p = CFG.projects[id];
      if (!p) return;
      el.textContent = t("status." + p.status) || p.status;
      el.setAttribute("data-status", p.status);
    });
    // WhatsApp
    var wa = CFG.contact.whatsapp;
    $$("[data-whatsapp]").forEach(function (el) {
      var mode = el.getAttribute("data-whatsapp");
      if (wa) {
        if (mode === "link") {
          el.setAttribute("href", "https://wa.me/" + wa.replace(/[^0-9]/g, ""));
          el.removeAttribute("aria-disabled");
          el.textContent = t("contact.wa.open");
        } else { el.textContent = wa; }
      } else {
        if (mode === "link") {
          el.removeAttribute("href");
          el.setAttribute("aria-disabled", "true");
          el.textContent = t("footer.tbc");
        } else { el.textContent = t("footer.tbc"); }
      }
    });
    $$("[data-email]").forEach(function (el) {
      var em = CFG.contact.email;
      if (em) { el.innerHTML = '<a href="mailto:' + em + '">' + em + "</a>"; }
      else { el.textContent = t("contact.email.tbc"); }
    });
    $$("[data-office]").forEach(function (el) {
      el.textContent = CFG.contact.office || t("contact.office.tbc");
    });
  }

  /* ---------- language menu ---------- */
  function buildLangMenu() {
    var wrap = $("[data-lang-menu]");
    if (!wrap) return;
    var btn = $("[data-lang-toggle]", wrap);
    var list = $("[data-lang-list]", wrap);
    list.innerHTML = "";
    CFG.languages.forEach(function (l) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "menuitemradio");
      b.setAttribute("data-lang-option", l.code);
      b.setAttribute("lang", l.code);
      b.setAttribute("dir", l.dir || "ltr");
      b.textContent = l.native;
      b.addEventListener("click", function () { setLang(l.code); close(); btn.focus(); });
      li.appendChild(b);
      list.appendChild(li);
    });
    function open() { wrap.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); var f = $("[data-lang-option]", list); if (f) f.focus(); }
    function close() { wrap.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function () { wrap.classList.contains("is-open") ? close() : open(); });
    wrap.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { close(); btn.focus(); }
      var items = $$("[data-lang-option]", list);
      var i = items.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && i > -1) { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      if (e.key === "ArrowUp" && i > -1) { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(); });
  }

  /* ---------- mobile navigation ---------- */
  function buildNav() {
    var btn = $("[data-nav-toggle]");
    var nav = $("[data-nav]");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        document.body.classList.remove("nav-open"); btn.setAttribute("aria-expanded", "false"); btn.focus();
      }
    });
    var page = document.body.getAttribute("data-page");
    $$("a[data-nav-key]", nav).forEach(function (a) {
      if (a.getAttribute("data-nav-key") === page || (page === "tp" && a.getAttribute("data-nav-key") === "projects")) a.setAttribute("aria-current", "page");
    });
  }

  /* ---------- demo request form (no submission) ---------- */
  function buildForm() {
    var form = $("[data-demo-form]");
    if (!form) return;
    var result = $("[data-demo-result]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      result.hidden = false;
      result.focus();
    });
    // Pre-select role from hash (#request-investor etc.)
    function fromHash() {
      var m = /role=(investor|owner|other)/.exec(location.hash);
      if (m) { var r = $('input[name="role"][value="' + m[1] + '"]', form); if (r) r.checked = true; }
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
  }

  /* ---------- init ---------- */
  function initialLang() {
    var saved = null;
    try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
    if (saved && langMeta(saved).code === saved) return saved;
    var nav = (navigator.languages || [navigator.language || "en"]);
    for (var i = 0; i < nav.length; i++) {
      var n = nav[i];
      if (/^zh/i.test(n)) return (/TW|HK|MO|Hant/i.test(n)) ? "zh-TW" : "zh-CN";
      var base = n.split("-")[0].toLowerCase();
      for (var j = 0; j < CFG.languages.length; j++) if (CFG.languages[j].code === base) return base;
    }
    return CFG.defaultLang;
  }

  function applyMode() {
    var prod = CFG.mode === "production";
    $$(prod ? "[data-preview-only]" : "[data-production-only]").forEach(function (el) { el.parentNode.removeChild(el); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyMode();
    buildLangMenu();
    buildNav();
    buildForm();
    var first = initialLang();
    loadLang("en", function () { setLang(first); });
  });

  window.AETC = { setLang: setLang, t: t, get lang() { return current; } };
})();
