/* scene3d (src/CoreKitActs.html, KIT-WISHLIST line 4, HoS 2026-11-29): the 3D concept models inside the REAL One Bite player, by tap only, as a TEST- boy.
   Every model and task plays to "mastered": the box (a face, then its twin; unfold to the net, then the twin of the glowing face), volume (build v cubes,
   then Check) and 3D place-value blocks (trade, break). Wrong moves are misses whose message says what to look at; two misses show the answer with a
   matching picture and note. Bad data is refused (equal sides, a start that is already the answer...). The arrows and a drag turn the model, and a drag
   is never taken as a tap. No sideways scroll; every control is 44 px or more and, on a Chromebook, above the Check bar without scrolling; every face is
   44 px or more. Run at 390 px and at 1366 x 768 from tests/lib/core.js. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], seen: {}, did: {} }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    if (!OBK.types.scene3d) { out.bad.push('scene3d did not join the Activity Kit'); return out; }
    const bad = [{ type: 'scene3d', model: 'ball' }, { type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'spin' }, { type: 'scene3d', model: 'box', l: 6, w: 5, h: 1, task: 'unfold' },
      { type: 'scene3d', model: 'box', l: 3, w: 3, h: 3, task: 'faces' }, { type: 'scene3d', model: 'box', l: 4, w: 4, h: 2, task: 'unfold' },
      { type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'unfold', glow: 'bottom' }, { type: 'scene3d', model: 'volume', l: 3, w: 2, v: 7, task: 'make' },
      { type: 'scene3d', model: 'volume', l: 3, w: 2, h: 2, task: 'fill' }, { type: 'scene3d', model: 'volume', l: 2, w: 1, v: 14, task: 'make' },
      { type: 'scene3d', model: 'blocks', n: 1000 }, { type: 'scene3d', model: 'blocks', n: 40, start: { o: 25 } }, { type: 'scene3d', model: 'blocks', n: 243, start: { h: 2, t: 4, o: 3 } }];
    bad.forEach(d => { if (!OBK.err(d, 'E45')) out.bad.push('bad data was not refused: ' + JSON.stringify(d)); });
    const A3 = [{ type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'faces' }, { type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'unfold', glow: 'left' },
      { type: 'scene3d', model: 'volume', l: 3, w: 2, v: 18, task: 'make' }, { type: 'scene3d', model: 'blocks', n: 350, start: { h: 2, t: 15, o: 0 } },
      { type: 'scene3d', model: 'blocks', n: 124, start: { h: 1, t: 3, o: 0 }, brk: true }, { type: 'scene3d', model: 'volume', l: 4, w: 1, v: 4, task: 'make' }];
    A3.forEach(d => { const e = OBK.err(d, 'E45'); if (e) out.bad.push('good data was refused: ' + e); });
    const app = document.getElementById('app'), FIX = 'MATH.PV.L03.02', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'B23', pic: '🧊', today: 'Kit test lesson', why: 'Testing the 3D models.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'A box has six ___.', o: ['faces', 'wheels'], a: 'faces' }, order = { type: 'order', steps: ['Cover the floor.', 'Stack the layers.', 'Count the cubes.'] };
    const camT = () => { const c = app.querySelector('.s3-cam'); return c ? c.style.transform : ''; };
    for (let i = 0; i < A3.length; i++) {
      ONE_BITE[FIX] = Object.assign({}, base, { do: [Object.assign({}, A3[i]), Object.assign({}, cloze)], your: [Object.assign({}, A3[(i + 1) % A3.length]), Object.assign({}, order), Object.assign({}, cloze)] });
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
      await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) { out.bad.push('the made-up lesson did not open'); break; }
      let n = 0, last = '', err = '';
      const wrongs = {};
      while (A.view === 'play' && A.play === p && n++ < 400) {
        const st = p.ob.stage;
        if (st === 'do' || st === 'your') { const k = p.ob.kit, d = k.acts[k.i], key = st + k.i;
          if (key !== last) { last = key; await sleep(30);
            if (d.type === 'scene3d') { const tag = d.model + ':' + (d.task || 'build'); out.seen[tag] = 1;
              if (document.documentElement.scrollWidth > innerWidth + 1) { err = tag + ': scrolls sideways at ' + innerWidth + ' px'; break; }
              const ctl = [...app.querySelectorAll('.obk button[data-obk]')].filter(el => el.getBoundingClientRect().width > 0);
              const small = ctl.filter(el => { const b = el.getBoundingClientRect(); return Math.min(b.width, b.height) < 44; });
              if (small.length) { err = tag + ': a control is smaller than 44 px (' + small[0].outerHTML.slice(0, 80) + ')'; break; }
              const foot = app.querySelector('.ob-foot'), ft = foot ? foot.getBoundingClientRect().top : innerHeight;
              if (innerWidth > 1000) { const under = ctl.filter(el => el.getBoundingClientRect().bottom > ft + 1); if (under.length) { err = tag + ': a control is hidden under the Check bar (' + under[0].outerHTML.slice(0, 60) + ')'; break; } }
              const tu = [...app.querySelectorAll('[data-obk=turn]')].map(el => el.getBoundingClientRect());
              if (tu.some((a, x) => tu.some((b, y) => x < y && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom))) { err = tag + ': the turn arrows overlap'; break; }
              const thin = [...app.querySelectorAll('.s3-face')].filter(el => Math.min(el.offsetWidth, el.offsetHeight) < 44);
              if (thin.length) { err = tag + ': a face of the box is smaller than 44 px'; break; }
              /* the arrows turn it, and a drag turns it without counting as a tap */
              if (!out.did.turn) { const t0 = camT(); app.querySelector('[data-obk=turn][data-k=r]').click(); await sleep(60); if (camT() === t0) { err = tag + ': the right arrow did not turn the model'; break; } out.did.turn = 1; }
              if (!out.did.drag && d.model === 'box') { const stg = app.querySelector('[data-s3-stage]'), f = app.querySelector('.s3-face'), b = stg.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, ry0 = k.s.ry, m0 = k.s.misses, lit0 = JSON.stringify(k.s.lit) + k.s.sel;
                const ev = (t, dx) => stg.dispatchEvent(new PointerEvent(t, { clientX: x + dx, clientY: y, bubbles: true, pointerId: 9, isPrimary: true }));
                ev('pointerdown', 0); ev('pointermove', 30); ev('pointermove', 80); ev('pointerup', 80); f.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: x + 80, clientY: y })); await sleep(30);
                if (k.s.ry === ry0) { err = tag + ': dragging did not turn the box'; break; }
                if (k.s.misses !== m0 || JSON.stringify(k.s.lit) + k.s.sel !== lit0) { err = tag + ': a drag was taken as a tap on a face'; break; } out.did.drag = 1; } } }
          /* a ten is broken once where brk is on */
          if (d.type === 'scene3d' && d.brk && !k.s.broke && k.s.t > 0 && k.s.o <= 9) { k.s.broke = 1; const o0 = k.s.o; const bt = app.querySelector('[data-obk=break][data-k=t]'); if (!bt) { err = 'blocks: no Break a ten button'; break; } bt.click(); await sleep(10);
            if (k.s.o !== o0 + 10) { err = 'blocks: Break a ten did not make 10 ones'; break; } out.did.brk = 1; continue; }
          /* wrong moves: one for the box tasks and blocks; two for volume in "do", so the answer is shown */
          const want = d.type !== 'scene3d' ? 0 : d.model === 'volume' && st === 'do' ? 2 : 1;
          const can = d.type === 'scene3d' && !k.s.over && !!((d.model === 'box' && d.task === 'faces' && k.s.sel) || (d.model === 'box' && d.task === 'unfold' && k.s.step === 'twin') ||
            (d.model === 'volume' && k.s.layers >= 1 && !k.s.rows && k.s.layers * d.l * d.w !== d.v) || (d.model === 'blocks' && OBK.ready(d, k.s) && (k.s.h * 100 + k.s.t * 10 + k.s.o !== d.n || k.s.o >= 10 || k.s.t >= 10)));
          const w = can && (wrongs[key] || 0) < want;
          const s0 = k.s, before = s0.misses, cb = app.querySelector('.ob-foot [data-obk=check]'), a = w && before > 0 && cb ? (cb.click(), 'check') : step(w);   /* obkStep makes only the first wrong move; the second is a plain Check */
          if (/^no |unknown/.test(a)) { err = st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a; break; }
          if (w) { wrongs[key] = (wrongs[key] || 0) + 1; await sleep(10);
            if (s0.misses <= before) { err = d.model + ': the wrong move was not a miss'; break; }
            if (s0.solved) { out.did.solved = 1; const note = (app.querySelector('.s3-note') || {}).textContent || '';
              if (d.model === 'volume' && (s0.layers * d.l * d.w !== d.v || note.indexOf(String(d.v)) < 0)) { err = 'volume: after two misses the picture or note does not show ' + d.v + ' cubes (note "' + note + '")'; break; } }
            else if (!/look/i.test(s0.msg || '')) { err = d.model + ': a miss must say what to look at (got "' + s0.msg + '")'; break; }
            if (/trade/.test(s0.msg || '')) out.did.trade = 1; }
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
  }, require('./onebite.js').obkStep.toString()).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 300)], seen: {}, did: {} }));
  r.bad.forEach(b => fails.push('scene3d: ' + b));
  const missing = ['box:faces', 'box:unfold', 'volume:make', 'blocks:build'].filter(k => !r.seen[k]).concat(['turn', 'drag', 'brk', 'trade', 'solved'].filter(k => !r.did[k]).map(k => 'the ' + k + ' check'));
  if (missing.length) fails.push('scene3d: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('scene3d (3D models): the box (face and twin; unfold to its net, find the twin), volume (build v cubes) and 3D blocks (trade, break) play by tap to "mastered"; arrows and drag turn it; misses say what to look at; two misses show the answer; bad data refused');
  return { fails, oks };
};
