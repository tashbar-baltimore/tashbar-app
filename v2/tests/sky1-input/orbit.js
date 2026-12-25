/* Sky Command proof 9c: no circling a house by hand (emulated Chromium, real key events).
   The plane is put beside a house or boat (12-21 m away, 60-120 degrees to the side), at full speed, and the player steers to it the way a boy
   does with the keys: the turn key toward it while it is off to the side, hands off when it is ahead; no Slower, no flag tap.
   It must come into the drop ring (window.__aim is that house) within 10 s. Before 9c the turn at full speed was wider than the ring and from
   some of these spots he circled it for ever (Valley run vk4: 80 s round house 6).
   node orbit.js <base url> [valley|relief] */
const { chromium } = require('playwright');
const [base, which = 'valley'] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const out = [];
  const p = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  await p.goto(base + '/lab/sky1/' + which + '.html?snd=0&n=10&level=1'); await p.waitForTimeout(3500); await p.keyboard.press('Enter'); await p.waitForTimeout(3000);
  const G = which === 'valley' ? '__valley' : '__relief';
  for (const d of [12, 15, 18, 21]) for (const deg of [60, 90, 120]) for (const side of [-1, 1]) {
    const set = await p.evaluate(([G, d, deg, side]) => { const W = window[G], T = W.TG.filter((t) => !t.done).sort((a, c) => Math.hypot(a.x, a.z) - Math.hypot(c.x, c.z))[0]; if (!T) return null;
      const h = W.P.h + side * deg * Math.PI / 180; W.P.x = T.x - d * Math.sin(h); W.P.z = T.z + d * Math.cos(h); W.P.v = 32; W.P.steer = 0; W.P.goal = null; return { v: T.v }; }, [G, d, deg, side]);
    if (!set) break;
    let held = null; const t0 = Date.now(); let hit = null, minD = 1e9, d0 = null;
    while (Date.now() - t0 < 10000) { const r = await p.evaluate(([G, v]) => { const W = window[G], T = W.TG.find((t) => t.v === v && !t.done); if (!T) return { gone: 1 }; let b = Math.atan2(T.x - W.P.x, -(T.z - W.P.z)) - W.P.h; while (b > Math.PI) b -= 2 * Math.PI; while (b < -Math.PI) b += 2 * Math.PI; return { aim: window.__aim, d: Math.hypot(T.x - W.P.x, T.z - W.P.z), b }; }, [G, set.v]);
      if (r.gone) break; if (d0 == null) d0 = r.d; minD = Math.min(minD, r.d); if (r.aim === set.v) { hit = (Date.now() - t0) / 1000; break; }
      const want = Math.abs(r.b) > 0.1 ? (r.b > 0 ? 'ArrowRight' : 'ArrowLeft') : null; if (want !== held) { if (held) await p.keyboard.up(held); if (want) await p.keyboard.down(want); held = want; } await p.waitForTimeout(90); }
    if (held) await p.keyboard.up(held); out.push([d, deg * side, d0 == null ? null : +d0.toFixed(0), hit, +minD.toFixed(1)]); }
  await b.close(); const miss = out.filter((r) => r[3] == null), ok = out.length >= 20 && !miss.length && !errs.length;
  console.log(JSON.stringify({ which, ok, trials: out.length, circled: miss, slowestS: Math.max(...out.map((r) => r[3] || 0)), errs, cols: '[start m, degrees to the side (- left), measured start m, s to the drop ring or null, closest m]', runs: out })); process.exit(ok ? 0 : 1);
})();
