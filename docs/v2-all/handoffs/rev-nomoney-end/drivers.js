/* JOURNEY-G24-GAMES drivers (session_012D4Av6HF3r7TXAumKnNgpV, 2026-12-26). One function per game: plays the level the lesson opened
   (?skill=...&from=lesson) to its own end card at a boy's pace (1.3-2.3 s to think before each answer), every answer right, then presses
   "Back to the lesson". The right answer is read from the game's own bank/judge through its test hook (never from the screen's words);
   the answer is given through the game's own input function (choose/pick), so it goes through the same judging, saving and pay path.
   Each returns { ok, n (answers), right, end (end card text), why (when not ok) }. */
const think = () => 1300 + Math.floor(Math.random() * 1000);
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* press any visible button whose text matches re (in the game frame); returns its text or null */
async function press(f, re) {
  return f.evaluate(src => { const re = new RegExp(src, 'i'); const b = [...document.querySelectorAll('button, .gk-skip, [role=button]')].find(b => b.offsetParent && !b.disabled && re.test(b.textContent.trim()));
    if (!b) return null; b.click(); return b.textContent.trim(); }, re.source);
}
async function endCard(f, sel) {
  return f.evaluate(s => { const e = document.querySelector(s); return e ? e.innerText.replace(/\s+/g, ' ').trim() : ''; }, sel);
}

