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
function cleanItem(it){
  let q = String(it.q || '').trim(), a = String(it.a || '').trim();
  if (/\bTap (it|them|the (word|words|letter|final letter|picture|one))\b/i.test(q)) return null;
  q = q.replace(/\s*\(?\b(Type|Write) (a|an|the|your)\b[^.?!)]*(like[^.?!)]*)?[.?!)]?\s*$/i, '').trim();
  q = q.replace(/\s*\(type[^)]*\)/i, '').trim();
  if (!q || !a) return null;
  if (/^-?\d*\.\d{2,}$/.test(a) && /\d+\s*\/\s*\d+|fraction|mixed number/i.test(q)) {
    const f = asFraction(Number(a), /mixed number|\d+ \d+\/\d+/i.test(q)); if (f) a = f;
  }
  if (/^-?\d*\.\d{5,}$/.test(a)) return null;           /* a decimal no one would say out loud */
  return {q, a};
}
function cleanBank(bank){
  let dropped = 0, changed = 0;
  bank.subjects.forEach(s => s.units.forEach(u => {
    u.lessons.forEach(l => { l.items = l.items.map(it => { const c = cleanItem(it); if (!c) dropped++; else if (c.q !== it.q || c.a !== it.a) changed++; return c; }).filter(Boolean); });
    u.lessons = u.lessons.filter(l => l.items.length >= 3);
  }));
  bank.subjects.forEach(s => { s.units = s.units.filter(u => u.lessons.length); });
  return {dropped, changed};
}
module.exports = {cleanItem, cleanBank, asFraction};

if (require.main === module) {
  const fs = require('fs'), path = require('path');
  const file = process.argv[2] || path.join(__dirname, '../../v2/app/games/quiz-show/boards/lesson-bank.js');
  const src = fs.readFileSync(file, 'utf8'), bank = JSON.parse(src.slice(src.indexOf('{'), src.lastIndexOf('}') + 1));
  const r = cleanBank(bank);
  fs.writeFileSync(file, src.slice(0, src.indexOf('{')) + JSON.stringify(bank) + ';\n');
  console.log('dropped', r.dropped, 'changed', r.changed, 'lessons', bank.subjects.reduce((n, s) => n + s.units.reduce((m, u) => m + u.lessons.length, 0), 0));
}
