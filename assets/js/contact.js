// Contact page: checks and sends the letter, sizes the blanks to their text, brings the flowers into focus as it fills.
(() => {
  const form = document.getElementById('contact');
  if (!form) return;
  const note = form.querySelector('.note'), send = form.querySelector('.send');
  const needed = [...form.querySelectorAll('[required]')];
  const MAIL = '<a href="mailto:agency@tiroshyellin.com">agency@tiroshyellin.com</a>';
  const ok = (f) => f.value.trim() !== '' && f.validity.valid;

  /* ---------- sending (Web3Forms) ---------- */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (send.getAttribute('aria-disabled') === 'true') return;   // already sending
    const missing = needed.filter((f) => !ok(f));
    needed.forEach((f) => { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); });
    if (missing.length) {   // our own message in place of the browser's bubble
      missing.forEach((f) => { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', 'note'); });
      note.textContent = missing.length > 1 ? 'Please fill in the marked blanks.' : missing[0].dataset.ask;
      missing[0].focus();
      return;
    }
    if (form.elements.access_key.value.startsWith('YOUR_')) { note.innerHTML = 'The form is not connected yet. Please write to ' + MAIL; return; }
    send.setAttribute('aria-disabled', 'true');   // not disabled: that would drop the keyboard's place
    note.textContent = 'Sending…';
    try {
      const r = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!(await r.json()).success) throw 0;
      form.classList.add('sent'); note.textContent = form.dataset.thanks;
      note.focus({ preventScroll: true });   // the button is gone, so the thank-you line takes the focus
      note.scrollIntoView({ block: 'center', behavior: 'smooth' });
    } catch (_) { note.innerHTML = 'Something went wrong. Please try again, or write to ' + MAIL; }
    send.removeAttribute('aria-disabled');
  });

  /* ---------- blanks grow with their words ---------- */
  const ruler = document.createElement('span');
  ruler.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;white-space:pre;pointer-events:none';
  document.body.append(ruler);
  const area = form.querySelector('textarea'), inline = form.querySelectorAll('.letter input, .letter select');
  const fit = () => {
    area.style.height = 'auto'; area.style.height = area.scrollHeight + 'px';
    inline.forEach((f) => {
      const cs = getComputedStyle(f);
      ruler.style.font = cs.font; ruler.style.letterSpacing = cs.letterSpacing;
      ruler.textContent = f.tagName === 'SELECT' ? f.selectedOptions[0].text : f.value || f.placeholder;
      f.style.setProperty('--w', Math.ceil(ruler.offsetWidth + parseFloat(cs.fontSize) * .9) + 'px');   // text plus side padding
    });
  };

  /* ---------- flowers: never fully sharp, the blur stops at 3px ---------- */
  const bloom = document.querySelector('.bloom');
  const fill = () => {
    const p = needed.filter(ok).length / needed.length;
    bloom.style.opacity = (.16 + (innerWidth < 801 ? .08 : .16) * p).toFixed(3);
    bloom.style.filter = `blur(${(20 - 17 * p).toFixed(1)}px)`;
    bloom.style.transform = `scale(${(1.4 - .4 * p).toFixed(3)})`;
  };
  form.addEventListener('input', (e) => {
    if (e.target.hasAttribute('aria-invalid') && ok(e.target)) {
      e.target.removeAttribute('aria-invalid'); e.target.removeAttribute('aria-describedby');
      if (!form.querySelector('[aria-invalid]')) note.textContent = '';
    }
    fit(); fill();
  });
  addEventListener('resize', fit);
  document.fonts.ready.then(fit);
  fit(); fill();
})();
