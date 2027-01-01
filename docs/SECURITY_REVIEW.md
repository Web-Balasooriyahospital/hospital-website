# Security and Compliance Review — Week 26

**Task (Week 26 worksheet):** Website — security and compliance review.

- Written: Friday, 1 January 2027 — catching up weeks 22 to 26
- Scope: the public website, with findings on the two backend repositories
  recorded here because they are where most of the real risk is
- Method: read the code, then test the claims in a browser. Where something is
  asserted below it was checked; where it was not, it says so.

## Summary

The public website is in better shape than expected, and the reason is
structural: it is static, it stores nothing about visitors, and it was already
written without `innerHTML`, inline scripts or `eval`. The one real gap was no
Content-Security-Policy, which is now fixed and tested.

The larger risks are in the two backend systems, which are not public yet.
They are recorded in section 3 so they are fixed before Phase B builds on
them.

## 1. Public website

### What was already right

Checked by searching every page and script:

| Property | Result |
|---|---|
| Inline `<script>` blocks | none |
| Inline event handlers (`onclick=` and similar) | none |
| `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval` | none in `js/`. All dynamic text goes through `textContent` |
| Links opening new windows | none, so no `rel="noopener"` question arises |
| URL parameters (`?id=`) | used only as an exact-match lookup in a fixed list, never inserted into the page. An unknown id shows "not found" |
| Browser storage | `preferredLang` and an `introSeen` flag. No personal data, no identifiers |
| Cookies | none set |
| CMS content (`content/*.json`, edited by staff) | rendered with `textContent`, so a staff member cannot inject markup through the editor, by accident or otherwise |

That last row matters more than it looks. When staff start editing content
through the CMS, everything they type becomes page content. It is safe because
the renderers never treat it as HTML. **That property must be kept.** If anyone
"improves" a renderer to allow bold text by switching to `innerHTML`, the CMS
becomes a way to inject script into the hospital's site.

### What was missing, and is now done

**A Content-Security-Policy.** Added to all 14 public pages:

```
default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com;
font-src https://fonts.gstatic.com; img-src 'self' data:; media-src 'self';
connect-src 'self'; form-action 'self'; base-uri 'self'; object-src 'none'
```

What it does in plain terms: the browser will run scripts only from this
site, load styles only from this site and Google Fonts, talk only to this
site, and send forms only to this site. If an attacker ever managed to inject a
script tag, or a tracking pixel, or an instruction to send form contents
elsewhere, the browser refuses.

To make the strict style rule possible, **13 inline `style=` attributes were
moved into the stylesheet** (margins on headings, and the home hero's
background). Computed styles were compared before and after on every affected
element: no differences, including the hero image's size and position.

**Tested, not assumed.** A silent policy proves nothing, so a positive control
tried five things the policy must stop. All five were blocked:

| Attempt | Result |
|---|---|
| Inject an inline script | blocked (`script-src`) |
| Load a script from another origin | blocked |
| Inject an element with an inline style | blocked (`style-src-attr`) |
| `fetch()` to another origin | blocked (`connect-src`) |
| Load an image from another origin | blocked (`img-src`) |

And the things that must keep working do: Google Fonts, same-origin fetches
of the CMS JSON, language switching, doctor search, the help panel, and the
booking form's validation and submit. All 14 pages load with no violations, and
interaction produced none.

### Limits of a meta-tag policy

GitHub Pages cannot send HTTP headers, so the policy is a `<meta>` tag. That
works for everything above but **cannot express `frame-ancestors`**, which is
what stops another site putting this one in a hidden frame and tricking
visitors into clicking (clickjacking). It also cannot set
`X-Content-Type-Options` or HSTS. If the site moves to a host that can send
headers, those three should be added.

## 2. Findings on the public website that remain

| # | Finding | Severity | Recommendation |
|---|---|---|---|
| W1 | **Google Fonts.** Every visitor's IP address and browser details go to Google on every page load, without consent or mention in any notice | Medium, and a compliance question more than a security one | Download the three font families and serve them from `/fonts`. It also removes the only external stylesheet, so `style-src` could drop Google |
| W2 | **The CMS editor loads `decap-cms@^3.0.0` from unpkg**, a floating version with no integrity hash. Whoever controls that package controls the editor, and the editor can write to the repository | Medium, rising as soon as staff can log in | Pin an exact version and add a Subresource Integrity hash, or copy the file into the repository. The admin page has no CSP for the same reason: it needs GitHub and unpkg |
| W3 | **Two WhatsApp numbers are in circulation.** The site shows `071-401-9149`; the hospital's own Facebook posts print `070 719 5083` on most of the recent
ones (26 Oct, 30 Oct, and 10, 11, 13 and 20 Nov), while the 31 Oct video still shows
`071 40 19 149` | Not a security finding, but a patient could reach the wrong line, or a number nobody checks | Hospital to say which is current, then update the site |
| W4 | **The booking form does not send anything**, and says so. When it is connected, it will carry a name and a phone number | Future | See section 4 |
| W5 | The HTTPS setting on the GitHub Pages site was not checked from here | Unknown | Confirm "Enforce HTTPS" is on in the repository settings |

