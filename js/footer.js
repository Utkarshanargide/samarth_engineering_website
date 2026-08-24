/* ================================================================
   FOOTER JAVASCRIPT
   Current year and smooth navigation fallback.
================================================================ */
(() => {
  const year = document.getElementById('currentYear');
  if (year) year.textContent = new Date().getFullYear();
})();
