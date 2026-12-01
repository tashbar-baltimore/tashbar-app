// Pictures from the shared art library (art/pics), handed in by the app over postMessage ('pics' -> 'pic'), each slice loaded once.
// D.art[base] = number of slices (1 = one file named base, n = base-1 ... base-n). Anything missing is drawn in code instead.
const PIC = {}, ASKED = {}, WAIT = {};
let postFn = null, D = null;
export function artInit(post, data) { postFn = post; D = data; }
export function slices(base) { const k = D && D.art && D.art[base]; if (!k) return []; if (k === 1) return [base]; const o = []; for (let i = 1; i <= k; i++) o.push(base + '-' + i); return o; }
export function ask(bases) {
  const need = [];
  bases.forEach((b) => slices(b).forEach((n) => { if (PIC[n] === undefined && !ASKED[n]) { ASKED[n] = 1; need.push(n); } }));
  for (let i = 0; i < need.length; i += 80) if (postFn) postFn({ t: 'pics', names: need.slice(i, i + 80) });   // the app takes 80 names a message
}
export function gotPic(name, buf) {
  const done = (im) => { PIC[name] = im; const w = WAIT[name]; delete WAIT[name]; (w || []).forEach((f) => { try { f(); } catch (e) { /* keep going */ } }); };
  if (!buf) return done(null);
  try { const url = URL.createObjectURL(new Blob([buf], { type: 'image/webp' })), im = new Image(); im.onload = () => done(im); im.onerror = () => done(null); im.src = url; } catch (e) { done(null); }
}
/* every slice here (or known missing) */
export function settled(base) { const n = slices(base); return n.length && n.every((x) => PIC[x] !== undefined); }
export function pic(name) { return PIC[name] || null; }
export function pics(base) { const n = slices(base); if (!n.length) return null; const o = n.map((x) => PIC[x]); return o.every(Boolean) ? o : null; }
/* wait until all these pictures are here or known missing, at most ms */
export function whenAll(bases, ms) {
  ask(bases);
  return new Promise((res) => {
    let left = 0, fin = false; const end = () => { if (!fin) { fin = true; res(); } };
    bases.forEach((b) => slices(b).forEach((n) => { if (PIC[n] === undefined) { left++; (WAIT[n] = WAIT[n] || []).push(() => { if (--left <= 0) end(); }); } }));
    if (!left) end(); setTimeout(end, ms);
  });
}
const JOIN = {};
/* the slices side by side as one canvas */
export function joined(base) {
  if (JOIN[base]) return JOIN[base]; const p = pics(base); if (!p) return null;
  const w = p.reduce((a, im) => a + im.naturalWidth, 0), c = document.createElement('canvas'); c.width = w; c.height = p[0].naturalHeight;
  const x = c.getContext('2d'); let at = 0; p.forEach((im) => { x.drawImage(im, at, 0); at += im.naturalWidth; }); return (JOIN[base] = c);
}
export function crop(base, b, pad = 4) {
  const j = joined(base); if (!j) return null; const c = document.createElement('canvas'); c.width = b[2] + pad * 2; c.height = b[3] + pad;
  c.getContext('2d').drawImage(j, b[0], b[1], b[2], b[3], pad, pad, b[2], b[3]); return c;
}
export function cropUrl(base, b) { const c = b ? crop(base, b, 0) : joined(base); try { return c ? c.toDataURL('image/png') : ''; } catch (e) { return ''; } }
