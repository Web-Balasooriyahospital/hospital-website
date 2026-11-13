// Department and specialty names in whatever languages have been supplied.
//
// Week 20. These lookups used to live in data-si.js and test
// `document.documentElement.lang === 'si'` directly, which meant Sinhala was
// the only language they could ever return. This is the same registry
// arrangement as js/i18n.js: a language file registers its tables, and this
// file decides nothing about which languages exist.
//
// The public API is unchanged — departmentNameFor(id, english) and
// specialtyFor(english) behave exactly as before for Sinhala, so no caller
// needed editing.
//
// THESE ARE CLINICAL TERMS, NOT INTERFACE COPY. A mistranslated department
// name sends a patient to the wrong floor, which is a safety problem rather
// than a copy problem. Every table registered here needs sign-off from a
// member of clinical staff who speaks the language. A term that is absent
// falls back to English, which is always safe; a term that is wrong is not.

(function () {
  'use strict';

  // code -> { departments: {id: name}, specialties: {english: name} }
  var tables = {};

  function register(code, departments, specialties) {
    if (!code) return;
    tables[code] = {
      departments: departments || {},
      specialties: specialties || {}
    };
  }

  // Same queue trick as the i18n dictionaries: a language file pushes itself
  // on, and it does not matter whether its script tag comes before or after
  // this one.
  var queue = window.hospitalTermDicts;
  if (Array.isArray(queue)) {
    queue.forEach(function (e) {
      if (e) register(e.code, e.departments, e.specialties);
    });
  }
  window.hospitalTermDicts = {
    push: function (e) {
      if (e) register(e.code, e.departments, e.specialties);
      return 0;
    }
  };

  function current() {
    return document.documentElement.getAttribute('lang') || 'en';
  }

  function lookup(group, key) {
    var table = tables[current()];
    if (!table) return null;
    var value = table[group][key];
    return (typeof value === 'string' && value) ? value : null;
  }

  // Look-ups that always return something printable. Callers never have to
  // decide what to do about a missing translation.
  window.departmentNameFor = function (id, english) {
    return lookup('departments', id) || english;
  };

  window.specialtyFor = function (english) {
    return lookup('specialties', english) || english;
  };

  // For tools/check-i18n.js and for anything that needs to know what exists.
  window.hospitalTerms = {
    register: register,
    get languages() { return Object.keys(tables).sort(); },
    get tables() { return tables; }
  };
})();
