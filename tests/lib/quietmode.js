/* QUIET MODE (HoS 2026-12-01, issue #469: "That's very sensitive, and it should be on quiet mode"). A lesson with quiet:true in its ONE_BITE
   entry plays with no flying coins, streak banners, confetti, FIRST TRY!, 3 in a row!, sky vault, Olam Haba surge or any other celebration;
   the green check and the "right" sound stay, and the server still pays (display only). Checked in the REAL lesson player as a made-up TEST-
   boy, at 1366 x 768 and 390 x 844:
     1. the Holocaust lesson (SS.JHIST.L08.04) and the Crusades lesson (SS.HIST.L08.01) are quiet (a rewrite that drops quiet:true fails here);
     2. in the Holocaust lesson, three right answers in a row (the real answer path: right sound, money show, sky vault, Olam Haba, store
        add-ons, cheers) plus confetti, a burst and the combo bonus show NOTHING on screen for 1.8 s, the cheer stays calm, the green check shows;
     3. its Done screen is calm: no LEVEL CLEAR!, no stars;
     2b. and no "ching" (the coin sound) either: a quiet lesson is fully quiet;
     4. the lesson next to it (SS.JHIST.L08.03, not quiet) still gets the normal reward, so this test can see one when there is one: since
        "coins off the lesson" (HoS 2026-12-01, tests/lib/calmcoins.js) that is the ching and the money meter going up during the lesson,
        and the coins raining into the meter on its Done screen.
   SOLEMN (HoS 2026-12-01: "The Holocaust lesson should move everything off the screen and should go into like a darker mode, and a quiet mode"):
     The Grade 8 Holocaust lesson (SS.JHIST.L09.01, HoS 2026-12-01: "it should go live quiet and dark with no money") is checked exactly like
     the Grade 7 one in 5-7 below (every screen dark, AA contrast, no money, also on Done), and is quiet (1).
     5. the Holocaust lesson is solemn (solemn:true), the Crusades lesson is NOT (quiet only), the control lesson is not;
     6. on every kind of screen the Holocaust lesson shows (Today, Ready, Watch me, each With me / Your turn activity, a Show me question after a
        right answer, Done): the page is dark (body.tl-solemn, the kit's body.tlk-dark), every word he can see has at least WCAG AA contrast with
        what is behind it (4.5 : 1; 3 : 1 for big words), and NO money anywhere: no money meter, no money chip, no "YOU EARNED" box, no "$"
        amount in any words on the screen, also on Done when the server paid (the boy has $12.50 and Done is given a +$1.50 payout);
     7. the Crusades lesson and the control lesson stay light (no dark look), and the dark look ends when he leaves the lesson. */
const QUIET = ['SS.JHIST.L08.04', 'SS.HIST.L08.01', 'SS.JHIST.L09.01'], LOUD = 'SS.JHIST.L08.03';

