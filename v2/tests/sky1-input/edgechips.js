/* Sky Command proof 9c: edge arrows stay whole on the screen (emulated Chromium, 390x844 phone and 1366x768).
   Valley Post with the hold empty: for each airstrip (Pine Post, Lake Post, ...), the plane is put 120 m from it with the strip 70-180 degrees to
   his left or right, so its chip is an edge arrow. The chip must be fully on the screen (not cut off by the side). Relief: the same for Home.
   node edgechips.js <base url> [w h] */
const { chromium } = require('playwright');
const [base, W = '390', H = '844'] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const out = [];
  const touch = +W < 600, ctx = await b.newContext({ viewport: { width: +W, height: +H }, hasTouch: touch, isMobile: touch });
  for (const which of ['valley', 'relief']) {
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
    await p.goto(base + '/lab/sky1/' + which + '.html?snd=0&n=10&level=1'); await p.waitForTimeout(3500); if (touch) await p.tap('#stGo'); else await p.keyboard.press('Enter'); await p.waitForTimeout(3000);
    const G = which === 'valley' ? '__valley' : '__relief';
    const n = await p.evaluate((G) => { const W = window[G]; W.HOLD.length = 0; return W.POSTS ? W.POSTS.length : 1; }, G);   /* Relief has one Home (the bay's middle, 0,0) */
    for (let k = 0; k < n; k++) for (const deg of [-170, -120, -75, 75, 120, 170]) {
      await p.evaluate(([G, k, deg]) => { const W = window[G]; W.HOLD.length = 0; const Q = W.POSTS ? W.POSTS[k] : { cx: 0, cz: 0 };   /* he is 120 m out, the strip deg degrees off his nose */
        const a = Math.random() * 6.28; W.P.x = Q.cx - 120 * Math.sin(a); W.P.z = Q.cz + 120 * Math.cos(a); W.P.h = Math.atan2(Q.cx - W.P.x, -(Q.cz - W.P.z)) - deg * Math.PI / 180; W.P.goal = null; W.P.v = 0.01; }, [G, k, deg]);
      await p.waitForTimeout(450);
      const m = await p.evaluate(([G, k]) => { const W = window[G]; const el = W.POSTS ? W.POSTS[k].el : document.querySelector('#labels .tg.home'); if (!el || el.style.display === 'none') return null; const q = el.getBoundingClientRect(); return { edge: el.classList.contains('edge'), text: el.textContent, l: Math.round(q.left), r: Math.round(q.right), t: Math.round(q.top), w: innerWidth }; }, [G, k]);
      if (process.env.SHOT && m && m.edge && /Pine/.test(m.text) && !globalThis.__shot) { globalThis.__shot = 1; await p.screenshot({ path: process.env.SHOT }); }   /* one picture of a long name at the edge */
      out.push({ which, deg, ...(m || { missing: true, k }), whole: m ? m.l >= 0 && m.r <= m.w : null }); }
    out.push({ which, errs }); await p.close(); }
  await b.close(); const chips = out.filter((o) => o.edge), cut = chips.filter((o) => !o.whole);
  console.log(JSON.stringify({ W, H, ok: chips.length >= 6 && !cut.length && out.every((o) => !o.errs || !o.errs.length), edgeChips: chips.length, cut, names: [...new Set(chips.map((o) => o.text.replace(/^➜/, '')))], runs: out.filter((o) => !o.edge || !o.whole).slice(0, 12) })); process.exit(cut.length ? 1 : 0);
})();
