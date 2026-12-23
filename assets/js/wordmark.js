// Homepage wordmark: a vector (SVG) layer over the hero film, so it is sharp at any size.
// Its colour follows the film frame by frame, exactly as the burned-in wordmark did: champagne when the flowers
// are grey, white when they are in colour. E = how coloured the flowers are, one character per video frame
// (30 fps, level 0..40), exported by the video pipeline.
// The films open with the flowers in colour: desktop is the pipeline's film rotated to start at its frame 500, mobile at 53;
// E is rotated the same way. During the black opening the wordmark is held on frame 0, so it is always white there.
(() => {
  const E = { d: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXSSSSSSSSSSSSSSSSSSSSSSSSSSSSQMKKKKKKKKKKKKGA=;;;;;;;;;;;;96433333333333321000000000000000000000000000000000000000000000000000000001333333333333457:;;;;;;;;;;;<?DIKKKKKKKKKKKLORSSSSSSSSSSSSSSSSXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXSSSSSSSSSSSSSSSSSSSSSSSSSSSSQMKKKKKKKKKKKJF?;999999999999753333333333333210000000000000000000000000000000000000000000000000000000012333333333333468999999999999<CIKKKKKKKKKKKLORSSSSSSSSSSSSSSSSXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX', m: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXPKKKKG?====60000000000000000000000000000000000000000000000000000008====AIKKKKRXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXPKKKKG?====60000000000000000000000000000000000000000000000000000000000000000000000000000000000000000012477777777777:@FHHHHHHHHHHMTW' };
  const v = document.getElementById('v'), wm = document.querySelectorAll('.wm'); let last = -1;
  const paint = (t) => {
    if (document.body.classList.contains('intro')) t = 0;
    const s = E[document.body.classList.contains('o-m') ? 'm' : 'd'];
    const e = (s.charCodeAt(Math.floor(t * 30 + 1e-3) % s.length) - 48) / 40;
    if (e === last) return; last = e;
    const c = `rgb(${230 + 25 * e},${213 + 42 * e},${184 + 71 * e})`;   // champagne #E6D5B8 -> white
    wm.forEach((el) => { el.style.color = c; });
  };
  if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) {
    const f = (now, meta) => { paint(meta.mediaTime); v.requestVideoFrameCallback(f); };
    v.requestVideoFrameCallback(f);
  } else {
    const f = () => { paint(v.currentTime); requestAnimationFrame(f); }; requestAnimationFrame(f);
  }
  ['loadeddata', 'seeked', 'emptied'].forEach((ev) => v.addEventListener(ev, () => { last = -1; paint(v.currentTime || 0); }));
  paint(0);
})();
