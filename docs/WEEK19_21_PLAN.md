# Plan — Weeks 19 to 21

Written Sunday, 1 November 2026, at the Week 18 wrap-up.

| Week | Dates | Website | Groundwork |
|---|---|---|---|
| 19 | 6–8 Nov | Multi-language infrastructure | Patient System — compliance checklist |
| 20 | 13–15 Nov | Multi-language content site-wide | Inventory — stock data handling |
| 21 | 20–22 Nov | Accessibility pass | Patient System — clinical spec review |

## The thing worth saying first

The project file puts "multi-language infrastructure" at Week 19 and
"multi-language content applied site-wide" at Week 20. Both already
happened, in Week 10, after the 20 September discussion about language
selection on the home page. The site has been English and Sinhala on every
page for six weeks.

So Weeks 19 and 20 are **not** a repeat of that work. They are the part
that was left unfinished:

- Week 10 built a **two-language** switch. `js/i18n.js` carries one Sinhala
  dictionary and a boolean — `var toSinhala = lang === 'si'`. A third
  language cannot be added without rewriting it.
- Tamil was started on 3–4 October and did not land. The content pass found
  that most Tamil copy has to come from the hospital, and the outstanding
  list was handed over. Nothing is in the repository.

Puttalam District has a substantial Tamil-speaking population. A hospital
site in English and Sinhala only is a gap, not a nicety. So:

- **Week 19** turns the two-language switch into a language *registry* that
  takes any number of languages, and adds Tamil as a real third option.
- **Week 20** fills Tamil in across the site and finds what is still
  missing, in both Sinhala and Tamil, with a tool rather than by eye.

## Week 19 — Multi-language infrastructure

1. **Rewrite `js/i18n.js` around a registry.** Dictionaries register
   themselves; the engine knows nothing about which languages exist. The
   current design hard-codes `si` in nine places.
2. **Split the dictionaries out.** `js/i18n-si.js` and a new
   `js/i18n-ta.js`, each self-registering. One file per translator, so a
   reviewer is handed Tamil without reading Sinhala.
3. **Keep the fallback chain.** English stays in the HTML as the floor. A
   missing Tamil string falls back to English, never to Sinhala and never
   to a raw key. This is the property that makes shipping a partial
   translation safe, and it must not be lost in the rewrite.
4. **Third button on all 14 pages**, with `aria-pressed` and `lang`
   handling as now.
5. **A coverage tool** — `npm run check:i18n` — that reports which keys
   each language is missing. Week 20 depends on this existing.

Risk: the rewrite touches the one script that controls what text every
visitor reads. The fallback-to-English behaviour needs testing
deliberately, not assuming, because its failure mode is a page of blank
elements or visible keys.

## Week 20 — Multi-language content site-wide

1. **`js/data-ta.js`** — Tamil department and specialty names, mirroring
   `data-si.js`.
2. **Fill the gaps the coverage tool reports**, for Sinhala as well as
   Tamil. Week 10 shipped Sinhala "across every page", but no one has
   checked that claim with a tool.
3. **Tamil font stack in CSS.** Sinhala needed one; Tamil will too.
4. **Sinhala and Tamil for news and careers** — these are CMS fields, so
   this is a content task for staff, not a code task. What I can do is make
   the gaps visible and hand over a list.

The limit on this week is honest: **I do not write Tamil.** I can build the
infrastructure, carry over anything the hospital has already supplied in
Tamil, and use standard medical vocabulary for department names the same
way the Sinhala was done — with the same caveat recorded in the file, that
it needs review by a Tamil-speaking member of staff before it is announced.
What I cannot do is invent Tamil marketing copy. That list goes to the
hospital.

## Week 21 — Accessibility pass

The site has never had one. Starting points, in order of who it affects:

1. **Keyboard** — skip link, visible focus on every interactive element,
   the language buttons and the doctor search reachable in order.
2. **Screen readers** — landmarks, heading order, form labels tied to their
   inputs, the search result count announced.
3. **Contrast** — measure, do not eyeball. The brand blue on white needs
   checking at small sizes.
4. **Images** — alt text audit across 14 pages. Decorative images should
   be empty-alt, not missing-alt.
5. **A check script** — `npm run check:a11y` for the mechanical parts, and
   a written report for the parts a script cannot judge.

This matters more than usual here. A hospital site is used by elderly
patients, by people in pain, and on bad phone connections. It is also the
week most likely to find real defects, because nobody has looked yet.

## What could derail this

| Risk | Effect |
|---|---|
| Tamil copy never arrives from the hospital | Week 20 delivers infrastructure with English fallback; the switch still works, the content is thinner |
| The i18n rewrite breaks the Sinhala already live | Mitigated by testing the fallback chain explicitly, and by the English-in-HTML floor |
| Accessibility pass finds something structural | Likely. Week 21 reports it; fixing it may need a week of its own |

## Still waiting on the hospital

Unchanged from the Week 17 status, and now blocking more than it was:

- Who gets CMS write access, and the OAuth app → Week 18 session
- Sinhala review of department names → live content, developer-written
- Tamil copy → Week 20
- Unit cost for stock items → four pieces of inventory groundwork
