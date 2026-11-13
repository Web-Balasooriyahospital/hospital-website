// Open positions.
//
// Same reasoning as the news records: these move from being written by me to
// being maintained by HR, so they live as data rather than as hand-edited
// cards. The three roles below are the ones the hospital has actually
// advertised, with the requirements as published.
//
// Each role carries a `posted` date and an `open` flag. A filled position is
// closed rather than deleted, because an applicant who follows an old link
// deserves to be told the role has gone rather than hitting a dead page.

const VACANCIES = [
  {
    id: 'medical-officer',
    title: 'Medical Officers',
    titleSi: 'වෛද්‍ය නිලධාරීන්',
    department: 'Clinical',
    departmentSi: 'සායනික',
    type: 'Full time',
    typeSi: 'පූර්ණ කාලීන',
    posted: '2026-09-01',
    open: true,
    summary: 'MBBS/MD/RMO with full registration with the Sri Lanka Medical Council.',
    summarySi: 'ශ්‍රී ලංකා වෛද්‍ය සභාවේ පූර්ණ ලියාපදිංචිය සහිත MBBS/MD/RMO.',
    requirements: [
      'MBBS, MD or RMO qualification',
      'Successful completion of an internship',
      'Full registration with the Sri Lanka Medical Council',
      'Prior healthcare experience preferred'
    ],
    requirementsSi: [
      'MBBS, MD හෝ RMO සුදුසුකම',
      'අභ්‍යාසලාභී කාලය සාර්ථකව සම්පූර්ණ කර තිබීම',
      'ශ්‍රී ලංකා වෛද්‍ය සභාවේ පූර්ණ ලියාපදිංචිය',
      'පෙර සෞඛ්‍ය සේවා අත්දැකීම් සුදුසුය'
    ]
  },
  {
    id: 'nursing-officer',
    title: 'Nursing Officers',
    titleSi: 'හෙද නිලධාරීන්',
    department: 'Nursing',
    departmentSi: 'හෙද සේවය',
    type: 'Full time, shift work',
    typeSi: 'පූර්ණ කාලීන, මුර සේවය',
    posted: '2026-09-01',
    open: true,
    summary: 'Three years of training plus at least two years of hospital experience. Night shifts required.',
    summarySi: 'වසර තුනක පුහුණුව සහ අවම වශයෙන් වසර දෙකක රෝහල් අත්දැකීම්. රාත්‍රී මුර සේවය අවශ්‍ය වේ.',
    requirements: [
      'Three years of training from a recognised Nurses Training Institution',
      'Minimum two years of hospital work experience',
      'Available for late hours and night shifts'
    ],
    requirementsSi: [
      'පිළිගත් හෙද පුහුණු ආයතනයකින් වසර තුනක පුහුණුව',
      'අවම වශයෙන් වසර දෙකක රෝහල් සේවා අත්දැකීම්',
      'රාත්‍රී හා ප්‍රමාද වේලාවන්හි සේවයට සූදානම්'
    ]
  },
  {
    id: 'electrical-water-technician',
    title: 'Electrical and Water Supply Technician',
    titleSi: 'විදුලි හා ජල සම්පාදන කාර්මික ශිල්පී',
    department: 'Maintenance',
    departmentSi: 'නඩත්තු',
    type: 'Full time',
    typeSi: 'පූර්ණ කාලීන',
    posted: '2026-09-01',
    open: true,
    summary: 'Minimum one year of relevant working experience.',
    summarySi: 'අවම වශයෙන් වසරක අදාළ සේවා අත්දැකීම්.',
    requirements: [
      'Minimum one year of relevant working experience',
      'Electrical and water supply maintenance background'
    ],
    requirementsSi: [
      'අවම වශයෙන් වසරක අදාළ සේවා අත්දැකීම්',
      'විදුලි හා ජල සම්පාදන නඩත්තු පසුබිම'
    ]
  }
];

function vacancyById(id) {
  return VACANCIES.find((v) => v.id === id) || null;
}

// CMS records carry a translated twin per field, named by language:
// titleSi, titleTa, and so on. Picking the suffix from the current language
// means a new language needs no change here - only new fields in the CMS.
// A missing twin falls back to the English field, which is always present.
function vacancyField(record, field) {
  const lang = document.documentElement.lang || 'en';
  if (lang === 'en') return record[field];
  const suffix = lang.charAt(0).toUpperCase() + lang.slice(1);
  return record[field + suffix] || record[field];
}

// Exposed on window so the content loader can swap in the CMS copy.
// A top-level `const` lives in script scope, not on window, so without
// this the loader silently found nothing to replace and every page
// quietly kept rendering the bundled records.
window.VACANCIES = VACANCIES;
