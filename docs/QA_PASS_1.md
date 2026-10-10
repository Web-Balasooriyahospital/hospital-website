# Full-Site QA Pass 1 — Week 15

Run: Friday, 9 October 2026. 14 pages.

## Checks performed

| # | Check | Result |
|---|---|---|
| 1 | Internal links resolve to a file that exists | pass |
| 2 | Referenced scripts, styles, images and video exist | pass |
| 3 | Emergency bar present on every page | pass |
| 4 | Language switch present on every page | pass |
| 5 | i18n and main scripts loaded on every page | pass |
| 6 | Script load order (i18n before main) | pass |
| 7 | `lang`, viewport and description meta present | pass |
| 8 | Every image has alt text | pass |
| 9 | Exactly one `h1` per page | pass |
| 10 | No duplicate element ids within a page | pass |
| 11 | Detail pages kept out of the main navigation | pass |
| 12 | No orphan pages | pass |
| 13 | Browser console errors | none on home, news, careers, doctors |

## Note on check 12

The orphan test first reported `article.html` and `vacancy.html` as
unreachable. That was the check being wrong, not the site: it read only
`href` attributes in markup, and those two pages are linked from script in
the news and careers listings. The check now scans the JavaScript as well.

The underlying observation is still worth keeping. If JavaScript fails,
those two detail pages cannot be reached from anywhere. That is an accepted
trade for detail views. It is also why the emergency bar — ETU and ambulance
numbers — is plain markup on every page and never rendered by script.

## Re-run

    python site_qa.py

from the repository root. The script lives with the project tooling rather
than in the repository, since it is a development aid and not part of what
gets deployed.
