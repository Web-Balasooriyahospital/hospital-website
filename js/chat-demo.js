// Behaviour for chatbot-demo.html: a stakeholder demonstration of the
// guardrail layer in js/chat-guard.js.
//
// Nothing here calls a network, and nothing is stored: the conversation lives
// in the page and disappears on reload. Every visitor message and every reply
// is written with textContent, so typed text can never become markup.

(function () {
  'use strict';

  var form = document.getElementById('demo-form');
  var input = document.getElementById('demo-input');
  var log = document.getElementById('demo-log');
  var clear = document.getElementById('demo-clear');
  if (!form || !input || !log || !window.chatGuard) return;

  function currentLang() {
    var l = document.documentElement.getAttribute('lang');
    return l === 'si' || l === 'ta' ? l : 'en';
  }

  function add(kind, text, meta, links) {
    var li = document.createElement('li');
    li.className = 'demo-msg demo-' + kind;

    var who = document.createElement('span');
    who.className = 'demo-who';
    who.textContent = kind === 'you' ? 'You' : 'Assistant';
    li.appendChild(who);

    var body = document.createElement('p');
    body.textContent = text;
    li.appendChild(body);

    // A reply may carry links to pages on this site. They are built from
    // the fixed list in chat-guard.js, never from visitor text.
    if (links && links.length) {
      var nav = document.createElement('p');
      nav.className = 'demo-links';
      links.forEach(function (pair) {
        var a = document.createElement('a');
        a.href = pair[1];
        a.textContent = pair[0];
        nav.appendChild(a);
      });
      li.appendChild(nav);
    }

    if (meta) {
      var m = document.createElement('p');
      m.className = 'demo-meta';
      m.textContent = meta;
      li.appendChild(m);
    }
    log.appendChild(li);
    li.scrollIntoView({ block: 'nearest' });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var raw = input.value;
    var res = window.chatGuard.respond(raw, currentLang());
    if (res.route === 'empty') { input.focus(); return; }

    // The visitor's message is shown with personal details masked, the same
    // way it would be logged or passed to a provider.
    add('you', window.chatGuard.redact(window.chatGuard.normalise(raw)).slice(0, 500));

    var meta = 'rule: ' + res.route + (res.id ? ' / ' + res.id : '');
    if (res.englishOnly) meta += '  (answers to general questions are English only for now)';
    add('bot', res.reply, meta, res.links);

    input.value = '';
    input.focus();
  });

  clear.addEventListener('click', function () {
    log.textContent = '';
    input.focus();
  });
})();
