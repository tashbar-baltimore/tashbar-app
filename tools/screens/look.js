/* LOOK AS A BOY (the one-door cleanup, HoS 2026-12-02: "clean, easy, simple, so clear"). A made-up boy only (tests/lib/screens.js).
   node tools/screens/look.js OUTDIR [grade]
   At 1366x768 and 390x844 it opens the home and every place of the new shell (SHK), takes a picture of each, and flags:
     - button text cut off (scrollWidth > clientWidth) or a drop-down narrower than its longest choice;
     - two buttons that overlap; text or a button off the screen to the side;
   and a POP WATCHER logs every fixed/absolute box bigger than 12% of the screen that is not the new shell (.shk-page, .shk-pop, #sh-home)
   while the boy signs in, opens every place, plays a lesson to the end, plays a boss round, and goes back home.
   Writes OUTDIR/look.json and the pictures. Nothing here is part of the app. */
const path = require('path'), fs = require('fs');
const S = require('../../tests/lib/screens.js');
const OUT = process.argv[2] || 'look-out', GRADE = Number(process.argv[3] || 4);
fs.mkdirSync(OUT, { recursive: true });
const WATCH = () => {
  window.__pops = []; const seen = new Set();
  const ok = e => e.closest && e.closest('.shk-page,.shk-pop,#sh-home,#tlk-sr');
  const scan = why => { const A = innerWidth * innerHeight;
    document.querySelectorAll('body *').forEach(e => { if (ok(e)) return; const cs = getComputedStyle(e); if (cs.position !== 'fixed' && cs.position !== 'absolute') return;
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return; const r = e.getBoundingClientRect();
      const w = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)), h = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
      if (w * h < 0.12 * A) return; if (cs.position === 'absolute' && e.parentElement && e.parentElement.closest && e.parentElement.closest('[style*="fixed"]') === null && getComputedStyle(e.parentElement).position === 'static' && e.parentElement !== document.body) return;
      const id = (e.id ? '#' + e.id : e.tagName.toLowerCase() + '.' + String(e.className || '').split(' ')[0]);
      /* a box he sees: it catches taps and shows words or buttons. A full-screen layer that lets taps through (a picture, a sparkle canvas)
         is listed once as a background layer, not as a pop-up. */
      const box = cs.pointerEvents !== 'none' && ((e.innerText || '').trim() || e.querySelector('button')) && !(e.parentElement && e.parentElement.closest && e.parentElement.closest('[data-popseen]'));
      if (!box) { const k = 'bg|' + id; if (!seen.has(k)) { seen.add(k); (window.__bgLayers = window.__bgLayers || []).push(id + ' (' + (why || 'sign-in') + ')'); } return; }
      e.setAttribute('data-popseen', '1');
      const k = id + '|' + why; if (seen.has(k)) return; seen.add(k); window.__pops.push({ id, why: why || 'sign-in', text: (e.innerText || '').trim().slice(0, 80), pct: Math.round(100 * w * h / A) }); }); };
  window.__popScan = scan; setInterval(() => scan(window.__popWhy || ''), 250);
};
const LAYOUT = () => {
  const out = []; const vis = e => { const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > 0 && r.width > 0 && r.height > 0; };
  const top = e => { const r = e.getBoundingClientRect(); const x = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), y = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2)); const t = document.elementFromPoint(x, y); return t && (t === e || e.contains(t)); };
  const nm = e => (e.innerText || e.value || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
  const btns = [...document.querySelectorAll('button,a.tlk,[role=button]')].filter(vis).filter(top);
  btns.forEach(b => { if (b.scrollWidth > b.clientWidth + 2 && getComputedStyle(b).overflow !== 'visible') out.push('cut-off text: "' + nm(b) + '"');
    b.querySelectorAll('*').forEach(c => { if (c.children.length || !vis(c)) return; if (c.scrollWidth > c.clientWidth + 2 && /hidden|clip/.test(getComputedStyle(c).overflow + getComputedStyle(c).textOverflow)) out.push('cut-off text inside "' + nm(b) + '"'); });
    const r = b.getBoundingClientRect(); if (r.right > innerWidth + 1 || r.left < -1) out.push('button off the screen: "' + nm(b) + '"'); });
  for (let i = 0; i < btns.length; i++) for (let j = i + 1; j < btns.length; j++) { if (btns[i].contains(btns[j]) || btns[j].contains(btns[i])) continue;
    const a = btns[i].getBoundingClientRect(), b = btns[j].getBoundingClientRect(); const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (w > 4 && h > 4) out.push('buttons overlap: "' + nm(btns[i]) + '" and "' + nm(btns[j]) + '"'); }
  [...document.querySelectorAll('select')].filter(vis).forEach(s => { const c = document.createElement('canvas').getContext('2d'); c.font = getComputedStyle(s).font;
    const need = Math.max(0, ...[...s.options].map(o => c.measureText(o.text).width)) + 28; if (s.clientWidth < need - 4) out.push('drop-down too narrow (' + s.clientWidth + ' < ' + Math.round(need) + '): "' + (s.options[s.selectedIndex] || {}).text + '"'); });
  if (document.documentElement.scrollWidth > innerWidth + 1) out.push('the page scrolls sideways (' + document.documentElement.scrollWidth + ' > ' + innerWidth + ')');
  return [...new Set(out)];
};
(async () => {
  const res = {};
  for (const [w, h, tag] of [[1366, 768, 'cb'], [390, 844, 'ph']]) {
    const { browser, pg, errs } = await S.kidPage({ width: w, height: h, grade: GRADE, init: WATCH, pics: true });
    const R = res[tag] = { screens: {}, pops: [], errs };
    const shot = async (name) => { await pg.waitForTimeout(700); R.screens[name] = await pg.evaluate(LAYOUT); await pg.screenshot({ path: path.join(OUT, tag + '-' + name + '.png') }); };
    const why = w => pg.evaluate(w => { window.__popWhy = w; }, w);
    await why('home'); await pg.evaluate(() => window.SHK && SHK.closeAll && SHK.closeAll()); await shot('home');
    const ids = await pg.evaluate(() => { const L = []; ['k', 'c', ''].forEach(w => (SHK.places(w || undefined) || []).forEach(d => L.indexOf(d.id) < 0 && L.push(d.id))); ['trophies', 'music', 'passport', 'library', 'workshop', 'arena', 'talk', 'olamhaba'].forEach(i => SHK.shown(i) && L.indexOf(i) < 0 && L.push(i)); return L; });
    for (const id of ids) { await why('place ' + id); await pg.evaluate(id => { SHK.closeAll(); SHK.go(id); }, id); await pg.waitForTimeout(1600); await shot('place-' + id); }
    await pg.evaluate(() => SHK.closeAll()); await pg.waitForTimeout(400);
    /* a lesson to the end, then a boss round, then home */
    await why('lesson'); const L = await pg.evaluate(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); const M = window.TL_MAP; const id = M && M.subjects && M.subjects.MATH && M.subjects.MATH.now;
      window.OB_LIVE = 'off'; SHK.openLesson(id); await sleep(800); const p = A.play; if (!p) return { id, err: 'no lesson' }; let n = 0;
      while (A.view === 'play' && A.play === p && n < 80) { n++; A.overlay = null; render(); const it = p.items[p.i]; p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
        answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct); await sleep(30); if (n === 3) window.__popScan('lesson mid'); next(); await sleep(30); }
      return { id, n, view: A.view }; });
    R.lesson = L; await shot('lesson-end');
    await why('boss'); R.boss = await pg.evaluate(async () => { const sleep = ms => new Promise(r => setTimeout(r, ms)); try { A.overlay = null; A.view = 'hub'; startMission('MATH', null, 'boss'); await sleep(500); const p = A.play; if (!p) return { err: 'no boss' }; let n = 0;
      while (A.view === 'play' && A.play === p && n < 60) { n++; A.overlay = null; render(); const it = p.items[p.i]; p.shownAt = 0; p.cool = 0; answer(it.t === 'num' ? String(it.a) : it.correct); await sleep(30); next(); await sleep(30); }
      return { n, view: A.view }; } catch (e) { return { err: String(e).slice(0, 120) }; } });
    await shot('boss');
    await why('home again'); await pg.evaluate(() => { A.play = null; A.view = 'hub'; A.overlay = null; render(); }); await pg.waitForTimeout(800); await shot('home-again');
    R.pops = await pg.evaluate(() => window.__pops); R.bg = await pg.evaluate(() => window.__bgLayers || []); R.errs = errs.slice();
    await browser.close();
  }
  fs.writeFileSync(path.join(OUT, 'look.json'), JSON.stringify(res, null, 1));
  for (const t of Object.keys(res)) { const R = res[t]; console.log('== ' + t + ': lesson ' + JSON.stringify(R.lesson) + ' boss ' + JSON.stringify(R.boss) + ' page errors ' + R.errs.length);
    Object.keys(R.screens).forEach(k => R.screens[k].length && console.log('  ' + k + ': ' + R.screens[k].join(' | ')));
    R.pops.forEach(p => console.log('  POP ' + p.pct + '% ' + p.id + ' during ' + p.why + ': ' + p.text.replace(/\s+/g, ' ')));
    R.errs.forEach(e => console.log('  ERROR ' + e)); console.log('  background layers (let taps through): ' + (R.bg || []).join(', ')); }
})();
