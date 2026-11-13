// News, announcements and events.
//
// Kept as records rather than hand-written cards so the listing page, the
// home page teaser and the individual article pages all read from one place.
// Hardcoded cards had already drifted once: the home page showed three
// awards while the news page showed the same three with different wording.
//
// WHAT IS AND IS NOT HERE: every entry below is something the hospital has
// actually published or that appears on balasooriyahospital.lk. The live site
// does not run a dated news feed, so there is nothing to import from it and
// nothing here is invented to fill the page. Once the hospital starts sending
// announcements, they get added as records in this file — or through the CMS
// once that lands in Week 16.

const NEWS = [
  {
    id: 'cnci-achiever-2017',
    title: 'CNCI Achiever Award 2017',
    titleSi: '2017 CNCI විශිෂ්ටතා සම්මානය',
    date: '2017-11-01',
    dateNote: '2017',
    category: 'Award',
    categorySi: 'සම්මානය',
    summary: 'Gold (Provincial) and Silver (National) from the Ceylon National Chamber of Industries.',
    summarySi: 'ලංකා ජාතික කර්මාන්ත මණ්ඩලයෙන් රන් (පළාත්) සහ රිදී (ජාතික) සම්මාන.',
    body: [
      'Balasooriya Hospital received the CNCI Achiever Award from the Ceylon ' +
      'National Chamber of Industries — Gold at provincial level and Silver at ' +
      'national level.',
      'The award recognises performance across quality management, customer ' +
      'service and contribution to the regional economy.'
    ]
  },
  {
    id: 'national-business-excellence-2017',
    title: 'Gold at the National Business Excellence Awards 2017',
    titleSi: '2017 ජාතික ව්‍යාපාර විශිෂ්ටතා සම්මානවල රන් සම්මානය',
    date: '2017-10-01',
    dateNote: '2017',
    category: 'Award',
    categorySi: 'සම්මානය',
    summary: 'Awarded Gold at the National Business Excellence Awards 2017.',
    summarySi: '2017 ජාතික ව්‍යාපාර විශිෂ්ටතා සම්මානවලදී රන් සම්මානය පිරිනමන ලදී.',
    body: [
      'The hospital was awarded Gold at the National Business Excellence ' +
      'Awards 2017, judged across financial performance, operational ' +
      'excellence and corporate social responsibility.'
    ]
  },
  {
    id: 'wayamba-health-excellence-2015',
    title: 'Best Private Hospital — Wayamba Health Excellence Awards 2015',
    titleSi: '2015 වයඹ සෞඛ්‍ය විශිෂ්ටතා සම්මාන — හොඳම පෞද්ගලික රෝහල',
    date: '2015-09-01',
    dateNote: '2015',
    category: 'Award',
    categorySi: 'සම්මානය',
    summary: 'Recognised as Best Private Hospital in the North Western Province.',
    summarySi: 'වයඹ පළාතේ හොඳම පෞද්ගලික රෝහල ලෙස පිළිගැනීම.',
    body: [
      'Balasooriya Hospital was named Best Private Hospital at the Wayamba ' +
      'Health Excellence Awards 2015, covering the North Western Province.'
    ]
  },
  {
    id: 'iso-certification',
    title: 'ISO 9001, ISO 14001 and OHSAS 18001 certification',
    titleSi: 'ISO 9001, ISO 14001 සහ OHSAS 18001 සහතිකය',
    date: '2014-01-01',
    dateNote: 'Certified',
    category: 'Accreditation',
    categorySi: 'අනුමැතිය',
    summary: 'Quality, environmental and occupational health and safety management systems certified.',
    summarySi: 'තත්ත්ව, පාරිසරික සහ වෘත්තීය සෞඛ්‍ය හා ආරක්ෂණ කළමනාකරණ පද්ධති සහතික කර ඇත.',
    body: [
      'The hospital holds ISO 9001 for quality management, ISO 14001 for ' +
      'environmental management and BS OHSAS 18001 for occupational health ' +
      'and safety.',
      'The certification marks are displayed at the main entrance and on the ' +
      'hospital signage.'
    ]
  },
  {
    id: 'randox-riqas',
    title: 'Laboratory joins the Randox International Quality Assessment Scheme',
    titleSi: 'රසායනාගාරය Randox ජාත්‍යන්තර තත්ත්ව තක්සේරු වැඩසටහනට එක්වේ',
    date: '2016-03-01',
    dateNote: 'Ongoing',
    category: 'Service',
    categorySi: 'සේවාව',
    summary: 'The laboratory participates in the Randox International Quality Assessment Scheme (UK).',
    summarySi: 'රසායනාගාරය Randox ජාත්‍යන්තර තත්ත්ව තක්සේරු වැඩසටහනට (එක්සත් රාජධානිය) සහභාගී වේ.',
    body: [
      'The hospital laboratory is a member of the Randox International ' +
      'Quality Assessment Scheme, an external quality assessment programme ' +
      'that benchmarks results against participating laboratories worldwide.',
      'Mobile sample collection is available for patients who cannot travel.'
    ]
  }
];

// Newest first. The dates on the award entries are approximate to the month,
// which is why each record also carries a dateNote for display — printing
// "1 November 2017" would claim a precision the hospital never gave us.
function newsSorted() {
  return NEWS.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
}

function newsById(id) {
  return NEWS.find((n) => n.id === id) || null;
}

// CMS records carry a translated twin per field, named by language:
// titleSi, titleTa, and so on. Picking the suffix from the current language
// means a new language needs no change here - only new fields in the CMS.
// A missing twin falls back to the English field, which is always present.
function newsField(record, field) {
  const lang = document.documentElement.lang || 'en';
  if (lang === 'en') return record[field];
  const suffix = lang.charAt(0).toUpperCase() + lang.slice(1);
  return record[field + suffix] || record[field];
}

// Exposed on window so the content loader can swap in the CMS copy.
// A top-level `const` lives in script scope, not on window, so without
// this the loader silently found nothing to replace and every page
// quietly kept rendering the bundled records.
window.NEWS = NEWS;
