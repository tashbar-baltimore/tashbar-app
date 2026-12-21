/* F2 (TEACH-PRACTICE-DEEPEN section 6): "Every lesson-game pair: same skill and range". AUDIT lead 4: "game numbers that do not match the
   lesson's numbers". For every line of HALF.map (v2/app/games/half.js), this compares the numbers the lesson's check asks (its makeSet,
   drawn many times, read the same way as docs/v2-all/program/mistakes.js) with the numbers the game level asks (bank.js items).
   It flags a pair when the game's numbers are much bigger than the lesson's (more digits, or a largest number over 3 times the lesson's:
   the game asks what the lesson never taught) or much smaller (a largest number under a third of the lesson's: the game only drills part).
   It is a pointer for the pair's owner and a reviewer (who plays both and writes "pair"), not a gate: a few pairs differ on purpose
   (a game level that practises one part of the lesson). Lessons not on the engine, games without a bank, and words-only pairs are skipped.
   Usage: node docs/v2-all/program/pairs-range.js [--md docs/v2-all/PAIRS-RANGE.md] [game ...]   (seat MONEY, 2026-12-21) */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..'), APP = path.join(ROOT, 'v2', 'app');
const args = process.argv.slice(2), mi = args.indexOf('--md'), MD = mi >= 0 ? args[mi + 1] : null, ONLY = args.filter((a, i) => !a.startsWith('--') && i !== mi + 1);

/* the lesson reader of mistakes.js (its functions, without its run) */
const src = fs.readFileSync(path.join(__dirname, 'mistakes.js'), 'utf8'), top = src.slice(0, src.indexOf('/* ---------- run ---------- */'));
const M = new Function('require', '__dirname', 'process', top.replace(/^const args = .*$/m, 'const args = [], V = false, JSON_OUT = false;') + '\nreturn { lessonPages, capture };')(require, __dirname, { argv: [] });

const win = { location: { pathname: '/' } }; new Function('window', 'location', fs.readFileSync(path.join(APP, 'games', 'half.js'), 'utf8'))(win, win.location);
const MAP = win.HALF.map, banks = {};
function bank(g) {
  if (g in banks) return banks[g]; const w = {}, f = path.join(APP, 'games', g, 'bank.js'); if (!fs.existsSync(f)) return (banks[g] = null);
  ['ws-bank.js'].forEach(x => { const e = path.join(APP, 'games', g, x); if (fs.existsSync(e)) new Function('window', fs.readFileSync(e, 'utf8'))(w); });
  try { new Function('window', fs.readFileSync(f, 'utf8'))(w); } catch (e) { return (banks[g] = null); }
  const B = Object.values(w).find(v => v && v.levels) || null;
  /* Snowline's bank holds one mountain per visit; its Word Study levels for every mountain are in SNOW_WS */
  if (B && w.SNOW_WS) { const have = new Set(B.levels.map(l => l.id)); B.levels = B.levels.concat(w.SNOW_WS.filter(l => !have.has(l.id))); }
  return (banks[g] = B);
}
/* the numbers in a question: every whole number or decimal in its text and values (not ids, colours, sizes or picture names) */
const SKIP = /^(id|lv|kind|pic|img|src|css|cls|key|color|colour|x|y|w|h|t0|ms|at|seed|i|k|idx|_.*)$/;
function nums(o, out, depth) {
  out = out || []; depth = depth || 0; if (depth > 4 || o == null) return out;
  if (typeof o === 'number') { if (isFinite(o)) out.push(Math.abs(o)); return out; }
  if (typeof o === 'string') { const s = o.replace(/<[^>]+>/g, ' ').replace(/\/pics\/\S+/g, ' ').replace(/(\d),(\d{3})/g, '$1$2'); (s.match(/\d+(\.\d+)?/g) || []).forEach(x => out.push(+x)); return out; }
  if (Array.isArray(o)) { o.slice(0, 40).forEach(x => nums(x, out, depth + 1)); return out; }
  if (typeof o === 'object') Object.keys(o).forEach(k => { if (!SKIP.test(k) && typeof o[k] !== 'function') nums(o[k], out, depth + 1); });
  return out;
}
const big = a => a.length ? Math.max(...a) : 0, digits = n => n >= 1 ? String(Math.floor(n)).length : 1;
const q90 = a => { if (!a.length) return 0; const s = a.slice().sort((x, y) => x - y); return s[Math.floor(0.9 * (s.length - 1))]; };   /* the top tenth aside: a year or a total is not "the numbers he works with" */

const pages = {}; M.lessonPages().forEach(L => { pages[L.page] = L; });
const rows = [];
for (const k of Object.keys(MAP)) {
  const h = MAP[k]; if (h.page || (ONLY.length && !ONLY.includes(h.game))) continue;
  if (!/-math\//.test(k)) continue;   /* numbers only mean something in math: word and reading pairs count stray numbers */
  const L = pages[k], B = bank(h.game); if (!L || !B) continue;
  const want = h.lv ? String(h.lv).split(',') : null;
  const lvs = B.levels.filter(l => want ? want.includes(l.id) : (l.skill === h.skill || (l.also || []).includes(h.skill)));
  if (!lvs.length) { rows.push({ k, game: h.game, note: 'no game level opens for ' + h.skill }); continue; }
  let lessonN = [];
  try { const { got } = M.capture(L); got.checks.forEach(c => { for (let i = 0; i < 30; i++) { try { (c.makeSet() || []).forEach(it => nums(it, lessonN)); } catch (e) { break; } } }); }
  catch (e) { rows.push({ k, game: h.game, note: 'lesson not read: ' + String(e.message || e).slice(0, 60) }); continue; }
  const gameN = []; lvs.forEach(l => { try { (typeof l.items === 'function' ? l.items() : l.items || []).slice(0, 400).forEach(it => nums(it, gameN)); } catch (e) {} });
  if (lessonN.length < 5 || gameN.length < 5) continue;   /* words-only pairs */
  const a = q90(lessonN), b = q90(gameN), r = a ? b / a : 0;
  const flag = digits(b) > digits(a) || r > 3 ? 'game bigger' : (a >= 10 && r < 1 / 3) ? 'game smaller' : '';
  rows.push({ k, game: h.game, lv: lvs.map(l => l.id).join(','), lesson: a, gameMax: b, flag });
}
const flagged = rows.filter(r => r.flag || r.note);
const line = r => r.note ? `| ${r.k} | ${r.game} | | | | ${r.note} |` : `| ${r.k} | ${r.game} | ${r.lv} | ${r.lesson} | ${r.gameMax} | ${r.flag || 'ok'} |`;
console.log(`${rows.length} pairs read, ${flagged.length} to look at`);
flagged.forEach(r => console.log(line(r)));
if (MD) {
  const md = `# Lesson and game numbers (F2 pointer, written by docs/v2-all/program/pairs-range.js; do not edit by hand)\n\nRun ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC. For each lesson and its game level (HALF.map): the numbers he works with (the 90th percentile of every number in the lesson's check questions, and in the game level's items). "game bigger": the game asks bigger numbers than the lesson taught (more digits, or over 3 times). "game smaller": the game only drills small numbers (under a third). A pointer for the pair's owner and its reviewer, not a gate.\n\n${rows.length} pairs read, ${flagged.length} to look at.\n\n| Lesson | Game | Levels | Lesson numbers | Game numbers | |\n|---|---|---|---|---|---|\n` + flagged.map(line).join('\n') + '\n';
  fs.writeFileSync(path.join(ROOT, MD), md);
}
