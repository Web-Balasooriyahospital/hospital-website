#!/usr/bin/env node
// Reports which translation keys each language is missing, and which keys a
// dictionary carries that nothing on the site ever asks for.
//
// Why this exists. Week 10 shipped Sinhala "across every page" and nobody
// ever checked that claim with a tool — it was judged by looking at pages.
// Week 19 added Tamil, which is deliberately partial. Both facts need to be
// measurable rather than asserted, and Week 20 is meant to close the gaps,
// which is impossible without a list of them.
//
// A MISSING KEY IS NOT AN ERROR. The engine falls back to the English in the
// markup, which is safe and is the whole reason a partial translation can
// ship. So this reports, and exits 0.
//
// AN UNUSED KEY USUALLY IS A MISTAKE. A key in a dictionary that nothing
// requests is either dead weight left behind by a rewrite, or — more often —
// a typo, in which case a translation that exists silently never appears on
// the page. Those are listed separately and loudly.
//
// Run: npm run check:i18n

'use strict';

// Pull the keys a dictionary file declares. The dictionaries are plain
// object literals with quoted keys, written to one key per line, so a regex
// is enough and avoids executing a browser file under Node.
function dictionaryKeys(source) {
  var keys = [];
  var re = /^\s*'([A-Za-z0-9_.]+)'\s*:/gm;
  var m;
  while ((m = re.exec(source)) !== null) keys.push(m[1]);
  return keys;
}

// Pull the keys a page or script asks for: data-i18n="key" on an element,
// data-i18n-attr="placeholder:key,aria-label:other" for attributes, and
// anything the scripts look up through the engine.
function usedKeys(source) {
  var keys = [];
  var m;

  var attrRe = /data-i18n\s*=\s*"([^"]+)"/g;
  while ((m = attrRe.exec(source)) !== null) keys.push(m[1].trim());

  var pairRe = /data-i18n-attr\s*=\s*"([^"]+)"/g;
  while ((m = pairRe.exec(source)) !== null) {
    m[1].split(',').forEach(function (pair) {
      var parts = pair.split(':');
      if (parts.length === 2) keys.push(parts[1].trim());
    });
  }

  // Strings built by script go through i18nText('key', 'English default').
  // Matching the literal first argument is why that helper takes the key
  // inline rather than in a variable.
  var textRe = /i18nText\s*\(\s*'([A-Za-z0-9_.]+)'/g;
  while ((m = textRe.exec(source)) !== null) keys.push(m[1]);

  // And anything that reaches the engine directly.
  var callRe = /translate\s*\(\s*[^,]+,\s*'([A-Za-z0-9_.]+)'\s*\)/g;
  while ((m = callRe.exec(source)) !== null) keys.push(m[1]);

  return keys;
}

function report(used, dictionaries) {
  var lines = [];
  var usedSet = {};
  used.forEach(function (k) { usedSet[k] = true; });
  var usedList = Object.keys(usedSet).sort();

  var summary = [];
  var unusedByLang = {};

  Object.keys(dictionaries).sort().forEach(function (code) {
    var have = {};
    dictionaries[code].forEach(function (k) { have[k] = true; });

    var missing = usedList.filter(function (k) { return !have[k]; });
    var unused = Object.keys(have).filter(function (k) { return !usedSet[k]; }).sort();

    var total = usedList.length;
    var covered = total - missing.length;
    var pct = total ? Math.round((covered / total) * 100) : 0;

    summary.push({ code: code, covered: covered, total: total, pct: pct,
                   missing: missing, unused: unused });
    unusedByLang[code] = unused;
  });

  return { usedCount: usedList.length, summary: summary, unusedByLang: unusedByLang };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { dictionaryKeys: dictionaryKeys, usedKeys: usedKeys, report: report };
}

if (typeof require !== 'undefined' && typeof module !== 'undefined'
    && require.main === module) {
  var fs = require('fs');
  var path = require('path');
  var ROOT = path.join(__dirname, '..');

  var DICTS = { si: 'js/i18n-si.js', ta: 'js/i18n-ta.js' };

  var sources = fs.readdirSync(ROOT)
    .filter(function (f) { return /\.html$/.test(f); })
    .map(function (f) { return f; })
    .concat(fs.readdirSync(path.join(ROOT, 'js'))
      .filter(function (f) { return /\.js$/.test(f) && !/^i18n-/.test(f); })
      .map(function (f) { return path.join('js', f); }));

  var used = [];
  sources.forEach(function (rel) {
    used = used.concat(usedKeys(fs.readFileSync(path.join(ROOT, rel), 'utf8')));
  });

  var dictionaries = {};
  Object.keys(DICTS).forEach(function (code) {
    dictionaries[code] = dictionaryKeys(fs.readFileSync(path.join(ROOT, DICTS[code]), 'utf8'));
  });

  var result = report(used, dictionaries);

  console.log('Translation coverage');
  console.log('  ' + result.usedCount + ' keys requested across '
              + sources.length + ' files\n');

  result.summary.forEach(function (s) {
    console.log('  ' + s.code + ': ' + s.covered + '/' + s.total
                + ' (' + s.pct + '%)  — ' + s.missing.length
                + ' fall back to English');
  });

  result.summary.forEach(function (s) {
    if (!s.missing.length) return;
    console.log('\n  ' + s.code + ' missing (' + s.missing.length + '):');
    s.missing.forEach(function (k) { console.log('    - ' + k); });
  });

  var anyUnused = false;
  result.summary.forEach(function (s) {
    if (!s.unused.length) return;
    anyUnused = true;
    console.log('\n  ! ' + s.code + ' has ' + s.unused.length
                + ' key(s) nothing asks for — dead weight, or a typo that '
                + 'stops the translation ever showing:');
    s.unused.forEach(function (k) { console.log('    ! ' + k); });
  });

  if (!anyUnused) console.log('\n  No unused keys in any dictionary.');

  // Missing translations are expected and safe, so this never fails a build.
  console.log('\nMissing keys fall back to English and are not an error.');
}
