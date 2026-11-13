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

function handleSubmit(e) {
  e.preventDefault();
  const status = document.getElementById('booking-status');

  const name = document.getElementById('patient-name').value.trim();
  const phone = document.getElementById('patient-phone').value.trim();
  const date = document.getElementById('booking-date').value;

  if (!name || !phone || !date) {
    status.textContent = i18nText('booking.missingFields',
      'Please fill in your name, phone number, and preferred date.');
    status.className = 'form-status is-error';
    return;
  }

  // Sri Lankan numbers: 10 digits local (0XXXXXXXXX) or +94 followed by 9.
  const digits = phone.replace(/[\s-]/g, '');
  if (!/^(?:\+94\d{9}|0\d{9})$/.test(digits)) {
    status.textContent = 'Please enter a valid phone number, e.g. 071 401 9149.';
    status.className = 'form-status is-error';
    return;
  }

  if (new Date(date) < new Date(new Date().toDateString())) {
    status.textContent = 'Please choose a date that is not in the past.';
    status.className = 'form-status is-error';
    return;
  }

  status.innerHTML =
    'This form is not connected to reception yet, so your request has ' +
    '<strong>not</strong> been sent. Please call ' +
    '<a href="tel:+94322266266">032-226-6266</a> to book. ' +
    'Online booking is coming soon.';
  status.className = 'form-status is-warning';
}
