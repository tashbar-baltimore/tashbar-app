/* THE WORD TOWER (Games Sprint row G-E1W, docs/games/designs/G-E1W.md; src/GameTower.js, src/GameTowerUI.html).
   server(): on the real server code with MADE-UP boys only:
             - every lock of every door has exactly one right key, the key is on the ring, no two keys are the same, the clue words are in the
               sentence, every word part has its meaning on the page, and the server refuses a lock that is not in its door;
             - a Grade 1 boy is refused; a Grade 5 boy starts at the first door with a 5 second goal;
             - placement places the doors he knows and pays nothing; 20 right keys pay exactly $4.00 (20 x 10c + 2 x $1); a wrong key pays
               nothing; two strong days on the un- and re- door master READ.VOC.L03.01; every answer is an evidence row under its skill.
   page(pg):  a made-up Grade 5 boy opens The Word Tower at 1366 and 390 px: the story, placement, the Tower on his map, a round with the key
             tiles (a miss shows the right key and why, How to do it), the 20 locks open the door, the end card says what is next; the
             flat door works; the time the game takes between locks lets a boy reach 12+ answers a minute. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');
const AT = { end: 2, endw: 2, flash: 1, spell: 1, name: 1, odd: 4, tile: 3, part: 2, pmean: 1, lit: 0, say: 1, twin: 2, pair: 1, root: 2, rootw: 1, pairf: 1, fkind: 1, fmean: 1 };
const CH = { end: [2, 3, 4], endw: [2, 3, 4], flash: [1, 2, 3], spell: [1, 2, 3], name: [1, 2, 3], odd: [4, 1, 2, 3], tile: [3, 4, 5], part: [2, 3, 4], pmean: [1, 2, 3],
  lit: [0, 1, 2], say: [1, 2, 3], twin: [2, 3, 4, 5], pair: [1, 2, 3], root: [2, 3, 4, 5], rootw: [1, 2, 3, 4], pairf: [1, 2, 3], fkind: [1, 2, 3], fmean: [1, 2, 3] };
/* a door of several kinds (op 'mix') starts each lock with its kind */
const NK = (op, d) => op === 'mix' ? { op: d[0], d: d.slice(1), off: 1 } : { op, d, off: 0 };
const words = s => String(s).replace(/[*_]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
const simile = p => / like /.test(' ' + p + ' ') || /\bas \w+ as\b/.test(p);

function server() {
  const fails = [], oks = [], f = m => fails.push('word tower (server): ' + m), BOOK = 'SELFTEST_GT1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };

  /* 1. every lock has one right key, on the ring, and the page's teaching covers it */
  const L = ev('GC_GAMES.tower.levels.map(function (l) { return { id: l.id, op: l.op, ch: l.ch, skill: l.skill, items: l.items() }; })');
  const fs = require('fs'), path = require('path'), ui = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'GameTowerUI.html'), 'utf8');
  const PM = (() => { const m = /var PM = (\{[\s\S]*?\});/.exec(ui); const c = {}; vm.createContext(c); return m ? vm.runInContext('(' + m[1] + ')', c) : {}; })();
  let n = 0; const bad = [], ROOTS = L.filter(l => l.op === 'root').reduce((a, l) => a.concat(l.items), []);
  const GR = ev('GT_GROUPS').map(g => ({ name: g[0], w: g[1].split(' ') })), grp = nm => (GR.find(g => g.name === nm) || { w: [] }).w;
  const SAYK = ev('GT_SAY').map(x => x[1]), PLAIN = ev('GT_PLAIN'), TW = L.filter(l => /^S/.test(l.id)).reduce((a, l) => a.concat(l.items.map(d => NK(l.op, d)).filter(x => x.op === 'twin').map(x => x.d)), []);
  const SNAP = L.filter(l => /^T/.test(l.id)).reduce((a, l) => a.concat(l.items.map(d => NK(l.op, d).d[0].toLowerCase())), []);
  const plainEnd = w => !/(e|s|x|z|ch|sh|[^aeiou]y)$/.test(w) && !/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(w);   /* -s, -ed and -ing join with no spelling change */
  L.forEach(l => {
    const seen = {};
    if (l.items.length < 48) bad.push(l.id + ' has only ' + l.items.length + ' locks (a door needs at least 48, design page "400, not 40")');
    l.items.forEach(d0 => {
      n++; const key = JSON.stringify(d0), right = ev('gcRight_(GC_GAMES.tower,' + JSON.stringify(l.id) + ',' + key + ')'), k = NK(l.op, d0), d = k.d, op = k.op;
      if (!CH[op]) { bad.push(l.id + ' ' + key + ': unknown kind of lock ' + op); return; }
      const ring = CH[op].map(i => d[i]);
      if (right !== d[AT[op]] || ring[0] !== right) bad.push(l.id + ' ' + key + ': the server\'s key is ' + right);
      if (new Set(ring).size !== ring.length || ring.some(x => !x || typeof x !== 'string')) bad.push(l.id + ' ' + key + ': two keys alike or an empty key');
      if (ring.some(x => words(x) > 7)) bad.push(l.id + ' ' + key + ': a key longer than 7 words');
      if (seen[key]) bad.push(l.id + ': the same lock twice'); seen[key] = 1;
      if (['end', 'spell', 'say', 'pairf', 'fmean'].includes(op) && words(op === 'spell' ? d[4] : d[0]) > 10) bad.push(l.id + ' ' + key + ': a lock sentence longer than 10 words');
      if (op === 'end' && (d[0].split('_').length !== 2 || d[0].indexOf(d[1] + '_') < 0 || ring.slice().sort().join() !== '-ed,-ing,-s' || (d[2] === '-s' ? /(s|x|z|ch|sh|[^aeiou]y)$/.test(d[1]) : !plainEnd(d[1])))) bad.push(l.id + ' ' + key + ': an ending lock: base_ in the sentence, keys -s -ed -ing, no spelling change');
      if (op === 'endw' && (d[0] !== d[1] + d[2].slice(1) || ring.slice().sort().join() !== '-ed,-ing,-s')) bad.push(l.id + ' ' + key + ': the word sum must add up');
      if (op === 'flash' && d[1] !== d[0]) bad.push(l.id + ' ' + key + ': the right key is the word that flashed');
      if (op === 'spell' && (d[1] !== d[0] || d[4].split('_').length !== 2 || [d[2], d[3]].some(m => SNAP.includes(m.toLowerCase())))) bad.push(l.id + ' ' + key + ': a spelling lock: the word in a gap sentence, misspellings that are no snap word');
      if (op === 'name' && (d[0].split(', ').length !== 3 || d[0].split(', ').some(w => !grp(d[1]).includes(w)) || [d[2], d[3]].some(g => !grp(g).length || d[0].split(', ').some(w => grp(g).includes(w))))) bad.push(l.id + ' ' + key + ': all three words in the right group only');
      if (op === 'odd' && ([d[1], d[2], d[3]].some(w => !grp(d[0]).includes(w)) || grp(d[0]).includes(d[4]))) bad.push(l.id + ' ' + key + ': three in the group, the odd one out of it');
      if (op === 'tile' && (d[1].replace('_', d[3]) !== d[0] || [d[4], d[5]].some(t => d[1].replace('_', t) === d[0]) || !d[2] || !d[6])) bad.push(l.id + ' ' + key + ': the tile must spell the word, with its meaning and tip');
      if (op === 'part' && (!/^(pre|suf)$/.test(d[5]) || ring.some(p => !PM[p]) || ring.some(p => p !== 'no part' && (d[5] === 'pre' ? !/^[a-z]+-$/.test(p) : !/^-[a-z]+$/.test(p))))) bad.push(l.id + ' ' + key + ': every half must be a real part on its side, with its meaning on the page');
      if (op === 'part' && l.id === 'P1' && ring.some(p => !['un-', 're-', 'no part'].includes(p))) bad.push(l.id + ' ' + key + ': un- and re- only (no part from a later rung, not even as a wrong key)');
      if (op === 'lit' && (!SAYK.includes(d[0]) || !PLAIN.includes(d[1]) || !PLAIN.includes(d[2]))) bad.push(l.id + ' ' + key + ': one saying and two plain sentences');
      if (op === 'say' && (d[0].split('*').length !== 3 || !SAYK.includes(d[4]))) bad.push(l.id + ' ' + key + ': the saying is lit in the sentence and is also a Saying Room key');
      if (op === 'twin' && !/^(same|opp)$/.test(d[1])) bad.push(l.id + ' ' + key + ': a twin lock says same or opp');
      if (op === 'pair' && (!/^(same|opp)$/.test(d[0]) || !TW.some(t => t[1] === d[0] && d[1] === t[0] + ' / ' + t[2]) || [d[2], d[3]].some(p => TW.some(t => t[1] === d[0] && p === t[0] + ' / ' + t[2])))) bad.push(l.id + ' ' + key + ': the right pair is a real twin or mirror pair, the others are not');
      if (op === 'root' && d[0].toLowerCase().indexOf(d[1]) < 0) bad.push(l.id + ' ' + key + ': the root is not in the word');
      if (op === 'root' && [d[3], d[4], d[5]].some(m => ROOTS.some(r => r[2] === m && d[0].toLowerCase().indexOf(r[1]) >= 0))) bad.push(l.id + ' ' + key + ': a wrong key is the meaning of another root in the word');
      if (op === 'rootw' && (d[1].toLowerCase().indexOf(d[5]) < 0 || [d[2], d[3], d[4]].some(w => ROOTS.some(r => r[2] === d[0] && w.toLowerCase().indexOf(r[1]) >= 0)))) bad.push(l.id + ' ' + key + ': the right word must hold the root, and no wrong word a root of that meaning');
      if (op === 'pairf' && d[1].split(' / ').some(w => d[0].indexOf(w) < 0)) bad.push(l.id + ' ' + key + ': both things compared must be in the sentence');
      if (op === 'fkind' && (!/^(simile|metaphor)$/.test(d[0]) || ring.map(p => simile(p)).filter(Boolean).length !== 1 || simile(d[1]) !== (d[0] === 'simile'))) bad.push(l.id + ' ' + key + ': exactly one simile on the ring, and the right key is the kind asked for');
    });
  });
  if (bad.length) f(bad.slice(0, 6).join('; '));
  /* B11: the doors follow the ladder (src/Placement.js), never a later rung before an earlier one */
  const LAD = (fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'Placement.js'), 'utf8').match(/"READ\.[A-Z]+\.L\d\d\.\d\d"/g) || []).map(x => x.slice(1, -1));
  const pos = L.map(l => LAD.indexOf(l.skill));
  if (pos.some(i => i < 0)) f('every door names a real ladder rung (missing: ' + L.filter((l, i) => pos[i] < 0).map(l => l.id + ' ' + l.skill).join(', ') + ')');
  else if (pos.some((p, i) => i && p < pos[i - 1])) f('the doors must follow the ladder order of src/Placement.js (out of order: ' + L.filter((l, i) => i && pos[i] < pos[i - 1]).map(l => l.id + ' ' + l.skill).join(', ') + ')');
  if (n < 1200) f('The Word Tower should have every door full (got ' + n + ' locks)');
  if (ev('gcRight_(GC_GAMES.tower, "T1", ["The dog _ big.", "was", "saw", "as", ""])') !== null || ev('gcRight_(GC_GAMES.tower, "T1", ' + JSON.stringify(L.find(l => l.id === 'P1').items[0]) + ')') !== null) f('a lock that is not in its door must be refused');
  const M = ev('GC_GAMES.tower.masters'), ids = L.map(l => l.id);
  if (Object.keys(M).some(k => !/^READ\.(VOC|PHON)\./.test(k)) || Object.values(M).some(v => v.some(x => ids.indexOf(x) < 0))) f('masters may list only READ.VOC and READ.PHON skills (GAME units) and real doors (got ' + JSON.stringify(M) + ')');
  if (M['READ.FLU.L02.01'] || L.some(l => /^READ\.VOC\.L0(4\.0[12]|8\.02)$/.test(l.skill))) f('snap words (BOTH) are evidence only, and context clues and the dictionary (LESSON in GAME-PLAN section 3) have no door');
  if (ev('GK_REGIONS.filter(function (r) { return r.id === "words"; })[0].games').indexOf('tower') < 0) f('The Word Tower must light its own island in My Kingdom');

  /* 2. boys: K-1 refused, a Grade 5 boy starts at T1 */
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(t => { bk.tabs['TL ' + t] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + t); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTGT01', 'Made-up Boy D', '7521', 'grade 5'], ['TESTGT02', 'Made-up Boy E', '7522', 'grade 1']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'gtsalt' + i; row[6] = H('gtsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  const A = res('msSignInFast', '7521'), B = res('msSignInFast', '7522');
  if (!A || !A.token || !B || !B.token) return { fails: fails.concat('word tower (server): the made-up boys could not sign in'), oks };
  const SID = 'TESTGT01', setDay = d => vm.runInContext('gcDay_ = function () { return ' + JSON.stringify(d) + '; }', rt.ctx);
  const gtCents = () => ev("moneyRowsFor_('" + SID + "')").filter(r => /^gc:/.test(r.key)).reduce((a, r) => a + r.cents, 0);
  setDay('2026-12-03');
  const k1 = res('gcMine', B.token, 'TESTGT02', 'tower'); if (!k1 || k1.ok !== false || k1.why !== 'k1') f('a Grade 1 boy must be refused');
  const m0 = res('gcMine', A.token, SID, 'tower');
  if (!m0 || !m0.ok || m0.cur !== 'L1' || m0.placed || m0.levels.length !== 19 || m0.target !== 5000 || (m0.chapters || []).length !== 9) f('a new Grade 5 boy: cur L1, not placed, 19 doors in 9 rooms, a 5 second goal (got ' + JSON.stringify(m0 && { cur: m0.cur, n: m0.levels && m0.levels.length, t: m0.target, e: m0.error }) + ')');
  let NOW = Date.parse('2026-12-03T15:00:00Z'); vm.runInContext('gcNow_ = function () { return globalThis.__gcNow; };', rt.ctx);
  const tick = ms => { NOW += ms; vm.runInContext('globalThis.__gcNow = ' + NOW, rt.ctx); }; tick(0);
  const start = () => { const r = res('gcStart', A.token, SID, 'tower'); tick(600000); return r && r.id; };
  const items = id => L.find(l => l.id === id).items, op = id => L.find(l => l.id === id).op;
  const ans = (id, d, ms, wrong) => { const k = NK(op(id), d); return { lv: id, d, g: wrong ? k.d[CH[k.op][1]] : k.d[AT[k.op]], ms }; };
  /* 3. placement: L1 to L2 (6 doors) right at speed, P1 missed -> placed 6 doors, cur P1, no money */
  const place = [];
  ['L1', 'T1', 'T2', 'W1', 'W2', 'L2'].forEach(id => place.push(ans(id, items(id)[1], 2500), ans(id, items(id)[2], 3000)));
  place.push(ans('P1', items('P1')[3], 2500, true), ans('P1', items('P1')[4], 2500, true));
  const p = res('gcSave', A.token, SID, 'tower', { id: start(), mode: 'place', answers: place });
  if (!p || !p.ok || p.cur !== 'P1' || (p.placedNow || []).length !== 6 || p.cents !== 0 || gtCents() !== 0) f('placement must place L1-L2, move him to P1 and pay nothing (got ' + JSON.stringify(p && { cur: p.cur, pl: p.placedNow, c: p.cents, e: p.error, w: p.why }) + ')');
  /* 4. 20 right keys on P1: exactly $4.00, builds the door */
  const round = (id, k, ms, wrongAt) => { const I = items(id), a = []; for (let i = 0; i < k; i++) a.push(ans(id, I[i % I.length], ms, wrongAt && wrongAt.indexOf(i) >= 0)); return { id: start(), mode: 'play', lv: id, answers: a }; };
  const r1 = res('gcSave', A.token, SID, 'tower', round('P1', 20, 3000));
  if (!r1 || !r1.ok || r1.cents !== 400 || r1.built !== 'P1' || r1.cur !== 'P2') f('20 right keys pay exactly $4.00 and open the next door (got ' + JSON.stringify(r1 && { c: r1.cents, b: r1.built, cur: r1.cur, e: r1.error, w: r1.why }) + ')');
  /* 5. a wrong key pays nothing: 12 keys, 2 wrong -> 10 x 10c, no streak dollar (the run breaks) */
  const before = gtCents(), r2 = res('gcSave', A.token, SID, 'tower', round('P2', 12, 3000, [3, 8]));
  if (!r2 || r2.cents !== 100 || gtCents() - before !== 100) f('12 keys with 2 wrong pay exactly $1.00 (10 right x 10c, no run of 10) (got ' + JSON.stringify(r2 && (r2.cents != null ? r2.cents : r2.error || r2.why)) + ')');
  /* 6. a second strong day on P1 masters it and READ.VOC.L03.01 (un- and re-) */
  setDay('2026-12-04'); const r3 = res('gcSave', A.token, SID, 'tower', round('P1', 20, 3000));
  if (!r3 || !(r3.mastered || []).includes('P1') || !(r3.masteredSkills || []).includes('READ.VOC.L03.01')) f('two strong days on un- and re- master the door and READ.VOC.L03.01 (got ' + JSON.stringify(r3 && { m: r3.mastered, s: r3.masteredSkills, e: r3.error }) + ')');
  if (r3 && (r3.masteredSkills || []).includes('READ.PHON.L04.01')) f('READ.PHON.L04.01 needs all three part doors, not only P1');
  /* 7. evidence rows under the skill, phase game */
  const evRows = bk.tabs.MS_Evidence ? bk.tabs.MS_Evidence.rows.filter(r => r[1] === SID && r[3] === 'game') : [];
  if (evRows.length < 60 || !evRows.some(r => r[2] === 'READ.VOC.L03.01') || !evRows.some(r => r[2] === 'READ.FLU.L02.01')) f('every answer is an evidence row under its door\'s skill (got ' + evRows.length + ')');
  if (!fails.length) oks.push('word tower (server): ' + n + ' locks in 19 doors (9 rooms, 18 kinds of lock), each with one right key on its ring; placement pays nothing; 20 keys pay $4.00; wrong keys pay nothing; two strong days master un- and re- (READ.VOC.L03.01); evidence under each skill; the doors follow the ladder order');
  return { fails, oks };
}

