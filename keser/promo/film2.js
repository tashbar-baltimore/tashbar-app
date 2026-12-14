// Films the Keser Girls 3.0 preview as ONE visit by a made-up girl (Tova): in and out of each place, then gems, the shop, her room, house points.
// Usage: node film2.js tall|wide   Output: raw2/<tag>/<segment>/ (a new segment starts at each page change, so nothing is lost between pages)
const { chromium } = require('playwright'); const H = require('./harness'); const fs = require('fs'), path = require('path');
const TAG = process.argv[2] || 'tall';
const FMT = { tall: { vw: 432, vh: 768, appH: 648, dpr: 2.5 }, wide: { vw: 1280, vh: 720, appH: 600, dpr: 1.5 } }[TAG];
const OUT = path.join(__dirname, 'raw2', TAG); fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const wait = ms => new Promise(r => setTimeout(r, ms));
const INIT = () => {
  // the app's own chimes: copy everything sent to the speakers into a recorder
  const AC = window.AudioContext; window.__recs = [];
  const hook = ac => { const d = ac.createMediaStreamDestination(); ac.__d = d; const r = new MediaRecorder(d.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 192000 }); const parts = [];
    r.ondataavailable = e => parts.push(e.data); r.start(); window.__recs.push({ r, parts, t0: performance.timeOrigin + performance.now() }); };
  window.AudioContext = class extends AC { constructor(...a) { super(...a); hook(this); } }; window.webkitAudioContext = window.AudioContext;
  const conn = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (t, ...rest) { const res = conn.call(this, t, ...rest); if (t instanceof AudioDestinationNode && this.context.__d) conn.call(this, this.context.__d); return res; };
  window.__dumpAudio = async () => Promise.all(window.__recs.map(x => new Promise(ok => { x.r.onstop = async () => { const b = new Blob(x.parts); const buf = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000)); ok({ t0: x.t0, b64: btoa(s) }); }; x.r.stop(); })));
  // Playfair Display (the first font the app names that we can load) and the caption
  const st = document.createElement('style');
  st.textContent = `@font-face{font-family:"Playfair Display";src:url(/playfair.ttf);font-weight:400 900}
  #promoCap{position:fixed;left:0;right:0;bottom:0;z-index:2147483647;padding:var(--pcpad,70px 18px 78px);text-align:center;pointer-events:none;
    background:linear-gradient(180deg,rgba(26,8,52,0) 0%,rgba(26,8,52,.82) 42%,rgba(26,8,52,.94) 100%);animation:pcIn .55s cubic-bezier(.2,.8,.2,1) both}
  #promoCap b{display:block;font:800 var(--pcb,31px)/1.12 "Playfair Display",Georgia,serif;background:linear-gradient(180deg,#FFF4D6,#F6E3B0 35%,#D4AA50 70%,#A87C2E);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 6px rgba(0,0,0,.55))}
  #promoCap span{display:block;margin-top:7px;font:600 var(--pcs,15.5px)/1.3 system-ui,sans-serif;color:#f1e8ff;letter-spacing:.03em}
  @keyframes pcIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
  .promo-dot{position:fixed;z-index:2147483646;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,244,214,.75),rgba(246,227,176,.35) 55%,rgba(246,227,176,0) 70%);box-shadow:0 0 0 2px rgba(246,227,176,.85);animation:pd .55s ease-out forwards}
  @keyframes pd{from{transform:scale(.5);opacity:1}to{transform:scale(1.35);opacity:0}}`;
  const addSt=()=>(document.head||document.documentElement).appendChild(st); if(document.documentElement) addSt(); else document.addEventListener('DOMContentLoaded',addSt,{once:true});
  // a soft gold ring wherever she taps, so people can follow the taps
  addEventListener('pointerdown', e => { const d = document.createElement('div'); d.className = 'promo-dot'; d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 700); }, true);
};
let pg, ctx, seg = null, order = [];
async function startSeg(name) {
  const cdp = await ctx.newCDPSession(pg), frames = [];
  cdp.on('Page.screencastFrame', f => { frames.push({ t: f.metadata.timestamp * 1000, d: f.data }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: Math.round(FMT.vw * FMT.dpr), maxHeight: Math.round(pg.viewportSize().height * FMT.dpr), everyNthFrame: 1 });
  await wait(200); seg = { name, cdp, frames, t0: Date.now(), caps: [] }; if (seg.prevCap) {}
}
async function endSeg() {
  const s = seg; const t1 = Date.now(); await wait(60); await s.cdp.send('Page.stopScreencast').catch(() => {});
  const audio = await pg.evaluate(() => window.__dumpAudio ? window.__dumpAudio() : []).catch(() => []);
  const dir = path.join(OUT, String(order.length).padStart(2, '0') + '-' + s.name); fs.mkdirSync(dir);
  s.frames.forEach((f, i) => fs.writeFileSync(path.join(dir, 'f' + String(i).padStart(5, '0') + '.jpg'), Buffer.from(f.d, 'base64')));
  audio.forEach((a, i) => fs.writeFileSync(path.join(dir, 'a' + i + '.webm'), Buffer.from(a.b64, 'base64')));
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ caps: s.caps, h: pg.viewportSize().height, t0: s.t0, t1, frames: s.frames.map(f => f.t), audio: audio.map(a => a.t0) }));
  order.push(dir); console.log(path.basename(dir), ((t1 - s.t0) / 1000).toFixed(2) + 's', s.frames.length + ' frames', audio.length + ' audio', s.caps.length + ' words'); seg = null;
}
// words in the band under the app (null clears them)
const cap = (big, small) => seg.caps.push({ t: (Date.now() - seg.t0) / 1000, big: big || '', small: small || '' });
async function point(l) { l = typeof l === 'string' ? pg.locator(l).first() : l; await l.scrollIntoViewIfNeeded(); const bb = await l.boundingBox(); if (!bb) throw new Error('nothing to tap');
  await pg.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 8 }); return bb; }
