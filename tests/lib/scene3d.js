/* scene3d (src/CoreKitActs.html, KIT-WISHLIST line 4, HoS 2026-11-29): the 3D concept models inside the REAL One Bite player, by tap only, as a TEST- boy.
   Every model and task plays to "mastered": the box (a face, then its twin; unfold to the net, then the twin of the glowing face), volume (build v cubes,
   then Check) and 3D place-value blocks (trade, break). Wrong moves are misses whose message says what to look at; two misses show the answer with a
   matching picture and note. Bad data is refused (equal sides, a start that is already the answer...). The arrows and a drag turn the model, and a drag
   is never taken as a tap; the advice after a miss stays while he turns (box, volume, blocks). No sideways scroll; every control is 44 px or more and above the Check bar
   (on a Chromebook without scrolling; on a phone once he scrolls to the bottom); every face, turned toward him, is 44 px or more on screen and is the thing under his finger; Enter on a face works
   and keeps focus; a right number that still needs a trade is a nudge, not a miss; with reduce-motion the box opens with no animation. Run at 390 px and at 1366 x 768 from tests/lib/core.js. */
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
      { type: 'scene3d', model: 'blocks', n: 1000 }, { type: 'scene3d', model: 'blocks', n: 40, start: { o: 25 } }, { type: 'scene3d', model: 'blocks', n: 243, start: { h: 2, t: 4, o: 3 } },
      { type: 'scene3d', model: 'volume', l: 3, w: 2, v: 6, task: 'make' }, { type: 'scene3d', model: 'volume', l: 1, w: 1, v: 3, task: 'make' }, { type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'unfold', glow: 'constructor' },
      { type: 'scene3d', model: 'box', l: 4, w: 2, h: 3, task: 'unfold' }, { type: 'scene3d', model: 'box', l: 5, w: 2, h: 3, task: 'unfold' }];
    bad.forEach(d => { if (!OBK.err(d, 'E45')) out.bad.push('bad data was not refused: ' + JSON.stringify(d)); });
    const A3 = [{ type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'faces' }, { type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'unfold', glow: 'left' },
      { type: 'scene3d', model: 'volume', l: 3, w: 2, v: 18, task: 'make' }, { type: 'scene3d', model: 'blocks', n: 350, start: { h: 2, t: 15, o: 0 } },
      { type: 'scene3d', model: 'blocks', n: 124, start: { h: 1, t: 3, o: 0 }, brk: true }, { type: 'scene3d', model: 'volume', l: 4, w: 1, v: 8, task: 'make' }, { type: 'scene3d', model: 'box', l: 5, w: 3, h: 2, task: 'unfold', glow: 'top' },
      { type: 'scene3d', model: 'blocks', n: 243, start: { h: 1, t: 13, o: 3 } }];
    A3.forEach(d => { const e = OBK.err(d, 'E45'); if (e) out.bad.push('good data was refused: ' + e); });
    /* controls hidden under the Check bar: on a Chromebook nothing may need scrolling; on a phone (the page scrolls) every control must come
       above the Check bar when he scrolls to the bottom. Returns the hidden ones and leaves the page at the top. */
    const hiddenUnder = (els) => { const phone = innerWidth < 600; if (phone) scrollTo(0, document.documentElement.scrollHeight);
      const ft = (document.querySelector('#app .ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
      const bad = els.filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && b.bottom > ft + 1; }); if (phone) scrollTo(0, 0); return bad; };
    const app = document.getElementById('app'), FIX = 'MATH.PV.L03.02', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'B23', pic: '🧊', today: 'Kit test lesson', why: 'Testing the 3D models.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'A box has six ___.', o: ['faces', 'wheels'], a: 'faces' }, order = { type: 'order', steps: ['Cover the floor.', 'Stack the layers.', 'Count the cubes.'] };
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
          if (key !== last) { last = key; await sleep(d.type === 'scene3d' ? 360 : 30);   /* the stage settles its fit (a slow machine: wait up to 1.5 s more) */
            if (d.type === 'scene3d') for (let w = 0; w < 10; w++) { const ft0 = (app.querySelector('.ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
              if (!hiddenUnder([...app.querySelectorAll('.obk button[data-obk]')]).length) break; await sleep(150); }
            if (d.type === 'scene3d') { const tag = d.model + ':' + (d.task || 'build'); out.seen[tag] = 1;
              if (document.documentElement.scrollWidth > innerWidth + 1) { err = tag + ': scrolls sideways at ' + innerWidth + ' px'; break; }
              const ctl = [...app.querySelectorAll('.obk button[data-obk]')].filter(el => el.getBoundingClientRect().width > 0);
              const small = ctl.filter(el => { const b = el.getBoundingClientRect(); return Math.min(b.width, b.height) < 44; });
              if (small.length) { err = tag + ': a control is smaller than 44 px (' + small[0].outerHTML.slice(0, 80) + ')'; break; }
              const foot = app.querySelector('.ob-foot'), ft = foot ? foot.getBoundingClientRect().top : innerHeight;
              const under = hiddenUnder(ctl); if (under.length) { err = tag + ': a control is hidden under the Check bar at ' + innerWidth + ' px (' + under[0].outerHTML.slice(0, 60) + ')'; break; }
              const tu = [...app.querySelectorAll('[data-obk=turn]')].map(el => el.getBoundingClientRect());
              if (tu.some((a, x) => tu.some((b, y) => x < y && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom))) { err = tag + ': the turn arrows overlap'; break; }
              /* every face, turned toward him, is 44 px or more ON SCREEN and really under his finger */
              if (d.model === 'box' && d.task === 'faces' && !out.did.reach) { const V = { front: [0, 0], back: [0, 180], right: [0, -90], left: [0, 90], top: [-80, 0], bottom: [70, 0] }   /* straight views of each face (tilt kept inside the arrows' -80 to 70) */, rx0 = k.s.rx, ry0 = k.s.ry;
                for (const f of Object.keys(V)) { k.s.rx = V[f][0]; k.s.ry = V[f][1]; k.s.tf.cam = 'rotateX(' + k.s.rx + 'deg) rotateY(' + k.s.ry + 'deg)'; render(); await sleep(40);
                  const el = app.querySelector('.s3-face[data-k="' + f + '"]'), b = el.getBoundingClientRect();
                  if (Math.min(b.width, b.height) < 44) { err = tag + ': the ' + f + ' face is only ' + Math.round(Math.min(b.width, b.height)) + ' px on screen when turned toward him'; break; }
                  const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2), hf = hit && hit.closest && hit.closest('.s3-face');
                  if (!hf || hf.getAttribute('data-k') !== f) { err = tag + ': turned toward him, the ' + f + ' face is not the thing under his finger'; break; } }
                if (err) break; k.s.rx = rx0; k.s.ry = ry0; k.s.tf.cam = 'rotateX(' + rx0 + 'deg) rotateY(' + ry0 + 'deg)'; render(); await sleep(30); out.did.reach = 1;
                /* the keyboard: Enter on a face picks it, and focus stays on that face after the redraw; Enter again lets it go */
                const kf = app.querySelector('.s3-face[data-k=front]'); kf.focus(); kf.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); await sleep(40);
                if (k.s.sel !== 'front') { err = tag + ': Enter on a face did not pick it'; break; }
                if (!document.activeElement || document.activeElement.getAttribute('data-k') !== 'front') { err = tag + ': focus was lost after Enter'; break; }
                document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); await sleep(40); if (k.s.sel) { err = tag + ': Enter again did not let the face go'; break; } out.did.keys = 1; }
              /* a correct number that still needs a trade is a gentle nudge, not a miss */
              if (d.model === 'blocks' && d.start && (d.start.t >= 10 || d.start.o >= 10) && (d.start.h || 0) * 100 + (d.start.t || 0) * 10 + (d.start.o || 0) === d.n && !out.did.trade) {   /* a right number that still needs a trade */ const m0 = k.s.misses; app.querySelector('.ob-foot [data-obk=check]').click(); await sleep(20);
                if (k.s.misses !== m0) { err = tag + ': a right number that needs a trade was counted as a miss'; break; }
                if (!/trade/i.test(k.s.msg || '')) { err = tag + ': no "trade" nudge (got "' + k.s.msg + '")'; break; } out.did.trade = 1; }
              /* the arrows turn it, and a drag turns it without counting as a tap */
              if (!out.did.turn) { const ry0 = k.s.ry; app.querySelector('[data-obk=turn][data-k=r]').click(); await sleep(60); const c = app.querySelector('.s3-cam');
                if (k.s.ry !== ry0 + 45 || !c || c.getAttribute('data-s3to') !== 'rotateX(' + k.s.rx + 'deg) rotateY(' + k.s.ry + 'deg)') { err = tag + ': the right arrow did not turn the model'; break; } out.did.turn = 1; }
              if (!out.did.drag && d.model === 'box') { const stg = app.querySelector('[data-s3-stage]'), f = app.querySelector('.s3-face'), b = stg.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, ry0 = k.s.ry, m0 = k.s.misses, lit0 = JSON.stringify(k.s.lit) + k.s.sel;
                const ev = (t, dx) => stg.dispatchEvent(new PointerEvent(t, { clientX: x + dx, clientY: y, bubbles: true, pointerId: 9, isPrimary: true }));
                ev('pointerdown', 0); ev('pointermove', 30); ev('pointermove', 80); ev('pointerup', 80); f.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: x + 80, clientY: y })); await sleep(30);
                if (k.s.ry === ry0) { err = tag + ': dragging did not turn the box'; break; }
                if (k.s.misses !== m0 || JSON.stringify(k.s.lit) + k.s.sel !== lit0) { err = tag + ': a drag was taken as a tap on a face'; break; } out.did.drag = 1; } } }
          /* a ten is broken once where brk is on */
          if (d.type === 'scene3d' && d.brk && !k.s.broke && k.s.t > 0 && k.s.o <= 9) { k.s.broke = 1; const o0 = k.s.o; const bt = app.querySelector('[data-obk=break][data-k=t]'); if (!bt) { err = 'blocks: no Break a ten button'; break; } bt.click(); await sleep(10);
            if (k.s.o !== o0 + 10) { err = 'blocks: Break a ten did not make 10 ones'; break; } out.did.brk = 1; continue; }
          /* wrong moves: one for the box tasks and blocks; two for volume in "do", so the answer is shown */
          const want = d.type !== 'scene3d' ? 0 : d.model !== 'box' && st === 'do' ? 2 : 1;
          const can = d.type === 'scene3d' && !k.s.over && !!((d.model === 'box' && d.task === 'faces' && k.s.sel) || (d.model === 'box' && d.task === 'unfold' && k.s.step === 'twin') ||
            (d.model === 'volume' && k.s.layers >= 1 && !k.s.rows && k.s.layers * d.l * d.w !== d.v) || (d.model === 'blocks' && OBK.ready(d, k.s) && k.s.h * 100 + k.s.t * 10 + k.s.o !== d.n));
          const w = can && (wrongs[key] || 0) < want;
          const sig0 = [...app.querySelectorAll('.obk button[data-obk]')].map(b => b.getAttribute('data-obk') + b.getAttribute('data-k')).join();
          const s0 = k.s, before = s0.misses, cb = app.querySelector('.ob-foot [data-obk=check]'), a = w && before > 0 && cb ? (cb.click(), 'check') : step(w);   /* obkStep makes only the first wrong move; the second is a plain Check */
          if (/^no |unknown/.test(a)) { err = st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a; break; }
          if (w) { wrongs[key] = (wrongs[key] || 0) + 1; await sleep(10);
            if (s0.misses <= before) { err = d.model + ': the wrong move was not a miss'; break; }
            if (s0.solved) { out.did.solved = 1; const note = (app.querySelector('.s3-note') || {}).textContent || '';
              if (d.model === 'volume' && (s0.layers * d.l * d.w !== d.v || note.indexOf(String(d.v)) < 0)) { err = 'volume: after two misses the picture or note does not show ' + d.v + ' cubes (note "' + note + '")'; break; }
              if (d.model === 'blocks' && (s0.h * 100 + s0.t * 10 + s0.o !== d.n || s0.t > 9 || s0.o > 9 || note.indexOf(String(d.n)) < 0)) { err = 'blocks: after two misses the picture or note does not show ' + d.n + ' (note "' + note + '")'; break; }
              out.did['solved-' + d.model] = 1; }
            else { const m = s0.msg || '', need = d.model === 'box' ? /\d by \d/ : d.model === 'volume' ? new RegExp('each layer has ' + d.l * d.w) : s0.o >= 10 || s0.t >= 10 ? /trade|too many/i : /what digit/i;
              if (/trade/i.test(m) && d.model === 'blocks') out.did.tradeMiss = 1;
              if (!/look/i.test(m) || !need.test(m)) { err = d.model + ': the miss message does not say what to look at (got "' + m + '")'; break; } }
            /* the advice stays while he turns the model to follow it */
            if (!s0.over && !out.did['keep-' + d.model] && app.querySelector('[data-obk=turn][data-k=l]')) { out.did['keep-' + d.model] = 1; app.querySelector('[data-obk=turn][data-k=l]').click(); await sleep(30); const nt = (app.querySelector('.s3-note') || {}).textContent || '';
              if (nt.indexOf('Look') < 0) { err = d.model + ': the advice vanished when he turned the model (note "' + nt + '")'; break; } } }
          /* controls that appear later (trade, break, open) are checked too: 44 px and above the Check bar */
          if (d.type === 'scene3d' && k.s === s0 && !s0.over) { const sig = [...app.querySelectorAll('.obk button[data-obk]')].map(b => b.getAttribute('data-obk') + b.getAttribute('data-k')).join();
            if (sig !== sig0) { await sleep(360); for (let w = 0; w < 10; w++) { const ft0 = (app.querySelector('.ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
              if (!hiddenUnder([...app.querySelectorAll('.obk button[data-obk]')]).length) break; await sleep(150); } const ft = (app.querySelector('.ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
              const all = [...app.querySelectorAll('.obk button[data-obk]')], bad = all.filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && Math.min(b.width, b.height) < 44; }).concat(hiddenUnder(all));
              if (bad.length) { err = d.model + ': after a tap, a control is under 44 px or under the Check bar (' + bad[0].outerHTML.slice(0, 60) + ')'; break; } out.did.later = 1; }
            /* the open net: every face 44 px or more on screen and under his finger */
            if (d.task === 'unfold' && s0.step === 'twin' && !out.did.net) { await sleep(2600);
              for (const f of ['front', 'right', 'back', 'left', 'top', 'bottom']) { const el = app.querySelector('.s3-face[data-k="' + f + '"]'), b = el.getBoundingClientRect();
                const px0 = b.left + b.width / 2, py0 = b.top + b.height / 2, hit = document.elementFromPoint(px0, py0), hf = (hit && hit.closest && hit.closest('.s3-face')) || OBK.types.scene3d.faceAt(px0, py0, app.querySelector('[data-s3-stage]'));   /* a real tap's path: the face hit, else the finder (Chrome's single-point test misses the net's back and lid) */
                if (Math.min(b.width, b.height) < 44 || !hf || hf.getAttribute('data-k') !== f) { err = 'unfold: in the open net the ' + f + ' face is too small or not under his finger (' + Math.round(b.width) + 'x' + Math.round(b.height) + ', hit ' + (hf ? hf.getAttribute('data-k') : hit && hit.className) + ')'; break; } }
              if (err) break; out.did.net = 1; } }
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
  /* reduce-motion: the box opens with no animation (every face is already where it goes) */
  try { await pg.emulateMedia({ reducedMotion: 'reduce' });
    const rm = await pg.evaluate(async () => { const sleep = ms => new Promise(x => setTimeout(x, ms)), FIX = 'MATH.PV.L03.02', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test'; let bad = '';
      ONE_BITE[FIX] = { band: 'B23', pic: '🧊', today: 'Kit test lesson', why: 'Test.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'],
        do: [{ type: 'scene3d', model: 'box', l: 4, w: 3, h: 2, task: 'unfold' }, { type: 'cloze', t: 'A ___ box.', o: ['big', 'sky'], a: 'big' }], your: [{ type: 'order', steps: ['A.', 'B.'] }, { type: 'cloze', t: 'A ___ cat.', o: ['big', 'sky'], a: 'big' }, { type: 'order', steps: ['C.', 'D.'] }] };
      A.overlay = null; A.play = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render(); await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
      for (let n = 0; n < 40 && A.play.ob.stage !== 'do'; n++) { document.querySelector('#app .ob-foot .ob-go').click(); await sleep(30); }
      const op = document.querySelector('[data-obk=open]'); if (!op) bad = 'no Open the box button'; else { op.click(); await sleep(60);
        const moving = [...document.querySelectorAll('.s3-face, .s3-cam')].filter(el => parseFloat(getComputedStyle(el).transitionDuration) > 0.05 || (el.getAttribute('data-s3to') && el.style.transform !== el.getAttribute('data-s3to')));
        if (moving.length) bad = 'with reduce-motion the box still animates (' + moving[0].className + ' ' + getComputedStyle(moving[0]).transitionDuration + ' ' + moving[0].style.transform + ' vs ' + moving[0].getAttribute('data-s3to') + ')'; }
      if (keep) ONE_BITE[FIX] = keep; else delete ONE_BITE[FIX]; window.OB_LIVE = prev; A.play = null; A.view = 'hub'; render(); return bad; });
    if (rm) r.bad.push(rm); } catch (e) { r.bad.push('reduce-motion check crashed: ' + String(e).slice(0, 200)); }
  try { await pg.emulateMedia({ reducedMotion: null }); } catch (e) {}
  r.bad.forEach(b => fails.push('scene3d: ' + b));
  const missing = ['box:faces', 'box:unfold', 'volume:make', 'blocks:build'].filter(k => !r.seen[k]).concat(['turn', 'drag', 'brk', 'trade', 'solved-volume', 'solved-blocks', 'reach', 'keys', 'keep-box', 'keep-volume', 'keep-blocks', 'later', 'net', 'tradeMiss'].filter(k => !r.did[k]).map(k => 'the ' + k + ' check'));
  if (missing.length) fails.push('scene3d: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('scene3d (3D models): the box (face and twin; unfold to its net, find the twin), volume (build v cubes) and 3D blocks (trade, break) play by tap to "mastered"; arrows and drag turn it; misses say what to look at; two misses show the answer; bad data refused');
  return { fails, oks };
};
