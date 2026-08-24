/* ================================================================
   APP / ROUTER JAVASCRIPT
   One HTML file with separate Home, Gallery and Contact views.
   Hash routes make Gallery and Contact behave like dedicated pages.
================================================================ */
(() => {
  const views = { home: document.getElementById('homeView'), gallery: document.getElementById('galleryView'), contact: document.getElementById('contactView') };
  const header = document.getElementById('siteHeader');
  const loader = document.getElementById('pageLoader');
  const routeLinks = [...document.querySelectorAll('[data-route]')];

  const setActive = route => routeLinks.forEach(link => link.classList.toggle('active', link.dataset.route === route && !link.dataset.scroll));
  const revealAll = () => {
    document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right').forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight * .92) setTimeout(() => el.classList.add('revealed'), Math.min(i * 40, 320));
    });
  };
  const showView = (route, target) => {
    Object.values(views).forEach(view => { if (view) { view.hidden = true; view.classList.remove('active-view'); } });
    const view = views[route] || views.home;
    view.hidden = false; view.classList.add('active-view');
    setActive(route);
    window.scrollTo({ top: target ? document.getElementById(target)?.offsetTop - 90 || 0 : 0, behavior: 'smooth' });
    setTimeout(revealAll, 120);
  };

  const navigate = (route, target, updateHash = true) => {
    if (updateHash) history.pushState({ route, target }, '', target && route === 'home' ? `#${target}` : `#${route}`);
    showView(route, target);
  };

  routeLinks.forEach(link => link.addEventListener('click', event => {
    const route = link.dataset.route || 'home';
    const target = link.dataset.scroll || null;
    event.preventDefault();
    navigate(route, target);
  }));
  window.addEventListener('popstate', () => resolveHash(false));
  window.addEventListener('hashchange', () => resolveHash(false));

  function resolveHash(smooth = true) {
    const hash = window.location.hash.replace('#', '') || 'home';
    if (hash === 'about' || hash === 'services' || hash === 'client-reviews' || hash === 'clients') navigate('home', hash, false);
    else if (hash === 'gallery') navigate('gallery', null, false);
    else if (hash === 'contact') navigate('contact', null, false);
    else navigate('home', null, false);
    if (!smooth) window.scrollTo({ top: (hash !== 'home' && views.home && !views.home.hidden) ? (document.getElementById(hash)?.offsetTop || 0) - 90 : 0, behavior: 'auto' });
  }

  window.addEventListener('load', () => {
    setTimeout(() => loader?.classList.add('hide'), 500);
    resolveHash(false);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); } }), { threshold: .12 });
    document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right').forEach(el => observer.observe(el));
  });
})();