async function tap(l) { await point(l); await pg.mouse.down(); await wait(70); await pg.mouse.up(); }
// a tap that opens another page: hold the page change, close this segment (keeping its sounds), then let it go and start the next one when it is drawn
async function tapTo(l, url, nextName, settle) {
  let want = null; await pg.route(url, rt => { want = rt.request().url(); return rt.fulfill({ status: 204 }); }, { times: 1 });
  await tap(l); await wait(450); await endSeg();
  if (!want) throw new Error('no page change for ' + url); await pg.goto(want); await pg.waitForLoadState('networkidle'); await wait(settle || 600); await startSeg(nextName);
}
async function smooth(y, el) { await pg.evaluate(([y, sel]) => { const e = sel ? document.querySelector(sel) : null; const top = e ? e.getBoundingClientRect().top + scrollY - y : y; scrollTo({ top, behavior: 'smooth' }); }, [y, el || null]); }
const GEM = { 'א': 1, 'ב': 2, 'ג': 3, 'ד': 4, 'ה': 5, 'ו': 6, 'ז': 7, 'ח': 8, 'ט': 9, 'י': 10, 'כ': 20, 'ך': 20, 'ל': 30, 'מ': 40, 'ם': 40, 'נ': 50, 'ן': 50, 'ס': 60, 'ע': 70, 'פ': 80, 'ף': 80, 'צ': 90, 'ץ': 90, 'ק': 100, 'ר': 200, 'ש': 300, 'ת': 400 };
async function goPlace(id) { // swipe her world round to a place, the way a girl does
  for (let k = 0; k < 6; k++) { const st = await pg.evaluate(id => ({ at: KWORLD.state.focus, to: KWORLD.places.indexOf(id), n: KWORLD.places.length }), id); if (st.at === st.to) break;
    let d = (st.to - st.at + st.n) % st.n; const fwd = d <= st.n / 2; const W = FMT.vw, y = FMT.appH * 0.45;
    const [x0, x1] = fwd ? [W * 0.72, W * 0.28] : [W * 0.28, W * 0.72];
    await pg.mouse.move(x0, y, { steps: 4 }); await pg.mouse.down(); await pg.mouse.move(x1, y, { steps: 12 }); await pg.mouse.up(); await wait(750); } }

