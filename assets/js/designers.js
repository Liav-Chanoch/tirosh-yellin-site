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
  const FAR = .26;    // how much the names away from the middle recede; more than this and they are too faint to read over the photo (3:1)
  // Softness peaks when the first name comes in near the bottom of the photo, then holds while the other names pass (Liav's reference).
  const PEAK = .85;   // where the first name is at the peak: this far down the photo
  const SOFT = .003;  // blur at its most, as a share of the photo's height (about 1.7px on a laptop)
  const EDGE = .0074; // how far the edges melt into the page at their softest, same measure (about 4px on a laptop)
  const draw = () => {
    const vh = innerHeight, edge = title.getBoundingClientRect().bottom;
    names.forEach((n) => {
      const r = n.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - vh * .53) / vh;
      const near = 1 - FAR * clamp((d - .08) / .3), clear = clamp((r.top - edge - vh * .015) / (vh * .1));
      n.style.opacity = (near * clear).toFixed(3);
    });
    const f = frame.getBoundingClientRect(), n = names[0].getBoundingClientRect();
    const peak = scrollY + n.top + n.height / 2 - (f.top + f.height * PEAK);   // the scroll position where that happens
    const t = clamp(scrollY / Math.max(1, peak)), k = t * t * (3 - 2 * t);
    img.style.filter = `brightness(${DIM}) blur(${(k * SOFT * frame.clientHeight).toFixed(2)}px)`;
    frame.style.setProperty('--edge', `${(k * EDGE * frame.clientHeight).toFixed(1)}px`);
    img.style.transform = `scale(${(1 + .022 * k).toFixed(4)})`;   // hides the blur's soft rim behind the frame
    frame.style.opacity = clamp((document.documentElement.scrollHeight - vh - scrollY) / (vh * .16)).toFixed(3);
  };
  let queued = false;
  const req = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); draw();
})();
