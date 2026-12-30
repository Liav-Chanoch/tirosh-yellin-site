// Menu, a-frame style. Builds the menu layer once and wires the hamburger.
// Each page sets <body data-root="..."> to the path back to the site root ("" on the homepage, "../" inside a folder)
// and data-page="<slug>" to mark the current page.
// Homepage: a tap anywhere (or the hamburger) smoothly shrinks and freezes the hero video and shows the links.
// Inner pages: the hamburger opens the same layout over black, with the homepage still in the frame.
(() => {
  const root = document.body.dataset.root || '';
  const here = document.body.dataset.page || '';
  const video = document.querySelector('.hero video');
  const home = !!video;
  // the three flower colours, in menu order: hovering a link shows that flower's full colour in the frame
  const FLOWERS = ['rose', 'coral', 'leaf'];
  const IMGV = '?v=10';
  // the wordmark stays at its homepage size and place while the picture shrinks (like a-frame):
  // a cut-out of the film's wordmark (with its soft dark oval) placed exactly where the film shows it.
  // x/y/w/h: the cut-out's box inside the film frame (W x H), from bake4.py
  // vector wordmark (SVG) drawn over the whole video canvas, so it lines up with the burned-in one at any size
  const LOGO = { d: { x: 0, y: 0, w: 1920, h: 1280, W: 1920, H: 1280 }, m: { x: 0, y: 0, w: 1080, h: 1920, W: 1080, H: 1920 } };
  const logo = document.createElement('img'); logo.className = 'mlogo'; logo.alt = ''; logo.setAttribute('aria-hidden', 'true');
  // the wordmark group in canvas units: centre line of TIROSH YELLIN + AGENCY, AGENCY's bottom, and the mark's width (ova.py)
  const GROUP = { d: { c: 651.5, b: 761.3, w: 1074.3 }, m: { c: 1151.5, b: 1240, w: 864 } };
  const placeLogo = () => {
    const vw = innerWidth, vh = innerHeight, k = vh > vw ? 'm' : 'd', L = LOGO[k], G = GROUP[k];
    const s = Math.max(vw / L.W, vh / L.H), ox = (vw - L.W * s) / 2, oy = (vh - L.H * s) / 2;
    // on narrow phones the cover crop pushed the wordmark past the screen edges: shrink it (around its own centre) to fit
    const f = Math.min(1, (vw * 0.86) / (G.w * s)), cx = vw / 2, cy = oy + G.c * s;
    if (logo.dataset.k !== k) { logo.dataset.k = k; logo.src = `${root}assets/img/menu-logo-${k}.svg${IMGV}`; }
    Object.assign(logo.style, { left: `${ox + L.x * s}px`, top: `${oy + L.y * s}px`, width: `${L.w * s}px`, height: `${L.h * s}px`,
      transformOrigin: `${cx - ox}px ${cy - oy}px`, transform: f < 1 ? `scale(${f})` : '' });
    document.querySelectorAll('.wm').forEach((w) => Object.assign(w.style, { transformOrigin: `${cx}px ${cy}px`, transform: f < 1 ? `scale(${f})` : '' }));
    // the links start below AGENCY, so the wordmark never sits on them (short screens, in-app browsers)
    document.documentElement.style.setProperty('--ag-b', `${Math.round(cy + (G.b - G.c) * s * f)}px`);
  }; // bump when the menu stills or flower layers are re-baked
  const items = [
    ['agency', 'Agency'],
    ['designers', 'Designers'],
    ['contact', 'Contact'],
  ];
  const ov = document.createElement('div');
  ov.className = 'ov' + (home ? '' : ' solid');
  ov.id = 'site-menu';
  const portrait = innerHeight > innerWidth;
  ov.innerHTML =
    (home ? '' : `<a class="mframe" href="${root}" aria-label="Home"><img src="${root}assets/img/menu-${portrait ? 'm2' : 'd1'}.jpg${IMGV}" alt="">` +
      FLOWERS.map((f) => `<img class="mlayer ${f}" src="${root}assets/img/menu-${portrait ? 'm2' : 'd1'}-${f}.webp${IMGV}" alt="">`).join('') + '</a>') +
    '<nav class="mnav" aria-label="Main menu" tabindex="-1"><ul role="list">' +
    items.map(([slug, label]) =>
      `<li><a href="${root}${slug}/"${slug === here ? ' aria-current="page"' : ''}>${label}</a></li>`).join('') +
    '</ul></nav>';
  document.body.appendChild(ov);
  (home ? document.body : ov).appendChild(logo);
  placeLogo(); addEventListener('resize', placeLogo);

  // homepage: the hero scales into the frame. Work out the transform and crop from the frame's place on screen.
  let fit = () => {}, pickStill = () => {};
  if (home) {
    const hero = document.querySelector('.hero');
    const probe = document.createElement('div'); probe.className = 'mprobe'; probe.setAttribute('aria-hidden', 'true');
    document.body.appendChild(probe);
    // the menu always shows the flowers in full colour: a baked still (grey wash everywhere but the flowers)
    // fades in over the paused film, matched to the photo on screen
    const still = document.createElement('img'); still.className = 'mstill'; still.alt = ''; still.setAttribute('aria-hidden', 'true');
    hero.appendChild(still);
    const layers = FLOWERS.map((f) => { const i = document.createElement('img'); i.className = `mlayer ${f}`; i.alt = ''; i.setAttribute('aria-hidden', 'true'); hero.appendChild(i); return i; });
    const keys = ['d1', 'd2', 'm1', 'm2'];
    // fetched once the film is running (or after 3 s), so they don't compete with it for the first seconds
    let stillsAsked = false;
    const warmStills = () => { if (stillsAsked) return; stillsAsked = true; keys.forEach((k) => [k, ...FLOWERS.map((f) => `${k}-${f}`)].forEach((n) => { new Image().src = `${root}assets/img/menu-${n}.${n.includes('-') ? 'webp' : 'jpg'}${IMGV}`; })); };
    video.addEventListener('playing', warmStills, { once: true }); setTimeout(warmStills, 3000);
    pickStill = () => {
      const t = video.currentTime || 0, mobile = (video.currentSrc || video.src).includes('mobile');
      const k = mobile ? (t < 2.23 || t >= 10.63 ? 'm1' : 'm2') : (t >= 10.53 && t < 21.53 ? 'd2' : 'd1');
      still.src = `${root}assets/img/menu-${k}.jpg${IMGV}`;
      layers.forEach((l, i) => { l.src = `${root}assets/img/menu-${k}-${FLOWERS[i]}.webp${IMGV}`; });
    };
    fit = () => {
      const f = probe.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
      const s = Math.max(f.width / vw, f.height / vh);           // cover the frame, keep the picture's proportions
      const tx = f.left + f.width / 2 - (s * vw) / 2, ty = f.top + f.height / 2 - (s * vh) / 2;
      const cx = (s * vw - f.width) / 2 / s, cy = (s * vh - f.height) / 2 / s;
      hero.style.setProperty('--hero-t', `translate(${tx}px,${ty}px) scale(${s})`);
      hero.style.setProperty('--hero-clip', `inset(${cy}px ${cx}px ${cy}px ${cx}px)`);
    };
    fit(); addEventListener('resize', fit);
  }

  const btn = document.querySelector('.ico.menu');
  if (!btn) return;
  btn.setAttribute('aria-controls', 'site-menu');
  btn.setAttribute('aria-expanded', 'false');
  const isOpen = () => ov.classList.contains('open');

  // while the menu is open the page behind it is out of reach of the keyboard and screen readers;
  // the corner icons and the accessibility button stay, since they show above the menu
  const behind = (off) => [...document.body.children].forEach((el) => {
    if (el !== ov && !el.matches('.ico,.acc,script')) el.inert = off;
  });

  const set = (open) => {
    const inside = ov.contains(document.activeElement);
    behind(open);
    if (open) warm();
    ov.classList.toggle('open', open);
    document.documentElement.classList.add('menu-used');
    document.body.classList.toggle('menu-open', open);
    if (!open) delete document.body.dataset.hl;
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    // the keyboard and screen readers move into the menu when it opens, and back to the button when it closes
    if (open) ov.querySelector('.mnav').focus({ preventScroll: true }); else if (inside) btn.focus({ preventScroll: true });
    if (home) {
      if (open) { fit(); pickStill(); }
      document.body.dataset.menu = open ? 'open' : '';
      if (open) video.pause(); else if (!document.body.classList.contains('film-off')) { const r = video.play?.(); r?.catch?.(() => {}); }
    }
  };
  // hovering or focusing a link lights its flower
  ov.querySelectorAll('.mnav a').forEach((a, i) => {
    const on = () => { document.body.dataset.hl = FLOWERS[i]; }, off = () => { delete document.body.dataset.hl; };
    a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
    a.addEventListener('mouseleave', off); a.addEventListener('blur', off);
  });
  btn.addEventListener('click', (e) => { e.stopPropagation(); set(!isOpen()); });
  // choosing a page: the menu leaves softly (menu.css, .menu-leave), then the page opens on the grey it left behind
  const LEAVE = 630;   // ms, as long as the leaving takes
  let warmed = false;
  ov.querySelectorAll('.mnav a').forEach((a) => a.addEventListener('click', (e) => {
    const plain = !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button);   // new tab, new window: leave the browser to it
    if (!plain || /still/.test(document.documentElement.dataset.acc || '')) return;
    e.preventDefault();
    if (document.body.classList.contains('menu-leave')) return;
    document.body.classList.add('menu-leave');
    setTimeout(() => { location.href = a.href; }, LEAVE);
    setTimeout(back, LEAVE + 8000);   // the page never came (no connection): the menu returns
  }));
  const back = () => document.body.classList.remove('menu-leave');
  addEventListener('pageshow', (e) => { if (e.persisted) back(); });   // the browser's back button: the menu is whole again
  // the pages are fetched while the menu is open, so they are at hand when chosen
  const warm = () => { if (!warmed) { warmed = true; ov.querySelectorAll('.mnav a').forEach((a) => fetch(a.href).catch(() => {})); } };

  // a tap on the open layer, outside the links, closes it
  ov.addEventListener('click', (e) => { if (!e.target.closest('a')) set(false); });
  // homepage: a tap anywhere on the hero opens the menu
  if (home) document.querySelector('.hero').addEventListener('click', () => { if (!isOpen()) set(true); });
  addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') { set(false); btn.focus({ preventScroll: true }); }
  });
})();
