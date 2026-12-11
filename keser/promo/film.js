// Films the Keser Girls 3.0 preview as a made-up girl (Tova). Usage: node film.js tall|wide [scene,scene]
const { chromium } = require('playwright'); const H = require('./harness'); const fs = require('fs'), path = require('path');
const FMT = { tall: { vw: 432, vh: 768, appH: 648, dpr: 2.5 }, wide: { vw: 1280, vh: 720, appH: 600, dpr: 1.5 } }[process.argv[2] || 'tall'];
const TAG = process.argv[2] || 'tall', ONLY = process.argv[3] ? process.argv[3].split(',') : null;
const OUT = path.join(__dirname, 'raw', TAG); fs.mkdirSync(OUT, { recursive: true });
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

let CAP = null;
async function caption(pg, big, small) { CAP = [big, small || '']; }
async function captionOld(pg, big, small) {
  await pg.evaluate(([b, s, wide]) => { document.getElementById('promoCap')?.remove(); const c = document.createElement('div'); c.id = 'promoCap';
    if (wide) { c.style.setProperty('--pcpad', '60px 20px 34px'); c.style.setProperty('--pcb', '40px'); c.style.setProperty('--pcs', '18px'); }
    c.innerHTML = '<b></b>' + (s ? '<span></span>' : ''); c.querySelector('b').textContent = b; if (s) c.querySelector('span').textContent = s; document.body.appendChild(c); }, [big, small, TAG === 'wide']);
}
// tap like a person: move there, then click (the gold ring shows the tap)
async function tap(pg, loc) { const l = typeof loc === 'string' ? pg.locator(loc).first() : loc; await l.scrollIntoViewIfNeeded(); const bb = await l.boundingBox();
  await pg.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, { steps: 6 }); await pg.mouse.down(); await wait(70); await pg.mouse.up(); }

async function record(ctx, pg, name, act) {
  const cdp = await ctx.newCDPSession(pg), frames = [];
  cdp.on('Page.screencastFrame', f => { frames.push({ t: f.metadata.timestamp * 1000, d: f.data }); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: Math.round(FMT.vw * FMT.dpr), maxHeight: Math.round(pg.viewportSize().height * FMT.dpr), everyNthFrame: 1 });
  await wait(250); const t0 = Date.now();
  await act();
  const t1 = Date.now(); await wait(150);
  await cdp.send('Page.stopScreencast');
  const audio = await pg.evaluate(() => window.__dumpAudio ? window.__dumpAudio() : []);
  const dir = path.join(OUT, name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  frames.forEach((f, i) => fs.writeFileSync(path.join(dir, 'f' + String(i).padStart(5, '0') + '.jpg'), Buffer.from(f.d, 'base64')));
  audio.forEach((a, i) => fs.writeFileSync(path.join(dir, 'a' + i + '.webm'), Buffer.from(a.b64, 'base64')));
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ cap: CAP, h: pg.viewportSize().height, t0, t1, frames: frames.map(f => f.t), audio: audio.map(a => a.t0) }));
  CAP = null; console.log(name, ((t1 - t0) / 1000).toFixed(2) + 's', frames.length + ' frames', audio.length + ' audio');
}

const GEM = { 'א': 1, 'ב': 2, 'ג': 3, 'ד': 4, 'ה': 5, 'ו': 6, 'ז': 7, 'ח': 8, 'ט': 9, 'י': 10, 'כ': 20, 'ך': 20, 'ל': 30, 'מ': 40, 'ם': 40, 'נ': 50, 'ן': 50, 'ס': 60, 'ע': 70, 'פ': 80, 'ף': 80, 'צ': 90, 'ץ': 90, 'ק': 100, 'ר': 200, 'ש': 300, 'ת': 400 };

