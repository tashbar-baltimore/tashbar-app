const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto('http://localhost:8474/games/trail/index.html'); await p.waitForFunction(() => window.__trail);
  const r = await p.evaluate(() => { const B = window.__trail.B, out = { n: 0, bad: [], sample: [] }; for (let rep = 0; rep < 30; rep++) { const L = B.level('H4'); if (!L) return 'no H4';
    (L.items || []).forEach((x, i) => { if (!x.eq) return; out.n++; const m = /^(up|down) (\d+) of (\d+)$/; const g = x.eq.good.match(m), w = x.eq.bad.match(m), v = x.right.v;
      const pct = (s) => (s[1] === 'down' ? -1 : 1) * (+s[2]) * 100 / (+s[3]); const want = +String(v).replace('−', '-').replace('+', '').replace('%', '');
      if (!g || !w || pct(g) !== want || pct(w) === want) out.bad.push(x.t + ' | ' + v + ' | ' + x.eq.good + ' / ' + x.eq.bad); else if (out.sample.length < 4) out.sample.push(x.t + ' => ' + v + ' good:' + x.eq.good + ' bad:' + x.eq.bad); }); }
    return out; }); console.log(JSON.stringify(r, null, 1)); await b.close(); })();
