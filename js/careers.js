// Careers listing and single-vacancy view.

function vacancyCard(v) {
  const card = document.createElement('div');
  card.className = 'card vacancy-card';

  const meta = document.createElement('p');
  meta.className = 'news-meta';
  meta.textContent = `${vacancyField(v, 'department')} · ${vacancyField(v, 'type')}`;

  const h3 = document.createElement('h3');
  const link = document.createElement('a');
  link.href = `vacancy.html?id=${encodeURIComponent(v.id)}`;
  link.textContent = vacancyField(v, 'title');
  h3.appendChild(link);

  const summary = document.createElement('p');
  summary.textContent = vacancyField(v, 'summary');

  card.append(meta, h3, summary);

  if (!v.open) {
    const closed = document.createElement('p');
    closed.className = 'vacancy-closed';
    closed.textContent = document.documentElement.lang === 'si'
      ? 'මෙම තනතුර දැන් වසා ඇත.'
      : 'This position is now closed.';
    card.appendChild(closed);
  }
  return card;
}

function renderVacancies() {
  const wrap = document.getElementById('vacancy-list');
  if (!wrap) return;

  const open = VACANCIES.filter((v) => v.open);
  wrap.textContent = '';

  if (!open.length) {
    // An empty careers page should say so rather than looking broken.
    const p = document.createElement('p');
    p.textContent = document.documentElement.lang === 'si'
      ? 'මේ වන විට විවෘත තනතුරු නොමැත. කරුණාකර නැවත පරීක්ෂා කරන්න.'
      : 'There are no open positions at the moment. Please check back.';
    wrap.appendChild(p);
    return;
  }
  open.forEach((v) => wrap.appendChild(vacancyCard(v)));
}

function renderVacancy() {
  const host = document.getElementById('vacancy-requirements');
  if (!host) return;

  const id = new URLSearchParams(window.location.search).get('id');
  const v = id ? vacancyById(id) : null;

  if (!v) {
    document.getElementById('vacancy-missing').hidden = false;
    return;
  }

  const title = vacancyField(v, 'title');
  document.title = `${title} — Balasooriya Pvt Hospital`;
  document.getElementById('vacancy-title').textContent = title;
  document.getElementById('vacancy-meta').textContent =
    `${vacancyField(v, 'department')} · ${vacancyField(v, 'type')}`;
  document.getElementById('vacancy-summary').textContent = vacancyField(v, 'summary');

  host.textContent = '';
  vacancyField(v, 'requirements').forEach((req) => {
    const li = document.createElement('li');
    li.textContent = req;
    host.appendChild(li);
  });

  // A closed role still resolves, so an old link explains itself instead of
  // showing a vacancy that no longer exists.
  const notice = document.getElementById('vacancy-closed-notice');
  notice.hidden = v.open;

  document.getElementById('vacancy-content').hidden = false;
}

function initCareers() {
  renderVacancies();
  renderVacancy();
}

// The loader swaps in the CMS content before this fires, so the listing
// is drawn once from whichever copy won rather than flashing between them.
document.addEventListener('contentready', initCareers);
document.addEventListener('languagechange', initCareers);
