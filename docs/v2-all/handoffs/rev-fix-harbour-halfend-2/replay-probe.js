/* REV-FIX-HARBOUR-HALFEND probe: the lesson opens Harbour as its own button does (HALF.open), a made-up boy answers each lock through the
   game's test hook after 2.5 s (as journey-b2b), plays to the end card, taps Back to the lesson, then waits 6 s more.
   Records: every page error (with stack) from the game frame and the lesson page, every half message the game posts, when #ui is emptied
   (with stack), the end-card text. Env: DIST, LESSON (e.g. g6-math/dec7), W, H, OUT, FAST=answer delay ms */
const fs = require('fs'), path = require('path');
const DIST = process.env.DIST, W = +process.env.W || 1366, H = +process.env.H || 768, LES = process.env.LESSON, FAST = +(process.env.FAST || 2500);
(async () => {
  const browser = await require('playwright').chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: W < 600 });
  const pg = await ctx.newPage(), errs = [], msgs = [];
  pg.on('pageerror', e => errs.push({ t: Date.now(), m: String(e.message).slice(0, 160), s: String(e.stack || '').split('\n').slice(0, 4).join(' | ').slice(0, 400) }));
  await ctx.addInitScript(() => { try { const ss = window.speechSynthesis; if (ss) { let tm = []; ss.speak = u => { tm.push(setTimeout(() => { if (u && u.onend) u.onend({}); }, 200 + 20 * String((u && u.text) || '').length)); }; ss.cancel = () => { tm.forEach(clearTimeout); tm = []; }; } } catch (e) {}
    /* in the game frame: note when #ui is emptied, with the stack */
    if (/\/games\/harbour\//.test(location.pathname)) { window.__uiLog = []; window.__rep = []; window.__pay = 0;
      const iv = setInterval(() => { if (window.STAGE && window.GKIT && !window.STAGE.__w) { window.STAGE.__w = 1; const r0 = window.STAGE.report; window.STAGE.report = function (ok) { window.__rep.push({ t: Date.now(), ok }); return r0.apply(this, arguments); }; const p0 = window.GKIT.payoff; window.GKIT.payoff = function () { window.__pay++; return p0.apply(this, arguments); }; clearInterval(iv); } }, 20); const d = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
      Object.defineProperty(Element.prototype, 'innerHTML', { set(v) { if (this.id === 'ui') window.__uiLog.push({ t: Date.now(), len: String(v).length, head: String(v).slice(0, 40), st: (new Error().stack || '').split('\n').slice(2, 5).join(' | ').slice(0, 300) }); return d.set.call(this, v); }, get() { return d.get.call(this); } });
      const pm = window.parent.postMessage.bind(window.parent); }
    else window.addEventListener('message', e => { (window.__msgs = window.__msgs || []).push({ t: Date.now(), d: typeof e.data === 'string' ? e.data : JSON.stringify(e.data).slice(0, 120) }); }); });
  await pg.route('**/*', r => { const u = new URL(r.request().url()); if (u.host === 'v2.test') { let f = path.join(DIST, decodeURIComponent(u.pathname.slice(1))); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); return fs.existsSync(f) ? r.fulfill({ path: f }) : r.fulfill({ status: 404, body: '' }); } return r.abort(); });
  if (process.env.EXTRA) await ctx.addInitScript(() => { window.__extraWait = 1; });
  await pg.goto('http://v2.test/' + LES + '.html?nomoney=1');
  await pg.waitForFunction(() => window.HALF && window.PV && window.PV.L, null, { timeout: 30000 });
  const ok = await pg.evaluate(k => window.HALF.open(window.HALF.pick(k, window.PV.L.game), () => { window.__shut = Date.now(); }), LES);
  if (!ok) throw new Error('no game');
  const fr = await (await pg.waitForSelector('.half-game iframe', { timeout: 15000 })).contentFrame();
  const t0 = Date.now(); const extra = []; let answers = 0, endAt = 0, backAt = 0, cardText = '', at = 0, curSeen = null;
  while (Date.now() - t0 < 420000) {
    let r; try { r = await fr.evaluate(([fast]) => {
      const vis = el => { const b = el.getBoundingClientRect(); return b.width > 0 && b.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
      const btn = re => [...document.querySelectorAll('button')].filter(vis).find(b => re.test(b.textContent.trim()));
      const back = btn(/^back to the lesson/i); if (back) return { card: (document.querySelector('.hb-endcard') || {}).innerText || '', back: true };
      const G = window.__harbour; if (!G) return { wait: 'hook' };
      const s = G.state(); if (s.R && s.R.done >= 12 && !window.__extraWait) { const g = [...document.querySelectorAll('button')].filter(vis).find(b => /^(next|ok|skip|got it)$/i.test(b.textContent.trim())); if (g && !window.__pk) { window.__pk = 1; setTimeout(() => { window.__pk = 0; }, 1500); g.click(); return { click: g.textContent.trim().slice(0, 20), payoff: 1 }; } return { wait: 'payoff' }; }
      if (!s.cur || s.busy || !s.cur.it) { const g = btn(/^(skip|got it|ok|next|start|let.s go|go)$/i); if (g && !s.R) { g.click(); return { click: g.textContent }; } if (g && !s.cur) { g.click(); return { click: g.textContent }; } return { wait: 'arm' }; }
      if (window.__jc !== s.cur) { window.__jc = s.cur; window.__ja = Date.now(); } if (Date.now() - window.__ja < fast) return { wait: 'think' };
      G.answer(String(s.cur.it.ans)); return { answer: 1, done: s.R.done };
    }, [FAST]); } catch (e) { r = { wait: 'err ' + String(e).slice(0, 60) }; }
    if (process.env.EXTRA && !extra.length && await fr.evaluate(() => { const s = window.__harbour && window.__harbour.state(); return !!(s && s.R && s.R.done >= 12); }).catch(() => false)) {   /* the 12th (last) answer is in: a boy taps Open the gate again with a real mouse/finger */
      for (let i = 0; i < +process.env.EXTRA; i++) { await pg.waitForTimeout(+process.env.GAP || 250); const b = await fr.$('#open'); const bb = b && await b.boundingBox();
        const top = bb && await fr.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? (e.id || e.className || e.tagName) : null; }, [bb.x + bb.width / 2 - (await fr.evaluate(() => 0)), bb.y + bb.height / 2]);
        if (process.env.FASTNEXT) { const hs = await fr.$$('button'); let nb = null; for (const h of hs) { const t = (await h.textContent() || '').trim(); const b = await h.boundingBox(); if (/^next$/i.test(t) && b) { nb = b; break; } } if (nb) { await pg.mouse.click(nb.x + nb.width / 2, nb.y + nb.height / 2); extra.push({ s: Math.round((Date.now() - t0) / 100) / 10, next: 1 }); continue; } }
        if (bb) { if (W < 600) await pg.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); else await pg.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); }
        extra.push({ s: Math.round((Date.now() - t0) / 100) / 10, open: !!bb, top, done: await fr.evaluate(() => window.__harbour.state().R.done) }); }
      await fr.evaluate(() => { window.__extraWait = 0; }); }
    if (r.answer) answers++; if (process.env.DBG && (r.answer || r.click || Date.now() % 5000 < 350)) console.log(Math.round((Date.now()-t0)/1000), JSON.stringify(r));
    if (r.back && process.env.REPLAY && !global.__rp) { global.__rp = 1; const mb = await fr.$('#more'); global.__rpBtn = mb ? (await mb.textContent()).trim() : null; if (mb) { await mb.click(); }
      const t1 = Date.now(); let got = null; while (Date.now() - t1 < 60000) { const s = await fr.evaluate(() => { const G = window.__harbour, s = G && G.state(); if (!s || !s.R) return null; if (s.R.done === 0 && s.cur && s.cur.it && !s.busy) { G.answer(String(s.cur.it.ans)); return { answered: 1 }; } if (s.R.done >= 1) return { done: s.R.done, lv: s.R.lv }; if (!s.cur || s.busy) { const g = [...document.querySelectorAll('button')].find(b => /^(skip|got it|ok|next|start|let.s go|go)$/i.test(b.textContent.trim()) && b.offsetWidth); if (g) g.click(); } return { wait: 1 }; }).catch(e => ({ err: String(e).slice(0, 80) })); if (s && s.done) { got = s; break; } await pg.waitForTimeout(400); }
      console.log('REPLAY', JSON.stringify({ btn: global.__rpBtn, after: got })); await browser.close(); process.exit(0); }
    if (r.back) { cardText = r.card; endAt = Date.now(); const b = await fr.$('#go'); await pg.waitForTimeout(1200); backAt = Date.now(); await b.click({ force: true }); break; }
    await pg.waitForTimeout(r.answer ? 900 : 300);
  }
  await pg.waitForTimeout(6000);
  const msgsL = await pg.evaluate(() => window.__msgs || []);
  const ui = await fr.evaluate(() => window.__uiLog).catch(() => 'frame gone');
  const shut = await pg.evaluate(() => window.__shut || 0);
  const cnt = await fr.evaluate(() => ({ reports: window.__rep.length, rights: window.__rep.filter(r => r.ok).length, payoffs: window.__pay, locks: (JSON.parse(localStorage.getItem('hb-prog') || '{}').locks), done: window.__harbour.state().R.done })).catch(e => 'frame gone');
  const rel = x => x ? Math.round((x - t0) / 100) / 10 : null;
  const res = { cnt, LES, W, answers, endS: rel(endAt), backS: rel(backAt), shutS: rel(shut), card: cardText.replace(/\s+/g, ' ').slice(0, 260),
    errs: errs.map(e => ({ s: rel(e.t), m: e.m, st: e.s })), msgs: msgsL.map(m => ({ s: rel(m.t), d: m.d })).filter(m => !/^\{"type":"(tts|speak)/.test(m.d)), ui: Array.isArray(ui) ? ui.map(u => ({ s: rel(u.t), len: u.len, head: u.head, st: u.st })) : ui };
  fs.writeFileSync(process.env.OUT, JSON.stringify(res, null, 1));
  console.log(JSON.stringify({ cnt, extraN: extra.length, extraDone: extra.length ? extra[extra.length - 1].done : null, LES, W, answers, endS: res.endS, backS: res.backS, shutS: res.shutS, errs: res.errs.map(e => e.s + 's ' + e.m), half: res.msgs.map(m => m.s + 's ' + m.d.slice(0, 60)) }));
  await browser.close();
})().catch(e => { console.error('PROBE ERROR', e.message); process.exit(2); });
