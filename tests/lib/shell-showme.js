/* KIT-WISHLIST 32 (Show me: question first): on a 390 px phone, a lesson's Show me screen shows the question and its answers first;
   the "How to do it" box waits behind a quiet kit button ("How to do it", after the answers) and opens when he taps it, or by itself
   after a second miss in Show me. On a Chromebook the box stays open as before. Plays a real Round 2 lesson as a TEST- boy; restores the page. */
module.exports.page = async function (pg) {
  const fails = [], oks = [], OB = require('./onebite.js');
  const vp = pg.viewportSize();
  await pg.evaluate(src => { window.__obkStep = (0, eval)('(' + src + ')'); }, OB.obkStep.toString());
  const run = async (w, h) => {
    await pg.setViewportSize({ width: w, height: h });
    return pg.evaluate(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), o = {};
      const id = 'READ.VOC.L05.04'; if (!window.ONE_BITE || !ONE_BITE[id]) return { missing: true };
      const keep = { st: A.st, view: A.view, play: A.play, ov: A.overlay, res: A.res, tok: SRV.token, states: SRV.states };
      try {
        A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-SHOWME', name: 'Test Kid' }); A.st.grade = 4; A.view = 'hub'; render();
        await sleep(20); startMission(WORLD.READ ? 'READ' : Object.keys(WORLD)[0], id, 'skill'); await sleep(40);
        let g = 0;
        while (g++ < 200 && A.view === 'play' && A.play && A.play.ob && A.play.ob.stage !== 'q') {
          const p = A.play, st = p.ob.stage;
          if (st === 'do' || st === 'your' || (st === 'learn' && p.ob.kit)) { window.__obkStep(false); await sleep(5); continue; }
          const opt = document.querySelector('#app [data-ob=rpick]:not([disabled]), #app [data-ob=hpick]:not([disabled]), #app [data-ob=wpick]:not([disabled])');
          if (opt) { const w = p.ob.who; const el = opt.dataset.ob === 'wpick' && w ? (document.querySelector('#app [data-ob=wpick][data-k="' + (+w.a) + '"]') || opt) : opt; el.click(); await sleep(5); continue; }
          const go = document.querySelector('#app .ob-foot .ob-go'); if (!go) break; go.click(); await sleep(5);
        }
        await sleep(250);
        const card = document.querySelector('#app .qcard'), how = card && card.querySelector('.how'), peek = card && card.querySelector('[data-ob=peek].ob-ppeek');
        const vis = el => !!el && getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().height > 0;
        const q = card && card.querySelector('.qtext'), opts = card && card.querySelector('.opts');
        o.atQ = !!(A.play && A.play.ob && A.play.ob.stage === 'q'); o.howVis = vis(how); o.peekVis = vis(peek);
        o.peekKit = !!(peek && peek.classList.contains('tlk') && peek.classList.contains('tlk-quiet'));
        o.peekTall = peek && vis(peek) ? Math.round(peek.getBoundingClientRect().height) : 0;
        o.qFirst = !!(q && opts && q.getBoundingClientRect().top < opts.getBoundingClientRect().top && (!how || !vis(how) || how.getBoundingClientRect().top > opts.getBoundingClientRect().top));
        o.peekAfter = !!(peek && opts && (peek.compareDocumentPosition(opts) & Node.DOCUMENT_POSITION_PRECEDING));
        if (peek && vis(peek)) { peek.click(); await sleep(60); o.openedVis = vis(card.querySelector('.how')); }
        /* two misses in Show me: the box opens by itself */
        const p = A.play; p.items.forEach((x, k) => { if (x && x.phase === 'check' && k < p.i) p.results[k] = { ok: false }; });
        const ci = p.items.findIndex(x => x && x.phase === 'check'); if (ci >= 0) { p.results[ci] = { ok: false }; p.results[ci + 1] = { ok: false }; p.i = Math.min(p.items.length - 1, ci + 2); p.fb = null; }
        render(); await sleep(250);
        const c2 = document.querySelector('#app .qcard'); o.after2 = vis(c2 && c2.querySelector('.how'));
      } catch (e) { o.err = String(e && e.stack || e).slice(0, 300); }
      finally { A.st = keep.st; A.play = keep.play; A.overlay = keep.ov; A.res = keep.res; SRV.token = keep.tok; SRV.states = keep.states; A.view = keep.view; try { render(); } catch (e) {} }
      return o;
    });
  };
  try {
    const ph = await run(390, 844), cb = await run(1366, 768);
    if (ph.missing) oks.push('Show me question first: lesson READ.VOC.L05.04 not on this page (skipped)');
    else if (ph.err || cb.err) fails.push('Show me question first crashed: ' + (ph.err || cb.err));
    else {
      if (!ph.atQ) fails.push('Show me question first: the lesson did not reach Show me');
      else {
        if (ph.howVis || !ph.peekVis || !ph.qFirst) fails.push('Show me on a phone: the question and its answers must come first, with How to do it behind its button (box shown ' + ph.howVis + ', button ' + ph.peekVis + ', question first ' + ph.qFirst + ')');
        if (!ph.peekKit || ph.peekTall < 44 || !ph.peekAfter) fails.push('Show me on a phone: the How to do it button must be a quiet kit button, 44 px or more, after the answers');
        if (!ph.openedVis) fails.push('Show me on a phone: tapping How to do it must open the box');
        if (!ph.after2) fails.push('Show me on a phone: after a second miss the How to do it box must open by itself');
        if (!cb.howVis || cb.peekVis) fails.push('Show me on a Chromebook: the How to do it box must stay open, with no extra button');
        if (!fails.length) oks.push('Show me on a phone: question and answers first, How to do it behind a quiet kit button (opens on tap or after a second miss); a Chromebook keeps the box open');
      }
    }
  } catch (e) { fails.push('Show me question first test crashed: ' + String(e).slice(0, 200)); }
  finally { if (vp) await pg.setViewportSize(vp); }
  return { fails, oks };
};
