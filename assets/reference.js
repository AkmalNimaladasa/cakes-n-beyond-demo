'use strict';
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const navButton = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('#site-nav');
if (navButton && mainNav) {
  const setMenu = open => {
    navButton.setAttribute('aria-expanded', String(open));
    navButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mainNav.classList.toggle('is-open', open);
  };
  navButton.hidden = false;
  navButton.closest('.mast').classList.add('is-enhanced');
  navButton.addEventListener('click', () => setMenu(navButton.getAttribute('aria-expanded') === 'false'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      navButton.focus();
    }
  });
}
const ticker = document.querySelector('.reference-ticker');
if (ticker) {
  const pause = ticker.querySelector('.ticker-pause');
  pause.hidden = motion.matches;
  pause.addEventListener('click', () => {
    const paused = ticker.toggleAttribute('data-paused');
    pause.setAttribute('aria-pressed', String(paused));
    pause.textContent = paused ? 'Resume' : 'Pause';
  });
  motion.addEventListener('change', event => {pause.hidden = event.matches;});
}
if ('IntersectionObserver' in window && !motion.matches) {
  const items = [...document.querySelectorAll('[data-reveal]')].filter(node => node.getBoundingClientRect().top > innerHeight);
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.removeAttribute('data-pending');
      reveal.unobserve(entry.target);
    }
  }, {threshold:.12});
  for (const node of items) {
    node.setAttribute('data-pending','');
    reveal.observe(node);
  }
}
const hero = document.querySelector('.reference-hero');
const orderDock = document.querySelector('.mobile-order');
if (hero && orderDock && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    orderDock.classList.toggle('is-contextual', !entry.isIntersecting && entry.boundingClientRect.top < 0);
  }).observe(hero);
}
const cinema = document.querySelector('.reference-film');
if (hero && cinema && 'IntersectionObserver' in window) {
  let inView = true;
  const sync = () => {
    if (!inView || motion.matches || document.hidden || navigator.connection?.saveData) {
      cinema.pause();
      cinema.removeAttribute('data-playing');
      return;
    }
    if (!cinema.getAttribute('src')) cinema.src = cinema.dataset.source;
    cinema.muted = true;
    cinema.play().catch(() => {});
  };
  cinema.addEventListener('playing', () => cinema.setAttribute('data-playing',''));
  cinema.addEventListener('error', () => cinema.removeAttribute('data-playing'));
  new IntersectionObserver(([entry]) => {inView = entry.isIntersecting; sync();}).observe(hero);
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
}
const noteTarget = document.querySelector('#order-form textarea[name=notes]');
const occasion = new URLSearchParams(location.search).get('occasion');
if (noteTarget && ['Birthday','Thank you','Just because'].includes(occasion) && !noteTarget.value) {
  noteTarget.value = 'Occasion: '+occasion;
}
