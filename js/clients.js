/* ================================================================
   OUR CLIENTS AUTO-SCROLL
   Smooth continuous horizontal logo marquee.
================================================================ */
(() => {
  const viewport = document.getElementById('clientLogoViewport');
  const track = document.getElementById('clientLogoTrack');
  if (!viewport || !track) return;

  const originals = [...track.children];
  originals.forEach(item => track.appendChild(item.cloneNode(true)));

  let x = 0;
  let paused = false;
  let halfWidth = 0;
  const speed = 0.65;

  const measure = () => {
    halfWidth = track.scrollWidth / 2;
    if (halfWidth > 0) x = ((x % halfWidth) + halfWidth) % halfWidth;
  };

  const tick = () => {
    if (!paused && halfWidth > 0) {
      x -= speed;
      if (Math.abs(x) >= halfWidth) x += halfWidth;
      track.style.transform = `translate3d(${x}px,0,0)`;
    }
    requestAnimationFrame(tick);
  };

  viewport.addEventListener('mouseenter', () => { paused = true; });
  viewport.addEventListener('mouseleave', () => { paused = false; });
  viewport.addEventListener('touchstart', () => { paused = true; }, { passive: true });
  viewport.addEventListener('touchend', () => { setTimeout(() => { paused = false; }, 900); }, { passive: true });
  window.addEventListener('resize', measure);
  measure();
  requestAnimationFrame(tick);
})();
