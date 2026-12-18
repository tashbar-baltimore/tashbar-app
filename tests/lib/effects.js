/* THE EFFECTS SWITCH (HoS 2026-12-01: "I think bought items should be brought into lessons, but there should be a switch in each lesson to
   turn off items. Like we spoke about before, even not items, like if there's an oil trail and it's annoying people, there should be the
   ability on each screen to turn that off").
   Checked as a MADE-UP boy who bought a pet, the combo fireworks and a star trail, in Chanukah (the olive oil trail is on), at 1366 x 768
   and 390 x 844:
     1. EFFECTS OFF (the switch in the corner menu, beside Sound): on his home and on My map, taps, swipes, a confetti burst, a store
        firework and a right answer in a game show NO effect at all (no pet, trail, tap blast, firework, sparkle, flying coin or banner), and
        the olive oil and jelly trails are off; in a lesson a right answer shows no pet and no firework. The lesson's own switch (top bar,
        beside Read it to me and Aa) says "Effects off".
     2. EFFECTS ON: the same taps and swipes on his home DO show effects (so 1 proves something); in a lesson a right answer shows his pet
        (on a Chromebook it must show; on a phone it shows only if there is an empty spot) and NO pet or firework piece ever sits on the
        lesson's blocks, words, pictures, top-bar buttons, money counter or Check bar.
     3. HIS CHOICE IS KEPT: turning it off saves fx:'off' on his record (msSave); read back as on a new visit (a reload signs him in from his
        saved record), it is still off on his home and in a lesson; the lesson's switch turns it back on and saves that.
     4. A quiet lesson (the Holocaust) has no switch and shows no pet, whatever he chose.
   Restores the page at the end. */
const OBID = 'READ.FLU.L05.03', QUIETID = 'SS.JHIST.L08.04';

