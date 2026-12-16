/* v2/app/g1-words/check-read.js: rule 11 for Level 1 Word Study ("He can read every word he must read").
   Run: node v2/app/g1-words/check-read.js   (no browser). For each unit it lists every word a boy must READ
   (the opening's lines, the sentences with a blank, the note to fix and its choices)
   that uses a spelling pattern Level 1 has not taught by that unit. Allowed: the patterns of units 1..N (below),
   the heart words of units 1..N, the cast's names and Hebrew words, words of 1-2 letters (as decodable.py).
   Level 1 patterns: U1 a (and a plural -s), U2 i, U3 o, U4 e, U5 u, U5b ck ff ll ss zz, U6 blends,
   U7 sh th, U8 ch tch wh ph, U8b ng nk, U9 a_e, U9b ai ay, U10 i_e, U11 o_e u_e, U12 e ee ea, U13 o oa ow, U14 y igh, U15 ar or, U16 ou ow oi oy, U16b oo.
   One beat only: Level 1 teaches no two-beat words. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const D = __dirname;
const unitN = f => parseInt(f.slice(2)) + (/^ws\d+b/.test(f) ? 0.5 : /^ws\d+c/.test(f) ? 0.7 : 0);   /* ws5b after ws5, ws8c after ws8b */
const units = fs.readdirSync(D).filter(f => /^ws\d+[bc]?\.js$/.test(f)).sort((a, b) => unitN(a) - unitN(b));
const NAMES = new Set('hop shmuli eli naftali avi dovid chaim zaidy zeidy abba ima rebbe shul shabbos challah hashem sefer sefarim pita tzedakah mezuzah dov'.split(' '));
const SHORT = { a: 1, i: 2, o: 3, e: 4, u: 5 };
function ok(w, n) {
  if (n < 5.5 && /(ll|ss|ff|zz|ck)/.test(w)) return false;   /* the double endings: Unit 5b */
  if (n < 8.5 && /n[gk]/.test(w)) return false;   /* -ng, -nk: Unit 8b */
  if (n >= 1 && /^[a-z]+s$/.test(w) && !/(ss|us|is)$/.test(w) && ok(w.slice(0, -1), n)) return true;   /* plural -s */
  const C1 = ['b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'w', 'x', 'y', 'z'].concat(n >= 6 ? ['qu'] : [], n >= 7 ? ['sh', 'th'] : [], n >= 8 ? ['ch', 'wh', 'ph'] : []);
  const C2 = ['b', 'c', 'd', 'f', 'g', 'k', 'l', 'm', 'n', 'p', 's', 't', 'x', 'z', 'll', 'ss', 'ff', 'zz', 'ck'].concat(n >= 6 ? ['ng', 'nk'] : [], n >= 7 ? ['sh', 'th'] : [], n >= 8 ? ['ch', 'tch'] : []);
  /* no r after a vowel: ar, or (and er, ir, ur) are Unit 15 and later */
  const maxOn = n >= 6 ? 3 : 1, maxCo = n >= 6 ? 3 : 1;
  const alt = a => a.slice().sort((x, y) => y.length - x.length).join('|');
  const on = '(?:' + alt(C1) + '){0,' + maxOn + '}', co = '(?:' + alt(C2) + '){0,' + maxCo + '}';
  const V = Object.keys(SHORT).filter(v => SHORT[v] <= n);
  const forms = [on + '(?:' + V.join('|') + ')' + co];
  const mag = [['a', 9], ['i', 10], ['o', 11], ['u', 11]].filter(x => x[1] <= n).map(x => x[0]);
  if (mag.length) forms.push(on + '(?:' + mag.join('|') + ')[bcdfgklmnprstvz]e');
  if (n >= 9.5) forms.push(on + 'ai' + co, on + 'ay');   /* Unit 9b */
  if (n >= 12) forms.push(on + 'e', on + '(?:ee|ea)' + co);
  if (n >= 13) forms.push(on + 'o', on + 'oa' + co, on + 'ow' + co);
  if (n >= 14) forms.push(on + 'y', on + 'igh' + co);
  if (n >= 15) forms.push(on + '(?:ar|or)' + co);
  if (n >= 16) forms.push(on + '(?:ou|oi)' + co, on + '(?:oy|ow)' + co);
  if (n >= 16.5) forms.push(on + 'oo' + co);   /* Unit 16b */
  return new RegExp('^(?:' + forms.join('|') + ')$').test(w);
}
const strip = t => String(t).replace(/<[^>]+>/g, ' ').replace(/___/g, ' ');
const words = t => (strip(t).match(/[A-Za-z]+(?:['’][a-z]+)?/g) || []).map(w => w.toLowerCase().replace(/['’].*/, ''));
let total = 0; const heart = new Set();
for (const u of units) {
  const n = unitN(u);
  const el = { appendChild() {}, style: {} }, win = { addEventListener() {} };
  const ctx = { window: win, document: { getElementById: () => null, createElement: () => el, head: el, addEventListener() {} }, console };
  win.window = win; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(D, 'l1-unit.js'), 'utf8'), ctx);
  ctx.L1U = win.L1U; vm.runInContext(fs.readFileSync(path.join(D, u), 'utf8'), ctx);
  const C = win.__L1.cfg;
  (C.heart || []).forEach(h => heart.add(h[0]));
  /* on screen and not read by the voice: the opening's lines, the sentence with a blank, the note to fix and its choices
     the title is read too (WS-G1-RULES review) and the point box shows only the key word; the voice says the point's sentences, the warm-up and review sentences and the last screen */
  const read = [['title', C.hook.title], ['label', C.hook.label], ['point box', (C.hook.key ? C.hook.key.parts.join('') : '')], ...(C.hook.lines || []).map(l => ['opening', l]), ...Object.values(C.SENT || {}).map(s => ['sentence', s]),
    ['note to fix', C.oops.wrote.replace(/<b>[a-z]+<\/b>/, ' ')], ...(C.oops.marks ? [] : C.oops.opts).map(o => ['choice', o])];
  const flags = new Map();
  for (const [where, t] of read) for (const w of words(t)) {
    if (w.length <= 2 || NAMES.has(w) || heart.has(w) || ok(w, n)) continue;
    flags.set(w, (flags.get(w) || new Set()).add(where));
  }
  total += flags.size;
  console.log('Level 1, Unit ' + n + ': ' + flags.size + (flags.size ? ': ' + [...flags].map(([w, s]) => w + ' (' + [...s].join(', ') + ')').join('; ') : ''));
}
console.log(total ? total + ' words to look at' : '0 words to look at');
