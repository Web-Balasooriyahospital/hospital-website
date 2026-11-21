/* Appointment request form: populates the department and doctor dropdowns
 * from js/data.js and validates before submitting.
 *
 * There is no backend yet, so nothing is transmitted — the form reports that
 * honestly rather than showing a fake "request sent" message, which would
 * leave a patient believing reception had their details. See README.
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('booking-form');
  if (!form) return;

  populateDepartments();
  populateDoctors();
  restrictDateToFuture();

  document.getElementById('booking-department')
    .addEventListener('change', (e) => populateDoctors(e.target.value));

  form.addEventListener('submit', handleSubmit);
});

// Both selects are rebuilt rather than appended to, so that a language
// change can simply call these again. Keeping the chosen value across the
// rebuild matters: changing language should not silently clear a department
// the patient already picked.
function populateDepartments() {
  const select = document.getElementById('booking-department');
  const chosen = select.value;
  select.textContent = '';
  select.appendChild(noPreferenceOption());
  DEPARTMENTS.forEach((dept) => {
    const opt = document.createElement('option');
    opt.value = dept.id;
    opt.textContent = departmentNameFor(dept.id, dept.name);
    select.appendChild(opt);
  });
  select.value = chosen;
}

function noPreferenceOption() {
  const none = document.createElement('option');
  none.value = '';
  none.textContent = i18nText('booking.noPreference', 'No preference');
  return none;
}

// Narrow the doctor list to the chosen department so the two fields can't
// disagree (e.g. Cardiology + a dental surgeon).
function populateDoctors(departmentId) {
  const select = document.getElementById('booking-doctor');
  const chosen = select.value;
  select.textContent = '';
  select.appendChild(noPreferenceOption());

  const list = departmentId ? doctorsInDepartment(departmentId) : DOCTORS;
  list.forEach((doc) => {
    const opt = document.createElement('option');
    opt.value = doc.id;
    // The name stays as it is - a consultant's name is not translated - but
    // the specialty beside it is.
    opt.textContent = `${doc.name} — ${specialtyFor(doc.specialty)}`;
    select.appendChild(opt);
  });
  select.value = chosen;
}

// The form is built by script, so none of it is reached by the markup-based
// translation. Rebuild both selects when the language changes.
document.addEventListener('languagechange', () => {
  const dept = document.getElementById('booking-department');
  if (!dept) return;
  populateDepartments();
  populateDoctors(dept.value);
});

// A past appointment date is always a mistake; block it in the picker.
function restrictDateToFuture() {
  const input = document.getElementById('booking-date');
  input.min = new Date().toISOString().slice(0, 10);
}

// Marks the fields a message is about, so the error is attached to the
// inputs and not only announced once into the air. aria-invalid is what a
// screen reader reads out when the user later arrives at the field, and
// moving focus to the first bad one saves them hunting for it.
function markInvalid(ids) {
  ['patient-name', 'patient-phone', 'booking-date'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    if (ids.indexOf(id) === -1) {
      el.removeAttribute('aria-invalid');
    } else {
      el.setAttribute('aria-invalid', 'true');
    }
  });
  if (ids.length) {
    var first = document.getElementById(ids[0]);
    if (first) first.focus();
  }
}

function showError(message, ids) {
  var status = document.getElementById('booking-status');
  status.textContent = message;
  status.className = 'form-status is-error';
  markInvalid(ids);
}

function handleSubmit(e) {
  e.preventDefault();
  const status = document.getElementById('booking-status');

  const name = document.getElementById('patient-name').value.trim();
  const phone = document.getElementById('patient-phone').value.trim();
  const date = document.getElementById('booking-date').value;

  if (!name || !phone || !date) {
    const missing = [];
    if (!name) missing.push('patient-name');
    if (!phone) missing.push('patient-phone');
    if (!date) missing.push('booking-date');
    showError(i18nText('booking.missingFields',
      'Please fill in your name, phone number, and preferred date.'), missing);
    return;
  }

  // Sri Lankan numbers: 10 digits local (0XXXXXXXXX) or +94 followed by 9.
  const digits = phone.replace(/[\s-]/g, '');
  if (!/^(?:\+94\d{9}|0\d{9})$/.test(digits)) {
    showError(i18nText('booking.invalidPhone',
      'Please enter a valid phone number, e.g. 071 401 9149.'), ['patient-phone']);
    return;
  }

  if (new Date(date) < new Date(new Date().toDateString())) {
    showError(i18nText('booking.pastDate',
      'Please choose a date that is not in the past.'), ['booking-date']);
    return;
  }

  markInvalid([]);

  // Built from nodes rather than innerHTML so the phone number is a real
  // link that no translation can accidentally overwrite, and so nothing
  // typed into the form could ever reach the page as markup.
  status.textContent = '';
  status.appendChild(document.createTextNode(
    i18nText('booking.notSentLead',
      'This form is not connected to reception yet, so your request has not '
      + 'been sent. Please call ') ));
  const tel = document.createElement('a');
  tel.href = 'tel:+94322266266';
  tel.textContent = '032-226-6266';
  status.appendChild(tel);
  status.appendChild(document.createTextNode(
    i18nText('booking.notSentTail',
      ' to book. Online booking is coming soon.') ));
  status.className = 'form-status is-warning';
}
