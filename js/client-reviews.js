/* ================================================================
   CLIENT REVIEWS JAVASCRIPT
   Automatic horizontal slider. No arrows or manual controls.
================================================================ */
(() => {
  const viewport = document.getElementById('clientReviewTrack');
  const track = viewport?.querySelector('.client-review-track');
  const cards = track ? [...track.querySelectorAll('.client-review-card')] : [];
  if (!viewport || !track || cards.length <= 3) return;

  let index = 0;
  let timer;
  let paused = false;

  const getStep = () => {
    const card = cards[0];
    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || 0);
    return card.getBoundingClientRect().width + gap;
  };

  const visibleCards = () => {
    const width = viewport.clientWidth;
    const cardWidth = cards[0].getBoundingClientRect().width;
    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || 0);
    return Math.max(1, Math.round((width + gap) / (cardWidth + gap)));
  };

  const showNext = () => {
    if (paused) return;
    const maxIndex = Math.max(0, cards.length - visibleCards());
    index += 1;
    if (index > maxIndex) index = 0;
    track.style.transform = `translate3d(${-index * getStep()}px, 0, 0)`;
  };

  const start = () => {
    clearInterval(timer);
    timer = setInterval(showNext, 5200);
  };

  viewport.addEventListener('mouseenter', () => { paused = true; });
  viewport.addEventListener('mouseleave', () => { paused = false; });
  viewport.addEventListener('focusin', () => { paused = true; });
  viewport.addEventListener('focusout', () => { paused = false; });

  window.addEventListener('resize', () => {
    index = Math.min(index, Math.max(0, cards.length - visibleCards()));
    track.style.transform = `translate3d(${-index * getStep()}px, 0, 0)`;
  });

  start();
})();
