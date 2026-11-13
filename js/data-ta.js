// Tamil names for departments and specialties.
//
// Week 20, mirroring js/data-si.js and registering through the same
// mechanism in js/data-terms.js.
//
// CLINICAL REVIEW OUTSTANDING, AND THIS IS THE FILE WHERE IT MATTERS MOST.
// These are the terms a patient reads to work out where to go. They use
// standard Tamil medical vocabulary, but they were written by a developer,
// not by a clinician and not by a certified medical translator.
//
// A department name that sends a patient to the wrong floor is a safety
// problem, not a copy problem. Nothing here should be treated as checked
// until a Tamil-speaking member of clinical staff has gone through it. An
// entry removed from this file falls back to English, which is always safe;
// an entry that is wrong is not. If in doubt, delete the line.

(function () {
  'use strict';

  var DEPARTMENTS_TA = {
    'general-medicine': 'பொது மருத்துவப் பிரிவு',
    'emergency': 'அவசர சிகிச்சைப் பிரிவு',
    'operation-theater': 'அறுவை சிகிச்சை அறை',
    'subfertility': 'கருத்தரிப்பு சிகிச்சைப் பிரிவு',
    'skin-care': 'தோல் நோய்ப் பிரிவு',
    'laboratory': 'ஆய்வுகூடம்',
    'pharmacy': 'மருந்தகம்',
    'cardiology': 'இதய நோய் மற்றும் எக்கோ கார்டியோகிராம்',
    'radiology': 'கதிரியக்கவியல் மற்றும் உருவப்பதிவு',
    'respiratory': 'சுவாசம் மற்றும் நுரையீரல் பரிசோதனை',
    'endoscopy': 'வீடியோ எண்டோஸ்கோபி மற்றும் கொலனோஸ்கோபி',
    'ent-audiometry': 'காது மூக்கு தொண்டை மற்றும் செவித்திறன் பரிசோதனை',
    'eye-care': 'கண் பராமரிப்பு மற்றும் கண்ணாடி',
    'dental': 'பல் சிகிச்சை',
    'physiotherapy': 'இயன்முறை மருத்துவம் மற்றும் மறுவாழ்வு',
    'speech-therapy': 'பேச்சு சிகிச்சை',
    'paediatrics': 'குழந்தை நல மருத்துவம்',
    'obgyn': 'மகப்பேறு மற்றும் மகளிர் நோய்ப் பிரிவு',
    'mental-health': 'மனநல சேவை',
    'nephrology': 'சிறுநீரக நோய்ப் பிரிவு'
  };

  var SPECIALTIES_TA = {
    'Consultant Physician': 'ஆலோசகர் மருத்துவர்',
    'Consultant Cardiologist': 'ஆலோசகர் இதய நோய் நிபுணர்',
    'Consultant Chest Physician': 'ஆலோசகர் நுரையீரல் நோய் நிபுணர்',
    'Consultant Dermatologist': 'ஆலோசகர் தோல் நோய் நிபுணர்',
    'Consultant ENT Surgeon': 'ஆலோசகர் காது மூக்கு தொண்டை அறுவை சிகிச்சை நிபுணர்',
    'Consultant Eye Surgeon': 'ஆலோசகர் கண் அறுவை சிகிச்சை நிபுணர்',
    'Consultant Hematologist & Orthopedic Surgeon': 'ஆலோசகர் இரத்த நோய் மற்றும் எலும்பு அறுவை சிகிச்சை நிபுணர்',
    'Consultant Histopathologist': 'ஆலோசகர் திசு நோயியல் நிபுணர்',
    'Consultant Nephrologist': 'ஆலோசகர் சிறுநீரக நோய் நிபுணர்',
    'Consultant OB/GYN': 'ஆலோசகர் மகப்பேறு மற்றும் மகளிர் நோய் நிபுணர்',
    'Consultant Pediatric Cardiologist': 'ஆலோசகர் குழந்தை இதய நோய் நிபுணர்',
    'Consultant Pediatrician': 'ஆலோசகர் குழந்தை நல மருத்துவர்',
    'Consultant Psychiatrist': 'ஆலோசகர் மனநல மருத்துவர்',
    'Consultant Psychotherapist & Psychologist': 'ஆலோசகர் உளவியல் சிகிச்சையாளர் மற்றும் உளவியலாளர்',
    'Consultant Radiologist': 'ஆலோசகர் கதிரியக்கவியல் நிபுணர்',
    'Consultant Respiratory Physician': 'ஆலோசகர் சுவாச நோய் நிபுணர்',
    'Consultant STD': 'ஆலோசகர் பால்வினை நோய் நிபுணர்',
    'Dental Surgeon': 'பல் அறுவை சிகிச்சை நிபுணர்',
    'Dietitian': 'ஊட்டச்சத்து நிபுணர்',
    'Physiotherapist': 'இயன்முறை மருத்துவர்',
    'Speech Therapist': 'பேச்சு சிகிச்சையாளர்',
    'Surgeon': 'அறுவை சிகிச்சை நிபுணர்'
  };

  window.hospitalTermDicts = window.hospitalTermDicts || [];
  window.hospitalTermDicts.push({
    code: 'ta',
    departments: DEPARTMENTS_TA,
    specialties: SPECIALTIES_TA
  });
})();
