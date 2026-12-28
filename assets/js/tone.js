// Colour try-out for the inner pages: the ground in grey (as designed), or in the page's own menu colour, deep or bright.
// Runs in the head so the page never flashes grey first. The choice (?tone=deep, or the switcher) is remembered while moving between pages.
// Colours are in assets/css/tones.css. To settle on one: keep its values as --ground, then delete this file and the switcher.
(() => {
  if (window !== window.top) return;   // the editor shows the pages in a frame: no switcher there
  const TONES = ['grey', 'deep', 'bright'], KEY = 'tone', root = document.documentElement;
  const read = () => { try { return localStorage.getItem(KEY); } catch (_) { return null; } };
  const asked = new URLSearchParams(location.search).get('tone');
  let tone = [asked, read()].find((t) => TONES.includes(t)) || 'grey';
  const set = (t) => {
    tone = t; root.dataset.tone = t;
    try { localStorage.setItem(KEY, t); } catch (_) { /* private mode: the links still carry it */ }
  };
  set(tone);
  addEventListener('DOMContentLoaded', () => {
    const nav = document.createElement('nav'); nav.className = 'drafts'; nav.setAttribute('aria-label', 'Colour versions');
    nav.innerHTML = TONES.map((t) => `<a href="?tone=${t}">${t}</a>`).join('');
    document.body.append(nav);
    const show = () => {
      nav.querySelectorAll('a').forEach((a, i) => a.setAttribute('aria-current', TONES[i] === tone));
      // the phone's browser bar takes the page colour too
      document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--ground').trim();
    };
    nav.addEventListener('click', (e) => {   // switch in place, so the scroll position stays for comparing
      const a = e.target.closest('a'); if (!a) return;
      e.preventDefault(); set(a.textContent); history.replaceState(null, '', a.getAttribute('href')); show();
    });
    show();
  });
})();
