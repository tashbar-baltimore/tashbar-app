/* map base 'atlantic' (src/CoreKitActs.html, KIT-WISHLIST line 28, kit-4, 2026-11-30): the whole Atlantic, with Europe and Spain, Africa,
   the Caribbean islands and the Americas, the compass rose and "You are here" at Baltimore. Played inside the REAL One Bite player, by tap only,
   as a TEST- boy: Columbus's trip (Spain, the ocean, the islands, the Americas) and the Jewish history trip (Recife to New Amsterdam) both play to
   "mastered", a wrong place is a miss with its hint, a place that is not on this base is refused and named. Every direction on it is true
   (Spain is east of Baltimore, the islands south-west of Spain, Recife south of the equator). No pin is cut off by the map's edge, no two pins
   sit on top of each other, nothing is under the Check bar, and nothing scrolls sideways. Run at 360, 390 px and 1366 x 768 from tests/lib/core.js. */
module.exports = async function (pg) {
  const fails = [], oks = [];
  const r = await pg.evaluate(async (stepSrc) => {
    const out = { bad: [], seen: {}, did: {} }, sleep = ms => new Promise(x => setTimeout(x, ms)), step = (0, eval)('(' + stepSrc + ')');
    if (window.speechSynthesis && !window.__maSpeak) { window.__maSpeak = speechSynthesis.speak; speechSynthesis.speak = u => { try { if (u && u.onend) u.onend(); } catch (e) {} }; }
    for (let i = 0; i < 100 && !(window.TLCORE && TLCORE.actsJoined); i++) await sleep(50);
    const T = OBK.types.map; if (!T) { out.bad.push('map is not in the Activity Kit'); return out; }
    const st = (tap, line, say, hint) => ({ tap, line, say, hint });
    const so = (x, o) => Object.assign(x, { o });
    const COL = { type: 'map', map: 'atlantic', steps: [so(st('spain', 'Columbus set out from Spain in 1492.', 'Tap Spain.', 'Spain is the south-west corner of Europe, by the ocean.'), ['spain', 'africa', 'islands', 'americas']),
      so(st('atlantic', 'He sailed west, hoping to reach Asia.', 'Tap the ocean he crossed.', 'West is left on the compass.'), ['atlantic', 'africa', 'islands', 'americas']), so(st('islands', 'After ten weeks he reached small islands.', 'Tap the islands he reached.', 'Keep going west.'), ['islands', 'africa', 'americas']),
      so(st('americas', 'These islands are part of the Americas. Millions of people already lived there.', 'Tap the Americas.', 'The Americas are the two big lands around the islands.'), ['americas', 'africa', 'europe'])] };
    { const e = OBK.err({ type: 'map', map: 'atlantic', extra: ['europe'], steps: [st('spain', 'x y', 'Tap Spain.')] }, 'B23'); if (!/spain and europe sit too close/.test(e)) out.bad.push('offering Spain and Europe on one step must be refused (too close on a phone), got "' + e + '"'); }
    const JH = { type: 'map', map: 'atlantic', extra: ['spain', 'islands'], steps: [st('recife', 'The Jews of Recife had to leave in 1654.', 'Tap Recife.', 'Recife is in South America, south of the equator.'),
      st('newamsterdam', 'Twenty-three of them reached New Amsterdam.', 'Tap New Amsterdam.', 'Go north, up the coast of North America.')] };
    /* bad data: a place that is not on this base is refused and named */
    { const e = OBK.err(Object.assign({}, COL, { steps: [st('lebanon', 'x y', 'Tap it.')] }), 'B23'); if (!/tap must be a place on the atlantic map/.test(e) || !/spain/.test(e) || !/recife/.test(e)) out.bad.push('a place not on the atlantic map must be refused, naming the places it has (got "' + e + '")'); }
    { const e = OBK.err(Object.assign({}, COL, { extra: ['egypt'] }), 'B23'); if (!/egypt is not on the atlantic map/.test(e)) out.bad.push('an extra that is not on the atlantic map must be refused and named (got "' + e + '")'); }
    [COL, JH].forEach(d => { const e = OBK.err(d, 'B23'); if (e) out.bad.push('good atlantic data was refused: ' + e); });
    /* every direction is true: the pins sit where the places are */
    { const v = T.view(Object.assign({}, COL, { steps: ['spain', 'atlantic', 'islands', 'americas', 'africa', 'europe', 'recife', 'newamsterdam'].map(k => st(k, 'x y', 'Tap it.')) }), T.init(), {});
      const at = {}; (v.match(/data-k="[a-z]+" style="left:clamp\(23px,[\d.]+%[^"]*top:clamp\(23px,[\d.]+%/g) || []).forEach(m => { const k = m.match(/data-k="([a-z]+)"/)[1], n = m.match(/clamp\(23px,([\d.]+)%/g).map(x => +x.match(/([\d.]+)%/)[1]); at[k] = n; });
      const star = (v.match(/<path d="M([\d.]+) ([\d.]+)L[^"]*" fill="#E0AE4F"/) || []); const B = star.length ? [+star[1] / 10, null] : null;
      if (Object.keys(at).length !== 8) out.bad.push('the atlantic base must have 8 places with pins (got ' + Object.keys(at).join(', ') + ')');
      else { const E = (a, b) => at[a][0] > at[b][0], N = (a, b) => at[a][1] < at[b][1];
        if (!E('spain', 'americas') || !E('europe', 'atlantic') || !E('africa', 'islands')) out.bad.push('directions: Europe, Spain and Africa must be east (right) of the ocean and the Americas');
        if (!N('newamsterdam', 'islands') || !N('islands', 'recife') || !N('spain', 'africa')) out.bad.push('directions: New Amsterdam north of the islands, the islands north of Recife, Spain north of Africa');
        if (!B || !(B[0] < at.atlantic[0])) out.bad.push('"You are here" (Baltimore) must be west of the ocean'); }
      if (!/You are here/.test(v) || !/Baltimore/.test(v) || !/compass: north is up/.test(v)) out.bad.push('the atlantic base must show the compass rose and "You are here" at Baltimore'); }
    /* every base: no pin is cut off by the map's edge, in a box as narrow as a phone learn card and as wide as a Chromebook */
    for (const w of [230, 640]) { const host = document.createElement('div'); host.className = 'obk'; host.style.cssText = 'position:absolute;left:0;top:0;width:' + w + 'px'; document.body.appendChild(host);
      T.bases().forEach(b => { const pl = T.places(b); if (!pl.length) return; const d = { type: 'map', map: b, steps: pl.map(k => st(k, 'x y', 'Tap it.')) }; host.innerHTML = T.view(d, T.init(), {});
        const bx = host.querySelector('.cka-gm'); if (!bx) return; const bb = bx.getBoundingClientRect();
        const cut = [...host.querySelectorAll('.cka-pin')].find(e => { const r = e.getBoundingClientRect(); return r.left < bb.left - 1 || r.right > bb.right + 1 || r.top < bb.top - 1 || r.bottom > bb.bottom + 1; });
        if (cut) out.bad.push('base ' + b + ': the pin for ' + cut.dataset.k + ' is cut off by the map edge in a ' + w + ' px box'); });
      if (w === 230) { const d = { type: 'map', map: 'atlantic', steps: T.places('atlantic').map(k => st(k, 'x y', 'Tap it.')) }; host.innerHTML = T.view(d, T.init(), {});
        const ap = T.apart('atlantic').map(x => x.slice().sort().join('+')), pins = [...host.querySelectorAll('.cka-pin')]; for (let a = 0; a < pins.length; a++) for (let b = a + 1; b < pins.length; b++) { const A1 = pins[a].getBoundingClientRect(), B1 = pins[b].getBoundingClientRect(), dd = Math.hypot(A1.left - B1.left, A1.top - B1.top);
          if (ap.indexOf([pins[a].dataset.k, pins[b].dataset.k].sort().join('+')) >= 0) continue;   /* a pair the base never lets a lesson offer together (apart) */
          if (dd < 46) out.bad.push('atlantic at 230 px: the ' + pins[a].dataset.k + ' and ' + pins[b].dataset.k + ' pins overlap (' + Math.round(dd) + ' px apart, a pin is 46)'); }
        const sv = host.querySelector('.cka-gm svg'), star = sv.querySelector('path[fill="#E0AE4F"]').getBoundingClientRect(), na = host.querySelector('.cka-pin[data-k="newamsterdam"]').getBoundingClientRect();
        const sx = star.left + star.width / 2, sy = star.top + star.height / 2;
        if (!(na.left + 23 > sx && na.top + 23 < sy)) out.bad.push('the New Amsterdam pin must be north-east of Baltimore (it is north-east of it in real life)');
        host.innerHTML = T.view(Object.assign({}, d, { show: ['newamsterdam'], steps: [st('spain', 'x y', 'Tap it.')] }), T.init(), {});
        const lab = [...host.querySelectorAll('text')].find(e => /New Amsterdam/.test(e.textContent)), st2 = host.querySelector('path[fill="#E0AE4F"]').getBoundingClientRect();
        if (!lab) out.bad.push('the New Amsterdam label is missing once it is found'); else { const lb = lab.getBoundingClientRect(); if (!(lb.left + lb.width / 2 > st2.left + st2.width / 2 && lb.top + lb.height / 2 < st2.top + st2.height / 2)) out.bad.push('the New Amsterdam label must be north-east of Baltimore'); } }
      host.remove(); }
    /* in the real player, at this screen size */
    const app = document.getElementById('app'), FIX = 'MATH.OPS.L02.09', keep = ONE_BITE[FIX], prev = window.OB_LIVE; window.OB_LIVE = 'test';
    const base = { band: 'E45', pic: '🗺️', today: 'Kit test lesson', why: 'Testing the Atlantic map.', watch: { q: 'Watch', steps: ['One.', 'Two.'] }, oops: { wrong: '1', right: '2', why: 'x' }, ways: ['a', 'b'] };
    const cloze = { type: 'cloze', t: 'Columbus sailed ___ from Spain.', o: ['west', 'east'], a: 'west' }, order = { type: 'order', steps: ['Spain', 'the ocean', 'the islands'] };
    const ft = () => (document.querySelector('#app .ob-foot') || { getBoundingClientRect: () => ({ top: innerHeight }) }).getBoundingClientRect().top;
    for (const [i, G] of [[0, [COL, JH]], [1, [JH, COL]]]) {
      ONE_BITE[FIX] = Object.assign({}, base, { do: [Object.assign({}, G[0]), Object.assign({}, cloze)], your: [Object.assign({}, G[1]), Object.assign({}, order), Object.assign({}, cloze)] });
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.view = 'hub'; render();
      await sleep(15); startMission('MATH', FIX, 'skill'); await sleep(20);
      const p = A.play; if (!p || !p.ob) { out.bad.push('the made-up lesson did not open'); break; }
      let n = 0, err = '', lastSig = '';
      while (A.view === 'play' && A.play === p && n++ < 300) {
        const stg = p.ob.stage;
        if (stg === 'do' || stg === 'your') { const k = p.ob.kit, d = k.acts[k.i], s0 = k.s;
          if (d.type === 'map') { const sig = stg + k.i + ':' + s0.k + ':' + s0.misses;
            if (sig !== lastSig) { lastSig = sig; await sleep(30); d.steps.forEach(x => { if (s0.k < d.steps.length && d.steps[s0.k].tap === x.tap) out.seen[x.tap] = 1; });
              if (document.documentElement.scrollWidth > innerWidth + 1) { err = 'scrolls sideways at ' + innerWidth + ' px'; break; }
              const box = app.querySelector('.cka-gm'), pins = [...app.querySelectorAll('.cka-pin')]; if (!box) { err = 'no map'; break; }
              const bb = box.getBoundingClientRect();
              const cut = pins.find(e => { const b = e.getBoundingClientRect(); return b.left < bb.left - 1 || b.right > bb.right + 1 || b.top < bb.top - 1 || b.bottom > bb.bottom + 1; });
              if (cut) { err = 'a pin is cut off by the edge of the map at ' + innerWidth + ' px (' + cut.dataset.k + ')'; break; }
              for (let a = 0; a < pins.length && !err; a++) for (let b = a + 1; b < pins.length; b++) { const A1 = pins[a].getBoundingClientRect(), B1 = pins[b].getBoundingClientRect(), dd = Math.hypot(A1.left - B1.left, A1.top - B1.top);
                if (dd < 46) { err = 'two pins sit on top of each other at ' + innerWidth + ' px (' + pins[a].dataset.k + ' and ' + pins[b].dataset.k + ', ' + Math.round(dd) + ' px apart)'; break; } }
              if (err) break;
              const small = pins.filter(e => { const b = e.getBoundingClientRect(); return Math.min(b.width, b.height) < 44; }); if (small.length) { err = 'a pin is smaller than 44 px'; break; }
              const phone = innerWidth < 600; if (phone) scrollTo(0, document.documentElement.scrollHeight); const under = pins.filter(e => e.getBoundingClientRect().bottom > ft() + 1); if (phone) scrollTo(0, 0);
              if (under.length) { err = 'a pin is under the Check bar at ' + innerWidth + ' px even after scrolling (' + under[0].dataset.k + ')'; break; }
              if (stg === 'do' && s0.misses && !out.did.miss) { if (!/south-west corner|south of the equator|Go north/.test(s0.msg || '')) { err = 'a wrong place must give its hint (got "' + s0.msg + '")'; break; } out.did.miss = 1; } }
            if (d.steps[s0.k] && d.steps[s0.k].tap === 'atlantic' && !out.did.water) {   /* he taps the open water itself (30 N, 50 W), not the pin */
              const sv = app.querySelector('.cka-gm svg'); sv.scrollIntoView({ block: 'center' }); await sleep(30); const sb = sv.getBoundingClientRect(), f = T.pt('atlantic', [30, -50]);
              const el = document.elementFromPoint(sb.left + f[0] * sb.width, sb.top + f[1] * sb.height); if (!el || el.getAttribute('data-gm') !== 'atlantic') { err = 'the open Atlantic water (30 N, 50 W) cannot be tapped at ' + innerWidth + ' px (' + (el ? el.outerHTML.slice(0, 60) : 'nothing') + ')'; break; }
              el.dispatchEvent(new MouseEvent('click', { bubbles: true })); await sleep(40);
              if (!s0.got.atlantic) { err = 'tapping the open Atlantic water did not find the Atlantic'; break; }
              if (!app.querySelector('.cka-gm svg polygon[fill="#5FA8E3"]')) { err = 'the Atlantic must light up when it is found'; break; }
              out.did.water = 1; scrollTo(0, 0); continue; }
            const a = step(stg === 'do'); if (/^no |unknown|map has/.test(a || '')) { err = stg + ' ' + (k.i + 1) + ': ' + a; break; } await sleep(3); continue; }
          const a = step(false); if (/^no |unknown/.test(a || '')) { err = stg + ' ' + (k.i + 1) + ' (' + d.type + '): ' + a; break; } await sleep(3); continue; }
        if (stg !== 'q') { const o = app.querySelector('[data-ob=rpick]:not([disabled])'); if (o) { const q = p.ob.bite.ready[p.ob.ri]; app.querySelector('[data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]').click(); await sleep(3); continue; }
          const go = app.querySelector('.ob-foot .ob-go'); if (!go) { err = stg + ': no forward button'; break; } go.click(); await sleep(3); continue; }
        const it = p.items[p.i]; p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
        answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct); await sleep(2); next(); await sleep(2); }
      if (!err && !(A.st.skills[FIX] && A.st.skills[FIX].m)) err = 'the lesson did not reach "mastered" (stage ' + (A.play && A.play.ob && A.play.ob.stage) + ')';
      if (err) out.bad.push('lesson ' + (i + 1) + ': ' + err);
    }
    if (innerWidth < 600) {   /* the real lesson: SS.HIST.L05.01 learn 2 on a phone, where the map is narrowest */
      A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 4; A.view = 'hub'; render();
      await sleep(15); startMission('SS', 'SS.HIST.L05.01', 'skill'); await sleep(30); let n = 0, done = false;
      while (A.play && n++ < 80 && !done) { const box = app.querySelector('.cka-gm');
        if (box) { const bb = box.getBoundingClientRect(), pins = [...app.querySelectorAll('.cka-pin')]; out.did.lesson = 1; done = true;
          for (let a = 0; a < pins.length; a++) for (let b = a + 1; b < pins.length; b++) { const A1 = pins[a].getBoundingClientRect(), B1 = pins[b].getBoundingClientRect(), dd = Math.hypot(A1.left - B1.left, A1.top - B1.top);
            if (dd < 46) out.bad.push('SS.HIST.L05.01 learn 2 at ' + innerWidth + ' px: the ' + pins[a].dataset.k + ' and ' + pins[b].dataset.k + ' pins overlap (' + Math.round(dd) + ' px apart, a pin is 46)'); }
          if (pins.some(e => { const r = e.getBoundingClientRect(); return r.left < bb.left - 1 || r.right > bb.right + 1 || r.top < bb.top - 1 || r.bottom > bb.bottom + 1; })) out.bad.push('SS.HIST.L05.01 learn 2 at ' + innerWidth + ' px: a pin is cut off');
          [...box.querySelectorAll('g[aria-label^="compass"] text')].filter(e => getComputedStyle(e).display !== 'none').forEach(e => { const px = e.getScreenCTM().a * parseFloat(e.getAttribute('font-size'));
            if (px < 11) out.bad.push('SS.HIST.L05.01 learn 2 at ' + innerWidth + ' px: the compass letter ' + e.textContent + ' is ' + px.toFixed(1) + ' px (11 or more to read it)'); });
          break; }
        const o = app.querySelector('[data-ob=rpick]:not([disabled])'); if (o) { const q = A.play.ob.bite.ready[A.play.ob.ri]; app.querySelector('[data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]').click(); await sleep(10); continue; }
        if (A.play.ob.kit && !A.play.ob.kit.s.over) { step(false); await sleep(10); continue; }
        const go = app.querySelector('.ob-foot .ob-go'); if (!go) break; go.click(); await sleep(15); }
      if (!out.did.lesson) out.bad.push('SS.HIST.L05.01 learn 2 (the map) was never reached at ' + innerWidth + ' px'); }
    if (keep) ONE_BITE[FIX] = keep; else delete ONE_BITE[FIX]; window.OB_LIVE = prev; A.overlay = null; A.play = null; A.view = 'hub'; render();
    return out;
  }, require('./onebite.js').obkStep.toString()).catch(e => ({ bad: ['crashed: ' + String(e).slice(0, 300)], seen: {}, did: {} }));
  await pg.evaluate(() => { if (window.__maSpeak && window.speechSynthesis) { speechSynthesis.speak = window.__maSpeak; delete window.__maSpeak; } }).catch(() => {});
  r.bad.forEach(b => fails.push('map atlantic: ' + b));
  const missing = ['spain', 'atlantic', 'islands', 'americas', 'recife', 'newamsterdam'].filter(k => !r.seen[k]).concat(r.did.miss ? [] : ['a wrong place']).concat(r.did.water ? [] : ['a tap on the open water']);
  if (missing.length) fails.push('map atlantic: never played: ' + missing.join(', '));
  if (!fails.length) oks.push('map atlantic: Columbus west from Spain and Recife to New Amsterdam play by tap to "mastered"; true directions, compass and "You are here" at Baltimore; no pin cut off or on top of another, none under Check; places not on the base refused and named');
  return { fails, oks };
};
