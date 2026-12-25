// Offline package check: opens START-HERE.html from the file system (file://, no server, network blocked) and walks the three journeys
// as a grown-up would. Made-up readers only; fake voice; nothing recorded. Run: node test-pkg.js <package dir> [shots dir]
const {chromium} = require('playwright'); const path = require('path'), fs = require('fs');
const DIR = path.resolve(process.argv[2]), SHOTS = process.argv[3] || null, U = f => 'file://' + path.join(DIR, f);
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if(!c) fails++; return c; };
const VOICE = () => { window.__said = []; const fake = {speak:u => window.__said.push(u.text), cancel:() => {}, getVoices:() => [], speaking:false};
  try{ Object.defineProperty(window, 'speechSynthesis', {value:fake, configurable:true}); }catch(e){} window.SpeechSynthesisUtterance = function(t){ this.text = t; }; };
const NIKUD = /[\u05B0-\u05BB\u05C7]/;   // the dot of Shin / Sin and the dagesh are part of the letter
async function page(b, phone){ const ctx = await b.newContext({viewport:phone ? {width:390, height:844} : {width:1366, height:768}, hasTouch:phone});
  const p = await ctx.newPage(); p.errs = []; p.net = []; p.on('pageerror', e => p.errs.push(e.message));
  await p.route('**/*', r => { const u = r.request().url(); if(/^(file|data|blob):/.test(u)) return r.continue(); if(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u)) p.fonts = (p.fonts || 0) + 1; else p.net.push(u.slice(0, 70)); return r.abort(); });   // offline: the font request fails and the computer's Hebrew font is used
  await p.addInitScript(VOICE); p.phone = phone; return p; }
const tap = (p, sel) => p.phone ? p.tap(sel) : p.click(sel);
async function verdict(p, right){ await p.waitForSelector('.rj-strip.on', {timeout:9000}); if(p.phone) await p.tap(right ? '.rj-ok' : '.rj-no'); else await p.keyboard.press(right ? 'r' : 'n'); await p.waitForTimeout(250); }
async function setup(p, journey, label){ await p.goto(U('START-HERE.html')); await tap(p, `.card:nth-child(${journey}) .go`); await p.waitForSelector('.rj-go', {timeout:9000});
  ok((await p.textContent('.rj-go')).trim() === 'START', `${label}: the game opens from the file with one START`);
  await tap(p, '.rj-go'); await p.waitForSelector('#rjname'); await p.fill('#rjname', 'Test reader'); await tap(p, '.rj-go');
  await p.waitForSelector('.rp-teacher', {timeout:9000}); await tap(p, '.rp-teacher'); await p.waitForSelector('.rj-adult', {timeout:9000}); await tap(p, '.rj-adult'); }
async function place(p, knows){ for(let n = 0; n < 20 && !(await p.$('.rj-card .rj-big')); n++){
    await p.waitForSelector('.rj-strip.on, .rj-card .rj-big', {timeout:9000}); if(await p.$('.rj-card .rj-big')) break;
    const t = await p.evaluate(() => [...document.querySelectorAll('.rj-on .rj-heb, .rj-signs .rj-sign')].map(e => e.textContent).join(' '));
    await verdict(p, knows(t)); }
  return (await p.textContent('.rj-card')).replace(/\s+/g, ' ').trim(); }
