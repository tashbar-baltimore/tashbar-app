/* Keser Girls 3.0 · the girls' records on the server (server/keser.js), tested with a stand-in Firestore and MADE-UP girls only.
   Every rule in the header of server/keser.js is checked here:
   - only the "keser" database is ever used; a missing database answers "not set up yet";
   - the first lead is made only with the admin key and only once; staff codes and girls' codes are separate;
   - a girl reads and writes only her own records (girl calls take no girl id); girl sessions are refused on staff calls and back;
   - a code is shown once; lists and cards never carry it; the database keeps only its scramble; a new code ends the old one;
   - wrong tries are limited per device address; sessions run out;
   - what she did comes back as finished / not done yet / found hard; the same step sent twice is kept once;
   - codes and tokens never reach a log; any other call name (a boys' call) is refused;
   - the boys' code never reaches the girls' database: only functions/index.js opens it, only for {keser: ...}, before any boys' code.
   Returns { fails: [...], oks: [...] }. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const { fake } = require(path.join(ROOT, 'server', 'fakefs.js'));
const K = require(path.join(ROOT, 'server', 'keser.js'));

module.exports = async function keserServer() {
  const fails = [], oks = [], t = (cond, m) => (cond ? oks : fails).push('keser records: ' + m);
  const logs = [], keep = { log: console.log, warn: console.warn, error: console.error };
  ['log', 'warn', 'error'].forEach(k => { console[k] = (...a) => logs.push(a.map(String).join(' ')); });
  const secrets = [];
  try {
    const db = fake(); db.databaseId = 'keser'; const KEY = 'made-up-admin-key-for-tests-0123456789';
    const call = (fn, args, ip, extra) => K.route(Object.assign({ api: 1, keser: fn, args: args || [] }, extra || {}), ip || '10.0.0.1', () => db, KEY);
    const err = r => (r && !r.ok ? r.error : '');

    /* the database */
    const boys = fake(); boys.databaseId = '(default)';
    t(/only use the "keser" database/.test(err(await K.route({ api: 1, keser: 'girls', args: [] }, 'x', () => boys, KEY))), 'the boys\' database (or any other) is refused');
    const gone = { databaseId: 'keser', collection: () => { const e = new Error('5 NOT_FOUND: The database keser does not exist'); e.code = 5; throw e; }, runTransaction: async () => { const e = new Error('5 NOT_FOUND'); e.code = 5; throw e; } };
    t(/not set up yet/.test(err(await K.route({ api: 1, keser: 'signIn', args: ['123456'] }, 'x', () => gone, KEY))), 'before the database is made, calls answer "not set up yet"');
    for (const fn of ['msLoad', 'msSignInCode', 'msSave', 'apiStaffPage', 'constructor', '__proto__', 'toString', 'firstLeadX']) t(err(await call(fn, [])) === 'Not allowed.', 'a call named ' + fn + ' is refused');

    /* the first lead and staff codes */
    t(err(await call('firstLead', ['Mrs. Made-up Lead'], null, { key: 'wrong' })) === 'Not allowed.', 'first lead: a wrong admin key is refused');
    t(err(await call('firstLead', ['Mrs. Made-up Lead'])) === 'Not allowed.', 'first lead: no admin key is refused');
    const lead = await call('firstLead', ['Mrs. Made-up Lead'], null, { key: KEY });
    t(lead.ok && /^[0-9]{8}$/.test(lead.result.code) && lead.result.staff.role === 'lead', 'first lead made with the admin key; staff codes have 8 digits');
    secrets.push(lead.result.code);
    t(/already exist/.test(err(await call('firstLead', ['Someone Else'], null, { key: KEY }))), 'first lead: only once (staff already exist)');
    const ss = await call('staffSignIn', [lead.result.code]); t(ss.ok && ss.result.token && ss.result.me.role === 'lead', 'the lead signs in with her staff code');
    const ST = ss.result.token; secrets.push(ST);
    t(/did not open/.test(err(await call('staffSignIn', ['00000000']))), 'a wrong staff code is refused');
    const st2 = await call('addStaff', [ST, 'Mrs. Made-up Teacher']); t(st2.ok && /^[0-9]{8}$/.test(st2.result.code), 'the lead adds a staff member (code shown once)');
    secrets.push(st2.result.code);
    const T2 = (await call('staffSignIn', [st2.result.code])).result.token; secrets.push(T2);
    t(/Only the lead/.test(err(await call('addStaff', [T2, 'Another'])) || ''), 'a staff member who is not the lead cannot add staff');

    /* girls */
    const a = await call('addGirl', [T2, { first: 'Tova', grade: '3', cls: 'Room 3A', crown: 'rose' }]);
    const b = await call('addGirl', [ST, { first: 'Esther Malka', grade: 'k', cls: 'K' }]);
    t(a.ok && b.ok && /^[0-9]{6}$/.test(a.result.code) && /^[0-9]{6}$/.test(b.result.code), 'staff add made-up girls; each gets a 6-digit code, shown once');
    secrets.push(a.result.code, b.result.code);
    t(b.ok && b.result.girl.grade === 'K' && b.result.girl.crown === 'gold' && a.result.girl.place === K.START && b.result.girl.place === K.START, 'every girl starts at the same place; crown colour defaults to gold');
    for (const bad of [{ first: '', grade: '3' }, { first: 'Tova', grade: '12' }, { first: 'Tova', grade: '3', crown: 'green-money' }, { first: '<script>', grade: '3' }]) t(!(await call('addGirl', [ST, bad])).ok, 'a bad profile is refused: ' + JSON.stringify(bad));
    const list = await call('girls', [T2]); const lj = JSON.stringify(list);
    t(list.ok && list.result.length === 2 && list.result.every(g => Object.keys(g).sort().join() === 'cls,crown,first,grade,house,id,isNew,last,place'), 'My girls: each girl has only id, first and last name, grade, class, crown, house, place, and whether she is new (never a code, never her gems)');
    t(lj.indexOf(a.result.code) < 0 && lj.indexOf(b.result.code) < 0 && !/codeKey/.test(lj), 'My girls never carries a code or its scramble');
    const all = JSON.stringify([...db.docs.values()]); t(secrets.every(s => all.indexOf(s) < 0), 'the database keeps no code and no token, only scrambles');

    /* a girl signs in */
    t(/did not open/.test(err(await call('signIn', [lead.result.code]))), 'a staff code does not open the girls\' sign-in');
    t(/did not open/.test(err(await call('staffSignIn', [a.result.code]))), 'a girl\'s code does not open the staff sign-in');
    const ga = await call('signIn', [a.result.code]), gb = await call('signIn', [b.result.code]);
    t(ga.ok && gb.ok && ga.result.me.first === 'Tova' && gb.result.me.first === 'Esther Malka', 'each girl signs in with her own code and sees her own name');
    const A = ga.result.token, Bt = gb.result.token; secrets.push(A, Bt);
    const me = await call('me', [A, b.result.girl.id]); t(me.ok && me.result.id === a.result.girl.id, 'me: a girl always gets herself, even if another girl\'s id is sent');
    for (const [fn, args] of [['girls', [A]], ['girlCard', [A, b.result.girl.id]], ['girlCard', [A, a.result.girl.id]], ['addGirl', [A, { first: 'X', grade: '1' }]], ['editGirl', [A, b.result.girl.id, { grade: '8' }]], ['newCode', [A, b.result.girl.id]], ['addStaff', [A, 'X']]])
      t(/staff only/.test(err(await call(fn, args))), 'a girl\'s session is refused on ' + fn);
    for (const [fn, args] of [['me', [ST]], ['saveSteps', [ST, [{ lesson: 'L1', sid: '1', right: true }]]]]) t(/girls only/.test(err(await call(fn, args))), 'a staff session is refused on the girls\' ' + fn);

    /* A TEST FOR ONE GIRL (M. Heinemann 2026-12-03: "put it onto a specific student's account, label it Chumash test") */
    { const TK = 'shelach-13-27-33', N = K.TESTS[TK].n, ans = r => Array.from({ length: N }, (_, i) => ({ part: 'Part 1', q: 'Q' + i, a: 'x', want: 'x', right: i < r }));
      t(JSON.stringify(await call('myTests', [A])) === JSON.stringify({ ok: true, result: [] }), 'tests: a girl has no test until a teacher gives her one');
      t(/not given you/.test(err(await call('saveTest', [A, TK, ans(5)]))), 'tests: she cannot hand in a test she was not given');
      t(/staff only/.test(err(await call('giveTest', [A, a.result.girl.id, TK]))) && /staff only/.test(err(await call('takeBackTest', [A, a.result.girl.id, TK]))), 'tests: a girl cannot give or take back a test');
      t(/girls only/.test(err(await call('myTests', [ST]))) && /girls only/.test(err(await call('saveTest', [ST, TK, ans(5)]))), 'tests: a staff session cannot take a test');
      t(/not in the app/.test(err(await call('giveTest', [T2, a.result.girl.id, 'no-such-test']))) && /Pick a girl/.test(err(await call('giveTest', [T2, 'gNOSUCHGIRL', TK]))), 'tests: a made-up test or girl is refused');
      const gv = await call('giveTest', [T2, a.result.girl.id, TK]);
      t(gv.ok && gv.result.length === 1 && gv.result[0].name === 'Chumash Test · Shelach 13:27–33' && !gv.result[0].done, 'tests: a teacher gives one girl the Chumash test');
      const mt = await call('myTests', [A]); t(mt.ok && mt.result.length === 1 && mt.result[0].id === TK, 'tests: she sees it');
      t(JSON.stringify((await call('myTests', [Bt])).result) === '[]', 'tests: the other girl does not get it');
      t(/every question/.test(err(await call('saveTest', [A, TK, ans(5).slice(1)]))), 'tests: she must answer every question');
      const sv = await call('saveTest', [A, TK, ans(30)]); t(sv.ok && sv.result.score === 30 && sv.result.of === N, 'tests: she hands it in and gets her score (' + JSON.stringify(sv.result) + ')');
      t(/already handed in/.test(err(await call('saveTest', [A, TK, ans(N)]))), 'tests: she hands it in once');
      const my2 = (await call('myTests', [A])).result[0]; t(my2.done && my2.score === 30 && !my2.answers, 'tests: she sees her score (her answers stay with her teacher)');
      const cd = (await call('girlCard', [ST, a.result.girl.id])).result; t(cd.tests[0].score === 30 && cd.tests[0].answers.length === N && cd.tests[0].answers[0].q === 'Q0' && cd.testList.some(x => x.id === TK), 'tests: her card shows her score and every answer, and the tests a teacher can give');
      t(!(await call('girlCard', [ST, b.result.girl.id])).result.tests.length, 'tests: the other girl\'s card has none');
      t((await call('girls', [ST])).result.every(g => Object.keys(g).sort().join() === 'cls,crown,first,grade,house,id,isNew,last,place'), 'tests: the list of girls is unchanged');
      const g2 = await call('giveTest', [ST, a.result.girl.id, TK]); t(g2.ok && !g2.result[0].done && g2.result[0].score === undefined, 'tests: giving it again starts it fresh');
      t((await call('saveTest', [A, TK, ans(N)])).result.score === N, 'tests: she can take it again once it is given again');
      const tb = await call('takeBackTest', [T2, a.result.girl.id, TK]); t(tb.ok && !tb.result.length && !(await call('myTests', [A])).result.length, 'tests: a teacher takes it back');
      const gm = (await call('myGems', [A])).result; t(gm && !gm.gems, 'tests: a test pays no gems'); }
    t(/sign in again/.test(err(await call('me', ['x'.repeat(43)]))), 'a made-up token is refused');

    /* what she did */
    const steps = [
      { sid: 's1', lesson: 'KDS.SHORESH.1', step: 'q1', q: 'Find the shoresh of הָלַךְ', right: false, ms: 9000, girl: b.result.girl.id },
      { sid: 's2', lesson: 'KDS.SHORESH.1', step: 'q1', q: 'Find the shoresh of הָלַךְ', right: false, ms: 7000 },
      { sid: 's3', lesson: 'KDS.SHORESH.1', step: 'q2', q: 'Find the shoresh of שָׁמַר', right: true, ms: 4000 },
      { sid: 's4', lesson: 'KDS.SHORESH.1', step: 'end', done: true },
      { sid: 's5', lesson: 'KDS.MILIM.1', step: 'q1', q: 'What does אֶרֶץ mean?', right: false, ms: 5000 }
    ];
    const sv = await call('saveSteps', [A, steps]); t(sv.ok && sv.result.saved === 5, 'a girl saves her lesson steps (right or wrong, time)');
    await call('saveSteps', [A, steps.slice(0, 2)]);
    const mine = [...db.docs.entries()].filter(([k]) => k.indexOf('steps/') === 0).map(([, v]) => v);
    t(mine.length === 5, 'the same step sent twice is kept once (' + mine.length + ' kept)');
    t(mine.every(s => s.girl === a.result.girl.id), 'steps are kept under HER id even when another girl\'s id is sent with them');
    t(!(await call('saveSteps', [A, [{ sid: 'x', lesson: 'L', step: 'q' }]])).ok, 'a step that does not say right or wrong is refused');
    t(!(await call('saveSteps', [A, new Array(61).fill({ sid: 'x', lesson: 'L', right: true })])).ok, 'too many steps at once are refused');
    const card = await call('girlCard', [T2, a.result.girl.id]); const c = card.result || {};
    t(card.ok && c.finished.length === 1 && c.finished[0].lesson === 'KDS.SHORESH.1', 'her card: finished lessons');
    t(card.ok && c.notDone.length === 1 && c.notDone[0].lesson === 'KDS.MILIM.1', 'her card: not done yet');
    t(card.ok && c.hard.length === 2 && c.hard[0].q === 'Find the shoresh of הָלַךְ' && c.hard[0].wrong === 2, 'her card: found hard (the questions she got wrong most, first)');
    t(card.ok && JSON.stringify(c).indexOf(a.result.code) < 0 && !/codeKey/.test(JSON.stringify(c)), 'her card never carries her code');
    const cb = await call('girlCard', [ST, b.result.girl.id]); t(cb.ok && !cb.result.finished.length && !cb.result.hard.length && !cb.result.last, 'the other girl\'s card shows none of the first girl\'s work');
    t(/Pick a girl/.test(err(await call('girlCard', [ST, 'gNOSUCHGIRL']))) && /Pick a girl/.test(err(await call('girlCard', [ST, '../staff/x']))), 'a made-up girl id is refused');

    /* her profile and a new code */
    const ed = await call('editGirl', [ST, a.result.girl.id, { grade: '4', cls: 'Room 4B' }]);
    t(ed.ok && ed.result.grade === '4' && ed.result.first === 'Tova' && ed.result.crown === 'rose' && ed.result.place === K.START, 'staff change her grade and class; the rest stays');
    t(!(await call('editGirl', [ST, a.result.girl.id, { grade: 'Z' }])).ok, 'a bad grade is refused');
    const nc = await call('newCode', [ST, a.result.girl.id]); secrets.push(nc.result && nc.result.code);
    t(nc.ok && /^[0-9]{6}$/.test(nc.result.code) && nc.result.code !== a.result.code, 'New code makes a different 6-digit code (shown once)');
    t(/did not open/.test(err(await call('signIn', [a.result.code], '10.9.9.9'))), 'the old code no longer opens');
    t(/sign in again/.test(err(await call('me', [A]))), 'a new code signs her out on every device');
    t((await call('me', [Bt])).ok, 'the other girl stays signed in');
    const ga2 = await call('signIn', [nc.result.code]); t(ga2.ok && ga2.result.me.id === a.result.girl.id, 'the new code opens her own records'); secrets.push(ga2.result && ga2.result.token);
    t(card.ok && (await call('girlCard', [ST, a.result.girl.id])).result.finished.length === 1, 'her work stays with her after a new code');

    /* her own sign-in (M. Heinemann 2026-11-30): she signs up with her name and a 4-number code she chooses, signs in with name + code; staff OK or remove new girls */
    { const su = await call('signUp', [{ first: 'Rivka', last: 'Made-up', grade: '4', code: '2468', house: 'malchus' }], '10.40.0.1'); secrets.push(su.result && su.result.token);
      t(su.ok && su.result.token && su.result.me.first === 'Rivka' && su.result.me.last === 'Made-up' && su.result.me.isNew === true && !JSON.stringify(su.result).includes('2468'), 'a girl signs up herself with her name and a code she chooses; she is in at once, marked new, and her code is not sent back');
      const si = await call('nameSignIn', ['rivka', '  MADE-UP ', '2468'], '10.40.0.2'); secrets.push(si.result && si.result.token);
      t(si.ok && si.result.me.id === su.result.me.id, 'she signs in with her name and code (case and spaces do not matter)');
      t(/did not open/.test(err(await call('nameSignIn', ['Rivka', 'Made-up', '1357'], '10.40.0.3'))) && /did not open/.test(err(await call('nameSignIn', ['Leah', 'Made-up', '2468'], '10.40.0.3'))), 'a wrong code, or her code with another name, does not open');
      t(/did not open/.test(err(await call('signIn', ['2468'], '10.40.0.3'))), 'her code alone opens nothing');
      t(/different code/.test(err(await call('signUp', [{ first: 'Rivka', last: 'Made-up', grade: '4', code: '2468', house: 'malchus' }], '10.40.0.4'))), 'the same name with the same code cannot sign up twice ("Choose a different code")');
      const su2 = await call('signUp', [{ first: 'Leah', last: 'Made-up', grade: '4', code: '2468', house: 'malchus' }], '10.40.0.4'); secrets.push(su2.result && su2.result.token);
      t(su2.ok && su2.result.me.id !== su.result.me.id, 'another girl may choose the same four numbers (her name makes it hers)');
      for (const bad of [{ first: 'Rivka', last: 'Made-up', grade: '4', code: '12' }, { first: 'Rivka', last: '', grade: '4', code: '1111' }, { first: '<script>', last: 'X', grade: '4', code: '1111' }, { first: 'Rivka', last: 'Made-up', grade: '12', code: '1111', house: 'torah' }, { first: 'Rivka', last: 'Made-up', grade: '4', code: '1111', house: 'not-a-house' }])
        t(!(await call('signUp', [bad], '10.40.0.5')).ok, 'a bad sign-up is refused: ' + JSON.stringify(bad));
      const all = JSON.stringify([...db.docs.values()]); t(!/"2468"|\|2468/.test(all), 'the database never keeps the code she chose, only its scramble');
      const list = (await call('girls', [ST])).result || []; const rv = list.find(g => g.id === su.result.me.id);
      t(rv && rv.isNew === true && rv.last === 'Made-up', 'staff see her under the new girls, with her last name');
      t(/staff only/.test(err(await call('okGirl', [su.result.token, su.result.me.id]))), 'a girl cannot OK herself');
      const ok = await call('okGirl', [ST, su.result.me.id]); t(ok.ok && ok.result.isNew === false, 'a teacher OKs her; she is no longer new');
      t((await call('nameSignIn', ['Rivka', 'Made-up', '2468'], '10.40.0.6')).ok, 'an OKed girl still signs in');
      const rm = await call('removeGirl', [ST, su2.result.me.id]); t(rm.ok, 'a teacher removes a new girl');
      t(/did not open/.test(err(await call('nameSignIn', ['Leah', 'Made-up', '2468'], '10.40.0.7'))) && /sign in again/.test(err(await call('me', [su2.result.token]))), 'a removed girl cannot sign in, and her open session ends');
      t(!((await call('girls', [ST])).result || []).some(g => g.id === su2.result.me.id), 'a removed girl is off the list');
      /* gems and house points (keser/GEMS.md, M. Heinemann 2026-11-30) */
      { const T = si.result.token; let r = await call('saveSteps', [T, [{ sid: 'g1', lesson: 'L.A', step: 'q', q: 'x', right: true }, { sid: 'g2', lesson: 'L.A', step: 'q', q: 'x', right: false }, { sid: 'g3', lesson: 'L.A', step: 'end', done: true }]]);
        t(r.ok && r.result.gems === 11 + 5 && r.result.badges.join() === 'First Step', 'a right answer pays 1 gem, a wrong one none, a finished lesson 10, and her first lesson earns the First Step badge (5) (got ' + (r.result && r.result.gems) + ')');
        r = await call('saveSteps', [T, [{ sid: 'g1', lesson: 'L.A', step: 'q', q: 'x', right: true }, { sid: 'g3', lesson: 'L.A', step: 'end', done: true }]]); t(r.ok && r.result.gems === 0, 'the same steps sent again pay nothing');
        r = await call('saveSteps', [T, [{ sid: 'g4', lesson: 'L.A', step: 'end', done: true }]]); t(r.ok && r.result.gems === 0, 'finishing the same lesson again pays nothing');
        r = await call('saveSteps', [T, [{ sid: 'g5', lesson: 'L.B', step: 'end', done: true }, { sid: 'g6', lesson: 'L.C', step: 'end', done: true }]]); t(r.ok && r.result.gems === 30 + 5 && r.result.badges.join() === 'Goal Getter', 'the third lesson in one day pays the daily goal (10 + 10 + 10 extra) and the Goal Getter badge (5)');
        const my = await call('myGems', [T]); t(my.ok && my.result.gems === 51 && my.result.house === 'malchus' && my.result.toNext === 949 && my.result.houses.malchus === 0, 'myGems: her gems, her house, how many to her next house point');
        t(/girls only/.test(err(await call('myGems', [ST]))), 'staff cannot call myGems');
        db.docs.get('girls/' + su.result.me.id).gems = 2950; const m2 = await call('myGems', [T]); t(m2.result.houses.malchus === 2 && m2.result.toNext === 50, 'every 1,000 of her gems is a point for her house');
        const ed = await call('editGirl', [ST, su.result.me.id, { house: 'kehuna' }]); t(ed.ok && ed.result.house === 'kehuna' && (await call('myGems', [T])).result.houses.kehuna === 2, 'a teacher can change her house, and her points move with her');
        t(/Pick a house/.test(err(await call('editGirl', [ST, su.result.me.id, { house: 'not-a-house' }]))), 'only the three Keser houses');
        { const hb = await call('houses', []); t(hb.ok && hb.result.houses.kehuna === 2 && hb.result.perPoint === 1000 && Object.keys(hb.result).sort().join() === 'houses,perPoint' && Object.keys(hb.result.houses).sort().join() === 'kehuna,malchus,torah', 'the classroom board call gives only the three houses\' points, with no sign-in and no names'); }
        /* the teachers' House Points app (M. Heinemann 2026-12-01): every teacher; +1, +5, +10; Undo; it adds onto the girls' boards */
        { const base = (await call('houses', [])).result.houses;
          let r = await call('addPoints', [T2, 'torah', 5]); t(r.ok && r.result.houses.torah === base.torah + 5 && r.result.list[0].n === 5 && r.result.list[0].name === 'Mrs. Made-up Teacher' && r.result.list[0].mine && r.result.list[0].canUndo, 'House Points app: a teacher adds +5 to a house; it shows in her list with her name');
          t((await call('houses', [])).result.houses.torah === base.torah + 5 && (await call('myGems', [T])).result.houses.torah === base.torah + 5, 'House Points app: the points go straight onto the classroom board and the girls\' House Points');
          await call('addPoints', [ST, 'kehuna', 10]); await call('addPoints', [T2, 'malchus', 1]);
          const tp = await call('teacherPoints', [T2]); t(tp.ok && tp.result.houses.kehuna === base.kehuna + 10 && tp.result.houses.malchus === base.malchus + 1 && tp.result.list.length === 3 && tp.result.list[0].house === 'malchus' && tp.result.steps.join() === '1,5,10', 'House Points app: every teacher sees the three totals and the latest addings, newest first');
          t(tp.result.today && tp.result.today.total === 6 && tp.result.today.torah === 5 && tp.result.today.malchus === 1 && tp.result.today.kehuna === 0, 'House Points app: a teacher sees what she gave today (her own only, not the lead\'s 10): ' + JSON.stringify(tp.result.today));
          const leads = tp.result.list.find(x => x.house === 'kehuna'); t(leads && !leads.mine && !leads.canUndo, 'House Points app: a teacher cannot undo another teacher\'s points');
          t(/Only the teacher who added it/.test(err(await call('undoPoints', [T2, leads.id]))), 'House Points app: the server refuses undoing someone else\'s points (not the lead)');
          for (const [h, n] of [['torah', 3], ['torah', -5], ['torah', 1000], ['torah', '5x'], ['gryffin', 5], ['', 1]]) t(!(await call('addPoints', [T2, h, n])).ok, 'House Points app: refused: ' + JSON.stringify([h, n]));
          const mine = tp.result.list.find(x => x.house === 'malchus'); r = await call('undoPoints', [T2, mine.id]);
          t(r.ok && r.result.houses.malchus === base.malchus && r.result.list.find(x => x.id === mine.id).undone, 'House Points app: Undo takes her points back off the house');
          t(r.result.today && r.result.today.total === 5 && r.result.today.malchus === 0, 'House Points app: undone points come off what she gave today');
          t(/already undone/.test(err(await call('undoPoints', [T2, mine.id]))), 'House Points app: the same points cannot be undone twice');
          const tid = tp.result.list.find(x => x.house === 'torah').id; t((await call('undoPoints', [ST, tid])).ok && (await call('houses', [])).result.houses.torah === base.torah, 'House Points app: the lead can undo any teacher\'s points');
          for (const [fn, args] of [['teacherPoints', [T]], ['addPoints', [T, 'torah', 10]], ['undoPoints', [T, leads.id]]]) t(/staff only/.test(err(await call(fn, args))), 'House Points app: a girl\'s session is refused on ' + fn);
          t(!(await call('addPoints', ['x'.repeat(43), 'torah', 10])).ok && !(await call('addPoints', [undefined, 'torah', 10])).ok, 'House Points app: no points without a staff sign-in');
          db.docs.set('pointcount/' + st2.result.staff.id + '_' + new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' }), { n: 300 });
          t(/a lot of points/.test(err(await call('addPoints', [T2, 'torah', 1]))), 'House Points app: 300 addings a day per teacher at most');
          t(!JSON.stringify(tp.result).match(/gems|code/i), 'House Points app: no girl\'s gems or any code on the teachers\' screen');
          await call('undoPoints', [ST, leads.id]); }
        /* streaks and the treasure chest, by the day (Shabbos does not break a streak) */
        const ALL = {}; K.BADGES.forEach(b => { ALL[b.id] = 1; });   /* every badge already earned, so these check only the streak and chest gems */
        const P = (g, f, d) => K.payFor(Object.assign({ badges: ALL }, g), f, d), st = (d, n, goal) => ({ [d]: { n: n || 1, goal: !!goal } });
        t(P({ days: Object.assign(st('2026-11-29'), st('2026-11-30')) }, [{ right: true }], '2026-12-01').gems === 1 + 10, 'a third school day in a row pays the 3-day streak');
        t(P({ days: Object.assign(st('2026-11-26'), st('2026-11-27'), st('2026-11-29'), st('2026-11-30')) }, [{ right: true }], '2026-12-01').gems === 1 + 25, 'a fifth school day in a row pays the 5-day streak (Shabbos skipped)');
        t(P({ days: Object.assign(st('2026-11-29'), st('2026-11-30')) }, [{ right: true }], '2026-12-02').gems === 1, 'a missed school day breaks the streak');
        t(P({ days: Object.assign(st('2026-11-29', 3, 1), st('2026-11-30', 3, 1), st('2026-12-01', 3, 1), st('2026-12-02', 2)) }, [{ done: true, lesson: 'Z' }], '2026-12-02').gems === 10 + 10 + 50, 'the daily goal on a fourth day of the week opens the treasure chest (50)');
        /* THE CROWN & TROPHY ROOM (M. Heinemann 2026-12-01): badges by the day, each once; levels and trophies by her gems */
        let q = K.payFor({ days: Object.assign(st('2026-11-29'), st('2026-11-30')), badges: { first: 1 }, rights: 99, fin: { a: 1 } }, [{ right: true }], '2026-12-01');
        t(q.gems === 1 + 10 + 5 + 5 && q.newBadges.join() === 'Sharp Eyes,On a Roll' && q.rights === 100 && q.best === 3, 'her 100th right answer and a 3-day streak earn Sharp Eyes and On a Roll (5 + 5) (got ' + q.gems + ' ' + q.newBadges + ')');
        q = K.payFor(Object.assign({ days: Object.assign(st('2026-11-29'), st('2026-11-30')) }, q), [{ right: true }], '2026-12-01');
        t(q.newBadges.length === 0, 'a badge is earned only once');
        db.docs.get('girls/' + su.result.me.id).gems = 51;   /* an earlier check set 2,950 */
        const R = await call('myRoom', [T]); const rm = R.result || {};
        t(R.ok && rm.gems === 51 && rm.level.name === 'Pearl' && rm.level.next.name === 'Amethyst' && rm.level.next.at === 100, 'myRoom: her gems and jewel level (Pearl, next Amethyst at 100) (got ' + JSON.stringify([R.error, rm.gems, rm.level]) + ')');
        t(rm.badges && rm.badges.length === 12 && rm.badges.filter(b => b.earned).map(b => b.id).join() === 'first,goal' && rm.badges.find(b => b.id === 'lessons10').have === 3, 'myRoom: twelve badges, the ones she earned, and how close she is (3 of 10 lessons)');
        t(rm.trophies && rm.trophies.length === 7 && !rm.trophies.some(x => x.earned) && rm.streak.now === 1 && rm.lessons === 3 && rm.rights === 1, 'myRoom: seven trophies (none yet), 1 day in a row, 3 lessons, 1 right answer (got ' + JSON.stringify([rm.streak, rm.lessons, rm.rights, (rm.trophies || []).length]) + ')');
        t(/girls only/.test(err(await call('myRoom', [ST]))), 'staff cannot call myRoom');
        const gid = su.result.me.id, gdoc = db.docs.get('girls/' + gid), keepG = gdoc.gems; gdoc.gems = 1600;
        const R2 = (await call('myRoom', [T])).result; t(R2.level.name === 'Ruby' && R2.trophies.filter(x => x.earned).map(x => x.name).join() === 'Amethyst Trophy,Sapphire Trophy,Emerald Trophy,Ruby Trophy', 'at 1,600 gems she is Ruby and has the Amethyst, Sapphire, Emerald and Ruby trophies');
        gdoc.gems = 95; r = await call('saveSteps', [T, Array.from({ length: 5 }, (_, i) => ({ sid: 'lv' + i, lesson: 'L.A', step: 'q', q: 'x', right: true }))]);
        t(r.ok && r.result.level === 'Amethyst', 'crossing 100 gems tells her she reached the Amethyst level');
        gdoc.gems = keepG;
        const rl = ['Rashi-Lookalikes', 'Rashi-Final-letters', 'Rashi-Letter-match', 'Rashi-Memory', 'Rashi-Word-match', 'Rashi-Odd-one-out', 'Rashi-Name-tags'];
        await call('saveSteps', [T, rl.map((l, i) => ({ sid: 'rl' + i, lesson: l, step: 'end', done: true }))]);
        t((await call('myRoom', [T])).result.trophies.find(x => x.id === 'lab-rashi').earned, 'finishing every Rashi Lab game earns the Rashi Reader trophy');
        /* a girl from before the room: her right answers are counted once from her saved steps */
        const old = db.docs.get('girls/' + gid); delete old.rights; const R3 = (await call('myRoom', [T])).result; t(R3.rights === 6, 'a girl from before the room gets her right answers counted from her saved steps (got ' + R3.rights + ')');
        /* HER GEM SHOP (M. Heinemann 2026-12-02): she spends gems on her room; house points and her level still count every gem she earned */
        const sg = db.docs.get('girls/' + gid), keep2 = sg.gems; sg.gems = 1100; delete sg.spent; delete sg.owned; delete sg.placed;
        const hp0 = (await call('houses', [])).result.houses[sg.house];
        let rr = (await call('myRoom', [T])).result.room; t(rr && rr.spend === 1100 && rr.placed.bed === 'bed-simple' && rr.owned.indexOf('bed-canopy') < 0 && rr.shop.every(x => typeof x.price === 'number'), 'shop: she starts with her room\'s free things and 1,100 gems to spend');
        let b1 = await call('buyItem', [T, 'bed-canopy']); t(b1.ok && b1.result.spend === 500 && b1.result.placed.bed === 'bed-canopy' && b1.result.owned.indexOf('bed-canopy') >= 0, 'shop: buying the canopy bed (600) leaves 500 to spend and puts it in her room (got ' + JSON.stringify([b1.error, b1.result && b1.result.spend]) + ')');
        t(/already have/.test(err(await call('buyItem', [T, 'bed-canopy']))), 'shop: she cannot buy the same thing twice');
        t((await call('buyItem', [T, 'wall-gold'])).ok && (await call('myRoom', [T])).result.room.spend === 50, 'shop: royal gold (450) leaves 50');
        t(/need 100 more gems/.test(err(await call('buyItem', [T, 'extra-fish']))), 'shop: not enough gems is refused and tells her how many more');
        t((await call('myGems', [T])).result.gems === 1100 && (await call('myGems', [T])).result.spend === 50 && (await call('myRoom', [T])).result.level.name === 'Emerald', 'shop: spending never lowers her gems earned or her level');
        t((await call('houses', [])).result.houses[sg.house] === hp0, 'shop: spending never takes points off her house');
        t((await call('placeItem', [T, 'bed-simple'])).result.placed.bed === 'bed-simple' && (await call('placeItem', [T, 'bed-canopy'])).result.placed.bed === 'bed-canopy', 'shop: she can switch back and forth among what she owns, free');
        t(/Buy it/.test(err(await call('placeItem', [T, 'lamp-chandelier']))) && /not in the shop/.test(err(await call('buyItem', [T, 'gold-car']))) && /not in the shop/.test(err(await call('buyItem', [T, { id: 'x' }]))), 'shop: she cannot put up what she has not bought, or buy what is not in the shop');
        t(/girls only/.test(err(await call('buyItem', [ST, 'rug-round']))), 'shop: staff cannot buy');
        const fr = (await call('placeItem', [T, 'chair-wood'])).result; t(fr && fr.placed.chair === 'chair-wood' && fr.owned.indexOf('frame-rainbow') >= 0 && fr.spend === 50 && (await call('myRoom', [T])).result.room.placed.rug === 'rug-none', 'shop: the free wooden chair goes up for nothing; the free rainbow picture is hers; her room still starts with a bare floor');
        t(/already have/.test(err(await call('buyItem', [T, 'plant-small']))), 'shop: a free thing is never bought');
        sg.gems = keep2;
      }
      for (let i = 0; i < 10; i++) await call('signUp', [{ first: 'Made', last: 'Up' + 'abcdefghij'[i], grade: '2', code: '10' + (10 + i), house: 'kehuna' }], '10.41.0.1');
      t(/Too many tries/.test(err(await call('signUp', [{ first: 'Made', last: 'Upk', grade: '2', code: '1099', house: 'malchus' }], '10.41.0.1'))), 'one device can make only 10 sign-ups in ten minutes');
    }

    /* wrong tries and sessions that run out */
    for (let i = 0; i < 60; i++) await call('signIn', ['99999' + (i % 10)], '10.7.7.7');
    t(/Too many tries/.test(err(await call('signIn', [nc.result.code], '10.7.7.7'))), 'after 60 wrong tries from one device address (a whole school shares one), even a right code waits ten minutes');
    t((await call('signIn', [nc.result.code], '10.8.8.8')).ok, 'other devices are not blocked');
    for (let i = 0; i < 15; i++) await call('staffSignIn', ['1234567' + (i % 10)], '10.6.6.6');
    t(/Too many tries/.test(err(await call('staffSignIn', [lead.result.code], '10.6.6.6'))), 'staff sign-in allows 15 wrong tries per ten minutes');
    const par = await Promise.all(Array.from({ length: 90 }, (_, i) => call('signIn', [String(100000 + i)], '10.5.5.5')));
    const judged = par.filter(r => /did not open/.test(err(r))).length, cnt = [...db.docs.entries()].filter(([k]) => k.indexOf('throttle/') === 0).map(([, v]) => v);
    t(judged <= 60 && cnt.some(v => v.n === judged), 'guesses sent all at once cannot slip past the count (' + judged + ' of 90 checked, every one counted; the rest refused unchecked)');
    for (let i = 0; i < 60; i++) await call('signIn', ['88888' + (i % 10)], '2001:db8:1:2:aaaa::' + i);
    t(/Too many tries/.test(err(await call('signIn', [nc.result.code], '2001:db8:1:2:ffff::9'))), 'an IPv6 home network counts as one address (its /64)');
    const before = new Set(db.docs.keys()); await call('signIn', ['777777'], '10.2.2.2'); const day = new Date().toISOString().slice(0, 10);
    const dk = [...db.docs.keys()].find(k => k.indexOf('throttle/') === 0 && !before.has(k));
    Object.assign(db.docs.get(dk), { dn: 300, day, n: 0 });
    t(/Too many tries/.test(err(await call('signIn', [nc.result.code], '10.2.2.2'))), 'after 300 wrong tries in one day, that address waits until tomorrow');
    const twice = fake(); twice.databaseId = 'keser'; const both = await Promise.all([1, 2].map(n => K.route({ api: 1, keser: 'firstLead', args: ['Lead ' + n], key: KEY }, 'x', () => twice, KEY)));
    t(both.filter(r => r.ok).length === 1, 'two "first lead" calls at once make only one lead');
    const ga3 = await call('signIn', [nc.result.code], '10.3.3.3'); const A3 = ga3.result.token; secrets.push(A3);
    const gdoc = db.docs.get('girls/' + a.result.girl.id), keepKey = gdoc.codeKey; gdoc.codeKey = 'replaced-a-moment-ago';
    t(/sign in again/.test(err(await call('me', [A3]))), 'a session opened with a code that has since been replaced is refused');
    gdoc.codeKey = keepKey; t((await call('me', [A3])).ok, '(and works again with her current code)');
    db.docs.set('stepcount/' + a.result.girl.id + '_' + new Date().toISOString().slice(0, 10), { n: 4990 });
    t(/a lot of learning/.test(err(await call('saveSteps', [A3, Array.from({ length: 20 }, (_, i) => ({ sid: 'cap' + i, lesson: 'L1', right: true }))]))), 'a day\'s steps are capped (no one can fill the records)');
    for (const [k, v] of db.docs) if (k.indexOf('sessions/') === 0 && v.id === b.result.girl.id) v.until = Date.now() - 1;
    t(/sign in again/.test(err(await call('me', [Bt]))), 'a session that ran out is refused');
    t((await call('signOut', [ST])).ok && /sign in again/.test(err(await call('girls', [ST]))), 'sign out ends the session');

    /* the very first staff code with Rabbi Khaver's setup word (no secret key) */
    { const sdb = fake(); sdb.databaseId = 'keser'; const sc = (fn, args, ip) => K.route({ api: 1, keser: fn, args }, ip || '10.1.1.1', () => sdb, KEY);
      t(/not in place yet/.test(err(await sc('setupLead', ['anything-long', 'Rabbi Made-up']))), 'first time: before the setup word is in the database, the page says so');
      sdb.docs.set('sys/setup', { word: 'short' });
      t(/at least 8 letters/.test(err(await sc('setupLead', ['short', 'Rabbi Made-up']))), 'first time: a setup word under 8 letters is refused');
      sdb.docs.set('sys/setup', { word: 'made-up-setup-word' });
      t(/not right/.test(err(await sc('setupLead', ['wrong-word-here', 'Rabbi Made-up']))), 'first time: a wrong setup word is refused');
      t(/Type your name/.test(err(await sc('setupLead', ['made-up-setup-word', '']))), 'first time: a name is needed');
      const L1 = await sc('setupLead', [' made-up-setup-word ', 'Rabbi Made-up']); secrets.push(L1.result && L1.result.code);
      t(L1.ok && L1.result.staff.role === 'lead' && /^[0-9]{8}$/.test(L1.result.code), 'first time: the right setup word makes the lead and shows the code once');
      t(!sdb.docs.has('sys/setup'), 'first time: the setup word is deleted once used');
      sdb.docs.set('sys/setup', { word: 'made-up-setup-word' });
      t(/already exist/.test(err(await sc('setupLead', ['made-up-setup-word', 'Someone Else']))), 'first time: works only once');
      const tok = (await sc('staffSignIn', [L1.result.code])).result.token; secrets.push(tok);
      const me2 = await sc('staffMe', [tok]); t(me2.ok && me2.result.name === 'Rabbi Made-up' && me2.result.role === 'lead', 'staffMe: a signed-in staff page knows who is signed in');
      { const hdb = fake(); hdb.databaseId = 'keser'; hdb.docs.set('sys/setup', { hash: require('crypto').createHash('sha256').update('made-up hashed word 42').digest('hex') });
        const hc = (fn, args) => K.route({ api: 1, keser: fn, args }, '10.1.2.3', () => hdb, KEY);
        t(/not right/.test(err(await hc('setupLead', ['made-up hashed word 41', 'Rabbi Made-up']))), 'first time (word kept only as its hash): a wrong word is refused');
        const H = await hc('setupLead', ['made-up hashed word 42', 'Rabbi Made-up']); secrets.push(H.result && H.result.code);
        t(H.ok && H.result.staff.role === 'lead' && !hdb.docs.has('sys/setup'), 'first time (word kept only as its hash): the right word makes the lead; the hash is deleted'); }
      const fresh = fake(); fresh.databaseId = 'keser'; fresh.docs.set('sys/setup', { word: 'made-up-setup-word' });
      for (let i = 0; i < 10; i++) await K.route({ api: 1, keser: 'setupLead', args: ['guess-' + i + '-xxxx', 'X Y'] }, '10.9.0.1', () => fresh, KEY);
      t(/Too many tries/.test(err(await K.route({ api: 1, keser: 'setupLead', args: ['made-up-setup-word', 'X Y'] }, '10.9.0.1', () => fresh, KEY))), 'first time: 10 wrong setup words from one address, then it waits'); }

    /* nothing secret in any log */
    secrets.filter(Boolean).forEach(s => { if (logs.some(l => l.indexOf(s) >= 0)) fails.push('keser records: a code or token reached the log'); });
    oks.push('keser records: no code or token reached the log (' + logs.length + ' log lines)');

    /* the boys' code never reaches the girls' database */
    const idx = fs.readFileSync(path.join(ROOT, 'functions', 'index.js'), 'utf8'), kj = fs.readFileSync(path.join(ROOT, 'server', 'keser.js'), 'utf8');
    const iK = idx.indexOf('body.keser) return'), iA = idx.indexOf('body.admin) return'), iF = idx.indexOf("const fn = String((body && body.fn)");
    t(iK > 0 && iK < iA && iK < iF, 'functions/index.js answers a {keser} request before any boys\' code runs');
    t((idx.match(/databaseId/g) || []).length === 1 && /KDB = new Firestore\(\{ databaseId: 'keser' \}\)/.test(idx) && (idx.match(/keserDb/g) || []).length === 2 && (idx.match(/\bKDB\b/g) || []).length === 3, 'only the Keser route opens the "keser" database; no boys\' server gets it');
    t(!/require\([^)]*(runtime|fsstore|firestore|firebase)/i.test(kj) && !/new Firestore/.test(kj) && !/collection\(['"](sys)['"]\)\.doc\(['"]live/.test(kj), 'server/keser.js loads no boys\' code and opens no database of its own');
    const srcHits = fs.readdirSync(path.join(ROOT, 'src')).filter(f => /databaseId\s*:\s*['"]keser|keser\.js|['"]keser['"]/i.test(fs.readFileSync(path.join(ROOT, 'src', f), 'utf8')));
    t(!srcHits.length, 'no boys\' app file (src/) names the girls\' database' + (srcHits.length ? ': ' + srcHits.join(', ') : ''));
    const srvHits = fs.readdirSync(path.join(ROOT, 'server')).filter(f => f !== 'keser.js' && /keser/i.test(fs.readFileSync(path.join(ROOT, 'server', f), 'utf8')));
    t(!srvHits.length, 'no other server file reaches the girls\' records' + (srvHits.length ? ': ' + srvHits.join(', ') : ''));
  } catch (e) { fails.push('keser records test crashed: ' + String(e && e.stack || e).slice(0, 400)); }
  finally { Object.assign(console, keep); }
  return { fails, oks };
};

if (require.main === module) module.exports().then(r => { r.oks.forEach(m => console.log('ok    ' + m)); r.fails.forEach(m => console.log('FAIL  ' + m)); console.log(r.fails.length ? r.fails.length + ' FAILURE(S)' : 'ALL KESER RECORDS TESTS PASSED'); process.exit(r.fails.length ? 1 : 0); });
