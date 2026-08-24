/* ================================================================
   DEDICATED GALLERY PAGE
   Lightbox interaction for the PDF-sourced gallery cards.
================================================================ */
(() => {
  const items = [...document.querySelectorAll('.gallery-page-card')];
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const caption = document.getElementById('lightboxCaption');
  const close = document.getElementById('lightboxClose');

  if (!items.length || !lightbox || !lightboxImage || !caption) return;

  const openBox = item => {
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.dataset.title || '';
    caption.textContent = item.dataset.title || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };

  const closeBox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  items.forEach(item => item.addEventListener('click', () => openBox(item)));
  close?.addEventListener('click', closeBox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeBox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBox(); });
})();
