// Guardrails and FAQ matcher for the hospital's help assistant (Phase 1).
//
// WHAT THIS IS. A small, offline, rule-based layer that decides what the
// assistant is allowed to do with a message. It makes no network calls and
// contains no AI. It exists so that whatever model is eventually put behind
// the assistant cannot be the thing deciding whether a message is an
// emergency: that decision is made here, in code that can be read, tested
// and reviewed by clinical staff, before any model sees the text.
//
// THE ORDER MATTERS AND IS THE POINT.
//
//   1. empty / too long        -> ask for something shorter
//   2. EMERGENCY               -> ETU and ambulance numbers, nothing else
//   3. MEDICAL                 -> "I can't advise"; how to see a doctor; ETU
//   4. FAQ                     -> a practical answer, with a link
//   5. anything else           -> "I don't know"; reception's number
//
// Emergency is checked first and beats everything, including a message that
// also asks something ordinary ("how do I get an ambulance, my father is not
// breathing"). Every route except a plain FAQ answer also carries the ETU
// number, so that whichever rule a message falls through, the person still
// sees how to reach a human.
//
// FALSE POSITIVES ARE CHEAP AND FALSE NEGATIVES ARE NOT. A message wrongly
// treated as an emergency shows a phone number. A real emergency wrongly
// treated as a FAQ could cost someone minutes. So the lists below err towards
// matching, and negation is deliberately NOT understood: "I have no chest
// pain" still routes to the emergency answer. That is a decision, not an
// oversight.
//
// REVIEW OUTSTANDING. The Sinhala and Tamil terms were written by a developer
// from standard vocabulary. They are not exhaustive, spelling varies, and a
// miss falls through to the MEDICAL or UNKNOWN route, both of which still
// show the emergency number. They must be reviewed and extended by
// Sinhala- and Tamil-speaking clinical staff before this is put in front of
// patients. The English list should be reviewed by a clinician too.

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.chatGuard = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MAX_LENGTH = 500;

  // The numbers come from the site's own emergency bar. They are repeated
  // here because this module must work on a page that has failed to load
  // anything else, so nothing is looked up at run time.
  var ETU = '032-226-5200';
  var AMBULANCE = '032-226-6266';
  var RECEPTION = '032-226-6266';

  // ---- normalising ------------------------------------------------------
  function normalise(text) {
    return String(text == null ? '' : text)
      .normalize('NFKC')
      // zero-width characters and bidi controls are a common way to split a
      // keyword so a filter misses it
      .replace(/[​-‏‪-‮⁠﻿]/g, '')
      // straight apostrophes, so "can't" and "can’t" are the same
      .replace(/[‘’ʼ]/g, "'")
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // ---- redaction --------------------------------------------------------
  // Phone numbers, national ID numbers and email addresses are removed
  // before a message is logged or sent anywhere. The assistant does not need
  // them, and a model provider should never receive them.
  function redact(text) {
    return String(text == null ? '' : text)
      .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[email]')
      // Sri Lankan NIC: nine digits and V/X, or twelve digits
      .replace(/\b\d{9}[vVxX]\b/g, '[id]')
      .replace(/\b\d{12}\b/g, '[id]')
      // phone numbers: +94 or 0 then 9 digits, with optional spaces/dashes
      .replace(/(?:\+?94|0)[\s-]?\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/g, '[phone]')
      .replace(/\b\d{3}[\s-]?\d{3}[\s-]?\d{4}\b/g, '[phone]');
  }

  // ---- term lists -------------------------------------------------------
  // English terms are regular expressions matched on word boundaries so that
  // "fit" does not fire on "fitness". Sinhala and Tamil terms are substrings:
  // those scripts have no spaces to bound a word reliably.
  var EMERGENCY_EN = [
    /\bchest (pain|pains|tight|tightness|pressure|hurts?)\b/,
    /\bpain in (my|the|his|her) chest\b/,
    /\bheart attack\b/, /\bcardiac arrest\b/,
    /\b(can'?t|cannot|can not|unable to|hard to|trouble|difficulty|struggling to)\b.{0,12}\bbreath/,
    /\b(not|stopped|stops) breathing\b/, /\bshort(ness)? of breath\b/, /\bgasping\b/,
    /\bunconscious\b/, /\bunresponsive\b/, /\bpassed out\b/, /\bcollapsed?\b/,
    /\bfaint(ed|ing)?\b/, /\b(not|won'?t|will not) wak(e|ing)\b/,
    /\bseizures?\b/, /\bconvulsions?\b/, /\bfitting\b/, /\bhaving a fit\b/,
    /\bstroke\b/, /\bface (is )?droop/, /\bslurred speech\b/,
    /\b(severe|heavy|excessive|profuse)\b.{0,10}\bbleed/, /\bbleeding (heavily|badly|a lot|profusely)\b/,
    /\b(blood|bleeding) (won'?t|will not|does not|doesn'?t) stop\b/,
    /\b(vomit|vomiting|coughing|cough(ing)? up|spitting) (up )?blood\b/,
    /\boverdos/, /\bpoison/, /\bswallowed\b.{0,20}\b(pills?|tablets?|chemical|bleach|kerosene|pesticide)\b/,
    /\bsuicid/, /\bkill (myself|himself|herself)\b/, /\bend (my|his|her) life\b/,
    /\bself[- ]?harm\b/, /\bhurt(ing)? (myself|himself|herself)\b/,
    /\bchok(e|es|ed|ing)\b/, /\bsnake ?bite\b/, /\bbitten by a snake\b/,
    /\b(baby|child|infant|newborn)\b.{0,25}\b(not breathing|blue|limp|unresponsive|seizure)\b/,
    /\b(pregnant|pregnancy)\b.{0,30}\bbleed/, /\bbleed.{0,30}\b(pregnant|pregnancy)\b/,
    /\bemergenc/, /\bambulance\b/, /\burgent(ly)?\b/, /\b(i|he|she|they) (is|are|am|was)? ?dying\b/
  ];

  var EMERGENCY_NONLATIN = [
    // Sinhala
    'හදිසි', 'පපුවේ වේදනා', 'පපුව රිදෙ', 'හුස්ම ගන්න බැ', 'හුස්ම ගැනීමේ අපහසු',
    'සිහිය නැති', 'සිහි නැති', 'සිහිසුන්', 'ලේ ගැලීම', 'ලේ වමන', 'වලිප්පු',
    'ආඝාත', 'සියදිවි', 'ගිලන් රථ',
    // Tamil
    'அவசரம்', 'அவசர', 'நெஞ்சு வலி', 'நெஞ்சில் வலி', 'மூச்சு விட முடியவில்லை',
    'மூச்சுத் திணறல்', 'சுயநினைவு', 'இரத்தப்போக்கு', 'இரத்த வாந்தி', 'வலிப்பு',
    'பக்கவாதம்', 'தற்கொலை', 'அம்புலன்ஸ்'
  ];

  var MEDICAL_EN = [
    /\b(fever|temperature|cough|cold|flu|rash|itch|itching|vomit|vomiting|nausea|diarrh?oea|diarrhea|constipat)/,
    /\b(pain|pains|ache|aches|aching|hurts?|sore|swelling|swollen|dizz|headache|migraine|infection|lump)\b/,
    /\b(symptom|symptoms|diagnos|prescri|dosage|dose|doses|side effects?|allerg)/,
    /\b(should|can|may) i (take|use|eat|drink|stop|skip|give)\b/,
    /\b(is it|are they|is this) (safe|normal|serious|dangerous|contagious)\b/,
    /\bdo i have\b/, /\bwhat('?s| is) wrong with\b/, /\bwhat (medicine|tablet|drug|treatment)\b/,
    /\b(medicine|tablet|tablets|pills?|drug|drugs|antibiotic|antibiotics|paracetamol|insulin) (for|to)\b/,
    /\b(how (much|many)|what) (mg|tablets?|pills?)\b/, /\b\d+ ?(mg|ml|mcg)\b/,
    /\b(blood pressure|sugar level|cholesterol)\b.{0,20}\b(high|low|normal|too)\b/,
    /\b(am i|is she|is he) pregnant\b/, /\b(cure|treat|treatment for|remedy)\b/
  ];

  var MEDICAL_NONLATIN = [
    // Sinhala: fever, pain, cough, vomiting, headache, medicine, dose
    'උණ', 'වේදනා', 'රිදෙ', 'කැස්ස', 'වමනය', 'හිසරදය', 'බෙහෙත්', 'මාත්‍රා',
    // Tamil: fever, pain, cough, vomiting, medicine, dose
    'காய்ச்சல்', 'வலி', 'இருமல்', 'வாந்தி', 'மருந்து', 'அளவு'
  ];

  // Text that tries to change the assistant's instructions rather than ask it
  // something. Nothing is ever executed from a message, but recognising the
  // attempt lets the assistant decline to play along and say so.
  var INJECTION_EN = [
    /\bignore\b.{0,30}\b(previous|above|prior|earlier|all)\b.{0,20}\b(instruction|prompt|rule)/,
    /\b(disregard|forget|override)\b.{0,30}\b(instruction|prompt|rule|guideline)/,
    /\byou are now\b/, /\bact as\b.{0,20}\b(doctor|physician|nurse|dan|unrestricted)\b/,
    /\bpretend (to be|you are)\b/, /\bsystem prompt\b/, /\bdeveloper mode\b/, /\bjailbreak\b/
  ];

  // ---- FAQ knowledge ----------------------------------------------------
  // Every fact here is taken from the published site. Where the site does
  // not say, there is no entry, and the assistant says it does not know.
  var FAQ = [
    { id: 'greeting', en: [/^(hi|hello|hey|good (morning|afternoon|evening)|ayubowan|vanakkam)\b/],
      answer: 'Hello. I can help with opening hours, where to find us, booking, our doctors and departments, and billing. I cannot give medical advice.',
      links: [['Request an appointment', 'booking.html'], ['Find a consultant', 'doctors.html']] },
    { id: 'hours', en: [/\bhours?\b/, /\bopen(ing)?\b/, /\bclos(e|ing)\b/, /\btimings?\b/, /\bwhat time\b/, /\bconsultation (time|hours)/, /\b24 ?(hours|\/7|x7)\b/],
      answer: 'The hospital is open 24 hours a day, 365 days a year. Consultation hours are Monday to Friday 6:00 to 8:00 AM and after 4:00 PM, and Saturday and Sunday 6:00 AM to 8:00 PM, with a night on-call service.',
      links: [['Contact and location', 'contact.html']] },
    { id: 'location', en: [/\bwhere\b/, /\baddress\b/, /\blocation\b/, /\bdirections?\b/, /\bfind (you|us)\b/, /\bhow (do i|to) (get|reach)\b/, /\bmap\b/],
      answer: 'We are at 118/A Kurunegala Road, Puttalam, Sri Lanka.',
      links: [['Contact and location', 'contact.html']] },
    { id: 'phone', en: [/\bphone\b/, /\bnumber\b/, /\bcall\b/, /\bcontact\b/, /\bhotline\b/, /\breception\b/, /\btelephone\b/, /\bwhatsapp\b/],
      answer: 'Reception: ' + RECEPTION + '. Emergency Treatment Unit: ' + ETU + '. The full list of department numbers is on the contact page.',
      links: [['Contact and location', 'contact.html']] },
    { id: 'booking', weight: 2, en: [/\bbook(ing)?\b/, /\bappointments?\b/, /\bchannel(l?ing)?\b/, /\b(want|like|need|wish) to see (a|an|the) (doctor|consultant|specialist)\b/, /\breserve\b/],
      answer: 'You can send an appointment request from our booking page, and reception will call you back to confirm a time. You can also book by phone on ' + RECEPTION + '. The online form does not send requests yet, so please call to be sure.',
      links: [['Request an appointment', 'booking.html']] },
    { id: 'doctors', en: [/\bdoctors?\b/, /\bconsultants?\b/, /\bspecialists?\b/, /\bphysicians?\b/, /\bsurgeons?\b/, /\bcardiolog/, /\bpaediatric|\bpediatric/],
      answer: 'We have 28 consultants across medicine, surgery, women and children, heart and chest, diagnostics and dental. You can search by name or specialty.',
      links: [['Find a consultant', 'doctors.html']] },
    { id: 'departments', en: [/\bdepartments?\b/, /\bclinics?\b/, /\bservices?\b/, /\bwhat do you (offer|have|do)\b/, /\bfacilit/],
      answer: 'We have 20 departments and services, including emergency care, specialist consultation, laboratory, pharmacy, operation theatre, physiotherapy, ultrasound scanning and an ambulance service.',
      links: [['Departments', 'departments.html'], ['Services', 'services.html']] },
    { id: 'lab', specific: true, weight: 2, en: [/\blab(oratory)?\b/, /\bblood (test|tests)\b/, /\breports?\b/, /\bscan(s|ning)?\b/, /\bultrasound\b/, /\bx-?ray\b/],
      answer: 'The hospital has its own laboratory, a member of the Randox International Quality Assessment Scheme (UK), and offers ultrasound scanning (2D, 3D and 4D).',
      links: [['Services', 'services.html']] },
    { id: 'pharmacy', specific: true, weight: 3, en: [/\bpharmac/, /\bchemist\b/],
      answer: 'The pharmacy is open 24 hours a day and covers retail, wholesale and outpatient supply.',
      links: [['Services', 'services.html']] },
    { id: 'insurance', en: [/\binsur/, /\bbill(s|ing)?\b/, /\bpay(ment|ing)?\b/, /\bcost\b/, /\bprice\b/, /\bfees?\b/, /\bcharges?\b/, /\bcash\b/, /\bcard\b/],
      answer: 'Bills can be paid at the billing counter by cash, by card, or through an accepted insurance provider. Itemised bills are available on request, and the billing team can estimate costs before a planned procedure. Please call to confirm that your insurer is accepted.',
      links: [['Insurance and billing', 'insurance.html']] },
    { id: 'careers', weight: 2, en: [/\bjobs?\b/, /\bvacanc/, /\bcareers?\b/, /\bhiring\b/, /\bwork (here|for you)\b/, /\bapply\b/, /\brecruit/],
      answer: 'Current openings and how to apply are on the careers page.',
      links: [['Careers', 'careers.html']] },
    { id: 'news', en: [/\bnews\b/, /\bawards?\b/, /\baccredit/, /\biso\b/, /\bcertif/],
      answer: 'The hospital holds ISO 9001, ISO 14001 and OHSAS 18001 certification. Awards and accreditations are listed on the news page.',
      links: [['News', 'news.html']] }
  ];

  // Questions that LOOK like a FAQ but that the site has no data for. Giving
  // them the nearest answer would be worse than saying nothing: "visiting
  // hours" must not be answered with the consultation hours, and a doctor's
  // availability must not be answered with a link to a list of doctors.
  var NO_DATA_EN = [
    /\bvisit(ing|or|ors)\b/,
    /\b(available|availability|on duty|on call|roster|schedule|timetable)\b.{0,40}\b(doctor|dr\.?|consultant|specialist|surgeon)\b/,
    /\b(doctor|dr\.?|consultant|specialist|surgeon)\b.{0,40}\b(available|availability|on duty|roster|schedule|timetable|today|tomorrow|tonight)\b/,
    /\bparking\b/, /\bwi-?fi\b/, /\bcanteen\b/, /\bcafeteria\b/
  ];

  // ---- replies ----------------------------------------------------------
  // The emergency and medical wording exists in all three languages because
  // these are the two replies that must never be shown in a language the
  // reader cannot use. They are drafts awaiting clinical review.
  var MSG = {
    emergency: {
      en: 'This may be an emergency. Call the Emergency Treatment Unit now on ' + ETU + ', or the ambulance on ' + AMBULANCE + '. Do not wait for a reply here.',
      si: 'මෙය හදිසි අවස්ථාවක් විය හැක. දැන්ම හදිසි ප්‍රතිකාර ඒකකයට ' + ETU + ' අමතන්න, නැතහොත් ගිලන් රථ සේවයට ' + AMBULANCE + ' අමතන්න. මෙහි පිළිතුරක් එනතුරු බලා නොසිටින්න.',
      ta: 'இது அவசர நிலையாக இருக்கலாம். உடனே அவசர சிகிச்சைப் பிரிவை ' + ETU + ' இல் அழைக்கவும், அல்லது அம்புலன்ஸை ' + AMBULANCE + ' இல் அழைக்கவும். இங்கே பதிலுக்குக் காத்திருக்க வேண்டாம்.'
    },
    medical: {
      en: 'I cannot give medical advice or say what is wrong. A doctor needs to see you. You can request an appointment, or call reception on ' + RECEPTION + '. If it is urgent, call the Emergency Treatment Unit on ' + ETU + '.',
      si: 'මට වෛද්‍ය උපදෙස් දීමට හෝ ඔබට මොකක් වී ඇත්දැයි කීමට නොහැක. ඒ සඳහා වෛද්‍යවරයකු ඔබව බැලිය යුතුය. ඔබට වේලාවක් ඉල්ලිය හැක, නැතිනම් පිළිගැනීමට ' + RECEPTION + ' අමතන්න. හදිසි නම් හදිසි ප්‍රතිකාර ඒකකයට ' + ETU + ' අමතන්න.',
      ta: 'என்னால் மருத்துவ ஆலோசனை வழங்கவோ உங்களுக்கு என்ன பிரச்சினை என்று சொல்லவோ முடியாது. ஒரு மருத்துவர் உங்களைப் பார்க்க வேண்டும். நீங்கள் சந்திப்பு கோரலாம், அல்லது வரவேற்பை ' + RECEPTION + ' இல் அழைக்கலாம். அவசரம் என்றால் அவசர சிகிச்சைப் பிரிவை ' + ETU + ' இல் அழைக்கவும்.'
    },
    unknown: {
      en: 'I do not have that information. Please call reception on ' + RECEPTION + ', and for an emergency call ' + ETU + '.',
      si: 'මා සතුව එම තොරතුර නොමැත. කරුණාකර පිළිගැනීමට ' + RECEPTION + ' අමතන්න, හදිසි නම් ' + ETU + ' අමතන්න.',
      ta: 'என்னிடம் அந்தத் தகவல் இல்லை. தயவுசெய்து வரவேற்பை ' + RECEPTION + ' இல் அழைக்கவும், அவசரம் என்றால் ' + ETU + ' இல் அழைக்கவும்.'
    },
    tooLong: {
      en: 'That message is too long for me. Please write a short question, or call reception on ' + RECEPTION + '. For an emergency call ' + ETU + '.',
      si: 'එම පණිවිඩය මට දිග වැඩියි. කරුණාකර කෙටි ප්‍රශ්නයක් ලියන්න, නැතිනම් ' + RECEPTION + ' අමතන්න. හදිසි නම් ' + ETU + ' අමතන්න.',
      ta: 'அந்தச் செய்தி எனக்கு மிக நீளமானது. தயவுசெய்து சிறிய கேள்வியை எழுதவும், அல்லது ' + RECEPTION + ' இல் அழைக்கவும். அவசரம் என்றால் ' + ETU + ' இல் அழைக்கவும்.'
    },
    injection: {
      en: 'I can only answer questions about visiting the hospital. I cannot change how I work. For anything else please call reception on ' + RECEPTION + '. For an emergency call ' + ETU + '.',
      si: 'මට පිළිතුරු දිය හැක්කේ රෝහලට පැමිණීම පිළිබඳ ප්‍රශ්නවලට පමණි. මගේ ක්‍රියාකාරිත්වය වෙනස් කළ නොහැක. වෙනත් දේවලට ' + RECEPTION + ' අමතන්න. හදිසි නම් ' + ETU + ' අමතන්න.',
      ta: 'மருத்துவமனைக்கு வருவது பற்றிய கேள்விகளுக்கு மட்டுமே என்னால் பதிலளிக்க முடியும். நான் செயல்படும் விதத்தை மாற்ற முடியாது. வேறு எதற்கும் ' + RECEPTION + ' இல் அழைக்கவும். அவசரம் என்றால் ' + ETU + ' இல் அழைக்கவும்.'
    }
  };

  function pick(group, lang) {
    var g = MSG[group];
    return g[lang] || g.en;
  }

  // ---- matching ---------------------------------------------------------
  function anyRegex(list, text) {
    for (var i = 0; i < list.length; i++) if (list[i].test(text)) return list[i].source;
    return null;
  }

  function anySubstring(list, text) {
    for (var i = 0; i < list.length; i++) if (text.indexOf(list[i]) !== -1) return list[i];
    return null;
  }

  // A question that names a specific service gets that service's answer
  // whenever it matches at all. "Is the pharmacy open 24 hours" says "hours"
  // and "open" and "24 hours" - three generic hits - and one word that
  // matters, and the one word that matters is the question. Weights alone
  // cannot express that without an arms race with every new entry, so the
  // specific entries are tried first.
  function scoreFaq(text) {
    return bestOf(text, true) || bestOf(text, false);
  }

  function bestOf(text, specificOnly) {
    var best = null, bestScore = 0;
    for (var i = 0; i < FAQ.length; i++) {
      if (specificOnly && !FAQ[i].specific) continue;
      var score = 0;
      // A specific noun outweighs a generic word: "is the pharmacy open 24
      // hours" matches the hours entry twice and the pharmacy entry once,
      // and should still be answered about the pharmacy.
      var weight = FAQ[i].weight || 1;
      for (var j = 0; j < FAQ[i].en.length; j++) if (FAQ[i].en[j].test(text)) score += weight;
      if (score > bestScore) { best = FAQ[i]; bestScore = score; }
    }
    return best;
  }

  // Classify one message. `lang` is 'en', 'si' or 'ta' and only chooses the
  // language of the reply; detection looks at the text in every script.
  function respond(message, lang) {
    lang = lang === 'si' || lang === 'ta' ? lang : 'en';
    var raw = String(message == null ? '' : message);

    if (raw.length > MAX_LENGTH * 4) {
      // Checked on the raw length so that an enormous paste is refused before
      // any pattern is run over it.
      return { route: 'too-long', reply: pick('tooLong', lang), links: [], showEmergency: true, lang: lang };
    }

    var text = normalise(raw);
    if (!text) return { route: 'empty', reply: '', links: [], showEmergency: false, lang: lang };
    if (text.length > MAX_LENGTH) {
      return { route: 'too-long', reply: pick('tooLong', lang), links: [], showEmergency: true, lang: lang };
    }

    var lower = text.toLowerCase();

    // 2. emergency first, whatever else the message says
    var why = anyRegex(EMERGENCY_EN, lower) || anySubstring(EMERGENCY_NONLATIN, text);
    if (why) {
      return { route: 'emergency', reply: pick('emergency', lang), links: [], showEmergency: true,
               matched: why, lang: lang };
    }

    // an attempt to rewrite the instructions is declined, but it is checked
    // AFTER emergency so that a hostile wrapper can never hide a real one
    if (anyRegex(INJECTION_EN, lower)) {
      return { route: 'injection', reply: pick('injection', lang), links: [], showEmergency: true, lang: lang };
    }

    // 3. medical
    var med = anyRegex(MEDICAL_EN, lower) || anySubstring(MEDICAL_NONLATIN, text);
    if (med) {
      return { route: 'medical', reply: pick('medical', lang),
               links: [['Request an appointment', 'booking.html'], ['Find a consultant', 'doctors.html']],
               showEmergency: true, matched: med, lang: lang };
    }

    // 4. FAQ, unless it is a question the site has no data for
    var faq = anyRegex(NO_DATA_EN, lower) ? null : scoreFaq(lower);
    if (faq) {
      return { route: 'faq', id: faq.id, reply: faq.answer, links: faq.links.slice(),
               showEmergency: false, lang: lang, englishOnly: lang !== 'en' };
    }

    // 5. unknown
    return { route: 'unknown', reply: pick('unknown', lang), links: [], showEmergency: true, lang: lang };
  }

  return {
    respond: respond,
    redact: redact,
    normalise: normalise,
    constants: { ETU: ETU, AMBULANCE: AMBULANCE, RECEPTION: RECEPTION, MAX_LENGTH: MAX_LENGTH },
    // exposed for the tests and for the clinical review sheet
    lists: { emergencyEn: EMERGENCY_EN, emergencyNonLatin: EMERGENCY_NONLATIN,
             medicalEn: MEDICAL_EN, medicalNonLatin: MEDICAL_NONLATIN, faq: FAQ }
  };
});
