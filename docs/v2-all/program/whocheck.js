/* MISTAKES 85 check (REV3, 2026-12-17): across a level, the same person must not be right in the "Together · Who's right?" of more than
   2 lessons in any 5 in a row (a boy learns "tap Avi"). Reads Word Study (g1-words: L1U; g2/g4/g5-words: WSU) and grammar (GRU, GR.who).
   Run: node docs/v2-all/program/whocheck.js  (prints each level's right names in lesson order and every window that breaks the rule; exit 1 if any). */
const fs = require('fs'), vm = require('vm'), path = require('path');
const APP = path.join(__dirname, '..', '..', '..', 'v2', 'app');
const num = f => (f.match(/(\d+)([a-z]?)\.js$/) || []).slice(1);
const order = (a, b) => { const A = num(a), B = num(b); return (+A[0] - +B[0]) || A[1].localeCompare(B[1]); };
let bad = 0;
function report(level, list) {   /* list: [[lesson, name]] in order */
  console.log(level + ': ' + list.map(x => x[0] + ' ' + x[1]).join(', '));
  const seen = new Set();
  for (let i = 0; i + 5 <= list.length; i++) {
    const w = list.slice(i, i + 5), c = {};
    w.forEach(x => { if (x[1]) c[x[1]] = (c[x[1]] || 0) + 1; });
    for (const n in c) if (c[n] > 2) { const k = n + w[0][0]; if (seen.has(n + i)) continue; seen.add(n + i);
      console.log('  BREAKS: ' + n + ' is right in ' + c[n] + ' of ' + w.map(x => x[0]).join(', ')); bad++; }
  }
}
/* Word Study */
for (const d of ['g1-words', 'g2-words', 'g4-words', 'g5-words', 'g6-words', 'g7-words', 'g8-words']) {
  const D = path.join(APP, d); if (!fs.existsSync(D)) continue;
  const list = [];
  fs.readdirSync(D).filter(f => /^ws\d+[a-z]?\.js$/.test(f)).sort(order).forEach(f => {
    let C = null; const ctx = vm.createContext({ WSU: c => { C = c; }, L1U: c => { C = c; }, window: {} });
    try { vm.runInContext(fs.readFileSync(path.join(D, f), 'utf8'), ctx); } catch (e) { list.push([f.replace('.js', ''), 'ERR']); return; }
    const w = C && C.who; list.push([f.replace('.js', ''), w && w.opts ? w.opts[w.right].name : '']);
  });
  report(d, list);
}
/* grammar: the first Together item that is a Who's right? */
{
  const D = path.join(APP, 'grammar'), lv = {}, lvf = {}, faces = {}, oneface = [], sides = {};
  fs.readdirSync(D).filter(f => /^g\d-\d+\.js$/.test(f)).sort((a, b) => { const p = x => x.match(/g(\d)-(\d+)/).slice(1).map(Number), A = p(a), B = p(b); return A[0] - B[0] || A[1] - B[1]; }).forEach(f => {
    const win = { addEventListener() {}, location: { search: '' } }, ctx = vm.createContext({ window: win, document: {}, console, PV: { rnd: a => a, pick: a => a[0] } });
    let C = null;
    try { vm.runInContext(fs.readFileSync(path.join(D, 'gr-unit.js'), 'utf8'), ctx); win.GRU = c => { C = c; };
      vm.runInContext('var GR=window.GR,GRU=window.GRU;' + fs.readFileSync(path.join(D, f), 'utf8'), ctx); } catch (e) { C = null; }
    const L = f.split('-')[0], w = C && (C.we || []).find(x => x.kind === 'who');
    /* faces: two different names on one picture in any Who's right? of the lesson (names with no CAST picture fall back to Dovid) */
    const rf = [], sd = {}, seen = new Set(), walk = o => { if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
      if (o.kind === 'who' && Array.isArray(o.opts)) { const by = {}; o.opts.forEach((p, j) => { const k = String(p.pic || '').replace(/^.*cast-|\.webp$/g, ''); (sd[k] = sd[k] || [0, 0])[j === o.right ? 0 : 1]++; }); if (o.opts[o.right]) rf.push(o.opts[o.right].pic); o.opts.forEach(p => { (by[p.pic] = by[p.pic] || new Set()).add(p.name); });
        if (Object.values(by).some(n => n.size > 1)) faces[f] = (faces[f] || 0) + 1; }
      Object.values(o).forEach(walk); };
    if (C) walk(C);
    (lv[L] = lv[L] || []).push([f.replace('.js', ''), C ? (w ? w.opts[w.right].name : '') : 'ERR']);
    /* REV5 2026-12-17: a boy sees the face, not the name. The Together right answer's PICTURE rotates too, and the right answers of
       one lesson's Who's right? items are never all one face (g3-58..60: Nosson, Akiva, Shimon, Ezra ... all fell back to Dovid). */
    (lvf[L] = lvf[L] || []).push([f.replace('.js', ''), C && w ? String(w.opts[w.right].pic || '').replace(/^.*cast-|\.webp$/g, '') + ' face' : '']);
    (sides[L] = sides[L] || []).push([f.replace('.js', ''), sd]);
    if (rf.length >= 3 && new Set(rf).size === 1) oneface.push(f.replace('.js', '') + ' (' + rf.length + 'x ' + String(rf[0]).replace(/^.*cast-|\.webp$/g, '') + ')');
  });
  for (const L in lv) report('grammar ' + L, lv[L]);
  for (const L in lvf) report('grammar ' + L + ' (faces)', lvf[L]);
  if (oneface.length) { bad += oneface.length; console.log('ONE FACE (every Who\'s right? of the lesson has the same picture right): ' + oneface.join(', ')); }
  /* REV4 2026-12-17 (MISTAKES 99): the wrong side rotates too. In any 5 lessons in a row, a face that is a wrong person 4 or more times
     and never right is ruled out on sight (g3-56..60: Chaim wrong 10 times, Naftali 9, never right), so the right card is guessed. */
  const never = [];
  for (const L in sides) { const a = sides[L];
    for (let i = 0; i + 5 <= a.length; i++) { const t = {};
      a.slice(i, i + 5).forEach(x => { for (const k in x[1]) { t[k] = t[k] || [0, 0]; t[k][0] += x[1][k][0]; t[k][1] += x[1][k][1]; } });
      for (const k in t) if (!t[k][0] && t[k][1] >= 4) never.push(k + ' wrong ' + t[k][1] + 'x, never right, in ' + a[i][0] + '..' + a[i + 4][0]); } }
  if (never.length) { bad += never.length; console.log('NEVER RIGHT (MISTAKES 99):\n  ' + never.join('\n  ')); }
  const fk = Object.keys(faces);
  if (fk.length) { bad += fk.length; console.log('SHARED FACE (two names, one picture; use cast names or add a CAST picture): ' + fk.map(k => k.replace('.js', '') + ' ' + faces[k]).join(', ')); }
}
console.log(bad ? bad + ' window(s) break MISTAKES 85' : 'MISTAKES 85: every level rotates who is right');
process.exit(bad ? 1 : 0);
