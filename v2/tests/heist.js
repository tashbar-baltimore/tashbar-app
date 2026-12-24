/* 2.0 TEST: The Great Heist Mystery (v2/app/games/heist/), adventure #9 of Meir's 20 (seat ADV-HEIST, 2026-12-24), played as a made-up boy.
   1. The bank: every case of every stage has exactly one right choice at every step (stage 1: one clue and one door; stage 2: one thought
      and one clue that proves it; stage 3: one sentence and one thing we can tell); every miss line is 10 words or fewer (the game kit's
      limit); every line he reads on a thing is 12 words or fewer; a case text is 30 words or fewer (Grades 4-5); deal() opens with the
      worked case and ends with the big case; the right door is not always in the same place (40 deals).
   2. The page (built v2/), at 1366x768: stage 1 played through: a wrong clue and a wrong door each show their one-line why and he tries again
      at once; standing still for 3 s earns nothing; P pauses (a held arrow does not move him; the same case comes back on resume); a held
      arrow walks him; every case solved; the end card shows stars and the next part; one pay (preview) per first-try right.
      Stage 2 played through (read all three, the thought arch, the proving clue). Stage 3 at 390x844 from the lesson: the reading card is
      on the screen, the sentence and the inference are tapped, the finale lights the lamp and "Back to the lesson" posts half-done.
      No page errors, nothing wider than the screen.
   Run alone: node v2/tests/heist.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), D = path.join(R, 'v2', 'app', 'games', 'heist');
const words = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = [];
  /* ---------- 1. the bank ---------- */
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.HEISTBANK;
  let n = 0;
  B.stages.forEach((S) => { if (!fs.existsSync(path.join(R, 'v2', 'app', S.lesson + '.html'))) bad.push('no lesson page ' + S.lesson); });
  [1, 2, 3, 4].forEach((st) => {
    const all = B.all['S' + st];
    all.forEach((c) => { n++;
      const it = B.deal(st, { all: true }).find((x) => x.id === c.id) || null; if (!it) { bad.push('case ' + c.id + ' never dealt'); return; }
      const t = 'S' + st + ' ' + c.id;
      if (st !== 3 && words(it.t) > 30) bad.push(t + ': case text has ' + words(it.t) + ' words');
      if (st !== 3) {
        const rs = it.spots.map((_, i) => B.judge(it, 'spot', i)), rd = it.doors.map((_, i) => B.judge(it, 'door', i));
        if (rs.filter((v) => v.ok).length !== (st === 4 ? 2 : 1)) bad.push(t + ': ' + rs.filter((v) => v.ok).length + ' right clues');
        if (rd.filter((v) => v.ok).length !== 1) bad.push(t + ': ' + rd.filter((v) => v.ok).length + ' right doors');
        rs.concat(rd).forEach((v) => { if (!v.ok && (!v.why || words(v.why) > 10)) bad.push(t + ': miss line "' + v.why + '"'); });
        it.spots.forEach((s) => { if (words(s.line) > 12) bad.push(t + ': thing line has ' + words(s.line) + ' words: ' + s.line); });
      } else {
        const rs = it.s.map((_, i) => B.judge(it, 'sent', i)), ri = it.inf.o.map((_, i) => B.judge(it, 'inf', i));
        if (rs.filter((v) => v.ok).length !== 1) bad.push(t + ': ' + rs.filter((v) => v.ok).length + ' right sentences');
        if (ri.filter((v) => v.ok).length !== 1) bad.push(t + ': ' + ri.filter((v) => v.ok).length + ' right inferences');
        rs.concat(ri).forEach((v) => { if (!v.ok && (!v.why || words(v.why) > 10)) bad.push(t + ': miss line "' + v.why + '"'); });
        it.s.forEach((x) => { if (words(x) > 12) bad.push(t + ': sentence has ' + words(x) + ' words'); });
      }
    });
    const d = B.deal(st); if (!d[0].model) bad.push('S' + st + ' deal does not open with the worked case'); if (!d[d.length - 1].big) bad.push('S' + st + ' deal does not end with the big case');
    if (st === 1) { const pos = new Set(); for (let k = 0; k < 40; k++) B.deal(1).forEach((it) => pos.add(it.doors.findIndex((x) => x.ok))); if (pos.size < 3) bad.push('S1 the right door is always in ' + pos.size + ' place(s)'); }
  });
  if (bad.length) out.fails.push('Heist bank: ' + bad.length + ' problems: ' + [...new Set(bad)].slice(0, 6).join('; '));
  else out.oks.push('Heist bank: 4 stages (stage 4 needs two clues), ' + n + ' cases: one right choice at every step, miss lines 10 words or fewer, things and sentences 12 words or fewer, the right door moves');
  if (!browser) return out;

  /* ---------- 2. the page ---------- */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2hx-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Heist: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
  const page = async (w, h, url) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), errs = [];
    await ctx.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.GKIT_SPEED = 20; window.__half = 0; window.parent.postMessage = (m) => { if (m === 'half-done') window.__half++; }; });
    const pg = await ctx.newPage(); pg.on('pageerror', (e) => errs.push(e.message));
    await pg.goto('http://v2.test/' + url); await pg.waitForFunction(() => window.__heist && window.__heist.state().R, null, { timeout: 60000 });
    return { ctx, pg, errs };
  };
  const S = (pg) => pg.evaluate(() => { const s = window.__heist.state(); return { a: s.a, step: s.step, busy: s.busy, open: s.open, near: s.near, done: s.R && s.R.done, n: s.R && s.R.n, first: s.R && s.R.first, asked: s.R && s.R.asked }; });
  const idle = (pg) => pg.waitForFunction(() => { const s = window.__heist.state(); return s.R && (s.R.done || (!s.busy && !document.querySelector('.gk-miss'))); }, null, { timeout: 60000 });
  /* stand him at a place and press Space (the walking itself is checked once, with a held arrow) */
  const at = (pg, kind, i) => pg.evaluate(([kind, i]) => { const H = window.__heist, W = H.W(), a = H.state().a;
    const p = kind === 'door' ? W.doorPos(a, i) : kind === 'spot' ? W.spotPos(a, i) : W.witnessPos(a); W.put(p.x, kind === 'spot' ? p.z - 1.2 : p.z); }, [kind, i]);
  const nearIs = (pg, kind, i) => pg.waitForFunction(([kind, i]) => { const n = window.__heist.state().near; return n && n.type === kind && (i == null || n.i === i); }, [kind, i], { timeout: 20000 });
  const rightIx = (pg, what) => pg.evaluate((what) => { const it = window.__heist.state().it; if (what === 'sent') return it.right; return (what === 'inf' ? it.inf.o : it[what]).findIndex((x) => x.ok); }, what);
  const gotit = async (pg) => { await pg.waitForSelector('.gk-miss .gk-gotit', { timeout: 20000 }); const line = await pg.textContent('.gk-missline'); await pg.click('.gk-gotit'); return line; };
  const wide = (pg) => pg.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  try {
    /* 2a. stage 1 at 1366 */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/heist/index.html?st=1'); const f = [];
      let wrongs = 0, cases = 0, wSpot = false, wDoor = false, spots = 0;
      for (let k = 0; k < 40; k++) { await idle(pg); const s = await S(pg); if (s.done) break;
        if (s.step === 'spot') { const r = await rightIx(pg, 'spots'); spots++;
          if (spots === 1) { const x0 = await pg.evaluate(() => window.STAGE.cents); await pg.waitForTimeout(3000); if ((await pg.evaluate(() => window.STAGE.cents)) !== x0) f.push('standing still earned money');
            /* pause: a held arrow does nothing, the same case comes back */
            await pg.keyboard.press('KeyP'); await pg.waitForSelector('#paused'); const p0 = await pg.evaluate(() => window.__heist.W().P.x);
            await pg.keyboard.down('ArrowRight'); await pg.waitForTimeout(1200); await pg.keyboard.up('ArrowRight');
            if (Math.abs((await pg.evaluate(() => window.__heist.W().P.x)) - p0) > 0.01) f.push('he walks while paused');
            await pg.click('#resume'); if ((await S(pg)).a !== s.a) f.push('resume did not bring back the same case');
            await pg.keyboard.down('ArrowRight'); await pg.waitForTimeout(1500); await pg.keyboard.up('ArrowRight');
            if (!((await pg.evaluate(() => window.__heist.W().P.x)) > p0 + 0.2)) f.push('a held right arrow does not walk him'); }
          if (spots === 1 && !wSpot) { wSpot = true; const w = [0, 1, 2].find((i) => i !== r); await at(pg, 'spot', w); await nearIs(pg, 'spot', w); await pg.keyboard.press('Space'); const l = await gotit(pg); wrongs++; if (!l || l.split(/\s+/).length > 10) f.push('wrong clue line "' + l + '"'); await idle(pg); }
          await at(pg, 'spot', r); await nearIs(pg, 'spot', r); await pg.keyboard.press('Space'); }
        else if (s.step === 'door') { const r = await rightIx(pg, 'doors');
          if (spots >= 1 && !wDoor) { wDoor = true; const w = [0, 1, 2].find((i) => i !== r); await at(pg, 'door', w); await nearIs(pg, 'door', w); await pg.keyboard.press('Space'); await gotit(pg); wrongs++; await idle(pg); }
          await at(pg, 'door', r); await nearIs(pg, 'door', r); await pg.keyboard.press('Space'); cases++;
          await pg.waitForFunction((a) => { const s = window.__heist.state(); return s.R.done || s.a !== a; }, s.a, { timeout: 30000 }); }
      }
      await pg.waitForSelector('.hx-end', { timeout: 30000 }).catch(() => f.push('no end card after stage 1'));
      const end = await pg.evaluate(() => ({ stars: document.querySelectorAll('.hx-end .st-stars .on').length, next: !!document.querySelector('#next'), e: window.__heistEnd, cents: window.STAGE.cents, rate: window.STAGE.rates.right, first: window.__heist.state().R.first }));
      if (!end.next) f.push('no "On to" the next part after a good run');
      if (end.cents !== end.first * end.rate + (end.first >= 10 ? 20 : 0) && end.cents !== end.first * end.rate) f.push('pay ' + end.cents + ' for ' + end.first + ' first-try rights');
      if (wrongs !== 2) f.push('the wrong answers were not both shown');
      if (await wide(pg)) f.push('wider than the screen'); if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Heist stage 1 (1366): ' + f.join('; ')) : out.oks.push('Heist stage 1 (1366): ' + cases + ' cases solved; a wrong clue and a wrong door each show a short why, then he tries again; idle earns nothing; P pauses (no walking), resume keeps the case; a held arrow walks; end card ' + end.stars + ' stars with the next part; pay ' + end.cents + ' for ' + end.first + ' first-try rights; ' + (end.e && end.e.dpm) + ' decisions a minute');
      await ctx.close(); }
    /* 2b. stage 2 at 1366 */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/heist/index.html?st=2'); const f = []; let cases = 0;
      for (let k = 0; k < 60; k++) { await idle(pg); const s = await S(pg); if (s.done) break;
        if (s.step === 'read') { for (let i = 0; i < 3; i++) { await at(pg, 'spot', i); await nearIs(pg, 'spot', i); await pg.waitForTimeout(150); } }
        else if (s.step === 'door') { const r = await rightIx(pg, 'doors');
          if (cases === 1) { const w = [0, 1, 2].find((i) => i !== r); await at(pg, 'door', w); await nearIs(pg, 'door', w); await pg.keyboard.press('Space'); await gotit(pg); await idle(pg); }
          await at(pg, 'door', r); await nearIs(pg, 'door', r); await pg.keyboard.press('Space'); await pg.waitForFunction(() => window.__heist.state().step === 'reason', null, { timeout: 10000 }).catch(() => f.push('a right thought does not ask for the proof')); }
        else if (s.step === 'reason') { const r = await rightIx(pg, 'spots');
          if (cases === 2) { const w = [0, 1, 2].find((i) => i !== r); await at(pg, 'spot', w); await nearIs(pg, 'spot', w); await pg.keyboard.press('Space'); await gotit(pg); await idle(pg); }
          await at(pg, 'spot', r); await nearIs(pg, 'spot', r); await pg.keyboard.press('Space'); cases++;
          await pg.waitForFunction((a) => { const s = window.__heist.state(); return s.R.done || s.a !== a; }, s.a, { timeout: 30000 }); }
      }
      await pg.waitForSelector('.hx-end', { timeout: 30000 }).catch(() => f.push('no end card after stage 2'));
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Heist stage 2 (1366): ' + f.join('; ')) : out.oks.push('Heist stage 2 (1366): ' + cases + ' cases: read all three clues, walk through the thought, then the proving clue; a wrong thought and a wrong proof each shown');
      await ctx.close(); }
    /* 2d. stage 4 at 1366: two clues, then the door that fits both; one clue alone does not open the doors */
    { const { ctx, pg, errs } = await page(1366, 768, 'games/heist/index.html?st=4'); const f = []; let cases = 0, wrong = false;
      for (let k = 0; k < 60; k++) { await idle(pg); const s = await S(pg); if (s.done) break;
        if (s.step === 'spot') { const rs = await pg.evaluate(() => { const H = window.__heist.state(); return H.it.spots.map((x, i) => x.ok && !H.R.got.includes(i) ? i : -1).filter((i) => i >= 0); });
          const r = rs[0]; if (r == null) { f.push('spot step with no clue left'); break; }
          if (!wrong) { wrong = true; const w = await pg.evaluate(() => window.__heist.state().it.spots.findIndex((x) => !x.ok)); await at(pg, 'spot', w); await nearIs(pg, 'spot', w); await pg.keyboard.press('Space'); await gotit(pg); await idle(pg); }
          await at(pg, 'spot', r); await nearIs(pg, 'spot', r); await pg.keyboard.press('Space'); await pg.waitForTimeout(200);
          const st2 = await S(pg); if (rs.length === 2 && st2.step !== 'spot') f.push('one clue opened the doors'); }
        else if (s.step === 'door') { const r = await rightIx(pg, 'doors');
          await at(pg, 'door', r); await nearIs(pg, 'door', r); await pg.keyboard.press('Space'); cases++;
          await pg.waitForFunction((a) => { const s = window.__heist.state(); return s.R.done || s.a !== a; }, s.a, { timeout: 30000 }); }
      }
      await pg.waitForSelector('.hx-end', { timeout: 30000 }).catch(() => f.push('no end card after stage 4'));
      if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Heist stage 4 (1366): ' + f.join('; ')) : out.oks.push('Heist stage 4 (1366): ' + cases + ' cases: two clues marked before any door, a wrong clue shown, the door that fits both');
      await ctx.close(); }
    /* 2c. stage 3 at 390x844 from the lesson */
    { const { ctx, pg, errs } = await page(390, 844, 'games/heist/index.html?st=3&from=lesson'); const f = []; let stops = 0;
      for (let k = 0; k < 60; k++) { await idle(pg); const s = await S(pg); if (s.done) break;
        if (!s.open) { await at(pg, 'witness'); await pg.waitForFunction(() => window.__heist.state().open, null, { timeout: 20000 }); continue; }
        await pg.waitForFunction(() => !window.__heist.state().busy, null, { timeout: 30000 });
        const st = (await S(pg)).step, r = await rightIx(pg, st === 'sent' ? 'sent' : 'inf');
        const vis = await pg.evaluate(() => { const b = document.querySelector('.hx-reader').getBoundingClientRect(); return b.top >= 0 && b.bottom <= innerHeight + 1; }); if (!vis) f.push('the reading card is off the screen');
        if (stops === 1 && st === 'sent') { const w = (r + 1) % 4; await pg.click('#read button[data-i="' + w + '"]'); await gotit(pg); await idle(pg); }
        await pg.click('#read button[data-i="' + r + '"]'); if (st === 'inf') { stops++; await pg.waitForFunction(() => { const s = window.__heist.state(); return s.R.done || !s.open; }, null, { timeout: 30000 }); }
        await pg.waitForTimeout(200);
      }
      await pg.waitForSelector('.hx-finale #back', { timeout: 30000 }).catch(() => f.push('no finale with Back to the lesson'));
      if (await pg.$('#back')) { await pg.click('#back'); if ((await pg.evaluate(() => window.__half)) !== 1) f.push('Back to the lesson does not post half-done'); }
      if (await wide(pg)) f.push('wider than the screen at 390'); if (errs.length) f.push('page errors: ' + errs.slice(0, 2).join(' | '));
      f.length ? out.fails.push('Heist stage 3 (390, lesson): ' + f.join('; ')) : out.oks.push('Heist stage 3 (390, from the lesson): ' + stops + ' stops: the reading card on the screen, a wrong sentence shown, the proof and what we can tell tapped; the finale and Back to the lesson (half-done)');
      await ctx.close(); }
  } catch (e) { out.fails.push('Heist page: ' + String(e.message || e).slice(0, 300)); }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close(); r.oks.forEach((x) => console.log('ok  ' + x)); r.fails.forEach((x) => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); })();
