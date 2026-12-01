/* KIT-WISHLIST 34 (phone: nothing under Check): on a 390 px phone, every tap target of a lesson screen (the card tray, the answer box,
   every slot and card) can sit above the Check bar: scrolled to the bottom, nothing he must tap is hidden under the bar, and a sticky
   card tray rests on top of the bar, not under it. Plays real Round 2 lessons with organizer, storymap and chart screens as a TEST- boy;
   restores the page. */
module.exports.page = async function (pg) {
  const fails = [], oks = [], vp = pg.viewportSize(), OB = require('./onebite.js');
  await pg.evaluate(src => { window.__obkStep = (0, eval)('(' + src + ')'); }, OB.obkStep.toString());
  await pg.setViewportSize({ width: 390, height: 844 });
  let r;
  try {
    r = await pg.evaluate(async (IDS) => {
      const sleep = ms => new Promise(x => setTimeout(x, ms)), o = { bad: [], screens: 0, missing: [] };
      const keep = { st: A.st, view: A.view, play: A.play, ov: A.overlay, res: A.res, tok: SRV.token, states: SRV.states };
      const stuck = () => { const foot = document.querySelector('#app .ob-foot'); if (!foot) return []; const fr = foot.getBoundingClientRect(); if (!fr.height) return [];   /* where the player itself scrolls the new screen */
        return [...document.querySelectorAll('#app .obk *')].filter(el => getComputedStyle(el).position === 'sticky').filter(el => { const b = el.getBoundingClientRect(); return b.height > 0 && b.bottom > fr.top + 2 && b.top < fr.bottom; })
          .map(el => 'sticky ' + String(el.className).split(' ')[0] + ' under the bar (' + Math.round(el.getBoundingClientRect().top) + '-' + Math.round(el.getBoundingClientRect().bottom) + ', bar at ' + Math.round(fr.top) + ')'); };
      const under = () => { const foot = document.querySelector('#app .ob-foot'); if (!foot || getComputedStyle(foot).display === 'none') return [];
        scrollTo(0, document.documentElement.scrollHeight); const fr = foot.getBoundingClientRect(); if (!fr.height) return [];
        return [...document.querySelectorAll('#app .obk [data-obk], #app .obk input, #app .obk textarea')].filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0 && getComputedStyle(el).visibility !== 'hidden' && b.bottom > fr.top + 2 && b.top < fr.bottom; })
          .map(el => (el.className || el.tagName).toString().split(' ')[0] + ' "' + String(el.textContent || el.placeholder || '').trim().slice(0, 18) + '"'); };
      try {
        for (const id of IDS) {
          if (!window.ONE_BITE || !ONE_BITE[id]) { o.missing.push(id); continue; }
          A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-PHONE', name: 'Test Kid' }); A.st.grade = 5; A.view = 'hub'; render();
          await sleep(20); startMission(WORLD.READ ? 'READ' : Object.keys(WORLD)[0], id, 'skill'); await sleep(40);
          let g = 0, last = '';
          while (g++ < 300 && A.view === 'play' && A.play && A.play.ob && A.play.ob.stage !== 'q') {
            const p = A.play, st = p.ob.stage, key = st + ':' + (p.ob.kit ? p.ob.kit.i : '') + ':' + (p.ob.li || 0) + ':' + (p.ob.ws || 0);
            if ((st === 'do' || st === 'your' || (st === 'learn' && p.ob.kit)) && key !== last) { last = key; await sleep(750); o.screens++;
              const u = stuck().concat(under()); if (u.length) o.bad.push(id + ' ' + key + ': ' + u.slice(0, 3).join(', ')); scrollTo(0, 0); }
            if (st === 'do' || st === 'your' || (st === 'learn' && p.ob.kit)) { window.__obkStep(false); await sleep(5); continue; }
            const opt = document.querySelector('#app [data-ob=rpick]:not([disabled]), #app [data-ob=hpick]:not([disabled]), #app [data-ob=wpick]:not([disabled])');
            if (opt) { const w = p.ob.who; const el = opt.dataset.ob === 'wpick' && w ? (document.querySelector('#app [data-ob=wpick][data-k="' + (+w.a) + '"]') || opt) : opt; el.click(); await sleep(5); continue; }
            const go = document.querySelector('#app .ob-foot .ob-go'); if (!go) break; go.click(); await sleep(5);
          }
        }
        /* issue #670: a Show me array picture keeps its rows on a phone */
        { const id = 'READ.VOC.L05.04'; if (window.ONE_BITE && ONE_BITE[id]) {
          A.overlay = null; A.play = null; A.st = loadStudent({ id: 'TEST-PHONE', name: 'Test Kid' }); A.st.grade = 5; A.view = 'hub'; render(); await sleep(20); startMission(WORLD.READ ? 'READ' : Object.keys(WORLD)[0], id, 'skill'); await sleep(40);
          let g = 0; while (g++ < 300 && A.view === 'play' && A.play && A.play.ob && A.play.ob.stage !== 'q') { const p = A.play, st = p.ob.stage;
            if (st === 'do' || st === 'your' || (st === 'learn' && p.ob.kit)) { window.__obkStep(false); await sleep(5); continue; }
            const opt = document.querySelector('#app [data-ob=rpick]:not([disabled]), #app [data-ob=hpick]:not([disabled]), #app [data-ob=wpick]:not([disabled])');
            if (opt) { const w = p.ob.who; const el = opt.dataset.ob === 'wpick' && w ? (document.querySelector('#app [data-ob=wpick][data-k="' + (+w.a) + '"]') || opt) : opt; el.click(); await sleep(5); continue; }
            const go = document.querySelector('#app .ob-foot .ob-go'); if (!go) break; go.click(); await sleep(5); }
          if (A.play && A.play.ob && A.play.ob.stage === 'q') { const it = A.play.items[A.play.i], keepPic = it.pic; it.pic = ['🍪🍪🍪🍪🍪🍪🍪', '🍪🍪🍪🍪🍪🍪🍪', '🍪🍪🍪🍪🍪🍪🍪'].join('\n'); render(); await sleep(150);
            const el = document.querySelector('#app .qcard .tlpic'); if (el) { const cs = getComputedStyle(el), lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.35;
              o.arr = { lines: Math.round(el.getBoundingClientRect().height / lh), fits: el.scrollWidth <= el.clientWidth + 1 }; } it.pic = keepPic; } } }
      } catch (e) { o.err = String(e && e.stack || e).slice(0, 300); }
      finally { A.st = keep.st; A.play = keep.play; A.overlay = keep.ov; A.res = keep.res; SRV.token = keep.tok; SRV.states = keep.states; A.view = keep.view; try { render(); } catch (e) {} }
      return o;
    }, ['READ.VOC.L05.05', 'READ.VOC.L05.03', 'READ.FLU.L06.16', 'READ.FLU.L06.17', 'READ.VOC.L05.07']);
  } catch (e) { fails.push('phone: nothing under Check crashed: ' + String(e).slice(0, 200)); }
  finally { if (vp) await pg.setViewportSize(vp); }
  if (r) {
    if (r.err) fails.push('phone: nothing under Check crashed: ' + r.err);
    else {
      if (!r.screens) oks.push('phone: nothing under Check: no lesson screens found (skipped' + (r.missing.length ? ', missing ' + r.missing.join(' ') : '') + ')');
      else if (r.bad.length) fails.push('phone (390 px): a tap target sits under the Check bar (a sticky tray when the screen opens, or anything when scrolled to the bottom): ' + r.bad.slice(0, 4).join(' | '));
      else oks.push('phone (390 px): on ' + r.screens + ' lesson screens (organizer, storymap, chart), every tap target can sit above the Check bar');
      if (r.arr && (r.arr.lines !== 3 || !r.arr.fits)) fails.push('phone (390 px): a Show me array picture (3 rows of 7) lost its rows (issue #670): ' + r.arr.lines + ' lines, fits ' + r.arr.fits);
      else if (r.arr) oks.push('phone (390 px): a Show me array picture keeps its rows (issue #670)');
    }
  }
  return { fails, oks };
};
