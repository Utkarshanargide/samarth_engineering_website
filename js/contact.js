/* ================================================================
   CONTACT JAVASCRIPT
   Local form validation/demo response until the client supplies a backend.
================================================================ */
(() => {
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    note.textContent = 'Thank you — your enquiry is ready. Connect this form to the client email/CRM before launch.';
    note.style.color = '#252b8d';
    form.reset();
  });
})();