(async () => {
  const h = await H.start();
  Object.assign(h.gd, { owned: {}, placed: {}, spent: 0 });
  for (const id of ['bed-canopy', 'desk-wood', 'chair-arm', 'lamp-fairy', 'shelf-books', 'plant-tree', 'frame-sea', 'window-lace', 'extra-candles', 'rug-heart']) { const it = h.K.SHOP.find(x => x.id === id); h.gd.owned[id] = 1; h.gd.placed[it.slot] = id; h.gd.spent += it.price; }
  h.gd.gems += h.gd.spent;
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  ctx = await H.context(b, h, { viewport: { width: FMT.vw, height: FMT.vh }, deviceScaleFactor: FMT.dpr });
  await ctx.addInitScript(INIT);
  await ctx.addInitScript(([t, me]) => { if (!/signin|promo/.test(location.pathname)) { sessionStorage.setItem('keser.girl', t); sessionStorage.setItem('keser.me', JSON.stringify(me)); }
    localStorage.setItem('rsl:learned:' + me.id, JSON.stringify(['chart', 'look', 'finals'])); }, [h.su.token, h.su.me]);
  pg = await ctx.newPage(); pg.on('pageerror', e => console.log('ERR', String(e).slice(0, 160)));
  const full = () => pg.setViewportSize({ width: FMT.vw, height: FMT.vh }), app = () => pg.setViewportSize({ width: FMT.vw, height: FMT.appH });
  try {
    // 1. the opening card
    await full(); await pg.goto(h.url + 'promo-title.html'); await pg.waitForLoadState('networkidle');
    await startSeg('title'); await wait(2700); await endSeg();
    // 2. she signs in with her code and lands in her world
    await app(); await pg.goto(h.url + 'signin.html'); await pg.waitForLoadState('networkidle'); await wait(500);
    await startSeg('signin'); cap('Keser Girls 3.0', 'She signs in with her own code'); await wait(500);
    for (const k of ['1', '2', '3']) { await tap(pg.locator('button:visible', { hasText: new RegExp('^' + k + '$') }).first()); await wait(300); }
    await pg.route(/world\.html/, rt => rt.fulfill({ status: 204 }), { times: 1 });
    await tap(pg.locator('button:visible', { hasText: /^4$/ }).first()); await wait(1300); await endSeg();
    await pg.goto(h.url + 'world.html'); await pg.waitForLoadState('networkidle'); await wait(2600);
    // 3. her world, then in and out of the Chumash Lab (it opens inside her world)
    await startSeg('world'); cap('Her Keser world', 'Every place is a door. Tap one to go in.'); await wait(1000);
    await goPlace('kodesh'); await wait(300);
    await tap('#enter'); await wait(1300); cap('Chumash Lab', 'Learn Chumash the way a talmidah does');
    await wait(700);
    { const body = pg.locator('.clab-body'); await body.evaluate(e => e.scrollTo({ top: e.scrollHeight, behavior: 'smooth' })); }
    await wait(500); cap('Five labs inside', 'Shorashim, Milim, Prefixes & Suffixes, Stop Signs, Pasuk Workshop'); await wait(1400);
    await pg.locator('.clab-body').evaluate(e => e.scrollTo({ top: 0, behavior: 'smooth' })); await wait(900);
    await tap('button:has-text("Shorashim") >> visible=true'); await wait(1100); cap('Shorashim', 'The 200 shorashim that come up most');
    await tap(pg.locator('button:visible').filter({ hasText: /^\s*Group 1(?!\d)/ }).first()); await wait(900);
    cap('Every group, step by step', 'A lesson, practice, a game and a quiz'); await wait(1500);
    await tap(pg.locator('button:visible').filter({ hasText: /^\s*Step 2/ }).first()); await wait(900);
    cap('Build the shoresh', 'Letter by letter, from the right');
    { await pg.waitForFunction(() => /means “[^”]+”/.test(document.body.innerText), null, { timeout: 8000 }); const meaning = await pg.evaluate(() => { const m = document.body.innerText.match(/means “([^”]+)”/); return m && m[1]; });
      const data = fs.readFileSync(path.join(H.ROOT, 'keser/app/kodesh/data.js'), 'utf8');
      let rest = data.match(new RegExp('"r":"([^"]+)","m":"' + meaning.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"'))[1];
      await wait(500);
      while (rest.length) { const tiles = await pg.locator('.bank button.piece:not([disabled]) >> visible=true').all(); let hit = null, len = 0;
        for (const t of tiles) { const tx = (await t.textContent()).trim(); if (rest.startsWith(tx) && tx.length > len) { hit = t; len = tx.length; } }
        if (!hit) throw new Error('no tile for ' + rest); await tap(hit); rest = rest.slice(len); await wait(330); }
      await tap('button:has-text("Check") >> visible=true'); await wait(600); cap('Right!', 'Every question has a How to do it box'); await wait(1300); }
    cap('In and out, as she likes', 'Her place in every lab is saved');
    await tap('[aria-label="Leave this lesson?"] >> visible=true'); await wait(600); await tap('[data-m="leave"] >> visible=true'); await wait(600);
    await tap('.clab-top [data-c="close"]:visible'); await wait(900);
    // 4. in and out of the Timeline
    await goPlace('timeline'); await wait(300);
    await tap('#enter'); await wait(1400); 
    await tap('button:has-text("עִבְרִית") >> visible=true'); await wait(800); cap('The Timeline in עִבְרִית', 'The events in Hebrew. Put them in order.'); await wait(500);
    await tap('button:has-text("Timeline Game") >> visible=true'); await wait(1500);
    for (const name of ['שֵׁשֶׁת יְמֵי בְּרֵאשִׁית']) { const c = pg.locator('button:visible', { hasText: name }).first();
      await c.evaluate(e => e.scrollIntoView({ behavior: 'smooth', block: 'center' })); await wait(600); await tap(c); await wait(500); }
    await pg.evaluate(() => document.querySelectorAll('*').forEach(e => { if (e.scrollTop > 0) e.scrollTo({ top: 0, behavior: 'smooth' }); })); await wait(1000);
    cap('Back out, any time', 'Then pick something else');
    await tap('[aria-label="Leave this lesson?"] >> visible=true'); await wait(600); await tap('[data-m="leave"] >> visible=true'); await wait(600);
    await tap('.clab-top [data-c="back"]:visible, .clab-top [data-c="close"]:visible'); await wait(1000);
    // 5. Gematria (its own page)
    await goPlace('gematria'); await wait(300);
    await tapTo('#enter', /gematria\//, 'gematria', 700);
    cap('Gematria', 'Crack the number, earn a gem'); await wait(500);
    { const s = await pg.locator('.stage').innerText(); const n = [...s].reduce((a, c) => a + (GEM[c] || 0), 0); await tap('#ans');
      for (const d of String(n)) { await pg.evaluate(d => { const a = document.getElementById('ans'); a.value += d; a.dispatchEvent(new Event('input', { bubbles: true })); }, d); await wait(170); }
      await wait(250); await tap('#f button'); await wait(1500); }
    cap('Every right answer earns a gem', 'Watch the corner: +1 gem'); await wait(1300);
    await tapTo('#back, #kback, a[href*="world"]', /world\.html/, 'world-gems', 2600);
    // 6. her gems and her house
    cap('Her gems', 'Tap them to see her house'); await point('#gems'); await wait(300); await tap('#gems'); await wait(1300);
    cap('Every 1,000 gems wins a point for her house', 'כֶּתֶר תּוֹרָה · כֶּתֶר מַלְכוּת · כֶּתֶר כְּהֻנָּה'); await wait(2700);
    await tap('#bClose'); await wait(600);
    // 7. the Gem Shop and her room
    cap('Spend gems in the Gem Shop', 'And make her room her own');
    await tapTo('#roombtn', /room\//, 'room', 1200);
    await pg.evaluate(() => scrollTo(0, 0)); cap('Her own room', 'She decorates it with what she buys'); await wait(1200);
    await smooth(80, '#shop'); await wait(1100); cap('The Gem Shop', '40 things for her room');
    await tap('button:has-text("Walls")'); await wait(700);
    { const card = pg.locator('#items > *', { hasText: 'Starry sky' }).first(); await card.evaluate(e => e.scrollIntoView({ behavior: 'smooth', block: 'center' })); await wait(700);
      await tap(card.locator('button:has-text("Buy")')); await wait(1700); }
    await tap('#askYes'); await wait(700); await smooth(0); await wait(1800);
    await pg.evaluate(() => { const all = [...document.querySelectorAll('#room section, #room .panel')]; const e = all.find(x => /crown has/i.test(x.textContent) && x.id !== 'myroom') || all[all.indexOf(document.getElementById('shop')) + 1]; scrollTo({ top: e.getBoundingClientRect().top + scrollY - 64, behavior: 'smooth' }); }); await wait(500); cap('Her crown gets a new jewel', 'at every level she reaches'); await wait(1600);
    await pg.evaluate(() => { const e = document.querySelector('#shelf').closest('section') || document.querySelector('#shelf'); scrollTo({ top: e.getBoundingClientRect().top + scrollY - 64, behavior: 'smooth' }); }); await wait(500);
    cap('Trophies and badges', 'for everything she works hard at'); await wait(1700);
    await endSeg();
    // 9. the closing card
    await full(); await pg.goto(h.url + 'promo-title.html?h=' + encodeURIComponent('Keser Girls 3.0') + '&p=' + encodeURIComponent('Learn. Earn gems. Win for your house.')); await pg.waitForLoadState('networkidle');
    await startSeg('end'); await wait(3200); await endSeg();
  } catch (e) { console.log('FAIL', e.message.split('\n')[0]); if (seg) await endSeg(); await pg.screenshot({ path: 'chk/fail.png' }); }
  await b.close(); h.srv.close();
})();
