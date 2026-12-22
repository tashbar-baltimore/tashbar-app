/* scene3d, see inside (src/CoreKitActs.html, KIT-WISHLIST line 4b, 2026-11-30): model earth and seed, cut open, layers tapped outside to inside,
   inside the REAL One Bite player, as a TEST- boy.
   1. Facts: the Earth's layers in order (crust, mantle, outer core, inner core); the real km add up to the radius (6,371 km); as drawn, every layer
      touches the next, the crust is the thinnest by far, the mantle the thickest (about 45% of the radius), the outer core about 35%, the inner
      core about 19%; the drawn thickness matches the real km (only the crust is drawn thicker). Seed: seed coat, food store, baby plant.
   2. Bad data is refused and named (a task the model cannot do, explore without parts, an unknown part, a long line or sentence, the word bite).
   3. Plays explore and layers for both models by tap to "mastered", with one wrong try in layers whose message teaches; the learn line shows
      under the model; Cut it open opens it; zoom works; every layer has a 44 px target that is really under his finger; no sideways scroll.
   Speech is off while it plays (the voice layer makes an audio element per line; too many break later tests). Run at 390 px and 1366 x 768. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], seen: {}, did: {} }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    const ss = window.speechSynthesis, realSpeak = ss && ss.speak;
    if (ss) ss.speak = function () {};
    try {
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    const T = OBK.types.scene3d; if (!T || !T.inside) { out.bad.push('scene3d has no see-inside models (inside)'); return out; }
    /* 1. the facts */
    const ea = T.inside({ model: 'earth' }), sd = T.inside({ model: 'seed' });
    if (JSON.stringify(ea.order) !== JSON.stringify(['crust', 'mantle', 'outer', 'inner'])) out.bad.push('the Earth layers must go crust, mantle, outer, inner (got ' + ea.order + ')');
    if (JSON.stringify(sd.order) !== JSON.stringify(['coat', 'food', 'plant'])) out.bad.push('the seed parts must go coat, food, plant (got ' + sd.order + ')');
    const th = k => ea.r[k][1] - ea.r[k][0], km = k => ea.km[k][1] - ea.km[k][0];
    if (ea.r.crust[1] !== 1 || ea.r.inner[0] !== 0) out.bad.push('the layers must reach from the middle to the outside');
    for (let i = 0; i < 3; i++) if (Math.abs(ea.r[ea.order[i]][0] - ea.r[ea.order[i + 1]][1]) > 1e-9) out.bad.push(ea.order[i] + ' does not touch ' + ea.order[i + 1]);
    if (ea.km.inner[1] !== 6371) out.bad.push('the Earth radius must be 6,371 km');
    if (!(km('crust') >= 5 && km('crust') <= 70)) out.bad.push('the crust is 5 to 70 km thick');
    if (Math.abs(km('mantle') - 2855) > 100) out.bad.push('the mantle is about 2,900 km thick (got ' + km('mantle') + ')');
    if (Math.abs(km('outer') - 2260) > 100) out.bad.push('the outer core is about 2,260 km thick (got ' + km('outer') + ')');
    if (Math.abs(km('inner') - 1221) > 60) out.bad.push('the inner core radius is about 1,220 km (got ' + km('inner') + ')');
    if (!(th('crust') < 0.05 && th('crust') < th('inner') && th('crust') < th('outer'))) out.bad.push('the crust must be drawn the thinnest by far');
    if (!(th('mantle') > th('outer') && th('outer') > th('inner'))) out.bad.push('drawn: the mantle thickest, then the outer core, then the inner core');
    if (!(th('mantle') > 0.4 && th('mantle') < 0.5)) out.bad.push('the mantle is about 45% of the radius (drawn ' + th('mantle') + ')');
    if (!(th('outer') > 0.3 && th('outer') < 0.4)) out.bad.push('the outer core is about 35% of the radius (drawn ' + th('outer') + ')');
    if (!(th('inner') > 0.16 && th('inner') < 0.22)) out.bad.push('the inner core is about 19% of the radius (drawn ' + th('inner') + ')');
    ['outer', 'inner'].forEach(k => { if (Math.abs(ea.r[k][1] - (6371 - ea.km[k][0]) / 6371) > 0.01) out.bad.push(k + ' is not drawn where the real km put it'); });
    if (!(sd.r.coat[1] - sd.r.coat[0] < 0.1)) out.bad.push('the seed coat must be a thin skin');
    /* 2. bad data refused (and named), good data kept */
    const bad = [[{ model: 'earth', task: 'faces' }, /explore or layers/], [{ model: 'seed', task: 'unfold' }, /explore or layers/], [{ model: 'earth', task: 'explore' }, /parts/],
      [{ model: 'earth', task: 'explore', parts: { core: 'The core.' } }, /no part "core"/], [{ model: 'seed', task: 'explore', parts: { crust: 'The crust.' } }, /no part "crust"/],
      [{ model: 'earth', task: 'explore', parts: { crust: 'one two three four five six seven eight nine ten eleven twelve thirteen.' } }, /12 words/],
      [{ model: 'earth', task: 'explore', parts: { mantle: 'One two three four five six seven eight nine ten eleven. Yes.' } }, /10 words/],
      [{ model: 'seed', task: 'explore', parts: { food: 'Take a bite of it.' } }, /bite/], [{ model: 'earth', task: 'layers', parts: [] }, /parts/],
      [{ model: 'box', l: 4, w: 3, h: 2, task: 'faces', parts: { crust: 'x' } }, /only for the solids/], [{ model: 'moon', task: 'layers' }, /model/]];
    bad.forEach(([d, re]) => { const e = OBK.err(Object.assign({ type: 'scene3d' }, d), 'E45'); if (!e || !re.test(e)) out.bad.push('bad data not refused by name: ' + JSON.stringify(d) + ' (got "' + e + '")'); });
    const EX = { type: 'scene3d', model: 'earth', task: 'explore', parts: { crust: 'The *crust* is the thin, rocky outside.', mantle: 'The *mantle* is thick, hot rock.', outer: 'The *outer core* is liquid metal.', inner: 'The *inner core* is solid metal.' } };
    const EL = { type: 'scene3d', model: 'earth', task: 'layers', parts: { crust: 'The *crust* is the thinnest layer.' } };
    const SX = { type: 'scene3d', model: 'seed', task: 'explore', parts: { coat: 'The *seed coat* keeps the seed safe.', food: 'The *food store* feeds the baby plant.', plant: 'The *baby plant* has a tiny root.' } };
    if (!/explore only/.test(OBK.err({ type: 'scene3d', model: 'seed', task: 'layers' }, 'E45') || '')) out.bad.push('the seed must refuse layers (its baby plant is beside the food store, not inside it)');
    [EX, EL, SX].forEach(d => { const e = OBK.err(d, 'E45'); if (e) out.bad.push('good data was refused: ' + e); });
    const app = document.getElementById('app'), FIX = 'MATH.PV.L03.02', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'E45', pic: '🌍', today: 'Kit test lesson', why: 'Testing see inside.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'The crust is the ___ layer.', o: ['thinnest', 'hottest'], a: 'thinnest' }, order = { type: 'order', steps: ['Crust.', 'Mantle.', 'Core.'] };
    /* the checks on the screen: no sideways scroll, 44 px controls, zoom, every visible layer under his finger with room around it */
    const look = async (d, k, tag) => {
      if (document.documentElement.scrollWidth > innerWidth + 1) return tag + ': scrolls sideways at ' + innerWidth + ' px';
      const small = [...app.querySelectorAll('.obk button[data-obk]')].filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && Math.min(b.width, b.height) < 44; });
      if (small.length) return tag + ': a control is smaller than 44 px (' + small[0].outerHTML.slice(0, 80) + ')';
      if (!app.querySelector('[data-obk=zoom][data-k=in]')) return tag + ': no zoom tools';
      if (!app.querySelector('[data-obk=open]')) return tag + ': no Cut it open button';
      if (!out.did['zoom-' + d.model + innerWidth]) { const s = k.s;
        for (let i = 0; i < 6; i++) { const b = app.querySelector('[data-obk=zoom][data-k=in]'); if (b.disabled) break; b.click(); await sleep(20); }
        if (s.zoom !== 1.8) return tag + ': + does not zoom to the 1.8 limit (' + s.zoom + ')';
        for (let i = 0; i < 6; i++) { const b = app.querySelector('[data-obk=zoom][data-k=out]'); if (b.disabled) break; b.click(); await sleep(20); }
        if (s.zoom !== 1) return tag + ': − does not stop at the start size (' + s.zoom + ')'; out.did['zoom-' + d.model + innerWidth] = 1; out.did.zoom = 1; }
      return ''; };
    const finger = (d, s, part, tag) => { const sp = T.spot(app, d, s, part); if (!sp) return tag + ': no spot for ' + part;
      const els = [...app.querySelectorAll('[data-part="' + part + '"]')]; if (!els.length) return tag + ': ' + part + ' is not drawn';
      const bx = els.map(e => e.getBoundingClientRect()).filter(b => b.width > 0), w = Math.max(...bx.map(b => b.right)) - Math.min(...bx.map(b => b.left)), h = Math.max(...bx.map(b => b.bottom)) - Math.min(...bx.map(b => b.top));
      if (Math.min(w, h) < 44) return tag + ': the ' + part + ' target is under 44 px (' + Math.round(w) + ' x ' + Math.round(h) + ')';
      const offs = part === 'plant' || part === 'inner' ? [[0, 0], [0, 8], [0, -8]] : [[0, 0], [0, 16], [0, -16]];
      for (const [dx, dy] of offs) { const hit = document.elementFromPoint(sp.x + dx, sp.y + dy), el = hit && hit.closest && hit.closest('[data-part]');
        if (!el || el.dataset.part !== part) return tag + ': at ' + part + ' (' + dx + ',' + dy + ') his finger hits ' + (el ? el.dataset.part : hit && hit.outerHTML.slice(0, 120)) + ' at ' + Math.round(sp.x) + ',' + Math.round(sp.y) + ' of ' + innerWidth + 'x' + innerHeight; }
      return ''; };
    const play = async (lesson) => {
      ONE_BITE[FIX] = Object.assign({}, base, lesson);
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
      await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) return 'the made-up lesson did not open';
      let n = 0, last = '', wrongs = {};
      while (A.view === 'play' && A.play === p && n++ < 400) {
        const st = p.ob.stage;
        if (st === 'do' || st === 'your' || (st === 'learn' && p.ob.kit)) { const k = p.ob.kit, d = k.acts[k.i], key = st + k.i, s0 = k.s;
          if (d.type === 'scene3d' && key !== last) { last = key; await sleep(300); const tag = d.model + ':' + d.task; out.seen[tag] = 1; const e = await look(d, k, tag); if (e) return e;
            const f = finger(d, s0, T.inside(d).order[0], tag + ' closed'); if (f) return f; }
          const io = d.type === 'scene3d' && T.inside(d), can = !!io && d.task === 'layers' && !s0.over && !wrongs[key] && s0.cut && s0.found.length < io.order.length - 1;
          if (io && s0.cut && !s0.over && !out.did['fingers-' + d.model + innerWidth]) { await sleep(1800); out.did['fingers-' + d.model + innerWidth] = 1;
            for (const pt of io.order) { const f = finger(d, s0, pt, d.model + ' cut open'); if (f) return f; } out.did.fingers = 1; }
          const m0 = s0.misses, a = step(can); if (/^no |unknown/.test(a)) return st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a;
          if (can) { wrongs[key] = 1; await sleep(10); if (s0.misses !== m0 + 1) return d.model + ': the wrong tap was not a miss';
            if (!/is under the|comes before the/.test(s0.msg || '') || !/Start at the outside|one (layer|part) in/.test(s0.msg)) return d.model + ': the miss does not teach (got "' + s0.msg + '")';
            if (s0.msg.split(/(?<=[.!?])\s+/).some(x => x.split(/\s+/).length > 10)) return d.model + ': a miss sentence is over 10 words';
            out.did['miss-' + d.model] = 1; }
          if (io && s0.note && !s0.over && d.parts) { const pt = Object.keys(d.parts).find(x => d.parts[x] === s0.note);
            if (pt) { const note = (app.querySelector('.s3-note') || {}).textContent || ''; if (note.trim() !== d.parts[pt].replace(/\*/g, '')) return d.model + ': the learn line does not show under the model (got "' + note + '")';
              if (!app.querySelector('.s3i .glow')) return d.model + ': the tapped layer does not light up';
              const ft = document.querySelector('.ob-foot'); if (ft && !out.did['above-' + d.model + innerWidth]) { await sleep(400); out.did['above-' + d.model + innerWidth] = 1;
                if (app.querySelector('.s3-note').getBoundingClientRect().bottom > ft.getBoundingClientRect().top + 1) return d.model + ': the learn line is under the bottom bar at ' + innerWidth + ' px'; } out.did['line-' + d.model] = 1; } }
          if (io && s0.over && s0.ok && d.task === 'layers' && !out.did['done-' + d.model]) { out.did['done-' + d.model] = 1;
            await sleep(1600); const nt = (app.querySelector('.s3-note') || {}).textContent || ''; if (!/outside to inside/.test(nt)) return d.model + ': the done line does not name the order ("' + nt + '")';
            if (app.querySelectorAll('.s3i-tag').length !== io.order.length) return d.model + ': not every layer shows its number'; }
          await sleep(3); continue; }
        if (st !== 'q') { const opt = app.querySelector('[data-ob=rpick]:not([disabled]), [data-ob=hpick]:not([disabled]), [data-ob=wpick]:not([disabled])');
          if (opt) { let el = opt; if (opt.dataset.ob === 'rpick') { const q = p.ob.bite.ready[p.ob.ri]; el = app.querySelector('[data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]'); }
            if (opt.dataset.ob === 'wpick') el = app.querySelector('[data-ob=wpick][data-k="' + +p.ob.who.a + '"]'); el.click(); await sleep(3); continue; }
          const go = app.querySelector('.ob-foot .ob-go'); if (!go) return st + ': no forward button'; go.click(); await sleep(3); continue; }
        const it = p.items[p.i]; p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
        answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct); await sleep(2); next(); await sleep(2); }
      if (!(A.st.skills[FIX] && A.st.skills[FIX].m)) return 'the lesson did not reach "mastered" (stage ' + (A.play && A.play.ob && A.play.ob.stage) + ')';
      return ''; };
    const L = [{ do: [EX, cloze], your: [EL, order, cloze] }, { do: [SX, cloze], your: [order, SX, cloze] }];
    for (let i = 0; i < L.length; i++) { const e = await play({ do: L[i].do.map(x => Object.assign({}, x)), your: L[i].your.map(x => Object.assign({}, x)) }); if (e) { out.bad.push('lesson ' + (i + 1) + ': ' + e); break; } }
    if (keep) ONE_BITE[FIX] = keep; else delete ONE_BITE[FIX]; window.OB_LIVE = prev; A.overlay = null; A.play = null; A.view = 'hub'; render();
    return out;
    } finally { if (ss) ss.speak = realSpeak; }
  }, require('./onebite.js').obkStep.toString()).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 300)], seen: {}, did: {} }));
  r.bad.forEach(b => fails.push('scene3d see inside: ' + b));
  if (!r.bad.length) { const missing = ['earth:explore', 'earth:layers', 'seed:explore'].filter(k => !r.seen[k])
      .concat(['zoom', 'fingers', 'miss-earth', 'line-earth', 'line-seed', 'done-earth'].filter(k => !r.did[k]).map(k => 'the ' + k + ' check'));
    if (missing.length) fails.push('scene3d see inside: never played: ' + missing.join(', ')); }
  if (!fails.length) oks.push('scene3d see inside (earth, seed): layers in order with real thickness (crust thinnest, mantle about 45%, outer core 35%, inner core 19%); cut open, explore and layers play by tap to "mastered"; a too-deep tap teaches; every layer is a 44 px target under his finger; zoom; bad data refused by name');
  return { fails, oks };
};