(async () => { const b = await chromium.launch();
  try{
    // the START page
    let p = await page(b, false); await p.goto(U('START-HERE.html'));
    ok((await p.$$('.card .go')).length === 3 && !!(await p.$('a[href="MAP.html"]')), 'START page: three journeys and the learning map link');
    if(SHOTS) await p.screenshot({path:path.join(SHOTS, 'start-1366.png')});
    await p.click('a[href="MAP.html"]'); await p.waitForLoadState(); const imgs = await p.evaluate(() => [...document.images].map(i => [i.naturalWidth > 0, i.getAttribute('src')]));
    ok(/Learning map/.test(await p.title()) && imgs.length >= 8 && imgs.every(x => x[0]), `MAP page opens; all ${imgs.length} pictures load from the folder`);
    if(SHOTS) await p.screenshot({path:path.join(SHOTS, 'map-1366.png'), fullPage:true});
    // 1. a new reader: Not yet for every sign -> the first lesson
    await setup(p, 1, 'new reader'); let card = await place(p, () => false);
    ok(/Meet Alef and Beis/.test(card), `new reader: Not yet on each sign -> starts at the first lesson ("${card.slice(0, 60)}")`);
    await tap(p, '.rj-go'); for(let i = 0; i < 6 && !(await p.$('.rj-strip.on')); i++){ await p.waitForTimeout(700); if(await p.$('.rj-go:not([disabled])')) await tap(p, '.rj-go').catch(() => {}); } await p.waitForSelector('.rj-strip.on', {timeout:12000}); const s0 = await p.evaluate(() => window.RoyalJourney.step());
    await verdict(p, true); await p.waitForTimeout(400); const s1 = await p.evaluate(() => window.RoyalJourney.step());
    ok(s0 && s1 && (s1.k !== s0.k || s1.t !== s0.t || JSON.stringify(s1) !== JSON.stringify(s0)), `new reader: the first lesson begins (${s0.t}) and Right moves it on (${s1.t})`);
    ok(!p.errs.length && !p.net.length, `new reader: no page errors, no request leaves the computer ${[...p.errs, ...p.net].join(' | ')}`);
    // 3. an older reader: Right on letters, Not yet on nekudos -> the nekudos
    p.errs = []; p.net = []; await setup(p, 3, 'older reader'); card = await place(p, t => !NIKUD.test(t));
    ok(/Meet Kometz and Pasach/.test(card), `older reader: Right on letters, Not yet on nekudos -> starts at the nekudos ("${card.slice(0, 60)}")`);
    if(SHOTS) await p.screenshot({path:path.join(SHOTS, 'older-placed-1366.png')});
    ok(!p.errs.length && !p.net.length, `older reader: no page errors, no request leaves the computer ${[...p.errs, ...p.net].join(' | ')}`);
    await p.context().close();
    // 2. Eli coming back, at both sizes
    for(const phone of [false, true]){ const tag = phone ? 'Eli 390 touch' : 'Eli 1366 keys'; p = await page(b, phone);
      await p.goto(U('START-HERE.html')); await tap(p, '.card:nth-child(2) .go'); await p.waitForSelector('.rj-go', {timeout:9000});
      ok((await p.textContent('.rj-go')).trim() === 'CONTINUE', `${tag}: one CONTINUE for the saved made-up reader`);
      await tap(p, '.rj-go'); for(let i = 0; i < 6 && !(await p.$('.rj-strip.on')); i++){ await p.waitForTimeout(700); if(await p.$('.rj-go:not([disabled])')) await tap(p, '.rj-go').catch(() => {}); } await p.waitForSelector('.rj-strip.on', {timeout:12000}); const r0 = await p.evaluate(() => ({s:window.RoyalJourney.step(), line:document.querySelector('.rj-line').textContent}));
      ok(r0.s && r0.s.review, `${tag}: yesterday's signs come back first, read alone (review: ${JSON.stringify(r0.s && r0.s.review).slice(0, 60)}); grown-up line "${r0.line.slice(0, 60)}"`);
      await p.waitForTimeout(1500); if(SHOTS) await p.screenshot({path:path.join(SHOTS, `eli-review-${phone ? 390 : 1366}.png`)});
      const e0 = await p.evaluate(() => window.RoyalJourney.reader().events.length); await verdict(p, true); await p.waitForTimeout(400);
      const e1 = await p.evaluate(() => window.RoyalJourney.reader().events.length); ok(e1 > e0, `${tag}: Right on the review sign is saved as his read (${e0} -> ${e1} events)`);
      await tap(p, '.rj-grown'); await p.waitForSelector('.rj-pin'); const pin = await p.textContent('.rj-pin');
      ok(/Exactly where he is/.test(pin) && /Eli/.test(pin), `${tag}: For grown-ups shows Eli and lane B's "Exactly where he is"`);
      if(SHOTS){ await p.evaluate(() => { const r = document.querySelector('.rjprec'); if(r) r.scrollIntoView(); }); await p.screenshot({path:path.join(SHOTS, `eli-grownups-${phone ? 390 : 1366}.png`)}); }
      const said = await p.evaluate(() => window.__said.filter(t => /[\u0590-\u05FF]/.test(t)).length); ok(!said, `${tag}: the voice says no Hebrew`);
      ok(!p.errs.length && !p.net.length, `${tag}: no page errors, no request leaves the computer ${[...p.errs, ...p.net].join(' | ')}`); await p.context().close(); }
  }catch(e){ ok(false, 'crashed: ' + (e.stack || e).toString().slice(0, 500)); }
  await b.close(); console.log(fails ? `${fails} FAIL` : 'ALL OK'); process.exit(fails ? 1 : 0); })();
