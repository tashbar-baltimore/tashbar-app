/* MY KINGDOM (Games Sprint row G-META, docs/games/designs/G-META.md): the map that ties every practice game together.
   server(): on the real server code with MADE-UP boys only (src/GameKingdom.js gcKingdom over src/GameCore.js):
             - a new boy sees the Sky Bridges island asleep, every region with no live game in mist and unnamed;
             - only a MASTERED level lights a lantern; placed or built only wakes a chapter; a chapter is alive when every level is mastered;
             - "fresh" lists what came alive since his last look, once; the day streak counts school days (Shabbos skipped);
             - staff looking change nothing; a Kindergarten or Grade 1 boy is refused; it never pays money.
   page(pg):  a made-up boy opens My Kingdom: one gold button (his next step), the moment for a fresh mastery, the island's card and its
             Play button (opens the game), a misty island has no name, it fits 1366 and 390 px; the core's map has the quiet My Kingdom door. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');

function server() {
  const fails = [], oks = [], f = m => fails.push('kingdom (server): ' + m), BOOK = 'SELFTEST_GK1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTGK01', 'Made-up Boy K', '7521', 'grade 4'], ['TESTGK02', 'Made-up Boy L', '7522', 'grade 1']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'gksalt' + i; row[6] = H('gksalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_gk-staff', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'GKT',name:'Made-up Rebbe',role:'head'}}), 600)", rt.ctx);
  const A = res('msSignInFast', '7521'), B = res('msSignInFast', '7522');
  if (!A || !A.token || !B || !B.token) return { fails: fails.concat('kingdom (server): the made-up boys could not sign in'), oks };
  const SID = 'TESTGK01', setDay = d => vm.runInContext('gcDay_ = function () { return ' + JSON.stringify(d) + '; }', rt.ctx);
  const put = (lv) => vm.runInContext('(function(){ var st = gcState_(' + JSON.stringify(SID) + ', "sky"); ' + Object.keys(lv).map(k => 'st.lv[' + JSON.stringify(k) + '] = { s: ' + JSON.stringify(lv[k]) + ' };').join(' ') + ' st.placed = true; gcPutState_(' + JSON.stringify(SID) + ', "sky", st); })()', rt.ctx);
  const playDay = (d) => vm.runInContext('(function(){ var st = gcState_(' + JSON.stringify(SID) + ', "sky"); st.days[' + JSON.stringify(d) + '] = { r: 1, ms: 60000 }; gcPutState_(' + JSON.stringify(SID) + ', "sky", st); })()', rt.ctx);
  const money = () => ev("moneyRowsFor_('" + SID + "')").reduce((a, r) => a + r.cents, 0);
  const bridges = v => (v.regions || []).find(r => r.id === 'bridges') || {};
  setDay('2026-12-03');
  const cents0 = money();

  /* 1. K-1 refused; another boy's kingdom refused */
  const k1 = res('gcKingdom', B.token, 'TESTGK02'); if (!k1 || k1.ok !== false || k1.why !== 'k1') f('a Grade 1 boy must be refused (got ' + JSON.stringify(k1).slice(0, 120) + ')');
  const other = res('gcKingdom', A.token, 'TESTGK02'); if (!other || !other.error) f('a boy may not read another boy\'s kingdom');

  /* 2. a new boy: the Sky Bridges asleep, 6 chapter parts, 0 of 22 lit; regions with no live game unnamed */
  const v0 = res('gcKingdom', A.token, SID), b0 = bridges(v0);
  if (!v0.ok || !b0.live || b0.parts.length !== 6 || b0.parts.some(p => p.state !== 'asleep') || b0.lit !== 0 || b0.of !== 22) f('a new boy sees the Sky Bridges asleep: 6 chapters, 0 of 22 lanterns (one per bridge) (got ' + JSON.stringify(b0).slice(0, 200) + ')');
  const dark = (v0.regions || []).filter(r => !r.live); if (dark.length < 6 || dark.some(r => r.name || r.parts)) f('a region with no live game is in mist with no name (got ' + JSON.stringify(dark).slice(0, 160) + ')');
  if (!v0.first || (v0.fresh || []).length) f('the first look says first and has nothing fresh');
  if (!v0.next || v0.next.game !== 'sky') f('his next step is The Sky Bridges (got ' + JSON.stringify(v0.next) + ')');

  /* 3. placed and built only wake; a mastered level lights one lantern; a whole chapter mastered is alive */
  put({ A1: 'placed', A2: 'built', S1: 'mastered' });
  const v1 = res('gcKingdom', A.token, SID), b1 = bridges(v1), c1 = b1.parts[0], c2 = b1.parts[1];
  if (c1.state !== 'waking' || c1.lit !== 0) f('placed and built levels wake a chapter but light nothing (got ' + JSON.stringify({ s: c1.state, lit: c1.lit }) + ')');
  if (c2.state !== 'waking' || c2.lit !== 1 || b1.lit !== 1 || v1.light.lit !== 1) f('one mastered level lights one lantern (got ' + JSON.stringify({ s: c2.state, lit: c2.lit, all: b1.lit }) + ')');
  if (!(v1.fresh || []).some(x => x.what === 'lantern' && x.name === 'Take away within 10')) f('a level mastered since his last look is fresh (got ' + JSON.stringify(v1.fresh) + ')');
  const v1b = res('gcKingdom', A.token, SID); if ((v1b.fresh || []).length) f('fresh shows once, not on the next look (got ' + JSON.stringify(v1b.fresh) + ')');
  put({ S2: 'mastered', FX: 'mastered' });   /* the River Gorge is S1, S2 and FX (Fact flash) */
  const v2 = res('gcKingdom', A.token, SID), c2b = bridges(v2).parts[1];
  if (c2b.state !== 'alive' || !(v2.fresh || []).some(x => x.what === 'landmark' && x.name === 'The River Gorge') || v2.fresh[0].what !== 'landmark') f('a chapter with every level mastered is alive, and its landmark is fresh first (got ' + JSON.stringify({ s: c2b.state, fresh: v2.fresh }) + ')');

  /* 3b. a strong boy who placed out of everything: still a next step (the chapter test), never a dead end */
  vm.runInContext('(function(){ var st = gcState_("TESTGK01", "sky"); GC_GAMES.sky.levels.forEach(function (l) { if (!st.lv[l.id] || st.lv[l.id].s !== "mastered") st.lv[l.id] = { s: "placed" }; }); gcPutState_("TESTGK01", "sky", st); })()', rt.ctx);
  const vp = res('gcKingdom', A.token, SID);
  if (!vp.next || vp.next.game !== 'sky' || vp.next.hint !== 'Win the Meadow Valley test to light its lanterns.') f('a boy with every level placed still gets a next step: the chapter test (got ' + JSON.stringify(vp.next) + ')');
  if (!(vp.light.glow > 0 && vp.light.glow < 0.2)) f('the Summit Lamp counts every region of the Kingdom, the sleeping ones as dark (got ' + vp.light.glow + ')');
  vm.runInContext('(function(){ var st = gcState_("TESTGK01", "sky"); GC_GAMES.sky.levels.forEach(function (l) { if (st.lv[l.id].s === "placed") delete st.lv[l.id]; }); gcPutState_("TESTGK01", "sky", st); })()', rt.ctx);
  res('gcKingdom', A.token, SID);

  /* 4. staff looking change nothing */
  put({ M1: 'mastered' });
  const sv = res('gcKingdom', 'gk-staff', SID); if (!sv || !sv.ok || !sv.fresh.some(x => x.name === 'Times 0 and 1')) f('staff may look and see what is fresh (got ' + JSON.stringify(sv).slice(0, 160) + ')');
  const kv = res('gcKingdom', A.token, SID); if (!kv.fresh.some(x => x.name === 'Times 0 and 1')) f('a staff look must not use up the boy\'s fresh moment');

  /* 5. the day streak: school days in a row, Shabbos skipped (Fri 2026-12-04, Sun 12-06, Mon 12-07) */
  ['2026-12-03', '2026-12-04', '2026-12-06', '2026-12-07'].forEach(playDay); setDay('2026-12-07');
  const sk = res('gcKingdom', A.token, SID); if (sk.streak !== 4 || sk.today.rounds !== 1) f('the day streak counts school days in a row, Shabbos skipped (got streak ' + sk.streak + ', today ' + JSON.stringify(sk.today) + ')');
  setDay('2026-12-08'); const sk2 = res('gcKingdom', A.token, SID); if (sk2.streak !== 4 || sk2.today.rounds !== 0) f('a streak still counts until today is over (got ' + sk2.streak + ')');
  setDay('2026-12-10'); const sk3 = res('gcKingdom', A.token, SID); if (sk3.streak !== 0) f('a missed school day ends the streak (got ' + sk3.streak + ')');

  /* 6. never money */
  if (money() !== cents0) f('My Kingdom must never pay money');

  if (!fails.length) oks.push('kingdom (server): the Sky Bridges island wakes on placed or built and lights a lantern only on mastery, a chapter mastered is alive, fresh shows once (staff looks keep it), the streak skips Shabbos, unnamed mist for regions with no game, K-1 refused, no money');
  return { fails, oks };
}

