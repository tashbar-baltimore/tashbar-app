/* scene3d, globe (src/CoreKitActs.html, KIT-WISHLIST line 29, kit-2, 2026-12-01): a globe he turns, and a ship he follows west all the way round,
   inside the REAL One Bite player, as a TEST- boy.
   1. Facts: Magellan's route (Spain, the Canary Islands, Brazil, the tip of South America, Guam, the Philippines, the tip of Africa, Spain) sails
      west on every leg, stays at sea on every leg (as drawn: no leg crosses a big land), and goes round the world exactly once (360 degrees).
   2. Bad data is refused and named (another task, no route, an unknown place, a leg that sails east, a route that does not end at home, a leg
      that crosses land, a long line, the word bite).
   3. Plays the globe by tap to "mastered", with one wrong try (a stop too far) whose message teaches; the line under the globe names the next
      stop; the arrows turn it; the sailed legs draw; every stop's dot is a 44 px target really under his finger; the done line says the ship
      came home from the east; no sideways scroll; every control 44 px. Speech is off while it plays. Run at 390 px and 1366 x 768. */
const MAG = [['spain', 'Magellan’s five ships left *Spain* in 1519.'], ['canary', 'They stopped at the *Canary Islands* for water.'],
  ['brazil', 'They crossed the ocean to *Brazil*.'], ['strait', 'They found a way past *South America*.'], ['guam', 'They crossed the huge Pacific to *Guam*.'],
  ['philippines', 'Magellan died in the *Philippines*. His crew sailed on.'], ['cape', 'One ship sailed round the tip of *Africa*.'], ['spain', 'In 1522, one ship came home to *Spain*.']];
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async ([stepSrc, MAG]) => {
    const out = { bad: [], did: {} }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    const ss = window.speechSynthesis, realSpeak = ss && ss.speak; if (ss) ss.speak = function () {};
    try {
      for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
      const T = OBK.types.scene3d; if (!T || !T.globe) { out.bad.push('scene3d has no globe'); return out; }
      const G = { type: 'scene3d', model: 'globe', task: 'route', route: MAG };
      /* 1. the facts */
      const gl = T.globe(G), tot = gl.legs.reduce((t, l) => t + l.west, 0);
      gl.legs.forEach(l => { if (!(l.west > 0 && l.west < 180)) out.bad.push('the leg ' + l.from + ' to ' + l.to + ' must sail west (got ' + l.west + ' degrees)'); if (!l.sea) out.bad.push('the leg ' + l.from + ' to ' + l.to + ' crosses land'); });
      if (tot !== 360) out.bad.push('Magellan’s route must go round the world once (got ' + tot + ' degrees)');
      const P = gl.places; [['spain', 40, -10, 44, -1], ['brazil', -48, -38, -30, -15], ['guam', 140, 150, 10, 16], ['philippines', 118, 127, 5, 19], ['cape', 15, 25, -38, -32]].forEach(([k, lo0, lo1, la0, la1]) => {
        if (k === 'spain') { if (!(P.spain[1] >= 36 && P.spain[1] <= 44 && P.spain[0] >= -10 && P.spain[0] <= -1)) out.bad.push('Spain is not where Spain is'); return; }
        if (!(P[k][0] >= lo0 && P[k][0] <= lo1 && P[k][1] >= la0 && P[k][1] <= la1)) out.bad.push(k + ' is not where ' + k + ' is (' + P[k] + ')'); });
      /* 2. bad data refused (and named), good data kept */
      const bad = [[{ task: 'explore', route: MAG }, /task must be route/], [{ task: 'route' }, /4 to 9 stops/], [{ task: 'route', route: [['spain', 'A.'], ['narnia', 'B.'], ['guam', 'C.'], ['spain', 'D.']] }, /no place "narnia"/],
        [{ task: 'route', route: [['spain', 'A.'], ['eretz', 'B.'], ['india', 'C.'], ['spain', 'D.']] }, /does not sail west/], [{ task: 'route', route: MAG.slice(0, 7) }, /end where it began/],
        [{ task: 'route', route: [['spain', 'A.'], ['brazil', 'B.'], ['guam', 'C.'], ['philippines', 'D.'], ['india', 'E.'], ['cape', 'F.'], ['spain', 'G.']] }, /crosses land/],
        [{ task: 'route', route: [['spain', 'one two three four five six seven eight nine ten eleven twelve thirteen.']].concat(MAG.slice(1)) }, /12 words/],
        [{ task: 'route', route: [['spain', 'Take a bite of bread.']].concat(MAG.slice(1)) }, /bite/], [{ task: 'route', route: MAG, parts: { a: 'b' } }, /not parts/]];
      bad.forEach(([d, re]) => { const e = OBK.err(Object.assign({ type: 'scene3d', model: 'globe' }, d), 'E45'); if (!e || !re.test(e)) out.bad.push('bad data not refused by name: ' + JSON.stringify(d).slice(0, 120) + ' (got "' + e + '")'); });
      const e0 = OBK.err(G, 'E45'); if (e0) out.bad.push('good data was refused: ' + e0);
      if (out.bad.length) return out;
      /* 3. play it */
      const app = document.getElementById('app'), FIX = 'MATH.PV.L03.02', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
      const base = { band: 'E45', pic: '🌍', today: 'Kit test lesson', why: 'Testing the globe.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
      const cloze = { type: 'cloze', t: 'Magellan’s ships sailed ___ all the way.', o: ['west', 'east'], a: 'west' }, order = { type: 'order', steps: ['Spain.', 'Brazil.', 'Guam.'] };
      const look = async (k, tag) => {
        if (document.documentElement.scrollWidth > innerWidth + 1) return tag + ': scrolls sideways at ' + innerWidth + ' px';
        const small = [...app.querySelectorAll('.obk button[data-obk]')].filter(el => { const b = el.getBoundingClientRect(); return b.width > 0 && Math.min(b.width, b.height) < 44; });
        if (small.length) return tag + ': a control is smaller than 44 px (' + small[0].outerHTML.slice(0, 80) + ')';
        if (!app.querySelector('.s3g')) return tag + ': no globe drawn';
        const note = (app.querySelector('.s3-note') || {}).textContent || ''; if (!/Sail west to /.test(note)) return tag + ': the line under the globe does not name the next stop ("' + note + '")';
        if (!app.querySelector('.s3g-ship')) return tag + ': no ship at home';
        if (!out.did['turn' + innerWidth]) { const s = k.s, ry0 = s.ry; const b = app.querySelector('[data-obk=turn][data-k=l]'); if (!b) return tag + ': no turn arrow'; b.click(); await sleep(700);
          if (k.s.ry === ry0) return tag + ': the left arrow does not turn the globe'; const b2 = app.querySelector('[data-obk=turn][data-k=r]'); b2.click(); await sleep(700); out.did['turn' + innerWidth] = 1; out.did.turn = 1; }
        return ''; };
      const finger = (d, s, k, tag) => { const sp = T.spot(app, d, s, k); if (!sp || !sp.front) return tag + ': ' + k + ' is not at the front to tap';
        const el = app.querySelector('.s3g-pl[data-k="' + k + '"]'); if (!el) return tag + ': no dot for ' + k; const b = el.getBoundingClientRect();
        if (Math.min(b.width, b.height) < 44) return tag + ': the ' + k + ' dot target is under 44 px (' + Math.round(b.width) + ' x ' + Math.round(b.height) + ')';
        for (const [dx, dy] of [[0, 0], [0, 14], [14, 0]]) { const hit = document.elementFromPoint(sp.x + dx, sp.y + dy), h = hit && hit.closest && hit.closest('[data-part]');
          if (!h || h.dataset.part !== k) return tag + ': at ' + k + ' (' + dx + ',' + dy + ') his finger hits ' + (h ? h.dataset.part : hit && hit.outerHTML.slice(0, 100)); }
        out.did.finger = 1; return ''; };
      const play = async (lesson) => {
        ONE_BITE[FIX] = Object.assign({}, base, lesson);
        A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
        await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
        const p = A.play; if (!p || !p.ob) return 'the made-up lesson did not open';
        let n = 0, last = '', wrongs = {};
        while (A.view === 'play' && A.play === p && n++ < 400) {
          const st = p.ob.stage;
          if (st === 'do' || st === 'your' || (st === 'learn' && p.ob.kit)) { const k = p.ob.kit, d = k.acts[k.i], key = st + k.i, s0 = k.s;
            if (d.type === 'scene3d' && key !== last) { last = key; await sleep(300); const e = await look(k, 'globe'); if (e) return e; }
            if (d.type === 'scene3d' && !s0.over && !(st === 'your' && !wrongs[key] && (s0.at || 0) >= 1)) { const nx = d.route[(s0.at || 0) + 1][0];
              /* he turns the globe with the arrows only: the right arrow brings the west to him, up and down tip it; every stop must come to the front */
              let clicks = 0; for (; clicks < 16; clicks++) { const sp = T.spot(app, d, k.s, nx); if (sp && sp.front) break; const f = T.globe(d).face(nx), dry = ((f.ry - k.s.ry) % 360 + 540) % 360 - 180;
                const dir = Math.abs(dry) > 25 ? 'r' : k.s.rx < f.rx - 16 ? 'd' : k.s.rx > f.rx + 16 ? 'u' : 'r';
                const b = app.querySelector('[data-obk=turn][data-k=' + dir + ']'); if (!b) return 'globe: no ' + dir + ' arrow'; b.click(); await sleep(620); }
              if (clicks >= 16) return 'globe: the arrows never bring ' + nx + ' to the front'; if (clicks) out.did.round = 1;
              const f = finger(d, k.s, nx, 'globe'); if (f) return f; if (nx === d.route[0][0]) out.did.home = 1; }
            const can = d.type === 'scene3d' && st === 'your' && !s0.over && !wrongs[key] && (s0.at || 0) >= 1 && d.route[(s0.at || 0) + 2] && d.route[(s0.at || 0) + 2][0] !== d.route[0][0];
            const m0 = s0.misses, at0 = s0.at || 0, a = step(can); if (/^no |unknown/.test(a)) return st + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a;
            if (can) { wrongs[key] = 1; await sleep(10); if (s0.misses !== m0 + 1) return 'globe: the wrong tap was not a miss';
              if (!/^That is .+\. Find .+: look west of the ship\.$/.test(s0.msg || '')) return 'globe: the miss does not teach (got "' + s0.msg + '")';
              if (s0.msg.split(/(?<=[.!?])\s+/).some(x => x.split(/\s+/).length > 10)) return 'globe: a miss sentence is over 10 words';
              out.did.miss = 1; }
            if (d.type === 'scene3d' && (s0.at || 0) > at0) { await sleep(20); if (!app.querySelector('.s3g-trail')) return 'globe: the sailed leg is not drawn';
              const nt = (app.querySelector('.s3-note') || {}).textContent || '', ln = d.route[s0.at][1].replace(/\*/g, ''); if (nt.indexOf(ln) !== 0) return 'globe: the stop’s line does not show under the globe ("' + nt + '")';
              out.did.trail = 1;
              if (s0.at === d.route.length - 1) { if (!/home from the east/.test(nt)) return 'globe: the done line does not say home from the east ("' + nt + '")'; out.did.done = 1; } }
            await sleep(3); continue; }
          if (st !== 'q') { const opt = app.querySelector('[data-ob=rpick]:not([disabled]), [data-ob=hpick]:not([disabled]), [data-ob=wpick]:not([disabled])');
            if (opt) { let el = opt; if (opt.dataset.ob === 'rpick') { const q = p.ob.bite.ready[p.ob.ri]; el = app.querySelector('[data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]'); }
              if (opt.dataset.ob === 'wpick') el = app.querySelector('[data-ob=wpick][data-k="' + +p.ob.who.a + '"]'); el.click(); await sleep(3); continue; }
            const go = app.querySelector('.ob-foot .ob-go'); if (!go) return st + ': no forward button'; go.click(); await sleep(3); continue; }
          const it = p.items[p.i]; p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
          answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct); await sleep(2); next(); await sleep(2); }
        if (!(A.st.skills[FIX] && A.st.skills[FIX].m)) return 'the lesson did not reach "mastered" (stage ' + (A.play && A.play.ob && A.play.ob.stage) + ')';
        return ''; };
      const e = await play({ do: [Object.assign({}, G), cloze], your: [order, Object.assign({}, G), cloze] }); if (e) out.bad.push(e);
      if (keep) ONE_BITE[FIX] = keep; else delete ONE_BITE[FIX]; window.OB_LIVE = prev; A.overlay = null; A.play = null; A.view = 'hub'; render();
      return out;
    } finally { if (ss) ss.speak = realSpeak; }
  }, [require('./onebite.js').obkStep.toString(), MAG]).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 300)], did: {} }));
  r.bad.forEach(b => fails.push('scene3d globe: ' + b));
  if (!r.bad.length) { const missing = ['turn', 'finger', 'round', 'home', 'miss', 'trail', 'done'].filter(k => !r.did[k]); if (missing.length) fails.push('scene3d globe: never checked: ' + missing.join(', ')); }
  if (!fails.length) oks.push('scene3d globe (KIT-WISHLIST 29): Magellan’s route sails west on every leg, at sea, round the world once; he turns the globe and taps each stop to "mastered"; a stop too far teaches; every dot a 44 px target under his finger; home comes back from the east; bad data refused by name');
  return { fails, oks };
};
