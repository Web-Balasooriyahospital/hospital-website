#!/usr/bin/env node
// Checks that content/news.json and content/vacancies.json are still the
// shape the website can read.
//
// Why this exists. From Week 18 hospital staff edit these two files through
// the CMS, and the site reads them at runtime (js/content-loader.js). The
// loader is defensive — if a file is unusable it keeps the bundled copy and
// shows a stale-content notice — but "the site quietly fell back to last
// month's news" is a bad outcome to discover from a visitor. This script
// makes that failure loud, at the point the change is proposed, instead of
// silent on the live site.
//
// It checks what the loader checks, plus the things the loader cannot: that
// a slug is URL-safe, that slugs are unique, that dates parse, and that
// list fields really are lists of strings rather than one run-together
// paragraph.
//
// The rules live in checkPayload(), which touches no files and no globals,
// so the same function can be run in a browser against fetched JSON. The
// Node wrapper at the bottom only reads the files and sets an exit code.
//
// Run: npm run check:content

'use strict';

// The fields each collection may contain. Required ones match what
// admin/config.yml marks as required; anything with `required: false` there
// is optional here. An unknown field is reported rather than ignored — it
// usually means config.yml gained a field and this list was not updated.
var SCHEMAS = {
  news: {
    file: 'content/news.json',
    required: ['id', 'title', 'date', 'dateNote', 'category', 'summary'],
    optional: ['titleSi', 'titleTa', 'categorySi', 'categoryTa',
               'summarySi', 'summaryTa', 'body', 'bodySi', 'bodyTa'],
    lists: ['body', 'bodySi', 'bodyTa'],
    dates: ['date'],
    categories: ['Award', 'Accreditation', 'Service', 'Announcement', 'Event']
  },
  vacancies: {
    file: 'content/vacancies.json',
    required: ['id', 'title', 'department', 'type', 'posted', 'summary'],
    optional: ['titleSi', 'titleTa', 'departmentSi', 'departmentTa',
               'typeSi', 'typeTa', 'summarySi', 'summaryTa', 'open',
               'requirements', 'requirementsSi', 'requirementsTa'],
    lists: ['requirements', 'requirementsSi', 'requirementsTa'],
    dates: ['posted'],
    booleans: ['open']
  }
};

var SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Pure: takes an already-parsed payload, returns what is wrong with it.
// `problems` would make the site fall back to the bundled copy or produce a
// broken page. `notes` are missing Sinhala, which is expected and safe.
function checkPayload(schema, payload) {
  var problems = [];
  var notes = [];
  var where = schema.file;

  function fail(at, message) { problems.push(at + ': ' + message); }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    fail(where, 'should be an object with an "items" array');
    return { problems: problems, notes: notes, count: 0 };
  }
  if (!Array.isArray(payload.items)) {
    fail(where, '"items" is missing or is not an array');
    return { problems: problems, notes: notes, count: 0 };
  }
  if (!payload.items.length) {
    // The loader treats this as unusable and falls back, so it is a failure
    // rather than a note: the page would silently show the bundled copy.
    fail(where, '"items" is empty — the site would fall back to the bundled copy');
    return { problems: problems, notes: notes, count: 0 };
  }

  var known = {};
  schema.required.concat(schema.optional).forEach(function (f) { known[f] = true; });
  var seen = {};

  payload.items.forEach(function (item, i) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      fail(where + ' item ' + (i + 1), 'is not an object');
      return;
    }

    var label = (typeof item.id === 'string' && item.id) ? item.id : '#' + (i + 1);
    var at = where + ' [' + label + ']';

    schema.required.forEach(function (field) {
      var value = item[field];
      if (value === undefined || value === null || value === '') {
        fail(at, 'missing required field "' + field + '"');
      } else if (typeof value !== 'string' && typeof value !== 'number') {
        fail(at, '"' + field + '" should be text');
      }
    });

    Object.keys(item).forEach(function (field) {
      if (!known[field]) {
        fail(at, 'unknown field "' + field + '" — add it to tools/check-content.js '
                 + 'if admin/config.yml now declares it');
      }
    });

    if (typeof item.id === 'string' && item.id) {
      if (!SLUG.test(item.id)) {
        fail(at, 'slug "' + item.id + '" must be lowercase letters, numbers and '
                 + 'single hyphens — it becomes part of the page address');
      }
      if (seen[item.id]) {
        fail(at, 'slug "' + item.id + '" is already used by item ' + seen[item.id]
                 + ' — the second page would be unreachable');
      } else {
        seen[item.id] = i + 1;
      }
    }

    (schema.dates || []).forEach(function (field) {
      var value = item[field];
      if (value === undefined || value === null || value === '') return;
      if (isNaN(new Date(value).getTime())) {
        fail(at, '"' + field + '" is not a date the browser can read: '
                 + JSON.stringify(value));
      }
    });

    (schema.booleans || []).forEach(function (field) {
      if (field in item && typeof item[field] !== 'boolean') {
        fail(at, '"' + field + '" should be true or false, not '
                 + JSON.stringify(item[field]));
      }
    });

    (schema.lists || []).forEach(function (field) {
      if (!(field in item)) return;
      var value = item[field];
      if (!Array.isArray(value)) {
        fail(at, '"' + field + '" should be a list — press Add rather than '
                 + 'typing everything into one box');
        return;
      }
      value.forEach(function (entry, j) {
        if (typeof entry !== 'string' || !entry.trim()) {
          fail(at, '"' + field + '" entry ' + (j + 1) + ' is empty');
        }
      });
    });

    if (schema.categories && typeof item.category === 'string' && item.category
        && schema.categories.indexOf(item.category) === -1) {
      fail(at, 'category "' + item.category + '" is not one the news page '
               + 'filters on (' + schema.categories.join(', ') + ')');
    }

    // A missing translation is expected and safe — the page shows English.
    // Worth counting so the backlog is visible, never worth failing on.
    // Twins are named by language code (titleSi, titleTa), so this finds
    // them by suffix rather than naming each language.
    var LANGS = { Si: 'Sinhala', Ta: 'Tamil' };
    Object.keys(LANGS).forEach(function (suffix) {
      var gaps = schema.optional.filter(function (f) {
        if (f.slice(-2) !== suffix) return false;
        var v = item[f];
        return v === undefined || v === null || v === ''
               || (Array.isArray(v) && !v.length);
      });
      if (gaps.length) {
        notes.push(at + ': no ' + LANGS[suffix] + ' yet for ' + gaps.join(', ')
                   + ' — falls back to English');
      }
    });
  });

  return { problems: problems, notes: notes, count: payload.items.length };
}

// --- Node wrapper: files in, exit code out -----------------------------
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SCHEMAS: SCHEMAS, checkPayload: checkPayload };
}

if (typeof require !== 'undefined' && typeof module !== 'undefined'
    && require.main === module) {
  var fs = require('fs');
  var path = require('path');
  var ROOT = path.join(__dirname, '..');

  var problems = [];
  var notes = [];

  console.log('Checking CMS content files...');

  Object.keys(SCHEMAS).forEach(function (name) {
    var schema = SCHEMAS[name];
    var raw;
    try {
      raw = fs.readFileSync(path.join(ROOT, schema.file), 'utf8');
    } catch (err) {
      problems.push(schema.file + ': cannot be read (' + err.code + ')');
      return;
    }
    var payload;
    try {
      payload = JSON.parse(raw);
    } catch (err) {
      // The one failure that takes the whole collection down, so say where.
      problems.push(schema.file + ': is not valid JSON — ' + err.message);
      return;
    }
    var result = checkPayload(schema, payload);
    problems = problems.concat(result.problems);
    notes = notes.concat(result.notes);
    console.log('  ' + schema.file + ': ' + result.count + ' item(s) checked');
  });

  if (notes.length) {
    console.log('\nTranslation backlog (' + notes.length + ') — not errors:');
    notes.forEach(function (n) { console.log('  - ' + n); });
  }

  if (problems.length) {
    console.error('\n' + problems.length + ' problem(s) found:');
    problems.forEach(function (p) { console.error('  ! ' + p); });
    console.error('\nThe site would fall back to the bundled copy rather than '
                  + 'show this content.');
    process.exit(1);
  }

  console.log('\nContent files are readable by the site.');
}
