/* COINS OFF THE LESSON (HoS 2026-12-01: "a very, very big part of all this is that the kids earn money ... there's a certain sense of like,
   I just did something and there's a ching. I'm happy if you want to move it off the screen in whatever way you want to do it").
   Checked in the REAL lesson player as a made-up TEST- boy, at 1366 x 768 and 390 x 844:
     1. a normal One Bite lesson (READ.FLU.L05.03) played start to finish with right answers (its activities by tap, its Show me questions):
        while it is on the screen, NO effect element (a flying coin, FIRST TRY!, a streak banner, a coin jar, a sky vault, an Olam Haba beam or
        word, a store pet or firework (he wears both: they come back into lessons, in an empty spot), confetti, a burst, any other piece added outside the lesson) overlaps the lesson (its panels, its work,
        its questions) or the Check bar, and none of the words FIRST TRY / IN A ROW / STREAK / KEEP IT GOING show; the money counter itself
        never sits on the lesson either;
     2. the "ching" still plays (the coin sound) on right answers and the money counter goes up;
     3. the Done screen still celebrates: LEVEL CLEAR! and coins raining into the counter;
     4. the same in the plain lesson player (One Bite off): three right answers, nothing on the lesson, the ching, the counter goes up. */
const OBID = 'READ.FLU.L05.03';

