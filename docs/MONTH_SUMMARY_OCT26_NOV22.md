# Summary for Management — 26 October to 22 November 2026

Weeks 18 to 21 of the 78-week plan. Twelve working days
(Friday–Sunday shifts).

## In one line

The website now works in three languages instead of two, every Sinhala
translation that had been written is finally reaching the page, and the
site has had its first accessibility pass.

## What was delivered

| Week | Dates | Website | Groundwork |
|---|---|---|---|
| 18 | 30 Oct – 1 Nov | CMS staff training materials | Patient System — card technology recommendation |
| 19 | 6–8 Nov | Multi-language infrastructure; **Tamil added** | Patient System — compliance checklist |
| 20 | 13–15 Nov | Multi-language content applied site-wide | Inventory — medicine stock data handling |
| 21 | 20–22 Nov | **First accessibility pass** | Patient System — clinical review pack |

All four weeks match the project file. Nothing was built ahead of its
phase.

## Three things worth management's attention

### 1. Tamil is now on the site, and it is incomplete on purpose

Puttalam District has a substantial Tamil-speaking population and the site
offered them nothing but English. It now has Tamil navigation, page
headings, form labels, buttons and department names.

What it does not have is the hospital's own descriptive copy — the award
write-ups, the "why choose us" text, the service descriptions. **31
strings.** Translating those would have meant a developer writing claims on
the hospital's behalf, in a language he does not write, that nobody on
staff could check. They fall back to English, which is readable and honest.

The list, with the English beside each one, is ready for a Tamil-speaking
member of staff: `docs/TAMIL_CONTENT_OUTSTANDING.md`.

### 2. Fifteen Sinhala translations had never been visible

A coverage tool written in Week 19 found that fifteen Sinhala strings had
been written, committed and never displayed — the page markup or the script
producing the text was never wired up to ask for them. The booking form's
*Email*, *Preferred Doctor* and *Reason for Visit* labels, the *About* and
*Departments* page titles, the insurance billing paragraph.

They were fixed in Week 20. The work had been done; nobody had checked it
with anything but their eyes.

Coverage is now measured, not asserted: **Sinhala 139/139, Tamil 108/139.**

### 3. The emergency phone numbers were too small to tap

The accessibility pass measured the ETU and ambulance links in the red bar
at 18 pixels tall — under the minimum a tap target should meet. They are
now 44 pixels on a phone.

That bar is the most important thing on the site. The pass also found the
home page headline sitting at 2.66:1 contrast against its photograph, below
the standard, and the intro video dialog trapping no keyboard focus despite
claiming to.

Full detail: `docs/ACCESSIBILITY_PASS.md`.

## What is blocked, and on whom

Nothing here is development work. Each is a decision or a document only the
hospital can produce.

| What | Who | Blocking | Open since |
|---|---|---|---|
| **Clinical review of Sinhala and Tamil department names** | Clinical staff | Live content in two languages, developer-written | Wk 10 / Wk 20 |
| CMS write access + GitHub OAuth app | Admin office / IT | The Week 18 training session cannot be booked | Wk 16 |
| Tamil descriptive copy (31 strings) | Admin office | Tamil pages show English prose | Wk 19 |
| **Unit cost per stock item** | Finance | Five separate pieces of inventory groundwork | **Wk 2** |
| Clinical review meeting on the Patient System | Clinical / management | Five pieces of patient groundwork | Wk 1 |
| Medical-record retention period | Management | The patient database schema | Wk 4 |

### The two that should be escalated

**Unit cost** has now blocked five pieces of inventory work across nineteen
weeks: stock valuation, costing a stock-take variance, supplier comparison,
consumption reporting, and now costing expired stock written off. It is a
small question — *is there a unit cost per item, and may the system hold
it?* — and it has been asked four times in writing.

**The clinical review meeting** is one meeting. Five pieces of patient
groundwork depend on decisions from it, three of which are not software
questions at all. Phase B starts in fifteen weeks; if it has not happened
by then, the build starts against assumptions rather than decisions. The
pack is written and ready: `week21-patient-clinical-spec-review.md`.

## Also worth recording

The Week 18 CMS training *materials* are done — a staff guide, a printable
one-page reference, hints inside the editor itself, and a validator that
catches a staff save that would break the site. The *session* has not been
run, because nobody has been given access and the sign-in is not registered
yet. Both are hospital-side.

## Next

Week 22 begins the AI chatbot work (Phase 1, provider setup), with Inventory
System stakeholder review as the parallel groundwork. As recorded in Week
15, chatbot development does not begin until clinical staff have approved
the triage logic and the required medical disclaimers, and compliance has
signed off.
