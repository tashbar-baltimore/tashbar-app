/* Rule 12 check (HoS 2026-12-16: "can a kid just tap one, and then if it's wrong, taps the other one ... How do we know that he knows it?").
   Seat FIX2. Lists, per lesson file, every question a boy answers that can be guessed:
     - a pick with only 2 choices (outside "Who's right?", kind 'who');
     - a "tap every ..." (findall) with fewer than 4 cards, or where every card or all but one is right;
     - a rhyme or Oops pick of the Word Study maker with only 2 choices;
     - a choice that is never the right answer anywhere in the lesson's picks with the same ask (MISTAKES 47), as a warning.
   Reads the lesson data the makers get (GRU grammar, WSU Word Study Levels 2-5, L1U Word Study Level 1). Math lessons make their
   items at random in code: seats 2L and 2L0 swept them by hand (FIX2.md); this check does not read them.
   Usage: node docs/v2-all/program/choices.js [--md docs/v2-all/CHOICES.md] [-v] [--json (for audit.py)]   (exit 1 when any 2-choice question is found) */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..'), APP = path.join(ROOT, 'v2', 'app');
const strip = h => String(h && typeof h === 'object' ? (h.say || h.name || JSON.stringify(h)) : h).replace(/<[^>]+>/g, '').trim();
const files = [];
for (const d of fs.readdirSync(APP)) {
  const dir = path.join(APP, d); if (!fs.statSync(dir).isDirectory()) continue;
  if (!/^(grammar|reading|g\d-words)$/.test(d)) continue;
  for (const f of fs.readdirSync(dir).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })))
    if (/\.js$/.test(f) && !/unit\.js$|^data\.js$|bank|^check-/.test(f)) files.push(path.join(dir, f));
}
let total = 0, warn = 0; const out = [], byPage = {};   /* --json: { 'grammar/g2-1': { two: [...], never: [...] } } for audit.py */
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8'); let C = null;
  const ctx = { console, document:{createElement:()=>({}),head:{appendChild(){}},documentElement:{appendChild(){},classList:{add(){}}}}, window: {}, PV: { pick: a => a[0], rnd: a => a, shuf: a => a }, STAGE: {} };
  ctx.GRU = ctx.WSU = ctx.L1U = c => { C = c; }; ctx.window.GRU = ctx.GRU; ctx.window.WSU = ctx.WSU; ctx.window.L1U = ctx.L1U;
  try { vm.createContext(ctx);
    const mk = path.join(path.dirname(f), '..', 'grammar', 'gr-unit.js');   /* grammar data uses the maker's helpers (GR.*) */
    if (/\/(grammar|reading)\//.test(f)) { vm.runInContext(fs.readFileSync(mk, 'utf8').replace(/window\./g, 'this.'), ctx); ctx.window.PV = ctx.PV; ctx.GRU = c => { C = c; }; }
    vm.runInContext(src, ctx, { filename: f }); } catch (e) { out.push(`- **${path.relative(ROOT, f)}**: could not read (${String(e).slice(0, 80)})`); continue; }
  if (!C) continue;
  const rel = path.relative(ROOT, f), bad = [], seen = new Set();
  const walk = (o, where) => {
    if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
    if (Array.isArray(o)) { o.forEach((x, i) => walk(x, where + '[' + i + ']')); return; }
    if (o.kind === 'pick' && Array.isArray(o.opts) && o.opts.length < 3) bad.push(`${where}: 2 choices: "${strip(o.say).slice(0, 70)}" (${o.opts.map(strip).join(' / ').slice(0, 80)})`);
    if (o.kind === 'findall' && Array.isArray(o.cards) && !o.inline) {
      const nc = o.cards.length, nf = (o.find || []).length;
      if (nc < 4 || nc - nf < 2) bad.push(`${where}: tap every from ${nc} cards with ${nf} right: "${strip(o.say).slice(0, 60)}"`);
    }
    for (const k in o) if (k !== 'alt') walk(o[k], where + '.' + k);
  };
  /* the Word Study maker turns a 2-choice opening into "tap every word with ..." from 6 cards (ws-unit.js hookAsk) */
  const isWS = /WSU\(/.test(src) && (C.groups || []).length >= 2;
  if (isWS && C.hookb) seen.add(C.hookb);
  walk(C, 'C');
  /* the Word Study maker's own asks from the data */
  if (C.oops && Array.isArray(C.oops.opts) && C.oops.opts.length < 3 && !bad.some(b => b.startsWith('C.oops:'))) bad.push(`C.oops: 2 choices: "${strip(C.oops.say)}"`);
  (C.RHY || []).forEach((r, i) => { const n = r[1].length + r[2].length; if (n < 4 || r[2].length < 2) bad.push(`C.RHY[${i}]: rhymes with ${r[0]}: ${n} cards, ${r[2].length} not right`); });
  /* MISTAKES 47: a choice offered under the same ask that is never right */
  const asks = {}; seen.clear();
  const walk2 = o => { if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
    if (o.kind === 'pick' && Array.isArray(o.opts) && o.opts.every(x => typeof x === 'string') && typeof o.right === 'number') { const key = strip(o.say); (asks[key] = asks[key] || []).push(o); }
    for (const k in o) walk2(o[k]); };
  walk2(C);
  const never = [];
  for (const [ask, its] of Object.entries(asks)) {
    if (its.length < 3) continue;
    const offered = {}, right = {};
    its.forEach(it => it.opts.forEach((x, j) => { const s = strip(x); offered[s] = (offered[s] || 0) + 1; if (j === it.right) right[s] = 1; }));
    for (const [s, n] of Object.entries(offered)) if (n >= 3 && n === its.length && !right[s]) never.push(`"${ask.slice(0, 50)}": "${s}" offered ${n} times, never right`);
  }
  byPage[path.relative(APP, f).replace(/\.js$/, '')] = { two: bad, never: never };
  total += bad.length; warn += never.length;
  if (bad.length || never.length) out.push(`- **${rel}**` + bad.map(b => '\n  - ' + b).join('') + never.map(b => '\n  - warn (MISTAKES 47): ' + b).join(''));
}
const head = ['# Rule 12 report (made by docs/v2-all/program/choices.js)', '',
  `Questions that can be guessed (2 choices, or a "tap every" too small): **${total}**. Choices that are never right (MISTAKES 47, warnings): **${warn}**.`,
  'Read: grammar (GRU), Word Study Levels 1-5 (WSU, L1U). Math makes its items in code and was swept by hand (FIX2.md). "Who\'s right?" (kind who) is left out: he also taps the reason.', ''];
const txt = head.concat(out).join('\n') + '\n';
if (process.argv.includes('--json')) { console.log(JSON.stringify(byPage)); process.exit(0); }
const mi = process.argv.indexOf('--md'); if (mi > 0) fs.writeFileSync(path.join(ROOT, process.argv[mi + 1]), txt);
console.log(head[2]); if (process.argv.includes('-v')) console.log(out.join('\n'));
process.exit(total ? 1 : 0);