const run = pg => pg.evaluate(async ({ OBID }) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), out = { bad: [], rights: 0, chings: 0, coins: 0, done: '' }, bad = m => { if (out.bad.indexOf(m) < 0) out.bad.push(m); };
  if (typeof window.tlCalm !== 'function') { bad('window.tlCalm (OneBite.html) is not on the page'); return out; }
  if (!window.__obkStep) { bad('the activity stepper is missing'); return out; }
  const FX = '#tlms-fx > *, #fx > *, .floater, .svx, .hpcoin, .hpcash, .hpbanner, .hpflash, #hpjar, .obm-coin, .ohbeam, .ohsay, .oh2c, .oh2t, .oh2link, .oh2ring, .oh2sun, .oh2mote, .oh2pearl, .stpop, .tlms-ban, .tlms-plus, .tlms-fly';
  const LOUD = /FIRST TRY|IN A ROW|STREAK!|KEEP IT GOING|YOU ARE WINNING|ON FIRE|JACKPOT/;
  const vis = el => { if (!el.isConnected || !el.getClientRects().length) return null; const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity < 0.05) return null; const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1 ? r : null; };
  const hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
  /* the lesson: the blocks inside the lesson (cut at the bottom of the top bar, which the work scrolls under), the Check bar, the question card */
  const content = () => { const hd = document.querySelector('#app .ob-head'), hb = hd && vis(hd) ? hd.getBoundingClientRect().bottom : 0;
    return [...document.querySelectorAll('#app .ob-main > *, #app .ob-foot, #app .qcard, #app .opts, #app .play .fb, .lf-card')].map(vis).filter(Boolean)
      .map(r => ({ left: r.left, right: r.right, top: Math.max(r.top, hb), bottom: r.bottom })).filter(r => r.bottom > r.top + 2); };
  const CHROME = '#ohsky, #tl-oil, #tl-jelly, .lf-card';   /* the Olam Haba column (its own strip beside the lesson), the finger-trail canvases (checked off below), the lesson's own card */
  const name = el => el.id ? '#' + el.id : (el.tagName.toLowerCase() + '.' + String(el.className || '').split(' ')[0]);
  let added = []; const mo = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && !n.closest('#app')) added.push(n); })));
  mo.observe(document.body, { childList: true, subtree: true });
  let watching = true; const seen = {}, where = {};
  const sample = () => { if (!tlCalm()) return; const C = content(); if (!C.length) return;
    const els = new Set([...document.querySelectorAll(FX)].concat(added.filter(n => n.isConnected)));
    const m = document.getElementById('tlms'); if (m) els.add(m);
    els.forEach(el => { if ((el.closest('#app') && !el.matches(FX)) || el.closest(CHROME) || el.id === 'tlms-fx' || el.id === 'fx') return;   /* the empty full-screen layers that hold the pieces */ const r = vis(el); if (!r) return; const c = C.find(c => hit(r, c)); if (c) { const k = name(el) + ' (' + phase + ')'; if (!seen[k]) where[k] = ' at ' + [r.left, r.top, r.right, r.bottom].map(Math.round).join(',') + ' over ' + [c.left, c.top, c.right, c.bottom].map(Math.round).join(',') + ', screen ' + (A.play && A.play.ob ? A.play.ob.stage : A.view) + ', scrolled ' + Math.round(scrollY); seen[k] = (seen[k] || 0) + 1; } });
    const w = (document.body.innerText || '').match(LOUD); if (w) seen['the words "' + w[0] + '" (' + phase + ')'] = 1;
    if ((window.tlOilOn && tlOilOn()) || (window.tlJellyOn && tlJellyOn())) seen['a finger trail (' + phase + ')'] = 1; };
  let phase = 'One Bite';
  const loop = (async () => { while (watching) { try { sample(); } catch (e) {} await sleep(40); } })();
  const S0 = SND.coin; let chings = 0; SND.coin = function () { chings++; return S0 && S0.apply(this, arguments); };
  const prev = window.OB_LIVE, info0 = window.TLSTORE ? TLSTORE.info : undefined;
  try {
    /* 1-3: One Bite */
    window.OB_LIVE = 'test'; A.overlay = null; A.play = null; A.res = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.st.grade = 5; A.st.balance = 10;
    /* he bought a pet and the combo fireworks (EFFECTS SWITCH, HoS 2026-12-01: bought items come back into lessons): they must find an empty spot, never the lesson */
    A.st.store = { wear: { pet: 'pet-lion', combo: 'bonus-combo' } }; if (window.TLSTORE) TLSTORE.info = { items: [{ id: 'pet-lion', cat: 'fun', emoji: '🦁', name: 'Lion cub buddy', kind: 'wear', slot: 'pet' }, { id: 'bonus-combo', cat: 'fun', emoji: '🎆', name: 'Combo fireworks', kind: 'wear', slot: 'combo' }], owned: ['pet-lion', 'bonus-combo'] };
    A.view = 'hub'; render(); await sleep(30);
    startMission(window.__obWorldOf ? __obWorldOf(OBID) : 'READ', OBID, 'skill'); await sleep(150);
    const p = A.play; if (!(A.view === 'play' && p && p.ob)) { bad(OBID + ' did not open as a One Bite lesson'); return out; }
    if (!tlCalm()) bad('tlCalm() is false while a lesson is on the screen');
    let lastKey = '';
    for (let n = 0; n < 300 && A.view === 'play' && A.play === p; n++) { const st = p.ob.stage;
      if (st === 'your' && p.ob.kit && p.ob.kit.help && p.ob.kit.help.length && !p.ob.kit.helped && !p.ob.kit.s.over) { p.ob.kit.helped = 1; const hb = document.querySelector('#app [data-ob=khelp]'); if (hb) { hb.click(); await sleep(5); continue; } }
      if (st === 'learn' && !p.ob.kit) { const w = p.ob.who, wp = document.querySelector('#app [data-ob=wpick]:not([disabled])');
        if (w && wp) { document.querySelector('#app [data-ob=wpick][data-k="' + (+w.a) + '"]').click(); await sleep(300); continue; }
        const g = document.querySelector('#app .ob-foot .ob-go'); if (!g) { bad('stuck on a learn card'); break; } g.click(); await sleep(60); continue; }
      if (st === 'do' || st === 'your' || st === 'learn') { const k = p.ob.kit, was = k.s.over; const a = window.__obkStep(false);
        if (/^no |missing|unknown|nokit/.test(a)) { bad(st + ' ' + (k.i + 1) + ': ' + a); break; }
        if (!was && k.s.over) { out.rights++; await sleep(900); } else await sleep(a === 'next' ? 60 : 20); continue; }   /* a right activity: watch the show for a moment */
      if (st !== 'q') { const hp = document.querySelector('#app [data-ob=hpick]:not([disabled])'); if (hp) { hp.click(); await sleep(60); continue; }
        const rp = document.querySelector('#app [data-ob=rpick]:not([disabled])'); if (rp) { const q = p.ob.bite.ready[p.ob.ri]; document.querySelector('#app [data-ob=rpick][data-k="' + q.o.indexOf(q.a) + '"]').click(); await sleep(400); continue; }
        const g = document.querySelector('#app .ob-foot .ob-go'); if (!g) { bad('stuck on ' + st); break; } g.click(); await sleep(60); continue; }
      const it = p.items[p.i]; if (p.fb && p.fb.ok) { next(); await sleep(60); continue; }
      p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
      const opt = it.t === 'mc' ? [...document.querySelectorAll('#app .opt')].find(b => b.textContent.trim() === String(it.correct).trim()) : null;
      if (opt) { opt.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 200, clientY: 400 })); opt.click(); } else answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct);
      if (p.fb && p.fb.ok) out.rights++; await sleep(900); }
    out.chings = chings; out.coins = (TLMS.state.coins || 0) + (TLMS.state.stars || 0);
    const nTxt = (document.querySelector('#tlms .tj .n') || {}).textContent || '';
    if (A.view !== 'result') bad(OBID + ' did not reach the Done screen (view ' + A.view + ')');
    else {   /* 3: Done celebrates */
      const t0 = Date.now(); let flew = 0, ban = 0; while (Date.now() - t0 < 2600) { flew = Math.max(flew, document.querySelectorAll('#tlms-fx .tlms-fly').length); ban = Math.max(ban, document.querySelectorAll('#tlms-fx .tlms-ban').length); await sleep(50); }
      const d = document.querySelector('#app .ob-done'); out.done = (d ? d.textContent : '') + ' | ' + flew + ' coins flying, ' + ban + ' banner';
      if (!d || !/LEVEL CLEAR/i.test(d.textContent)) bad('the Done screen does not say LEVEL CLEAR!');
      if (!flew) bad('the Done screen has no coins raining into the counter (the celebration moved to Done)'); }
    if (out.rights < 4) bad('only ' + out.rights + ' right answers were played (want 4 or more, so this test proves something)');
    if (!out.chings) bad('no "ching" (the coin sound) on a right answer in the lesson');
    if (!out.coins || !/^\+[1-9]/.test(nTxt)) bad('the money counter did not go up in the lesson (pile ' + out.coins + ', counter "' + nTxt + '")');
    /* 4: the plain lesson player (One Bite off) */
    A.view = 'hub'; A.res = null; A.play = null; A.overlay = null; render(); await sleep(4500);   /* Done's show and the paycheck end */
    document.querySelectorAll('.strec, #tlms-fx > *, #fx > *, .hpcoin, .hpcash').forEach(e => e.remove()); added = [];
    phase = 'plain lesson player'; window.OB_LIVE = 'off'; chings = 0;
    startMission(window.__obWorldOf ? __obWorldOf(OBID) : 'READ', OBID, 'skill'); await sleep(150); const q = A.play;
    if (!(A.view === 'play' && q) || q.ob) bad('the plain lesson player did not open'); else {
      let r = 0, c0 = -1; const pile = () => (TLMS.state.coins || 0) + (TLMS.state.stars || 0);   /* a replay pays in gold stars */
      for (let i = 0; i < q.items.length && r < 3; i++) { const it = q.items[q.i]; if (!it || it.t !== 'mc') { next(); await sleep(40); continue; }
        if (c0 < 0) c0 = pile(); q.shownAt = 0; q.cool = 0; const opt = [...document.querySelectorAll('#app .opt')].find(b => b.textContent.trim() === String(it.correct).trim());
        if (opt) { opt.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 200, clientY: 400 })); opt.click(); } else answer(it.correct);
        if (q.fb && q.fb.ok) r++; await sleep(1200); next(); await sleep(60); }
      if (r < 3) bad('the plain lesson player: only ' + r + ' right answers played');
      if (!chings) bad('the plain lesson player: no "ching" on a right answer');
      if (!(pile() > c0)) bad('the plain lesson player: the money counter did not go up (' + c0 + ' to ' + pile() + ')'); }
  } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 240)); }
  finally { watching = false; await loop; mo.disconnect(); SND.coin = S0; window.OB_LIVE = prev; if (window.TLSTORE) TLSTORE.info = info0; A.play = null; A.res = null; A.overlay = null; A.view = 'hub'; try { render(); } catch (e) {} }
  Object.keys(seen).forEach(k => bad('during the lesson ' + k + ' sat on the lesson or the Check bar (' + seen[k] + ' looks' + (where[k] || '') + ')'));
  return out;
}, { OBID });

