// News listing and single-article rendering.
//
// Both views are built with createElement and textContent rather than
// template strings, for the same reason the doctor directory is: once the
// CMS lands in Week 16 this content stops being written by me and starts
// being typed by hospital staff, and an apostrophe or an angle bracket in a
// headline must not become markup.

function categoryFilter() {
  const seen = [];
  for (const n of NEWS) {
    if (!seen.includes(n.category)) seen.push(n.category);
  }
  return seen;
}

function articleCard(record) {
  const card = document.createElement('div');
  card.className = 'card news-card';

  const meta = document.createElement('p');
  meta.className = 'news-meta';
  meta.textContent = `${newsField(record, 'category')} · ${record.dateNote}`;

  // h2, not h3: news.html has no grouping heading between the page title
  // and these cards, so jumping to h3 skips a level for a screen reader.
  const h3 = document.createElement('h2');
  const link = document.createElement('a');
  link.href = `article.html?id=${encodeURIComponent(record.id)}`;
  link.textContent = newsField(record, 'title');
  h3.appendChild(link);

  const summary = document.createElement('p');
  summary.textContent = newsField(record, 'summary');

  card.append(meta, h3, summary);
  return card;
}

function renderListing() {
  const wrap = document.getElementById('news-list');
  if (!wrap) return;

  const active = wrap.dataset.filter || 'all';
  const rows = newsSorted().filter((n) => active === 'all' || n.category === active);

  wrap.textContent = '';
  if (!rows.length) {
    const p = document.createElement('p');
    p.textContent = 'Nothing filed under that heading yet.';
    wrap.appendChild(p);
    return;
  }
  rows.forEach((n) => wrap.appendChild(articleCard(n)));
}

function renderFilters() {
  const bar = document.getElementById('news-filters');
  const wrap = document.getElementById('news-list');
  if (!bar || !wrap) return;

  bar.textContent = '';
  const make = (label, value) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'filter-btn' + ((wrap.dataset.filter || 'all') === value ? ' is-active' : '');
    b.textContent = label;
    b.addEventListener('click', () => {
      wrap.dataset.filter = value;
      renderFilters();
      renderListing();
    });
    return b;
  };

  bar.appendChild(make(i18nText('news.filterAll', 'All'), 'all'));
  categoryFilter().forEach((c) => {
    const rec = NEWS.find((n) => n.category === c);
    bar.appendChild(make(newsField(rec, 'category'), c));
  });
}

function renderArticle() {
  const host = document.getElementById('article-body');
  if (!host) return;

  const id = new URLSearchParams(window.location.search).get('id');
  const record = id ? newsById(id) : null;

  // A missing or crafted ?id= only ever fails to match a record; nothing from
  // the URL is written to the page.
  if (!record) {
    document.getElementById('article-missing').hidden = false;
    return;
  }

  const title = newsField(record, 'title');
  document.title = `${title} — Balasooriya Pvt Hospital`;
  document.getElementById('article-title').textContent = title;

  const meta = document.getElementById('article-meta');
  meta.textContent = `${newsField(record, 'category')} · ${record.dateNote}`;

  host.textContent = '';
  record.body.forEach((para) => {
    const p = document.createElement('p');
    p.textContent = para;
    host.appendChild(p);
  });

  document.getElementById('article-content').hidden = false;
}

function initNews() {
  renderFilters();
  renderListing();
  renderArticle();
}

// The loader swaps in the CMS content before this fires, so the listing
// is drawn once from whichever copy won rather than flashing between them.
document.addEventListener('contentready', initNews);
// Titles and summaries are translated, so the whole view is rebuilt on a
// language change rather than patched.
document.addEventListener('languagechange', initNews);
