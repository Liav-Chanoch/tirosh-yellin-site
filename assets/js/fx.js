// Try-out: how an inner page takes its colour when it opens, and gives it back when the menu opens.
//   fade   the whole page turns at once (tones.css; what visitors get unless another is chosen)
//   bloom  the colour spreads from the page's dash in the menu, like ink in water, and draws back to it
//   focus  the page comes in out of focus and settles while the colour rises; the way back is the fade
//   veil   the colour rises from the bottom with a wide soft edge, and sinks back
// The choice (?fx=bloom, or the switcher) is remembered between pages. Styles in assets/css/fx.css.
// Smooth on phones: only transform and opacity move; the soft edges are gradients and the blur is drawn once.
// To settle on one: keep its part, delete the others and the switcher. Loaded in the head, after access.js.
(() => {
  if (window !== window.top) return;   // not inside the editor's frame
  const FX = ['fade', 'bloom', 'focus', 'veil'], KEY = 'fx', root = document.documentElement;
  const read = () => { try { return localStorage.getItem(KEY); } catch (_) { return null; } };
  const fx = [new URLSearchParams(location.search).get('fx'), read()].find((f) => FX.includes(f)) || 'fade';
  try { localStorage.setItem(KEY, fx); } catch (_) { /* private mode: the links still carry it */ }
  // "Less motion" and "High contrast" keep the plain version
  const calm = () => /still|contrast/.test(root.dataset.acc || '') || matchMedia('(prefers-reduced-motion:reduce)').matches;
  const tinted = fx === 'bloom' || fx === 'veil';
  if (!calm()) { root.dataset.fx = fx; if (tinted) root.dataset.tint = ''; }   // data-tint: the ground is grey and the colour is a moving layer

  const HOLD = 450, IN = fx === 'bloom' ? 1500 : 1300, OUT = 560, BACK = 800;   // ms: grey on entry, spreading, drawing back, returning when the menu closes

  function tint() {
    const bar = document.querySelector('.bar'), meta = document.querySelector('meta[name=theme-color]');
    // the header bar covers what scrolls under it, so it carries its own copy of the moving colour, in the same place on screen
    const shapes = [document.body, bar].map((host) => {
      const box = document.createElement('div'), shape = document.createElement('i');
      box.className = 'tint'; box.setAttribute('aria-hidden', 'true'); box.append(shape); host.prepend(box);
      return shape;
    });
    let runs = [], timer = 0;
    const frames = () => {
      if (fx === 'veil') return [{ transform: 'translate3d(0,100%,0)' }, { transform: 'none' }];
      const r = document.querySelector('.mnav a[aria-current=page]').getBoundingClientRect(), x = r.right - 9, y = r.top + r.height / 2;
      const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const full = far / (200 * .42);   // the shape is 400px wide and solid up to 42% of its radius
      const at = (s) => `translate3d(${x - 200}px,${y - 200}px,0) scale(${s})`;
      return [{ transform: at(.02), opacity: 0 }, { opacity: 1, offset: .22 }, { transform: at(full), opacity: 1 }];
    };
    const go = (forward, ms) => {
      clearTimeout(timer);
      if (!runs.length) {
        const k = frames();
        runs = shapes.map((s) => s.animate(k, { duration: IN, easing: 'cubic-bezier(.4,.1,.65,.9)', fill: 'both' }));
        if (!forward) runs.forEach((a) => { a.currentTime = IN; });
      }
      runs.forEach((a) => { a.playbackRate = (forward ? 1 : -1) * IN / ms; a.play(); });
      const run = runs[0];
      run.onfinish = () => {
        if (run.playbackRate < 0) return;                    // drawn back: stay on grey while the menu is open
        delete root.dataset.tint;                            // fully spread: the page itself takes the colour
        runs.forEach((a) => a.cancel()); runs = [];
        meta.content = getComputedStyle(root).getPropertyValue('--ground').trim();
      };
    };
    if ('tint' in root.dataset) timer = setTimeout(() => go(true, IN), HOLD);
    let was = false;
    new MutationObserver(() => {
      const open = document.body.classList.contains('menu-open');
      if (open === was) return;
      was = open;
      if (calm()) { clearTimeout(timer); runs.forEach((a) => a.cancel()); runs = []; delete root.dataset.tint; delete root.dataset.fx; return; }
      root.dataset.tint = '';
      go(!open, open ? OUT : BACK);
    }).observe(document.body, { attributeFilter: ['class'] });
  }

  function focus() {
    const main = document.querySelector('main');
    const done = () => { root.dataset.focused = ''; };
    if (scrollY > 4) { done(); return; }   // coming back to the middle of a page: no copy to line up with
    // a copy of the first screen, blurred once, dissolves into the sharp page
    const haze = document.createElement('div'); haze.className = 'haze'; haze.inert = true; haze.setAttribute('aria-hidden', 'true');
    const copy = main.cloneNode(true);
    copy.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
    haze.append(copy); document.body.append(haze);
    const opts = { fill: 'both', easing: 'cubic-bezier(.45,0,.3,1)' };
    haze.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'both', easing: 'ease-out' });
    main.animate([{ opacity: 0 }, { opacity: 1 }], { ...opts, delay: 350, duration: 650 });
    haze.animate([{ opacity: 1, transform: 'scale(1.03)' }, { opacity: 0, transform: 'none' }], { ...opts, fill: 'forwards', delay: 450, duration: 1100 })
      .onfinish = () => { done(); haze.remove(); main.getAnimations().forEach((a) => a.cancel()); };
  }

  addEventListener('DOMContentLoaded', () => {
    const nav = document.createElement('nav'); nav.className = 'drafts'; nav.setAttribute('aria-label', 'Transition versions');
    nav.innerHTML = FX.map((f) => `<a href="?fx=${f}"${f === fx ? ' aria-current="true"' : ''}>${f}</a>`).join('');   // pressing one opens the page again, so it plays
    document.body.append(nav);
    if (tinted) tint(); else if (root.dataset.fx === 'focus') focus();
  });
})();
