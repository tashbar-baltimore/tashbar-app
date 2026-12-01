/* QUIET MODE (HoS 2026-12-01, issue #469: "That's very sensitive, and it should be on quiet mode"). A lesson with quiet:true in its ONE_BITE
   entry plays with no flying coins, streak banners, confetti, FIRST TRY!, 3 in a row!, sky vault, Olam Haba surge or any other celebration;
   the green check and the "right" sound stay, and the server still pays (display only). Checked in the REAL lesson player as a made-up TEST-
   boy, at 1366 x 768 and 390 x 844:
     1. the Holocaust lesson (SS.JHIST.L08.04) and the Crusades lesson (SS.HIST.L08.01) are quiet (a rewrite that drops quiet:true fails here);
     2. in the Holocaust lesson, three right answers in a row (the real answer path: right sound, money show, sky vault, Olam Haba, store
        add-ons, cheers) plus confetti, a burst and the combo bonus show NOTHING on screen for 1.8 s, the cheer stays calm, the green check shows;
     3. its Done screen is calm: no LEVEL CLEAR!, no stars;
     4. the lesson next to it (SS.JHIST.L08.03, not quiet) still gets the normal show (FIRST TRY!), so this test can see a show when there is one. */
const QUIET = ['SS.JHIST.L08.04', 'SS.HIST.L08.01'], LOUD = 'SS.JHIST.L08.03';

