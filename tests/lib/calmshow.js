/* Calm celebrations (KIT-WISHLIST line 33, kit-2, coordinator sweep 2026-12-01): in a lesson, "FIRST TRY!", the streak banners ("3 IN A ROW!")
   and the coins never land on the question, the reading panel or the orange line. They play in the top bar only, by the money meter,
   smaller, and end in under a second; one at a time (a streak banner and FIRST TRY! never play together). Checked in the REAL lesson
   player as a made-up TEST- boy, at 390 x 844 and 1366 x 768. */
const ID = 'READ.FLU.L05.03';

const run = pg => pg.evaluate(async id => {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), out = { bad: [] };
  if (!window.TLMS || typeof TLMS.win !== 'function') { out.bad.push('the money show (TLMS.win) is not on the page'); return out; }
  window.__csPrev = window.OB_LIVE; window.OB_LIVE = 'test';
  A.overlay = null; A.play = null; A.res = null; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 4; A.view = 'hub'; render();
  await sleep(20); startMission(window.__obWorldOf ? window.__obWorldOf(id) : 'READ', id, 'skill'); await sleep(80);
  if (!(A.view === 'play' && A.play)) { out.bad.push('the lesson did not open'); return out; }
  const work = document.querySelector('#app .ob-card, #app .qcard, #app main') || document.body, wr = work.getBoundingClientRect();
  const watch = async ms => { const t0 = Date.now(); let maxBottom = 0, last = 0, pieces = 0, both = false;
    while (Date.now() - t0 < ms) { const fx = document.getElementById('tlms-fx'), kids = fx ? [...fx.children] : [];
      if (kids.length) { last = Date.now() - t0; pieces = Math.max(pieces, kids.length);
        kids.forEach(k => { const r = k.getBoundingClientRect(); if (r.width && r.height && getComputedStyle(k).opacity !== '0') maxBottom = Math.max(maxBottom, r.bottom); });
        if (kids.some(k => k.classList.contains('tlms-ban')) && kids.some(k => k.classList.contains('first'))) both = true; }
      await sleep(40); }
    return { maxBottom: Math.round(maxBottom), last, pieces, both }; };
  /* a right answer on the first try, tapped in the middle of his work */
  TLMS.miss(); TLMS.win({ x: wr.left + wr.width / 2, y: wr.top + wr.height / 2, first: true });
  out.first = await watch(1600);
  await sleep(300);
  /* the third right answer in a row: the streak banner */
  TLMS.win({ x: wr.left + wr.width / 2, y: wr.top + wr.height / 2, first: true }); await sleep(260);
  TLMS.win({ x: wr.left + wr.width / 2, y: wr.top + wr.height / 2, first: true });
  out.streak = await watch(1800);
  window.OB_LIVE = window.__csPrev; A.play = null; A.res = null; A.overlay = null; A.view = 'hub'; render();
  return out;
}, ID);

module.exports = async function calmShow(pg) {
  const fails = [], oks = [], size = pg.viewportSize();
  for (const [w, h] of [[390, 844], [1366, 768]]) {
    const tag = w < 600 ? '390 px' : '1366 x 768';
    try {
      await pg.setViewportSize({ width: w, height: h });
      const r = await run(pg);
      r.bad.forEach(b => fails.push('Calm celebrations (' + tag + '): ' + b));
      if (r.first && r.streak) {
        [['FIRST TRY!', r.first], ['the 3 IN A ROW! banner', r.streak]].forEach(([what, o]) => {
          if (o.maxBottom > 120) fails.push('Calm celebrations (' + tag + '): ' + what + ' reached ' + o.maxBottom + ' px down the screen; in a lesson it stays in the top bar (120 px)');
          if (o.last > 1100) fails.push('Calm celebrations (' + tag + '): ' + what + ' was still on screen after ' + o.last + ' ms; it ends in under a second');
          if (o.both) fails.push('Calm celebrations (' + tag + '): ' + what + ' played together with another; one at a time');
        });
        if (r.streak.pieces > 6) fails.push('Calm celebrations (' + tag + '): the streak sent ' + r.streak.pieces + ' pieces at once (a coin rain); in a lesson it is one banner in the top bar');
      }
    } catch (e) { fails.push('Calm celebrations (' + tag + ') crashed: ' + String(e && e.stack || e).slice(0, 200)); }
  }
  if (size) await pg.setViewportSize(size);
  if (!fails.length) oks.push('Calm celebrations (KIT-WISHLIST 33): in a lesson FIRST TRY! and the streak banner stay in the top bar, end in under a second, one at a time, no coin rain (390 px and 1366 x 768)');
  return { fails, oks };
};
