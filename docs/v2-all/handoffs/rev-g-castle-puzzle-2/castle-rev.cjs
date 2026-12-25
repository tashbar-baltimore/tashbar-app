// REV-G-CASTLE-PUZZLE-2, independent cold driver (3CC). Real input only (mouse/keys at 1366, touch at 390); reads CASTLE.snap(), never changes the game.
const { chromium, devices } = require('playwright');
const URL = 'http://localhost:8891/v2/app/lab/castle-puzzle-2/', SHOTS = process.env.SHOTS || '';
const out = [];
const rec = (ok, m) => { out.push((ok ? 'ok   ' : 'FAIL ') + m); console.log((ok ? 'ok   ' : 'FAIL ') + m); };
const note = m => { out.push('note ' + m); console.log('note ' + m); };
async function run(size) {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = size === 390 ? await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 } }) : await b.newContext({ viewport: { width: 1366, height: 768 } });
  /* a computer with a voice: record every line it is asked to say (no sound) */
  await ctx.addInitScript(() => { window.__said = []; const fake = { getVoices: () => [{ name: 'test', lang: 'en-US' }], speak: u => window.__said.push(u.text), cancel: () => {}, onvoiceschanged: null };
    Object.defineProperty(window, 'speechSynthesis', { value: fake, configurable: true }); window.SpeechSynthesisUtterance = function (t) { this.text = t; }; });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL); await p.waitForFunction(() => window.CASTLE && window.YARDBANK);
  const snap = () => p.evaluate(() => CASTLE.snap());
  const tap = async (x, y) => { const c = await p.evaluate(([x, y]) => CASTLE.toClient(x, y), [x, y]); if (size === 390) await p.touchscreen.tap(c.x, c.y); else await p.mouse.click(c.x, c.y); };
  const tapSel = async s => size === 390 ? p.tap(s) : p.click(s);
  const use = async () => size === 390 ? p.tap('#bUse') : p.keyboard.press('Space');
  const back = async () => size === 390 ? p.tap('#bBack') : p.keyboard.press('x');
  const until = async (f, ms = 12000, w = '') => { const e = Date.now() + ms; while (Date.now() < e) { const s = await snap(); if (f(s)) return s; await p.waitForTimeout(60); } throw new Error('timeout ' + w + ' ' + JSON.stringify(await snap()).slice(0, 300)); };
  const shot = async n => { if (SHOTS) await p.screenshot({ path: `${SHOTS}/${size}-${n}.png` }); };
  console.log('\n== ' + size);
  await shot('0-title'); await tapSel('#cGo'); await until(s => s.scene === 'court' && !s.overlay, 4000, 'court'); await p.waitForTimeout(500); await shot('1-court');
  /* MUST 1 layout */
  const L = await p.evaluate(() => { const r = e => { const b = document.querySelector(e); if (!b) return null; const q = b.getBoundingClientRect(); return { w: Math.round(q.width), h: Math.round(q.height), b: Math.round(q.bottom), t: Math.round(q.top) }; };
    const btn = [...document.querySelectorAll('button')].filter(b => b.offsetParent).map(b => ({ id: b.id || b.textContent.trim().slice(0, 12), h: Math.round(b.getBoundingClientRect().height), w: Math.round(b.getBoundingClientRect().width) }));
    const keys = document.querySelector('.keys'); return { cv: r('#cv'), world: r('#world'), pad: r('#pad'), vh: innerHeight, sw: document.documentElement.scrollWidth, iw: innerWidth, btn,
      keysShown: keys && keys.offsetParent ? keys.textContent : '', cvAria: document.querySelector('#cv').getAttribute('aria-label') }; });
  const lowest = Math.max(L.cv.b, L.pad ? L.pad.b : 0);
  note(`canvas ${L.cv.w}x${L.cv.h}, pad bottom ${L.pad && L.pad.b}, screen ${L.vh}: ${L.vh - lowest} px empty below`);
  rec(L.sw <= L.iw + 1, 'nothing wider than the screen');
  const small = L.btn.filter(x => x.h < 44 || x.w < 44); note('buttons under 44 px: ' + (small.map(x => `${x.id} ${x.w}x${x.h}`).join(', ') || 'none'));
  if (size === 390) rec(!/arrow keys|WASD|Space/.test(L.keysShown), 'phone: no keyboard words shown (' + (L.keysShown || 'none').slice(0, 80) + ')');
  /* enter the Gate Wing */
  await tap(3.5, 0.5); await until(s => s.scene === 'wing' && s.wing === 'A', 9000, 'enter A');
  await until(s => s.demo, 3000, 'demo'); const demoLines = new Set(); for (let i = 0; i < 40; i++) { demoLines.add((await p.textContent('#sayText')).trim()); await p.waitForTimeout(150); } note('demo lines: ' + [...demoLines].filter(Boolean).join(' | ').slice(0, 400));
  const s0 = await snap(); const ask0 = await p.textContent('#ask'), sub0 = await p.textContent('#sub'), z0 = await p.textContent('#sayText');
  await shot('2-demo');
  await use(); await until(s => !s.demo, 40000, 'demo ends'); await p.waitForTimeout(400);
  let s = await until(s => s.item && !s.busy && s.camStill, 9000, 'room 1');
  const ask1 = await p.textContent('#ask'), sub1 = await p.textContent('#sub');
  const n = +await p.evaluate(s => YARDBANK.judge(s.item.lv, s.item.i, '').right, s);
  note(`room ${s.room} item ${s.item.lv}:${s.item.i} answer ${n}; task "${ask1}" / "${sub1}"`);
  const crank = async (id, want, cy) => { let cur = (await snap())[id]; if (cur === want) return;
    const tx = s.x0 + (want > cur ? 3.5 : 4.5); await tap(tx, cy + 0.5); if (want > cur) { await until(z => z[id] === cur + 1, 9000, 'first crank'); } else { await until(z => Math.abs(z.hero.x - tx) < 0.05 && Math.abs(z.hero.y - (cy + 0.5)) < 0.05, 9000, 'walk'); } cur = (await snap())[id];
    while (cur < want) { await use(); cur++; await until(z => z[id] === cur, 3000, 'crank ' + id); } while (cur > want) { await back(); cur--; await until(z => z[id] === cur, 3000, 'back ' + id); } };
  /* one wrong answer (the reversed number) first: is the miss spoken? */
  const t = Math.floor(n / 10), o = n % 10, wrongN = t !== o && o > 0 ? o * 10 + t : n + 1;
  await crank('beams', Math.floor(wrongN / 10), 2); await crank('stones', wrongN % 10, 6); await tap(s.x0 + 12.5, 4.5);
  await until(z => z.tries === 1, 9000, 'miss'); await p.waitForTimeout(300); const miss = await p.textContent('#sayText'); await shot('3-miss');
  const said = await p.evaluate(() => window.__said.slice());
  note('spoken so far: ' + JSON.stringify(said).slice(0, 300));
  const spoke = x => said.some(q => x && q && q.replace(/<[^>]+>/g, '').includes(x.replace(/<[^>]+>/g, '').slice(0, 20)));
  rec(spoke(ask1), 'MUST 2: the task is spoken ("' + ask1 + '")');
  rec([...demoLines].filter(x => x.length > 8).some(spoke), 'MUST 2: the worked example (Zeidy) is spoken');
  rec(spoke(miss), 'MUST 2: the miss line is spoken ("' + miss.slice(0, 60) + '")');
  note('miss line words: ' + miss.split(/\s+/).length + ' | demo task "' + ask0 + '" / "' + sub0 + '"');
  /* false mastery: answer with 1 beam fewer and 10 more stones (e.g. 47 = 3 tens + 17 ones), on a NEW item after the miss? use this item's 2nd try, then the next room's first try */
  await until(z => !z.busy, 6000, 'not busy');
  s = await snap();
  if (s.guide) { note('second-try went to guided steps; skipping'); }
  // next room first try with the trade trick
  const fm = async () => { s = await snap(); while (s.demo || s.busy || !s.camStill) { if (s.demo) { await use(); } await p.waitForTimeout(200); s = await snap(); }
    const v = +await p.evaluate(s => YARDBANK.judge(s.item.lv, s.item.i, '').right, s); const tt = Math.floor(v / 10), oo = v % 10;
    if (tt < 1 || oo + 10 > 19) return null; const keys0 = s.keys, log0 = s.log.length, tries0 = s.tries;
    await crank('beams', tt - 1, 2); await crank('stones', oo + 10, 6); await tap(s.x0 + 12.5, 4.5); await until(z => z.open || z.tries > tries0 || z.log.length > log0, 12000, 'verdict'); await p.waitForTimeout(300);
    const a = await snap(); return { v, beams: a.beams, stones: a.stones, open: a.open, tries0, key: a.keys - keys0, last: a.log.length > log0 ? a.log[a.log.length - 1] : null }; };
  /* finish this item right, walk on */
  s = await snap(); if (!s.open && !s.guide) { await crank('beams', Math.floor(n / 10), 2); await crank('stones', n % 10, 6); await tap(s.x0 + 12.5, 4.5); await until(z => z.open || z.guide, 9000, 'right'); } await until(z => z.open && !z.busy, 9000, 'opened');
  for (let k = 0; k < 4; k++) { s = await snap(); if (s.open) { await p.waitForTimeout(600); await tap(s.x0 + 14.5, 4.5); await until(z => z.room > s.room, 12000, 'next room'); await until(z => (z.camStill && z.item && !z.busy) || z.demo, 6000, 'cam'); s = await snap(); }
    if (s.guide) { note('guided steps here; stop'); break; }
    if (s.kind !== 'puzzle' && s.kind !== 'own' && s.kind !== 'rapid') note('room kind ' + s.kind);
    const r = await fm(); if (!r) { note('item not usable for the 10-stone trade; next'); s = await snap(); if (!s.open) { const v = +await p.evaluate(s => YARDBANK.judge(s.item.lv, s.item.i, '').right, s); await crank('beams', Math.floor(v / 10), 2); await crank('stones', v % 10, 6); await tap(s.x0 + 12.5, 4.5); await until(z => z.open, 9000, 'r'); } continue; }
    await shot('4-trade');
    rec(!r.open, `FALSE MASTERY: ${r.v} built as ${r.beams} beams + ${r.stones} stones on the first try: ${r.open ? 'gate OPENS' : 'refused'}, key +${r.key}, logged ${JSON.stringify(r.last)}`);
    break; }
  /* pause: nothing counts */
  await tapSel('#bPause'); const sp = await snap(); await p.waitForTimeout(2500); const sp2 = await snap(); await shot('5-pause');
  rec(sp2.paused && JSON.stringify([sp.keys, sp.log.length, sp.hero]) === JSON.stringify([sp2.keys, sp2.log.length, sp2.hero]), 'pause: nothing moves or counts');
  await tapSel('#cRes'); await p.waitForTimeout(300);
  rec(errs.length === 0, 'no page errors ' + errs.slice(0, 2).join(' | '));
  await b.close();
}
(async () => { for (const z of (process.argv[2] || '1366,390').split(',')) { try { await run(+z); } catch (e) { rec(false, z + ' driver: ' + e.message.slice(0, 300)); } } })();