module.exports = async function calmCoins(pg) {
  const fails = [], oks = [], size = pg.viewportSize(), notes = [];
  try { await pg.evaluate(src => { if (!window.__obkStep) window.__obkStep = (0, eval)('(' + src + ')'); }, require('./onebite.js').obkStep.toString()); } catch (e) { fails.push('Coins off the lesson: the activity stepper did not load'); }
  for (const [w, h] of [[1366, 768], [390, 844]]) {
    const tag = w < 600 ? '390 x 844' : '1366 x 768';
    try { await pg.setViewportSize({ width: w, height: h }); const r = await run(pg); r.bad.forEach(b => fails.push('Coins off the lesson (' + tag + '): ' + b)); notes.push(tag + ': ' + r.rights + ' right, ' + r.chings + ' chings, Done ' + r.done); }
    catch (e) { fails.push('Coins off the lesson (' + tag + ') crashed: ' + String(e && e.stack || e).slice(0, 200)); }
  }
  if (size) await pg.setViewportSize(size);
  if (!fails.length) oks.push('Coins off the lesson (HoS 2026-12-01): right answers in a One Bite lesson and the plain lesson player play the ching and raise the counter, nothing lands on the lesson or the Check bar, and Done celebrates (' + notes.join('; ') + ')');
  return { fails, oks };
};