/* the page: My Kingdom as a made-up boy at Chromebook and phone size. The server is faked from the REAL server's view of a made-up boy. */
function realView() {
  const store = { books: {}, props: {} }, rt = createRuntime({ store });
  return JSON.parse(vm.runInContext(`(function(){
    var G = GC_GAMES.sky; G.id = 'sky'; var st = { lv: {}, days: {}, boss: {} };
    ['A1','A2','A3','A4','A5','A6','S1','S2','M1','M2'].forEach(function (id) { st.lv[id] = { s: 'mastered' }; }); st.lv.M3 = { s: 'built' }; st.placed = true;
    var parts = gkParts_(G, st), lit = parts.reduce(function (a, p) { return a + p.lit; }, 0), of = parts.reduce(function (a, p) { return a + p.of; }, 0);
    var regions = GK_REGIONS.map(function (R) { return R.id === 'bridges' ? { id: R.id, name: R.name, live: true, games: [{ id: 'sky', name: G.name, cur: 'M3', curName: 'Times 5 and 10' }], parts: parts, lit: lit, of: of } : { id: R.id, live: false }; });
    return JSON.stringify({ ok: true, regions: regions, light: { lit: lit, of: of }, streak: 3, today: { rounds: 1 }, next: (function () { var x = gkStep_(G, st, 'M3'); return { game: 'sky', region: 'bridges', name: G.name, part: x.part, hint: x.hint, text: G.name }; })(), first: false,
      fresh: [{ region: 'bridges', part: 'sky:c2', what: 'landmark', name: 'The River Gorge' }, { region: 'bridges', part: 'sky:c3', what: 'lantern', name: 'Times 2' }] });
  })()`, rt.ctx));
}
async function page(pg) {
  const fails = [], oks = [], view = realView();
  for (const vp of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    await pg.setViewportSize(vp); const at = 'kingdom page ' + vp.width + 'px: ';
    const r = await pg.evaluate(async (V0) => {
      const out = { bad: [] }, bad = m => out.bad.push(m), sleep = ms => new Promise(x => setTimeout(x, ms)), Q = s => document.querySelector(s);
      if (!window.TLKINGDOM) { bad('GameKingdomUI.html did not load (TLKINGDOM missing)'); return out; }
      const KEEP = { st: A.st, view: A.view, tok: SRV.token, run: window.google.script.run, gopen: window.TLGAME && TLGAME.open };
      let V = JSON.parse(JSON.stringify(V0)); const calls = [];
      const chain = (okf) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f); if (k === 'withFailureHandler' || k === 'withUserObject') return () => chain(okf);
        return (...a) => { calls.push(k); setTimeout(() => okf && okf(k === 'gcKingdom' ? JSON.parse(JSON.stringify(V)) : null), 20); }; } });
      const golds = () => document.querySelectorAll('#tlkd .tlk-main').length;
      const fits = (sel, what) => { const e = Q(sel); if (!e) return bad(what + ' is missing'); const b = e.getBoundingClientRect(); if (b.left < -1 || b.right > innerWidth + 1 || b.top < -1 || b.bottom > innerHeight + 1) bad(what + ' does not fit the screen'); };
      const waitFor = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < (ms || 4000)) { if (fn()) return true; await sleep(40); } return false; };
      try {
        window.google.script.run = chain(null);
        SRV.token = 't'; A.st = loadStudent({ id: 'TEST-GK9', name: 'Made-up Boy' }); A.st.grade = 5; A.view = 'hub';
        try { localStorage.setItem('tlkd-story-TEST-GK9', '1'); } catch (e) {}
        /* 1. the moment: what came alive since his last look */
        if (!TLKINGDOM.open({ from: 'test' })) bad('TLKINGDOM.open must open My Kingdom for a Grade 5 boy');
        if (!(await waitFor(() => Q('#tlkd .kd-moment')))) bad('a fresh mastery must play the moment');
        else { const t = Q('#tlkd .kd-moment').innerText; if (!/River Gorge is built for good/.test(t) || !/1 new lantern!/.test(t)) bad('the moment names the chapter built for good and the new lantern (got "' + t.replace(/\s+/g, ' ') + '")'); }
        if (!Q('#tlkd canvas')) bad('the 3D world (a canvas) is missing');
        if (golds() !== 1) bad('the moment has exactly one gold button (got ' + golds() + ')');
        if (calls.filter(c => c === 'gcKingdom').length !== 1) bad('My Kingdom asks the server once (got ' + JSON.stringify(calls) + ')');
        /* 2. home: light, streak, today, his next step as the one gold button; only live islands have names */
        Q('#tlkd [data-kd="home"]').click(); await waitFor(() => TLKINGDOM.state().screen === 'home'); await sleep(200);
        const card = (Q('#tlkd .kd-card') || {}).innerText || '';
        if (!/Lanterns lit: 10 of 20/.test(card) || !/3 days in a row/.test(card) || !/Today: you played/i.test(card)) bad('home shows the Kingdom light, his streak and today (got "' + card.replace(/\s+/g, ' ').slice(0, 160) + '")');
        if (golds() !== 1 || !/Go to The Sky Bridges/.test(Q('#tlkd .tlk-main').textContent)) bad('home has one gold button, his next step (got ' + golds() + ')');
        if (!/Next: Times 5 and 10 in The Pine Cliffs\./.test(card)) bad('home names his next step, the same one the gold button opens (got "' + card.replace(/\s+/g, ' ').slice(0, 200) + '")');
        fits('#tlkd .kd-card', 'the home card'); if (document.documentElement.scrollWidth > innerWidth + 1) bad('My Kingdom makes the page scroll sideways');
        const labs = [...document.querySelectorAll('#tlkd .kd-lab')]; if (labs.length !== 1 || !/The Sky Bridges/.test(labs[0].textContent)) bad('only the live island has a name (got ' + labs.map(l => l.textContent).join(', ') + ')');
        else fits('#tlkd .kd-lab', 'the island name');
        /* 3. a misty island: tapping it says it is still asleep */
        const S = TLKINGDOM.state(), dark = S.regions.filter(x => !x.live && x.hit && x.hit.x > 20 && x.hit.x < innerWidth - 20 && x.hit.y > 80 && x.hit.y < innerHeight * 0.55)[0];
        if (!dark) bad('a misty island must be on the screen');
        else { const cv = Q('#tlkd canvas'), rc = cv.getBoundingClientRect(); cv.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: rc.left + dark.hit.x, clientY: rc.top + dark.hit.y }));
          await sleep(50); if (!/still asleep/.test(Q('#tlkd .kd-card').innerText) || TLKINGDOM.state().screen !== 'home') bad('a misty island says it is still asleep'); }
        /* 4. the island card: its chapters, lanterns lit, one gold Play */
        Q('#tlkd [data-kd="region"]').click(); await waitFor(() => TLKINGDOM.state().screen === 'region'); await sleep(100);
        const rows = document.querySelectorAll('#tlkd .kd-ch'), on = document.querySelectorAll('#tlkd .kd-lamp.on').length, half = document.querySelectorAll('#tlkd .kd-lamp.half').length;
        if (rows.length !== 6 || on !== 10 || half !== 1 || document.querySelectorAll('#tlkd .kd-lamp').length !== 20) bad('the island card shows 6 chapters and 20 lanterns, 10 gold and 1 built (got ' + rows.length + ' chapters, ' + on + ' gold, ' + half + ' built)');
        if (rows.length === 6 && (!/★ Times 2/.test(rows[2].innerText) || !/Times 5 and 10/.test(rows[2].innerText))) bad('every lantern shows its level\'s name on the island card');
        if (!/Built for good/.test(rows[0] && rows[0].innerText) || !/Waking up/.test(rows[2] && rows[2].innerText) || !/Asleep/.test(rows[5] && rows[5].innerText)) bad('each chapter says built for good, waking up or asleep');
        if (golds() !== 1 || !/Play The Sky Bridges/.test(Q('#tlkd .tlk-main').textContent)) bad('the island card has one gold button: Play');
        fits('#tlkd .kd-card .tlk-main', 'the Play button');
        /* 5. Play opens that game (the same game as everywhere: TLGAME) and closes the Kingdom */
        const opened = []; if (window.TLGAME) TLGAME.open = (id, o) => { opened.push([id, o && o.from]); return true; };
        Q('#tlkd .tlk-main').click(); await sleep(60);
        if (Q('#tlkd') || TLKINGDOM.state()) bad('Play closes My Kingdom');
        if (opened.length !== 1 || opened[0][0] !== 'sky' || opened[0][1] !== 'kingdom') bad('Play opens The Sky Bridges from the Kingdom (got ' + JSON.stringify(opened) + ')');
        if (window.TLGAME) TLGAME.open = KEEP.gopen;
        /* 6. his first visit: Reb Ezra's story, once */
        try { localStorage.removeItem('tlkd-story-TEST-GK9'); } catch (e) {}
        V.first = true; V.fresh = []; TLKINGDOM.open({ from: 'test' });
        if (!(await waitFor(() => TLKINGDOM.state() && TLKINGDOM.state().screen === 'story')) || !/Reb Ezra says/.test(Q('#tlkd .kd-card').innerText) || golds() !== 1) bad('the first visit opens with Reb Ezra\'s story and one gold button');
        else { Q('#tlkd [data-kd="home"]').click(); await sleep(50); TLKINGDOM.close(); TLKINGDOM.open({ from: 'test' }); if (!(await waitFor(() => TLKINGDOM.state() && TLKINGDOM.state().screen === 'home'))) bad('the story shows once, then the Kingdom'); }
        TLKINGDOM.close(); await sleep(50); if (Q('#tlkd')) bad('Close must close My Kingdom');
        /* 7. never for a Kindergarten or Grade 1 boy */
        A.st.grade = 1; if (TLKINGDOM.open({ from: 'test' })) { bad('a Grade 1 boy must not get My Kingdom'); TLKINGDOM.close(); }
      } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 300)); }
      finally { try { TLKINGDOM.close(); } catch (e) {} if (window.TLGAME && KEEP.gopen) TLGAME.open = KEEP.gopen; A.st = KEEP.st; A.view = KEEP.view; SRV.token = KEEP.tok; window.google.script.run = KEEP.run; try { render(); } catch (e) {} }
      return out;
    }, view);
    r.bad.forEach(m => fails.push(at + m));
  }
  if (!fails.length) oks.push('kingdom page: the moment for a fresh mastery, home with the Kingdom light, streak and one gold next step, only live islands named, a misty island asleep, the island card (6 chapters, 20 lanterns), Play opens the game, Reb Ezra\'s story once, no K-1 (1366 and 390 px)');
  return { fails, oks };
}

module.exports = { server, page };
