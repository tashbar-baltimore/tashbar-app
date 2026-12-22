/* CHANUKAH OLIVE OIL (src/OilTrail.html, HoS 2026-11-23). Runs on the kid page from tests/run.js, made-up boy.
   - In season (23 Nov 2026 through 3 Tevet 5787) the oil is the default trail for a signed-in boy: the free glowing streak and the free
     tap splash step aside (HomePlus.html asks window.tlOilOn / tlOilTapOn); a boy who bought a trail keeps his own.
   - Out of season (before 23 Nov 2026, from 4 Tevet) it is off and the streak is back.
   - Its canvases never catch a click (pointer-events none), and a canvas a boy draws on is marked data-no-oil when touched.
   Returns { fails, oks }. */
module.exports = async function oiltrail(pg) {
  return pg.evaluate(async () => {
    const fails = [], oks = [], f = m => fails.push('olive oil: ' + m), sleep = ms => new Promise(r => setTimeout(r, ms));
    if (!window.TL_OIL || typeof window.tlOilOn !== 'function') return { fails: ['olive oil: OilTrail.html is not on the page'], oks };
    const at = d => { window.TL_OIL_DAY = d; TL_OIL.sync(); };
    at(new Date(2026, 10, 23, 12)); if (!tlOilOn()) f('on 23 Nov 2026 (the first day) it must be on');
    at(new Date(2026, 11, 9, 12)); if (!tlOilOn()) f('during Chanukah it must be on');
    at(new Date(2026, 10, 22, 12)); if (tlOilOn()) f('before 23 Nov 2026 it must be off');
    at(new Date(2026, 11, 22, 12)); if (tlOilOn()) f('after Chanukah (from 4 Tevet) it must be off');
    at(new Date(2026, 11, 1, 12)); await sleep(50);
    if (!tlOilTapOn()) f('in season, a tap with no bought tap blast drops the olive (the free splash steps aside)');
    const blade = typeof bladeOn === 'function' ? bladeOn() : null; if (blade === true) f('in season the free glowing streak must step aside');
    const eng = TL_OIL.engine(); if (!eng) f('in season the oil must be running for a signed-in boy');
    const ob = document.getElementById('tl-oil'), cv = ob ? [...ob.querySelectorAll('canvas')] : [];
    if (!ob || getComputedStyle(ob).pointerEvents !== 'none' || cv.length < 2 || cv.some(c => getComputedStyle(c).pointerEvents !== 'none')) f('its box and two canvases must let every click through (pointer-events none)');
    /* a bought trail wins */
    const was = window.tlStoreTrailOn; window.tlStoreTrailOn = () => true; if (tlOilOn()) f('a boy who bought a trail keeps his own (no oil)'); window.tlStoreTrailOn = was;
    /* a canvas a boy draws on is never covered in oil */
    const d = document.createElement('canvas'); d.style.cssText = 'position:fixed;left:0;top:0;width:50px;height:50px;z-index:5'; document.body.appendChild(d);
    d.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 10, clientY: 10 })); if (!d.hasAttribute('data-no-oil')) f('a canvas a boy touches must be marked data-no-oil'); d.remove();
    /* TAP OR SWIPE (HoS 2026-11-23, Chromebook touchscreens): a swipe never fires a tap effect; a real tap does */
    let fx = 0; const mo = new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && /^(hpsplash|hpdot|hpem)/.test(n.className)) fx++; })));
    mo.observe(document.body, { childList: true });
    const P = (t, x, y) => document.body.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 41, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y }));
    window.TL_OIL_OFF = true; TL_OIL.sync(); const hpfx = window.HP_FX;
    if (hpfx) { fx = 0; P('pointerdown', 30, 700); await sleep(30); P('pointermove', 200, 600); P('pointerup', 220, 590); await sleep(60); if (fx) f('a swipe must not fire the tap splash (it fired ' + fx + ' pieces)');
      fx = 0; P('pointerdown', 30, 700); await sleep(40); P('pointerup', 31, 700); await sleep(60); if (!fx) f('a real tap must fire the tap splash'); }
    window.TL_OIL_OFF = undefined; TL_OIL.sync(); await sleep(30);
    /* the new engine (2026-11-24) works on pointer events; a quick swipe whose finger lifts far away is a swipe (the lift point counts), a real tap drops an olive */
    const e2 = TL_OIL.engine(); if (e2) { const o0 = e2.olives();
      const PT = (el, type, x, y, id) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: id, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y }));
      PT(document.body, 'pointerdown', 30, 700, 61); await sleep(30); PT(document.body, 'pointerup', 220, 590, 61); await sleep(30);
      if (e2.olives() !== o0) f('a quick swipe with few touch points must not drop an olive');
      PT(document.body, 'pointerdown', 30, 700, 62); await sleep(30); PT(document.body, 'pointerup', 31, 700, 62); await sleep(30);
      if (e2.olives() !== o0 + 1) f('a real tap on empty space must drop one olive');
      /* HoS 2026-11-24: a tap on a button drops an olive too, and the button still works; a writing box never gets one */
      const btn = document.createElement('button'); btn.textContent = 'x'; let clicked = 0; btn.onclick = () => clicked++; btn.style.cssText = 'position:fixed;left:10px;top:10px;z-index:9'; document.body.appendChild(btn);
      const o1 = e2.olives(); PT(btn, 'pointerdown', 15, 15, 63); await sleep(30); PT(btn, 'pointerup', 15, 15, 63); btn.click(); await sleep(30);
      if (e2.olives() !== o1 + 1) f('a tap on a button must drop an olive too'); if (!clicked) f('the button must still work under the olive');
      const ta = document.createElement('textarea'); ta.style.cssText = 'position:fixed;left:10px;top:60px'; document.body.appendChild(ta);
      const o2 = e2.olives(); PT(ta, 'pointerdown', 15, 65, 64); await sleep(30); PT(ta, 'pointerup', 15, 65, 64); await sleep(30);
      if (e2.olives() !== o2) f('a tap in a writing box must never drop an olive'); btn.remove(); ta.remove(); }
    /* THE FINGER EFFECTS SWITCH (2026-11-30, My profile > My settings): off = no oil, no jelly, no streak, no tap splash; on again = back */
    if (typeof window.tlFxOff !== 'function') f('window.tlFxOff (HomePlus.html, the finger effects switch) is missing');
    else if (A.st) { const keepFx = A.st.fx; A.st.fx = 'off'; TL_OIL.sync(); await sleep(30);
      if (!tlFxOff()) f('the switch: tlFxOff() must be true when his record says fx off');
      if (tlOilOn() || TL_OIL.engine()) f('the switch: with finger effects off the olive oil must stop');
      if (typeof window.tlJellyOn === 'function' && tlJellyOn()) f('the switch: with finger effects off the jelly donut must stop');
      if (typeof bladeOn === 'function' && bladeOn()) f('the switch: with finger effects off the glowing streak must stop');
      fx = 0; P('pointerdown', 30, 700); await sleep(40); P('pointerup', 31, 700); await sleep(60); if (fx) f('the switch: with finger effects off a tap must fire no splash');
      if (keepFx === undefined) delete A.st.fx; else A.st.fx = keepFx; TL_OIL.sync(); await sleep(30);
      if (keepFx !== 'off' && !TL_OIL.engine()) f('the switch: turned back on, the olive oil must come back'); }
    mo.disconnect();
    window.TL_OIL_DAY = undefined; TL_OIL.sync();
    if (!fails.length) oks.push('olive oil (Chanukah), with the finger effects switch: the default trail 23 Nov 2026 to 3 Tevet 5787, off before and after; the free streak and tap splash step aside, a bought trail wins; clicks pass through; drawing canvases are kept clear; a swipe fires no tap effect and no olive, a real tap does (buttons too, never in a writing box)');
    return { fails, oks };
  });
};
