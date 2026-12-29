// The phone's browser bar follows the page colour (assets/css/tones.css): grey on opening, then the page's own colour as it turns.
(() => {
  const root = document.documentElement, meta = document.querySelector('meta[name=theme-color]');
  const colour = () => { meta.content = getComputedStyle(root).getPropertyValue('--ground').trim(); };
  addEventListener('animationend', (e) => { if (e.animationName === 'ground') colour(); });
  addEventListener('DOMContentLoaded', colour);   // no turn (reduced motion): the colour is already there
})();
