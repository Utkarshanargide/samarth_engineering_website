/* ================================================================
   TESTIMONIALS JAVASCRIPT
   Lightweight slider with arrows and dot navigation.
================================================================ */
(() => {
  const cards = [...document.querySelectorAll('.testimonial-card')];
  const dots = [...document.querySelectorAll('#testimonialDots button')];
  const prev = document.getElementById('testimonialPrev');
  const next = document.getElementById('testimonialNext');
  if (!cards.length) return;
  let index = 0;
  const show = i => {
    index = (i + cards.length) % cards.length;
    cards.forEach((card, n) => card.classList.toggle('active', n === index));
    dots.forEach((dot, n) => dot.classList.toggle('active', n === index));
  };
  prev?.addEventListener('click', () => show(index - 1));
  next?.addEventListener('click', () => show(index + 1));
  dots.forEach((dot, n) => dot.addEventListener('click', () => show(n)));
  let timer = setInterval(() => show(index + 1), 6500);
  [prev,next,...dots].forEach(el => el?.addEventListener('click', () => { clearInterval(timer); timer = setInterval(() => show(index + 1), 6500); }));
})();
