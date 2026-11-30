/* THE SIGN-IN KEYPAD (src/Warp3D.html). Since 2026-11-29 (Esti: "switch everyone to the bright kingdom gate"): the bright Gate of the
   Mountain Kingdom stands behind the keypad for every boy, and the 3D galaxy rests. Fails the build if:
     - the Gate is not behind the sign-in keypad, the galaxy still draws there, or the keypad lost its 10 number keys / Delete / Let's go (same data-act);
     - the Gate (or the galaxy) catches a tap, or is still there during a lesson (lessons must run at full speed);
     - the Gate's off switch (window.TL_GATE = false) does not bring back the galaxy keypad, or the galaxy's off switch (TL_W3D = false) does not turn it off.
   Made-up boys only. It puts the page back the way it found it. */
module.exports = async function (pg) {
  const out = { fails: [], oks: [] };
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
      if (!document.querySelector('#app .sgd .sgd-panel') || !document.body.classList.contains('sgk-on')) bad.push('the new-shell sign-in (plaque, glass card, kit keypad) is not drawn in front of the Gate');
      const nonKit = [...document.querySelectorAll('#app .sgd button')].filter(b => !b.classList.contains('tlk')).length; if (nonKit) bad.push('the new-shell sign-in has ' + nonKit + ' buttons not from the kit');
      A.pin = '12'; render(); await sleep(50); if (document.querySelectorAll('#app .sgd-code b.on').length !== 2) bad.push('the code boxes must fill as numbers go in'); A.pin = ''; render();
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
  r.bad.forEach(b => out.fails.push('3D sign-in/home: ' + b));
  if (!r.bad.length) out.oks.push('sign-in keypad: the new-shell sign-in (plaque, glass card, kit keypad) with the bright kingdom Gate behind it (all keys kept, never catches a tap), gone in lessons; the galaxy rests and comes back with TL_GATE=false; off switches work');
  return out;
};
