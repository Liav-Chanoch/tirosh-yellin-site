// Designers page, driven by the scroll. The title is pinned by CSS.
// Names: the one nearest the middle is full white, the others recede, and each is gone before it reaches the title.
// Photo: sharp at the top, drifts very slowly out of focus, edges included, all the way down, dissolves into the page at the end.
(() => {
  const wall = document.querySelector('.wall');
  if (!wall) return;
  const frame = wall.querySelector('.frame'), img = frame.querySelector('img');
  const names = [...wall.querySelectorAll('.nm')], title = wall.querySelector('h1');
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const DIM = .62;    // photo brightness
  const FAR = .26;    // how much the names away from the middle recede; more than this and they are too faint to read over the photo (3:1)
  // Softness builds slowly and evenly over the whole scroll and peaks at the end, just as the photo starts to dissolve (Liav).
  const FADE = .16;   // the photo dissolves over this last stretch of the scroll, in screen heights
  const SOFT = .003;  // blur at its most, as a share of the photo's height (about 1.7px on a laptop)
  const EDGE = .0074; // how far the edges melt into the page at their softest, same measure (about 4px on a laptop)
  const draw = () => {
    const vh = innerHeight, edge = title.getBoundingClientRect().bottom;
    names.forEach((n) => {
      const r = n.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - vh * .53) / vh;
      const near = 1 - FAR * clamp((d - .08) / .3), clear = clamp((r.top - edge - vh * .015) / (vh * .1));
      n.style.opacity = (near * clear).toFixed(3);
    });
    const end = document.documentElement.scrollHeight - vh, k = clamp(scrollY / Math.max(1, end - vh * FADE));
    img.style.filter = `brightness(${DIM}) blur(${(k * SOFT * frame.clientHeight).toFixed(2)}px)`;
    frame.style.setProperty('--edge', `${(k * EDGE * frame.clientHeight).toFixed(1)}px`);
    img.style.transform = `scale(${(1 + .022 * k).toFixed(4)})`;   // hides the blur's soft rim behind the frame
    frame.style.opacity = clamp((end - scrollY) / (vh * FADE)).toFixed(3);
  };
  let queued = false;
  const req = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); draw();
})();