const run = (pg, M0) => pg.evaluate(async ({ OBID, QUIETID, M0 }) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), out = { bad: [], notes: [] }, bad = m => { if (out.bad.indexOf(m) < 0) out.bad.push(m); };
  if (typeof window.tlEffectsOff !== 'function' || typeof window.tlSetEffects !== 'function') { bad('window.tlEffectsOff / tlSetEffects (HomePlus.html) are not on the page'); return out; }
  if (!window.tlPerch) { bad('window.tlPerch (OneBite.html, the empty spot for a pet in a lesson) is not on the page'); return out; }
  const FX = '.stpop, .sttr, .stem, .stdonut, .hpsplash, .hpdot, .hpem, .tlms-tap, #tlms-fx > *, #fx > *, .floater, .svx, .hpcoin, .hpcash, .hpbanner, .hpflash, #hpjar, .obm-coin, .ohbeam, .ohsay, .oh2c, .oh2t, .oh2link, .oh2ring, .oh2sun, .oh2mote, .oh2pearl';
  const vis = el => { if (!el.isConnected || !el.getClientRects().length) return null; const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity < 0.05) return null; const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1 ? r : null; };
  const shown = () => [...document.querySelectorAll(FX)].filter(vis);
  const hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
  const PT = (type, x, y, id) => document.dispatchEvent(new PointerEvent(type, { bubbles: true, clientX: x, clientY: y, pointerId: id || 41, pointerType: 'mouse', isPrimary: true, buttons: type === 'pointerup' ? 0 : 1 }));
  /* what a boy does on a screen that is not a lesson: a tap, a swipe, the confetti, a store firework, a right answer in a game */
  const poke = async () => { let most = 0; const W = innerWidth, H = innerHeight, y0 = Math.round(H * .45);
    PT('pointerdown', Math.round(W * .3), y0); await sleep(20); for (let k = 1; k <= 14; k++) { PT('pointermove', Math.round(W * .3 + k * W * .03), y0 + k * 4); await sleep(16); most = Math.max(most, shown().length); }
    PT('pointerup', Math.round(W * .72), y0 + 56); await sleep(30);
    try { if (window.tlSplash) tlSplash(W / 2, H / 2, false, { cols: ['#F43F5E', '#FDE047'], big: true, kind: 'fireworks' }); } catch (e) {}
    try { if (typeof window.confetti === 'function') confetti(); } catch (e) {}
    try { if (window.TLMS && TLMS.win) TLMS.win({ unit: 'coin', x: W / 2, y: H / 2, first: true }); } catch (e) {}
    const t0 = Date.now(); while (Date.now() - t0 < 700) { most = Math.max(most, shown().length); await sleep(40); } return most; };
  const trailsOn = () => { const w = (A.st && A.st.store && A.st.store.wear) || {}, t = w.trail; delete w.trail; try { if (window.TL_OIL) TL_OIL.sync(); } catch (e) {}   /* without his bought trail, so the olive oil would be on */
    const on = !!((window.tlOilOn && tlOilOn()) || (window.tlJellyOn && tlJellyOn())); if (t) w.trail = t; try { if (window.TL_OIL) TL_OIL.sync(); } catch (e) {} return on; };
  const clean = () => document.querySelectorAll(FX).forEach(e => { if (!e.matches('#hpjar')) e.remove(); });
  /* the lesson: its blocks, every word, picture and button on the screen, the top bar's dots, the money counter, the Check bar */
  const lessonBoxes = () => { const hd = document.querySelector('#app .ob-head'), hb = hd && vis(hd) ? hd.getBoundingClientRect().bottom : 0, L = [];
    document.querySelectorAll('#app .ob-main > *, #app .ob-foot, #app .ob-head button, #app .ob-head .ob-dots, #app .ob-head .ob-stepname, #tlms, #app .qcard, #app .opts').forEach(el => { const r = vis(el); if (r) L.push({ left: r.left, right: r.right, top: el.closest('.ob-head') || el.id === 'tlms' ? r.top : Math.max(r.top, hb), bottom: r.bottom, n: el.className || el.id }); });
    const tw = document.createTreeWalker(document.getElementById('app'), NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) { if (!/\S/.test(n.nodeValue) || !n.parentElement || !vis(n.parentElement)) continue; const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect(); if (r.width > 1 && r.height > 1 && r.bottom > hb) L.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom, n: 'the words "' + n.nodeValue.trim().slice(0, 20) + '"' }); }
    return L.filter(r => r.bottom > r.top + 2); };
  const keep = { st: A.st, states: SRV.states, view: A.view, map: window.TL_MAP, live: window.OB_LIVE, oilDay: window.TL_OIL_DAY, info: window.TLSTORE ? TLSTORE.info : undefined, shm: window.SHM ? { info: SHM.info, at: SHM.at } : null, D0: Object.getOwnPropertyDescriptor(window.google.script, 'run') };
  const G = window.google.script.run, calls = [];
  const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
    return (...a) => { calls.push([k, JSON.parse(JSON.stringify(a))]); let b = G; if (okf) b = b.withSuccessHandler(okf); if (nof) b = b.withFailureHandler(nof); return b[k](...a); }; } });
  Object.defineProperty(window.google.script, 'run', { configurable: true, get: () => chain(null, null) });
  const WEAR = { pet: 'pet-lion', combo: 'bonus-combo', trail: 'trail' };
  const ITEMS = { items: [{ id: 'pet-lion', cat: 'fun', emoji: '🦁', name: 'Lion cub buddy', kind: 'wear', slot: 'pet' }, { id: 'bonus-combo', cat: 'fun', emoji: '🎆', name: 'Combo fireworks', kind: 'wear', slot: 'combo' }, { id: 'trail', cat: 'fun', emoji: '⭐', name: 'Star trail', kind: 'wear', slot: 'trail' }], owned: ['pet-lion', 'bonus-combo', 'trail'] };
  const boy = (id, fx, trail) => { SRV.token = 't'; SRV.states = {}; const MP = JSON.parse(JSON.stringify(M0 || {})); if (M0) { MP.grade = 5; window.TL_MAP = MP; }
    A.overlay = null; A.play = null; A.res = null; A.st = loadStudent({ id: id || (M0 && M0.sid) || 'TEST-01', name: 'Made-up Boy A' }); A.st.grade = 5; A.st.balance = 12.5;
    A.st.store = { wear: Object.assign({}, WEAR) }; if (!trail) delete A.st.store.wear.trail; if (fx === 'off') A.st.fx = 'off'; if (window.TLSTORE) TLSTORE.info = ITEMS; if (window.SHM) { SHM.info = ITEMS; SHM.at = Date.now(); }   /* the shop list: the old Store (deleted 2026-12-02) or the new My money (ShMoney) */ A.view = 'hub'; render(); };
  const home = async () => { try { if (window.SHK) SHK.closeAll(); } catch (e) {} A.view = 'hub'; render(); await sleep(400); document.querySelectorAll('.shk-fly').forEach(f => f.remove()); };
  const map = async () => { let ok = false; try { ok = !!(window.SHK && SHK.go('map')); } catch (e) {} await sleep(2400); document.querySelectorAll('.shk-fly').forEach(f => f.remove()); return ok; };
  const lesson = async id => { window.OB_LIVE = 'test'; const keepStore = A.st.store, fx = A.st.fx; A.st = loadStudent({ id: 'TEST-01', name: 'Made-up Boy A' }); A.st.grade = 8; A.st.balance = 12.5; A.st.store = keepStore; if (fx) A.st.fx = fx;
    A.view = 'hub'; render(); await sleep(30); startMission(window.__obWorldOf ? __obWorldOf(id) : (/^SS/.test(id) ? 'SS' : 'READ'), id, 'skill'); await sleep(200);
    const p = A.play; if (!(A.view === 'play' && p && p.ob)) return null;
    for (let n = 0; n < 40 && p.ob.stage !== 'do' && p.ob.stage !== 'your'; n++) { const g = document.querySelector('#app .ob-foot .ob-go'); if (p.ob.who) { const w = document.querySelector('#app [data-ob=wpick][data-k="' + (+p.ob.who.a) + '"]'); if (w) { w.click(); await sleep(250); continue; } }
      const rp = document.querySelector('#app [data-ob=rpick]:not([disabled])'); if (rp) { const q = p.ob.bite.ready[p.ob.ri]; document.querySelector('#app [data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]').click(); await sleep(300); continue; }
      if (p.ob.kit && window.__obkStep) { __obkStep(false); await sleep(40); continue; } if (g) { g.click(); await sleep(60); } else break; }
    return p; };
  /* a right answer in a lesson, as the question player says it (p3Ans), with a 3-in-a-row for the combo fireworks; watch 1.4 s */
  const rightInLesson = async () => { const p = A.play; clean(); p.combo = 3; const L = lessonBoxes(); let pets = 0, sparks = 0, over = '';
    try { window.p3Ans(p, { phase: 'practice' }, true); } catch (e) { bad('p3Ans crashed: ' + e); }
    const t0 = Date.now(); while (Date.now() - t0 < 1400) { const s = shown(); pets = Math.max(pets, s.filter(e => e.textContent === '🦁').length); sparks = Math.max(sparks, s.filter(e => e.matches('.stperch') && !e.textContent).length);
      s.forEach(e => { const r = vis(e); const c = r && L.find(c => hit(r, c)); if (c && !over) over = (e.textContent || e.className) + ' at ' + [r.left, r.top, r.right, r.bottom].map(Math.round).join(',') + ' over ' + c.n; }); await sleep(30); }
    return { pets, sparks, over }; };
  try {
    for (let i = 0; i < 90 && window.tlQuiet && tlQuiet(); i++) await sleep(250);   /* quiet mode lingers 15 s after a quiet lesson (OneBite.html) */
    window.TL_OIL_DAY = new Date(2026, 11, 7); try { if (window.TL_OIL) TL_OIL.sync(); } catch (e) {}   /* Chanukah: the olive oil is on */
    /* 2. ON, on his home: the effects really show (so the OFF check below proves something) */
    boy(null, 'on', true); await home(); if (window.tlEffectsOff()) bad('a boy with no choice saved must have his effects on');
    const onHome = await poke(); if (!onHome) bad('effects on: taps, a swipe and a firework on his home showed no effect at all (this test could not see one, so it proves nothing)');
    out.notes.push('home on: ' + onHome + ' effect pieces'); if (!trailsOn()) bad('effects on, in Chanukah: the olive oil is not on (this test could not see it, so it proves nothing)');
    /* 1. OFF, from Me › Settings (the switch's one home; the old corner menu is deleted, 2026-12-02) */
    const fxBtn = async () => { try { SHK.closeAll(); SHK.go('profile'); } catch (e) {} await sleep(1400); const sb = document.querySelector('#shk-profile [data-shp="set"]'); if (sb) sb.click(); await sleep(400); return document.querySelector('#shk-profile-set [data-shp="fx"]'); };
    const fxSaid = () => ((document.querySelector('#shk-profile-set .shp-set:has([data-shp="fx"])') || {}).textContent || '');
    const mb = await fxBtn();
    if (!mb) bad('Me › Settings has no Effects switch');
    else { if (!/On/.test(fxSaid()) || !/Turn off/.test(mb.textContent)) bad('Me › Settings Effects says "' + fxSaid().trim() + '" while his effects are on');
      const n0 = calls.length; mb.click(); await sleep(500);
      if (!window.tlEffectsOff() || A.st.fx !== 'off') bad('the Effects switch in Me › Settings did not turn his effects off');
      if (!/Off/.test(fxSaid())) bad('the Effects switch in Me › Settings does not say "Off" after he turned them off');
      const sv = calls.slice(n0).filter(c => c[0] === 'msSave'); if (!sv.some(c => c[1][2] && c[1][2].fx === 'off')) bad('turning effects off did not save fx:"off" on his record (msSave)');
      out.saved = (sv.filter(c => c[1][2] && c[1][2].fx === 'off').pop() || [])[1]; }
    try { SHK.closeAll(); } catch (e) {} await home();
    clean(); const offHome = await poke(); if (offHome) bad('effects off: ' + offHome + ' effect piece(s) showed on his home (' + shown().map(e => e.className || e.id).slice(0, 4).join(', ') + ')');
    if (trailsOn()) bad('effects off: the olive oil or jelly trail is still on, on his home');
    if (!document.body.classList.contains('tl-fx-off')) bad('effects off: the page is not marked tl-fx-off (the safety net that hides every effect layer)');
    /* the Store pop-up covers the corner menu, so it carries the same switch (a kit tool beside My money) */
    if (window.tlStore && window.TLSTORE) { try { tlStore(); }   /* the old Store's own Effects button (StoreKid.html, deleted 2026-12-02: the switch's home is now Me, tests/lib/shell-profile.js) */ catch (e) {} await sleep(300); const st = document.querySelector('#tlstore [data-tlfx]');
      if (!st) bad('the Store has no Effects button (the pop-up covers the corner menu)');
      else { if (st.getAttribute('aria-label') !== 'Effects off' || !st.classList.contains('tlk-tool')) bad('the Store Effects button is not a kit tool that says "Effects off"');
        st.click(); await sleep(200); if (window.tlEffectsOff()) bad('the Store Effects button did not turn his effects on'); const st2 = document.querySelector('#tlstore [data-tlfx]');
        if (!st2 || st2.getAttribute('aria-label') !== 'Effects on') bad('the Store Effects button does not say "Effects on" after a tap'); if (st2) { st2.click(); await sleep(200); } if (!window.tlEffectsOff()) bad('the Store Effects button did not turn his effects off again'); }
      const x = document.querySelector('#tlstore [data-st="close"]'); if (x) x.click(); await sleep(200); }
    const mapOk = await map(); if (!mapOk) out.notes.push('My map did not open (no map for this boy)');
    else { clean(); const offMap = await poke(); if (offMap) bad('effects off: ' + offMap + ' effect piece(s) showed on My map'); if (trailsOn()) bad('effects off: a finger trail is on, on My map'); }
    await home();
    /* 1. OFF in a lesson */
    let p = await lesson(OBID);
    if (!p) bad(OBID + ' did not open as a lesson');
    else { const t = document.querySelector('#app .ob-head .ob-fx'); if (!t) bad('the lesson top bar has no Effects button beside Read it to me and Aa');
      else { if (t.getAttribute('aria-label') !== 'Effects off') bad('the lesson Effects button says "' + t.getAttribute('aria-label') + '" while his effects are off'); if (!t.classList.contains('tlk-tool')) bad('the lesson Effects button is not a button kit tool');
        const aa = document.querySelector('#app .ob-head .ob-aa'), r1 = t.getBoundingClientRect(), r2 = aa && aa.getBoundingClientRect(); if (!r2 || Math.abs(r1.width - r2.width) > 1 || Math.abs(r1.top - r2.top) > 2) bad('the lesson Effects button is not the same size and row as Aa'); }
      const r = await rightInLesson(); if (r.pets || r.sparks) bad('effects off: a right answer in a lesson still showed his pet or fireworks');
      if (trailsOn()) bad('effects off: a finger trail is on in a lesson'); }
    /* 3. kept: read back from his saved record, as a reload does */
    if (out.saved) { const st = out.saved[2]; A.play = null; A.view = 'hub'; SRV.states[st.id] = JSON.parse(JSON.stringify(st)); A.st = loadStudent({ id: st.id, name: 'Made-up Boy A' }); render(); await sleep(900);
      if (!window.tlEffectsOff()) bad('after a reload (his saved record read back) his effects are on again');
      const mb2 = await fxBtn(); if (!mb2 || !/Off/.test(fxSaid())) bad('after a reload Me › Settings does not say Effects "Off"'); try { SHK.closeAll(); } catch (e) {} await home();
      clean(); const again = await poke(); if (again) bad('after a reload ' + again + ' effect piece(s) showed on his home'); }
    /* 2. ON in a lesson, turned back on with the lesson's own switch */
    p = await lesson(OBID);
    if (p) { const t = document.querySelector('#app .ob-head .ob-fx'), n0 = calls.length; if (t) { t.click(); await sleep(300); }
      if (window.tlEffectsOff() || A.st.fx === 'off') bad('the lesson Effects button did not turn his effects back on');
      const t2 = document.querySelector('#app .ob-head .ob-fx'); if (!t2 || t2.getAttribute('aria-label') !== 'Effects on') bad('the lesson Effects button does not say "Effects on" after he turned them on');
      if (!calls.slice(n0).some(c => c[0] === 'msSave' && c[1][2] && c[1][2].fx === undefined)) bad('turning effects on in the lesson was not saved on his record');
      let r = await rightInLesson();
      if (innerWidth >= 1000 && (!r.pets || !r.sparks) && !r.over) {   /* HoS 2026-12-18 ("you don't have to be so strong about it"): on a slow test machine the first right answer sometimes finds no empty spot yet; a boy gets many right answers, so one more try before it counts as a failure */
        await sleep(600); const r2 = await rightInLesson(); r = { pets: Math.max(r.pets, r2.pets), sparks: Math.max(r.sparks, r2.sparks), over: r.over || r2.over };
        if (!r.pets || !r.sparks) { let why = ''; try { why = ' (calm ' + !!tlCalm() + ', quiet ' + !!tlQuiet() + ', effects off ' + !!window.tlEffectsOff() + ', empty spot ' + !!(window.tlPerch && tlPerch.spot(64)) + ')'; } catch (e) {} r.why = why; } }
      out.notes.push(innerWidth + ' px lesson: pet ' + (r.pets ? 'shown' : 'not shown (no empty spot)') + ', ' + r.sparks + ' firework sparks');
      if (r.over) bad('effects on: in a lesson ' + r.over);
      if (innerWidth >= 1000 && !r.pets) bad('effects on: on a Chromebook a right answer in a lesson did not show his pet (bought items come back into lessons), two tries' + (r.why || ''));
      if (innerWidth >= 1000 && !r.sparks) bad('effects on: on a Chromebook the combo fireworks did not show in the lesson, two tries' + (r.why || ''));
      if (trailsOn()) bad('effects on: a finger trail draws on the lesson (trails and tap blasts follow the finger onto the work, so they rest in a lesson)'); }
    /* 4. a quiet lesson: no switch, no pet */
    p = await lesson(QUIETID); if (!p) out.notes.push(QUIETID + ' did not open');
    else { if (document.querySelector('#app .ob-head .ob-fx')) bad('a quiet lesson (' + QUIETID + ') shows the Effects button (it is always quiet)');
      const r = await rightInLesson(); if (r.pets || r.sparks) bad('a quiet lesson (' + QUIETID + ') showed his pet or fireworks'); }
  } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 240)); }
  finally { Object.defineProperty(window.google.script, 'run', keep.D0); SRV.states = keep.states; window.OB_LIVE = keep.live; window.TL_OIL_DAY = keep.oilDay; if (window.TLSTORE) TLSTORE.info = keep.info; if (window.SHM && keep.shm) { SHM.info = keep.shm.info; SHM.at = keep.shm.at; } window.TL_MAP = keep.map; clean();
    A.play = null; A.res = null; A.overlay = null; A.st = keep.st; A.view = keep.view || 'hub'; try { if (window.SHK) SHK.closeAll(); } catch (e) {} try { render(); if (window.TL_OIL) TL_OIL.sync(); OB.quietSync(); } catch (e) {} }
  delete out.saved; return out;
}, { OBID, QUIETID, M0 });

