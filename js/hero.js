/* ================================================================
   HERO JAVASCRIPT
   Three-image automatic horizontal hero slider.
   Existing hero images, title, description and CTA are preserved.
================================================================ */
(() => {
  const hero = document.querySelector('.hero');
  const slidesViewport = document.querySelector('.hero-slides');
  const track = document.querySelector('.hero-track');
  const slides = document.querySelectorAll('.hero-slide');

  if (!hero || !slidesViewport || !track || slides.length < 2) return;

  let currentIndex = 0;
  let timer = null;
  let isTransitioning = false;
  const HOLD_TIME = 5000;
  const TRANSITION_TIME = 900;

  const showSlide = (index) => {
    if (isTransitioning) return;
    isTransitioning = true;
    currentIndex = index % slides.length;
    track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

    window.setTimeout(() => {
      isTransitioning = false;
      scheduleNext();
    }, TRANSITION_TIME);
  };

  const scheduleNext = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      showSlide(currentIndex + 1);
    }, HOLD_TIME);
  };

  // Start with the first existing image, then move left while the next
  // image enters from the right as one continuous horizontal track.
  track.style.transform = 'translate3d(0, 0, 0)';
  scheduleNext();

  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight) {
      const grid = document.querySelector('.hero-grid');
      if (grid) grid.style.transform = `translateY(${window.scrollY * 0.08}px)`;
    }
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      window.clearTimeout(timer);
    } else if (!isTransitioning) {
      scheduleNext();
    }
  });
})();
