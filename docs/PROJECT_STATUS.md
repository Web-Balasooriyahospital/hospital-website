# Project Status — All Three Systems

Last updated: Friday, 1 January 2027 (catching up weeks 22 to 26)

Previous version was written on 23 August and had gone stale in a way worth
recording: it described the Patient Management System and the Inventory
System as "ahead of plan" on the strength of route code written during
Phase A. That code was Phase B work sitting in Phase A weeks, and it has
since been removed. Both systems are now where the plan says they should
be — groundwork only. This document is corrected accordingly.

## Summary

| System | Phase A expectation | Where it actually is |
|---|---|---|
| **Hospital website** | Priority build through Week 35 | On plan, and ahead on language |
| **Patient Management System** | Groundwork only — research, interviews, specs | Groundwork only ✔ |
| **Hospital Inventory System** | Groundwork only | Groundwork only ✔ |

Phase B — the full build of the two internal systems — starts at Week 36.

**Correction, 1 January 2027 — "groundwork only" was not accurate.** Both
repositories contain working code, and earlier versions of this document
should not have said otherwise. Read from the repositories:

| System | Working code present | Added |
|---|---|---|
| Patient | Staff accounts, registration, live queue, counters, audit helper | 27 Jun 2026 |
| Patient | Appointments and visit records | 15 Aug 2026 |
| Inventory | Login, stock list, transactions, requisitions, a usage report, a 15-minute alert job | 8 Aug 2026 |

The plan treats the *full build* as Phase B, and the Week 21 review pack says
the booking design is still an open clinical decision, yet an appointment model
with fixed slots is already in the patient schema. So the accurate statement is:
**both systems have a working core, and Phase A is reviewing it, not building
it.** The Week 23, 24 and 26 notes record what that review found, including
defects in the existing code.

## 1. Hospital Website — on plan, live

Live at `web-balasooriyahospital.github.io/hospital-website`, deploying from
`master` on push.

**Built:** 14 pages. Home, about, services, doctors (28 consultants with
search), departments (20, with profile pages), insurance, news, careers,
booking, contact, plus doctor, department, article and vacancy detail pages.

**Ahead of plan:** Sinhala across every page. Multi-language infrastructure
sits at Weeks 19–20 in the project file; it shipped in Week 10 after the
20 September discussion about the home page language selection. That buys
back roughly four weeks later in Phase A.

**This period (Weeks 13–18):**

| Week | Delivered |
|---|---|
| 13 | News section rebuilt as records, with filtering and article pages |
| 14 | Careers rebuilt as records, with vacancy pages and open/closed handling |
| 15 | Full-site QA pass 1 — 13 checks over 14 pages, no issues; mid-project review |
| 16 | CMS integration: Decap config, editor page, roles and permissions |
| 17 | Content migrated into `content/*.json`, with a loader and a fallback |
| 18 | CMS staff training: guide, quick reference, in-editor field hints, content validator |
| 19 | Multi-language infrastructure: engine rewritten as a language registry, **Tamil added** |
| 20 | Multi-language content site-wide: Tamil clinical terms, CMS Tamil fields, 15 Sinhala translations that had never displayed |
| 21 | **First accessibility pass** — skip links, landmarks, tap targets, contrast, focus trapping |
| 22–24 | Help assistant Phase 1: guardrail layer, 136 tests, stakeholder demo page. **No AI provider chosen or connected** — see [CHATBOT_PHASE1.md](CHATBOT_PHASE1.md) |
| 25 | Booking entry point: time of day, first or returning visit, and a summary to read out. Still sends nothing |
| 26 | Security and compliance review; a Content-Security-Policy on every page, tested against five injected attacks; ten backend findings recorded — [SECURITY_REVIEW.md](SECURITY_REVIEW.md) |

**Weeks 22 to 26 were completed on 1 January 2027, not in their plan weeks.**
They are recorded here as catch-up, and the commit history for them carries
that date. The groundwork notes for the two internal systems were written the
same day and say so at the top.

**Week 18 did not fully close.** The training *materials* are written and
the editor now explains itself as staff type. The training *session* cannot
be booked: nobody has been given CMS write access and the GitHub OAuth app
is not registered, so there is no one to train and the sign-in button does
nothing. Both are hospital-side. Detail in
[CMS_ROLES.md](CMS_ROLES.md).

**The language position as of Week 21.** The site is now English, Sinhala
and Tamil. Sinhala covers every string the site uses; Tamil covers the
interface but not the hospital's descriptive copy, which has to come from
the hospital — 31 strings, listed with their English source in
[TAMIL_CONTENT_OUTSTANDING.md](TAMIL_CONTENT_OUTSTANDING.md).

