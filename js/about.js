/* ================================================================
   ABOUT JAVASCRIPT
   Scroll reveal is initialized here for the About media/copy elements.
================================================================ */
(() => {
  const elements = document.querySelectorAll('#about .reveal-left, #about .reveal-right');
  if (!('IntersectionObserver' in window)) { elements.forEach(el => el.classList.add('revealed')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
  }), { threshold: .15 });
  elements.forEach(el => observer.observe(el));
})();
