// Tamil interface strings.
//
// Added in Week 19, when the engine became a registry. Puttalam District has
// a substantial Tamil-speaking population and the site offered them nothing
// but English, so this is a gap rather than a nicety.
//
// WHAT IS DELIBERATELY NOT HERE. This file covers the interface: the
// emergency bar, navigation, page headings, form labels, buttons and the
// repeated links. It does not cover the long descriptive paragraphs — the
// "why choose us" copy, the award write-ups, the service descriptions.
//
// That is not an oversight. Those paragraphs are hospital marketing copy
// about accreditations and clinical capability, and a developer inventing
// them in a language he does not write would produce text the hospital has
// never approved, making claims on its behalf, which nobody on staff can
// check. Any key absent from this file falls back to the English in the
// markup, so a Tamil-speaking visitor gets Tamil navigation and an English
// paragraph — readable, and honest about what has been translated.
//
// The outstanding copy is listed in docs/TAMIL_CONTENT_OUTSTANDING.md for
// the hospital to supply.
//
// REVIEW OUTSTANDING. The terms below use standard Tamil hospital and
// medical vocabulary, but they were written by a developer, not a certified
// medical translator. A wrong department name sends a patient to the wrong
// floor, so every entry needs sign-off from a Tamil-speaking member of
// staff before the language is announced to patients. An absent entry is
// safe; a wrong one is not.

