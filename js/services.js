/* ================================================================
   SERVICES JAVASCRIPT
   The Services section intentionally uses a static three-card layout.
   No carousel or automatic rotation is applied.
================================================================ */
(() => {
  const cards = document.querySelectorAll('.service-card');
  if (!cards.length) return;

  cards.forEach((card) => {
    card.classList.remove('is-active');
  });
})();
