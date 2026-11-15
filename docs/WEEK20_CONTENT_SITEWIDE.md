# Week 20 — Multi-Language Content Applied Site-Wide

**Task (Week 20 worksheet):** Website — multi-language content applied
site-wide.

Friday 13 to Sunday 15 November 2026.

## What this week was really about

Week 19 built the engine and added Tamil. This week was supposed to be
"apply it everywhere", and the coverage tool written at the end of Week 19
turned that into a specific list rather than a feeling.

The headline number: **Sinhala went from 15 unused keys to 0.** Those
fifteen were translations that had been written, committed and never
displayed, because the markup or the script that produced the text was
never wired up to ask for them.

## The three ways text was escaping translation

**1. Markup with no `data-i18n`.** The translation existed; nothing
requested it.

- `booking.html` — *Email*, *Preferred Doctor*, *Reason for Visit*, the
  *(optional)* markers, the form intro and the emergency warning
- `about.html`, `departments.html` — the `<h1>` page banners
- `insurance.html` — the billing paragraph

**2. Text built by script.** A string created in JavaScript has no English
in the markup to fall back to, so each one had been written as a
hand-rolled `lang === 'si' ? sinhala : english` ternary. Six of them. None
could ever show Tamil, by construction.

Now they go through `i18nText('key', 'English default')` — one helper, the
English passed in at the call site, any language out.

- the doctor search status ("2 doctors found", "no doctors match")
- the careers *position closed* notice and *no openings* message
- the news filter bar's *All* button
- the booking form's validation message

**3. Lookups hard-coded to one language.** `departmentNameFor()` and
`specialtyFor()` tested `lang === 'si'` directly, so they could only ever
return Sinhala. They now go through a registry in `js/data-terms.js`, the
same arrangement as the i18n engine, with `js/data-si.js` and the new
`js/data-ta.js` registering their tables. **The function signatures did not
change, so no caller needed editing.**

Same for `newsField()` and `vacancyField()`, which pick the CMS twin field
for a record. They used to look for `titleSi`; they now derive the suffix
from the current language, so `titleTa` works and a fourth language would
need no change here at all.

## Also done

- **Tamil department and specialty names** — 20 and 22, in `js/data-ta.js`.
- **Tamil fields in the CMS** — every news and vacancy text field now has a
  Tamil box beside the Sinhala one. All empty, all optional.
- **Booking form rebuilds on a language change**, keeping the patient's
  selection. Its two dropdowns are built by script and so were previously
  stuck in whatever language the page loaded in.
- **Five dead dictionary keys removed.** `common.viewDepartment` and
  `common.viewProfile` duplicated `link.*`; `home.etuText` duplicated
  `home.etuCall`; `common.langToggle` was left from the old single-toggle
  design; `home.factIso`'s "translation" was character-for-character the
  English.

## Coverage now

| | Before Week 20 | After |
|---|---|---|
| Keys the site requests | 117 | 134 |
| Sinhala coverage | 117/117 (100%) | 134/134 (100%) |
| Sinhala keys never used | **15** | **0** |
| Tamil coverage | 87/117 (74%) | 103/134 (77%) |
| Tamil keys never used | 12 | 0 |

The 31 Tamil gaps are all hospital descriptive copy, listed with their
English source in
[TAMIL_CONTENT_OUTSTANDING.md](TAMIL_CONTENT_OUTSTANDING.md).

## A mistake worth recording

I wrote the six new Sinhala strings by hand and got two characters wrong:
**වෙද්‍ය instead of වෛද්‍ය** — the wrong vowel sign in the word for
"doctor" — and *වෙනයි* instead of *වෙනත්* for "another".

The strings were not new. They had been sitting in `directory.js`,
`careers.js` and `news.js` as ternaries, correct, since Week 10. I retyped
them instead of moving them.

They came back out of git and are now verified against the dictionary's own
`nav.doctors`. The lesson is narrow and worth keeping: **when text is being
moved, move it — do not retype it.** This is the same failure the Week 19
key-by-key comparison of the 132 Sinhala strings was designed to catch, and
it caught nothing then because that move was scripted.

## Testing

| Check | Result |
|---|---|
| 14 pages × 6 language switches | 84 switches, **0 problems** |
| Horizontal overflow at 1280px, all pages, all languages | none |
| Blank or raw keys left visible | none |
| `<html lang>`, language class, active button after each switch | correct every time |
| **Emergency ETU and ambulance links present after every switch on every page** | **yes, 84/84** |
| Booking form: options, labels, specialties translate | all three languages |
| Booking form: keeps the chosen department across a language change | yes |
| Doctor search status messages | all three languages |
| Content validator rules still fire after the Tamil fields were added | 13/13 |
| Script errors | none |

The emergency-link check is there deliberately. Translation works by
replacing `textContent`, and a careless `data-i18n` on a parent element
would delete the phone links inside it. On this site that is the one defect
that could actually hurt someone, so it is asserted on every page in every
language rather than assumed.

## Not done

- **Review of the Tamil clinical terms.** `js/data-ta.js` is live and was
  written by a developer. A wrong department name sends a patient to the
  wrong floor. This is the most urgent outstanding item on the website.
- **Tamil descriptive copy** — 31 strings, waiting on the hospital.
- **Tamil CMS content** — the fields exist and are empty.
- The Sinhala clinical review, outstanding since Week 10.
