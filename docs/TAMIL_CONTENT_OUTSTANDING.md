# Tamil Content Still Outstanding

**Week 19, updated at the Week 20 wrap-up on 15 November.** Tamil was
added to the site on 6 November. The interface is
translated — navigation, page headings, form labels, buttons, the emergency
bar. The descriptive copy below is not, and needs to come from the hospital.

## Why these were left

These are not interface labels. They are the hospital's own statements about
its accreditations, its awards and its clinical capability. Translating them
would mean a developer writing claims on the hospital's behalf, in a
language he does not write, that nobody on staff could check.

Anything missing here falls back to the English already on the page, so a
Tamil-speaking visitor sees Tamil navigation and English prose. That is
readable and honest. It is not finished.

## How to use this table

Give the **English** column to a Tamil-speaking member of staff, or to a
translator. Write the Tamil in the blank column. Send it back and I will put
it into `js/i18n-ta.js` — no other change is needed, and nothing else on the
site is affected.

The **Key** column is how the website finds each string. Please keep it
alongside the text; it is meaningless to a reader but essential to me.

Counts come from `npm run check:i18n`: Tamil covers 103 of the 134 strings
the site uses (77%). These are the remaining 31.

| # | Key | Page | English | Tamil |
|---|---|---|---|---|
| 1 | `home.awards` | index.html | Award-Winning Care |  |
| 2 | `home.awardsText` | index.html | Gold at the National Business Excellence Awards 2017 and Best Private Hospital at the Wayamba Health Excellence Awards. |  |
| 3 | `home.cnci` | index.html | CNCI Achiever Award 2017 |  |
| 4 | `home.cnciText` | index.html | Gold (Provincial) and Silver (National) from the Ceylon National Chamber of Industries. |  |
| 5 | `home.consultHours` | index.html | Consultation hours are Monday–Friday 6:00–8:00 AM and after 4:00 PM, and Saturday–Sunday 6:00 AM–8:00 PM, with a night on-call service. |  |
| 6 | `home.etuCall` | index.html | 24/7 emergency care. Call |  |
| 7 | `home.factOpen` | index.html | Open every day of the year |  |
| 8 | `home.factSince` | index.html | Serving Puttalam since |  |
| 9 | `home.heroText` | index.html | Balasooriya Hospital, Puttalam — open 24 hours, 365 days a year. Serving the North Western Province since 2009. |  |
| 10 | `home.heroTitle` | index.html | The Most Reliable Private Healthcare Organization in Sri Lanka |  |
| 11 | `home.labText` | index.html | On-site diagnostics — member of the Randox International Quality Assessment Scheme (UK). |  |
| 12 | `home.nbea` | index.html | National Business Excellence 2017 |  |
| 13 | `home.nbeaText` | index.html | Awarded Gold at the National Business Excellence Awards. |  |
| 14 | `home.patientFirst` | index.html | Patient-First Approach |  |
| 15 | `home.patientFirstText` | index.html | Customer privacy, professional ethics, and adherence to local and international healthcare standards. |  |
| 16 | `home.pharmacyText` | index.html | 24-hour retail, wholesale, and OPD pharmacy. |  |
| 17 | `home.quality` | index.html | Certified Quality |  |
| 18 | `home.qualityText` | index.html | ISO 9001:2008 quality management, ISO 14001:2004 environmental management, and BS OHSAS 18001 occupational health & safety. |  |
| 19 | `home.specialistText` | index.html | Consultants across medicine, surgery, OB/GYN, paediatrics, and more. |  |
| 20 | `home.wayamba` | index.html | Wayamba Health Excellence 2015 |  |
| 21 | `home.wayambaText` | index.html | Recognised as Best Private Hospital in the North Western Province. |  |
| 22 | `ins.billingText` | insurance.html | Patients can settle bills directly at the billing counter by cash, card, or through their insurance provider where accepted. Itemized bills are provided on request, and our billing team can help estimate costs before a scheduled procedure. |  |
| 23 | `news.note` | news.html | The hospital does not currently publish a dated news feed, so this section carries confirmed award and accreditation history. New announcements will appear here as they are issued. |  |
| 24 | `svc.ambulanceText` | services.html | 24/7 ambulance service — call 032-226-6266. |  |
| 25 | `svc.etuText` | services.html | 24/7 emergency department staffed with experienced medical teams. |  |
| 26 | `svc.labText` | services.html | On-site diagnostics, member of the Randox International Quality Assessment Scheme (UK). |  |
| 27 | `svc.pharmacyText` | services.html | 24-hour service with retail, wholesale, and OPD sections. |  |
| 28 | `svc.physioText` | services.html | Recovery and rehabilitation care with a dedicated physiotherapist. |  |
| 29 | `svc.specialistText` | services.html | 28 consultant specialists across physician, surgical, and diagnostic care. |  |
| 30 | `svc.theatreText` | services.html | Surgical procedures across general and specialist disciplines. |  |
| 31 | `svc.ultrasoundText` | services.html | Diagnostic imaging services on site. |  |

## Priority, if the whole list is too much at once

If only part of this can be done, these five matter most — they are the
first things a visitor reads on the home page:

1. `home.heroTitle` — the main headline
2. `home.heroText` — the line under it
3. `home.consultHours` — consultation hours, which people actually come to
   the site to find
4. `home.factSince` / `home.factOpen` — the two short facts beside it

The award write-ups can wait; nobody arrives at a hospital website to read
about a 2017 award.

## Also outstanding, and not in this table

- **Department and specialty names in Tamil.** Written on 13 November into
  `js/data-ta.js` — 20 departments and 22 specialties. They are live on the
  site now. Because they are clinical terms rather than marketing copy, a
  wrong one sends a patient to the wrong floor, so **these need checking by
  a Tamil-speaking clinician before the language is announced to patients**.
  This is the most urgent review item on this page.
- **News and vacancy content.** The CMS gained Tamil fields on 14 November,
  so every news item and vacancy now has a Tamil box beside the Sinhala one.
  They are all empty. `npm run check:content` lists which, and the fields are
  optional, so nothing breaks while they stay blank.
- **Review of the Tamil already written.** The 87 strings that exist were
  written by a developer using standard vocabulary. They need checking too.