const run = pg => pg.evaluate(async ({ QUIET, LOUD }) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), out = { bad: [] }, bad = m => out.bad.push(m);
  if (typeof window.tlQuiet !== 'function' || !window.OB || typeof OB.quietId !== 'function') { bad('quiet mode (window.tlQuiet, OB.quietId) is not on the page'); return out; }
  QUIET.forEach(id => { if (!(window.ONE_BITE || {})[id]) bad(id + ' has no lesson on the page'); else if (!OB.quietId(id)) bad(id + ' must be a quiet lesson (quiet:true)'); });
  if (OB.quietId(LOUD)) bad(LOUD + ' is not meant to be quiet (the control lesson)');
  const EFFECTS = '#tlms-fx > *, #tlms, #fx > *, .floater, .svx, .hpcoin, .hpcash, .hpbanner, .hpflash, #hpjar, .obm-coin, .ohp, .ohbeam, .ohsay, .oh2c, .oh2t, .oh2link, .oh2ring, .oh2sun, .oh2mote, .oh2pearl, .stpop, .strec, .tlflame';
  const shown = el => { if (!el.getClientRects().length) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && +cs.opacity > 0.05; };
  const LOUDWORDS = /FIRST TRY|IN A ROW|STREAK|ON FIRE|JACKPOT|PAYDAY|YOU EARNED IT|LEVEL CLEAR|PAYCHECK|Unstoppable|Rolling now/i;
  const watch = async ms => { const t0 = Date.now(), seen = {}; let words = '';
    while (Date.now() - t0 < ms) { document.querySelectorAll(EFFECTS).forEach(el => { if (shown(el)) { const k = (el.id ? '#' + el.id : '.' + String(el.className).split(' ')[0]); seen[k] = (seen[k] || 0) + 1; } });
      const m = (document.body.innerText || '').match(LOUDWORDS); if (m) words = m[0]; await sleep(60); }
    return { pieces: Object.keys(seen), words }; };
  const worldOf = id => window.__obWorldOf ? window.__obWorldOf(id) : 'SS';
  const prev = window.OB_LIVE, hpWas = window.HP_FX; window.OB_LIVE = 'test';
  try {
    A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 7; A.view = 'hub'; render(); await sleep(30);
    /* 1-2: the Holocaust lesson, three right answers in a row through the engine's own answer() */
    const id = QUIET[0]; startMission(worldOf(id), id, 'skill'); await sleep(80);
    const p = A.play; if (!(A.view === 'play' && p && p.ob)) { bad(id + ' did not open in the lesson player'); return out; }
    OB.quietSync(); if (!window.tlQuiet()) bad(id + ': tlQuiet() is false while the lesson is open');
    if (!document.body.classList.contains('tl-quiet')) bad(id + ': the page is not in quiet mode (body.tl-quiet) while the lesson is open');
    if (window.HP_FX) bad(id + ': the sky vault and coin jar (HP_FX) are still on');
    const checks = p.items.map((it, i) => i).filter(i => p.items[i].t === 'mc' && p.items[i].correct != null);
    if (checks.length < 3) { bad(id + ': fewer than 3 tap questions to answer'); return out; }
    p.ob.stage = 'q'; let calm = true, check = true;
    const S0 = SND.coin; let chings = 0; SND.coin = function () { chings++; return S0 && S0.apply(this, arguments); };
    const watching = watch(1800);
    for (const i of checks.slice(0, 3)) { p.i = i; p.fb = null; p.sel = null; p.tries = 0; p.cool = 0; p.shownAt = 0; render(); await sleep(20);
      answer(p.items[i].correct); await sleep(30);
      if (!(p.fb && p.fb.ok)) { bad(id + ': the right answer was not taken'); break; }
      if (/fire|unstoppable|rolling|!/i.test(String(p.fb.cheer || ''))) calm = false;
      if (!document.querySelector('#app .opt.right, #app .fb.good')) check = false;
      await sleep(260); }
    try { confetti(); } catch (e) {} try { burst(document.querySelector('#app') || document.body, ['#E0AE4F'], 20); } catch (e) {} try { if (window.tlComboBonus) tlComboBonus(5); } catch (e) {}
    try { TLMS.win({ x: 300, y: 300, first: true }); } catch (e) {}
    const w = await watching; SND.coin = S0;
    if (chings) bad(id + ': the coin sound played ' + chings + ' time(s) in a quiet lesson (it is fully quiet)');
    if (w.pieces.length) bad(id + ': a celebration showed in quiet mode: ' + w.pieces.join(', '));
    if (w.words) bad(id + ': "' + w.words + '" showed in quiet mode');
    if (!calm) bad(id + ': the cheer was not calm (want "Correct." or the like, never "On fire!")');
    if (!check) bad(id + ': the green check did not show on a right answer');
    /* 3: the Done screen */
    OB.res = { id, bite: ONE_BITE[id], live: true }; A.res = { id, kind: 'skill', outcome: 'mastered', payout: [], stars: 3, right: 3 }; A.view = 'result'; render(); await sleep(60);
    const done = document.querySelector('#app .ob-done');
    if (!done) bad(id + ': no Done screen'); else if (/LEVEL CLEAR/i.test(done.textContent)) bad(id + ': the Done screen says LEVEL CLEAR!');
    if (document.querySelector('#app .ob-stars, #app .ob-party')) bad(id + ': the Done screen shows stars or a party');
    if (!window.tlQuiet()) bad(id + ': quiet mode ended on the Done screen');
    /* 4: the control, a lesson that is not quiet */
    A.view = 'hub'; A.res = null; render(); startMission(worldOf(LOUD), LOUD, 'skill'); await sleep(80); OB.quietSync();
    if (window.tlQuiet() || document.body.classList.contains('tl-quiet')) bad(LOUD + ': quiet mode is on in a lesson that is not quiet');
    if (hpWas && !window.HP_FX) bad(LOUD + ': the home and lesson shows (HP_FX) did not come back after the quiet lesson');
    await sleep(300); const S1 = SND.coin; let ch2 = 0; SND.coin = function () { ch2++; return S1 && S1.apply(this, arguments); };
    const pile0 = TLMS.state.coins + TLMS.state.stars; TLMS.miss(); TLMS.win({ x: innerWidth / 2, y: innerHeight / 2, first: true }); await sleep(200); SND.coin = S1;
    if (!ch2 || !(TLMS.state.coins + TLMS.state.stars > pile0)) bad(LOUD + ': no ching and no money meter going up in a normal lesson (this test could not see a reward, so it proves nothing)');
    OB.res = { id: LOUD, bite: ONE_BITE[LOUD], live: true }; A.res = { id: LOUD, kind: 'skill', outcome: 'mastered', payout: [], stars: 3, right: 3 }; A.view = 'result'; render(); OB.quietSync();
    const w2 = await watch(1500);
    if (!w2.pieces.filter(k => k !== '#tlms').length) bad(LOUD + ': no show on the Done screen of a normal lesson (the celebration moved to Done)');
  } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 240)); }
  finally { window.OB_LIVE = prev; A.play = null; A.res = null; A.overlay = null; A.view = 'hub'; try { render(); OB.quietSync(); } catch (e) {} }
  return out;
}, { QUIET, LOUD });

