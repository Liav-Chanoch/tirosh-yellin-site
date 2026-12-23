// Site editor: shows the real page in a frame and lets the owner change its words and photos in place.
// The page templates mark what is editable: data-e (text), data-multi (paragraphs), data-photo, data-list, data-kind.
// DEMO: publish() only pretends. The real version sends `state` and `photos` to a small server that saves them to the site.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const frame = $('iframe'), pub = $('.pub'), undo = $('.undo'), status = $('.state'), dlg = $('dialog'), file = $('input[type=file]'), hint = $('.hint');
  const saved = $('#data').textContent;
  let state = JSON.parse(saved), base = saved, page = 'agency', photos = {}, asked = null, doc;
  const BLANK = { 'what.services': { name: 'New service', text: 'A line about it.' }, 'press.items': { name: 'New entry', text: 'A short description', date: '', kind: 'Press', link: '' }, names: 'New designer' };
  const ADD = { 'what.services': 'הוספת שירות', 'press.items': 'הוספת כתבה או שיתוף פעולה', names: 'הוספת מעצבת או מעצב' };

  const get = (o, path) => path.split('.').reduce((v, k) => v?.[k], o);
  const set = (o, path, v) => { const ks = path.split('.'), last = ks.pop(); ks.reduce((x, k) => x[k], o)[last] = v; };
  const dirty = () => JSON.stringify(state) !== JSON.stringify(JSON.parse(base));
  function mark() {
    const d = dirty();
    pub.disabled = !d; undo.hidden = !d; status.textContent = d ? 'יש שינויים שלא פורסמו' : '';
  }

  /* ---------- drawing the page from the state ---------- */
  const STYLE = `
    *,*::before,*::after{animation:none!important;transition:none!important}
    .chap img,.wall .frame,.nm:is(:hover,:focus){opacity:1!important}
    .nm{width:max-content;max-width:100%;margin-inline:auto!important}
    .chap img,.chap h2,.chap .sub{translate:none!important}
    .chap img{transform:none!important}.reveal{opacity:1!important}
    .ico,.mark,.foot a,.contact-grid a,.direct a{pointer-events:none!important}
    [data-e]{cursor:text;outline:1px dashed transparent;outline-offset:6px}
    [data-e]:hover{outline-color:#E6D5B8}
    [data-e]:focus{outline:1px solid #E6D5B8}
    [data-e]:empty::before{content:'…';opacity:.6}
    .chap h2[data-e]{left:50%!important;right:auto!important;width:max-content;max-width:100%;transform:translate(-50%,-50%)!important}
    .letter :is(input,textarea,select){pointer-events:none}.letter p:has(select),.letter p:has(textarea){cursor:pointer}
    [data-photo]{cursor:pointer}
    .ed{all:unset;box-sizing:border-box;cursor:pointer;font:400 15px/1 Assistant,system-ui,sans-serif;color:#1c1c1c;background:#fff;padding:9px 14px;direction:rtl;white-space:nowrap}
    .ed:hover{background:#E6D5B8}.ed:focus-visible{outline:2px solid #E6D5B8;outline-offset:2px}
    .ed.swap{position:absolute;z-index:5}
    .tools{position:absolute;inset-inline-end:0;bottom:100%;padding-bottom:6px;display:flex;gap:4px;z-index:6;opacity:0}
    :is([data-list]>*):is(:hover,:focus-within) .tools{opacity:1}
    .wall .tools{inset-inline:0;justify-content:center}
    .tools .ed{padding:6px 10px;font-size:14px}
    [data-list]>*{position:relative}
    .add{display:block;width:max-content;margin:36px auto 0;position:relative;z-index:5}
    .wall .pic{z-index:2;pointer-events:none}.wall .frame img{pointer-events:auto}.wall .over{pointer-events:none;z-index:3}.wall .over :is([data-e],.ed){pointer-events:auto}`;

  const src = (p) => photos[p] || '..' + p;
  function fillText(el, v = '') {
    if (!('multi' in el.dataset)) { el.textContent = v; return; }
    el.replaceChildren(...String(v).split(/\n{2,}/).map((t) => {
      const p = doc.createElement('p');
      t.split('\n').forEach((line, i) => { if (i) p.append(doc.createElement('br')); p.append(line); });
      return p;
    }));
  }
  const readText = (el) => ('multi' in el.dataset
    ? el.innerText.replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n')
    : el.textContent.replace(/\s+/g, ' ')).trim();

  function wireText(el, read, write) {
    el.contentEditable = 'true'; el.spellcheck = false;
    fillText(el, read());
    el.addEventListener('input', () => { write(readText(el)); if (!el.textContent.trim() && !('multi' in el.dataset)) el.textContent = ''; mark(); });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' || (e.key === 'Enter' && !('multi' in el.dataset))) { e.preventDefault(); el.blur(); }
      e.stopPropagation();
    });
    el.addEventListener('paste', (e) => {   // words only, never the formatting they came with
      e.preventDefault(); let t = e.clipboardData.getData('text/plain');
      if (!('multi' in el.dataset)) t = t.replace(/\s+/g, ' ');
      doc.execCommand('insertText', false, t);
    });
    el.addEventListener('drop', (e) => e.preventDefault());
  }
  const button = (cls, text, fn) => {
    const b = doc.createElement('button'); b.type = 'button'; b.className = 'ed ' + cls; b.textContent = text;
    b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); fn(); }); return b;
  };

  function drawList(box) {
    const path = box.dataset.list, list = get(state[page], path);
    box._proto ||= box.firstElementChild.cloneNode(true);
    box.replaceChildren(...list.map((item, i) => {
      const li = box._proto.cloneNode(true), plain = typeof item === 'string';
      $$('[data-e]', li).forEach((el) => wireText(el, () => (plain ? list[i] : item[el.dataset.e] || ''), (v) => { if (plain) list[i] = v; else item[el.dataset.e] = v; }));
      const kind = $('[data-kind]', li); if (kind) kind.textContent = item.kind;
      const tools = doc.createElement('div'); tools.className = 'tools';
      const move = (by) => { list.splice(i + by, 0, list.splice(i, 1)[0]); drawList(box); mark(); };
      if (i) tools.append(button('', 'למעלה', () => move(-1)));
      if (path === 'press.items') tools.append(button('', 'קישור וסוג', () => ask('קישור וסוג', [
        ['link', 'קישור', item.link || '', 'url'], ['kind', 'סוג', item.kind, ['Press', 'Collab']]], (v) => { Object.assign(item, v); drawList(box); })));
      if (list.length > 1) tools.append(button('', 'מחיקה', () => { list.splice(i, 1); drawList(box); mark(); }));
      li.append(tools);
      return li;
    }));
  }

  function draw() {
    doc = frame.contentDocument;
    const st = doc.createElement('style'); st.textContent = STYLE; doc.head.append(st);
    doc.addEventListener('click', (e) => { if (e.target.closest('a,.menu')) { e.preventDefault(); e.stopPropagation(); } }, true);
    doc.addEventListener('submit', (e) => { e.preventDefault(); e.stopImmediatePropagation(); }, true);
    doc.addEventListener('pointerdown', () => hint.classList.add('gone'), { once: true });
    const data = state[page];
    if (page === 'agency' && !$('[data-e="who.tagline"]', doc)) $('[data-e="who.title"]', doc).insertAdjacentHTML('afterend', '<p class="sub" data-e="who.tagline"></p>');
    $$('[data-e]', doc).filter((el) => !el.closest('[data-list]')).forEach((el) => wireText(el, () => get(data, el.dataset.e), (v) => set(data, el.dataset.e, v)));
    $$('[data-list]', doc).forEach((box) => {
      drawList(box);
      box.after(button('add', '+ ' + ADD[box.dataset.list], () => {
        get(data, box.dataset.list).push(structuredClone(BLANK[box.dataset.list])); drawList(box); mark();
        const el = $('[data-e]', box.lastElementChild); el.scrollIntoView({ block: 'center' });
        ($('[data-e="name"]', box.lastElementChild) || el).focus(); doc.getSelection().selectAllChildren(doc.activeElement);
      }));
    });
    $$('[data-photo]', doc).forEach((img) => {
      const path = img.dataset.photo, pick = () => { asked = { img, path }; file.value = ''; file.click(); };
      img.src = src(get(data, path)); grey(img, get(data, path));
      img.addEventListener('click', pick);
      const b = button('swap', 'החלפת תמונה', pick), wall = img.closest('.frame');
      if (wall) { b.style.cssText = 'left:50%;bottom:14px;transform:translateX(-50%);pointer-events:auto'; wall.append(b); wall.style.position = 'relative'; }
      else {
        const place = () => { b.style.left = img.offsetLeft + 12 + 'px'; b.style.top = img.offsetTop + img.offsetHeight - b.offsetHeight - 12 + 'px'; };
        img.parentElement.append(b); place(); img.addEventListener('load', place); frame.contentWindow.addEventListener('resize', place);
      }
    });
    if (page === 'contact') {
      const words = () => ask('הטקסטים בתוך הטופס', [
        ['topics', 'נושאים לבחירה (כל נושא בשורה)', data.topics.join('\n'), 'lines'],
        ['message_hint', 'הרמז בשדה ההודעה', data.message_hint], ['thanks', 'הודעת התודה אחרי שליחה', data.thanks]],
      (v) => { v.topics = v.topics.split('\n').map((t) => t.trim()).filter(Boolean); if (!v.topics.length) v.topics = data.topics; Object.assign(data, v); inside(); });
      const inside = () => {
        $('select', doc).replaceChildren(...data.topics.map((t) => new frame.contentWindow.Option(t)));
        $('textarea', doc).placeholder = data.message_hint; frame.contentWindow.dispatchEvent(new Event('resize'));
      };
      inside();
      $$('.letter p', doc).filter((p) => $('select,textarea', p)).forEach((p) => p.addEventListener('click', (e) => { if (!e.target.closest('[data-e]')) words(); }));
      const b = button('', 'הטקסטים בתוך הטופס', words); b.style.justifySelf = 'start'; $('.cform', doc).append(b);
    }
  }
  const grey = (img, path) => img.closest('.frame')?.classList.toggle('grey', !path.includes('designers-rack'));

  /* ---------- small questions ---------- */
  function ask(title, fields, done) {
    $('h2', dlg).textContent = title;
    $('.fields', dlg).replaceChildren(...fields.map(([name, label, value, type]) => {
      const l = document.createElement('label'); l.append(label);
      const f = document.createElement(Array.isArray(type) ? 'select' : type === 'lines' ? 'textarea' : 'input');
      if (Array.isArray(type)) type.forEach((o) => f.append(new Option(o)));
      else if (type === 'lines') f.rows = 5; else if (type === 'url') { f.type = 'url'; f.placeholder = 'https://'; f.pattern = 'https?://.*'; }
      f.name = name; f.value = value; l.append(f); return l;
    }));
    dlg.returnValue = '';
    dlg.onclose = () => { if (dlg.returnValue === 'ok') { done(Object.fromEntries(new FormData($('form', dlg)))); mark(); } };
    dlg.showModal();
  }

  /* ---------- photos: turned upright and shrunk before they leave the computer ---------- */
  file.addEventListener('change', async () => {
    const f = file.files[0]; if (!f || !asked) return;
    try {
      const bmp = await createImageBitmap(f), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
      c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      const path = `/assets/photos/${Date.now().toString(36)}.jpg`;
      photos[path] = c.toDataURL('image/jpeg', .86);
      set(state[page], asked.path, path); asked.img.src = photos[path]; grey(asked.img, path); mark();
    } catch (_) { status.textContent = 'לא הצלחתי לפתוח את התמונה. כדאי לנסות קובץ JPG'; }
  });

  /* ---------- pages, undo, publish ---------- */
  function open(p) {
    page = p;
    $$('nav button').forEach((b) => b.toggleAttribute('aria-current', b.dataset.page === p));
    frame.style.visibility = 'hidden';
    frame.onload = () => { if (!frame.contentDocument.body.dataset.page) return; draw(); frame.style.visibility = ''; };
    frame.src = `../${p}/`;
  }
  $$('nav button').forEach((b) => b.addEventListener('click', () => open(b.dataset.page)));
  undo.addEventListener('click', () => { state = JSON.parse(base); photos = {}; mark(); open(page); });
  async function publish() {   // demo
    pub.disabled = true; undo.hidden = true; status.textContent = 'מפרסם…';
    await new Promise((r) => setTimeout(r, 1200));
    base = JSON.stringify(state); mark(); status.textContent = 'כאן השינויים היו עולים לאתר. בהדגמה הם לא נשמרים';
  }
  pub.addEventListener('click', publish);
  addEventListener('beforeunload', (e) => { if (dirty()) e.preventDefault(); });
  setTimeout(() => hint.classList.add('gone'), 6000);
  open('agency');
})();
