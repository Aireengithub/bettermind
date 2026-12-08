// Feature 1: FAQ accordion. Each button controls its associated answer.
document.querySelectorAll('.faq button').forEach(button => {
  button.addEventListener('click', () => {
    const answer = document.getElementById(button.getAttribute('aria-controls'));
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));
    answer.hidden = isOpen;
    button.querySelector('span').textContent = isOpen ? '+' : '−';
  });
});
// Feature 2: Live validation. No information is sent or stored.
const form = document.getElementById('contact-form');
if (form) {
  const fields = Array.from(form.querySelectorAll('input, textarea'));
  const status = document.getElementById('form-status');
  function validate(field) {
    let error = '';
    if (!field.value.trim()) error = 'Please complete this field.';
    else if (field.type === 'email' && !field.validity.valid) error = 'Enter a valid email address.';
    document.getElementById(field.id + '-error').textContent = error;
    field.setAttribute('aria-invalid', String(Boolean(error)));
    return !error;
  }
  fields.forEach(field => field.addEventListener('input', () => { validate(field); status.textContent = ''; }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const results = fields.map(validate);
    if (results.every(Boolean)) status.textContent = 'Validation successful. This demo does not send or store your message.';
    else { status.textContent = 'Please correct the highlighted fields.'; fields[results.indexOf(false)].focus(); }
  });
}
