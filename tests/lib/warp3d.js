/* THE SIGN-IN KEYPAD (src/Warp3D.html). Since 2026-11-29 (Esti: "switch everyone to the bright kingdom gate"): the bright Gate of the
   Mountain Kingdom stands behind the keypad for every boy, and the 3D galaxy rests. Since 2026-12-02 the royal Gate (HoS: "much more lavish,
   much more royal, much more animated, much more interactive. If they open, then you get sucked into the doors straight through the middle").
   Fails the build if:
     - the doors are not the painting's own HD doors standing in the painted doorway, are not huge, or the keystone with the school's name is missing;
     - the living painting (closed over open, gold dust, light shafts, clouds) is missing, or anything is drawn that crosses the seam (no bolts);
     - typing does not send gold light over the doors, a wrong code does not flash red, or the right code does not fly him through the doors
       (one layer on top that never catches a tap and is gone again a few seconds later, with nothing left behind);
     - at phone size (390x844) the page scrolls sideways or a key is off the screen; with "reduce motion" the dust still moves;
     - the Gate is not behind the sign-in keypad, the galaxy still draws there, or the keypad lost its 10 number keys / Delete / Let's go (same data-act);
     - the Gate (or the galaxy) catches a tap, or is still there during a lesson (lessons must run at full speed);
     - the Gate's off switch (window.TL_GATE = false) does not bring back the galaxy keypad, or the galaxy's off switch (TL_W3D = false) does not turn it off.
   Made-up boys only. It puts the page back the way it found it. */
