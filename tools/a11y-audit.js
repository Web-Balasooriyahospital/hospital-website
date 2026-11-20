// Accessibility audit, run in a browser against a loaded page.
//
// Week 21. The site has never had an accessibility pass. This is the
// mechanical half of one — the part a script can judge — so that the time
// spent by hand goes on the things it cannot.
//
// WHY THIS RUNS IN A BROWSER rather than over the HTML files. Half of these
// checks need layout and computed styles: whether a focus ring is actually
// visible, what colour text ends up against what background, how large a
// tap target really is. Parsing the markup cannot answer any of those, and
// a check that silently cannot see a problem is worse than no check.
//
// WHAT IT CANNOT JUDGE, and which still needs a person:
//   - whether alt text describes the image usefully, or just names the file
//   - whether the reading order makes sense
//   - whether an error message explains how to fix the problem
//   - whether the language is clear to someone anxious or in pain
// Those are in docs/ACCESSIBILITY_PASS.md.
//
// Usage: load it on the page and call a11yAudit(). Returns an array of
// findings, each with a level: 'fail' breaks a page for somebody; 'warn'
// is worth a look; 'review' is something this cannot measure and a person
// has to judge.

(function () {
  'use strict';

  function text(el) {
    return (el.textContent || '').replace(/\s+/g, ' ').trim();
  }

  // Accessible name, near enough for the elements this site uses.
  function accessibleName(el) {
    var label = el.getAttribute('aria-label');
    if (label && label.trim()) return label.trim();
    var ref = el.getAttribute('aria-labelledby');
    if (ref) {
      var target = document.getElementById(ref.split(/\s+/)[0]);
      if (target) return text(target);
    }
    if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
      if (el.id) {
        var lab = document.querySelector('label[for="' + CSS.escape(el.id) + '"]');
        if (lab) return text(lab);
      }
      if (el.closest('label')) return text(el.closest('label'));
      return '';
    }
    var own = text(el);
    if (own) return own;
    var img = el.querySelector('img[alt]');
    if (img && img.alt.trim()) return img.alt.trim();
    var title = el.getAttribute('title');
    return (title && title.trim()) ? title.trim() : '';
  }

  // --- contrast -------------------------------------------------------
  function parseColour(value) {
    var m = /rgba?\(([^)]+)\)/.exec(value || '');
    if (!m) return null;
    var parts = m[1].split(',').map(function (p) { return parseFloat(p); });
    return { r: parts[0], g: parts[1], b: parts[2],
             a: parts.length > 3 ? parts[3] : 1 };
  }

  function channel(c) {
    var s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  }

  function luminance(c) {
    return 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);
  }

  function ratio(fg, bg) {
    var a = luminance(fg) + 0.05, b = luminance(bg) + 0.05;
    return a > b ? a / b : b / a;
  }

  // Walk up for the first ancestor that actually paints a background.
  //
  // If that ancestor paints a background IMAGE - a photograph, or a CSS
  // gradient, which counts as one - this cannot say what colour is behind
  // the text, because it varies pixel by pixel. It reports that instead of
  // guessing.
  //
  // The first version did guess: it skipped past the image to the next
  // opaque colour, which on this site meant reading the hero's pale
  // fallback colour and announcing 1.14:1 behind white text. Fourteen of
  // the sixteen contrast failures in the first run were that bug - the page
  // banners are white on solid brand blue at 6.6:1 and were never in any
  // trouble. A checker that reports failures which are not real gets
  // ignored, including on the two that were real.
  //
  // Semi-transparent backgrounds are composited over whatever is behind
  // them rather than discarded. Discarding them produced a second false
  // failure: the language buttons animate their background over 0.2s, and
  // an audit that ran mid-transition saw 89% opacity, threw it away, read
  // the white page behind it and reported 1.15:1 on a button that is
  // actually white on brand blue at 6.6:1.
  function effectiveBackground(el) {
    var layers = [];
    var node = el;
    while (node && node !== document.documentElement) {
      var cs = getComputedStyle(node);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return null;
      var bg = parseColour(cs.backgroundColor);
      if (bg && bg.a > 0) {
        if (bg.a >= 0.999) {
          return composite(layers, bg);
        }
        layers.push(bg);
      }
      node = node.parentElement;
    }
    return composite(layers, { r: 255, g: 255, b: 255, a: 1 });
  }

  // Paint the collected translucent layers back down onto the opaque one.
  function composite(layers, base) {
    var out = base;
    for (var i = layers.length - 1; i >= 0; i--) {
      var top = layers[i];
      out = {
        r: top.r * top.a + out.r * (1 - top.a),
        g: top.g * top.a + out.g * (1 - top.a),
        b: top.b * top.a + out.b * (1 - top.a),
        a: 1
      };
    }
    return out;
  }

  function visible(el) {
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  function a11yAudit() {
    var out = [];
    function add(level, rule, detail, where) {
      out.push({ level: level, rule: rule, detail: detail, where: where || '' });
    }
    function describe(el) {
      var id = el.id ? '#' + el.id : '';
      var cls = (el.className && typeof el.className === 'string')
        ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
      return el.tagName.toLowerCase() + id + cls;
    }

    // 1. language
    var lang = document.documentElement.getAttribute('lang');
    if (!lang) add('fail', 'html-lang', 'no lang attribute — a screen reader guesses the pronunciation');

    // 2. one h1, and no skipped heading levels
    var headings = [].slice.call(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).filter(visible);
    var h1s = headings.filter(function (h) { return h.tagName === 'H1'; });
    if (h1s.length === 0) add('fail', 'heading-h1', 'page has no visible h1');
    if (h1s.length > 1) add('warn', 'heading-h1', h1s.length + ' h1 elements on one page');
    var previous = 0;
    headings.forEach(function (h) {
      var level = parseInt(h.tagName.slice(1), 10);
      if (previous && level > previous + 1) {
        add('warn', 'heading-order',
            'h' + previous + ' is followed by h' + level + ' — a level is skipped',
            text(h).slice(0, 50));
      }
      previous = level;
    });

    // 3. images
    [].slice.call(document.images).forEach(function (img) {
      if (!img.hasAttribute('alt')) {
        add('fail', 'img-alt', 'image has no alt attribute',
            img.getAttribute('src') || describe(img));
      }
    });

    // 4. form controls need a name
    [].slice.call(document.querySelectorAll('input, select, textarea')).forEach(function (el) {
      if (el.type === 'hidden') return;
      if (!visible(el)) return;
      if (!accessibleName(el)) {
        add('fail', 'control-name', 'form control has no label', describe(el));
      }
    });

    // 5. buttons and links need a name
    [].slice.call(document.querySelectorAll('a[href], button')).forEach(function (el) {
      if (!visible(el)) return;
      if (!accessibleName(el)) {
        add('fail', 'interactive-name',
            el.tagName.toLowerCase() + ' has no text a screen reader can read',
            describe(el));
      }
    });

    // 6. duplicate ids break every aria reference that points at one
    var seen = {};
    [].slice.call(document.querySelectorAll('[id]')).forEach(function (el) {
      if (seen[el.id]) add('fail', 'duplicate-id', 'id "' + el.id + '" is used more than once');
      seen[el.id] = true;
    });

    // 7. aria references that point nowhere
    ['aria-labelledby', 'aria-describedby', 'aria-controls'].forEach(function (attr) {
      [].slice.call(document.querySelectorAll('[' + attr + ']')).forEach(function (el) {
        el.getAttribute(attr).split(/\s+/).forEach(function (id) {
          if (id && !document.getElementById(id)) {
            add('fail', 'aria-reference',
                attr + '="' + id + '" points at an element that does not exist',
                describe(el));
          }
        });
      });
    });

    // 8. landmarks
    if (!document.querySelector('main, [role="main"]')) {
      add('warn', 'landmark-main', 'no <main> — "skip to content" has nothing to target');
    }

    // 9. a skip link, and whether it goes anywhere.
    //
    // Found by class and position, not by looking for the word "skip" in
    // its text. The first version matched on the English, so on a page
    // showing Sinhala or Tamil it reported a missing skip link on all
    // fourteen pages — a checker that only works in one language is no use
    // on a site that exists in three.
    var first = document.querySelector('a[href^="#"]');
    var skip = null;
    if (first && (first.classList.contains('skip-link')
                  || first.compareDocumentPosition(document.body.firstElementChild)
                     === 0 || document.body.contains(first))) {
      // It must be an in-page link that lands on something, reached before
      // the navigation.
      var beforeNav = !first.closest('nav, header');
      if (beforeNav) skip = first;
    }
    if (!skip) {
      add('warn', 'skip-link',
          'no skip link — a keyboard user tabs the whole nav on every page');
    } else {
      var target = document.getElementById(skip.getAttribute('href').slice(1));
      if (!target) add('fail', 'skip-link', 'skip link points at a missing element');
    }

    // 10. a visible focus indicator
    var focusables = [].slice.call(document.querySelectorAll(
      'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )).filter(visible);
    focusables.forEach(function (el) {
      var cs = getComputedStyle(el, ':focus-visible');
      var none = (cs.outlineStyle === 'none' || cs.outlineWidth === '0px');
      var noBox = (!cs.boxShadow || cs.boxShadow === 'none');
      if (none && noBox) {
        add('warn', 'focus-visible',
            'no visible focus ring when reached by keyboard', describe(el));
      }
    });

    // 11. tap targets. 24px is the WCAG 2.2 AA minimum; 44px is comfortable.
    [].slice.call(document.querySelectorAll('a[href], button')).filter(visible)
      .forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.height < 24 || r.width < 24) {
          // Inline links inside a paragraph are exempt — the rule is about
          // controls, not words in a sentence.
          if (el.closest('p, li, td') && el.tagName === 'A') return;
          add('warn', 'target-size',
              Math.round(r.width) + '×' + Math.round(r.height)
              + 'px is under the 24px minimum', describe(el));
        }
      });

    // 12. contrast
    var checked = 0;
    [].slice.call(document.querySelectorAll(
      'p, li, a, span, h1, h2, h3, h4, h5, h6, label, button, td, th, figcaption, strong, em'
    )).forEach(function (el) {
      if (!visible(el)) return;
      // only elements holding their own text
      var own = [].slice.call(el.childNodes).some(function (n) {
        return n.nodeType === 3 && n.textContent.trim();
      });
      if (!own) return;
      var cs = getComputedStyle(el);
      var fg = parseColour(cs.color);
      if (!fg) return;
      var bg = effectiveBackground(el);
      var size = parseFloat(cs.fontSize);
      var bold = parseInt(cs.fontWeight, 10) >= 700;
      var large = size >= 24 || (size >= 18.66 && bold);
      var need = large ? 3 : 4.5;
      if (bg === null) {
        // Text over an image or gradient. Sample the image and compute it
        // properly, or look at it - do not assume either way.
        add('review', 'contrast-over-image',
            'text sits on a background image or gradient; contrast cannot be '
            + 'computed from styles alone (needs ' + need + ':1 at '
            + Math.round(size) + 'px)',
            describe(el) + ' — "' + text(el).slice(0, 40) + '"');
        return;
      }
      var got = ratio(fg, bg);
      checked++;
      if (got < need) {
        add(got < need - 1 ? 'fail' : 'warn', 'contrast',
            got.toFixed(2) + ':1 against a required ' + need + ':1 at '
            + Math.round(size) + 'px',
            describe(el) + ' — "' + text(el).slice(0, 40) + '"');
      }
    });

    return { findings: out, contrastChecked: checked,
             counts: out.reduce(function (acc, f) {
               acc[f.level] = (acc[f.level] || 0) + 1; return acc;
             }, {}) };
  }

  window.a11yAudit = a11yAudit;
})();
