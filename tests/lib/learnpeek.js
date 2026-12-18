/* A long learn card never hides its end under the Next bar (HoS 2026-12-18: "fix the lesson screens ... definitely do that").
   At 1366 x 768 the chain card of SS.JHIST.L08.01 (learn card 2) opens with step 4 under the Next bar. The first Next scrolls the
   hidden part into view (the card's end sits above the bar) and stays on the card; the second Next moves on. When the card fits
   (a tall screen), one Next moves on, as before. Played in the REAL One Bite player as a made-up TEST- boy. */
const ID = 'SS.JHIST.L08.01', LI = 1;

const open = pg => pg.evaluate(async ([id, li]) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  if (!window.ONE_BITE || !ONE_BITE[id]) return 'no lesson ' + id;
  const c = ((ONE_BITE[id].learn) || [])[li]; if (!c || !c.m || c.act || c.who) return 'learn card ' + (li + 1) + ' of ' + id + ' is no longer a plain card; pick another long card';
  window.__lpPrev = window.OB_LIVE; window.OB_LIVE = 'test';
  A.overlay = null; A.play = null; A.res = null; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 7; A.view = 'hub'; render();
  await sleep(20); startMission(window.__obWorldOf ? window.__obWorldOf(id) : 'SS', id, 'skill'); await sleep(40);
  const p = A.play; if (!p || !p.ob) return 'did not open as a lesson';
  p.ob.stage = 'learn'; p.ob.li = li; p.ob.kit = null; p.ob.who = null; p.ob.wsel = null; p.ob.peeked = null; render(); scrollTo(0, 0); await sleep(60);
  return '';
}, [ID, LI]);

const look = pg => pg.evaluate(() => { const c = document.querySelector('#app .ob-cardnew'), f = document.querySelector('#app .ob-foot');
  return { li: A.play && A.play.ob ? A.play.ob.li : -1, stage: A.play && A.play.ob ? A.play.ob.stage : '', end: c ? c.getBoundingClientRect().bottom : -1, bar: f ? f.getBoundingClientRect().top : -1 }; });
const tapNext = pg => pg.evaluate(async () => { const g = document.querySelector('#app .ob-foot .ob-go'); if (!g) return false; g.click(); await new Promise(r => setTimeout(r, 700)); return true; });

module.exports = async function learnPeek(pg) {
  const fails = [], oks = [], size = pg.viewportSize(), T = 'Long learn card (1366 x 768): ';
  try {
    await pg.setViewportSize({ width: 1366, height: 768 });
    let e = await open(pg);
    if (e) fails.push(T + e);
    else {
      const a = await look(pg);
      if (!(a.end > a.bar + 8)) fails.push(T + 'the chain card now fits the screen, so this check sees nothing; pick a longer card');
      else {
        if (!await tapNext(pg)) fails.push(T + 'no Next button');
        const b = await look(pg);
        if (b.li !== LI || b.stage !== 'learn') fails.push(T + 'the first Next moved on while the end of the card was still under the Next bar');
        else if (b.end > b.bar + 2) fails.push(T + 'after the first Next the end of the card is still under the Next bar (' + Math.round(b.end) + ' > ' + Math.round(b.bar) + ')');
        await tapNext(pg);
        const c = await look(pg);
        if (c.li === LI && c.stage === 'learn') fails.push(T + 'the second Next did not move on');
      }
    }
    await pg.setViewportSize({ width: 1366, height: 1500 });
    e = await open(pg);
    if (e) fails.push('Long learn card (tall screen): ' + e);
    else { await tapNext(pg); const d = await look(pg); if (d.li === LI && d.stage === 'learn') fails.push('Long learn card (tall screen): the card fits, yet Next did not move on at the first tap'); }
  } catch (x) { fails.push('Long learn card crashed: ' + String(x && x.stack || x).slice(0, 200)); }
  await pg.evaluate(() => { try { window.OB_LIVE = window.__lpPrev; A.play = null; A.res = null; A.overlay = null; A.view = 'hub'; render(); } catch (e) {} });
  if (size) await pg.setViewportSize(size);
  if (!fails.length) oks.push('Long learn card: when its end is under the Next bar, the first Next shows it and the second moves on; a card that fits moves on at once');
  return { fails, oks };
};