module.exports = async function (pg) {
  const out = { fails: [], oks: [] };
  const vp = pg.viewportSize(); try { await pg.setViewportSize({ width: 1366, height: 768 }); await new Promise(res => setTimeout(res, 300)); } catch (e) {}   /* the Gate is measured at Chromebook size, whatever size earlier checks left the page at */
  const r = await pg.evaluate(async () => {
    const sleep = ms => new Promise(res => setTimeout(res, ms)), bad = [];
    if (!window.W3D) return { bad: ['Warp3D.html did not load (window.W3D missing)'] };
    const keepOb = window.OB_LIVE, keep = { st: A.st, view: A.view, overlay: A.overlay, play: A.play, pin: A.pin, busy: A.busy, err: A.err };
    const on = () => document.body.classList.contains('w3d'), cv = () => document.getElementById('w3d');
    try {
      A.overlay = null; A.play = null; A.pin = ''; A.busy = false; A.err = ''; A.view = 'signin'; render(); await sleep(500);
      const gate = () => document.getElementById('ycg-bg');
      if (!document.body.classList.contains('ycg-si') || !gate() || getComputedStyle(gate()).display === 'none') bad.push('the bright Gate is not behind the sign-in keypad');
      if (gate() && getComputedStyle(gate()).pointerEvents !== 'none') bad.push('the Gate must never catch a tap');
      if (on()) bad.push('the galaxy still draws behind the keypad (the Gate replaces it)');
      const keys = [...document.querySelectorAll('.sg5keys button[data-act="pin"]')].map(b => b.dataset.n).sort().join('');
      if (keys !== '0123456789') bad.push('the keypad must keep its 10 number keys (got ' + keys + ')');
      if (!document.querySelector('.sg5keys [data-act="del"]') || !document.querySelector('[data-act="signin"]')) bad.push('the keypad lost Delete or Let\'s go');
      /* THE NEW-SHELL SIGN-IN (2026-11-30): the shell's own pieces in front of the Gate, kit buttons only; TL_SIGNIN_SHELL=false brings back the old card */
      if (!document.querySelector('#app .sgd .sgd-plate') || !document.body.classList.contains('sgk-on')) bad.push('the new-shell sign-in (plaque, glass card, kit keypad) is not drawn in front of the Gate');
      const nonKit = [...document.querySelectorAll('#app .sgd button')].filter(b => !b.classList.contains('tlk')).length; if (nonKit) bad.push('the new-shell sign-in has ' + nonKit + ' buttons not from the kit');
      A.pin = '12'; render(); await sleep(50); if (document.querySelectorAll('#app .sgd-tb.on').length !== 2) bad.push('the code boxes must fill as numbers go in'); A.pin = ''; render();
      /* THE ROYAL GATE (HoS 2026-12-02) */
      const R = s => document.querySelector(s), box = s => { const e = R(s); return e ? e.getBoundingClientRect() : null; };
      if (!/ycw-k-gate-hd-door-l/.test((R('#app .sgd-l img') || {}).src || '') || !/ycw-k-gate-hd-door-r/.test((R('#app .sgd-r img') || {}).src || '')) bad.push('the doors must be the painting\'s own HD doors (ycw-k-gate-hd-door-l / -r)');
      if (!/ycw-k-keystone/.test((R('#app .sgd-ks img') || {}).src || '') || !/Tashbar/.test((R('#app .sgd-ks') || {}).textContent || '')) bad.push('the keystone with the school\'s name is missing above the doors');
      if (!R('#ycg-bg .ycg-shut img[src*="ycw-k-gate-hd-alt"]') || !R('#ycg-bg .ycg-open img[src*="ycw-k-gate-hd-open-alt"]')) bad.push('the Gate painting must be the HD Gate, closed over open');
      if (document.querySelectorAll('#ycg-bg .ycg-dust i').length < 12 || document.querySelectorAll('#ycg-bg .ycg-shafts i').length < 3 || document.querySelectorAll('#ycg-bg .ycg-cl').length < 2) bad.push('the living Gate lost its gold dust, light shafts or clouds');
      if (document.querySelector('.sgd-bolt,#ycgate')) bad.push('nothing may run across the doors\' seam (no bolts) and the old fly-through may not show on the sign-in');
      { const g = box('#app .sgd-gate'), p = box('#ycg-bg .ycg-par');
        if (!g || !p || Math.abs(g.left - (p.left + p.width * .3571)) > 6 || Math.abs(g.top - (p.top + p.height * .1892)) > 6 || Math.abs(g.width - p.width * .287) > 6) bad.push('the doors must stand exactly in the painted doorway');
        if (!g || g.height < innerHeight * .6) bad.push('the doors must be huge (at least 60% of the screen\'s height; got ' + (g ? Math.round(g.height / innerHeight * 100) : 0) + '%)'); }
      A.pin = '1'; render(); await sleep(30); if (!R('#app .sgd-pulse') || !R('#app .sgd-sheen')) bad.push('typing a number must send gold light across the doors'); A.pin = ''; render();
      A.err = 'That code didn’t work. Try again.'; render(); await sleep(30); if (!R('#app .sgd.sgd-bad .sgd-red')) bad.push('a wrong code must flash red across the doors'); A.err = ''; render();
      { const keepRush = window.TL_GATE_RUSH; A.pin = '1234'; A.busy = true; render(); await sleep(120);
        if (!R('#app .sgd.sgd-busy .sgd-seam')) bad.push('the 4th number must start the unlocking (the seam blazes)');
        A.busy = false; A.pin = ''; A.st = loadStudent({ id: 'TEST-W3D', name: 'Made-up Boy' }); A.view = 'hub'; render(); await sleep(60);
        const o = R('#ycg-rush');
        if (!o || !o.querySelector('.ycg-cam .sgd-gate .sgd-l') || !o.querySelector('.ycg-cam .ycg-land')) bad.push('the right code must fly him through the doors (the Gate lifted into one layer on top of his home)');
        else { if (getComputedStyle(o).pointerEvents !== 'none' || o.getAttribute('aria-hidden') !== 'true') bad.push('the flight through the doors must never catch a tap');
          const names = o.getAnimations({ subtree: true }).map(a => a.animationName); ['sgdinl', 'sgdinr', 'ycgdive', 'ycgburst'].forEach(n => { if (names.indexOf(n) < 0) bad.push('the flight through the doors lost its "' + n + '" step'); }); }
        if (!window.TL_GATE_RUSH) bad.push('after the flight, the old Gate fly-through (ClassMode ycGate) must be told not to play again');
        const t0 = Date.now(); while (document.getElementById('ycg-rush') && Date.now() - t0 < 6000) await sleep(100);
        if (document.getElementById('ycg-rush') || document.querySelector('.sgd,.ycg-land')) bad.push('the flight through the doors must end and leave nothing behind (within 6 s)');
        if (keepRush === undefined) delete window.TL_GATE_RUSH; else window.TL_GATE_RUSH = keepRush;
        A.st = null; A.view = 'signin'; render(); await sleep(100); }
      window.TL_SIGNIN_SHELL = false; render(); await sleep(100); if (document.querySelector('#app .sgd') || !document.querySelector('#app .sg5keys [data-act="pin"]')) bad.push('TL_SIGNIN_SHELL=false must bring back the old card with its keypad'); delete window.TL_SIGNIN_SHELL; render(); await sleep(100);
      window.TL_GATE = false; render(); await sleep(500);
      if (!on() || !document.body.classList.contains('w3d-si') || !cv() || getComputedStyle(cv()).display === 'none') bad.push('with TL_GATE=false the galaxy keypad does not come back');
      if (cv() && getComputedStyle(cv()).pointerEvents !== 'none') bad.push('the 3D layer must never catch a tap');
      if (gate()) bad.push('with TL_GATE=false the Gate is still there');
      delete window.TL_GATE; render(); await sleep(200);
      A.st = loadStudent({ id: 'TEST-W3D', name: 'Made-up Boy' }); A.view = 'hub'; window.OB_LIVE = 'off'; const lid = Object.keys(BANK_ALL).filter(id => /^READ\./.test(id)).find(id => { try { const it = buildMission(id); return it && it.length; } catch (e) { return false; } }); startMission('READ', lid, 'skill'); await sleep(500);
      if (A.view !== 'play') bad.push('could not open a lesson to check');
      if (on()) bad.push('the 3D layer is still on in a lesson');
      if (gate() || document.body.classList.contains('ycg-si')) bad.push('the Gate is still there in a lesson');
      window.TL_W3D = false; A.view = 'signin'; render(); await sleep(500);
      if (on()) bad.push('the off switch TL_W3D=false does not turn the 3D layer off');
    } catch (e) { bad.push('crashed: ' + String(e).slice(0, 160)); }
    finally { delete window.TL_W3D; delete window.TL_GATE; delete window.TL_SIGNIN_SHELL; window.OB_LIVE = keepOb; Object.assign(A, keep); render(); await sleep(450); }
    return { bad };
  });
  /* phone size and "reduce motion" (made-up boy, the page is put back as it was) */
  try {
    await pg.setViewportSize({ width: 390, height: 844 }); await pg.emulateMedia({ reducedMotion: 'reduce' });
    const ph = await pg.evaluate(async () => { const sleep = ms => new Promise(res => setTimeout(res, ms)), bad = [], keep = { st: A.st, view: A.view, pin: A.pin, busy: A.busy, err: A.err, overlay: A.overlay };
      try { A.st = null; A.overlay = null; A.pin = ''; A.busy = false; A.err = ''; A.view = 'signin'; render(); await sleep(400);
        const W = document.documentElement.clientWidth; if (document.documentElement.scrollWidth > W + 1) bad.push('at phone size the sign-in scrolls sideways (' + document.documentElement.scrollWidth + ' > ' + W + ')');
        const off = [...document.querySelectorAll('#app .sgd-keys button')].filter(b => { const q = b.getBoundingClientRect(); return q.left < 0 || q.right > W || q.top < 0 || q.bottom > innerHeight; }).length;
        if (off || document.querySelectorAll('#app .sgd-keys button').length !== 12) bad.push('at phone size every key must be on the screen (' + off + ' off)');
        const d = document.querySelector('#ycg-bg .ycg-dust'); if (d && getComputedStyle(d).display !== 'none') bad.push('with "reduce motion" the gold dust must rest');
      } catch (e) { bad.push('phone check crashed: ' + String(e).slice(0, 160)); }
      finally { Object.assign(A, keep); render(); await sleep(200); }
      return bad; });
    ph.forEach(b => r.bad.push(b));
  } catch (e) { r.bad.push('phone check could not run: ' + String(e).slice(0, 160)); }
  finally { await pg.emulateMedia({ reducedMotion: null }); if (vp) await pg.setViewportSize(vp); }
  r.bad.forEach(b => out.fails.push('3D sign-in/home: ' + b));
  if (!r.bad.length) out.oks.push('sign-in keypad: the royal Gate (HD doors in the painted doorway, keystone, living painting; gold light as he types, red on a wrong code, the flight through the doors on the right code, gone after; fits a phone; reduce motion rests) and the new-shell sign-in (kit keypad) with the bright kingdom Gate behind it (all keys kept, never catches a tap), gone in lessons; the galaxy rests and comes back with TL_GATE=false; off switches work');
  return out;
};
