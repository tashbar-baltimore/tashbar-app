/* scene3d (src/CoreKitActs.html, KIT-WISHLIST line 4, HoS 2026-11-29): the 3D concept models inside the REAL One Bite player, by tap only, as a TEST- boy.
   Every model and task plays to "mastered": the box (tap every face; unfold it into its net, then find the twin), volume (fill the glass box;
   build a box of v cubes, then Check) and 3D place-value blocks (with trading). One wrong move each where the task has one, and the miss must say
   what to look at. Bad data is refused. No sideways scroll; every control is 44 px or more, and every face of the box is 44 px or more when it faces him.
   Run at 390 px and at 1366 px from tests/lib/core.js. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], seen: {} }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    if (!OBK.types.scene3d) { out.bad.push('scene3d did not join the Activity Kit'); return out; }
    const bad = [{ type: 'scene3d', model: 'ball' }, { type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'spin' }, { type: 'scene3d', model: 'box', l: 6, w: 6, h: 1, task: 'unfold' },
      { type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'unfold', glow: 'bottom' }, { type: 'scene3d', model: 'volume', l: 3, w: 2, v: 7, task: 'make' },
      { type: 'scene3d', model: 'volume', l: 3, w: 2, task: 'fill' }, { type: 'scene3d', model: 'blocks', n: 1000 }, { type: 'scene3d', model: 'blocks', n: 40, start: { o: 25 } }];
    bad.forEach(d => { if (!OBK.err(d, 'E45')) out.bad.push('bad data was not refused: ' + JSON.stringify(d)); });
    const A3 = [{ type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'faces' }, { type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'unfold', glow: 'left' },
      { type: 'scene3d', model: 'volume', l: 4, w: 3, h: 2, task: 'fill' }, { type: 'scene3d', model: 'volume', l: 3, w: 2, v: 18, task: 'make' },
      { type: 'scene3d', model: 'blocks', n: 350, start: { h: 2, t: 15, o: 0 } }, { type: 'scene3d', model: 'blocks', n: 124, brk: true }];
    A3.forEach(d => { const e = OBK.err(d, 'E45'); if (e) out.bad.push('good data was refused: ' + e); });
    const app = document.getElementById('app'), FIX = 'MATH.PV.L03.02', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'B23', pic: '🧊', today: 'Kit test lesson', why: 'Testing the 3D models.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'A box has six ___.', o: ['faces', 'wheels'], a: 'faces' }, order = { type: 'order', steps: ['Cover the floor.', 'Stack the layers.', 'Count the cubes.'] };
    for (let i = 0; i < A3.length; i++) {
      ONE_BITE[FIX] = Object.assign({}, base, { do: [Object.assign({}, A3[i]), Object.assign({}, cloze)], your: [Object.assign({}, A3[(i + 1) % A3.length]), Object.assign({}, order), Object.assign({}, cloze)] });
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
      await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) { out.bad.push('the made-up lesson did not open'); break; }
      let n = 0, last = '', err = '', wrongDone = {};
      while (A.view === 'play' && A.play === p && n++ < 400) {
        const st = p.ob.stage;
        if (st === 'do' || st === 'your') { const k = p.ob.kit, d = k.acts[k.i], key = st + k.i;
          if (key !== last) { last = key; await sleep(20);
            if (d.type === 'scene3d') { const tag = d.model + ':' + (d.task || 'build'); out.seen[tag] = 1;
              if (document.documentElement.scrollWidth > innerWidth + 1) { err = tag + ': scrolls sideways at ' + innerWidth + ' px'; break; }
              const small = [...app.querySelectorAll('.obk button[data-obk]')].filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && Math.min(b.width, b.height) < 44; });
              if (small.length) { err = tag + ': a control is smaller than 44 px (' + small[0].outerHTML.slice(0, 80) + ')'; break; }
              const thin = [...app.querySelectorAll('.s3-face')].filter(el => Math.min(el.offsetWidth, el.offsetHeight) < 44);
              if (thin.length) { err = tag + ': a face of the box is smaller than 44 px'; break; } } }
          const w = d.type === 'scene3d' && !wrongDone[key] && k.s.misses === 0 && !!((d.model === 'box' && d.task === 'unfold' && k.s.step === 'twin') || (d.model === 'volume' && d.task === 'make' && k.s.layers === 1) || (d.model === 'blocks' && OBK.ready(d, k.s) && k.s.h * 100 + k.s.t * 10 + k.s.o !== d.n));
          const before = k.s.misses, a = step(w);
          if (/^no |unknown/.test(a)) { err = st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a; break; }
          if (w) { wrongDone[key] = 1; await sleep(10); if (k.s.misses <= before) { err = d.model + ': the wrong move was not a miss'; break; }
            if (!/look/i.test(k.s.msg || '')) { err = d.model + ': a miss must say what to look at (got "' + k.s.msg + '")'; break; } }
          await sleep(3); continue; }
        if (st !== 'q') { const o = app.querySelector('[data-ob=rpick]:not([disabled])'); if (o) { const q = p.ob.bite.ready[p.ob.ri]; app.querySelector('[data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]').click(); await sleep(3); continue; }
          const go = app.querySelector('.ob-foot .ob-go'); if (!go) { err = st + ': no forward button'; break; } go.click(); await sleep(3); continue; }
        const it = p.items[p.i]; p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
        answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct); await sleep(2); next(); await sleep(2); }
      if (!err && !(A.st.skills[FIX] && A.st.skills[FIX].m)) err = 'the lesson did not reach "mastered" (stage ' + (A.play && A.play.ob && A.play.ob.stage) + ')';
      if (err) out.bad.push('lesson ' + (i + 1) + ': ' + err);
    }
    if (keep) ONE_BITE[FIX] = keep; else delete ONE_BITE[FIX]; window.OB_LIVE = prev;
    A.overlay = null; A.play = null; A.view = 'hub'; render();
    return out;
  }, require('./onebite.js').obkStep.toString()).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 300)], seen: {} }));
  r.bad.forEach(b => fails.push('scene3d: ' + b));
  const missing = ['box:faces', 'box:unfold', 'volume:fill', 'volume:make', 'blocks:build'].filter(k => !r.seen[k]);
  if (missing.length) fails.push('scene3d: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('scene3d (3D models): the box (every face; unfold to its net, find the twin), volume (fill; build v cubes) and 3D blocks with trading play by tap to "mastered"; misses say what to look at; bad data refused');
  return { fails, oks };
};