(async () => {
  const h = await H.start();
  // her room, already partly decorated (the rug is bought on camera)
  Object.assign(h.gd, { owned: {}, placed: {}, spent: 0 });
  for (const id of ['bed-canopy', 'desk-wood', 'chair-arm', 'lamp-fairy', 'shelf-books', 'plant-tree', 'frame-sea', 'window-lace', 'extra-candles']) { const it = h.K.SHOP.find(x => x.id === id); h.gd.owned[id] = 1; h.gd.placed[it.slot] = id; h.gd.spent += it.price; }
  h.gd.gems += h.gd.spent;   // so she still has 2,380 to spend
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await H.context(b, h, { viewport: { width: FMT.vw, height: FMT.vh }, deviceScaleFactor: FMT.dpr });
  await ctx.addInitScript(INIT);
  await ctx.addInitScript(([t, me]) => { if (!/signin|promo/.test(location.pathname)) { sessionStorage.setItem('keser.girl', t); sessionStorage.setItem('keser.me', JSON.stringify(me)); }
    localStorage.setItem('rsl:learned:' + me.id, JSON.stringify(['chart', 'look', 'finals'])); }, [h.su.token, h.su.me]);
  const pg = await ctx.newPage(); pg.on('pageerror', e => console.log('ERR', String(e).slice(0, 160)));
  const S = {
    async title() { await pg.goto(h.url + 'promo-title.html'); await pg.waitForLoadState('networkidle'); await record(ctx, pg, 'title', async () => { await wait(3000); }); },
    async signin() { await pg.route(/world\.html|home\.html/, r => r.fulfill({ status: 204 })); await pg.goto(h.url + 'signin.html'); await pg.waitForLoadState('networkidle'); await wait(500);
      await record(ctx, pg, 'signin', async () => { await caption(pg, 'Her own sign-in', 'Every number rings its own chime');
        await wait(500); for (const k of ['1', '2', '3']) { await tap(pg, pg.locator('button:visible', { hasText: new RegExp('^' + k + '$') }).first()); await wait(330); }
        // the last number: stop before the page moves on, after the happy notes start
        await tap(pg, pg.locator('button:visible', { hasText: /^4$/ }).first()); await wait(1300); }); await pg.unroute(/world\.html|home\.html/); },
    async world() { await pg.goto(h.url + 'world.html'); await pg.waitForLoadState('networkidle'); await wait(2500);
      await record(ctx, pg, 'world', async () => { await caption(pg, 'Her own Keser world', 'Chumash, Rashi, Gematria, Timeline and more');
        await wait(700); await pg.evaluate(() => KWORLD.next()); await wait(1100); await pg.evaluate(() => KWORLD.next()); await wait(1100); await pg.evaluate(() => KWORLD.next()); await wait(900); }); },
    async chumash() { await pg.goto(h.url + 'home.html'); await pg.waitForLoadState('networkidle'); await pg.evaluate(() => KHOME.go('kodesh')); await wait(1200);
      await pg.locator('button:has-text("Shorashim") >> visible=true').click(); await wait(500);
      await pg.locator('button:visible').filter({ hasText: /^\s*Group 1(?!\d)/ }).first().click(); await wait(500);
      await pg.locator('button:visible').filter({ hasText: /^\s*Step 2/ }).first().click(); await wait(900);
      const meaning = await pg.evaluate(() => { const m = document.body.innerText.match(/means “([^”]+)”/); return m && m[1]; });
      const data = fs.readFileSync(path.join(H.ROOT, 'keser/app/kodesh/data.js'), 'utf8');
      const m = data.match(new RegExp('"r":"([^"]+)","m":"' + meaning.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"')); const root = m[1];
      await record(ctx, pg, 'chumash', async () => { await caption(pg, 'Chumash Lab', 'Shorashim, Milim, Stop Signs, Pasuk Workshop');
        await wait(600); let rest = root;
        while (rest.length) { const tiles = await pg.locator('.bank button.piece:not([disabled]) >> visible=true').all(); let hit = null, len = 0;
          for (const t of tiles) { const tx = (await t.textContent()).trim(); if (rest.startsWith(tx) && tx.length > len) { hit = t; len = tx.length; } }
          if (!hit) throw new Error('no tile for ' + rest); await tap(pg, hit); rest = rest.slice(len); await wait(380); }
        await tap(pg, 'button:has-text("Check") >> visible=true'); await wait(1600); }); },
    async rashi() { await pg.goto(h.url + 'rashi/'); await pg.waitForLoadState('networkidle'); await wait(500);
      await pg.locator('button:has-text("Letter match")').first().click(); await wait(900);
      await record(ctx, pg, 'rashi', async () => { await caption(pg, 'Read Rashi script', 'Letters, lookalikes and real Rashi words');
        for (let i = 0; i < 2; i++) { await wait(700);
          const ok = await pg.evaluate(() => { const p = document.querySelector('.prompt'); const L = (p.innerText.match(/[א-ת]/g) || []).pop();
            const cs = [...document.querySelectorAll('.choice')]; const k = cs.findIndex(c => c.innerText.includes(L)); return k; });
          await tap(pg, pg.locator('.choice').nth(ok)); await wait(900); } await wait(300); }); },
    async gematria() { await pg.goto(h.url + 'gematria/'); await pg.waitForLoadState('networkidle'); await wait(500);
      await pg.locator('#lvPick button', { hasText: /^3$/ }).first().click().catch(() => pg.locator('button', { hasText: /^3$/ }).first().click()); await wait(800);
      await record(ctx, pg, 'gematria', async () => { await caption(pg, 'Gematria games', 'Code Breaker, Number Builder, Lightning');
        for (let i = 0; i < 2; i++) { await wait(600); const s = await pg.locator('.stage').innerText(); const n = [...s].reduce((a, c) => a + (GEM[c] || 0), 0);
          await tap(pg, '#ans'); for (const d of String(n)) { await pg.evaluate(d => { const a = document.getElementById('ans'); a.value += d; a.dispatchEvent(new Event('input', { bubbles: true })); }, d); await wait(160); } await wait(250); await tap(pg, '#f button'); await wait(1000); if (i === 0) { await tap(pg, pg.locator('button:visible', { hasText: /^Next$/ }).first()); await wait(200); } } }); },
    async timeline() { await pg.goto(h.url + 'home.html'); await pg.waitForLoadState('networkidle'); await pg.evaluate(() => KHOME.go('timeline')); await wait(1200);
      await pg.locator('button:has-text("Timeline Game") >> visible=true').click(); await wait(1500);
      await pg.evaluate(async () => { document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }); const sc = [...document.querySelectorAll('*')].filter(e => e.scrollHeight > e.clientHeight + 50 && /auto|scroll/.test(getComputedStyle(e).overflowY)); sc.push(document.scrollingElement);
        for (const e of sc) { for (let y = 0; y < e.scrollHeight; y += 300) { e.scrollTop = y; await new Promise(r => setTimeout(r, 120)); } e.scrollTop = 0; } });
      await pg.waitForLoadState('networkidle'); await wait(1500);
      await record(ctx, pg, 'timeline', async () => { await caption(pg, 'The Timeline', 'Put the events in order');
        for (const name of ['Creation', '10 Generations: Adam to Noach']) { await wait(350); const c = pg.locator('button', { hasText: name }).first();
          await c.evaluate(e => e.scrollIntoView({ behavior: 'smooth', block: 'center' })); await wait(550); await tap(pg, c); await wait(450); }
        await pg.evaluate(() => scrollTo({ top: 0, behavior: 'smooth' })); await pg.evaluate(() => document.querySelectorAll('*').forEach(e => { if (e.scrollTop > 0) e.scrollTo({ top: 0, behavior: 'smooth' }); })); await wait(1100); }); },
    async room() { await pg.goto(h.url + 'room/'); await pg.waitForLoadState('networkidle'); await wait(1200);
      await record(ctx, pg, 'room', async () => { await caption(pg, 'Earn gems for her room', 'A Gem Shop with 40 things to choose');
        await wait(500); await tap(pg, 'button:has-text("Rugs")'); await wait(500);
        const buy = pg.locator('button:has-text("Buy") >> visible=true'); await tap(pg, buy.nth(2)); await wait(1400);
        await tap(pg, '#askYes'); await wait(500); await pg.evaluate(() => scrollTo({ top: 0, behavior: 'smooth' })); await wait(1500); }); },
    async crown() { await pg.goto(h.url + 'room/#crown'); await pg.waitForLoadState('networkidle'); await wait(1000);
      await record(ctx, pg, 'crown', async () => { await caption(pg, 'Her crown gets a jewel at every level', 'Badges and trophies too'); await wait(2800); }); },
    async houses() { await pg.goto(h.url + 'board.html'); await pg.waitForLoadState('networkidle'); await wait(1500);
      await record(ctx, pg, 'houses', async () => { await caption(pg, 'Every gem helps her house', 'כֶּתֶר תּוֹרָה · כֶּתֶר מַלְכוּת · כֶּתֶר כְּהֻנָּה'); await wait(3000); }); },
    async end() { await pg.goto(h.url + 'promo-title.html?h=' + encodeURIComponent('Keser Girls 3.0') + '&p=' + encodeURIComponent('Learn. Earn gems. Win for your house.')); await pg.waitForLoadState('networkidle');
      await record(ctx, pg, 'end', async () => { await wait(3200); }); },
  };
  for (const k of Object.keys(S)) { if (ONLY ? !ONLY.includes(k) : k === 'crown') continue; try { await pg.setViewportSize({ width: FMT.vw, height: /title|end/.test(k) ? FMT.vh : FMT.appH }); await S[k](); } catch (e) { console.log('SCENE FAIL', k, e.message.split('\n')[0]); } }
  await b.close(); h.srv.close();
})();
