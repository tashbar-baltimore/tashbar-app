/* TODAY'S LIST (Core Growth job D, src/DailyPlan.js + the daily bonus in src/Money.js) on the real server code, MADE-UP boys only.
   Proves, for a TEST- boy: his list comes from his own map, core first (Reading, Writing, Math, Kodesh, Science or
   Social Studies); a subject he has nothing in gives its lines to Reading; a line is covered only by a lesson the SERVER paid as
   mastered today; 3 lessons no longer pay the daily bonus, the WHOLE list does, once, with the same amount and a clear reason; extra
   lessons in one subject never fill another; a a Math line whose step a game teaches IS the game (one full round covers it); a BOTH
   game (practices, never masters) is the Science line once after he passed the lesson, never before, and never marks mastery; staff amount for the boy is used. A real (non-TEST) boy gets his list too (TDL_LIVE
   'on', HoS 2026-11-24); the switch on 'test' puts him back on "3 lessons". A K-1 boy keeps his games-only day (no list yet).
   Also server(): the page part, page(pg, map): "My work" shows one row per thing on the list, "0 of 6 done", the Arcade locked; all
   done opens it; a boy with no list keeps the 3 rounds. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');
function server() {
  const fails = [], oks = [], BOOK = 'SELFTEST_DP1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store }); const call = (fn, ...a) => rt.call(fn, a);
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks };
  const TABLES = JSON.parse(vm.runInContext('JSON.stringify(TABLES)', rt.ctx)), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  call('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TEST-DP01', 'Made-up Boy A', '7411', 'grade 4'], ['TEST-DP02', 'Made-up Boy B', '7412', 'grade 4'], ['DPREAL01', 'Made-up Boy C', '7413', 'grade 4'],
    ['TEST-DP03', 'Made-up Boy D', '7414', 'grade 1'], ['TEST-DP04', 'Made-up Boy E', '7415', 'grade 4'], ['TEST-DP05', 'Made-up Boy F', '7416', 'grade 4'],
    ['TEST-DP06', 'Made-up Boy G', '7417', 'grade 4'], ['TEST-DP07', 'Made-up Boy H', '7418', 'grade 4']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'dpsalt' + i; row[6] = H('dpsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_dp-staff', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'DPT',name:'Made-up Rebbe',role:'head'}}), 600)", rt.ctx);
  const place = (sid, key, level) => { try { call('libApply', 'dp-staff', { action: 'place', boys: [sid], key, level }); } catch (e) { fails.push('daily plan: placing ' + key + ' ' + level + ' failed: ' + e.message); } };
  boys.forEach(b => bk.tabs.MS_State.rows.push([b[0], JSON.stringify({ id: b[0], skills: {} }), new Date(), 1]));
  ['TEST-DP01', 'TEST-DP04'].forEach(s => { place(s, 'K:CHU', 3); place(s, 'SCI', 5); place(s, 'SOC', 5); });
  const chk = (c, msg) => { if (!c) fails.push('daily plan: ' + msg); return c; };
  const sign = code => { const si = call('msSignInFast', code); return si && si.ok ? si : null; };
  /* master one lesson through the real msSave: 3 right checks + the "Mastered" pay row the lesson page sends */
  let q = 0; const master = (tok, sid, id) => { const evr = [0, 1, 2].map(() => ({ skill: id, phase: 'check', item: 'c' + (++q), ok: true, first: true, at: Date.now() }));
    return call('msSave', tok, sid, { id: sid, skills: {} }, evr, [{ why: 'Mastered ' + id, amt: 10 }]); };
  const bonus = sid => ev("moneyRowsFor_('" + sid + "')").filter(r => String(r.key).indexOf('daily3:' + sid + ':') === 0);
  const built = (M, k, n) => { const c = (M.subjects || {})[k] || (M.kodesh || {})[k]; return c ? (c.skills || []).filter(y => y[1] && !y[2]).map(y => y[0]).slice(0, n) : []; };
  /* 1. a TEST- boy with Reading, Writing, Math, Chumash, Science and Social Studies at his level */
  const a = sign('7411'); if (!chk(a, 'made-up boy A could not sign in')) return { fails, oks };
  const L = call('tdlToday', a.token);
  if (!chk(L && L.on && Array.isArray(L.items), 'a TEST- boy must get his list (got ' + JSON.stringify(L).slice(0, 160) + ')')) return { fails, oks };
  const shape = L.items.map(x => x.k + x.n).join(',');
  chk(shape === 'READ2,LANG1,MATH1,KODESH1,KNOW1' && L.total === 6 && L.done === 0 && !L.complete, 'his list must be 2 Reading, 1 Writing, 1 Math, 1 Kodesh, 1 Science or Social Studies, 0 of 6 done (got ' + shape + ', ' + L.done + ' of ' + L.total + ')');
  chk(L.items.find(x => x.k === 'KODESH').w === 'K:CHU' && /^(SCI|SOC)$/.test(L.items.find(x => x.k === 'KNOW').w), 'Kodesh plays his Chumash world, and the knowledge line Science or Social Studies');
  chk(!/minute|timer/i.test(JSON.stringify(L)), 'no minutes and no timers in his list');
  chk(L.bonusCents === ev("MONEY.RULES.dailyGoal.cents"), 'the bonus amount comes from the rules table');
  const M = a.map || call('kmMyMap', a.token);
  const rd = built(M, 'READ', 4), lg = built(M, 'LANG', 1), mt = built(M, 'MATH', 1), ch = built(M, 'K:CHU', 1), kn = built(M, L.items.find(x => x.k === 'KNOW').w, 1);
  if (!chk(rd.length >= 3 && lg.length && mt.length && ch.length && kn.length, 'the made-up boy needs lessons in every subject (got ' + [rd.length, lg.length, mt.length, ch.length, kn.length] + ')')) return { fails, oks };
  /* 2. 3 lessons (the old daily goal) do NOT pay the bonus any more: the list is not done */
  master(a.token, 'TEST-DP01', rd[0]); master(a.token, 'TEST-DP01', rd[1]); master(a.token, 'TEST-DP01', rd[2]);
  const L2 = call('tdlToday', a.token);
  chk(L2.items[0].c === 2 && L2.done === 2, 'a third Reading lesson must not fill another line (got ' + L2.done + ' of ' + L2.total + ')');
  chk(!bonus('TEST-DP01').length, '3 lessons must no longer pay the daily bonus for a boy with a list');
  /* 3. covered only by what the server paid: a "Mastered" claim with no right checks covers nothing */
  call('msSave', a.token, 'TEST-DP01', { id: 'TEST-DP01', skills: {} }, [], [{ why: 'Mastered ' + lg[0], amt: 10 }]);
  chk(call('tdlToday', a.token).done === 2, 'a mastery the server did not pay must not cover a line');
  /* 4. the whole list pays the SAME bonus once, with a clear reason */
  master(a.token, 'TEST-DP01', lg[0]); master(a.token, 'TEST-DP01', mt[0]); master(a.token, 'TEST-DP01', ch[0]);
  chk(!bonus('TEST-DP01').length, 'the bonus waits until the last line (5 of 6 done)');
  const last = master(a.token, 'TEST-DP01', kn[0]);
  const B = bonus('TEST-DP01'), L3 = call('tdlToday', a.token);
  chk(L3.complete && L3.done === 6 && L3.paid, 'the list is done after all 6 (got ' + L3.done + ' of ' + L3.total + ')');
  chk(B.length === 1 && B[0].cents === ev("MONEY.RULES.dailyGoal.cents") && B[0].reason === "Daily bonus · You finished today's list", 'the whole list pays the daily bonus once, same amount, reason "Daily bonus · You finished today\'s list" (got ' + JSON.stringify(B) + ')');
  chk(last && last.daily === 10, 'the save that finishes the list tells the page the bonus was paid');
  master(a.token, 'TEST-DP01', rd[3] || rd[2]); chk(bonus('TEST-DP01').length === 1, 'the bonus is paid once a day');
  chk(ev("moneyChestStatus_('TEST-DP01')").days === 1, 'the treasure chest counts the list day as a bonus day');
  /* 5. a boy with nothing in Kodesh, Science or Social Studies: those lines go to Reading (core first) */
  const b = sign('7412'); const Lb = b && call('tdlToday', b.token);
  chk(Lb && Lb.items.map(x => x.k + x.n).join(',') === 'READ4,LANG1,MATH1' && Lb.total === 6, 'subjects he has nothing in give their lines to Reading (got ' + (Lb && Lb.items.map(x => x.k + x.n).join(',')) + ')');
  /* 5b. a level check covers a line only when he really knew it (80%+), at his own level, once a subject a day */
  /* the level check is OFF for boys (HoS 2026-12-01); switched on only here, to keep proving the machinery should it come back */
  ev('(PF_LC.ON = true)');
  { const lcRun = (tok, subj, lvl, right) => { const st = call('pfLevelCheckStart', tok, subj, lvl); if (!st || !st.items || !st.items.length) return null;
      const ans = st.items.map(it => ev('(function(){ var it=pfIx_().byId[' + JSON.stringify(it.id) + ']; return it.ans; })()'));
      return call('pfLevelCheckSave', tok, subj, lvl, st.items.map((it, j) => ({ item: it.id, value: right ? ans[j] : 'zz-not-it' }))); };
    if (b) { const sv = lcRun(b.token, 'MATH', 5, false); if (sv) chk(call('tdlToday', b.token).items.find(x => x.k === 'MATH').c === 0, 'an empty level check (0 right) must not cover a line'); }
    const f = sign('7416'); if (f) { const sv = lcRun(f.token, 'MATH', 5, true); if (sv) { const Lf = call('tdlToday', f.token); chk(Lf.items.find(x => x.k === 'MATH').c === 1, 'a level check he got right at his own level covers his Math line (he showed he knows it)'); }
      const s3 = lcRun(f.token, 'MATH', 3, true); if (s3) chk(call('tdlToday', f.token).items.find(x => x.k === 'MATH').c === 1, 'a level check below his level must not cover another line'); } }
  ev('(PF_LC.ON = false)');
  /* 6. a staff amount for one boy is used */
  vm.runInContext("put_('Settings', { id: 'tdl:boy:TEST-DP04', value: { READ: 1, LANG: 0, MATH: 0, KODESH: 0, KNOW: 0 } }, 'test')", rt.ctx);
  const e = sign('7415'); const Le = e && call('tdlToday', e.token);
  chk(Le && Le.total === 1 && Le.items.length === 1 && Le.items[0].k === 'READ', 'a staff amount for the boy sets his list (got ' + JSON.stringify(Le && Le.items) + ')');
  if (Le) { const Me = e.map || call('kmMyMap', e.token); master(e.token, 'TEST-DP04', built(Me, 'READ', 1)[0]); chk(bonus('TEST-DP04').length === 1, 'his one-line list pays the bonus when done'); }
  /* 7. a real (non-TEST) boy: the list is on for every boy (HoS 2026-11-24, TDL_LIVE 'on'); 3 lessons no longer pay him either.
     The switch still works: 'test' puts him back on "3 lessons", with no list. */
  const c = sign('7413'); if (chk(c, 'made-up boy C could not sign in')) {
    chk(ev('TDL_LIVE') === 'on', "today's list must be on for every boy (TDL_LIVE 'on', HoS 2026-11-24)");
    const Lc = call('tdlToday', c.token);
    chk(Lc && Lc.on && Lc.total >= 1 && !Lc.complete, 'a real boy gets his list too (got ' + JSON.stringify(Lc).slice(0, 160) + ')');
    const Mc = c.map || call('kmMyMap', c.token), r = built(Mc, 'READ', 4);
    master(c.token, 'DPREAL01', r[0]); master(c.token, 'DPREAL01', r[1]); master(c.token, 'DPREAL01', r[2]);
    chk(!bonus('DPREAL01').length, 'a real boy on the list: 3 lessons no longer pay the daily bonus');
    vm.runInContext("TDL_LIVE = 'test'", rt.ctx);
    chk(call('tdlToday', c.token) === null, "with the switch on 'test', a real boy gets no list");
    master(c.token, 'DPREAL01', r[3] || r[2]); const Bc = bonus('DPREAL01');
    chk(Bc.length === 1 && Bc[0].reason === 'Daily goal: 3 lessons today', "with the switch on 'test', a real boy is back on the bonus after 3 lessons (got " + JSON.stringify(Bc) + ')');
    vm.runInContext("TDL_LIVE = 'on'", rt.ctx); }
  /* 7b. GAMES ARE CURRICULUM (school 2026-12-02, "Game is his Math"): a boy whose next Math step is a skill The Sky Bridges teaches has a
     Math line that IS the game; a short try does not cover it, one FULL round (12+ answers) does; a boy whose Math step no game teaches
     keeps his lesson line; still the same number of things a day */
  chk(!L.items.find(x => x.k === 'MATH').game, 'a boy whose next Math step no game teaches keeps his Math lesson line (no game on it)');
  place('TEST-DP06', 'MATH', 3);
  const g6 = sign('7417'); if (chk(g6, 'made-up boy G could not sign in')) {
    const M6 = g6.map || call('kmMyMap', g6.token), now6 = M6.subjects && M6.subjects.MATH && M6.subjects.MATH.now;
    const keys = ev('Object.keys(GC_GAMES.sky.masters)');
    if (chk(keys.indexOf(now6) >= 0, 'test set-up: a Level 3 Math boy\'s next step should be a math-facts skill (got ' + now6 + ')')) {
      const G1 = call('tdlToday', g6.token), mL = G1.items.find(x => x.k === 'MATH');
      chk(mL && mL.game && mL.game.id === 'sky' && mL.game.skill === 'GAME.sky' && mL.game.name === 'The Sky Bridges' && mL.n === 1 && mL.c === 0, 'his Math line is The Sky Bridges, not yet done (got ' + JSON.stringify(mL) + ')');
      chk(!G1.items.some(x => x.k === 'GAME'), 'the game is his Math, not an extra line (same things a day)');
      let NOW = Date.now(); vm.runInContext('gcNow_ = function () { return globalThis.__dpNow; };', rt.ctx);
      const tick = ms => { NOW += ms; vm.runInContext('globalThis.__dpNow = ' + NOW, rt.ctx); }; tick(0);
      const A1 = ev('GC_GAMES.sky.levels.filter(function (l) { return l.id === "A1"; })[0].items()'), right = d => ev('gcRight_(GC_GAMES.sky,"A1",' + JSON.stringify(d) + ')');
      const play = n => { const st = call('gcStart', g6.token, 'TEST-DP06', 'sky'); tick(600000); const a = []; for (let i = 0; i < n; i++) a.push({ lv: 'A1', d: A1[i % A1.length], g: right(A1[i % A1.length]), ms: 1500 });
        return call('gcSave', g6.token, 'TEST-DP06', 'sky', { id: st && st.id, mode: 'play', lv: 'A1', answers: a }); };
      const s1 = play(5); chk(s1 && s1.ok, 'a short game try saves (got ' + JSON.stringify(s1).slice(0, 120) + ')');
      chk(call('tdlToday', g6.token).items.find(x => x.k === 'MATH').c === 0, 'a short try (5 answers) does not cover his Math line');
      const wrong = (() => { const st = call('gcStart', g6.token, 'TEST-DP06', 'sky'); tick(600000); const a = []; for (let i = 0; i < 14; i++) a.push({ lv: 'A1', d: A1[i % A1.length], g: '999', ms: 1500 });
        return call('gcSave', g6.token, 'TEST-DP06', 'sky', { id: st && st.id, mode: 'play', lv: 'A1', answers: a }); })();
      chk(wrong && wrong.ok && call('tdlToday', g6.token).items.find(x => x.k === 'MATH').c === 0, 'tapping 14 wrong answers does not cover his Math line (a full round needs 80%+ right)');
      const s2 = play(20); chk(s2 && s2.ok, 'a full game round saves (got ' + JSON.stringify(s2).slice(0, 120) + ')');
      const G2 = call('tdlToday', g6.token), m2 = G2.items.find(x => x.k === 'MATH');
      chk(m2.c === 1 && m2.ids[0] === 'GAME.sky' && G2.done === 1, 'one full round of The Sky Bridges covers his Math line (got ' + JSON.stringify(m2) + ')');
      vm.runInContext("put_('Settings', { id: 'tdl:boy:TEST-DP06', value: { MATH: 2 } }, 'test')", rt.ctx);
      chk(call('tdlToday', g6.token).items.find(x => x.k === 'MATH').c === 1, 'with 2 Math things, one round covers one');
      play(20); const m3 = call('tdlToday', g6.token).items.find(x => x.k === 'MATH');
      chk(m3.n === 2 && m3.c === 2, 'with 2 Math things, two full rounds cover both (got ' + JSON.stringify(m3) + ')');
    } }
  /* 7c. BOTH GAMES: THE PRACTICE PART (docs/games/CORE-API.md "practices"; GAME-PLAN.md section 8 item 2: "For BOTH and LESSON skills, the
     lesson check decides"). A made-up science game with masters {} and practices ['SCI.SKY.L03.02']: a boy on that skill keeps his lesson
     line (he learns it first); once the server paid "Mastered SCI.SKY.L03.02", his next Science line IS the game and one full round covers
     it; the day after that round the line is his next lesson again; strong rounds on two days master the level but NEVER the skill. */
  {
    const D0 = ev('moneyDay_()'), shift = n => ev('moneyShift_(' + JSON.stringify(D0) + ',' + n + ')'), D1 = shift(1), D2 = shift(2);
    const setDay = d => vm.runInContext('(function(){ if (!globalThis.__dpDay0) globalThis.__dpDay0 = moneyDay_; var o = globalThis.__dpDay0; moneyDay_ = ' +
      (d ? 'function (iso) { return iso ? o(iso) : ' + JSON.stringify(d) + '; }' : 'o') + '; })()', rt.ctx);
    vm.runInContext('GC_GAMES.dpgarden = { name: "Made-up Garden", subj: "Science", levels: [{ id: "P1", ch: "c1", name: "Shadow clocks", skill: "SCI.SKY.L03.02", items: function () { var o = []; for (var i = 1; i <= 20; i++) o.push([i, i % 3]); return o; } }], chapters: [{ id: "c1", name: "Morning" }], answer: function (lv, d) { return lv === "P1" && Array.isArray(d) ? String(d[1]) : null; }, target: function () { return 4000; }, masters: {}, practices: ["SCI.SKY.L03.02"] };', rt.ctx);
    place('TEST-DP07', 'SCI', 3); try { call('libApply', 'dp-staff', { action: 'place', boys: ['TEST-DP07'], key: 'SCI', level: 3, start: 'SCI.SKY.L03.02' }); } catch (e) { fails.push('daily plan: placing SCI.SKY.L03.02 failed: ' + e.message); }
    const h = sign('7418');
    if (chk(h, 'made-up boy H could not sign in')) {
      const Mh = h.map || call('kmMyMap', h.token), nowH = Mh.subjects && Mh.subjects.SCI && Mh.subjects.SCI.now;
      if (chk(nowH === 'SCI.SKY.L03.02', 'test set-up: made-up boy H should be on SCI.SKY.L03.02 (got ' + nowH + ')')) {
        let NOW = Date.now(); vm.runInContext('gcNow_ = function () { return globalThis.__dpNow; };', rt.ctx);
        const tick = ms => { NOW += ms; vm.runInContext('globalThis.__dpNow = ' + NOW, rt.ctx); }; tick(0);
        const P1 = ev('GC_GAMES.dpgarden.levels[0].items()');
        const play = n => { const st = call('gcStart', h.token, 'TEST-DP07', 'dpgarden'); tick(600000); const a = []; for (let i = 0; i < n; i++) a.push({ lv: 'P1', d: P1[i % P1.length], g: String(P1[i % P1.length][1]), ms: 1500 });
          return call('gcSave', h.token, 'TEST-DP07', 'dpgarden', { id: st && st.id, mode: 'play', lv: 'P1', answers: a }); };
        const sci = () => call('tdlToday', h.token).items.find(x => x.k === 'KNOW');
        /* day 0: he is on the skill and has not passed its lesson: the lesson comes first, no game on his line */
        setDay(D0); const k0 = sci();
        chk(k0 && k0.w === 'SCI' && !k0.game && k0.c === 0, 'a boy on a skill a BOTH game practises keeps his Science lesson line until he passes the lesson (got ' + JSON.stringify(k0) + ')');
        master(h.token, 'TEST-DP07', 'SCI.SKY.L03.02');
        chk(sci().c === 1, 'passing the lesson covers his Science line, as before');
        /* day 1: he passed it, so his Science line IS the game (the practice part); one full round covers it */
        setDay(D1); const k1 = sci();
        chk(k1 && k1.game && k1.game.id === 'dpgarden' && k1.game.skill === 'GAME.dpgarden' && k1.game.name === 'Made-up Garden' && k1.n === 1 && k1.c === 0,
          'the day after he passed SCI.SKY.L03.02, his Science line is the BOTH game, not yet done (got ' + JSON.stringify(k1) + ')');
        const L1 = call('tdlToday', h.token); chk(!L1.items.some(x => x.k === 'GAME') && L1.items.filter(x => x.game).length === 1, 'the game is his Science, not an extra line (same things a day)');
        chk(play(5) && sci().c === 0, 'a short try (5 answers) does not cover his Science line');
        const r1 = play(20); chk(r1 && r1.ok, 'a full round of the BOTH game saves (got ' + JSON.stringify(r1).slice(0, 160) + ')');
        const k1b = sci(); chk(k1b.c === 1 && k1b.ids[0] === 'GAME.dpgarden' && k1b.game && k1b.game.id === 'dpgarden', 'one full round of the BOTH game covers his Science line (got ' + JSON.stringify(k1b) + ')');
        chk(!(r1.masteredSkills || []).length, 'a BOTH game never masters a skill (got ' + JSON.stringify(r1.masteredSkills) + ')');
        /* day 2: the practice is done, so his Science line is his next lesson again; a second strong day masters the level, never the skill */
        setDay(D2); const k2 = sci();
        chk(k2 && !k2.game && k2.c === 0, 'after one full round of practice, his next Science line is his next lesson again (got ' + JSON.stringify(k2) + ')');
        const r2 = play(20), mine = call('gcMine', h.token, 'TEST-DP07', 'dpgarden'), lv = mine && (mine.levels || []).find(l => l.id === 'P1');
        chk(r2 && r2.ok && (r2.mastered || []).indexOf('P1') >= 0, 'test set-up: two strong days master the game level P1 (got ' + JSON.stringify(r2 && { m: r2.mastered, s: r2.masteredSkills }) + ')');
        chk(!(r2.masteredSkills || []).length && mine && !(mine.masteredSkills || []).length && lv && lv.state === 'mastered',
          'a BOTH game never marks its practices skill mastered, even with every level mastered: the lesson check decides (got ' + JSON.stringify(r2 && r2.masteredSkills) + ', ' + JSON.stringify(mine && mine.masteredSkills) + ')');
        chk(ev("moneyRowsFor_('TEST-DP07')").filter(r => String(r.key).indexOf('ms:TEST-DP07:Mastered ') === 0).length === 1, 'the game wrote no mastery row (only the lesson\'s own)');
        /* review: a skill a game practises is reviewed in the game, like one it masters (ycReviewDue_ counts only the other one) */
        const rv = ev('(function(){ var o = msStateRowOf_; msStateRowOf_ = function () { return [["TEST-DP07", JSON.stringify({ mr: { "SCI.SKY.L03.02": [1, 0, "r"], "SCI.SKY.L03.04": [1, 0, "r"] } })]]; }; try { return ycReviewDue_("TEST-DP07", "' + D0 + '"); } finally { msStateRowOf_ = o; } })()');
        chk(rv === 1, 'plain review leaves a practices skill to the game and keeps every other skill (got ' + rv + ' due, want 1)');
        /* nothing new for anyone else: boy A (no skill of the game) has no game on any line; the Math boy keeps The Sky Bridges line */
        const La = call('tdlToday', a.token); chk(La && !La.items.some(x => x.game), 'a boy with no skill a game masters or practises gets nothing new (got ' + JSON.stringify(La && La.items.filter(x => x.game)) + ')');
        if (g6) { const mG = call('tdlToday', g6.token).items.find(x => x.k === 'MATH'); chk(mG && mG.game && mG.game.id === 'sky', 'a READ/LANG/MATH masters game keeps its line exactly as before (got ' + JSON.stringify(mG) + ')'); }
        chk(ev("typeof tdlPracticeFor_ !== 'function' ? 'missing' : (function () { var G = GC_GAMES.sky, p = G.practices; delete G.practices; try { return tdlPracticeFor_('TEST-DP06', 'MATH', moneyDay_()); } finally { if (p) G.practices = p; } })()") === null, 'a masters game with no practices list adds no practice line');   /* The Sky Bridges now practises the L02 rungs, so the check takes its list away for this one call */
        setDay(null);
      }
    }
    vm.runInContext('delete GC_GAMES.dpgarden;', rt.ctx);
  }
  /* 8. a K-1 boy keeps his games-only day */
  const d = sign('7414'); chk(d && call('tdlToday', d.token) === null, 'a K-1 boy gets no list yet (his games-only home stays)');
  /* 9. only boys ask for a list */
  let refused = false; try { call('tdlToday', 'dp-staff'); } catch (x) { refused = true; } chk(refused, 'a staff token must be refused');
  const demo = { map: M, list: L };   /* for pictures (made-up boy A) */
  if (!fails.length) oks.push("today's list (server, TEST- boys): core first from his own map, empty subjects go to Reading, covered only by paid mastery, 3 lessons no longer pay, the whole list pays the same bonus once (chest counts it), staff amount per boy; on for real boys too (switch 'test' = old rule); K-1 unchanged");
  return { fails, oks, demo };
}
/* the page: the old map's My work page was deleted (2026-12-02, docs/ONE-DOOR.md); tests/lib/shell-work.js checks the same list on the new My work. */
module.exports = { server };
