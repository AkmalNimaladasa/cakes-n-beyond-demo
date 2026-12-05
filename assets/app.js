'use strict';
const theatre = document.querySelector('[data-theatre]');
if (theatre && matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
  theatre.addEventListener('pointermove', e => {
    const r = theatre.getBoundingClientRect();
    theatre.style.setProperty('--rx', ((.5 -(e.clientY-r.top)/r.height)*22)+'deg');
    theatre.style.setProperty('--ry', (((e.clientX-r.left)/r.width-.5)*29)+'deg');
  });
  theatre.addEventListener('pointerleave', () => {
    theatre.style.setProperty('--rx', '0deg'); theatre.style.setProperty('--ry', '0deg');
  });
}
const filters = [...document.querySelectorAll('[data-filter]')];
const photos = [...document.querySelectorAll('[data-category]')];
for (const btn of filters) btn.addEventListener('click', () => {
  const filter = btn.dataset.filter;
  filters.forEach(b => b.setAttribute('aria-pressed', String(b===btn)));
  photos.forEach(photo => {photo.hidden = filter!=='all' && photo.dataset.category!==filter;});
  document.querySelector('#filter-status').textContent = photos.filter(p=>!p.hidden).length+' posts shown';
});
const form = document.querySelector('#order-form');
if (form) {
  const date = form.elements.date;
  const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Colombo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  date.min = today;
  const params = new URLSearchParams(location.search);
  const item = params.get('item');
  if ([...form.elements.namedItem('item').options].some(o => o.value===item)) form.elements.namedItem('item').value = item;
  const ready = document.querySelector('#ready');
  form.hidden = false;
  form.addEventListener('input', () => {ready.hidden=true;});
  form.addEventListener('submit', e => {
    e.preventDefault();
    const values = new FormData(form);
    const get = key => String(values.get(key)||'').trim();
    if (!get('customer')) {form.elements.customer.focus();return;}
    const message = [
      'Hi Cakes n Beyond! Could I get availability and a quote for this order?',
      '', 'Name: '+get('customer'), 'Interested in: '+ get('item'),
      'Event date: '+get('date'), 'Guests / quantity: '+get('qty'),
      ...(get('area')?['Venue / area: '+get('area')]:[]),
      ...(get('notes')?['Design notes: '+get('notes')]:[]),
      '', 'Thank you!'
    ].join('\n');
    document.querySelector('#draft').textContent = message;
    document.querySelector('#launch').href = 'https://wa.me/94777996609?text='+encodeURIComponent(message);
    ready.hidden = false;
    document.querySelector('#preview-heading').focus();
  });
}

const film = document.querySelector('[data-atelier-film]');
if (film) {
  const video = film.querySelector('video');
  const switcher = document.querySelector('.film-motion');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let still = preference.matches || Boolean(navigator.connection?.saveData);
  let failed = false;
  let running = false;
  switcher.hidden = false;
  function syncFilm() {
    switcher.setAttribute('aria-pressed', String(still));
    if (!visible || still || failed || document.hidden) {
      video.pause();
      film.removeAttribute('data-playing');
      return;
    }
    if (!video.getAttribute('src')) {
      video.src = video.dataset.src;
      video.muted = true;
    }
    if (!running && video.paused) {
      running = true;
      video.play().catch(() => {}).finally(() => {running = false;});
    }
  }
  video.addEventListener('playing', () => {
    if (visible && !still && !failed && !document.hidden) film.setAttribute('data-playing','');
    else syncFilm();
  });
  video.addEventListener('error', () => {failed = true; switcher.hidden = true; syncFilm();});
  switcher.addEventListener('click', () => {still = !still; syncFilm();});
  preference.addEventListener('change', e => {still = e.matches; syncFilm();});
  document.addEventListener('visibilitychange', syncFilm);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {visible = entry.isIntersecting;syncFilm();},{threshold:.15}).observe(film);
  } else {
    visible = true; syncFilm();
  }
}