(function () {
  'use strict';

  var TAMIL = {
    // --- emergency bar: highest-stakes strings on the site ---
    'bar.open': 'நாளொன்றுக்கு 24 மணி நேரம், ஆண்டுக்கு 365 நாட்களும் திறந்திருக்கும்',
    'bar.emergency': 'அவசர சிகிச்சைப் பிரிவு (ETU):',
    'bar.ambulance': 'அம்புலன்ஸ்:',

    // --- navigation ---
    'nav.home': 'முகப்பு',
    'nav.about': 'எங்களைப் பற்றி',
    'nav.services': 'சேவைகள்',
    'nav.doctors': 'மருத்துவர்கள்',
    'nav.departments': 'பிரிவுகள்',
    'nav.insurance': 'காப்புறுதி',
    'nav.news': 'செய்திகள்',
    'nav.careers': 'வேலைவாய்ப்பு',
    'nav.booking': 'முன்பதிவு',
    'nav.contact': 'தொடர்பு',

    // --- homepage: headings and buttons only ---
    'home.bookCta': 'சந்திப்பு ஒன்றை முன்பதிவு செய்யுங்கள்',
    'home.findDoctor': 'மருத்துவரைத் தேடுங்கள்',
    'home.helpTitle': 'நாங்கள் உங்களுக்கு எவ்வாறு உதவ முடியும்?',
    'home.quickDepartments': 'பிரிவுகள்',
    'home.quickDoctors': 'எங்கள் மருத்துவர்கள்',
    'home.quickServices': 'சேவைகள்',
    'home.quickBooking': 'சந்திப்பு முன்பதிவு',
    'home.quickInsurance': 'காப்புறுதி மற்றும் கட்டணம்',
    'home.quickFindUs': 'எங்களைக் கண்டறியுங்கள்',
    'home.departmentsTitle': 'பிரிவுகள்',
    'home.viewAllDepartments': 'அனைத்துப் பிரிவுகளையும் பார்க்க →',
    'home.specialistsTitle': 'எங்கள் நிபுணர் மருத்துவர்கள்',
    'home.viewAllDoctors': 'நிபுணர் மருத்துவர்கள் 28 பேரையும் பார்க்க →',
    'home.whyTitle': 'எங்களைத் தேர்ந்தெடுப்பது ஏன்',
    'home.factDoctors': 'நிபுணர் மருத்துவர்கள்',
    'home.newsTitle': 'செய்திகள் மற்றும் விருதுகள்',
    'home.moreNews': 'மேலும் செய்திகள் →',
    'home.visitTitle': 'எங்களைச் சந்திக்க வாருங்கள்',
    'home.address': 'முகவரி:',
    'home.hotline': 'தொலைபேசி:',
    'home.email': 'மின்னஞ்சல்:',
    'home.fullContact': 'முழுத் தொடர்பு விவரங்கள் மற்றும் பிரிவு தொலைபேசி எண்கள் →',

    // --- service and facility names (not their descriptions) ---
    'home.etu': 'அவசர சிகிச்சைப் பிரிவு',
    'home.specialist': 'நிபுணர் ஆலோசனை',
    'home.lab': 'ஆய்வுகூடம்',
    'home.pharmacy': 'மருந்தகம்',
    'svc.etu': 'அவசர சிகிச்சைப் பிரிவு',
    'svc.specialist': 'நிபுணர் ஆலோசனை',
    'svc.lab': 'ஆய்வுகூடம்',
    'svc.pharmacy': 'மருந்தகம்',
    'svc.theatre': 'அறுவை சிகிச்சை அறை',
    'svc.physio': 'இயன்முறை மருத்துவம் மற்றும் மறுவாழ்வு',
    'svc.ultrasound': 'அல்ட்ராசவுண்ட் ஸ்கேன் (2D/3D/4D)',
    'svc.ambulance': 'அம்புலன்ஸ் சேவை',

    // --- specialties ---
    'spec.cardiologist': 'இதய நோய் நிபுணர்',
    'spec.paediatrician': 'குழந்தை நல மருத்துவர்',
    'spec.surgeon': 'அறுவை சிகிச்சை நிபுணர்',
    'spec.obgyn': 'மகப்பேறு மற்றும் மகளிர் நோய் நிபுணர்',

    // --- contact / insurance ---
    'contact.sendMessage': 'எங்களுக்குச் செய்தி அனுப்புங்கள்',
    'contact.details': 'மருத்துவமனை விவரங்கள்',
    'ins.providers': 'ஏற்றுக்கொள்ளப்படும் காப்புறுதி நிறுவனங்கள்',
    'ins.billing': 'கட்டணம் மற்றும் பணம் செலுத்தும் முறை',
    'ins.support': 'கட்டண உதவி',

    // --- repeated links ---
    'link.viewDepartment': 'பிரிவைப் பார்க்க →',
    'link.viewProfile': 'விவரங்களைப் பார்க்க →',

    // --- page banners ---
    'page.services': 'எங்கள் சேவைகள்',
    'page.doctors': 'எங்கள் மருத்துவர்கள்',
    'page.departments': 'பிரிவுகள்',
    'page.about': 'எங்களைப் பற்றி',
    'page.contact': 'தொடர்பு',
    'page.insurance': 'காப்புறுதி மற்றும் கட்டணம்',
    'page.news': 'செய்திகள் மற்றும் நிகழ்வுகள்',
    'page.careers': 'வேலை வாய்ப்புகள்',
    'page.booking': 'சந்திப்பு முன்பதிவு',

    // --- booking form ---
    'booking.notEmergency': 'இந்தப் படிவம் அவசர நிலைகளுக்கானது அல்ல.',
    'booking.emergencyText': 'உங்களுக்கு அவசர மருத்துவ உதவி தேவைப்பட்டால், அவசர சிகிச்சைப் பிரிவை அல்லது அம்புலன்ஸ் சேவையை உடனே தொலைபேசியில் அழையுங்கள். இந்தப் படிவத்திற்கான பதிலுக்குக் காத்திருக்க வேண்டாம்.',
    'booking.intro': 'உங்கள் விவரங்களை அனுப்புங்கள். நேரத்தை உறுதிப்படுத்த எங்கள் வரவேற்புப் பணியாளர்கள் உங்களைத் திரும்ப அழைப்பார்கள்.',
    'booking.name': 'முழுப் பெயர்',
    'booking.phone': 'தொலைபேசி எண்',
    'booking.emailLabel': 'மின்னஞ்சல்',
    'booking.optional': '(கட்டாயமில்லை)',
    'booking.department': 'பிரிவு',
    'booking.noPreference': 'விருப்பம் இல்லை',
    'booking.doctor': 'விருப்பமான மருத்துவர்',
    'booking.date': 'விருப்பமான தேதி',
    'booking.reason': 'வருகைக்கான காரணம்',
    'booking.byPhone': 'தொலைபேசி மூலமாகவும் முன்பதிவு செய்யலாம்:',
    'booking.invalidPhone': 'சரியான தொலைபேசி எண்ணை உள்ளிடவும், எ.கா: 071 401 9149.',
    'booking.pastDate': 'கடந்த தேதியை அல்லாமல் வேறு தேதியைத் தேர்ந்தெடுக்கவும்.',
    'booking.notSentLead': 'இந்தப் படிவம் இன்னும் வரவேற்புப் பணியாளர்களுடன் இணைக்கப்படவில்லை, எனவே உங்கள் கோரிக்கை அனுப்பப்படவில்லை. தயவுசெய்து அழைக்கவும் ',
    'booking.notSentTail': ' — இணய முன்பதிவு விரைவில் வரவிருக்கிறது.',
    'booking.timeLabel': 'விருப்பமான நேரம்',
    'booking.timeAny': 'எந்த நேரமும்',
    'booking.timeMorning': 'காலை',
    'booking.timeEvening': 'மதியம் அல்லது மாலை',
    'booking.visitLabel': 'இது உங்கள் முதல் வருகையா?',
    'booking.visitFirst': 'முதல் வருகை',
    'booking.visitReturning': 'முன்பு வந்திருக்கிறேன்',
    'booking.summaryTitle': 'உங்கள் கோரிக்கை — அழைக்கும் போது வாசிக்கவும்',
    'booking.copy': 'இந்த விவரங்களை நகலெடு',
    'booking.copied': 'நகலெடுக்கப்பட்டது.',
    'booking.copyFailed': 'நகலெடுக்க முடியவில்லை. தயவுசெய்து விவரங்களை வாசிக்கவும்.',
    'booking.submit': 'கோரிக்கையை அனுப்பு',

    // --- doctor directory ---
    'directory.label': 'பெயர் அல்லது சிறப்புத்துறை மூலம் தேடுங்கள்',
    'directory.placeholder': 'எ.கா: இதய நோய் நிபுணர்',

    // --- news and events ---
    'news.backToAll': '← அனைத்துச் செய்திகள்',
    'news.notFound': 'கட்டுரை கிடைக்கவில்லை',
    'news.notFoundBody': 'அந்த உருப்படியைக் கண்டுபிடிக்க முடியவில்லை. இணைப்பு காலாவதியாகியிருக்கலாம்.',

    // --- careers ---
    'careers.openings': 'வெற்றிடங்கள்',
    'careers.howToApply': 'விண்ணப்பிக்கும் முறை',
    'careers.applyIntro': 'பாலசூரிய மருத்துவமனை (தனியார்) நிறுவனத்தின் மனிதவள மேலாளரைத் தொடர்பு கொள்ளுங்கள்:',
    'careers.phone': 'தொலைபேசி:',
    'careers.email': 'மின்னஞ்சல்:',
    'careers.requirements': 'தேவையான தகுதிகள்',
    'careers.backToAll': '← அனைத்து வெற்றிடங்கள்',
    'careers.notFound': 'பதவி கிடைக்கவில்லை',
    'careers.notFoundBody': 'அந்தப் பதவியைக் கண்டுபிடிக்க முடியவில்லை. இணைப்பு காலாவதியாகியிருக்கலாம்.',
    'careers.closedNotice': 'இந்தப் பதவி இப்போது மூடப்பட்டுள்ளது. பழைய இணைப்புகள் விளக்கமளிக்கும் வகையில் இது இங்கே வைக்கப்பட்டுள்ளது.',

    // --- strings that scripts build, not markup (Week 20) ---
    'directory.noResults': 'அந்தத் தேடலுக்கு பொருந்தும் மருத்துவர் கிடைக்கவில்லை. வேறு பெயர் அல்லது சிறப்புத்துறை மூலம் தேடுங்கள்.',
    'directory.found': '{n} மருத்துவர்கள் கிடைத்தனர்',
    'careers.closedShort': 'இந்தப் பதவி இப்போது மூடப்பட்டுள்ளது.',
    'careers.noOpenings': 'தற்போது வெற்றிடங்கள் இல்லை. தயவுசெய்து பின்னர் பார்க்கவும்.',
    'news.filterAll': 'அனைத்தும்',
    'booking.missingFields': 'தயவுசெய்து உங்கள் பெயர், தொலைபேசி எண் மற்றும் விருப்பமான தேதியை நிரப்பவும்.',

    // --- floating quick actions (UI refresh) ---
    'quick.etu': 'அவசரம்',
    'quick.etuAria': 'அவசர சிகிச்சைப் பிரிவை அழைக்கவும்',
    'quick.ambulance': 'அம்புலன்ஸ்',
    'quick.ambulanceAria': 'அம்புலன்ஸ் சேவையை அழைக்கவும்',
    'quick.book': 'முன்பதிவு',
    'quick.bookAria': 'சந்திப்பு முன்பதிவு செய்யவும்',

    // --- help panel ---
    'quick.chat': 'உதவி',
    'quick.chatAria': 'உதவி பலகத்தைத் திறக்கவும்',
    'quick.chatTitle': 'நாங்கள் எவ்வாறு உதவ முடியும்?',
    'quick.chatClose': 'மூடு',
    'quick.chatNote': 'இந்த உதவி மருத்துவமனைக்கு வருவது தொடர்பான கேள்விகளுக்கு பதிலளிக்கிறது. மருத்துவ ஆலோசனை வழங்காது.',
    'quick.chatBook': 'சந்திப்பு முன்பதிவு செய்ய',
    'quick.chatDoctor': 'நிபுணர் மருத்துவரைத் தேடு',
    'quick.chatDept': 'பிரிவுகளைப் பார்க்க',
    'quick.chatHours': 'நேரம் மற்றும் இடம்',
    'quick.chatBilling': 'காப்புறுதி மற்றும் கட்டணம்',
    'quick.chatPerson': 'ஒருவரிடம் பேச:',
    'quick.chatUrgent': 'மருத்துவ அவசரமா?',
    'quick.chatUrgentText': 'உடனடியாக அவசர சிகிச்சைப் பிரிவை அழைக்கவும், இங்கே காத்திருக்க வேண்டாம்.',

    // --- shared ---
    'common.skipToContent': 'உள்ளடக்கத்திற்குச் செல்க',
    'common.footer': '© 2026 பாலசூரிய தனியார் மருத்துவமனை. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
  };

  window.hospitalI18nDicts = window.hospitalI18nDicts || [];
  window.hospitalI18nDicts.push({ code: 'ta', strings: TAMIL });
})();
