# Week 19 — Multi-Language Infrastructure

**Task (Week 19 worksheet):** Website — multi-language infrastructure.

Friday 6 to Sunday 8 November 2026.

## What changed

The site went from two languages to three, and from an engine that could
only ever have two to one that does not care how many there are.

| Before | After |
|---|---|
| `js/i18n.js` held the Sinhala dictionary inline | Engine holds no dictionary at all |
| `var toSinhala = lang === 'si'` decided everything | Dictionaries register themselves; the engine knows no language names |
| Adding a language meant editing nine branches | Adding a language means adding one file and one button |
| English, Sinhala | English, Sinhala, **Tamil** |

Files: `js/i18n.js` (rewritten), `js/i18n-si.js` (moved out, unchanged
content), `js/i18n-ta.js` (new), `tools/check-i18n.js` (new), plus the Tamil
button and font stack across all 14 pages.

## Decisions worth recording

**Dictionaries announce themselves rather than being called.** Each
dictionary file pushes onto a plain array on `window`; the engine drains it
on start and accepts anything that arrives later. The alternative was to
require dictionary scripts to load before `i18n.js` on every one of
fourteen pages, which works right up until someone adds a page and puts the
tags in the wrong order. This way the order cannot be got wrong.

**A button whose dictionary did not load is hidden, not dead.** If
`i18n-ta.js` fails to fetch, the Tamil button disappears rather than sitting
there doing nothing when pressed.

**A stored language that no longer exists falls back to English** rather
than leaving a blank page. Tested by storing a language code that has no
dictionary.

**Missing translations fall back to the English in the markup — never to
another language.** Showing a Tamil speaker Sinhala because Tamil is
incomplete would be worse than showing them English. This is the property
that makes shipping 74% of a language safe, and it is the one thing in this
rewrite that must not be broken later.

## Tamil is deliberately partial

87 of 117 strings, 74%. The interface is done: emergency bar, navigation,
page headings, form labels, buttons, links. The 30 that are missing are the
hospital's descriptive copy about its awards and clinical capability.

Those were left because translating them means a developer writing claims on
the hospital's behalf, in a language he does not write, that nobody on staff
can check. They are listed with their English source in
[TAMIL_CONTENT_OUTSTANDING.md](TAMIL_CONTENT_OUTSTANDING.md) for the
hospital to fill in.

## What the coverage tool found

`npm run check:i18n` reports what each language is missing. Running it for
the first time turned up something that was not expected:

> **Sinhala has 15 keys that nothing on the site ever asks for.**

Those are not dead weight. Checking them against the markup showed the
translations exist but the HTML was never marked up to use them:

- `booking.html` — the *Email*, *Preferred Doctor* and *Reason for Visit*
  labels, the *(optional)* markers, the *No preference* options, the form
  intro and the emergency warning all lack `data-i18n`. The Sinhala for
  every one of them is sitting in the dictionary, unused.
- `about.html` and `departments.html` — the `<h1>` page banners are not
  marked up, so `page.about` and `page.departments` never apply.

So the Week 10 claim that Sinhala shipped "across every page" was not quite
true, and judging it by looking at pages is exactly why nobody noticed: the
booking form looks translated, because most of it is.

Fixing it is Week 20 work, and it costs nothing but the markup — the
translations are already written.

## Layout problems this surfaced

The desktop nav is `flex: 0 0 auto` so it never wraps to two rows. The cost
is that a translated nav pushes the page wider instead, and measurement
showed it does:

| Language | Nav width | Overflow at 1280px |
|---|---|---|
| English | 784px | none |
| Sinhala | 1002px | 7px |
| **Tamil** | 1179px | **185px** |

185px of horizontal scrollbar on a standard laptop, with the right-hand nav
items off screen. Sinhala had been 7px over since Week 10 and nobody had
noticed.

The fix was not to keep shrinking the text — 12px navigation on a hospital
site read by elderly patients is the wrong trade, and Week 21 is an
accessibility pass that would only flag it back. Instead Sinhala and Tamil
get slightly tighter spacing at 0.82rem, and Tamil additionally wraps the
header onto a second row with the language switch moved up beside the logo.
A taller header is a much smaller problem than a scrollbar that hides
navigation.

A second one, on phones: "view all" links are `white-space: nowrap` so the
arrow never breaks onto its own line. The Tamil "view all 28 specialists"
link measures 355px inside a 360px viewport and pushed the whole home page
sideways. Below 700px those links now wrap, for every language rather than
patched per translation.

## Testing

Measured in the browser rather than judged by eye.

| Check | Result |
|---|---|
| Horizontal overflow, 14 pages × 3 languages × 1280px and 375px | 84 combinations, **0 overflowing** |
| Language switching, 14 pages × 6 switches | 84 switches, **0 problems** |
| Blank or raw keys left visible | none, in any language |
| `<html lang>` correct after every switch | yes |
| Exactly one `lang-*` class after repeated switching | yes |
| Exactly one button marked active | yes |
| Script errors | none |
| Sinhala strings preserved through the file move | 132 keys, **0 lost, 0 changed** |
| Attribute translation round-trips to the exact English | yes |
| Unregistered language button | hidden, not dead |
| Dictionary registering late | registers and applies |
| Stored language with no dictionary | falls back to English, no error |

The Sinhala key comparison was done because moving 132 strings between files
by hand is exactly the operation that silently drops one.

Also fixed in passing: the 6–8px Sinhala overflow on ten pages, which
predates this work.

## Not done

- **Tamil department and specialty names** — Week 20, and they need a
  Tamil-speaking clinician rather than a translator.
- **The eight places that still test `lang === 'si'`** — `data-si.js`,
  `directory.js`, `news.js`, `careers.js`, `news-data.js`,
  `careers-data.js`. In Tamil these fall back to English, which is correct
  behaviour rather than a defect, but it means Tamil department names and
  the news filter bar show English. Generalising them is Week 20.
- **Tamil fields in the CMS** — news and vacancies have Sinhala twins but no
  Tamil ones.
- **Review of the Tamil that does exist.** Written by a developer using
  standard vocabulary. Needs a Tamil-speaking member of staff.
