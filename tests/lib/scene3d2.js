/* scene3d, part 2 (src/CoreKitActs.html, KIT-WISHLIST line 4b, 2026-11-29): zoom, tap a part to learn, and the Grade 1-2 solids, inside the REAL
   One Bite player, by tap only, as a TEST- boy.
   1. Facts: each solid, as drawn, has the real number of flat faces, corners and edges (cube 6/12/8, square pyramid 5/8/5, cylinder 2 flat faces
      and no corners, cone 1 flat face and 1 point, sphere no flat faces); Euler (faces - edges + corners = 2) for the cube and pyramid.
   2. Bad data is refused and named (unknown model, a task the solid cannot have, explore without parts, unknown or long parts, parts on the box).
   3. Every solid task plays to "mastered" by tap: faces (cube, pyramid, cylinder, cone), corners (cube, pyramid), open the net (pyramid, cylinder),
      tap each part (cone, sphere; the cone as a LEARN card). One wrong try where one exists, and its message teaches (curved side, flat face, circle).
   4. Zoom: + and − (44 px, on the stage, clamped), the wheel; every tap target (faces, corners) is 44 px or more and the corner targets are
      really under his finger; a tapped part lights up and its learn line shows. No sideways scroll. Run at 390 px and 1366 x 768 from tests/lib/core.js. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], seen: {}, did: {} }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    /* speech off while this test plays: the voice layer (VoicePro) makes a new audio element for every line spoken, and this test speaks
       hundreds of lines in the one shared kid page; Chrome then refuses new media players and every later test logs that error.
       It comes back on at the end, whatever happens. */
    const ss = window.speechSynthesis, realSpeak = ss && ss.speak;
    if (ss) ss.speak = function () {};
    try {
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    const T = OBK.types.scene3d; if (!T || !T.facts) { out.bad.push('scene3d has no solids (facts)'); return out; }
    /* 1. the facts, as drawn */
    const REAL = { cube: { flat: 6, edges: 12, corners: 8, apex: 0, curved: 0 }, pyramid: { flat: 5, edges: 8, corners: 5, apex: 1, curved: 0 },
      cylinder: { flat: 2, edges: 0, corners: 0, apex: 0, curved: 1 }, cone: { flat: 1, edges: 0, corners: 0, apex: 1, curved: 1 }, sphere: { flat: 0, edges: 0, corners: 0, apex: 0, curved: 1 } };
    Object.keys(REAL).forEach(m => { const f = T.facts({ type: 'scene3d', model: m, task: 'explore', parts: {} }), w = REAL[m];
      Object.keys(w).forEach(k => { if (f[k] !== w[k]) out.bad.push('a ' + m + ' must have ' + w[k] + ' ' + k + ', the model has ' + f[k]); });
      if (f.table.faces !== w.flat || (f.table.verts || 0) !== (m === 'cone' ? 0 : w.corners) || (f.table.edges != null && f.table.edges !== w.edges)) out.bad.push('S3_FACT for ' + m + ' is wrong: ' + JSON.stringify(f.table));
      if ((m === 'cube' || m === 'pyramid') && w.flat - f.edges + f.corners !== 2) out.bad.push(m + ': faces - edges + corners is not 2'); });
    /* 2. bad data refused (and named), good data kept */
    const bad = [[{ model: 'torus', task: 'faces' }, /model/], [{ model: 'cube', task: 'unfold' }, /cube task/], [{ model: 'sphere', task: 'faces' }, /sphere/], [{ model: 'cone', task: 'vertices' }, /no corners/],
      [{ model: 'cylinder', task: 'vertices' }, /no corners/], [{ model: 'cone', task: 'explore' }, /parts/], [{ model: 'cube', task: 'explore', parts: { apex: 'The top.' } }, /no part "apex"/],
      [{ model: 'cone', task: 'faces', parts: { base: 'Flat.' } }, /only for task explore/], [{ model: 'cone', task: 'explore', parts: { base: 'one two three four five six seven eight nine ten eleven twelve thirteen.' } }, /12 words/],
      [{ model: 'cone', task: 'explore', parts: { base: 'One two three four five six seven eight nine ten eleven. Yes.' } }, /10 words/], [{ model: 'cone', task: 'explore', parts: { base: 'A small bite of it.' } }, /bite/],
      [{ model: 'box', l: 4, w: 3, h: 2, task: 'faces', parts: { face: 'A face.' } }, /only for the solids/], [{ model: 'cone', task: 'explore', parts: { side: 3 } }, /learn line/], [{ model: 'cube', task: 'explore', parts: [] }, /parts/]];
    bad.forEach(([d, re]) => { const e = OBK.err(Object.assign({ type: 'scene3d' }, d), 'B23'); if (!e || !re.test(e)) out.bad.push('bad data not refused by name: ' + JSON.stringify(d) + ' (got "' + e + '")'); });
    const ACTS = [['cube', 'faces'], ['cube', 'vertices'], ['pyramid', 'faces'], ['pyramid', 'vertices'], ['pyramid', 'unfold'], ['cylinder', 'faces'], ['cylinder', 'unfold'], ['cone', 'faces'],
      ['sphere', 'explore', { surface: 'A sphere is *curved* all over.' }]].map(x => Object.assign({ type: 'scene3d', model: x[0], task: x[1] }, x[2] ? { parts: x[2] } : {}));
    const CONE = { type: 'scene3d', model: 'cone', task: 'explore', parts: { base: 'The *base* is a flat circle.', side: 'The side is *curved*.', apex: 'The *point* is at the top.' }, say: 'Tap each part of the cone.', how: 'Tap a part. Read its line.' };
    ACTS.concat([CONE]).forEach(d => { const e = OBK.err(d, 'B23'); if (e) out.bad.push('good data was refused: ' + e); });
    const app = document.getElementById('app'), FIX = 'MATH.PV.L03.02', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'B23', pic: '🧊', today: 'Kit test lesson', why: 'Testing the solids.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'A cube has six ___.', o: ['faces', 'wheels'], a: 'faces' }, order = { type: 'order', steps: ['Turn it.', 'Tap a face.', 'Count.'] };
    const MSG = { cylinder: /curved.*not a face.*2 flat faces/, cone: /curved.*not a face.*1 flat face/, vertices: /flat face.*corner is a point/, unfold: /circle was a flat face/ };
    const ph = (d) => d.task === 'explore' ? null : d.task === 'unfold' && d.model === 'cylinder' ? MSG.unfold : d.task === 'vertices' ? MSG.vertices : MSG[d.model];
    /* the checks on a solid's screen: no sideways scroll, every target 44 px, corners under his finger, zoom */
    const look = async (d, k, tag) => {
      if (document.documentElement.scrollWidth > innerWidth + 1) return tag + ': scrolls sideways at ' + innerWidth + ' px';
      const ctl = [...app.querySelectorAll('.obk button[data-obk]')].filter(el => el.getBoundingClientRect().width > 0), small = ctl.filter(el => { const b = el.getBoundingClientRect(); return Math.min(b.width, b.height) < 44; });
      if (small.length) return tag + ': a control is smaller than 44 px (' + small[0].outerHTML.slice(0, 80) + ')';
      const st = app.querySelector('[data-s3-stage]'), sr = st.getBoundingClientRect(), zi = app.querySelector('[data-obk=zoom][data-k=in]'), zo = app.querySelector('[data-obk=zoom][data-k=out]');
      if (!zi || !zo) return tag + ': no zoom tools';
      [zi, zo].forEach(z => { const b = z.getBoundingClientRect(); if (b.left < sr.left || b.right > sr.right || b.top < sr.top || b.bottom > sr.bottom) out.bad.push(tag + ': a zoom tool is outside the stage'); });
      const flats = [...new Set([...app.querySelectorAll('.s3-sf[data-part=face], .s3-sf[data-part=base]')].map(e => e.dataset.k))];
      if (d.task !== 'explore' && d.task !== 'unfold' && flats.length !== T.facts(d).table.faces) return tag + ': the screen shows ' + flats.length + ' flat faces to tap';
      if (d.task === 'faces' && d.model === 'cube') { const f = app.querySelector('.s3-sf[data-k=f]').getBoundingClientRect(); if (Math.min(f.width, f.height) < 44) return tag + ': a cube face is under 44 px'; }
      /* corner targets: 46 px, inside the stage, the thing under his finger; the back ones hidden */
      const vx = [...app.querySelectorAll('.s3-vx')];
      if (d.task === 'vertices') { await sleep(80); if (vx.length !== T.facts(d).corners) return tag + ': ' + vx.length + ' corner targets, not ' + T.facts(d).corners;
        const front = vx.filter(v => !v.classList.contains('s3-back')); if (!front.length || front.length === vx.length) return tag + ': the corners at the back are not hidden (' + front.length + ' of ' + vx.length + ' shown)';
        for (const v of front) { const b = v.getBoundingClientRect(); if (Math.min(b.width, b.height) < 44) return tag + ': a corner target is under 44 px';
          if (b.left < sr.left - 2 || b.right > sr.right + 2 || b.top < sr.top - 2 || b.bottom > sr.bottom + 2) return tag + ': a corner target is outside the stage';
          const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); if (!hit || hit.closest('.s3-vx') !== v) return tag + ': a corner target is not under his finger (hit ' + (hit && hit.className) + ')'; }
        out.did.corners = 1; }
      /* zoom: + grows it (clamped at 1.8), − shrinks it back, never below the start for a model he taps; the wheel zooms too */
      if (!out.did['zoom-' + innerWidth]) { const s = k.s, z0 = s.zoom;
        for (let i = 0; i < 6; i++) { const b = app.querySelector('[data-obk=zoom][data-k=in]'); if (b.disabled) break; b.click(); await sleep(20); }
        if (s.zoom !== 1.8) return tag + ': + does not zoom to the 1.8 limit (' + s.zoom + ')';
        if (!app.querySelector('[data-obk=zoom][data-k=in]').disabled) return tag + ': + is still on at the limit';
        const zm = app.querySelector('.s3-zoom'); if (!zm || zm.getAttribute('data-s3to') !== 'scale3d(1.8,1.8,1.8)') return tag + ': the model did not grow';
        for (let i = 0; i < 6; i++) { const b = app.querySelector('[data-obk=zoom][data-k=out]'); if (b.disabled) break; b.click(); await sleep(20); }
        if (s.zoom !== 1) return tag + ': − does not stop at the start size (' + s.zoom + ')';
        app.querySelector('[data-s3-stage]').dispatchEvent(new WheelEvent('wheel', { deltaY: -100, bubbles: true, cancelable: true })); await sleep(20);
        if (!(s.zoom > 1)) return tag + ': the wheel does not zoom'; app.querySelector('[data-obk=zoom][data-k=out]').click(); await sleep(20);
        if (s.zoom !== z0) return tag + ': − does not bring it back'; out.did['zoom-' + innerWidth] = 1; out.did.zoom = 1; }
      return ''; };
    const play = async (id, lesson, firstOnly) => {
      ONE_BITE[FIX] = Object.assign({}, base, lesson);
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
      await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) return 'the made-up lesson did not open';
      let n = 0, last = '', wrongs = {};
      while (A.view === 'play' && A.play === p && n++ < 400) {
        const st = p.ob.stage;
        if (st === 'do' || st === 'your' || (st === 'learn' && p.ob.kit)) { const k = p.ob.kit, d = k.acts[k.i], key = st + k.i;
          if (d.type === 'scene3d' && key !== last) { last = key; await sleep(400); const tag = d.model + ':' + d.task; out.seen[tag + (st === 'learn' ? ':learn' : '')] = 1; const e = await look(d, k, tag); if (e) return e; }
          const s0 = k.s, m0 = s0.misses, re = d.type === 'scene3d' ? ph(d) : null;
          const can = !!re && !s0.over && !wrongs[key] && (d.task !== 'unfold' || s0.step === 'net');
          const a = step(can); if (/^no |unknown/.test(a)) return st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a;
          if (can) { wrongs[key] = 1; await sleep(10); if (s0.misses !== m0 + 1) return d.model + ':' + d.task + ': the wrong tap was not a miss';
            if (!re.test(s0.msg || '')) return d.model + ':' + d.task + ': the miss does not teach (got "' + s0.msg + '")';
            if (s0.msg.split(/(?<=[.!?])\s+/).some(x => x.split(/\s+/).length > 10)) return d.model + ': a miss sentence is over 10 words';
            out.did['miss-' + d.model + '-' + d.task] = 1; }
          if (d.type === 'scene3d' && d.task === 'explore' && s0.note && !s0.over) { const pt = Object.keys(d.parts).find(x => s0.seen[x] && d.parts[x] === s0.note);
            if (pt) { const note = (app.querySelector('.s3-note') || {}).textContent || '', want = d.parts[pt].replace(/\*/g, '');
              if (note.trim() !== want) return 'explore: the learn line does not show (got "' + note + '")';
              if (!app.querySelector('.s3-sf.glow, .s3-vx.glow')) return 'explore: the tapped part does not light up'; out.did.learnLine = 1; } }
          if (d.type === 'scene3d' && d.task === 'unfold' && s0.step === 'net' && !out.did['net-' + d.model]) { await sleep(2600); out.did['net-' + d.model] = 1;
            const els = [...app.querySelectorAll('.s3-sf[data-part]')], sr = app.querySelector('[data-s3-stage]').getBoundingClientRect();
            const off = els.filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && (b.left < sr.left - 1 || b.right > sr.right + 1 || b.top < sr.top - 1 || b.bottom > sr.bottom + 1); });
            if (off.length) return d.model + ' net: a part is outside the stage at ' + innerWidth + ' px (' + off[0].dataset.k + ')'; }
          if (d.type === 'scene3d' && s0.over && s0.ok && !out.did['done-' + d.model + '-' + d.task]) { out.did['done-' + d.model + '-' + d.task] = 1;
            const nt = (app.querySelector('.s3-note') || {}).textContent || ''; if (d.task === 'faces' && nt.indexOf(String(T.facts(d).table.faces)) < 0) return d.model + ': the done note does not say how many faces ("' + nt + '")';
            if (d.task === 'vertices' && nt.indexOf(String(T.facts(d).corners)) < 0) return d.model + ': the done note does not say how many corners ("' + nt + '")'; }
          await sleep(3); continue; }
        if (st !== 'q') { const opt = app.querySelector('[data-ob=rpick]:not([disabled]), [data-ob=hpick]:not([disabled]), [data-ob=wpick]:not([disabled])');
          if (opt) { let el = opt; if (opt.dataset.ob === 'rpick') { const q = p.ob.bite.ready[p.ob.ri]; el = app.querySelector('[data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]'); }
            if (opt.dataset.ob === 'wpick') el = app.querySelector('[data-ob=wpick][data-k="' + +p.ob.who.a + '"]'); el.click(); await sleep(3); continue; }
          const go = app.querySelector('.ob-foot .ob-go'); if (!go) return st + ': no forward button'; go.click(); await sleep(3); continue; }
        const it = p.items[p.i]; p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
        answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct); await sleep(2); next(); await sleep(2); }
      if (!(A.st.skills[FIX] && A.st.skills[FIX].m)) return 'the lesson did not reach "mastered" (stage ' + (A.play && A.play.ob && A.play.ob.stage) + ')';
      return ''; };
    for (let i = 0; i < ACTS.length; i++) { const e = await play(i, { do: [Object.assign({}, ACTS[i]), Object.assign({}, cloze)], your: [Object.assign({}, ACTS[(i + 1) % ACTS.length]), Object.assign({}, order), Object.assign({}, cloze)] });
      if (e) { out.bad.push('lesson ' + (i + 1) + ': ' + e); break; } }
    /* the cone's parts as a LEARN card in a new-shape lesson */
    if (!out.bad.length) { const e = await play(99, { style: 'discover', today: 'Kit test', hook: { kind: 'notice', t: 'Look at the cone.', q: 'What do you notice?', pay: 'It has a *point*.' },
        learn: [{ t: 'A cone has a *point*.', act: Object.assign({}, CONE) }, { t: 'A *cube* has flat faces.', m: { type: 'move', t: 'Make a cube with your hands.' } }],
        play: [Object.assign({}, ACTS[0]), Object.assign({}, cloze), Object.assign({}, order)], done: 'You know the *cone*.' });
      if (e) out.bad.push('learn card lesson: ' + e); }
    if (keep) ONE_BITE[FIX] = keep; else delete ONE_BITE[FIX]; window.OB_LIVE = prev; A.overlay = null; A.play = null; A.view = 'hub'; render();
    return out;
    } finally { if (ss) ss.speak = realSpeak; }
  }, require('./onebite.js').obkStep.toString()).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 300)], seen: {}, did: {} }));
  r.bad.forEach(b => fails.push('scene3d part 2: ' + b));
  if (!r.bad.length) { const missing = ['cube:faces', 'cube:vertices', 'pyramid:faces', 'pyramid:vertices', 'pyramid:unfold', 'cylinder:faces', 'cylinder:unfold', 'cone:faces', 'sphere:explore', 'cone:explore:learn'].filter(k => !r.seen[k])
      .concat(['zoom', 'corners', 'learnLine', 'miss-cylinder-faces', 'miss-cone-faces', 'miss-cube-vertices', 'miss-cylinder-unfold', 'net-pyramid', 'net-cylinder', 'done-cube-faces', 'done-pyramid-vertices'].filter(k => !r.did[k]).map(k => 'the ' + k + ' check'));
    if (missing.length) fails.push('scene3d part 2: never played: ' + missing.join(', ')); }
  if (!fails.length) oks.push('scene3d part 2 (zoom, tap a part, solids): cube 6/12/8, pyramid 5/8/5, cylinder 2 flat faces, cone 1 flat face and 1 point, sphere none; faces, corners, nets and parts play by tap to "mastered" (the cone as a learn card); misses teach; zoom clamps; bad data refused by name');
  return { fails, oks };
};
