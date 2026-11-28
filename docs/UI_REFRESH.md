# UI Refresh

A visual refresh of the public site. Markup and behaviour are almost
untouched; nearly all of it is stylesheet.

## Where the ideas came from

Three Sri Lankan private hospital sites were looked at for direction —
Nawaloka, Durdans, and Kings Hospital Colombo. **Nothing was copied.** No
code, no assets, no colours taken from any of them. What they have in
common is the useful part, and all three do the same four things:

| Pattern | What we took from it |
|---|---|
| A dark utility strip at the very top | Our emergency bar keeps its place, restyled |
| A prominent, permanently visible emergency control | Numbers raised onto pill surfaces |
| A cinematic hero with heavy white type over a photograph | Already had one; refined it |
| Floating quick-action buttons on the right edge | New: ETU, ambulance, book |

Kings uses Poppins at weight 900 and a lime/yellow palette; Durdans is
teal; Nawaloka is red-on-dark with orange CTAs. None of those are ours.

## The palette

Sampled from the hospital's own assets — the logo file, a photograph of the
building, and the Facebook promo — rather than chosen by eye.

| Token | Value | Where it came from |
|---|---|---|
| `--color-primary-dark` | `#012f88` | The logo. 54% of that image by area. |
| `--color-primary` | `#0a4387` | The lighter blue in the logo and the signage. |
| `--color-accent` | `#f58423` | The building, and the call buttons on the promo. |
| `--color-ink` | `#021a42` | A deepened version of the logo blue. |
| cross red | `#d8434b` | The red cross in the logo. |

**The first version of this refresh used a cyan accent.** Cyan appears
nowhere in the hospital's identity — it was invented. Orange is all over
it: the whole building is orange, and so is every call-to-action on their
own marketing. The palette is now sampled rather than imagined.

### How the orange has to be used

Measured, and it decides the design:

| | Contrast |
|---|---|
| White text on `#f58423` | **2.56:1** — fails |
| `#f58423` as text on white | **2.56:1** — fails |
| Dark ink on `#f58423` | **6.43:1** — passes |

So orange is a **fill that carries dark text**, never a text colour and
never a white-text background. That is also how the hospital's own promo
uses it. The primary button and the Book quick action are orange with deep
navy text on them; `--color-accent-ink` (`#a34f06`, 5.71:1) exists for the
rare case where orange *text* is wanted on white.

## What changed

**Tokens.** A cyan accent (`--color-accent`), a deep navy (`--color-ink`),
glass surface values, and a glow shadow. The brand blue is untouched.

**Emergency strip.** Still full width, still red — a red pill on a neutral
bar is the more fashionable choice and is what the larger hospitals do, but
on this site that bar is the most important thing on the page and full-width
red is simply more visible. The numbers now sit on their own translucent
pills so they read as controls.

**Header.** Sticky, navy-to-blue gradient, frosted. Compacts slightly once
the page scrolls; it never hides, because a nav that disappears on scroll
is one an anxious visitor has to hunt for.

**Hero.** The photograph and its measured overlay are unchanged. Added on
top: a cyan glow and a navy vignette that only ever darken, so the 4.42:1
measured in Week 21 stays a floor. A cyan hairline sits above the headline.

**Buttons, cards, tiles.** Pills with a gradient and a hover glow. Cards
lift on hover and reveal an accent hairline along the top edge rather than
changing colour, which is hard to read mid-transition.

**Key facts strip.** Now navy with glass tiles and gradient numerals, with
`tabular-nums` so a row of figures lines up.

**Footer.** Navy with a cyan top edge.

**Floating quick actions.** New markup, on all 14 pages: ETU, ambulance,
book. Plain links, written into the page — nothing between those numbers
and the screen that can fail, the same rule the emergency bar follows. On a
phone they collapse to circles, which is why each carries a translated
`aria-label`: a hidden label is removed from the accessibility tree.

**Tamil webfont.** Noto Sans Tamil is now actually loaded. It was in the
font stack from Week 19 but was never in the Google Fonts link, so Tamil
had been relying on whatever the device happened to have.

## Help panel (the chat button)

A fourth quick action opens a small panel. **It is deliberately not a
symptom checker**, and it must not become one by accident.

