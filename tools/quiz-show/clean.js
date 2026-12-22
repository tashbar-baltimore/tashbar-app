/* Quiz Showdown: makes lesson questions fit a quiz show the teacher runs out loud.
   - drops questions that only work on the lesson screen ("Tap it.", "Tap the word.")
   - takes out typing instructions ("Type a fraction like 3/4 ...")
   - turns a long decimal answer to a fraction question into a fraction (6/7 + 3/7 = 9/7, not 1.2857...)
   Used by extract-lessons.js. Run alone to clean the list again:  node tools/quiz-show/clean.js [lesson-bank.js] */
'use strict';
const gcd = (a, b) => b ? gcd(b, a % b) : a;
function asFraction(x, mixed){
  for (let d = 2; d <= 24; d++) {
    const n = Math.round(x * d); if (Math.abs(n / d - x) > 1e-9) continue;
    const g = gcd(Math.abs(n), d), nn = n / g, dd = d / g; if (dd === 1) return String(nn);
    if (mixed && Math.abs(nn) > dd) { const w = Math.trunc(nn / dd), r = Math.abs(nn % dd); return w + ' ' + r + '/' + dd; }
    return nn + '/' + dd;
  }
  return null;
}
/* MONDAY 12-22 (choices that cannot be gamed): 1.0 questions that say their choices aloud ("The keys, the pad, or the screen?") said the
   right one FIRST in 739 of 862, so a class learns to shout the first one. Put the right one in a place set by the question (about a third
   each, not a cycle); the other choices keep their order. Choices whose order means something (numbers, first/second, before/after) stay. */
let LOWER = new Set();   /* words the bank writes small somewhere (set by cleanBank) */
const hashQ = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
function spokenOrder(q, a){
  const m = q.match(/^([\s\S]*\?\s*)([^?]+), or ([^?]+)\?\s*$/); if (!m) return q;
  const ch = m[2].split(/, /).concat([m[3]]); if (ch.length < 3 || ch.some(c => /[“”"]|[.!:;]\s/.test(c))) return q;   /* a quote or a full stop inside: not a plain list */
  const norm = t => t.toLowerCase().replace(/^(the|a|an) /, '').replace(/[.!]$/, '').trim(), na = norm(a);
  const i = ch.findIndex(c => norm(c) === na); if (i < 0) return q;
  if (ch.every(c => /^[-$\d.,\/ ¢%]+$/.test(c.trim())) || ch.some(c => /\b(first|second|third|last|before|after|less|more|fewer|greater|smaller|bigger|same|equal|none|all|both)\b/i.test(c))) return q;
  /* the first choice wears a capital only for its place in the sentence when the other choices start small (not names like Ctrl+F, Dictation) */
  const small = ch.slice(1).some(c => /^[a-z]/.test(c)), lowFirst = c => { const w = (c.match(/^[A-Za-z']+/) || [''])[0]; return small && /^[A-Z][a-z]/.test(c) && w !== 'I' && LOWER.has(w.toLowerCase()) && (!/^\S+\s+[A-Z]/.test(c) || /^(in|at|on|to|with|by|for|from|of|into)$|ing$/i.test(w)) ? c.charAt(0).toLowerCase() + c.slice(1) : c; };   /* a name (Noach, Britain, Fort McHenry, Rav Aharon Kotler) never appears small in the bank or has a second capital word, so it keeps its capitals */
  ch[0] = lowFirst(ch[0]);
  const low = c => /^(The|A|An) /.test(c) ? c.charAt(0).toLowerCase() + c.slice(1) : c, cap = c => c.charAt(0).toUpperCase() + c.slice(1);
  const rest = ch.filter((c, k) => k !== i).map(c => lowFirst(low(c))), at = hashQ(q) % ch.length, out = rest.slice(0, at).concat([lowFirst(low(ch[i]))], rest.slice(at));
  out[0] = cap(out[0]);
  return m[1] + out.slice(0, -1).join(', ') + ', or ' + out[out.length - 1] + '?';
}
function cleanItem(it){
  let q = String(it.q || '').trim(), a = String(it.a || '').trim();
  if (/\bTap (it|them|the (word|words|letter|final letter|picture|one))\b/i.test(q)) return null;
  q = q.replace(/\s*\(?\b(Type|Write) (a|an|the|your)\b[^.?!)]*(like[^.?!)]*)?[.?!)]?\s*$/i, '').trim();
  q = q.replace(/\s*\(type[^)]*\)/i, '').trim();
  if (!q || !a) return null;
  q = spokenOrder(q, a);
  if (/^-?\d*\.\d{2,}$/.test(a) && /\d+\s*\/\s*\d+|fraction|mixed number/i.test(q)) {
    const f = asFraction(Number(a), /mixed number|\d+ \d+\/\d+/i.test(q)); if (f) a = f;
  }
  if (/^-?\d*\.\d{5,}$/.test(a)) return null;           /* a decimal no one would say out loud */
  return {q, a};
}
function cleanBank(bank){
  LOWER = new Set(); bank.subjects.forEach(s => s.units.forEach(u => u.lessons.forEach(l => l.items.forEach(it => (String(it.q || '') + ' ' + String(it.a || '')).replace(/(^|[^.?!A-Za-z]\s?)([a-z][a-z']*)/g, (m, p, w) => LOWER.add(w))))));
  let dropped = 0, changed = 0;
  bank.subjects.forEach(s => s.units.forEach(u => {
    u.lessons.forEach(l => { l.items = l.items.map(it => { const c = cleanItem(it); if (!c) dropped++; else if (c.q !== it.q || c.a !== it.a) changed++; return c; }).filter(Boolean); });
    u.lessons = u.lessons.filter(l => l.items.length >= 3);
  }));
  bank.subjects.forEach(s => { s.units = s.units.filter(u => u.lessons.length); });
  return {dropped, changed};
}
module.exports = {cleanItem, cleanBank, asFraction, spokenOrder};

if (require.main === module) {
  const fs = require('fs'), path = require('path');
  const file = process.argv[2] || path.join(__dirname, '../../v2/app/games/quiz-show/boards/lesson-bank.js');
  const src = fs.readFileSync(file, 'utf8'), bank = JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
  const r = cleanBank(bank);
  fs.writeFileSync(file, src.slice(0, src.indexOf('{')) + JSON.stringify(bank) + ';\n');
  console.log('dropped', r.dropped, 'changed', r.changed, 'lessons', bank.subjects.reduce((n, s) => n + s.units.reduce((m, u) => m + u.lessons.length, 0), 0));
}
