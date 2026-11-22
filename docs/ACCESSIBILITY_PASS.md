# Accessibility Pass — Week 21

**Task (Week 21 worksheet):** Website — accessibility pass.

Friday 20 to Sunday 22 November 2026. The site's first.

## Why it mattered here

This is a hospital site. The people least able to use an inaccessible one
are exactly the people most likely to need it: elderly patients, people in
pain, people looking for an emergency number one-handed on a phone with a
bad connection. The single most important control on the whole site is a
phone number in the red bar at the top of every page.

That control turned out to be 18px tall, under the 24px minimum a tap
target is meant to meet. It is now 44px on a phone.

## Method

A script, `tools/a11y-audit.js`, run against every page in all three
languages at desktop and phone widths — 14 pages × 3 languages × 2 widths.
It runs in a browser rather than over the HTML files, because half the
checks need layout and computed styles: whether a focus ring is visible,
what colour text ends up against, how large a tap target really is.

Then by hand for the parts a script cannot judge: keyboard order, the modal
dialog, form errors, and the contrast of text over photographs.

## What was found and fixed

### 1. Tap targets — 35 findings

| What | Was | Now |
|---|---|---|
| **Emergency and ambulance numbers**, every page | 106×18px | 28px desktop, **44px phone** |
| "View all" links | 23.9px tall | 26px |
| News and vacancy card titles | 17px tall | 26px |

The emergency numbers are the ones that mattered. Someone dialling the ETU
is doing it in a hurry, possibly with a child in the other arm.

### 2. No skip link, no `<main>` — 28 findings

A keyboard user had to tab through the emergency bar, the logo, three
language buttons and ten navigation links to reach the content. On every
page. There was no landmark to skip to even if there had been a link.

Both added to all 14 pages. The skip link is translated, and `<main>` takes
`tabindex="-1"` so the jump moves focus and not just the scroll position —
without that the next Tab goes straight back into the navigation.

### 3. Hero headline at 2.66:1 — a real failure, found by accident

The audit flagged contrast on the hero and gave a nonsense number, because
it could not read a background image. Checking it properly meant sampling
the actual photograph into a canvas, applying the real gradient overlay,
and computing contrast per pixel across the bands where text sits.

The headline measured **2.66:1 against the 3:1 that large text requires**,
and the outline button **3.56:1 against 4.5:1**. The mean across the hero
was 7.4:1 — which is why nothing looked wrong. It failed only where a
bright patch of the photograph met the weakest part of the gradient.

The overlay was darkened. Measured now, on the same image:

| | Required | Worst pixel | Mean |
|---|---|---|---|
| Headline (52px) | 3:1 | **4.42:1** | 8.86:1 |
| Paragraph (17px) | 4.5:1 | **6.19:1** | 11.05:1 |
| Buttons (16px) | 4.5:1 | **4.99:1** | 10.98:1 |

**If the hero photograph is ever replaced, measure again.** That gradient
is tuned to that image, and a brighter one would put the headline back
under the line. The note is in the stylesheet beside the values.

### 4. Active navigation link at 4.29:1

The current page was marked with `rgba(255,255,255,0.2)` over the brand
blue, which lightened it enough to put white 13px text under 4.5:1. Reduced
to 0.12, measuring 5.10:1.

It also gained an underline. Marking the current page with a background
tint alone means the only thing carrying that information is a colour
difference — which is what someone with low vision or a colour deficiency
is least likely to see.

### 5. Heading levels skipped

`services.html` went h1 → h3, and the news listing did the same. Both had
cards sitting directly under the page title with no grouping heading
between, so the cards were promoted to h2. `careers.html` was already
correct because it has a "Current Openings" heading in between.

### 6. The intro dialog said `aria-modal` and did not mean it

`aria-modal="true"` tells a screen reader that everything outside the
dialog does not exist. That was the only thing it did:

- focus was never moved into the dialog, so a screen reader user started on
  a page it had just been told to ignore
- Tab walked straight out of the dialog into that hidden content

Fixed: focus moves to the Sound button on open, Tab and Shift+Tab wrap
inside, focus that drifts out is pulled back, and closing returns focus to
wherever it was. Escape still closes it, as before.

### 7. Booking form errors were announced and then abandoned

The error message was in a live region, so it was read out. But the fields
it referred to were never marked, and focus never moved — leaving a screen
reader user to hunt for which box was wrong.

Now the failing fields get `aria-invalid="true"`, focus moves to the first
one, and the marking clears when corrected. The two remaining English-only
messages were translated at the same time, and the confirmation is built
from DOM nodes rather than `innerHTML`, so the phone number stays a real
link that no translation can overwrite.

## Result

| Level | At the start | Now |
|---|---|---|
| fail | 16 (2 real, 14 false) | **0** |
| warn | 51 | **0** |
| review — needs a person | — | 27 |

The 27 are every piece of text sitting over a photograph or gradient. The
tool reports them rather than guessing; all were checked by hand. The page
banners are white on solid brand blue at 6.6:1 and 9.0:1, and the hero is
in the table above.

## The tool reported three things that were not true

Worth recording, because a checker that cries wolf gets ignored — including
on the findings that are real.

1. **14 of the first 16 contrast failures were false.** It could not read a
   background image, so it skipped past the hero to the pale fallback
   colour behind it and announced 1.14:1 on text that was fine. It now
   refuses to judge text over an image and says so.
2. **A missing skip link on every page, in Sinhala and Tamil.** It
   identified the skip link by looking for the English word "skip" in its
   text. The link was there — translated. A checker that only works in one
   language is no use on a site that exists in three.
3. **1.15:1 on a language button that is actually 6.6:1.** Those buttons
   animate their background over 0.2s, and the audit ran mid-transition,
   saw 89% opacity, discarded it as not opaque enough and read the white
   page behind. It now composites translucent layers instead of dropping
   them.

All three were bugs in the measurement, not in the site.

## Still outstanding

These need a person, and some need a hospital.

- [ ] **Does the alt text describe anything useful?** Every image has an
      alt attribute — none are missing — but a script cannot tell whether
      the text is a description or a filename. 26 of 28 consultants have no
      photograph yet, so this is worth doing once they arrive.
- [ ] **Testing with an actual screen reader.** Everything above is
      inferred from markup and computed styles. NVDA on Windows is free and
      would take an afternoon.
- [ ] **Testing with someone who uses one.** Not the same thing, and worth
      more.
- [ ] **Reading level of the clinical copy.** Department descriptions use
      medical vocabulary; whether a worried patient can follow them is not
      something a contrast ratio answers.
- [ ] **Zoom to 200%**, which WCAG requires and this pass did not cover.
- [ ] **`prefers-reduced-motion`** — the site has animations and the intro
      video. Not checked.

## Running it again

```
npm run dev
```

Then open a page, load `tools/a11y-audit.js`, and call `a11yAudit()`. It
returns findings with a level: `fail` breaks a page for somebody, `warn` is
worth a look, `review` is something it cannot measure and a person has to
judge.

It is deliberately not part of `npm run lint`: it needs a browser, and a
check that cannot run is worse than one nobody added.
