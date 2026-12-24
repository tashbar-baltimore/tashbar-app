const { chromium } = require('/opt/node-tools/node_modules/playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto('http://localhost:8825/games/bakery/index.html'); await p.waitForTimeout(1500);
  const r = await p.evaluate(() => { const B = window.BAKEBANK, out = {}; const val = (t) => { const m = /^(\d+)\/(\d+)$/.exec(t); return m ? +m[1] / +m[2] : null; };
    for (const lv of ['B3B', 'B3C', 'B3D', 'B4']) { const o = out[lv] = { n: 0, bad: [], kinds: {}, judgeBad: 0, lureRight: 0, sample: null };
      for (let i = 0; i < 3000; i++) { const r = B.ride(lv); o.n++; o.kinds[r.kind || 'name'] = (o.kinds[r.kind || 'name'] || 0) + 1; if (!o.sample && r.kind) o.sample = JSON.stringify({ kind: r.kind, k: r.k, d: r.d, w: r.w, show: r.show, right: r.right, looks: r.looks.map((x) => x.t) });
        const box = r.kind === 'whole' || r.model === 'trays' ? r.w : r.k / r.d, rv = val(r.right);
        let ok = true; if (r.kind === 'equal') ok = Math.abs(rv - box) < 1e-9; else if (r.kind === 'more') ok = rv > box + 1e-9; else if (r.model === 'trays') ok = Math.abs(rv - r.w) < 1e-9;
        if (!ok && o.bad.length < 3) o.bad.push(JSON.stringify(r).slice(0, 200));
        if (!B.judgeRush(r, r.right).ok) o.judgeBad++;
        r.looks.forEach((x) => { const v = val(x.t); let lr = false; if (r.kind === 'equal') lr = Math.abs(v - box) < 1e-9; else if (r.kind === 'more') lr = v > box + 1e-9; else if (r.model === 'trays') lr = Math.abs(v - r.w) < 1e-9; if (lr) o.lureRight++; if (B.judgeRush(r, x.t).ok) o.lureRight++; }); } }
    return out; });
  console.log(JSON.stringify(r, null, 1)); await b.close(); })();