The project plan is explicit: *"the symptom-checker chatbot does not begin
development until hospital clinical staff have approved the triage logic
and required medical disclaimers, and legal/compliance has signed off."*
Until that exists, a box on a hospital website that accepts a description
of symptoms is a liability, whatever is behind it.

So the panel:

- answers practical questions — booking, consultants, departments, hours,
  billing — as five plain links
- says in the first line that it cannot give medical advice
- gives the reception number to reach a person
- carries an emergency block, styled to be the most visible thing in it,
  because someone opening a chat window during a real emergency is the case
  this has to handle well

**There is no message box and no assistant.** When the AI is approved it
replaces the contents of `#chat-panel`; the button, the open/close
behaviour and the emergency route stay exactly as they are.

Behaviour: opens on click, closes on Escape, on the close button, on a
second click of the toggle, or on a click outside. Focus moves to the first
option on open — not the close button, which is a poor first thing to hear
when you have just asked for help — and returns to the toggle on Escape.
`aria-expanded` tracks the state. Height is capped against the viewport and
scrolls, so the heading never runs off the top of a short window.

Fully translated: 13 keys in Sinhala and Tamil.

The accessibility audit found one real defect in it — both phone numbers
were inline links with a 20px tap box, under the 24px minimum. One of them
is the emergency unit. Both are now 28px.

## Two bugs this found

**The navigation breakpoint was wrong, and had been for months.** The menu
button only appeared below 700px, but the desktop nav needs 784px in
English, 956px in Sinhala and 1033px in Tamil before the logo and language
switch are added. Every width from 701px to about 1100px — tablets, small
laptops, a half-screen window — got a horizontal scrollbar with the
right-hand nav items pushed off screen. The breakpoint is now 1100px.

This predates the refresh. The refresh is just when someone measured it.

**The key facts strip went invisible.** The container got the new navy
background but each tile inside kept its own pale blue, so white text
landed on pale blue. Caught on screen rather than by the contrast checker,
because the checker deliberately skips anything over a gradient.

## Contrast

Every surface the refresh introduced was measured at its **lightest point**,
since all the text on them is white:

Measured on the brand palette, each surface at its **lightest** point:

| Surface | Contrast | Needs |
|---|---|---|
| Emergency bar | 5.66:1 | 4.5 |
| Emergency number pill | 4.54:1 | 4.5 |
| Header, white on `#0a4387` | 9.70:1 | 4.5 |
| Header, white on logo blue | 11.91:1 | 4.5 |
| Primary button, ink on orange | 6.68:1 | 4.5 |
| Quick action — book | 8.26:1 | 4.5 |
| Facts label on tile | 11.31:1 | 4.5 |
| Facts numeral, orange end | 5.57:1 | 4.5 |
| Footer | 17.09:1 | 4.5 |
| Help panel links | 11.28:1 | 4.5 |

Two colour choices failed on the way here and were replaced after
measuring: the original cyan `#0891a8` at **3.73:1** on the button, and
white-on-orange at **2.56:1**. Both looked fine.

### A cost worth stating

The audit tool refuses to judge text over a gradient, and the refresh put
gradients behind most of the page. Items it can no longer measure went from
**27 to 234**. Those are the numbers in the table above, checked by hand —
but it does mean the automated check now covers less of the site than it
did before the refresh. Anything added to these surfaces later needs
measuring by hand too.

## Verified

| Check | Result |
|---|---|
| Horizontal overflow — 14 pages × 3 languages × 4 widths | **0** |
| Nav breakpoint, 9 widths × 3 languages | **0 overflowing** |
| Accessibility audit, fail level | **0** |
| Accessibility audit, warn level | **0** |
| Translation coverage | Sinhala 145/145, Tamil 114/145, **0 unused** |
| Quick rail present and on screen, every page and width | yes |
| Tap targets | unchanged; emergency still 44px on phone |

`prefers-reduced-motion` is now honoured, which the Week 21 report had
listed as outstanding. Every transition and hover lift the refresh adds is
removed for anyone whose system asks for less movement.

## Not done

- **Zoom to 200%** — still unchecked, carried over from Week 21.
- **A real screen reader pass** — still unchecked.
- The intro video is untouched.
- Page banners on inner pages still use the flat brand gradient. They pass
  contrast at 6.6:1 and 9.0:1 and were left alone deliberately; they could
  take the navy treatment if wanted.
