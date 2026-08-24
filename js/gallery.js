/* ================================================================
   GALLERY JAVASCRIPT
   Filter buttons and image lightbox for the dedicated gallery view.
================================================================ */
(() => {
  const filters = document.getElementById('galleryFilters');
  const items = [...document.querySelectorAll('.gallery-item')];
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const caption = document.getElementById('lightboxCaption');
  const close = document.getElementById('lightboxClose');
  filters?.addEventListener('click', e => {
    const button = e.target.closest('button[data-filter]');
    if (!button) return;
    filters.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    items.forEach(item => item.style.display = filter === 'all' || item.dataset.category === filter ? '' : 'none');
  });
  items.forEach(item => item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.dataset.title;
    caption.textContent = item.dataset.title;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
    document.body.classList.add('no-scroll');
  }));
  const closeBox = () => { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); document.body.classList.remove('no-scroll'); };
  close?.addEventListener('click', closeBox);
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeBox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBox(); });
})();
