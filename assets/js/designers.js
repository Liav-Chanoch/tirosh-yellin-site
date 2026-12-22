// Designers page drafts. Smooth, scroll-driven motion for A and B; the changing picture for C.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const onScroll = (fn) => {
    let queued = false;
    const req = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; fn(); }); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); fn();
  };

  // A: the title is pinned by CSS. The name nearest the middle is full white, the others recede,
  // and each one is gone before it reaches the pinned title. The picture dissolves at the end.
  const wall = document.querySelector('.wall');
  if (wall) {
    const pic = wall.querySelector('.pic img'), names = [...wall.querySelectorAll('.nm')], title = wall.querySelector('h1');
    onScroll(() => {
      const vh = innerHeight, edge = title.getBoundingClientRect().bottom;
      names.forEach((n) => {
        const r = n.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - vh * .53) / vh;
        const near = 1 - .72 * clamp((d - .08) / .3), clear = clamp((r.top - edge - vh * .015) / (vh * .1));
        n.style.opacity = (near * clear).toFixed(3);
      });
      pic.style.opacity = clamp((wall.getBoundingClientRect().bottom / vh - .86) / .14).toFixed(3);
    });
  }

  // B: photos move slower than the page and dissolve into the grey as their chapter leaves; names linger
  const chaps = [...document.querySelectorAll('.dchap')].map((s) => ({ s, fig: s.querySelector('figure'), nm: s.querySelector('.nm') }));
  if (chaps.length && !still) onScroll(() => {
    const vh = innerHeight;
    chaps.forEach(({ s, fig, nm }) => {
      const r = s.getBoundingClientRect(), d = vh / 2 - (r.top + r.height / 2), up = Math.max(0, d);
      fig.style.transform = `translate3d(0,${(up * .45).toFixed(1)}px,0)`;
      fig.style.opacity = (d < 0 ? clamp(1 + d / (vh * .85)) : clamp(1 - up / (vh * .62))).toFixed(3);
      nm.style.translate = `0 ${(up * .3).toFixed(1)}px`;
      nm.style.opacity = clamp(1.25 - up / (vh * .6)).toFixed(3);
    });
  });

  // C: pointing at (or tapping) a name shows its picture; until then the pictures change by themselves
  const index = document.querySelector('.index');
  if (index) {
    const btns = [...index.querySelectorAll('button')], imgs = [...index.querySelectorAll('.stack img')];
    let at = 0, timer = 0;
    const show = (i) => { at = i; btns.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); imgs.forEach((m, n) => m.classList.toggle('on', n === i)); };
    const stop = () => { clearInterval(timer); timer = 0; };
    btns.forEach((b, i) => ['pointerenter', 'focus', 'click'].forEach((e) => b.addEventListener(e, () => { stop(); show(i); })));
    show(0);
    if (!still) timer = setInterval(() => show((at + 1) % btns.length), 3200);
  }
})();
