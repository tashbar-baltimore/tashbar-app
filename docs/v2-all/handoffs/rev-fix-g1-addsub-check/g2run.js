const dir = process.argv[2]; (async () => { const b = await require('playwright').chromium.launch(); const r = await require(dir + '/v2/tests/g2-math-pv.js')(b); await b.close();
  (r.oks || []).forEach((x) => console.log('ok   ' + String(x).slice(0, 300))); (r.fails || []).forEach((x) => console.log('FAIL ' + String(x).slice(0, 400))); console.log('FAILS ' + (r.fails || []).length); })();
