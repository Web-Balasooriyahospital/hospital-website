# CMS — Roles and Permissions (Week 16)

**Task (Week 16 worksheet):** CMS Integration — Roles & Permissions.

## Why a Git-based CMS

The site is static and deploys from GitHub Pages. A conventional CMS needs a
server and a database the hospital does not run and would pay for monthly.
Decap commits edits straight back to this repository, which triggers the
deploy workflow that already exists. No new hosting, and patient-facing
content stays in one place.

## Roles

Permissions come from GitHub repository access, not from a user list inside
the CMS. A separate account list would be a second thing to maintain and a
second thing to forget when someone leaves.

| GitHub access | What they can do in the editor |
|---|---|
| **Admin** | Edit anything, approve and publish |
| **Write** | Edit anything; saves become a pull request awaiting approval |
| **Read** | Open the editor and look; cannot save |
| none | Cannot sign in |

### Who should have what

| Person / team | Suggested | Reason |
|---|---|---|
| IT (me) | Admin | Maintains the site |
| Admin office | Write | Writes announcements and vacancies |
| HR | Write | Owns vacancy content |
| Clinical lead | Write | Needed for the Sinhala department-name review |
| Billing | Write | Owns the insurance provider list once supplied |

Nobody needs Admin except IT. Write is enough to do the job, and every
change then passes a second pair of eyes.

## Editorial workflow

`publish_mode: editorial_workflow` is on, so a save does not go straight to
the live site. It opens a pull request, which someone with Admin access
approves. On a site carrying emergency phone numbers and consultant details,
one person should not be able to change what patients read without anyone
else seeing it first.

The cost is a delay of minutes to hours. That is acceptable for news and
vacancies. It would not be acceptable for an emergency notice, which is why
the emergency bar is hard-coded markup and is not editable through the CMS
at all.

## What is editable

| Collection | Contents |
|---|---|
| News & Announcements | Title, date, category, summary, body — English and Sinhala |
| Vacancies | Role, department, type, requirements, open/closed |
| Consultants | Name, specialty, department, photograph, biography |
| Departments | Name, summary, description, group, direct line |

## What is deliberately not editable

- **The emergency bar.** ETU and ambulance numbers are markup on every page.
  No editor, no script, nothing that can fail between the number and the
  screen.
- **Page structure and navigation.** Changing those is a code change.
- **A department's slug after publishing.** The field carries a warning:
  changing it breaks every existing link to that page.

## Sinhala fields

Every text field has an optional Sinhala twin. Optional is deliberate — a
missing translation falls back to English, which is safe, whereas forcing a
translator to fill a box before they can save produces worse Sinhala than
leaving it blank.

## Outstanding

- [ ] Hospital to confirm who gets Write access
- [ ] GitHub OAuth app registered for the editor sign-in
- [x] Week 17: migrate the existing records into `content/`
- [x] Week 18: staff training **materials** written —
      [guide](CMS_STAFF_TRAINING.md),
      [quick reference](CMS_QUICK_REFERENCE.md), field hints in the editor,
      and a content validator (`npm run check:content`)
- [ ] Week 18: training **session** not yet run — see below

### Why the session has not happened

The materials are done and the editor now explains itself as staff type.
The session itself cannot be booked because two of the items above are
still outstanding and both are prerequisites, not nice-to-haves:

1. **Nobody has been given Write access**, so there is no one to train.
2. **The GitHub OAuth app is not registered**, so the sign-in button does
   nothing — staff could not log in during the session even if they
   attended.

A 45-minute session plan is ready at the end of
[CMS_STAFF_TRAINING.md](CMS_STAFF_TRAINING.md). It needs a staging address
to run against so that practice items cannot reach patients. Once access
and OAuth are sorted it can be booked on a week's notice.