/* the page: a made-up Grade 5 boy, the server faked from the REAL server's view of a new boy */
function freshView() {
  const store = { books: {}, props: {} }, rt = createRuntime({ store });
  return JSON.parse(vm.runInContext('(function(){ var G = GC_GAMES.tower; G.id = "tower"; var v = gcView_(G, { lv: {}, days: {}, boss: {} }, "TEST-GT9", 5, "2026-12-03"); v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()', rt.ctx));
}
async function page(pg) {
  const fails = [], oks = [], view = freshView();
  for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await pg.setViewportSize(vp); const at = 'word tower page ' + vp.width + 'px: ';
    const r = await pg.evaluate(async (V0) => {
      const out = { bad: [], saves: [], gaps: [] }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s);
      if (!window.TLGAME || !TLGAME.has('tower')) { bad('GameTowerUI.html did not load (the tower game is missing)'); return out; }
      if (!TLGAME.gameFor || ['READ.PHON.L02.04', 'READ.FLU.L02.01', 'READ.VOC.L02.01', 'READ.PHON.L03.03', 'READ.VOC.L03.01', 'READ.PHON.L04.01', 'READ.VOC.L04.03', 'READ.VOC.L05.01', 'READ.VOC.L06.01', 'READ.VOC.L06.02'].some(k => TLGAME.gameFor(k) !== 'tower') || ['READ.VOC.L04.01', 'READ.VOC.L04.02', 'READ.VOC.L08.02', 'READ.COMP.L05.01'].some(k => TLGAME.gameFor(k) === 'tower')) bad('the Done-screen door opens The Word Tower from the lessons of its 10 rungs, and only those');
      const KEEP = { st: A.st, view: A.view, tok: SRV.token, run: window.google.script.run };
      const V = JSON.parse(JSON.stringify(V0)), orig = KEEP.run, AT = { end: 2, endw: 2, flash: 1, spell: 1, name: 1, odd: 4, tile: 3, part: 2, pmean: 1, lit: 0, say: 1, twin: 2, pair: 1, root: 2, rootw: 1, pairf: 1, fkind: 1, fmean: 1 };
      const rightOf = (op, d) => op === 'mix' ? d[AT[d[0]] + 1] : d[AT[op]];
      const setState = (id, s) => { V.levels.forEach(l => { if (l.id === id) l.state = s; }); };
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => {
          if (k === 'gcMine') return okf && okf(JSON.parse(JSON.stringify(V)));
          if (k === 'gcStart') return okf && okf({ ok: true, id: 'rtest' + Math.random().toString(36).slice(2, 10) });
          if (k === 'gcSave') { const R0 = a[3]; out.saves.push(R0);
            if (R0.mode === 'place') { setState('L1', 'placed'); V.cur = 'T1'; V.placed = true; return okf && okf({ ok: true, paid: [], cents: 0, placedNow: ['L1'], cur: 'T1', levels: V.levels, today: V.today, boss: {}, masteredSkills: [] }); }
            const right = R0.answers.filter(x => { const l = V.levels.find(y => y.id === x.lv); return x.g === rightOf(l.op, x.d); }).length; V.today.cents += right * 10;
            return okf && okf({ ok: true, paid: [{ why: 'right answer', cents: right * 10 }], cents: right * 10, qualified: true, newBest: false, best: 3000, mastered: [], built: R0.lv, cur: 'L1', levels: V.levels, today: V.today, boss: {}, masteredSkills: [], balance: 20 });
          }
          return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 20); } });
      window.google.script.run = chain(null, null);
      const tap = sel => { const b = Q('#tlg ' + sel); if (!b) return false; b.click(); return true; };
      const pickKey = (word) => { const R = TLGAME.state().round, i = R.choices.indexOf(String(word)); return tap('[data-tlg="c"][data-c="' + i + '"]'); };
      const wrongOf = R => R.choices.filter(c => c !== String(R.item.a))[0];
      const golds = () => document.querySelectorAll('#tlg .tlk-main').length;
      const fits = (sel, what) => { const e = Q(sel); if (!e) return bad(what + ' is missing'); const b = e.getBoundingClientRect(); if (b.left < -1 || b.right > innerWidth + 1 || b.top < -1 || b.bottom > innerHeight + 1) bad(what + ' does not fit the screen (' + Math.round(b.left) + ',' + Math.round(b.top) + ',' + Math.round(b.right) + ',' + Math.round(b.bottom) + ')'); };
      const waitFor = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 4000)) { if (fn()) return true; await sleep(40); } return false; };
      try {
        SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GT9', name: 'Made-up Boy' }); A.st.grade = 5; A.st.skills = {}; A.st.balance = 12; A.view = 'hub';
        try { localStorage.removeItem('tlg-tower-seen-TEST-GT9'); } catch (e) {}
        /* 1. the story, one gold button, the world */
        if (!TLGAME.open('tower', { from: 'test' })) bad('TLGAME.open must open The Word Tower for a Grade 5 boy');
        if (!(await waitFor(() => Q('#tlg .tlg-panel h2') && /Word Tower/.test(Q('#tlg .tlg-panel').innerText) && Q('#tlg [data-tlg="go"]')))) bad('the story opening did not show');
        if (!/Find my door/.test(Q('#tlg [data-tlg="go"]').textContent)) bad('the opening button says "Find my door"');
        if (golds() !== 1) bad('the opening has exactly one gold button (got ' + golds() + ')');
        if (!Q('#tlg canvas')) bad('the world (a canvas) is missing');
        /* 2. placement: L1 right twice, then T1 wrong twice -> his tower starts at T1 */
        tap('[data-tlg="go"]');
        const placementPlan = ['L1', 'L1', 'T1', 'T1'];
        for (let i = 0; i < placementPlan.length; i++) {
          const ready = await waitFor(() => {
            const S = TLGAME.state(), R = S && S.round;
            return S && S.screen === 'play' && R && R.answers.length === i && TLGAME.isLive() && Q('#tlg [data-tlg="c"]');
          }, 10000);
          if (!ready) { bad('placement answer ' + (i + 1) + ' did not become live'); break; }
          const R = TLGAME.state().round, item = R.item, lv = placementPlan[i];
          if (item.lv !== lv) { bad('placement answer ' + (i + 1) + ' expected ' + lv + ', got ' + item.lv); break; }
          /* GameCoreUI.nextItem resets t0 after TWO animation frames: on a slow phone,
             a fixed 480 ms sleep from before that paint can be a <400 ms response.
             Wait behind the core's own two frame callbacks, then read its actual clock.
             The test still enters answers via the real key tiles, never changes t0. */
          let painted = false;
          requestAnimationFrame(() => requestAnimationFrame(() => { painted = true; }));
          const timed = await waitFor(() => painted && TLGAME.state() && TLGAME.state().round === R &&
            R.item === item && TLGAME.isLive() && performance.now() - R.t0 >= 520, 10000);
          if (!timed) { bad('placement answer ' + (i + 1) + ' never became ready after paint'); break; }
          const key = lv === 'L1' ? item.a : wrongOf(R);
          if (!pickKey(key) || R.answers.length !== i + 1) { bad('placement answer ' + (i + 1) + ' was not accepted from its key tile'); break; }
          const a = R.answers[i];
          if (a.lv !== lv || a.g !== String(key) || a.ok !== (lv === 'L1')) { bad('placement answer ' + (i + 1) + ' recorded the wrong key'); break; }
          if (lv === 'L1' && !(a.ms >= 400 && a.ms <= (V.levels.find(l => l.id === lv).target || V.target))) {
            bad('placement answer ' + (i + 1) + ' was not at the level speed (' + a.ms + ' ms)'); break;
          }
        }
        const mapReady = await waitFor(() => Q('#tlg [data-tlg="play"]'), 10000);
        if (!mapReady) bad('after placement the map with its Open button must show');
        const pl = out.saves.find(x => x.mode === 'place'); if (!pl || pl.answers.length !== 4) bad('placement must save its 4 answers (got ' + JSON.stringify(pl && pl.answers.length) + ')');
        const mapPanel = Q('#tlg .tlg-panel'); if (mapReady && !mapPanel) bad('placement map panel is missing');
        if (!mapReady || !pl || pl.answers.length !== 4 || !mapPanel) return out;
        /* 3. the map: the Tower, Reb Shimon's moment, the goal, the keys on his ring, one gold button, no bridge words */
        const mapTxt = Q('#tlg .tlg-panel').innerText;
        if (!Q('#tlg svg.tw-tower')) bad('the map must show the Tower');
        if (!/Reb Shimon/.test(mapTxt) || !/Goal:/.test(mapTxt) || !/Keys on your ring: 0 of 19/.test(mapTxt)) bad('the map shows Reb Shimon\'s moment, the room\'s goal and the keys on his ring (got "' + mapTxt.replace(/\s+/g, ' ').slice(0, 200) + '")');
        if (/bridge|stone/i.test(mapTxt)) bad('the map must not talk about bridges or stones');
        if (!/^Open: Snap words 1/.test(Q('#tlg [data-tlg="play"]').textContent.trim())) bad('the map must offer the next door, Snap words 1');
        if (golds() !== 1) bad('the map has exactly one gold button (got ' + golds() + ')');
        /* 4. a round: key tiles, How to do it, one miss (the right key and why), then 20 locks */
        tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
        fits('#tlg .tlg-keys', 'the key tiles'); fits('#tlg .tlg-card', 'the lock card');
        { const kb = Q('#tlg .tlg-keys').getBoundingClientRect(), cb = Q('#tlg .tlg-card').getBoundingClientRect(); if (kb.left < cb.right - 1 && kb.top < cb.bottom - 1 && kb.bottom > cb.top + 1) bad('the key tiles cover the lock card'); }
        if (document.querySelectorAll('#tlg [data-tlg="c"]').length !== 3 || Q('#tlg [data-tlg="k"]')) bad('a snap-word lock shows 3 key tiles and no number pad');
        if (golds() > 1) bad('the play screen has at most one gold button');
        if (document.documentElement.scrollWidth > innerWidth + 1) bad('the game makes the page scroll sideways');
        tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps'));
        if (document.querySelectorAll('#tlg .tlg-steps li').length < 2 || !Q('#tlg .tlg-ex') || Q('#tlg .tlg-ex').innerText.trim().length < 8) bad('How to do it gives steps and a worked example on another lock');
        tap('[data-tlg="unhow"]'); await waitFor(() => TLGAME.state().screen === 'play' && Q('#tlg .tlg-keys'));
        let R = TLGAME.state().round; const missed = R.item; pickKey(wrongOf(R));
        if (!(await waitFor(() => Q('#tlg .tlg-why div'), 1500))) bad('a miss must show the right key and why');
        else { const big = (Q('#tlg #tlg-in') || {}).textContent; if (big !== String(missed.a) || !Q('#tlg .tlg-c-right') || !/Look closely|is spelled|means/.test(Q('#tlg .tlg-why').innerText)) bad('a miss puts the right key in the gap, marks its tile, and says what to look at (got "' + big + '")'); }
        await sleep(2400);
        let guard = 0, seenMiss = 0, last = 0;
        while (TLGAME.state() && TLGAME.state().round && guard++ < 60) {
          await waitFor(() => TLGAME.state().round && !TLGAME.state().round.lock && TLGAME.state().screen === 'play'); R = TLGAME.state().round; if (!R) break;
          if (last) out.gaps.push(performance.now() - last);
          if (JSON.stringify(R.item.d) === JSON.stringify(missed.d)) seenMiss++;
          if (R.choices.indexOf(String(R.item.a)) < 0) bad('the right key is not on the ring for ' + JSON.stringify(R.item.d));
          pickKey(R.item.a); last = performance.now(); await sleep(60);
        }
        if (!seenMiss) bad('a missed lock must come back in the round');
        if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'end', 6000))) bad('the round must end with its end card after 20 locks');
        const play = out.saves.find(x => x.mode === 'play');
        if (!play || play.answers.length !== 21) bad('the round sends 21 answers (1 miss, 20 right) to the server (got ' + JSON.stringify(play && play.answers.length) + ')');
        const end = (Q('#tlg .tlg-panel') || {}).innerText || ''; out.end = end.replace(/\s+/g, ' ').slice(0, 260);
        if (!/\$2\.00/.test(end) || !/★/.test(end) || !/Next time:/.test(end) || !/Door/.test(end) || /bridge|stone/i.test(end)) bad('the end card shows the stars, the server\'s money, the door words and "Next time" (got "' + out.end + '")');
        if (golds() !== 1) bad('the end card has exactly one gold button');
        tap('[data-tlg="close"]'); await sleep(100); if (Q('#tlg')) bad('Close must close the game');
        /* 5. every kind of lock draws, with its tag, and its How to do it and why work (one lock of every door) */
        if (innerWidth > 1000) {
          const P = JSON.parse(JSON.stringify(V0)); P.levels.forEach(l => { l.state = 'open'; }); P.placed = true; P.preview = true; P.cur = 'T1';
          window.google.script.run = new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => ({ withFailureHandler: () => ({ gcPreview: () => setTimeout(() => f(JSON.parse(JSON.stringify(P))), 20) }) }); return () => window.google.script.run; } });
          TLGAME.open('tower', { from: 'test', preview: 'staff' }); await waitFor(() => Q('#tlg [data-tlg="old"]'));
          for (const id of ['L1', 'W2', 'L2', 'P1', 'N1', 'N2', 'S3', 'F1', 'F2']) {
            tap('[data-tlg="old"][data-lv="' + id + '"]'); if (!(await waitFor(() => TLGAME.state() && TLGAME.state().screen === 'play'))) { bad('preview: door ' + id + ' did not play'); continue; }
            R = TLGAME.state().round; const tag = (Q('#tlg .tlg-tag') || {}).textContent || '';
            if (!tag || !Q('#tlg #tlg-in')) bad('door ' + id + ': the lock needs its tag and its gap');
            tap('[data-tlg="how"]'); await waitFor(() => Q('#tlg .tlg-steps')); if (!Q('#tlg .tlg-ex') || /undefined|NaN/.test(Q('#tlg .tlg-panel').innerText)) bad('door ' + id + ': How to do it is broken'); tap('[data-tlg="unhow"]'); await waitFor(() => Q('#tlg .tlg-keys'));
            pickKey(wrongOf(R)); await waitFor(() => Q('#tlg .tlg-why div'), 1500);
            if (!Q('#tlg .tlg-why div') || /undefined|NaN/.test(Q('#tlg .tlg-why').innerText)) bad('door ' + id + ': the picture of why is broken');
            await sleep(2300); TLGAME.close(); await sleep(150); TLGAME.open('tower', { from: 'test', preview: 'staff' }); await waitFor(() => Q('#tlg [data-tlg="old"]'));
          }
          TLGAME.close(); await sleep(100); window.google.script.run = chain(null, null);
          /* 6. the flat door (reduce motion) draws and plays */
          document.body.classList.add('tl-reduce');
          TLGAME.open('tower', { from: 'test' }); await waitFor(() => Q('#tlg [data-tlg="play"]'));
          tap('[data-tlg="play"]'); await waitFor(() => TLGAME.state().screen === 'play');
          R = TLGAME.state().round; pickKey(R.item.a); await sleep(400);
          if (!Q('#tlg canvas') || !TLGAME.state() || TLGAME.state().round.answers.length !== 1) bad('the flat door must draw and take a key');
          TLGAME.close(); await sleep(150); document.body.classList.remove('tl-reduce');
        }
      } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 300)); }
      finally {
        try { TLGAME.close(); if (!(await waitFor(() => !TLGAME.state(), 10000))) bad('the tower did not close after the page check'); } catch (e) { bad('could not close the tower: ' + String(e)); }
        A.st = KEEP.st; A.view = KEEP.view; SRV.token = KEEP.tok; window.google.script.run = KEEP.run;
      }
      return out;
    }, view);
    r.bad.forEach(m => fails.push(at + m));
    const g = r.gaps.slice().sort((a, b) => a - b), med = g.length ? g[Math.floor(g.length / 2)] : 0;
    if (g.length && med > 1000) fails.push(at + 'the game takes ' + Math.round(med) + ' ms between locks; with 4 seconds of reading that is under 12 answers a minute');
    if (!r.bad.length) oks.push(at + 'story, placement, the Tower map with Reb Shimon, a round of key tiles (miss and why, How to do it, the lock comes back), 20 locks open the door, Next time; every kind of lock; the flat door; ' + Math.round(med) + ' ms between locks');
  }
  return { fails, oks };
}

module.exports = { server, page };