const run = pg => pg.evaluate(async ({ QUIET, LOUD }) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), out = { bad: [] }, bad = m => out.bad.push(m);
  if (typeof window.tlQuiet !== 'function' || !window.OB || typeof OB.quietId !== 'function') { bad('quiet mode (window.tlQuiet, OB.quietId) is not on the page'); return out; }
  QUIET.forEach(id => { if (!(window.ONE_BITE || {})[id]) bad(id + ' has no lesson on the page'); else if (!OB.quietId(id)) bad(id + ' must be a quiet lesson (quiet:true)'); });
  if (OB.quietId(LOUD)) bad(LOUD + ' is not meant to be quiet (the control lesson)');
  const EFFECTS = '#tlms-fx > *, #tlms, #fx > *, .floater, .svx, .hpcoin, .hpcash, .hpbanner, .hpflash, #hpjar, .obm-coin, .ohp, .ohbeam, .ohsay, .oh2c, .oh2t, .oh2link, .oh2ring, .oh2sun, .oh2mote, .oh2pearl, .stpop, .strec, .tlflame';
  const shown = el => { if (!el.getClientRects().length) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && +cs.opacity > 0.05; };
  const LOUDWORDS = /FIRST TRY|IN A ROW|STREAK|ON FIRE|JACKPOT|PAYDAY|YOU EARNED IT|LEVEL CLEAR|PAYCHECK|Unstoppable|Rolling now/i;
  const watch = async ms => { const t0 = Date.now(), seen = {}; let words = '';
    while (Date.now() - t0 < ms) { document.querySelectorAll(EFFECTS).forEach(el => { if (shown(el)) { const k = (el.id ? '#' + el.id : '.' + String(el.className).split(' ')[0]); seen[k] = (seen[k] || 0) + 1; } });
      const m = (document.body.innerText || '').match(LOUDWORDS); if (m) words = m[0]; await sleep(60); }
    return { pieces: Object.keys(seen), words }; };
  const worldOf = id => window.__obWorldOf ? window.__obWorldOf(id) : 'SS';
  const prev = window.OB_LIVE, hpWas = window.HP_FX; window.OB_LIVE = 'test';
  try {
    A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 7; A.view = 'hub'; render(); await sleep(30);
    /* 1-2: the Holocaust lesson, three right answers in a row through the engine's own answer() */
    const id = QUIET[0]; startMission(worldOf(id), id, 'skill'); await sleep(80);
    const p = A.play; if (!(A.view === 'play' && p && p.ob)) { bad(id + ' did not open in the lesson player'); return out; }
    OB.quietSync(); if (!window.tlQuiet()) bad(id + ': tlQuiet() is false while the lesson is open');
    if (!document.body.classList.contains('tl-quiet')) bad(id + ': the page is not in quiet mode (body.tl-quiet) while the lesson is open');
    if (window.HP_FX) bad(id + ': the sky vault and coin jar (HP_FX) are still on');
    const checks = p.items.map((it, i) => i).filter(i => p.items[i].t === 'mc' && p.items[i].correct != null);
    if (checks.length < 3) { bad(id + ': fewer than 3 tap questions to answer'); return out; }
    p.ob.stage = 'q'; let calm = true, check = true;
    const watching = watch(1800);
    for (const i of checks.slice(0, 3)) { p.i = i; p.fb = null; p.sel = null; p.tries = 0; p.cool = 0; p.shownAt = 0; render(); await sleep(20);
      answer(p.items[i].correct); await sleep(30);
      if (!(p.fb && p.fb.ok)) { bad(id + ': the right answer was not taken'); break; }
      if (/fire|unstoppable|rolling|!/i.test(String(p.fb.cheer || ''))) calm = false;
      if (!document.querySelector('#app .opt.right, #app .fb.good')) check = false;
      await sleep(260); }
    try { confetti(); } catch (e) {} try { burst(document.querySelector('#app') || document.body, ['#E0AE4F'], 20); } catch (e) {} try { if (window.tlComboBonus) tlComboBonus(5); } catch (e) {}
    try { TLMS.win({ x: 300, y: 300, first: true }); } catch (e) {}
    const w = await watching;
    if (w.pieces.length) bad(id + ': a celebration showed in quiet mode: ' + w.pieces.join(', '));
    if (w.words) bad(id + ': "' + w.words + '" showed in quiet mode');
    if (!calm) bad(id + ': the cheer was not calm (want "Correct." or the like, never "On fire!")');
    if (!check) bad(id + ': the green check did not show on a right answer');
    /* 3: the Done screen */
    OB.res = { id, bite: ONE_BITE[id], live: true }; A.res = { id, kind: 'skill', outcome: 'mastered', payout: [], stars: 3, right: 3 }; A.view = 'result'; render(); await sleep(60);
    const done = document.querySelector('#app .ob-done');
    if (!done) bad(id + ': no Done screen'); else if (/LEVEL CLEAR/i.test(done.textContent)) bad(id + ': the Done screen says LEVEL CLEAR!');
    if (document.querySelector('#app .ob-stars, #app .ob-party')) bad(id + ': the Done screen shows stars or a party');
    if (!window.tlQuiet()) bad(id + ': quiet mode ended on the Done screen');
    /* 4: the control, a lesson that is not quiet */
    A.view = 'hub'; A.res = null; render(); startMission(worldOf(LOUD), LOUD, 'skill'); await sleep(80); OB.quietSync();
    if (window.tlQuiet() || document.body.classList.contains('tl-quiet')) bad(LOUD + ': quiet mode is on in a lesson that is not quiet');
    if (hpWas && !window.HP_FX) bad(LOUD + ': the home and lesson shows (HP_FX) did not come back after the quiet lesson');
    await sleep(300); TLMS.miss(); TLMS.win({ x: innerWidth / 2, y: innerHeight / 2, first: true });
    const w2 = await watch(900);
    if (!/FIRST TRY/i.test(w2.words) && !w2.pieces.filter(k => k !== '#tlms').length) bad(LOUD + ': no show at all in a normal lesson (this test could not see a show, so it proves nothing)');
  } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 240)); }
  finally { window.OB_LIVE = prev; A.play = null; A.res = null; A.overlay = null; A.view = 'hub'; try { render(); OB.quietSync(); } catch (e) {} }
  return out;
}, { QUIET, LOUD });

module.exports = async function quietMode(pg) {
  const fails = [], oks = [], size = pg.viewportSize();
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const tag = w < 600 ? '390 px' : '1366 x 768';
    try { await pg.setViewportSize({ width: w, height: h }); const r = await run(pg); r.bad.forEach(b => fails.push('Quiet mode (' + tag + '): ' + b)); }
    catch (e) { fails.push('Quiet mode (' + tag + ') crashed: ' + String(e && e.stack || e).slice(0, 200)); }
  }
  if (size) await pg.setViewportSize(size);
  if (!fails.length) oks.push('Quiet mode (issue #469): the Holocaust and Crusades lessons are quiet; 3 right in a row there show no coins, banners, confetti or FIRST TRY!, the cheer stays calm, the green check shows, the Done screen is calm; the lesson next to it still gets its show (1366 x 768 and 390 px)');
  return { fails, oks };
};
