/* MISTAKES 108: measure the lines wide-collect.js found inside main.st-card at 390 (width / room); widest first. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'); const dist = process.argv[2]; const L = JSON.parse(fs.readFileSync(process.argv[3]));
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.route('http://v2.test/**', r => { let u = new URL(r.request().url()).pathname; const f = path.join(dist, u); r.fulfill(fs.existsSync(f) ? { body: fs.readFileSync(f), contentType: u.endsWith('.js') ? 'text/javascript' : u.endsWith('.css') ? 'text/css' : u.endsWith('.html') ? 'text/html' : 'image/webp' } : { status: 404, body: '' }); });
  await p.goto('http://v2.test/g8-math/slope9.html'); await p.waitForTimeout(1500);
  const r = await p.evaluate(L => L.map(k => { const [pg, fs, t] = k.split("|"); const c = document.querySelector("main.st-card"); const e = document.createElement("div"); e.style.display = "inline-block";
    e.innerHTML = G4.big('<span style="font-size:' + fs + 'em;white-space:nowrap">' + t + '</span>'); c.appendChild(e); const R = e.getBoundingClientRect(), cs = getComputedStyle(c); const w = Math.round(R.width); e.remove(); return [w + "/" + (c.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)), pg, t.replace(/<[^>]*>/g, '')]; }), L);
  r.sort((a, b) => parseInt(b[0]) - parseInt(a[0])).slice(0, 8).forEach(x => console.log(x.join('  '))); await b.close(); })();