W3 is worth a sentence. It was found by reading the Facebook posts rather than
the site, and it is exactly the kind of drift that happens when contact details
are written down in several places. The site is the right place for one
authoritative copy.

## 3. Backend systems (not public, not yet Phase B)

Found by reading `app.js`, `.env.example` and the routes. **None of this has
been changed**; it is recorded so it is fixed first.

| # | Finding | Patient | Inventory |
|---|---|---|---|
| B1 | Helmet's Content-Security-Policy is switched off (`contentSecurityPolicy: false`) | yes | yes |
| B2 | CORS defaults to `*`, and `.env.example` ships `ALLOWED_ORIGIN=*` | yes | yes |
| B3 | The placeholder `JWT_SECRET` is accepted; the app does not refuse to start with it | yes | yes |
| B4 | `.env.example` suggests `DB_USER=root` with an empty password | yes | yes |
| B5 | Socket.IO repeats the `*` CORS default | yes | n/a |
| B6 | Deleting a patient cascades into their visits and appointments | yes | n/a |
| B7 | `audit_log` can be edited by the account that writes it | yes | n/a |
| B8 | Reading a patient record, searching patients, and logging in are not audited | yes | n/a |
| B9 | Usage larger than stock is clamped to zero and reported as success | n/a | yes |
| B10 | Stock adjustments cannot be negative; ward staff may record receipts | n/a | yes |

What is *right* on both: passwords are hashed with bcrypt, request
validation is in place, there is rate limiting (with a tighter limit on login),
every user-supplied value reaches SQL as a bound `?` parameter. Several
queries do interpolate a `${where}` or `${doctorFilter}` fragment, and each of
those was read: they are built only from fixed strings, with the values pushed
onto a parameter list. That is safe, but it depends on nobody ever appending
request input to one of those strings, so it is worth a code-review rule. The
cross-site-scripting holes found in October are fixed.

B1–B5 are configuration, small, and should be done in the first hour of Phase
B. B6–B10 are in the Week 23, 24 and 26 notes with proposed fixes.

## 4. What the booking form must do when it is connected

It will be the first thing on this website that accepts personal data.
Decided now, before anyone builds it:

- **POST, never GET.** A name and phone number in a URL end up in logs,
  browser history and the `Referer` header of the next page.
- **Rate limited and with a honeypot field**, because an unauthenticated form
  that sends something to reception is a spam target. A CAPTCHA is not
  recommended: it blocks people using screen readers and slow connections,
  which is who a hospital form is for.
- **Stored and sent only over HTTPS**, and the receiving endpoint must be on
  the same origin for `form-action 'self'` to allow it. If it is not, the
  policy must be loosened deliberately, to one named host.
- **A written retention period for requests.** A callback request is needed
  for days, not years.
- **The consent line** from the Week 19 checklist, shown before the submit
  button, stating what is collected and why.
- **Never put patient or appointment data in the confirmation message** beyond
  what the visitor typed themselves.

## 5. Compliance checklist — where it stands

Against the [Week 19 checklist](../../patient-management-system/docs/week19-patient-compliance-checklist.md)
(in the patient repository). Only items touched by this review are updated:

| Item | Was | Now |
|---|---|---|
| 6.5 Stored input escaped on output | Done (October) | Confirmed for the website too, including CMS content |
| 6.2 Transport encryption | Open | Open. W5 to check for the website |
| 4.1 Audit of access | "specification does not exist" | **Corrected:** the table and helper exist; reads are not audited (B8) |
| 2.2 No reuse of data without consent | Open | Google Fonts sends visitor IPs to a third party (W1) |

Everything that needs the hospital or a lawyer is still waiting on them, as it
was in Week 19.

## 6. Order of work

1. **Now, done:** website CSP, inline styles removed
2. **Small, soon:** W1 fonts self-hosted; W2 pin the editor; W5 check HTTPS
3. **Hospital:** W3, which WhatsApp number is right
4. **First hour of Phase B:** B1–B5
5. **Before any real data:** B6–B10, and the Week 19 hospital-side items