**The most urgent outstanding item on the website is the clinical review of
the Sinhala and Tamil department names.** Both sets were written by a
developer using standard medical vocabulary and are live now. A wrong
department name sends a patient to the wrong floor. The Sinhala has been
waiting for review since Week 10; Tamil since Week 20.

**Earlier correction, kept for the record.** That claim
needs qualifying. The site is English and Sinhala on every page, which is
genuinely ahead of the Week 19–20 slot in the project file. But the engine
behind it handles exactly two languages — one dictionary and a boolean —
and Tamil has not been started in the repository at all, despite Puttalam
District having a substantial Tamil-speaking population. Weeks 19–21 are
planned around that in
[WEEK19_21_PLAN.md](WEEK19_21_PLAN.md): a language registry and Tamil
first, then the site's first accessibility pass.

**Known limitation.** With JavaScript disabled, the four detail pages
(doctor, department, article, vacancy) cannot be reached. Accepted for
detail views. It is also why the emergency bar — ETU and ambulance numbers —
is plain markup on every page and is never rendered by script and never
editable through the CMS.

## 2. Patient Management System — working core, groundwork continuing

A working core exists (see the correction above). Phase A gives this system
research, interviews, compliance review, architecture and specs; the full
build is Week 36+.

**Groundwork to date:** workflow interview (Wk 1), compliance and PDPA
research (Wk 4), appointment app scope (Wk 13), booking request backend
design (Wk 14), patient identity options (Wk 16), card technology
recommendation (Wk 18), compliance checklist (Wk 19), clinical review pack
(Wk 21), schema review (Wk 23), development environment plan (Wk 25).

**The question that keeps recurring:** the hospital publishes consultation
hours and patients queue by arrival. There is no appointment grid. An app
or a booking page that shows bookable times needs the hospital to decide
whether consultants work to fixed slots at all — a scheduling decision, not
a software one.

## 3. Hospital Inventory System — working core, groundwork continuing

A working core exists (see the correction above). Same position as the
patient system.

**Groundwork to date:** process interview (Wk 2), feature list (Wk 5),
schema specification (Wk 8), stock take and reconciliation research (Wk 11),
reporting requirements (Wk 15), supplier performance (Wk 17), medicine stock
data handling (Wk 20), stakeholder review pack (Wk 22), schema v2 proposal
(Wk 24), development environment plan (Wk 26).

**Three defects were found in the existing stock route while preparing the
Week 24 note:** usage larger than stock is clamped to zero and reported as
success, so a shortfall vanishes from the books; an adjustment can never be
negative; and ward staff may record receipts. None has been changed.

**One question has now blocked four separate pieces of groundwork:** there
is no unit cost anywhere in the specified schema. It blocks stock valuation,
the tiered requisition approval, costing a stock-take variance, and judging
whether a faster supplier is worth a higher price. It has been outstanding
since Week 2 and should be escalated rather than noted a fifth time.

## IT support

Two tickets this quarter, both resolved:

| # | Date | Issue |
|---|---|---|
| 001 | 7 Aug | Pharmacy Counter 2 POS not printing receipts |
| 002 | 23 Aug | LAB computer shutting itself down |
| — | 19 Sep | Microsoft Office activation on the admin office PC (remote, Quick Assist) |

## What needs a decision

None of these is development work. Each is a question for the hospital.

| Item | Needed from | Blocking |
|---|---|---|
| Sinhala review of department and specialty names | Clinical staff | Live now, developer-written. A wrong department name sends a patient to the wrong floor |
| Doctor photographs | Admin office | 26 of 28 consultants show initials |
| Doctor biographies | Admin office | Profile pages show a placeholder |
| Accepted insurance providers | Billing | Insurance page shows placeholders |
| Department floor and room numbers | Facilities | "Where to find us" is address-only |
| Unit cost for stock items | Finance | Four pieces of inventory groundwork |
| Fixed appointment slots, or keep arrival order | Clinical / scheduling | The entire booking and app direction |
| Who gets CMS write access, and the OAuth app | Admin office / IT | The Week 18 training session, which cannot be booked without both |
| Tamil copy for the site | Admin office | 31 strings; the site falls back to English meanwhile |
| **Clinical review of Sinhala and Tamil department names** | Clinical staff | Live, developer-written, in two languages now |
| A clinical review meeting on the Patient System | Clinical / management | Five pieces of groundwork; see the Week 21 pack |

The Sinhala review is the one worth pushing. It is twenty minutes of a
Sinhala-speaking clinician's time, the content is already live, and the
failure mode is a patient going to the wrong place.
