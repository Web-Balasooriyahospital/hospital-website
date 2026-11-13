// Multi-language engine for the Balasooriya Hospital site.
//
// How this works, and why:
//
// English lives in the HTML itself. It is not stored in a dictionary here.
// That means the page reads correctly with JavaScript disabled, with this
// file missing, or if it throws — the visitor sees English rather than a page
// of blank elements or raw translation keys. For a hospital site that carries
// emergency phone numbers, silent failure has to leave the content readable.
//
// Every other language is applied on top by swapping textContent. The
// original English is captured from the DOM the first time a language switch
// happens, so switching back needs no second dictionary and the two can never
// drift apart.
//
// WEEK 19 REWRITE. This file used to carry the Sinhala dictionary inline and
// decide what to do from `var toSinhala = lang === 'si'`. That worked for two
// languages and could not be extended to a third without touching every
// branch. It is now a registry: a dictionary announces itself, and the engine
// knows nothing about which languages exist. Sinhala moved to js/i18n-si.js
// and Tamil arrived as js/i18n-ta.js, one file per translator, so a reviewer
// can be handed their own language without reading anyone else's.
//
// THE FALLBACK CHAIN IS THE IMPORTANT PART. A key missing from a dictionary
// falls back to the English in the HTML. Never to another language — showing
// a Tamil speaker Sinhala is worse than showing them English — and never to
// a raw key. This is what makes it safe to ship a half-finished translation,
// so it must survive any future change to this file.
//
// TRANSLATION REVIEW: the dictionaries were written by a developer, not a
// certified medical translator. Department and specialty names especially
// need checking by clinical staff who speak the language before launch — a
// mistranslated department name can send a patient to the wrong place.

(function () {
  'use strict';

  var STORAGE_KEY = 'preferredLang';

  // English is the language in the markup. It needs no dictionary and is
  // always available, so it is the floor everything else falls back to.
  var BASE = 'en';

  // code -> { strings: {...} }
  var languages = {};

  // Dictionaries are loaded as separate <script> tags and there is no
  // guarantee they run before or after this file. Rather than depend on the
  // order of script tags across fourteen pages, a dictionary pushes itself
  // onto a plain array on window, and this engine drains whatever is there
  // and accepts anything that arrives afterwards. Getting the order wrong in
  // one page's markup then costs nothing.
  function register(code, strings) {
    if (!code || code === BASE || !strings) return;
    languages[code] = { strings: strings };
    syncButtons();
    // A dictionary that lands after the engine has already applied a
    // language is only useful if the page is re-rendered.
    if (current === code) applyLanguage(code);
  }

  function drainQueue() {
    var queue = window.hospitalI18nDicts;
    if (!Array.isArray(queue)) return;
    queue.forEach(function (entry) {
      if (entry) register(entry.code, entry.strings);
    });
    // Replace the array with one that registers on push, so a late script
    // tag behaves the same as an early one.
    window.hospitalI18nDicts = {
      push: function (entry) {
        if (entry) register(entry.code, entry.strings);
        return 0;
      }
    };
  }

  function available(code) {
    return code === BASE || Object.prototype.hasOwnProperty.call(languages, code);
  }

  // Original English text, captured from the DOM on first switch.
  var originals = new Map();
  var current = BASE;

  function originalFor(el, kind) {
    if (!originals.has(el)) originals.set(el, {});
    var store = originals.get(el);
    if (!(kind in store)) {
      store[kind] = kind === 'text' ? el.textContent : el.getAttribute(kind);
    }
    return store[kind];
  }

  // The single place a translation is looked up. Returns null when there is
  // no translation, which every caller reads as "use the English".
  function translate(code, key) {
    var lang = languages[code];
    if (!lang) return null;
    var value = lang.strings[key];
    return (typeof value === 'string' && value) ? value : null;
  }

  function applyLanguage(code) {
    if (!available(code)) code = BASE;
    current = code;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var english = originalFor(el, 'text');
      var translated = translate(code, key);
      // No translation yet, or back to English — the English from the markup
      // is always the fallback. Never a raw key, never another language.
      el.textContent = translated !== null ? translated : english;
    });

    // Attributes: data-i18n-attr="placeholder:key,aria-label:otherKey"
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length !== 2) return;
        var attr = parts[0].trim();
        var key = parts[1].trim();
        var english = originalFor(el, attr);
        var translated = translate(code, key);
        if (translated !== null) {
          el.setAttribute(attr, translated);
        } else if (english !== null) {
          el.setAttribute(attr, english);
        }
      });
    });

    // Screen readers and hyphenation depend on this being right.
    var root = document.documentElement;
    root.setAttribute('lang', code);

    // One class per language for the font stack and line-height overrides.
    // Sinhala and Tamil both need a taller line than Latin. Remove every
    // language class before adding the current one, so switching twice does
    // not leave two of them on the element.
    Object.keys(languages).forEach(function (other) {
      root.classList.remove('lang-' + other);
    });
    if (code !== BASE) root.classList.add('lang-' + code);

    syncButtons();

    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch (e) {
      // Private browsing, or site data blocked. The choice simply will not
      // survive the next page load; the current page is still translated.
    }

    // Pages that build their content from data.js (doctor and department
    // profiles) cannot be translated by swapping textContent on existing
    // elements, because their text was written by script after load. They
    // listen for this and re-render instead.
    document.dispatchEvent(new CustomEvent('languagechange', {
      detail: { lang: code }
    }));
  }

  // Two explicit buttons rather than one toggle: the visitor picks the
  // language they want by name instead of working out what a single button
  // would switch them to. aria-pressed tells a screen reader which one is
  // currently active.
  //
  // A button whose dictionary never loaded is hidden rather than left to do
  // nothing when pressed. The markup can therefore offer a language before
  // its dictionary exists, and the button appears when the content does.
  function syncButtons() {
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      var code = b.getAttribute('data-lang');
      var usable = available(code);
      b.hidden = !usable;
      var isActive = usable && code === current;
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-pressed', String(isActive));
    });
  }

  function storedLanguage() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function init() {
    drainQueue();

    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        applyLanguage(b.getAttribute('data-lang'));
      });
    });

    var stored = storedLanguage();
    if (stored && stored !== BASE && available(stored)) {
      applyLanguage(stored);
    } else {
      // Nothing stored, English, or a stored language whose dictionary is no
      // longer there: leave the served HTML alone so the first paint needs no
      // JavaScript. Still mark which button is active.
      current = BASE;
      syncButtons();
    }
  }

  // For text that scripts build rather than text that sits in the markup.
  //
  // Elements with data-i18n carry their English in the HTML, which is the
  // fallback. A string created in JavaScript has no such anchor, so the
  // English is passed in at the call site and the key is looked up against
  // it. Before this existed, every such string was a hand-written
  // `lang === 'si' ? sinhala : english` ternary, which is why none of them
  // ever showed Tamil.
  //
  // Call it with a literal key - tools/check-i18n.js reads these call sites
  // to work out which keys the site actually uses.
  window.i18nText = function (key, english) {
    var translated = translate(current, key);
    return translated !== null ? translated : english;
  };

  // Exposed for the dictionaries, for the pages that re-render on a language
  // change, and for tools/check-i18n.js.
  window.hospitalI18n = {
    register: register,
    apply: applyLanguage,
    translate: translate,
    base: BASE,
    get current() { return current; },
    get languages() { return Object.keys(languages).concat([BASE]).sort(); },
    get dictionaries() { return languages; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
