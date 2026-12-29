// Designers page, driven by the scroll. The title is pinned by CSS.
// Names: the one nearest the middle is full white, the others recede, and each is gone before it reaches the title.
// Photo: sharp at the top, drifts very slowly out of focus, edges included, all the way down, dissolves into the page at the end.
(() => {
  const wall = document.querySelector('.wall');
  if (!wall) return;
  const frame = wall.querySelector('.frame'), img = frame.querySelector('img');
  const names = [...wall.querySelectorAll('.nm')], title = wall.querySelector('h1');
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const FAR = .26;    // how much the names away from the middle recede; more than this and they are too faint to read over the photo (3:1)
  // Softness builds slowly and evenly over the whole scroll and peaks at the end, just as the photo starts to dissolve (Liav).
  // How soft it gets is set in designers.css (.soft).
  const FADE = .16;   // the photo dissolves over this last stretch of the scroll, in screen heights
  // the softened copy lies under the crisp photo; it follows when the editor swaps the photo
  const soft = new Image(); soft.className = 'soft'; soft.alt = ''; soft.src = img.src; frame.prepend(soft);
  new MutationObserver(() => { soft.src = img.src; }).observe(img, { attributes: true, attributeFilter: ['src'] });
  const draw = () => {
    const vh = innerHeight, edge = title.getBoundingClientRect().bottom;
    names.forEach((n) => {
      const r = n.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - vh * .53) / vh;
      const near = 1 - FAR * clamp((d - .08) / .3), clear = clamp((r.top - edge - vh * .015) / (vh * .1));
      n.style.opacity = (near * clear).toFixed(3);
    });
    const end = document.documentElement.scrollHeight - vh, k = clamp(scrollY / Math.max(1, end - vh * FADE));
    img.style.opacity = (1 - k).toFixed(3);
    frame.style.opacity = clamp((end - scrollY) / (vh * FADE)).toFixed(3);
  };
  let queued = false;
  const req = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); draw();
})();
