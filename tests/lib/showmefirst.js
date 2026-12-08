/* Show me: question first (KIT-WISHLIST line 32, kit-2, HoS 2026-12-01 coordinator sweep): on a phone (390 x 844) a Show me question that has a
   reading passage shows the question and its answers first, with the passage right under them, and its "How to do it" box waits behind its
   button ("How to do it") instead of filling the screen above the question; tapping the button opens the box. On a Chromebook (1366 x 768)
   nothing changes: the passage stays beside the question and the box is open. Played in the REAL One Bite player as a made-up TEST- boy. */
const OB = require('./onebite.js');
const ID = 'READ.FLU.L05.03';   /* a Round 2 lesson whose Show me questions all have a passage and a "How to do it" box */

async function toShowMe(pg) {
  await pg.evaluate(src => { window.__obkStep = (0, eval)('(' + src + ')'); }, OB.obkStep.toString());
  const opened = await pg.evaluate(async id => {
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    if (!window.ONE_BITE || !ONE_BITE[id]) return 'no lesson ' + id;
    window.__smPrev = window.OB_LIVE; window.OB_LIVE = 'test';
    A.overlay = null; A.play = null; A.res = null; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 4; A.view = 'hub'; render();
    await sleep(20); startMission(window.__obWorldOf ? window.__obWorldOf(id) : 'READ', id, 'skill'); await sleep(40);
    return A.play && A.play.ob ? '' : 'did not open as a lesson';
  }, ID);
  if (opened) return opened;
  for (let guard = 0; guard < 300; guard++) {
    const r = await pg.evaluate(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), p = A.play;
      if (A.view !== 'play' || !p || !p.ob) return 'ended before Show me';
      const st = p.ob.stage;
      if (st === 'q') { const it = p.items[p.i]; return it && it.phase === 'check' ? 'at' : (answer(it.correct), await sleep(3), next(), 'q'); }
      if (st === 'do' || st === 'your' || (st === 'learn' && p.ob.kit)) { window.__obkStep(false); await sleep(5); return 'kit'; }
      const opt = document.querySelector('#app [data-ob=rpick]:not([disabled]), #app [data-ob=hpick]:not([disabled]), #app [data-ob=wpick]:not([disabled])');
      if (opt) { let el = opt; const q = (p.ob.bite.ready || [])[p.ob.ri];
        if (opt.dataset.ob === 'rpick' && q) el = document.querySelector('#app [data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]') || opt;
        if (opt.dataset.ob === 'wpick') { const w = p.ob.who; el = document.querySelector('#app [data-ob=wpick][data-k="' + (w ? +w.a : 0) + '"]') || opt; }
        el.click(); await sleep(5); return 'pick'; }
      const go = document.querySelector('#app .ob-foot .ob-go'); if (!go) return 'stuck'; go.click(); await sleep(5); return 'go';
    });
    if (r === 'at') return '';
    if (r === 'stuck' || /^ended/.test(r)) return r;
  }
  return 'never reached Show me';
}

const look = pg => pg.evaluate(() => {
  const c = document.querySelector('#app .qcard'), ps = document.querySelector('#app .stage.withp > .passage'), h = c && c.querySelector('.how'), b = c && c.querySelector('.ob-peek');
  if (!c || !ps || !h) return { missing: !c ? 'question card' : !ps ? 'passage' : 'How to do it box' };
  const cr = c.getBoundingClientRect(), pr = ps.getBoundingClientRect();
  return { qAbove: cr.top < pr.top, side: Math.abs(cr.top - pr.top) < 40 && cr.left > pr.left, howShown: getComputedStyle(h).display !== 'none', peek: b ? b.innerText.trim() : '', qTop: Math.round(cr.top) };
});

module.exports = async function showMeFirst(pg) {
  const fails = [], oks = [], size = pg.viewportSize();
  try {
    await pg.setViewportSize({ width: 390, height: 844 });
    let e = await toShowMe(pg);
    if (e) fails.push('Show me first (390 px): ' + e);
    else {
      const a = await look(pg);
      if (a.missing) fails.push('Show me first (390 px): no ' + a.missing + ' on the first Show me question of ' + ID);
      else {
        if (!a.qAbove) fails.push('Show me first (390 px): the passage comes before the question; on a phone the question and its answers come first');
        if (a.howShown) fails.push('Show me first (390 px): the "How to do it" box is open above the question; on a phone it waits behind its button');
        if (!/How to do it/.test(a.peek)) fails.push('Show me first (390 px): no "How to do it" button to open the box (got "' + a.peek + '")');
        await pg.evaluate(() => { const b = document.querySelector('#app .qcard .ob-peek'); if (b) b.click(); });
        const o = await look(pg);
        if (!o.howShown) fails.push('Show me first (390 px): tapping "How to do it" did not open the box');
      }
    }
    await pg.setViewportSize({ width: 1366, height: 768 });
    e = await toShowMe(pg);
    if (e) fails.push('Show me first (1366 x 768): ' + e);
    else {
      const d = await look(pg);
      if (d.missing) fails.push('Show me first (1366 x 768): no ' + d.missing);
      else {
        if (!d.side) fails.push('Show me first (1366 x 768): the passage no longer sits beside the question');
        if (!d.howShown) fails.push('Show me first (1366 x 768): the "How to do it" box is folded; on a Chromebook it stays open');
      }
    }
  } catch (x) { fails.push('Show me first crashed: ' + String(x && x.stack || x).slice(0, 200)); }
  await pg.evaluate(() => { try { window.OB_LIVE = window.__smPrev; A.play = null; A.res = null; A.overlay = null; A.view = 'hub'; render(); } catch (e) {} });
  if (size) await pg.setViewportSize(size);
  if (!fails.length) oks.push('Show me first (KIT-WISHLIST 32): on a phone the question and its answers come before the passage and the How to do it box waits behind its button (it opens on tap); on a Chromebook nothing changes');
  return { fails, oks };
};
