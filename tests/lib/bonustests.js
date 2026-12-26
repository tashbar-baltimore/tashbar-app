/* BONUS TESTS (HoS DECISION 2026-12-01: "take this test and earn an extra this amount of money. You want it or you want to skip it?").
   server(): on the real server code (server/runtime.js) with MADE-UP boys only, proves: btMine lists a waiting Level Check (his level, a
             lesson there finished) and a unit check (every lesson of a real unit finished, never taken) with the amounts from BONUS_TESTS;
             finishing the Level Check (scored on the server) pays exactly BONUS_TESTS.LEVEL_CHECK once, any score; the unit check pays
             BONUS_TESTS.UNIT_CHECK once, any score; a retake or a second save pays nothing more; amounts the page sends are ignored; a level
             with no lesson finished, a unit not finished, a made-up unit id pay nothing; a K-1 boy gets no offers; staff and bad tokens are refused.
   page(pg):  a made-up boy finishing a lesson sees exactly ONE offer card with the kit's two buttons (Take it, Skip) and the server's amount;
             Skip closes it with no money and no check; Take it runs the Level Check and shows the bonus from the server's reply; a unit check
             offer runs the unit check and shows its bonus; a K-1 boy and a quiet lesson get no card. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');

function server() {
  const fails = [], f = m => fails.push('bonus tests (server): ' + m), BOOK = 'SELFTEST_BT1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTBT01', 'Made-up Boy A', '7411', 'grade 5'], ['TESTBT02', 'Made-up Boy B', '7412', 'grade 1']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'btsalt' + i; row[6] = H('btsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_bt-staff', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'BTT',name:'Made-up Rebbe',role:'head'}}), 600)", rt.ctx);
  ['MATH', 'READ'].forEach(k => res('libApply', 'bt-staff', { action: 'place', boys: ['TESTBT01'], key: k, level: 5 }));
  const CFG = ev('BONUS_TESTS'); if (!(CFG.LEVEL_CHECK === 5 && CFG.UNIT_CHECK === 5)) f('HoS 2026-12-01 approved $5 and $5 (BONUS_TESTS is ' + JSON.stringify(CFG) + ')');
  const LC = Math.round(CFG.LEVEL_CHECK * 100), UC = Math.round(CFG.UNIT_CHECK * 100);
  /* the units the server reads from the lesson files; one real unit (finished) and another (not finished) */
  const units = ev('btUnits_()'), uids = Object.keys(units).sort();
  if (uids.length < 10) return { fails: fails.concat('bonus tests (server): the server found only ' + uids.length + ' units in the lesson files'), oks: [] };
  const U1 = uids[0], U2 = uids[1];
  const mathL5 = ev("plList_('MATH').map(function(x){return x[0];}).filter(function(id){return plMathLevel_(id)===5;})");
  const skills = {}; [mathL5[0]].concat(units[U1].skills).forEach(id => { skills[id] = { m: 1 }; });
  const stRow = (sid, sk) => [sid, JSON.stringify({ id: sid, skills: sk }), new Date(), 1];
  bk.tabs.MS_State.rows.push(stRow('TESTBT01', skills), stRow('TESTBT02', skills));
  const A = res('msSignInFast', '7411'), B = res('msSignInFast', '7412');
  if (!A || !A.token || !B || !B.token) return { fails: fails.concat('bonus tests (server): the made-up boys could not sign in'), oks: [] };
  const rows = sid => ev("moneyRowsFor_('" + sid + "')").filter(r => /^bt:/.test(r.key));
  /* 0. the shipped default. HoS 2026-12-01 (#1164): the level check no longer GATES a boy (PF_LC.ON false: no "Level check first" stop,
        full pay). HoS DECISION 2026-12-02: "there should be level check bonuses at the end of each ... unit or level for an optional
        extra money, take it or leave it". So with the gate off, the optional Level Check bonus AND the unit check are both still offered,
        and the check still opens. */
  const lcShipped = ev('PF_LC.ON'), m0 = res('btMine', A.token);
  if (!lcShipped && !((m0 && m0.offers) || []).some(o => o.kind === 'LEVEL_CHECK')) f('with the level check gate off, the optional Level Check bonus must still be offered (HoS 2026-12-02) (got ' + JSON.stringify(m0 && m0.offers) + ')');
  if (!lcShipped && !((m0 && m0.offers) || []).some(o => o.kind === 'UNIT_CHECK')) f('with the level check off, the finished unit\'s check must still be offered (got ' + JSON.stringify(m0 && m0.offers) + ')');
  if (!lcShipped && ev('typeof pfLevelRate_ === "function"') && ev('pfLcAvail_("MATH", 5, "")')) f('with the level check gate off, no level may gate him (pfLcAvail_ must be false)');
  vm.runInContext('PF_LC.ON = true', rt.ctx);
  /* 1. the offers */
  const m1 = res('btMine', A.token);
  if (!m1 || !m1.ok || m1.amounts.LEVEL_CHECK !== LC || m1.amounts.UNIT_CHECK !== UC) f('btMine must give the amounts from BONUS_TESTS in cents (got ' + JSON.stringify(m1 && m1.amounts) + ')');
  const has = (m, kind, a, b) => ((m && m.offers) || []).some(o => o.kind === kind && (kind === 'LEVEL_CHECK' ? o.subject === a && o.level === b : o.unit === a));
  if (!has(m1, 'LEVEL_CHECK', 'MATH', 5)) f('a Math Level 5 boy who finished a Level 5 lesson must be offered the Math Level 5 Level Check (got ' + JSON.stringify(m1 && m1.offers) + ')');
  if (has(m1, 'LEVEL_CHECK', 'READ', 5)) f('no Reading Level Check before he finished a Reading lesson at that level');
  if (!has(m1, 'UNIT_CHECK', U1)) f('a unit whose lessons he all finished (' + U1 + ') must be offered');
  if (has(m1, 'UNIT_CHECK', U2)) f('a unit he has not finished (' + U2 + ') must not be offered');
  if (((m1 && m1.offers) || []).some(o => o.cents !== (o.kind === 'LEVEL_CHECK' ? LC : UC))) f('every offer carries the server amount');
  const mk = res('btMine', B.token); if (!mk || !mk.ok || mk.offers.length) f('a K-1 boy gets no bonus offers (got ' + JSON.stringify(mk && mk.offers) + ')');
  /* 2. the Level Check: scored on the server, any score pays exactly once */
  const s0 = res('pfLevelCheckStart', A.token, 'MATH', 5);
  if (!s0 || !s0.items || !s0.items.length) f('the Math Level 5 check did not open (' + JSON.stringify(s0).slice(0, 120) + ')');
  else {
    const sv = res('pfLevelCheckSave', A.token, 'MATH', 5, s0.items.map(it => ({ item: it.id, value: 'zz-not-it', bonus: 99999, cents: 99999 })));
    if (!sv || sv.right !== 0 || sv.bonus !== LC) f('a Level Check with every answer wrong still pays the bonus for taking it, exactly ' + LC + '¢ (got ' + JSON.stringify(sv && { right: sv.right, bonus: sv.bonus }) + ')');
    const r1 = rows('TESTBT01'); if (r1.length !== 1 || r1[0].cents !== LC || !/^Bonus: Level Check \(Math Level 5\)/.test(r1[0].reason) || r1[0].type !== 'earn') f('one ledger row "Bonus: Level Check (Math Level 5) ..." of ' + LC + '¢ (got ' + JSON.stringify(r1) + ')');
    if (sv && sv.balance !== ev("msBalanceDollars_('TESTBT01')")) f('the reply carries his balance from the server');
    const sv2 = res('pfLevelCheckSave', A.token, 'MATH', 5, s0.items.map(it => ({ item: it.id, value: 'x' })));
    if (!sv2 || !sv2.already || sv2.bonus) f('a second save of the same Level Check pays nothing (got ' + JSON.stringify(sv2) + ')');
    if (rows('TESTBT01').length !== 1) f('a retake must never pay again');
    /* a level where he finished no lesson: the check still saves, but no bonus (no fishing across levels) */
    const s3 = res('pfLevelCheckStart', A.token, 'READ', 5);
    if (s3 && s3.items && s3.items.length) { const sv3 = res('pfLevelCheckSave', A.token, 'READ', 5, s3.items.map(it => ({ item: it.id, value: 'zz' })));
      if (!sv3 || !sv3.pass || sv3.bonus) f('a Level Check at a level with no finished lesson pays no bonus (got ' + JSON.stringify(sv3 && sv3.bonus) + ')'); }
  }
  /* 3. the unit check: his first check of a real, finished unit pays once, any score; amounts from the page are ignored */
  const before = rows('TESTBT01').length;
  const c1 = res('cuSave', A.token, U1, 'check', { right: 1, total: 10, missed: [], bonus: 100000, cents: 100000, amount: 100000 });
  if (!c1 || !c1.ok || c1.bonus !== UC) f('his first unit check of ' + U1 + ' pays exactly ' + UC + '¢, any score (got ' + JSON.stringify(c1 && c1.bonus) + ')');
  const r2 = rows('TESTBT01').slice(before); if (r2.length !== 1 || r2[0].cents !== UC || !/^Bonus: unit check/.test(r2[0].reason)) f('one ledger row "Bonus: unit check ..." of ' + UC + '¢ (got ' + JSON.stringify(r2) + ')');
  const c2 = res('cuSave', A.token, U1, 'check', { right: 10, total: 10, missed: [] });
  if (!c2 || !c2.ok || c2.bonus || rows('TESTBT01').length !== before + 1) f('a second unit check of the same unit pays nothing more');
  const c3 = res('cuSave', A.token, U2, 'check', { right: 10, total: 10, missed: [] }); if (!c3 || c3.bonus) f('a unit he has not finished pays no bonus');
  const c4 = res('cuSave', A.token, 'ZZFAKE.U01', 'check', { right: 10, total: 10, missed: [] }); if (!c4 || c4.bonus) f('a made-up unit id pays no bonus');
  const c5 = res('cuSave', A.token, U1, 'pre', { shown: [] }); if (c5 && c5.bonus) f('a pre-check never pays');
  if (rows('TESTBT01').length !== before + 1) f('only the one unit bonus was paid (got ' + rows('TESTBT01').length + ' bonus rows)');
  /* 4. after: paid tests are gone from the offers */
  const m2 = res('btMine', A.token);
  if (!m2 || has(m2, 'LEVEL_CHECK', 'MATH', 5) || has(m2, 'UNIT_CHECK', U1) || m2.paid.indexOf('LEVEL_CHECK:MATH5') < 0 || m2.paid.indexOf('UNIT_CHECK:' + U1) < 0) f('a paid test is listed as paid and never offered again (got ' + JSON.stringify(m2 && { paid: m2.paid, offers: m2.offers }) + ')');
  /* 5. one place sets the amount */
  vm.runInContext('BONUS_TESTS.UNIT_CHECK = 7', rt.ctx);
  if (res('btMine', A.token).amounts.UNIT_CHECK !== 700) f('the amounts come from BONUS_TESTS only');
  vm.runInContext('BONUS_TESTS.UNIT_CHECK = ' + CFG.UNIT_CHECK, rt.ctx);
  /* 6. refusals */
  if (!(res('btMine', 'bt-staff') || {}).error) f('a staff token must be refused');
  if (!(res('btMine', 'not-a-token') || {}).error) f('a bad token must be refused');
  if (ev('API_ALLOW').indexOf('btMine') < 0) f('btMine must be on API_ALLOW');
  if (rows('TESTBT02').length) f('boy B was paid nothing');
  return { fails, oks: fails.length ? [] : ['bonus tests (server, made-up boys): btMine offers his level\'s Level Check (a lesson there finished) and a finished unit\'s check with the BONUS_TESTS amounts ($' + CFG.LEVEL_CHECK + ' / $' + CFG.UNIT_CHECK + '); each pays exactly once for taking it (any score), retakes and second saves pay nothing, page amounts are ignored, unfinished or made-up units and levels with no lesson pay nothing; no offers for a K-1 boy; staff and bad tokens refused'] };
}