const SOLEMNS = ['SS.JHIST.L08.04', 'SS.JHIST.L09.01'];
const solemnRun = (pg, SOLEMN) => pg.evaluate(async ({ QUIET, LOUD, SOLEMN, SOLEMNS }) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), out = { bad: [], screens: 0 }, bad = m => { if (out.bad.indexOf(m) < 0) out.bad.push(m); };
  if (typeof window.tlSolemn !== 'function' || !OB.solemnId) { bad('solemn mode (window.tlSolemn, OB.solemnId) is not on the page'); return out; }
  if (!OB.solemnId(SOLEMN)) bad(SOLEMN + ' must be solemn (solemn:true): the HoS asked for the dark, quiet look');
  QUIET.filter(id => SOLEMNS.indexOf(id) < 0).concat([LOUD]).forEach(id => { if (OB.solemnId(id)) bad(id + ' must not be solemn (only the Holocaust lessons are dark)'); });
  const rgb = t => { const m = /rgba?\(([^)]+)\)/.exec(t || ''); if (!m) return null; const v = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number); return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 }; };
  const lum = c => { const f = x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
  const over = (t, u) => ({ r: t.r * t.a + u.r * (1 - t.a), g: t.g * t.a + u.g * (1 - t.a), b: t.b * t.a + u.b * (1 - t.a), a: 1 });
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const shown = el => { if (!el.getClientRects().length) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05; };
  const behind = el => { const chain = []; for (let e = el; e; e = e.parentElement) chain.push(e); let c = rgb(getComputedStyle(document.body).backgroundColor) || { r: 255, g: 255, b: 255, a: 1 }; if (c.a < 1) c = over(c, { r: 255, g: 255, b: 255, a: 1 });
    for (const e of chain.reverse()) { const cs = getComputedStyle(e); if (e !== document.body && e !== document.documentElement && cs.backgroundImage && cs.backgroundImage !== 'none') return null;   /* a picture or a gradient behind it: not measured */
      const b = rgb(cs.backgroundColor); if (b && b.a > 0) c = over(b, c); } return c; };
  const MONEYSEL = '#tlms, .obm-chip, .ob-earn, .obm-big, .tlms-slot, .tlk-money, .tlms-ban, .obm-coin, .tlms-fly';
  const look = tag => { out.screens++;
    if (!window.tlSolemn()) bad(tag + ': tlSolemn() is false');
    if (!document.body.classList.contains('tl-solemn') || !document.body.classList.contains('tlk-dark')) bad(tag + ': the page is not in the dark look (body.tl-solemn and body.tlk-dark)');
    const bg = rgb(getComputedStyle(document.body).backgroundColor); if (!bg || lum(bg) > 0.05) bad(tag + ': the page background is not dark (' + getComputedStyle(document.body).backgroundColor + ')');
    document.querySelectorAll(MONEYSEL).forEach(el => { if (shown(el)) bad(tag + ': money shows on the screen (' + (el.id ? '#' + el.id : '.' + String(el.className).split(' ')[0]) + ')'); });
    const m = (document.body.innerText || '').match(/\$\s?\d|YOU EARNED|My money|\bearned\b/i); if (m) bad(tag + ': money words on the screen ("' + m[0] + '")');
    let low = null;
    document.querySelectorAll('#app *').forEach(el => { if (low || !shown(el)) return; if (el.closest('svg,img,picture,canvas,.rp,[disabled]')) return;   /* a button that is off is not text he must read (WCAG) */
      const txt = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim(); if (!txt || !/[A-Za-z0-9֐-׿]/.test(txt)) return;
      const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || r.width < 2) return;
      const cs = getComputedStyle(el), tf = rgb(cs.webkitTextFillColor), fg = tf && tf.a > 0 ? tf : rgb(cs.color), b = behind(el); if (!fg || !b) return;
      let op = 1; for (let e = el; e; e = e.parentElement) op *= +getComputedStyle(e).opacity || 1;
      const px = parseFloat(cs.fontSize), big = px >= 24 || (px >= 18.66 && +cs.fontWeight >= 700), need = big ? 3 : 4.5, c = ratio(over(Object.assign({}, fg, { a: fg.a * op }), b), b);
      if (c < need - 0.05) low = '"' + txt.slice(0, 40) + '" ' + c.toFixed(2) + ' : 1 (want ' + need + ')'; });
    if (low) bad(tag + ': a word is hard to read in the dark look: ' + low); };
  const prev = window.OB_LIVE; window.OB_LIVE = 'test';
  try {
    A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 7; A.st.balance = 12.5; A.view = 'hub'; render(); await sleep(30);
    startMission(window.__obWorldOf ? __obWorldOf(SOLEMN) : 'SS', SOLEMN, 'skill'); await sleep(120); OB.quietSync();
    const p = A.play; if (!(A.view === 'play' && p && p.ob)) { bad(SOLEMN + ' did not open in the lesson player'); return out; }
    const seen = {};
    for (let n = 0; n < 200 && A.view === 'play' && A.play === p; n++) { const st = p.ob.stage;
      if (st === 'q') break;
      const k = (st === 'do' || st === 'your') ? p.ob.kit : null, key = st + (k ? k.i + (k.s.over ? 'o' : '') : st === 'ready' ? p.ob.ri : '');
      if (!seen[key]) { seen[key] = 1; await sleep(450); look((k ? (st === 'do' ? 'With me ' : 'Your turn ') + (k.i + 1) + ' (' + k.acts[k.i].type + ')' + (k.s.over ? ', right' : '') : st)); }
      if (k) { const a = window.__obkStep(false); if (/^no |missing|nokit/.test(a)) { bad('could not play ' + key + ': ' + a); break; } await sleep(2); continue; }
      const rp = document.querySelector('#app [data-ob=rpick]:not([disabled])'); if (rp) { const q = p.ob.bite.ready[p.ob.ri]; document.querySelector('#app [data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]').click(); await sleep(3); continue; }
      const g = document.querySelector('#app .ob-foot .ob-go'); if (!g) { bad('no forward button on ' + key); break; } g.click(); await sleep(3); }
    if (p.ob.stage !== 'q') bad(SOLEMN + ' did not reach Show me (stage ' + p.ob.stage + ')');
    else { const it = p.items[p.i]; p.shownAt = 0; p.cool = 0; answer(it.correct); await sleep(600); look('Show me, right answer'); }
    OB.res = { id: SOLEMN, bite: ONE_BITE[SOLEMN], live: true }; A.res = { id: SOLEMN, kind: 'skill', outcome: 'mastered', payout: [['lesson', 1.5]], stars: 3, right: 3 }; A.view = 'result'; render(); await sleep(1300); OB.quietSync(); look('Done');
    if (!document.querySelector('#app .ob-done')) bad('no Done screen');
    A.view = 'hub'; A.res = null; render(); await sleep(30); OB.quietSync();
    if (document.body.classList.contains('tl-solemn') || document.body.classList.contains('tlk-dark') || window.tlSolemn()) bad('the dark look did not end when he left the lesson');
    for (const id of QUIET.filter(x => SOLEMNS.indexOf(x) < 0).concat([LOUD])) { startMission(window.__obWorldOf ? __obWorldOf(id) : 'SS', id, 'skill'); await sleep(80); OB.quietSync();
      if (window.tlSolemn() || document.body.classList.contains('tl-solemn') || document.body.classList.contains('tlk-dark')) bad(id + ': the dark look is on in a lesson that is not solemn');
      const bg = rgb(getComputedStyle(document.body).backgroundColor); if (bg && bg.a > 0.5 && lum(bg) < 0.3) bad(id + ': the page is dark in a lesson that is not solemn');
      A.view = 'hub'; A.play = null; render(); await sleep(20); }
  } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 240)); }
  finally { window.OB_LIVE = prev; A.play = null; A.res = null; A.overlay = null; A.view = 'hub'; try { render(); OB.quietSync(); } catch (e) {} }
  return out;
}, { QUIET, LOUD, SOLEMN, SOLEMNS });