module.exports = {
  /* The Cedar Peak Cup (G2 math pv1 and others): ski gates; window.__peak = { W, B, choose, state } */
  'cedar-peak': async (f, pg, o) => {
    await f.waitForFunction(() => window.__peak, null, { timeout: 30000 });
    let n = 0, right = 0, shot = 0, t0 = Date.now();
    while (Date.now() - t0 < 12 * 60000) {
      const st = await f.evaluate(() => { const P = window.__peak, s = P.state(), end = document.querySelector('.sl-end #go');
        return { R: !!s.R, armed: !!(s.armed && P.W.gatesUp()), cur: s.cur, gates: P.W.stats().gates, end: end ? end.textContent.trim() : '', right: s.R ? s.R.right : null }; });
      if (st.end) {
        const txt = await endCard(f, '.sl-end'); if (!shot++) await o.shot('end');
        if (!/Back to the lesson/i.test(st.end)) return { ok: false, why: 'end card gold button is "' + st.end + '": ' + txt.slice(0, 120), n };
        await sleep(1500); await f.click('.sl-end #go'); return { ok: true, n, right, end: txt };
      }
      if (st.R && st.armed && st.cur) {
        if (st.R && st.right != null) right = st.right;
        let lane;
        if (st.cur.build) { const b = st.cur.build, pl = b.places[b.row]; lane = st.gates.indexOf(String(b.dig[pl] * [100, 10, 1][pl])); }
        else { const want = await f.evaluate(c => window.__peak.B.judge(c.lv, c.i, '').right, st.cur); lane = st.gates.indexOf(want); }
        if (lane < 0) return { ok: false, why: 'the right answer is not on a gate: ' + st.gates.join('/'), n };
        if (n === 2) await o.shot('play');
        await sleep(think()); await f.evaluate(l => window.__peak.choose(l), lane); n++;
        await f.waitForFunction(() => { const P = window.__peak, s = P.state(); return !s.R || !s.armed; }, null, { timeout: 15000 }).catch(() => {});
        continue;
      }
      if (!st.R) await press(f, /^(Start|Go|Skip|Got it|Ski on|Next|Let's go|OK)\b/);
      await sleep(500);
    }
    return { ok: false, why: 'no end card after 12 minutes', n };
  },
  /* The Downhill Run (focus-cart, G3 times1 and others): 3-stage race; window.__run = { G, R }; an answer is a tap on its lane (#lanes span) */
  'focus-cart': async (f, pg, o) => {
    await f.waitForFunction(() => window.__run, null, { timeout: 30000 });
    let n = 0, shot = 0, t0 = Date.now(), lastI = -1;
    while (Date.now() - t0 < 12 * 60000) {
      const st = await f.evaluate(() => { const U = window.__run, G = U.G, R = U.R, end = document.querySelector('.dr-end');
        const g = R && R.G && R.G.list ? R.G.list.find(x => x.q && !x.done) : null;
        return { end: end ? end.innerText.replace(/\s+/g, ' ').trim() : '', started: !!(G && G.started), open: !!(G && G.open), i: g ? g.i : -1, rk: g ? g.q.items.findIndex(x => x.right) : -1,
          lanes: [...document.querySelectorAll('#lanes span')].filter(e => e.style.display !== 'none').length, right: G ? G.right : null, cover: !!document.querySelector('.dr-cover .st-go:not(#again)') }; });
      if (st.end) { if (!shot++) await o.shot('end');
        await sleep(1500); const b = await press(f, /^Back to the lesson$/); if (!b) return { ok: false, why: 'no "Back to the lesson" on the end panel: ' + st.end.slice(0, 160), n };
        return { ok: true, n, right: st.right, end: st.end }; }
      if (st.started && st.open && st.i >= 0 && st.i !== lastI && st.rk >= 0) {
        if (n === 2) await o.shot('play');
        await sleep(think());
        const still = await f.evaluate(i => { const R = window.__run.R, g = R.G.list.find(x => x.q && !x.done); return window.__run.G.open && g && g.i === i; }, st.i);
        if (still) { await f.locator('#lanes span').nth(st.rk).click({ timeout: 3000 }).catch(() => {}); n++; lastI = st.i; }
        continue;
      }
      if (!st.started || st.cover) await press(f, /^(Start|Back to the race|Go|OK|Got it)$/);
      await sleep(400);
    }
    return { ok: false, why: 'no end panel after 12 minutes', n };
  },
  /* The Case Files (case, G3 grammar g3-3 and others): notes to check; window.__case = { B, state }; taps as v2/tests/case.js act() does */
  'case': async (f, pg, o) => {
    await f.waitForFunction(() => window.__case, null, { timeout: 60000 });
    let n = 0, shot = 0, t0 = Date.now();
    while (Date.now() - t0 < 15 * 60000) {
      const st = await f.evaluate(() => { const s = window.__case.state(), end = document.querySelector('.cf-end #go');
        return { R: !!s.R, armed: !!s.armed, cur: s.cur, seq: s.seq, end: end ? end.textContent.trim() : '', right: s.R ? s.R.right : null }; });
      if (st.end) { const txt = await endCard(f, '.cf-end'); if (!shot++) await o.shot('end');
        if (!/Back to the lesson/i.test(st.end)) return { ok: false, why: 'end card gold button is "' + st.end + '": ' + txt.slice(0, 120), n };
        await sleep(1500); await f.click('.cf-end #go'); return { ok: true, n, end: txt }; }
      if (st.R && st.armed && st.cur) {
        const it = await f.evaluate(c => { const B = window.__case.B, it = B.item(c.lv, c.i, c.deal); return { kind: it.kind, tiles: it.tiles, blocks: it.blocks, parts: it.parts, a: B.judge(c.lv, c.i, '__').right }; }, st.cur);
        if (n === 2) await o.shot('play');
        await sleep(think() + 800);   /* a note to read first */
        const a = it.a, k = it.kind;
        if (k === 'spot') { if (a === 'ok') await f.click('.cf-clean'); else await f.click('.cf-w[data-i="' + a + '"]'); }
        else if (k === 'pick' || k === 'fix') await f.click('.cf-stamp[data-a="' + String(a).replace(/"/g, '\\"') + '"]');
        else if (k === 'type') { const used = new Set(); for (const c of a) { let j = it.blocks.findIndex((b, q) => b === c && !used.has(q)); used.add(j); await f.click('.cf-blk[data-i="' + j + '"]'); await sleep(250); } await f.click('#send'); }
        else if (k === 'multi') { for (const i of a.split(',').map(Number)) { await f.click('.cf-w[data-i="' + i + '"]'); await sleep(300); } await f.click('#send'); }
        else if (k === 'order') { for (const p of a.split(' | ')) { await f.click('.cf-part[data-i="' + it.parts.indexOf(p) + '"]'); await sleep(300); } await f.click('#send'); }
        else return { ok: false, why: 'unknown note kind ' + k, n };
        n++;
        await f.waitForFunction(q => !window.__case.state().R || window.__case.state().seq !== q, st.seq, { timeout: 60000 }).catch(() => {});
        continue;
      }
      if (!st.R) await press(f, /^(Start|Go|Skip|Keep reading|Got it|Next|Open the case|Let's go|OK)\b/);
      await sleep(500);
    }
    return { ok: false, why: 'no end card after 15 minutes', n };
  },
};

/* yard, snowline, switch-yard, word-tower (and sky-bridges): JOURNEY-G57-GAMES' play loop (session_01T5wrco47A5hZZ6LhGnpp1T, exact 7c68c4a39,
   docs/v2-all/handoffs/journey-g57/journey-games.js playGame), kept as written; one change: the end screen's text is read before
   "Back to the lesson" is pressed (for the money-off check). */
function g57(gname) { return async (gfr, pg, o) => {
  let answers = 0, clicks = 0, lastA = 0, endTxt = '', shotDone = false; const t0 = Date.now(), GAME_MS = 15 * 60000;
  while (Date.now() - t0 < GAME_MS) {
    if (gfr.isDetached() || !pg.frames().includes(gfr)) return { ok: true, n: answers, end: endTxt };
    let r; try { r = await gfr.evaluate(([gname, canAnswer]) => {
        const vis = e => !!e && !e.hidden && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
        const btn = (sel) => { const b = [...document.querySelectorAll(sel)].find(vis); if (b) { b.click(); return true; } return false; };
        const byText = (re) => { const b = [...document.querySelectorAll('button, [role=button], a.btn')].find(x => vis(x) && re.test(x.textContent.trim())); if (b) { b.click(); return b.textContent.trim().slice(0, 30); } return ''; };
        const G = { 'sky-bridges': window.__sky, yard: window.__yard, snowline: window.__snow, 'switch-yard': window.__sw, 'word-tower': window.__tower }[gname];
        if (!G) return { wait: 'no hook' };
        let live = false, ended = false;
        if (gname === 'switch-yard') { const st = G.state ? G.state() : {}; live = !!(st.lv || (G.R && G.R())); }
        else if (gname === 'word-tower') { live = !!document.querySelector('.wt-card .wt-ask'); ended = !!document.querySelector('.wt-end'); }
        else { const st = G.state(); live = !!st.R; }
        for (const sel of ['.gk-skip', '.gk-payok', '.gk-gotit', '#gotit', '.wt-why .wt-gold']) if (btn(sel)) return { click: sel, live };
        if (!live) { const endTxt = document.body.innerText.replace(/\s+/g, ' ').slice(0, 400); const t = byText(/^back to the lesson/i); if (t && (ended || window.__jStarted)) return { click: t, end: true, endTxt };
          const s2 = byText(/^(start|play|go|let's go|start the line|ski|sail|build)\b/i); if (s2) return { click: s2 }; if (btn('#go')) return { click: '#go' }; return { wait: 'not live' }; }
        window.__jStarted = true; if (!canAnswer) return { wait: 'pace', live };
        if (gname === 'sky-bridges') { const s = G.state(); if (!s.armed || !s.cur) return { wait: 'arm', live }; const right = String(G.B.judge(s.cur.lv, s.cur.i, '').right);
          const ck = [...document.querySelectorAll('#panel [data-c]')].filter(vis); if (ck.length) { const f = (document.querySelector('#ckf .sk-says b') || {}).textContent; const c = ck.find(x => x.dataset.c === (String(f) === right ? 'fits' : 'fix')) || ck[0]; c.click(); return { answer: 'check ' + c.dataset.c }; }
          G.answer(right); return { answer: right }; }
        if (gname === 'yard') { const s = G.state(); if (!s.armed || !s.cur) return { wait: 'arm', live }; const right = G.B.judge(s.cur.lv, s.cur.i, '__').right; G.send(right); return { answer: right }; }
        if (gname === 'snowline') { const s = G.state(); if (!s.armed || !s.cur || !G.W.gatesUp()) return { wait: 'arm', live }; const right = G.B.judge(s.cur.lv, s.cur.i, '').right, lane = G.W.stats().gates.indexOf(right); if (lane < 0) return { wait: 'no lane' }; G.choose(lane); return { answer: right }; }
        if (gname === 'switch-yard') { const s = G.state(); if (!s.armed || !s.cur) return { wait: 'arm', live }; const right = G.B.judge(s.cur.lv, s.cur.i, '').right, it = G.B.item(s.cur.lv, s.cur.i), k = it.levers.indexOf(right); if (k < 0) return { wait: 'no lever' }; G.choose(k); return { answer: right }; }
        if (gname === 'word-tower') { if (document.querySelector('.gk-miss')) return { wait: 'miss' }; const st = G.state(); if (!st.cur) return { wait: 'arm', live };
          const c = [...document.querySelectorAll('.wt-card [data-v]')].filter(vis).find(x => G.B.judge(st.lv, st.cur.i, x.dataset.v).ok); if (!c) return { wait: 'no key' }; c.click(); return { answer: c.dataset.v }; }
        return { wait: '?' };
      }, [gname, Date.now() - lastA > 1200]); } catch (e) { if (/detached|destroyed|Target closed/i.test(String(e))) return { ok: true, n: answers, end: endTxt }; r = { wait: 'err ' + String(e).slice(0, 80) }; }
    if (r.endTxt) { endTxt = r.endTxt; }
    if (r.answer) { answers++; lastA = Date.now(); if (!shotDone && answers === 3) { shotDone = true; await o.shot('play'); } }
    if (r.click) clicks++;
    await pg.waitForTimeout(r.answer ? 900 : 400);
  }
  return { ok: false, why: 'did not end in 15 min (' + answers + ' answers)', n: answers };
}; }
module.exports.yard = g57('yard'); module.exports.snowline = g57('snowline'); module.exports['switch-yard'] = g57('switch-yard');
module.exports['word-tower'] = g57('word-tower'); module.exports['sky-bridges'] = g57('sky-bridges');
