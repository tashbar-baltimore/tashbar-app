/* KIT-WISHLIST 33 (calm celebrations): in a lesson, "FIRST TRY!", streak banners and coins play in the top bar only, smaller, and end in
   under a second; nothing lands on the question, the reading panel or the orange line; on a 390 px phone one at a time.
   Starts a real Round 2 lesson as a TEST- boy, plays to a Try it screen, fires right answers through the money show (TLMS.win), and
   watches every celebration piece; restores the page. */
module.exports.page = async function (pg) {
  const fails = [], oks = [], vp = pg.viewportSize(), OB = require('./onebite.js');
  await pg.evaluate(src => { window.__obkStep = (0, eval)('(' + src + ')'); }, OB.obkStep.toString());
  const run = async (w, h) => {
    await pg.setViewportSize({ width: w, height: h });
    return pg.evaluate(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), o = { low: [], long: [], two: false, any: 0 };
      const id = 'READ.VOC.L05.04'; if (!window.ONE_BITE || !ONE_BITE[id] || !window.TLMS || !TLMS.win) return { missing: true };
      const keep = { st: A.st, view: A.view, play: A.play, ov: A.overlay, res: A.res, tok: SRV.token, states: SRV.states };
      try {
        A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-CALM', name: 'Test Kid' }); A.st.grade = 4; A.view = 'hub'; render();
        await sleep(20); startMission(WORLD.READ ? 'READ' : Object.keys(WORLD)[0], id, 'skill'); await sleep(40);
        let g = 0;
        while (g++ < 200 && A.view === 'play' && A.play && A.play.ob && A.play.ob.stage !== 'your') {
          const p = A.play, st = p.ob.stage;
          if (st === 'do' || (st === 'learn' && p.ob.kit)) { window.__obkStep(false); await sleep(5); continue; }
          const opt = document.querySelector('#app [data-ob=rpick]:not([disabled]), #app [data-ob=hpick]:not([disabled]), #app [data-ob=wpick]:not([disabled])');
          if (opt) { const w = p.ob.who; const el = opt.dataset.ob === 'wpick' && w ? (document.querySelector('#app [data-ob=wpick][data-k="' + (+w.a) + '"]') || opt) : opt; el.click(); await sleep(5); continue; }
          const go = document.querySelector('#app .ob-foot .ob-go'); if (!go) break; go.click(); await sleep(5);
        }
        await sleep(200); o.atTry = !!(A.play && A.play.ob && A.play.ob.stage === 'your');
        const head = document.querySelector('#app .ob-head'), hb = head ? head.getBoundingClientRect().bottom : 90;
        const work = [...document.querySelectorAll('#app .qcard, #app .obk, #app .ob-panel, #app .ob-read, #app .ob-now')].map(e => e.getBoundingClientRect()).filter(r => r.width && r.height);
        const fx = () => document.getElementById('tlms-fx'), seen = new Set();
        const watch = setInterval(() => { const f = fx(); if (!f) return; const kids = [...f.children].filter(e => /tlms-(plus|ban|fly)/.test(e.className));
          if (innerWidth <= 640 && kids.filter(e => /tlms-(plus|ban)/.test(e.className)).length > 1) o.two = true;
          kids.forEach(e => { o.any++; const r = e.getBoundingClientRect(); if (!r.width) return;
            const over = work.some(w => r.bottom > w.top + 2 && r.top < w.bottom && r.right > w.left && r.left < w.right);
            if (r.top > hb + 6 || over) o.low.push(e.className + ' at ' + Math.round(r.top) + '-' + Math.round(r.bottom) + ' (top bar ends ' + Math.round(hb) + ')');
            if (!seen.has(e)) { seen.add(e); e.getAnimations().forEach(a => { const d = a.effect && a.effect.getTiming && +a.effect.getTiming().duration; if (d >= 1000) o.long.push(e.className + ' ' + Math.round(d) + ' ms'); }); } }); }, 40);
        const cx = innerWidth / 2, cy = innerHeight * 0.6;
        for (let k = 0; k < 5; k++) { TLMS.win({ unit: 'coin', x: cx, y: cy, first: true }); await sleep(700); }   /* five right answers in a row: FIRST TRY, 3 IN A ROW, 5 STREAK */
        await sleep(1300); clearInterval(watch); const f = fx(); o.left = f ? [...f.children].filter(e => /tlms-(plus|ban)/.test(e.className)).length : 0;
      } catch (e) { o.err = String(e && e.stack || e).slice(0, 300); }
      finally { A.st = keep.st; A.play = keep.play; A.overlay = keep.ov; A.res = keep.res; SRV.token = keep.tok; SRV.states = keep.states; A.view = keep.view; try { render(); } catch (e) {} }
      return o;
    });
  };
  try {
    const ph = await run(390, 844), cb = await run(1366, 768);
    if (ph.missing) oks.push('calm celebrations: lesson or money show not on this page (skipped)');
    else if (ph.err || cb.err) fails.push('calm celebrations crashed: ' + (ph.err || cb.err));
    else if (!ph.atTry || !cb.atTry) fails.push('calm celebrations: the lesson did not reach Try it');
    else {
      [['phone', ph], ['Chromebook', cb]].forEach(([n, r]) => {
        if (!r.any) fails.push('calm celebrations (' + n + '): no celebration showed at all after five right answers');
        if (r.low.length) fails.push('calm celebrations (' + n + '): a celebration landed below the top bar or on his work: ' + r.low.slice(0, 2).join('; '));
        if (r.long.length) fails.push('calm celebrations (' + n + '): a celebration lasted a second or more: ' + r.long.slice(0, 2).join('; '));
        if (r.left) fails.push('calm celebrations (' + n + '): ' + r.left + ' celebration(s) still on screen after they should end'); });
      if (ph.two) fails.push('calm celebrations (phone): two celebrations showed at once (one at a time on a phone)');
      if (!fails.length) oks.push('calm celebrations: in a lesson, FIRST TRY, streak banners and coins stay in the top bar, end in under a second, one at a time on a phone');
    }
  } catch (e) { fails.push('calm celebrations test crashed: ' + String(e).slice(0, 200)); }
  finally { if (vp) await pg.setViewportSize(vp); }
  return { fails, oks };
};
