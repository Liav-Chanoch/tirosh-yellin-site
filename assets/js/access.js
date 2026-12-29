// Accessibility button, bottom left on every page: text size, contrast, simpler letters, marked links, less motion.
// Our own, no outside service. Runs in the head, so a remembered choice applies before the page is drawn.
// The choices sit on <html data-acc="contrast font links still" data-size="1|2">; what they do is in access.css.
// Nothing is stored until the visitor chooses something; "Reset" removes it again (localStorage "access").
(() => {
  if (window !== window.top) return;   // not inside the editor's frame
  const KEY = 'access', root = document.documentElement;
  const OPTIONS = [['contrast', 'High contrast'], ['font', 'Simpler letters'], ['links', 'Underline links'], ['still', 'Less motion']];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fresh = () => ({ size: 0, on: calm ? ['still'] : [] });
  let state = fresh();
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && Array.isArray(s.on)) state = { size: [0, 1, 2].includes(s.size) ? s.size : 0, on: OPTIONS.map((o) => o[0]).filter((k) => s.on.includes(k)) };
  } catch (_) { /* private mode or an old value: start fresh */ }
  const apply = () => {
    root.dataset.acc = state.on.join(' ');
    root.dataset.size = state.size;
    dispatchEvent(new CustomEvent('access', { detail: { still: state.on.includes('still') } }));   // the film and the Agency page listen
  };
  apply();

  addEventListener('DOMContentLoaded', () => {
    const box = document.createElement('div'); box.className = 'acc';
    box.innerHTML =
      `<button class="acc-btn" aria-label="Accessibility" aria-expanded="false" aria-controls="acc-panel">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.4" r="1.9"/><path d="M4.5 8.8l5.3 1.2v4.2L7.6 21M19.5 8.8l-5.3 1.2v4.2L16.4 21M9.8 10h4.4M9.8 14.2h4.4"/></svg>
      </button>
      <div class="acc-panel" id="acc-panel" role="group" aria-label="Accessibility settings" hidden>
        <p class="acc-row acc-size"><span id="acc-size">Text size</span><button data-step="-1" aria-label="Smaller text">&minus;</button><output aria-labelledby="acc-size"></output><button data-step="1" aria-label="Larger text">+</button></p>
        ${OPTIONS.map(([k, t]) => `<button class="acc-row" data-k="${k}">${t}<i aria-hidden="true"></i></button>`).join('')}
        <button class="acc-row acc-reset">Reset</button>
        <p class="acc-help">Something not working for you?<br><a href="mailto:agency@tiroshyellin.com">agency@tiroshyellin.com</a></p>
      </div>`;
    document.body.append(box);
    const btn = box.querySelector('.acc-btn'), panel = box.querySelector('.acc-panel');
    const show = () => {
      box.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', state.on.includes(b.dataset.k)));
      box.querySelector('output').textContent = `${100 + state.size * 20}%`;
      // aria-disabled, not disabled: a disabled button would drop the keyboard's place
      box.querySelectorAll('[data-step]').forEach((b) => b.setAttribute('aria-disabled', state.size + +b.dataset.step < 0 || state.size + +b.dataset.step > 2));
    };
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) { /* applies to this page only */ } apply(); show(); };
    const open = (o) => { panel.hidden = !o; btn.setAttribute('aria-expanded', o); };
    btn.addEventListener('click', () => open(panel.hidden));
    panel.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.step) { state.size = Math.max(0, Math.min(2, state.size + +b.dataset.step)); save(); }
      else if (b.dataset.k) { const k = b.dataset.k; state.on = state.on.includes(k) ? state.on.filter((x) => x !== k) : [...state.on, k]; save(); }
      else { state = fresh(); try { localStorage.removeItem(KEY); } catch (_) { /* nothing stored */ } apply(); show(); }
    });
    // Escape or a click elsewhere closes the panel; on the homepage that click must not open the menu as well
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { e.stopImmediatePropagation(); open(false); btn.focus(); } }, true);
    document.addEventListener('click', (e) => {
      if (panel.hidden || box.contains(e.target)) return;
      open(false); if (e.target.closest('.hero')) e.stopPropagation();
    }, true);
    show(); apply();
  });
})();
