# Weeks 16–18 Plan — CMS

Written: Sunday, 11 October 2026, following the Week 15 mid-project review.

## Week 16 — CMS Integration: Roles & Permissions

- [ ] Decap configuration covering news, vacancies, consultants, departments
- [ ] Editor page at `/admin`, excluded from search indexing
- [ ] Roles documented, mapped onto GitHub repository access
- [ ] Editorial workflow on, so a save becomes a pull request
- [ ] Confirm with the admin office who should get write access

## Week 17 — CMS Content Migration

- [ ] Migrate the news and vacancy records into `content/`
- [ ] Site reads the content files at runtime
- [ ] Fallback to the records bundled with the page when a fetch fails
- [ ] Round-trip check: ids, Sinhala fields and body text intact

## Week 18 — CMS Staff Training

- [ ] Short written guide: sign in, edit, save, what happens next
- [ ] Walk the admin office through adding one real announcement
- [ ] Walk HR through closing a filled vacancy rather than deleting it
- [ ] Make clear what is **not** editable and why — emergency numbers,
      navigation, a published department slug

## Decisions this depends on

| Needed | From | By |
|---|---|---|
| Who gets write access | Admin office | Week 18 |
| GitHub OAuth app registered for editor sign-in | IT (me) | Week 17 |
| Whether HR or the admin office owns vacancies | Hospital | Week 18 |

## Risk

The site is static with no build step, so the CMS has to write content the
browser can read directly. That rules out one-file-per-entry collections,
which need something able to list a directory. Each collection is therefore
a single JSON file. It works, but it means two editors saving the same
collection at once will conflict — acceptable at this volume, worth
revisiting if the hospital starts publishing weekly.
