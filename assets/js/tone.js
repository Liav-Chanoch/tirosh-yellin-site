// The phone's browser bar follows the page colour (assets/css/tones.css): grey on opening, then the page's own colour as it turns;
// white while the menu is open, and the page's colour again once it closes.
(() => {
  const root = document.documentElement, meta = document.querySelector('meta[name=theme-color]');
  const open = () => document.body.matches('.menu-open:not(.menu-leave)');
  const colour = () => { meta.content = open() ? '#ffffff' : getComputedStyle(root).getPropertyValue('--ground').trim(); };
  addEventListener('animationend', (e) => { if (e.animationName === 'ground') colour(); });
  addEventListener('transitionend', (e) => { if (e.propertyName === '--ground') colour(); });
  addEventListener('DOMContentLoaded', () => {
    colour();   // no turn (reduced motion): the colour is already there
    new MutationObserver(colour).observe(document.body, { attributeFilter: ['class'] });
  });
})();
