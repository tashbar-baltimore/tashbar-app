/* Lead 4 pointer (CONTINUE-PROMPT section 6, "hints that give the answer away"): for every 2.0 lesson on the engine, draws each
   screen, practice and check item and flags a hint ("How to do it" line shown before he answers) that holds the answer itself
   while the question does not: "8 + 5. Put 5 more." with the hint "It makes 13." A pointer for each lesson's owner, not a gate.
   Run: node docs/v2-all/program/hint-answer.js [--md docs/v2-all/HINT-ANSWER.md] [page ...] */
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'mistakes.js'), 'utf8'), top = src.slice(0, src.indexOf('/* ---------- run ---------- */'));
const M = new Function('require', '__dirname', 'process', top.replace(/^const args = .*$/m, 'const args = [], V = false, JSON_OUT = false;') + '\nreturn { lessonPages, capture, rightIndex, strip, optText };')(require, __dirname, { argv: [] });
const args = process.argv.slice(2), mi = args.indexOf('--md'), MD = mi >= 0 ? args[mi + 1] : null, ONLY = args.filter((a, i) => !a.startsWith('--') && i !== mi + 1);
const DRAWS = 8;
const words = s => M.strip(s).toLowerCase().replace(/(\d),(\d{3})/g, '$1$2').replace(/[^a-z0-9.\u0590-\u05ff' ]/g, ' ').split(/\s+/).map(w => w.replace(/^\.+|\.+$/g, '')).filter(Boolean);
function answer(it) {
  const r = M.rightIndex(it); if (r >= 0 && it.opts && it.opts[r] != null) return M.optText(it.opts[r]);
  if (it.n != null && typeof it.n !== 'object') return M.optText(it.n); return null;
}
function gives(it) {
  if (!it || typeof it !== 'object' || typeof it.hint !== 'string' || !it.hint) return null;
  const a = answer(it); if (a == null) return null; const aw = words(a); if (!aw.length || aw.length > 3) return null;
  if (aw.length === 1 && !/\d/.test(aw[0]) && aw[0].length < 3) return null;   /* "a", "is": too common to count */
  const h = words(it.hint), s = words(it.say || it.q || '');
  const at = (list, w) => { for (let i = 0; i + w.length <= list.length; i++) if (w.every((x, j) => list[i + j] === x)) return true; return false; };
  return at(h, aw) && !at(s, aw) ? a : null;
}
const out = [];
for (const L of M.lessonPages()) {
  if (ONLY.length && !ONLY.includes(L.page)) continue;
  let cap; try { cap = M.capture(L); } catch (e) { continue; }
  const { got } = cap, hits = new Map();
  const look = (it, where) => { const a = gives(it); if (a && !hits.has(where)) hits.set(where, { where, hint: M.strip(it.hint).slice(0, 90), say: M.strip(it.say || '').slice(0, 70), a }); };
  for (const [id, items] of Object.entries(got.screens)) items.forEach((it, i) => look(it, id + '#' + (i + 1)));
  for (const lad of got.ladders) lad.levels.forEach((lv, li) => { for (let k = 0; k < (lv.n || 0); k++) for (let r = 0; r < DRAWS; r++) { let it; try { it = lv.gen(k); } catch (e) { break; } look(it, `practice L${li + 1}#${k + 1}`); } });
  for (const ch of got.checks) for (let r = 0; r < DRAWS; r++) { let set; try { set = ch.makeSet(); } catch (e) { break; } (set || []).forEach((it, i) => look(it, `check #${i + 1}`)); }
  if (hits.size) out.push({ page: L.page, hits: [...hits.values()] });
}
const n = out.reduce((t, x) => t + x.hits.length, 0);
console.log(`${out.length} lessons, ${n} hints that hold the answer`);
out.slice(0, 40).forEach(x => x.hits.slice(0, 3).forEach(h => console.log(`${x.page} | ${h.where} | "${h.say}" | hint "${h.hint}" | answer ${h.a}`)));
if (MD) {
  const md = `# Hints that hold the answer (lead 4 pointer, written by docs/v2-all/program/hint-answer.js; do not edit by hand)\n\nRun ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC. Every 2.0 lesson on the engine, each screen once and each practice and check maker ${DRAWS} times: a hint whose words hold the answer while the question does not. A pointer for the lesson's owner (a hint may name the answer on purpose on a Watch me screen), not a gate.\n\n${out.length} lessons, ${n} hints.\n\n| Lesson | Where | Question | Hint | Answer |\n|---|---|---|---|---|\n` +
    out.flatMap(x => x.hits.map(h => `| ${x.page} | ${h.where} | ${h.say.replace(/\|/g, '/')} | ${h.hint.replace(/\|/g, '/')} | ${String(h.a).replace(/\|/g, '/')} |`)).join('\n') + '\n';
  fs.writeFileSync(path.join(__dirname, '..', '..', '..', MD), md);
}
