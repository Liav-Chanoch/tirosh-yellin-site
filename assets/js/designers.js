// Designers page, driven by the scroll. The title is pinned by CSS.
// Names: the one nearest the middle is full white, the others recede, and each is gone before it reaches the title.
// Photo: sharp at the top, drifts gently out of focus, edges included, as the names arrive, dissolves into the page at the end.
(() => {
  const wall = document.querySelector('.wall');
  if (!wall) return;
  const frame = wall.querySelector('.frame'), img = frame.querySelector('img');
  const names = [...wall.querySelectorAll('.nm')], title = wall.querySelector('h1');
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const DIM = .62;    // photo brightness
  const SOFT = .008;  // blur at its most, as a share of the photo's height (about 5px on a laptop)
  const EDGE = .02;   // how far the edges melt into the page at their softest, same measure (about 13px on a laptop)
  const draw = () => {
    const vh = innerHeight, edge = title.getBoundingClientRect().bottom;
    names.forEach((n) => {
      const r = n.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - vh * .53) / vh;
      const near = 1 - .72 * clamp((d - .08) / .3), clear = clamp((r.top - edge - vh * .015) / (vh * .1));
      n.style.opacity = (near * clear).toFixed(3);
    });
    const t = clamp(scrollY / (vh * .75)), k = t * t * (3 - 2 * t);
    img.style.filter = `brightness(${DIM}) blur(${(k * SOFT * frame.clientHeight).toFixed(2)}px)`;
    frame.style.setProperty('--edge', `${(k * EDGE * frame.clientHeight).toFixed(1)}px`);
    img.style.transform = `scale(${(1 + .06 * k).toFixed(4)})`;   // hides the blur's soft rim behind the frame
    frame.style.opacity = clamp((document.documentElement.scrollHeight - vh - scrollY) / (vh * .16)).toFixed(3);
  };
  let queued = false;
  const req = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); draw();
})();
