// Full-screen menu overlay. Builds the overlay once, wires the hamburger.
// Each page sets <body data-root="..."> to the path back to the site root ("" on the homepage, "../" inside a folder).
(() => {
  const root = document.body.dataset.root || '';
  const here = document.body.dataset.page || '';
  const items = [
    ['designers', 'Designers'],
    ['about', 'About'],
    ['press', 'Press'],
    ['contact', 'Contact'],
  ];
  const ov = document.createElement('div');
  ov.className = 'ov';
  ov.id = 'site-menu';
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-modal', 'true');
  ov.setAttribute('aria-label', 'Menu');
  ov.innerHTML =
    '<nav><ul>' +
    items.map(([slug, label]) =>
      `<li><a href="${root}${slug}/"${slug === here ? ' aria-current="page"' : ''}>${label}</a></li>`).join('') +
    '</ul></nav>' +
    `<div class="ov-foot"><a href="${root}">Home</a><a href="https://www.instagram.com/titi_the_agent/" target="_blank" rel="noopener">Instagram</a></div>`;
  document.body.appendChild(ov);

  const btn = document.querySelector('.ico.menu');
  if (!btn) return;
  btn.setAttribute('aria-controls', 'site-menu');
  btn.setAttribute('aria-expanded', 'false');

  const set = (open) => {
    ov.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    if (open) setTimeout(() => ov.querySelector('a')?.focus({ preventScroll: true }), 60);
    else btn.focus({ preventScroll: true });
  };
  btn.addEventListener('click', () => set(!ov.classList.contains('open')));
  ov.addEventListener('click', (e) => { if (e.target === ov) set(false); });
  addEventListener('keydown', (e) => {
    if (!ov.classList.contains('open')) return;
    if (e.key === 'Escape') set(false);
    if (e.key === 'Tab') { // keep focus inside the menu and its close button
      const f = [btn, ...ov.querySelectorAll('a')];
      const i = f.indexOf(document.activeElement);
      const n = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i === f.length - 1 ? 0 : i + 1);
      e.preventDefault(); f[n].focus();
    }
  });
})();
