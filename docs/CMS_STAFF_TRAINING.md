# Website Content Editor — Staff Training Guide

**Week 18 worksheet task:** CMS Staff Training.

This guide is for the people who will write website content: the admin
office, HR, and the clinical lead doing the Sinhala review. It assumes no
technical background. You do not need to understand how the website is
built to use the editor.

If you only read one section, read [What happens after you
save](#what-happens-after-you-save). That is the part people find
surprising.

---

## 1. What the editor is for

The hospital website shows two kinds of content that change over time:

- **News & Announcements** — awards, accreditations, new services, notices
- **Vacancies** — open positions, and positions that have been filled

Everything else on the site — the emergency numbers, the department pages,
the navigation menu — is fixed. It is built into the site and is not
editable here. That is deliberate, and section 7 explains why.

## 2. Signing in

1. Go to **balasooriyahospital.lk/admin/** (or `/hospital-website/admin/`
   on the staging address).
2. Click **Login with GitHub**.
3. Sign in with the GitHub account IT created for you.

If the login button does nothing, your account has not been given access
yet. Contact IT — it is a one-line change on their side, not a problem with
your computer.

**You will not have a separate password for the editor.** Your access is
your GitHub account. This means when someone leaves the hospital, IT
removes one account and they lose access to everything at once, rather than
us trying to remember every system they were added to.

## 3. The screen you land on

You will see **Website content** on the left, with two entries:

| Entry | What it holds |
|---|---|
| News & Announcements | A list of news items, newest shown first on the site |
| Vacancies | A list of positions, open and closed |

Click one to open it. You will see the full list of items. Click an item to
edit it, or **Add News items** / **Add Vacancies** at the bottom of the
list to create a new one.

> **Note on the list order.** The order in this list is the order the items
> sit in the file, not the order patients see. The website sorts news by
> date on its own. You do not need to drag items around to get the newest
> one to the top of the page.

## 4. Writing a news item

| Field | What to put in it |
|---|---|
| **Slug** | A short name for the web address, lowercase, words joined by hyphens: `new-dental-unit`. **Once the item is published, do not change this** — anyone who saved or shared the link would get an error. |
| **Title (English)** | The headline. Keep it under about 70 characters so it does not wrap awkwardly on a phone. |
| **Title (Sinhala)** | The same headline in Sinhala. Leave blank if you do not have it — see section 6. |
| **Date** | The actual date. Used for sorting. |
| **Date shown** | What appears on the card. Use this when you do not know the exact day: `2017`, `Ongoing`, `March 2026`. |
| **Category** | Pick from the list. This drives the filter buttons on the news page. |
| **Summary** | Two or three sentences. This is what shows on the news listing and in search results, so it should make sense on its own. |
| **Body** | The full text, one box per paragraph. Click **Add Paragraph** for each new one. |

### Why Body is a list of paragraphs

Rather than one big text box, each paragraph is its own box. This stops the
website from having to guess where your paragraphs end, which is what
causes text to run together into a single block. Press **Add Paragraph**
instead of pressing Enter twice.

## 5. Managing vacancies

Filling a position is the common case, and it has a specific answer:

> **Do not delete a filled vacancy. Switch "Still open" off.**

Turn the toggle off and save. The position disappears from the list of
openings, but the page itself stays up and now says the role has been
filled. Anyone who saved the link, or found it through a search engine,
gets an explanation rather than an error page.

Deleting it is the thing that produces complaints — people who applied
last week follow their link and find the page gone, and assume the hospital
has lost their application.

Everything else works like a news item. **Requirements** is a list: one
box per requirement, same as Body above.

## 6. Sinhala fields

Every text field has a Sinhala twin: *Title (Sinhala)*, *Summary
(Sinhala)*, and so on. All of them are optional.

**If you do not have the Sinhala, leave it blank.** The website shows the
English in its place. A visitor reading in Sinhala sees an English
headline, which they can read, rather than an empty space.

This is why the boxes are not compulsory. Forcing someone to fill a box
before they can save produces a rushed translation, and a rushed
translation of medical content is worse than no translation at all.

When the Sinhala arrives later, open the item, fill in the twin fields, and
save again. Nothing else needs to change.

## 7. What you cannot edit, and why

| Not editable | Reason |
|---|---|
| **ETU and ambulance numbers** | These are built into every page. There is no editor, no file and no script between that number and the screen — so there is nothing that can fail, be mistyped, or be saved half-finished. |
| **Navigation menu, page layout** | These are code changes. Ask IT. |
| **Department and consultant pages** | Currently code. Planned to move into the editor later in the project. |
| **A published item's Slug** | The field will let you, but doing so breaks every existing link. Treat it as fixed once published. |

The emergency numbers are the important one. On a hospital site they are
the single piece of information that has to be correct and visible even if
everything else on the page fails to load.

## 8. What happens after you save

**Your change does not appear on the website immediately.** This is the
part that surprises people, so it is worth understanding.

When you click **Save**, the editor does not write to the live site. It
creates a *proposed change* that someone else approves:

1. You click **Save**. The item moves to **In review** in the editor.
2. Someone with approval rights (IT, or the admin office lead) opens it and
   checks it.
3. They approve it. The live site updates a few minutes later.

So the time from saving to patients seeing it is **minutes to a few hours**,
depending on how quickly someone approves it — not instant.

### Why it works this way

Because one person should not be able to change what patients read without
anyone else seeing it first. A typo in a phone number, a wrong consultant
name, or a vacancy with the wrong closing date is the kind of mistake that
a second pair of eyes catches in ten seconds.

### What this means for urgent notices

**Do not use the editor for anything genuinely urgent.** If a service is
closed today, or there is an emergency notice, the approval delay makes the
editor the wrong tool. Phone IT and it goes up as a direct change.

## 9. Common situations

**"I saved it but the website has not changed."**
Expected — see section 8. Check the item shows **In review** in the
editor. If it has been sitting there more than a day, chase whoever
approves.

**"I made a mistake and already saved."**
Open the item, fix it, save again. Every version is kept, so nothing is
lost permanently and IT can recover any earlier version.

**"I cannot find the item I added yesterday."**
Check the **Workflow** tab at the top. Items waiting for approval sit
there, not in the main list.

**"The editor will not let me save."**
Usually a required field left blank — the editor marks it in red. If
everything is filled and it still refuses, your account probably has read
access only. Contact IT.

**"I deleted something by accident."**
Tell IT. Nothing is ever really gone; it can be restored.

**"Should I write the date as 2026-03-01 or 1 March 2026?"**
Use the date picker for **Date**. Type whatever reads naturally for **Date
shown** — that field is shown to visitors exactly as you type it.

## 10. Who to contact

| Question | Who |
|---|---|
| Cannot sign in, or cannot save | IT |
| Who approves my change | Admin office lead |
| Sinhala wording | Clinical lead (for anything medical) |
| Something urgent needs to go up now | IT, by phone — not the editor |

---

## Training session plan (45 minutes)

For the session with the admin office and HR.

| Time | Content |
|---|---|
| 0–5 | What the editor is for; what it cannot touch |
| 5–10 | Everyone signs in on their own machine |
| 10–25 | Add a news item together, start to finish, on the staging site |
| 25–35 | Close a vacancy; explain why not to delete it |
| 35–42 | Save and approval — set the expectation about the delay |
| 42–45 | Who to contact; hand out the quick reference card |

Run it on the staging site, not the live one, so a practice item cannot
reach patients. Everyone should add one item with their own hands during
the session — watching it is not the same thing.

**Outstanding before the session can be booked:**

- [ ] Hospital to confirm who gets Write access (still open from Week 16)
- [ ] GitHub OAuth app registered so staff sign-in works at all
- [ ] A staging address the session can safely be run against
