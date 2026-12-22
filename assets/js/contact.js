// Contact page. Sends the form, sizes the fields to their text, and drives the pictures:
// A by the scroll, B and C by how much of the form is filled.
(() => {
  const form = document.getElementById('contact');
  if (!form) return;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const note = form.querySelector('.note'), send = form.querySelector('.send');
  const MAIL = '<a href="mailto:agency@tiroshyellin.com">agency@tiroshyellin.com</a>';

  /* ---------- sending (Web3Forms) ---------- */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.elements.access_key.value.startsWith('YOUR_')) { note.innerHTML = 'The form is not connected yet. Please write to ' + MAIL; return; }
    send.disabled = true; note.textContent = 'Sending…';
    try {
      const r = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      if (!(await r.json()).success) throw 0;
      form.classList.add('sent'); note.textContent = 'Thank you. Your message is on its way.';
      note.scrollIntoView({ block: 'center', behavior: 'smooth' });
    } catch (_) { note.innerHTML = 'Something went wrong. Please try again, or write to ' + MAIL; }
    send.disabled = false;
  });

  /* ---------- fields as wide and as tall as their words ---------- */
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
      f.style.setProperty('--w', Math.ceil(ruler.offsetWidth + parseFloat(cs.fontSize) * .1) + 'px');
    });
  };

  /* ---------- B: flowers come into focus; C: colour comes into the flowers ---------- */
  const bloom = document.querySelector('.bloom'), tint = document.querySelector('.tint');
  const needed = [...form.querySelectorAll('[required]')];
  const fill = () => {
    const p = needed.filter((f) => f.value.trim() && f.validity.valid).length / needed.length;
    if (bloom) {   // never fully sharp: the blur stops at 3px
      bloom.style.opacity = (.16 + (innerWidth < 801 ? .08 : .16) * p).toFixed(3);
      bloom.style.filter = `blur(${(20 - 17 * p).toFixed(1)}px)`;
      bloom.style.transform = `scale(${(1.4 - .4 * p).toFixed(3)})`;
    }
    if (tint) tint.style.opacity = p.toFixed(3);
  };
  form.addEventListener('input', () => { fit(); fill(); });
  addEventListener('resize', fit);
  document.fonts.ready.then(fit);
  fit(); fill();

  /* ---------- A: the photo dims and drifts out of focus as the form arrives ---------- */
  const frame = document.querySelector('.ca .frame');
  if (!frame) return;
  const img = frame.querySelector('img'), title = document.querySelector('.ca h1');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = () => {
    const vh = innerHeight, t = clamp(scrollY / (vh * .6)), k = t * t * (3 - 2 * t);
    img.style.filter = `brightness(${(.8 - .42 * k).toFixed(3)}) blur(${still ? 0 : (k * .011 * frame.clientHeight).toFixed(2)}px)`;
    img.style.transform = `scale(${(1 + .07 * k).toFixed(4)})`;   // hides the blur's soft rim behind the frame
    if (!still) title.style.translate = `0 ${(-scrollY * .12).toFixed(1)}px`;
    title.style.opacity = clamp((title.getBoundingClientRect().top - vh * .06) / (vh * .14)).toFixed(3);
  };
  let queued = false;
  const req = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; draw(); }); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); draw();
})();
