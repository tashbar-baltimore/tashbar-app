// Draws the word band under the app (Keser purple, gold words) as pictures: node caps.js tall|wide
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const TAG = process.argv[2] || 'tall'; const F = TAG === 'tall' ? { W: 1080, H: 1920, app: 1620, b: 74, s: 36, gap: 14 } : { W: 1920, H: 1080, app: 900, b: 60, s: 28, gap: 8 };
const RAW = path.join(__dirname, 'raw', TAG), OUT = path.join(__dirname, 'work', TAG); fs.mkdirSync(OUT, { recursive: true });
const font = 'data:font/ttf;base64,' + fs.readFileSync(path.join(__dirname, 'pages/playfair.ttf')).toString('base64');
const css = `@font-face{font-family:PF;src:url(${font})} *{margin:0;box-sizing:border-box} html,body{background:transparent}
 .band{position:absolute;left:0;top:${F.app}px;width:${F.W}px;height:${F.H - F.app}px;background:linear-gradient(180deg,#2E1858 0%,#24124A 60%,#1C0E3C 100%)}
 .band:before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,transparent,#A87C2E 12%,#F6E3B0 50%,#A87C2E 88%,transparent)}
 .band:after{content:"";position:absolute;left:0;right:0;top:-40px;height:40px;background:linear-gradient(180deg,rgba(28,14,60,0),rgba(28,14,60,.55))}
 .t{position:absolute;left:0;top:${F.app}px;width:${F.W}px;height:${F.H - F.app}px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 40px ${TAG === 'tall' ? 40 : 0}px}
 b{display:block;font:800 ${F.b}px/1.08 PF,serif;background:linear-gradient(180deg,#FFF4D6,#F6E3B0 35%,#D4AA50 70%,#A87C2E);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 6px rgba(0,0,0,.5))}
 span{display:block;margin-top:${F.gap}px;font:600 ${F.s}px/1.25 system-ui,"DejaVu Sans",sans-serif;color:#EFE6FF;letter-spacing:.02em}`;
(async () => { const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: F.W, height: F.H } });
  await pg.setContent(`<style>${css}</style><div class="band"></div>`); await pg.waitForTimeout(200); await pg.screenshot({ path: path.join(OUT, 'band.png'), omitBackground: true });
  for (const s of fs.readdirSync(RAW)) { const m = path.join(RAW, s, 'meta.json'); if (!fs.existsSync(m)) continue; const M = JSON.parse(fs.readFileSync(m)); if (!M.cap) continue;
    await pg.setContent(`<style>${css}</style><div class="t"><b></b><span></span></div>`); await pg.evaluate(([x, y]) => { document.querySelector('b').textContent = x; document.querySelector('span').textContent = y; }, M.cap);
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(150); await pg.screenshot({ path: path.join(OUT, 'cap-' + s + '.png'), omitBackground: true }); console.log('cap', s); }
  await b.close(); })();
