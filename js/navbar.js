/* ================================================================
   NAVBAR JAVASCRIPT
   Mobile menu, active link state and route-aware navigation hooks.
================================================================ */
(() => {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (event) => {
    const link = event.target.closest('.nav-link');
    if (link) menu.classList.remove('open');
  });
})();
