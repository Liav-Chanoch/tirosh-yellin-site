// Menu, a-frame style. Builds the menu layer once and wires the hamburger.
// Each page sets <body data-root="..."> to the path back to the site root ("" on the homepage, "../" inside a folder)
// and data-page="<slug>" to mark the current page.
// Homepage: a tap anywhere (or the hamburger) shrinks and freezes the hero video and shows the links.
// Inner pages: the hamburger opens the same layout over black, with the homepage still in the frame.
(() => {
  const root = document.body.dataset.root || '';
  const here = document.body.dataset.page || '';
  const video = document.querySelector('.hero video');
  const home = !!video;
  const items = [
    ['agency', 'Agency'],
    ['designers', 'Designers'],
    ['contact', 'Contact'],
  ];
  const ov = document.createElement('div');
  ov.className = 'ov' + (home ? '' : ' solid');
  ov.id = 'site-menu';
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-modal', 'true');
  ov.setAttribute('aria-label', 'Menu');
  const portrait = innerHeight > innerWidth;
  ov.innerHTML =
    (home ? '' : `<a class="mframe" href="${root}" aria-label="Home"><img src="${root}poster-${portrait ? 'mobile' : 'desktop'}.jpg" alt=""></a>`) +
    '<nav class="mnav"><ul>' +
    items.map(([slug, label]) =>
      `<li><a href="${root}${slug}/"${slug === here ? ' aria-current="page"' : ''}>${label}</a></li>`).join('') +
    '</ul></nav>';
  document.body.appendChild(ov);

  const btn = document.querySelector('.ico.menu');
  if (!btn) return;
  btn.setAttribute('aria-controls', 'site-menu');
  btn.setAttribute('aria-expanded', 'false');
  const isOpen = () => ov.classList.contains('open');

  const set = (open) => {
    ov.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    if (home) {
      document.body.dataset.menu = open ? 'open' : '';
      if (open) video.pause(); else { const r = video.play?.(); r?.catch?.(() => {}); }
    }
  };
  btn.addEventListener('click', (e) => { e.stopPropagation(); set(!isOpen()); });
  // a tap on the open layer, outside the links, closes it
  ov.addEventListener('click', (e) => { if (!e.target.closest('a')) set(false); });
  // homepage: a tap anywhere on the hero opens the menu
  if (home) document.querySelector('.hero').addEventListener('click', () => { if (!isOpen()) set(true); });
  addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { set(false); btn.focus({ preventScroll: true }); }
  });
})();