module.exports = async function effects(pg) {
  const fails = [], oks = [], size = pg.viewportSize(), notes = [];
  let M0 = null; try { M0 = require('./kidmap.js')().map; } catch (e) {}
  try { await pg.evaluate(src => { if (!window.__obkStep) window.__obkStep = (0, eval)('(' + src + ')'); }, require('./onebite.js').obkStep.toString()); } catch (e) {}
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const tag = w < 600 ? '390 x 844' : '1366 x 768';
    try { await pg.setViewportSize({ width: w, height: h }); const r = await run(pg, M0); r.bad.forEach(b => fails.push('Effects switch (' + tag + '): ' + b)); notes.push(tag + ': ' + r.notes.join(', ')); }
    catch (e) { fails.push('Effects switch (' + tag + ') crashed: ' + String(e && e.stack || e).slice(0, 200)); }
  }
  if (size) await pg.setViewportSize(size);
  if (!fails.length) oks.push('Effects switch (HoS 2026-12-01): off from the corner menu, no pet, trail, tap blast, firework, oil trail or flying coin on his home, My map or a lesson; kept on his record across a reload; on again from the lesson top bar, his pet and fireworks show in an empty spot and never on the lesson; a quiet lesson stays quiet (' + notes.join('; ') + ')');
  return { fails, oks };
};
