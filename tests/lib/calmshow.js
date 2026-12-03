/* Calm celebrations (KIT-WISHLIST line 33, kit-2, coordinator sweep 2026-12-01): in a lesson, "FIRST TRY!", the streak banners ("3 IN A ROW!")
   and the coins never land on the question, the reading panel or the orange line.
   COINS OFF THE LESSON (HoS 2026-12-01, tests/lib/calmcoins.js) made this stricter: in a lesson NOTHING of the show plays on the screen at all
   (no FIRST TRY!, no streak banner, no flying coin, not even in the top bar); the money meter ticks up (+1 in its pile), glows for under a
   second, and the coin sound plays. The show itself moved to the Done screen. Checked in the REAL lesson player as a made-up TEST- boy,
   at 390 x 844 and 1366 x 768. */
const ID = 'READ.FLU.L05.03';

const run = pg => pg.evaluate(async id => {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), out = { bad: [] };
  if (!window.TLMS || typeof TLMS.win !== 'function') { out.bad.push('the money show (TLMS.win) is not on the page'); return out; }
  window.__csPrev = window.OB_LIVE; window.OB_LIVE = 'test';
  A.overlay = null; A.play = null; A.res = null; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 4; A.view = 'hub'; render();
  await sleep(20); startMission(window.__obWorldOf ? window.__obWorldOf(id) : 'READ', id, 'skill'); await sleep(80);
  if (!(A.view === 'play' && A.play)) { out.bad.push('the lesson did not open'); return out; }
  const work = document.querySelector('#app .ob-card, #app .qcard, #app main') || document.body, wr = work.getBoundingClientRect();
  const S0 = SND.coin; let chings = 0; SND.coin = function () { chings++; return S0 && S0.apply(this, arguments); };
  const pile = () => TLMS.state.coins + TLMS.state.stars;
  const watch = async (ms, p0, c0) => { const t0 = Date.now(); let maxBottom = 0, last = 0, pieces = 0, both = false, glowFor = 0, words = '';
    while (Date.now() - t0 < ms) { const fx = document.getElementById('tlms-fx'), kids = fx ? [...fx.children] : [];
      const m = document.getElementById('tlms'); if (m && m.classList.contains('glow') && m.getAnimations().length) glowFor = Date.now() - t0;
      const w = (document.body.innerText || '').match(/FIRST TRY|IN A ROW|STREAK!|KEEP IT GOING/); if (w) words = w[0];
      if (kids.length) { last = Date.now() - t0; pieces = Math.max(pieces, kids.length);
        kids.forEach(k => { const r = k.getBoundingClientRect(); if (r.width && r.height && getComputedStyle(k).opacity !== '0') maxBottom = Math.max(maxBottom, r.bottom); });
        if (kids.some(k => k.classList.contains('tlms-ban')) && kids.some(k => k.classList.contains('first'))) both = true; }
      await sleep(40); }
    return { maxBottom: Math.round(maxBottom), last, pieces, both, glowFor, words, up: TLMS.state.coins + TLMS.state.stars - p0, ching: chings - c0 }; };
  /* a right answer on the first try, tapped in the middle of his work */
  let p0 = pile(), c0 = chings; TLMS.miss(); TLMS.win({ x: wr.left + wr.width / 2, y: wr.top + wr.height / 2, first: true });
  out.first = await watch(1600, p0, c0);
  await sleep(300);
  /* the third right answer in a row: the streak banner */
  p0 = pile(); c0 = chings; TLMS.win({ x: wr.left + wr.width / 2, y: wr.top + wr.height / 2, first: true }); await sleep(260);
  TLMS.win({ x: wr.left + wr.width / 2, y: wr.top + wr.height / 2, first: true });
  out.streak = await watch(1800, p0, c0);
  SND.coin = S0; window.OB_LIVE = window.__csPrev; A.play = null; A.res = null; A.overlay = null; A.view = 'hub'; render();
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
        [['a first-try right answer', r.first], ['the third right answer in a row', r.streak]].forEach(([what, o]) => {
          if (o.pieces) fails.push('Calm celebrations (' + tag + '): ' + what + ' put ' + o.pieces + ' show piece(s) on the screen (lowest ' + o.maxBottom + ' px); in a lesson nothing of the show plays, only the money meter');
          if (o.words) fails.push('Calm celebrations (' + tag + '): ' + what + ' showed "' + o.words + '"; in a lesson those words wait for Done');
          if (o.up < 1) fails.push('Calm celebrations (' + tag + '): ' + what + ' did not add to the money meter\'s pile');
          if (!o.ching) fails.push('Calm celebrations (' + tag + '): ' + what + ' played no coin sound (the ching stays)');
          if (o.glowFor > 1100) fails.push('Calm celebrations (' + tag + '): the money meter was still glowing after ' + o.glowFor + ' ms; it is a short glow');
        });
      }
    } catch (e) { fails.push('Calm celebrations (' + tag + ') crashed: ' + String(e && e.stack || e).slice(0, 200)); }
  }
  if (size) await pg.setViewportSize(size);
  if (!fails.length) oks.push('Calm celebrations (KIT-WISHLIST 33, coins off the lesson): in a lesson a first-try answer and a 3-in-a-row put nothing on the screen, no FIRST TRY! or streak words; the meter goes up, glows under a second, and the ching plays (390 px and 1366 x 768)');
  return { fails, oks };
};
