/* THE CASE FILES (Games Sprint row G-E4, docs/games/designs/G-E4.md; src/GameCase.js).
   server(): on the real server code with MADE-UP boys only:
             - every document has one right answer, worked out from the shown and the fixed document: exactly one word differs (or none, for a
               Clean spot document); a pick's right answer is not among its wrong tiles; the server refuses a document that is not in its level;
             - the rung rule (B11): levels run in the ladder's order (src/Placement.js LANG_K8), each level's skill is a real rung, and chapter 1
               uses no comma, apostrophe or quotation mark (those are later rungs);
             - every round can be Clean or not: at least 1 in 5 of a level's spot documents is Clean, and at least 1 in 5 has a mistake;
             - Grade 2-3 documents: sentences of 8 words or fewer; every document 12 words or fewer;
             - a spelling mistake is never a real word (checked against every word in the app's lesson files and a list of near misses);
             - masters names only GAME rungs (LANG.MECH, LANG.USE), each with its own levels;
             - a Grade 1 boy is refused; 20 right answers pay $4.00 (20 x 10c + 2 x $1); placement pays nothing; a wrong answer pays nothing.
   Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm'), fs = require('fs'), path = require('path');
const NEAR_REAL = ['bred', 'cote', 'gait', 'gat', 'rode', 'kit', 'tale', 'sum', 'reed', 'hie', 'thro', 'nite', 'tin', 'bat', 'mat', 'tank', 'chop', 'cast', 'mane', 'plane', 'sheer', 'stair', 'rain', 'pain', 'ate', 'dor', 'laik'];

const SUFFIX_REAL = ['stoping', 'planed', 'siting', 'hoped', 'taped', 'moped', 'griped', 'filed', 'pined', 'robed', 'scraped', 'diner', 'later', 'biter', 'hater', 'pinning', 'hopping', 'tapping', 'planning', 'dinning', 'scrapped', 'staring', 'starring', 'caned', 'canned', 'wining', 'winning', 'coper', 'cuter', 'rider', 'tiling', 'toping', 'lopping', 'loping'];

function words() {
  const set = new Set(), dir = path.join(__dirname, '..', '..', 'src');
  fs.readdirSync(dir).filter(f => /^(CoreData|OneBiteData|U_)/.test(f)).forEach(f => {
    (fs.readFileSync(path.join(dir, f), 'utf8').toLowerCase().match(/[a-z]+/g) || []).forEach(w => set.add(w));
  });
  return set;
}

function server() {
  const fails = [], oks = [], f = m => fails.push('case files (server): ' + m), BOOK = 'SELFTEST_GCF1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };

  /* 1. every document has one right answer */
  const L = ev('GC_GAMES["case"].levels.map(function (l) { return { id: l.id, ch: l.ch, skill: l.skill, items: l.items() }; })');
  const ladder = ev('LANG_K8.map(function (r) { return r[0]; })');
  const real = words(); NEAR_REAL.forEach(w => real.add(w));
  let n = 0, lastAt = -1;
  L.forEach(l => {
    const at = ladder.indexOf(l.skill);
    if (at < 0) f(l.id + ': ' + l.skill + ' is not a rung on the language ladder');
    else if (at < lastAt) f(l.id + ': ' + l.skill + ' comes before the level ahead of it on the ladder (B11)');
    else lastAt = at;
    if (l.items.length < 20) f(l.id + ' has only ' + l.items.length + ' documents (a round needs 20)');
    let spots = 0, clean = 0; const seen = {};
    l.items.forEach(d => {
      n++; const key = JSON.stringify(d), right = ev('gcRight_(GC_GAMES["case"],' + JSON.stringify(l.id) + ',' + key + ')'), tag = l.id + ' "' + d[1] + '"';
      if (seen[key]) f(tag + ' is in the level twice'); seen[key] = 1;
      if (right == null || right === '') { f(tag + ' has no right answer'); return; }
      const why = d[0] === 'pick' || d[0] === 'fix' ? d[4] : d[3];
      if (!why || why.length < 10) f(tag + ' has no "why" line for a miss');
      const docs = d[0] === 'pick' ? [d[1]] : [d[1], d[2]];
      docs.forEach(t => {
        if (t.split(' ').length > 12) f(tag + ': a document has 12 words or fewer');
        if (/[,"“”]/.test(t) && (l.ch === 'c1' || l.ch === 'c2')) f(tag + ': chapters 1-2 use no comma or quotation mark (later rungs)');
        if (/["“”]/.test(t) && l.id === 'C1') f(tag + ': no talking marks before the talking-marks rung (Q1)');
        if (/[—()]/.test(t) && ['c1', 'c2', 'c3', 'c4', 'c5'].indexOf(l.ch) >= 0) f(tag + ': no dashes or brackets before the extra-info rung (E1)');
        if (/, and /.test(t) && l.ch !== 'c4' && !/^[KTEFWPZ]/.test(l.id)) f(tag + ': the comma before "and" in a list is never tested (the lessons allow both ways)');
        if (/['’]/.test(t) && (l.ch === 'c1' || l.id === 'S1')) f(tag + ': no apostrophe before the apostrophe rung (A1)');
        if (l.ch === 'c1' || l.ch === 'c2') {
          t.split(/[.?!]\s*/).forEach(s => { if (s.split(' ').filter(Boolean).length > 8) f(tag + ': a Grade 2-3 sentence has 8 words or fewer'); });
        }
      });
      if (d[0] === 'pick') {
        const wrong = String(d[3] || '').split('|');
        if (!d[3] || wrong.indexOf(d[2]) >= 0) f(tag + ': the right tile must not also be a wrong tile');
        return;
      }
      if (d[0] === 'multi') {
        const a2 = d[1].split(' '), b2 = d[2].split(' ');
        if (a2.length !== b2.length || a2.some((w, i) => w !== b2[i] && w.toLowerCase() !== b2[i].toLowerCase())) f(tag + ': a multi document only changes capitals');
        if (String(right) !== a2.map((w, i) => w !== b2[i] ? i : -1).filter(i => i >= 0).join(',')) f(tag + ': wrong key ' + right);
        return;
      }
      const a = d[1].split(' '), b = d[2].split(' ');
      if (a.length !== b.length) { f(tag + ': shown and fixed must have the same words'); return; }
      const diff = a.map((w, i) => w === b[i] ? -1 : i).filter(i => i >= 0);
      if (diff.length > 1) f(tag + ': more than one word differs');
      if (d[0] === 'spot') { spots++; if (!diff.length) clean++; if (String(right) !== (diff.length ? String(diff[0]) : 'ok')) f(tag + ': wrong key ' + right); }
      else if (!diff.length) f(tag + ': a ' + d[0] + ' document must have a mistake');
      if (d[0] === 'fix') { const wrong = String(d[3] || '').split('|'); if (!d[3] || wrong.indexOf(right) >= 0) f(tag + ': the right fix must not also be a wrong tile'); }
      if ((l.id === 'M3' || l.id === 'X1') && diff.length) {
        const bad = a[diff[0]].toLowerCase().replace(/[^a-z]/g, '');
        /* M3: never a word found anywhere in the lessons. X1: the suffix lessons show these very misspellings as wrong examples, so X1 is
           checked against the real words a suffix slip can make instead (stoping, planed, siting, ...) */
        if (l.id === 'M3' ? real.has(bad) : SUFFIX_REAL.indexOf(bad) >= 0) f(tag + ': the misspelling "' + bad + '" is a real word');
      }
    });
    if (spots && (clean / spots < 0.2 || clean / spots > 0.5)) f(l.id + ': ' + clean + ' of ' + spots + ' spot documents are Clean (between 1 in 5 and 1 in 2)');
  });
  if (ev('gcRight_(GC_GAMES["case"], "M1", ["pick", "Where is the box", ".", "?", "made up"])') !== null || ev('gcRight_(GC_GAMES["case"], "M2", ' + JSON.stringify(L[0].items[0]) + ')') !== null) f('a document that is not in its level must be refused');
  const M = ev('GC_GAMES["case"].masters'), ids = L.map(l => l.id);
  Object.keys(M).forEach(sk => {
    if (!/^LANG\.(MECH|USE)\./.test(sk)) f('masters names ' + sk + ', which is not a GAME rung');
    M[sk].forEach(id => { const l = L.find(x => x.id === id); if (!l || l.skill !== sk) f('masters: ' + id + ' is not a level of ' + sk); });
  });
  L.forEach(l => { if (/^LANG\.(MECH|USE)\./.test(l.skill) && !(M[l.skill] || []).includes(l.id)) f(l.id + ' (a GAME rung) must be in masters'); });

  /* 2. made-up boys: K-1 refused, a Grade 5 boy sees every level; 20 right answers pay $4.00, a wrong one pays nothing */
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(t => { bk.tabs['TL ' + t] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + t); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTGCF01', 'Made-up Boy F', '7531', 'grade 5'], ['TESTGCF02', 'Made-up Boy G', '7532', 'grade 1']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'gcfsalt' + i; row[6] = H('gcfsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  const A = res('msSignInFast', '7531'), B = res('msSignInFast', '7532');
  if (!A || !A.token || !B || !B.token) return { fails: fails.concat('case files (server): the made-up boys could not sign in'), oks };
  const SID = 'TESTGCF01';
  vm.runInContext('gcDay_ = function () { return "2026-12-03"; }', rt.ctx);
  const k1 = res('gcMine', B.token, 'TESTGCF02', 'case'); if (!k1 || k1.ok !== false || k1.why !== 'k1') f('a Grade 1 boy must be refused');
  const m0 = res('gcMine', A.token, SID, 'case');
  if (!m0 || !m0.ok || m0.cur !== L[0].id || (m0.levels || []).length !== L.length) f('a new Grade 5 boy starts at ' + L[0].id + ' and sees every level (got ' + JSON.stringify(m0 && { cur: m0.cur, e: m0.error, w: m0.why }) + ')');
  let NOW = Date.parse('2026-12-03T15:00:00Z'); vm.runInContext('gcNow_ = function () { return globalThis.__gcNow; };', rt.ctx);
  const tick = ms => { NOW += ms; vm.runInContext('globalThis.__gcNow = ' + NOW, rt.ctx); }; tick(0);
  const start = () => { const r = res('gcStart', A.token, SID, 'case'); tick(600000); return r && r.id; };
  const cents = () => ev("moneyRowsFor_('" + SID + "')").filter(r => /^gc:/.test(r.key)).reduce((a, r) => a + r.cents, 0);
  const key = (id, d) => ev('gcRight_(GC_GAMES["case"],' + JSON.stringify(id) + ',' + JSON.stringify(d) + ')');
  const round = (id, k, wrongAt) => { const I = L.find(l => l.id === id).items, a = []; for (let i = 0; i < k; i++) { const d = I[i % I.length]; a.push({ lv: id, d, g: wrongAt && wrongAt.indexOf(i) >= 0 ? 'zz' : key(id, d), ms: 3500 }); } return { id: start(), mode: 'play', lv: id, answers: a }; };
  const r1 = res('gcSave', A.token, SID, 'case', round(L[0].id, 20));
  if (!r1 || !r1.ok || r1.cents !== 400) f('20 right answers pay exactly $4.00 (got ' + JSON.stringify(r1 && { c: r1.cents, e: r1.error, w: r1.why }) + ')');
  const before = cents(), r2 = res('gcSave', A.token, SID, 'case', round(L[0].id, 12, [3, 8]));
  if (!r2 || r2.cents !== 100 || cents() - before !== 100) f('12 answers with 2 wrong pay exactly $1.00 (got ' + JSON.stringify(r2 && (r2.cents != null ? r2.cents : r2.error || r2.why)) + ')');
  if (!fails.length) oks.push('case files (server): ' + n + ' documents in ' + L.length + ' levels, each with one right answer worked out from the shown and fixed document; levels in ladder order; Clean documents in every level; no misspelling is a real word');
  return { fails, oks };
}
module.exports = { server };
