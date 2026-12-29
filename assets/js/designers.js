// Designers page, driven by the scroll. The title is pinned by CSS.
// Names: the one nearest the middle is full white, the others recede, and each is gone before it reaches the title.
(() => {
  const wall = document.querySelector('.wall');
  if (!wall) return;
  const names = [...wall.querySelectorAll('.nm')], title = wall.querySelector('h1');
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const FAR = .45;    // how much the names away from the middle recede; much more and they are too faint to read on the page colour
  const draw = () => {
    const vh = innerHeight, edge = title.getBoundingClientRect().bottom;
    names.forEach((n) => {
      const r = n.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - vh * .53) / vh;
      const near = 1 - FAR * clamp((d - .08) / .3), clear = clamp((r.top - edge - vh * .015) / (vh * .1));
      n.style.opacity = (near * clear).toFixed(3);
    });
  };
  let queued = false;
  const req = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); draw();
})();
