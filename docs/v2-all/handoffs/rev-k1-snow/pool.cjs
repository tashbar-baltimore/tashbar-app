const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto('http://localhost:8475/games/snowline/?skill=WS.G1.U01&from=lesson'); await p.waitForFunction(() => window.__snow && window.__snow.state().R, null, { timeout: 30000 }).catch(() => {});
  const r = await p.evaluate(() => { const S = window.__snow, B = S.B, R = S.state().R; const out = { lv: R && R.lv, runLen: R && R.q.length, levels: [] };
    const lvs = [...new Set((R.q || []).map((x) => x.lv))]; lvs.forEach((lv) => { const L = B.level(lv); const reads = L.items.map((d, i) => i).filter((i) => L.items[i][0] === 'read'); const inRun = new Set(R.q.filter((x) => x.lv === lv).map((x) => x.i));
      out.levels.push({ lv, items: L.items.length, reads: reads.length, readsInRun: reads.filter((i) => inRun.has(i)).length, freeReads: reads.filter((i) => !inRun.has(i)) }); }); return out; });
  console.log(JSON.stringify(r)); await b.close(); })();
