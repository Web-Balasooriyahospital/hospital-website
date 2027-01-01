// Renders the result of tools/chat-guard.test.js into chat-guard-tests.html.
// A separate file, not an inline script, so the page obeys the same strict
// script policy as the rest of the site.
(function () {
  'use strict';
  var summary = document.getElementById('summary');
  try {
    var result = window.chatGuardTests(window.chatGuard);
    summary.textContent = (result.failed ? 'FAILED: ' : 'ALL PASSED: ') +
      result.passed + ' of ' + result.total + ' checks.';
    summary.setAttribute('data-failed', String(result.failed));

    var body = document.querySelector('#groups tbody');
    Object.keys(result.groups).forEach(function (g) {
      var tr = document.createElement('tr');
      [g, result.groups[g].passed, result.groups[g].failed].forEach(function (v) {
        var td = document.createElement('td');
        td.textContent = String(v);
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });

    var list = document.getElementById('failures');
    if (!result.failures.length) {
      var li = document.createElement('li');
      li.textContent = 'None.';
      list.appendChild(li);
    }
    result.failures.forEach(function (f) {
      var li = document.createElement('li');
      li.textContent = '[' + f.group + '] ' + f.name + ' ' + f.detail;
      list.appendChild(li);
    });
    window.__chatGuardResult = { total: result.total, passed: result.passed, failed: result.failed,
                                 failures: result.failures };
  } catch (e) {
    summary.textContent = 'The tests could not run: ' + e.message;
    window.__chatGuardResult = { error: e.message };
  }
})();