module.exports = async function quietMode(pg) {
  const fails = [], oks = [], size = pg.viewportSize();
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const tag = w < 600 ? '390 px' : '1366 x 768';
    try { await pg.setViewportSize({ width: w, height: h }); const r = await run(pg); r.bad.forEach(b => fails.push('Quiet mode (' + tag + '): ' + b)); }
    catch (e) { fails.push('Quiet mode (' + tag + ') crashed: ' + String(e && e.stack || e).slice(0, 200)); }
    try { await pg.evaluate(src => { if (!window.__obkStep) window.__obkStep = (0, eval)('(' + src + ')'); }, require('./onebite.js').obkStep.toString());
      for (const id of SOLEMNS) { const r = await solemnRun(pg, id); r.bad.forEach(b => fails.push('Solemn lesson ' + id + ' (' + tag + '): ' + b)); if (r.screens < 8) fails.push('Solemn lesson ' + id + ' (' + tag + '): only ' + r.screens + ' screens were looked at (want every kind, 8 or more)'); } }
    catch (e) { fails.push('Solemn lesson (' + tag + ') crashed: ' + String(e && e.stack || e).slice(0, 200)); }
  }
  if (size) await pg.setViewportSize(size);
  if (!fails.length) oks.push('Quiet mode (issue #469): the Holocaust and Crusades lessons are quiet; 3 right in a row there show no coins, banners, confetti or FIRST TRY!, the cheer stays calm, the green check shows, the Done screen is calm; the lesson next to it still gets its show; the Holocaust lessons (Grades 7 and 8) are solemn: dark on every screen with every word at WCAG AA, no money anywhere (also on Done), the Crusades and control lessons stay light (1366 x 768 and 390 px)');
  return { fails, oks };
};
