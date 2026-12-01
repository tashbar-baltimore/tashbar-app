/* Phone: the Try it "How to do it" box waits behind its button (KIT-WISHLIST line 34, part 1, kit-2, 2026-12-01): on a 390 x 844 phone the
   box on a Try it screen is folded behind a "How to do it" button, so the work and its cards rise toward the top; one tap opens it, and a
   slip opens it too. On a Chromebook (1366 x 768) the box shows as before. Played in the REAL One Bite player as a made-up TEST- boy. */
const OB = require('./onebite.js');
const ID = 'READ.FLU.L05.03';

async function toTryIt(pg) {
  await pg.evaluate(src => { window.__obkStep = (0, eval)('(' + src + ')'); }, OB.obkStep.toString());
  const opened = await pg.evaluate(async id => {
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    if (!window.ONE_BITE || !ONE_BITE[id]) return 'no lesson ' + id;
    window.__hfPrev = window.OB_LIVE; window.OB_LIVE = 'test';
    A.overlay = null; A.play = null; A.res = null; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 4; A.view = 'hub'; render();
    await sleep(20); startMission(window.__obWorldOf ? window.__obWorldOf(id) : 'READ', id, 'skill'); await sleep(40);
    return A.play && A.play.ob ? '' : 'did not open as a lesson';
  }, ID);
  if (opened) return opened;
  for (let guard = 0; guard < 200; guard++) {
    const r = await pg.evaluate(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), p = A.play;
      if (A.view !== 'play' || !p || !p.ob) return 'ended before a Try it with a How to do it box';
      const st = p.ob.stage;
      if (/^(do|your)$/.test(st) && document.querySelector('#app .obk-how')) return 'at';
      if (st === 'do' || st === 'your' || (st === 'learn' && p.ob.kit)) { window.__obkStep(false); await sleep(5); return 'kit'; }
      if (st === 'q') return 'reached Show me first';
      const opt = document.querySelector('#app [data-ob=rpick]:not([disabled]), #app [data-ob=hpick]:not([disabled]), #app [data-ob=wpick]:not([disabled])');
      if (opt) { let el = opt; if (opt.dataset.ob === 'wpick') { const w = p.ob.who; el = document.querySelector('#app [data-ob=wpick][data-k="' + (w ? +w.a : 0) + '"]') || opt; }
        el.click(); await sleep(5); return 'pick'; }
      const go = document.querySelector('#app .ob-foot .ob-go'); if (!go) return 'stuck'; go.click(); await sleep(5); return 'go';
    });
    if (r === 'at') return '';
    if (/^(stuck|ended|reached)/.test(r)) return r;
  }
  return 'never reached a Try it';
}

const look = pg => pg.evaluate(() => { const h = document.querySelector('#app .obk-how'), b = document.querySelector('#app .ob-hpeek');
  return { howShown: !!(h && getComputedStyle(h).display !== 'none'), btnShown: !!(b && getComputedStyle(b).display !== 'none') }; });

module.exports = async function howFold(pg) {
  const fails = [], oks = [], size = pg.viewportSize();
  try {
    await pg.setViewportSize({ width: 390, height: 844 });
    let e = await toTryIt(pg);
    if (e) fails.push('Phone How to do it fold (390 px): ' + e);
    else {
      const a = await look(pg);
      if (a.howShown) fails.push('Phone How to do it fold (390 px): the Try it How to do it box is open on a phone; it waits behind its button');
      if (!a.btnShown) fails.push('Phone How to do it fold (390 px): no "How to do it" button on the Try it screen');
      await pg.evaluate(() => { const b = document.querySelector('#app .ob-hpeek'); if (b) b.click(); });
      const o = await look(pg);
      if (!o.howShown) fails.push('Phone How to do it fold (390 px): tapping "How to do it" did not open the box');
    }
    await pg.setViewportSize({ width: 1366, height: 768 });
    e = await toTryIt(pg);
    if (e) fails.push('Phone How to do it fold (1366 x 768): ' + e);
    else { const d = await look(pg); if (!d.howShown || d.btnShown) fails.push('Phone How to do it fold (1366 x 768): on a Chromebook the box shows as before, with no fold button'); }
  } catch (x) { fails.push('Phone How to do it fold crashed: ' + String(x && x.stack || x).slice(0, 200)); }
  await pg.evaluate(() => { try { window.OB_LIVE = window.__hfPrev; A.play = null; A.res = null; A.overlay = null; A.view = 'hub'; render(); } catch (e) {} });
  if (size) await pg.setViewportSize(size);
  if (!fails.length) oks.push('Phone How to do it fold (KIT-WISHLIST 34, part 1): on a phone the Try it How to do it box waits behind its button and opens on tap; a Chromebook shows it as before');
  return { fails, oks };
};
