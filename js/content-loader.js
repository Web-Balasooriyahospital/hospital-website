// Loads the CMS-owned content files, falling back to the records bundled in
// the JS data files.
//
// Why both exist. The CMS writes content/news.json and content/vacancies.json,
// and those are the files hospital staff now edit — so the site has to read
// them, or an edit made in the editor would never appear. But a fetch can
// fail: the file could be mid-deploy, the network could drop, or someone
// could save malformed JSON through an API rather than the editor. When that
// happens the page falls back to the records in news-data.js and
// careers-data.js, which ship with the page and cannot fail to load.
//
// The consequence is worth being clear about: after a CMS edit, the bundled
// copy is stale. It is a floor, not a mirror — it keeps the page showing
// something sensible instead of an empty section, and the note below each
// listing tells a reader when they are looking at it.

(function () {
  'use strict';

  const SOURCES = [
    { url: 'content/news.json',      global: 'NEWS',      name: 'news' },
    { url: 'content/vacancies.json', global: 'VACANCIES', name: 'vacancies' }
  ];

  // Reject anything that parses but is not the shape the page expects, rather
  // than letting a half-empty array through and rendering a broken listing.
  function usable(payload, name) {
    if (!payload || !Array.isArray(payload.items) || !payload.items.length) {
      console.warn('[content] %s file has no usable items; keeping bundled copy', name);
      return false;
    }
    if (payload.items.some((item) => !item || typeof item.id !== 'string' || !item.id)) {
      console.warn('[content] %s file has an entry without an id; keeping bundled copy', name);
      return false;
    }
    return true;
  }

  async function load(source) {
    try {
      const res = await fetch(source.url, { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const payload = await res.json();
      if (!usable(payload, source.name)) return false;

      // Replace the array contents in place. The data files declare these
      // with const, so the binding cannot be reassigned — but the array it
      // points at can be emptied and refilled, and every page already holds
      // a reference to that same array.
      const target = window[source.global];
      if (!Array.isArray(target)) return false;
      target.length = 0;
      payload.items.forEach((item) => target.push(item));
      return true;
    } catch (err) {
      console.warn('[content] could not load %s (%s); using the bundled copy',
                   source.url, err.message);
      return false;
    }
  }

  async function init() {
    const results = await Promise.all(SOURCES.map(load));
    const fellBack = SOURCES.filter((s, i) => !results[i] && window[s.global]);

    // Tell the page the content is ready either way, so listings render once
    // rather than drawing the bundled copy and then flashing to the live one.
    document.dispatchEvent(new CustomEvent('contentready', {
      detail: { fellBack: fellBack.map((s) => s.name) }
    }));

    if (fellBack.length) {
      document.querySelectorAll('[data-content-fallback]').forEach((el) => {
        el.hidden = false;
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
