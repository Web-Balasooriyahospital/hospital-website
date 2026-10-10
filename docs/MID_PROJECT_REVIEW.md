# Mid-Project Review — Week 15

**Task (Week 15 worksheet):** Mid-Project Review & Full-Site QA Pass 1.

- Written: Friday, 9 October 2026
- Covers: Weeks 1–15 of 35 in Phase A
- Audience: supervisor and admin office

## 1. Where the website stands

Fifteen weeks into a thirty-five week Phase A, the public site is further
along than the plan assumed at this point.

| Area | Planned by Wk 15 | Actual |
|---|---|---|
| Page build | Home, departments, doctors, contact, insurance, news, careers | All built, 14 pages |
| Content | Department and doctor listings | 20 departments, 28 consultants, all live-site verified |
| Language | Not until Weeks 19–20 | **Sinhala live across every page since Week 10** |
| News / careers | Static pages | Data-driven with detail pages and filtering |
| Deployment | — | GitHub Pages, deploys on push |

The language work is the significant variance. Multi-language infrastructure
sits at Weeks 19–20 in the plan; it was brought forward after the 20 Sep
discussion about how the home page should let visitors pick a language, and
is now done. That buys back roughly four weeks later in Phase A.

## 2. Full-Site QA Pass 1 — results

Fourteen pages checked for broken links, missing assets, the shared chrome
(emergency bar, language switch, navigation), script load order, duplicate
element ids, heading structure, image alt text, viewport and description
meta tags, and orphan pages.

**Result: no issues found.** Browser console across the home, news, careers
and doctors pages: no errors.

One finding worth recording came from the check itself rather than the site.
The orphan-page test initially flagged `article.html` and `vacancy.html` as
unreachable, because it only read `href` attributes in markup. Those pages
are linked from script, in the news and careers listings. The check now
scans the JavaScript too. The underlying point stands and is accepted: if
JavaScript fails, the two detail pages cannot be reached. That is acceptable
for detail views, but it would not be acceptable for anything carrying
emergency information, which is why the emergency bar is plain markup on
every page and never rendered by script.

## 3. What is blocked, and on whom

None of these are development work. Each is a question for the hospital.

| Item | Needed from | Blocking |
|---|---|---|
| Doctor photographs | Admin office | 26 of 28 consultants still show initials |
| Doctor biographies and qualifications | Admin office | Profile pages show a placeholder |
| Accepted insurance providers | Billing | Insurance page shows placeholders |
| Department floor and room numbers | Facilities | "Where to find us" is address-only |
| Sinhala translation review | Clinical staff | Department and specialty names are developer-written |

The last one matters most. The Sinhala is live and falls back to English
where a translation is missing, so nothing is broken — but a department name
that sends a patient to the wrong floor is a safety problem, not a copy
problem. Twenty department names and twenty-two specialties need twenty
minutes from a Sinhala-speaking member of clinical staff.

## 4. Risks

**CMS, Weeks 16–18.** The site is static and deploys from GitHub Pages. A
conventional CMS needs a server the hospital does not have. The approach
recommended below keeps the static hosting and puts editing on top of Git.

**Tamil.** Tamil content was added where ready, but the site only switches
between English and Sinhala. A third language is a change to the switch, not
just more strings, and it is not in the plan before Week 20.

**Single developer.** Everything here is one person's knowledge. `DEV_SETUP.md`
and the per-week plans exist so that is not the only record.

## 5. Recommendation for Weeks 16–18

Use a Git-based CMS — Decap or similar — which commits edits straight to the
repository and triggers the existing Pages deploy. No server, no database,
no new hosting cost. Roles come from GitHub repository access, which the
hospital already controls.

The alternative, a hosted CMS with its own backend, means a monthly cost and
a second place for patient-facing content to live. Not worth it for a site
whose content changes a few times a month.