async function page(pg) {
  const fails = [], oks = [];
  for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await pg.setViewportSize(vp); const at = 'bonus offer ' + vp.width + 'px: ';
    const r = await pg.evaluate(async () => {
      const out = { bad: [] }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s);
      if (!window.TLBT) { bad('BonusOffer.html did not load (window.TLBT missing)'); return out; }
      const mathL5 = 'MATH.OPS.L05.01';   /* a Math Level 5 lesson id (mastery is kept by id on his record) */
      const KEEP = { st: A.st, view: A.view, res: A.res, overlay: A.overlay, map: window.TL_MAP, tok: SRV.token, run: window.google.script.run };
      const calls = []; let saved = null, amounts = { LEVEL_CHECK: 500, UNIT_CHECK: 500 };
      const items = [1, 2, 3].map(i => ({ id: 'ZZ-Q' + i, fmt: 'CHOICE', stem: 'Made-up question ' + i + ': what is ' + i + ' + ' + i + '?', choices: [String(i * 2), String(i * 2 + 1), String(i * 2 + 2)] }));
      const orig = KEEP.run;
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => setTimeout(() => { calls.push(k);
          if (k === 'btMine') return okf && okf({ ok: true, on: true, amounts, paid: [], offers: [] });
          if (k === 'pfLevelCheckStart') return okf && okf({ subject: a[1], level: a[2], minutes: 2, items });
          if (k === 'pfLevelCheckSave') { saved = a[3]; return okf && okf({ subject: a[1], level: a[2], pass: true, right: 1, of: 3, known: [], names: [], bonus: 500, balance: 17.5 }); }
          if (k === 'cuMine') return okf && okf({ ok: true, live: true, units: {} });
          if (k === 'cuSave') return okf && okf({ ok: true, row: { unit: a[1], right: a[3].right, total: a[3].total, tries: 1, passed: a[3].right / a[3].total >= .8 }, bonus: 500, balance: 22.5 });
          return orig.withSuccessHandler(okf).withFailureHandler(nof)[k](...a); }, 15); } });
      window.google.script.run = chain(null, null);
      const offerCards = () => document.querySelectorAll('#bt-pop').length;
      const finish = async (id, wait) => { A.res = { id, outcome: 'mastered', payout: [] }; A.view = 'result'; await sleep(wait || 2600); };
      /* FIX-BONUS-QUIET-TEST (COORD DEC26: a test-side fix, the 1.0 page stays as it is): OneBite keeps quiet mode on for 15 s after a quiet
         lesson (QZ.until) and syncs the body class every 250 ms. The quiet-mode check runs just before this one, so on a slow runner the 390 pass
         finished its lesson while the class was still on: BonusOffer rightly offered nothing (got 0). A boy's real lesson comes minutes later.
         So wait, on the hub, until quiet mode is over (at most 20 s), and let OneBite sync the class, before he finishes the lesson. */
      const calm = async () => { const t0 = Date.now(); while (Date.now() - t0 < 20000 && (document.body.classList.contains('tl-quiet') || (typeof window.tlQuiet === 'function' && window.tlQuiet()))) { try { if (window.OB && OB.quietSync) OB.quietSync(); } catch (e) {} await sleep(100); } };
      const finishCard = async id => { await calm(); A.res = { id, outcome: 'mastered', payout: [] }; A.view = 'result'; const t0 = Date.now(); while (!Q('#bt-pop') && Date.now() - t0 < 8000) await sleep(100); await sleep(300); };   /* a card is expected: wait for it (a slow test machine needs more than 2.6 s for the first one), then a moment more so a second card would show */
      const reset = () => { TLBT.info = null; TLBT.seen = null; TLBT.last = null; TLBT.open = null; const o = Q('#bt-pop'); if (o) o.remove(); try { Object.keys(localStorage).filter(k => /^tl-bt-skip:/.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) {} };
      try {
        SRV.token = 't'; A.overlay = null; A.st = loadStudent({ id: 'TEST-BT1', name: 'Made-up Boy' }); A.st.grade = 5; A.st.skills = {}; A.st.balance = 12.5;
        A.st.skills[mathL5] = { m: true };
        window.TL_MAP = { sid: 'TEST-BT1', subjects: { MATH: { level: 5 }, READ: { level: 5 } }, lc: { MATH: [0, 0, 1, 1, 1, 1, 1, 1, 1], READ: [0, 0, 1, 1, 1, 1, 1, 1, 1], known: [], min: {} } };
        A.view = 'hub'; reset();
        /* 1. Done -> ONE card, the kit's two buttons, the server's amount */
        await finishCard(mathL5);
        out.cards = offerCards(); const card = Q('#bt-pop');
        if (out.cards !== 1) { const b = document.body.classList, I = TLBT.info || {};   /* why not: what the offer code checks (young, calm, busy, where, his offers) */
          const why = { view: A.view, grade: A.st && A.st.grade, k1: !!(window.K1O && K1O.on && K1O.on()), body: ['k1-home', 'tl-quiet', 'tlk-dark', 'tl-solemn', 'yc-lock', 'tm-on'].filter(c => b.contains(c)), busy: ['#pf-cf', '#cun'].filter(q => Q(q)), open: !!TLBT.open, last: TLBT.last, info: { sid: I.sid, on: I.on, amounts: I.amounts }, offers: (TLBT.offers ? TLBT.offers(mathL5, null) : []).map(o => o.key), calls: calls.slice(-6) };
          bad('finishing a lesson must show exactly one offer card (got ' + out.cards + '; ' + JSON.stringify(why).slice(0, 400) + ')'); }
        if (card) { const btns = [...card.querySelectorAll('button')], mains = card.querySelectorAll('.tlk-main'), quiets = card.querySelectorAll('.tlk-quiet');
          out.text = card.innerText.replace(/\s+/g, ' ');
          if (btns.length !== 2 || mains.length !== 1 || quiets.length !== 1 || btns.some(b => !b.classList.contains('tlk'))) bad('the card has exactly the kit\'s two buttons (got ' + btns.map(b => b.className + ':' + b.textContent).join(' | ') + ')');
          if (!mains[0] || mains[0].textContent.trim() !== 'Take it' || !quiets[0] || quiets[0].textContent.trim() !== 'Skip') bad('the buttons are "Take it" (main) and "Skip" (quiet)');
          if (!/Bonus round!/.test(out.text) || !/Level Check/.test(out.text) || !/extra \$5\b/.test(out.text)) bad('the card says "Bonus round! ... Level Check ... extra $5" (got "' + out.text.slice(0, 160) + '")');
          if (document.documentElement.scrollWidth > innerWidth + 1) bad('the card makes the page scroll sideways');
          const bx = card.querySelector('.bt-card').getBoundingClientRect(); if (bx.left < 0 || bx.right > innerWidth || bx.top < 0 || bx.bottom > innerHeight) bad('the card does not fit the screen');
          /* 2. Skip: closed, no money, no check, not again today */
          const bal = A.st.balance; quiets[0].click(); await sleep(60);
          if (offerCards()) bad('Skip must close the card');
          if (A.st.balance !== bal || calls.indexOf('pfLevelCheckStart') >= 0) bad('Skip gives no money and starts no check');
          A.view = 'hub'; await sleep(50); await finish(mathL5);
          if (offerCards()) bad('a skipped offer must not come back the same day');
        }
        /* 3. Take it: the Level Check runs, the bonus comes from the server's reply */
        reset(); A.view = 'hub'; await sleep(50); amounts = { LEVEL_CHECK: 700, UNIT_CHECK: 500 }; await finishCard(mathL5);
        const c2 = Q('#bt-pop'); if (!c2 || !/extra \$7\b/.test(c2.innerText)) bad('the amount on the card comes from the server (btMine), not the page');
        if (c2) { c2.querySelector('[data-bt=take]').click(); await sleep(200);
          if (!Q('#pf-cf')) bad('Take it must open the Level Check');
          for (let i = 0; i < 3 && Q('#pf-cf .ch'); i++) { Q('#pf-cf .ch').click(); await sleep(120); }
          await sleep(300);
          const end = Q('#bt-pop'); out.end = end ? end.innerText.replace(/\s+/g, ' ') : '';
          if (!saved || saved.length !== 3) bad('the Level Check answers go to the server (pfLevelCheckSave)');
          if (!end || !/Bonus earned!/.test(out.end) || !end.querySelector('.tlk-pill.tlk-money') || !/\+ \$5\b/.test(out.end)) bad('after the check he sees "Bonus earned!" with the server\'s + $5 (got "' + out.end.slice(0, 120) + '")');
          if (A.st.balance !== 17.5) bad('his balance is the server\'s balance from the reply (got ' + A.st.balance + ')');
          if (Q('#pf-cf')) bad('the Level Check screen must be closed at the end');
          if (end) { end.querySelector('[data-bt=ok]').click(); await sleep(60); if (Q('#bt-pop')) bad('Next closes the bonus card'); }
          if (A.view !== 'result') bad('he is back where he was (his Done screen), not in a gate (view ' + A.view + ')'); }
        /* 4. a unit check offer */
        reset(); A.view = 'hub'; await sleep(50); window.TL_MAP.lc.MATH[4] = 2; window.TL_MAP.lc.READ[4] = 2;   /* both Level Checks taken: now the unit check */
        const ids = Object.keys(BANK_ALL).filter(id => /^READ\.COMP\.L05\.\d\d$/.test(id)).sort().slice(0, 3); ids.forEach(id => { A.st.skills[id] = { m: true }; });
        const U = TLCORE.units; const unit = { id: 'ZZTEST.U88', title: 'Made-up Bonus Unit', c: 'READ', grade: 4, skills: ids, n: 6 }; U.add(unit); U.reset();
        await finishCard(ids[2]);
        const c3 = Q('#bt-pop'); if (!c3 || !/unit check/.test(c3.innerText)) bad('a finished, never-taken unit offers its unit check (got "' + (c3 ? c3.innerText.replace(/\s+/g, ' ').slice(0, 100) : 'no card') + '")');
        if (c3) { c3.querySelector('[data-bt=take]').click(); await sleep(150);
          if (!Q('#cun')) bad('Take it must open the unit check');
          else { Q('#cun [data-cu=start]').click(); await sleep(40); let n = 0;
            while (U.state() && U.state().view === 'q' && n++ < 20) { const s = U.__solve(), st = U.state();
              if (st.kinds[st.i] === 'mc') [...document.querySelectorAll('#cun [data-cu=pick]')][s.pick].click();
              else if (st.kinds[st.i] === 'order') { for (const j of s.order) { Q('#cun [data-cu=tile][data-k="' + j + '"]').click(); await sleep(5); } Q('#cun [data-cu=check]').click(); }
              else break;
              await sleep(15); Q('#cun [data-cu=next]').click(); await sleep(15); }
            await sleep(100); const d = Q('#cun [data-cu=done]'); if (d) d.click(); await sleep(500);
            const e2 = Q('#bt-pop'); if (!e2 || !/Bonus earned!/.test(e2.innerText) || !/\+ \$5\b/.test(e2.innerText)) bad('after the unit check he sees the server\'s bonus (got "' + (e2 ? e2.innerText.replace(/\s+/g, ' ').slice(0, 100) : 'nothing') + '")');
            if (A.st.balance !== 22.5) bad('his balance is the server\'s balance after the unit check');
            if (e2) e2.querySelector('[data-bt=ok]').click(); } }
        const i = U.list.indexOf(unit); if (i >= 0) U.list.splice(i, 1); delete U.byId[unit.id]; ids.forEach(id => { if (U.ofSkill[id] === unit.id) delete U.ofSkill[id]; }); U.reset();
        /* 5. no card for a K-1 boy, or after a quiet lesson */
        reset(); A.view = 'hub'; window.TL_MAP.lc.MATH[4] = 1; A.st.grade = 1; await sleep(50); await finish(mathL5);
        if (offerCards()) bad('a K-1 boy gets no bonus card (games only, no pop-ups)');
        reset(); A.view = 'hub'; A.st.grade = 7; await sleep(50); await finish('SS.JHIST.L08.04');
        if (offerCards()) bad('no bonus card after a quiet lesson');
      } catch (e) { bad('crashed: ' + (e && e.stack || e)); }
      reset(); window.google.script.run = KEEP.run; window.TL_MAP = KEEP.map; SRV.token = KEEP.tok; A.st = KEEP.st; A.res = KEEP.res; A.overlay = KEEP.overlay; A.view = KEEP.view; try { render(); } catch (e) {}
      return out;
    }).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 200)] }));
    r.bad.forEach(b => fails.push(at + b));
  }
  if (!fails.length) oks.push('bonus offer (page, made-up boy, 1366 and 390): after a lesson exactly one card "Bonus round! ... extra $5" with the kit\'s Take it / Skip and the server\'s amount; Skip closes it with no money and not again that day; Take it runs the Level Check or the unit check and shows the bonus from the server\'s reply, back on his Done screen; no card for a K-1 boy or after a quiet lesson');
  return { fails, oks };
}
module.exports = { server, page };
if (require.main === module) { const r = server(); console.log(r.fails.length ? r.fails.join('\n') : r.oks.join('\n')); }
