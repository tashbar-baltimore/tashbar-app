/* 2.0 TEST (run by tests/run.js): Grade 2 Math, Place Value lessons on the shared stage, played as a made-up boy.
   Builds v2/ and plays each lesson to Done at Chromebook size (1366x768, all right) and phone size (390x844, with misses:
   a practice miss gets a fresh item; a failed check gives set B). Checks: no page errors; reaches Done; one pay per first-try right
   answer (10 cents, $1 at 10 in a row) and none in the check; every instruction sentence is 8 words or fewer (Grades 2-3);
   nothing is wider than the screen; the Done screen shows what he made. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
const LESSONS = [{ page: 'g1-words/ws16', minPaid: 27, product: 6 }, { page: 'g1-words/ws15', minPaid: 27, product: 6 }, { page: 'g1-words/ws14', minPaid: 27, product: 6 }, { page: 'g1-words/ws13', minPaid: 27, product: 6 }, { page: 'g1-words/ws12', minPaid: 27, product: 6 }, { page: 'g1-words/ws11', minPaid: 27, product: 6 }, { page: 'g1-math/cmp', minPaid: 27, product: 5 }, { page: 'g1-math/add3n', minPaid: 27, product: 5 }, { page: 'g1-math/miss', minPaid: 27, product: 5 }, { page: 'g1-math/ten', minPaid: 27, product: 5 }, { page: 'g1-math/clock', minPaid: 27, product: 5 }, { page: 'g1-math/cback', minPaid: 27, product: 5 }, { page: 'g1-math/pv1', minPaid: 27, product: 5 }, { page: 'g5-math/eq6', minPaid: 27, product: 5 }, { page: 'g5-math/expr6', minPaid: 27, product: 5 }, { page: 'grammar/g4-10', minPaid: 27, product: 4 }, { page: 'g1-math/dbl', minPaid: 27, product: 5 }, { page: 'g1-math/addt', minPaid: 27, product: 5 }, { page: 'g1-math/tens4', minPaid: 27, product: 5 }, { page: 'g1-math/tens3', minPaid: 27, product: 5 }, { page: 'g1-words/ws10', minPaid: 27, product: 6 }, { page: 'g1-words/ws9', minPaid: 27, product: 6 }, { page: 'g1-words/ws8', minPaid: 27, product: 6 }, { page: 'g1-words/ws7', minPaid: 27, product: 6 }, { page: 'g1-words/ws6', minPaid: 27, product: 6 }, { page: 'grammar/g4-9', minPaid: 27, product: 4 }, { page: 'grammar/g4-8', minPaid: 27, product: 4 }, { page: 'grammar/g4-7', minPaid: 27, product: 4 }, { page: 'g1-math/tens2', minPaid: 27, product: 5 }, { page: 'g1-math/tens1', minPaid: 27, product: 5 }, { page: 'g1-math/count20', minPaid: 27, product: 5 }, { page: 'g1-math/addsub', minPaid: 27, product: 5 }, { page: 'g1-math/add1', minPaid: 27, product: 5 }, { page: 'g1-words/ws1', minPaid: 27, product: 6 }, { page: 'g1-words/ws2', minPaid: 27, product: 6 }, { page: 'g1-words/ws3', minPaid: 27, product: 6 }, { page: 'g1-words/ws4', minPaid: 27, product: 6 }, { page: 'g1-words/ws5', minPaid: 27, product: 6 }, { page: 'grammar/g4-6', minPaid: 27, product: 4 }, { page: 'grammar/g4-5', minPaid: 27, product: 4 }, { page: 'grammar/g4-4', minPaid: 27, product: 4 }, { page: 'grammar/g4-3', minPaid: 27, product: 4 }, { page: 'grammar/g4-2', minPaid: 27, product: 4 }, { page: 'grammar/g4-1', minPaid: 27, product: 4 }, { page: 'g5-math/ord6', minPaid: 27, product: 5 }, { page: 'g5-math/div6b', minPaid: 27, product: 5 }, { page: 'g5-math/div6a', minPaid: 27, product: 5 }, { page: 'g5-math/mul6', minPaid: 27, product: 5 }, { page: 'g5-math/pv6a', minPaid: 27, product: 5 }, { page: 'g3-math/div4', minPaid: 27, product: 6 }, { page: 'g3-math/div3', minPaid: 27, product: 6 }, { page: 'g3-math/sq1', minPaid: 27, product: 6 }, { page: 'share0', minPaid: 27, product: 6 }, { page: 'times0', minPaid: 27, product: 6 }, { page: 'g4-math/fact5', minPaid: 27, product: 5 }, { page: 'g4-math/word5', minPaid: 27, product: 5 }, { page: 'g4-math/div5b', minPaid: 27, product: 5 }, { page: 'g4-math/div5a', minPaid: 27, product: 5 }, { page: 'g4-math/mul5c', minPaid: 27, product: 5 }, { page: 'g4-math/mul5a', minPaid: 27, product: 5 }, { page: 'g4-math/mul5b', minPaid: 27, product: 5 }, { page: 'g4-math/cmp5', minPaid: 27, product: 5 }, { page: 'g4-math/expr5', minPaid: 27, product: 5 }, { page: 'g3-math/pv10k', minPaid: 27, product: 5 }, { page: 'g3-math/col3', minPaid: 27, product: 5 }, { page: 'g3-math/mul3', minPaid: 27, product: 5 }, { page: 'g3-math/rem3', minPaid: 27, product: 5 }, { page: 'g4-math/pv5a', minPaid: 27, product: 5 }, { page: 'g4-math/pv5b', minPaid: 27, product: 5 }, { page: 'g4-math/pv5c', minPaid: 27, product: 5 }, { page: 'g4-math/pv5d', minPaid: 27, product: 5 }, { page: 'g4-math/add5', minPaid: 27, product: 5 }, { page: 'g4-math/sub5', minPaid: 27, product: 5 }, { page: 'g4-math/fact12', minPaid: 27, product: 5 }, { page: 'g3-math/times1', minPaid: 27, product: 5 }, { page: 'g3-math/times2', minPaid: 27, product: 5 }, { page: 'g3-math/times3', minPaid: 27, product: 5 }, { page: 'g3-math/times4', minPaid: 27, product: 5 }, { page: 'g3-math/div1', minPaid: 27, product: 5 }, { page: 'g3-math/div2', minPaid: 27, product: 5 }, { page: 'g3-math/times5', minPaid: 27, product: 5 }, { page: 'g3-math/est1', minPaid: 27, product: 5 }, { page: 'g3-math/est2', minPaid: 27, product: 5 }, { page: 'g3-math/word3', minPaid: 27, product: 5 }, { page: 'g3-math/pat1', minPaid: 27, product: 5 }, { page: 'g3-math/frac3a', minPaid: 27, product: 5 }, { page: 'g3-math/frac3b', minPaid: 27, product: 5 }, { page: 'g3-math/frac3c', minPaid: 27, product: 5 }, { page: 'g3-math/frac3d', minPaid: 27, product: 5 }, { page: 'g3-math/frac3e', minPaid: 27, product: 6 }, { page: 'g3-math/meas3a', minPaid: 27, product: 5 }, { page: 'g2-words/ws1', minPaid: 27, product: 6 }, { page: 'g2-words/ws2', minPaid: 27, product: 6 }, { page: 'g2-words/ws3', minPaid: 27, product: 6 }, { page: 'g2-words/ws4', minPaid: 27, product: 6 }, { page: 'g2-words/ws5', minPaid: 27, product: 6 }, { page: 'g2-words/ws6', minPaid: 27, product: 6 }, { page: 'g2-words/ws7', minPaid: 27, product: 6 }, { page: 'g2-words/ws8', minPaid: 27, product: 6 }, { page: 'g2-words/ws9', minPaid: 27, product: 6 }, { page: 'g2-words/ws10', minPaid: 27, product: 6 }, { page: 'g2-words/ws11', minPaid: 27, product: 6 }, { page: 'g2-words/ws12', minPaid: 27, product: 6 }, { page: 'g2-words/ws13', minPaid: 27, product: 6 }, { page: 'g2-words/ws14', minPaid: 27, product: 6 }, { page: 'g2-words/ws15', minPaid: 27, product: 6 }, { page: 'grammar/g2-1', minPaid: 27, product: 4 }, { page: 'pv1', minPaid: 29, product: 5 }, { page: 'pv2', minPaid: 29, product: 5 }, { page: 'pv3', minPaid: 27, product: 2 }, { page: 'pv4', minPaid: 28, product: 4 }, { page: 'add1', minPaid: 29, product: 5 }, { page: 'sub1', minPaid: 29, product: 5 }, { page: 'add2', minPaid: 28, product: 5 }, { page: 'word1', minPaid: 27, product: 6 }, { page: 'add3', minPaid: 28, product: 5 }, { page: 'add4', minPaid: 28, product: 5 }, { page: 'sub2', minPaid: 28, product: 5 }, { page: 'word2', minPaid: 27, product: 2 }, { page: 'money1', minPaid: 28, product: 5 }, { page: 'money2', minPaid: 28, product: 5 }, { page: 'time1', minPaid: 28, product: 5 }, { page: 'len1', minPaid: 28, product: 5 }, { page: 'frac1', minPaid: 28, product: 5 }, { page: 'geo1', minPaid: 28, product: 4 }, { page: 'data1', minPaid: 28, product: 3 }, { page: 'num1', minPaid: 28, product: 5 }, { page: 'num2', minPaid: 28, product: 5 }, { page: 'len2', minPaid: 28, product: 5 }, { page: 'g4-words/ws1', minPaid: 27, product: 6 }, { page: 'g4-words/ws2', minPaid: 27, product: 6 }, { page: 'g4-words/ws3', minPaid: 27, product: 6 }, { page: 'g4-words/ws4', minPaid: 27, product: 6 }, { page: 'g4-words/ws5', minPaid: 27, product: 6 }, { page: 'g4-words/ws6', minPaid: 27, product: 6 }, { page: 'g4-words/ws7', minPaid: 27, product: 6 }, { page: 'g4-words/ws8', minPaid: 27, product: 6 }, { page: 'g4-words/ws9', minPaid: 27, product: 6 }, { page: 'g4-words/ws10', minPaid: 27, product: 6 }, { page: 'g4-words/ws11', minPaid: 27, product: 6 }, { page: 'g4-words/ws12', minPaid: 27, product: 6 }, { page: 'g4-words/ws13', minPaid: 27, product: 6 }, { page: 'g4-words/ws14', minPaid: 27, product: 6 }, { page: 'g4-words/ws15', minPaid: 27, product: 6 }, { page: 'g4-words/ws16', minPaid: 27, product: 6 }, { page: 'g4-words/ws17', minPaid: 27, product: 6 }, { page: 'g4-words/ws18', minPaid: 27, product: 6 }, { page: 'g4-words/ws19', minPaid: 27, product: 6 }, { page: 'g4-words/ws20', minPaid: 27, product: 6 }, { page: 'g4-words/ws21', minPaid: 27, product: 6 }, { page: 'g4-words/ws22', minPaid: 27, product: 6 }, { page: 'g4-words/ws23', minPaid: 27, product: 6 }, { page: 'g4-words/ws24', minPaid: 27, product: 6 }, { page: 'g4-words/ws25', minPaid: 27, product: 6 }, { page: 'g4-words/ws26', minPaid: 27, product: 6 }, { page: 'g4-words/ws27', minPaid: 27, product: 6 }, { page: 'g4-words/ws28', minPaid: 27, product: 6 }, { page: 'g5-words/ws1', minPaid: 27, product: 6 }, { page: 'g5-words/ws2', minPaid: 27, product: 6 }, { page: 'grammar/g2-2', minPaid: 27, product: 4 }, { page: 'grammar/g2-3', minPaid: 27, product: 4 }, { page: 'grammar/g2-4', minPaid: 27, product: 4 }, { page: 'grammar/g2-5', minPaid: 27, product: 4 }, { page: 'g5-words/ws3', minPaid: 27, product: 6 }, { page: 'g5-words/ws4', minPaid: 27, product: 6 }, { page: 'g5-words/ws5', minPaid: 27, product: 6 }, { page: 'g5-words/ws6', minPaid: 27, product: 6 }, { page: 'g5-words/ws7', minPaid: 27, product: 6 }, { page: 'g5-words/ws8', minPaid: 27, product: 6 }, { page: 'g5-words/ws9', minPaid: 27, product: 6 }, { page: 'g5-words/ws10', minPaid: 27, product: 6 }, { page: 'g5-words/ws11', minPaid: 27, product: 6 }, { page: 'g5-words/ws12', minPaid: 27, product: 6 }, { page: 'g5-words/ws13', minPaid: 27, product: 6 }, { page: 'g5-words/ws14', minPaid: 27, product: 6 }, { page: 'g5-words/ws15', minPaid: 27, product: 6 }, { page: 'g5-words/ws16', minPaid: 27, product: 6 }, { page: 'g5-words/ws17', minPaid: 27, product: 6 }, { page: 'g5-words/ws18', minPaid: 27, product: 6 }, { page: 'g5-words/ws19', minPaid: 27, product: 6 }, { page: 'g5-words/ws20', minPaid: 27, product: 6 }, { page: 'grammar/g2-6', minPaid: 27, product: 4 }, { page: 'grammar/g2-7', minPaid: 27, product: 4 }, { page: 'grammar/g2-8', minPaid: 27, product: 4 }, { page: 'grammar/g2-9', minPaid: 27, product: 4 }, { page: 'grammar/g2-10', minPaid: 27, product: 4 }, { page: 'grammar/g2-11', minPaid: 27, product: 4 }, { page: 'grammar/g2-12', minPaid: 27, product: 4 }, { page: 'grammar/g2-13', minPaid: 27, product: 4 }, { page: 'grammar/g2-14', minPaid: 27, product: 4 }, { page: 'grammar/g2-15', minPaid: 27, product: 4 }, { page: 'grammar/g3-1', minPaid: 27, product: 4 }, { page: 'grammar/g3-2', minPaid: 27, product: 4 }, { page: 'grammar/g3-3', minPaid: 27, product: 4 }, { page: 'grammar/g3-4', minPaid: 27, product: 4 }, { page: 'grammar/g3-5', minPaid: 27, product: 4 }, { page: 'grammar/g3-6', minPaid: 27, product: 4 }, { page: 'grammar/g3-7', minPaid: 27, product: 4 }, { page: 'grammar/g3-8', minPaid: 27, product: 4 }, { page: 'grammar/g3-9', minPaid: 27, product: 4 }, { page: 'grammar/g3-10', minPaid: 27, product: 4 }, { page: 'grammar/g3-11', minPaid: 27, product: 4 }, { page: 'grammar/g3-12', minPaid: 27, product: 4 }];
module.exports = async function (browser) {
  const out = { fails: [], oks: [], picks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2g2pv-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('2.0 G2 Math: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp' };

  async function play(page, w, h, miss, bad) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], long = new Set();
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.__noHalf = true;
      /* STANDARD count (docs/v2-gallery/STANDARD.md; read by docs/v2-all/program/audit.py when STDAUDIT names a file): answered items per screen, ladder levels, check size, pictures */
      window.__aud = { ask: {}, levels: null, check: null, pics: {}, words: {} };
      document.addEventListener('DOMContentLoaded', () => { const P = window.PV; if (!P || !P.ask) return; const A = window.__aud;
        const ask = P.ask; P.ask = function (sc, it, mode) { const id = mode === 'check' ? 'check' : ((window.__pv || {}).id || '?'); A.ask[id] = (A.ask[id] || 0) + 1; A._in = 1; try { return ask.apply(this, arguments); } finally { A._in = 0; } };
        /* a big moment built on the work mat (pack a truck, then Send) is one step per mat, like one question */
        const mat = P.mat; P.mat = function () { const id = (window.__pv || {}).id || '?'; if (!A._in && /^big/.test(id)) A.ask[id] = (A.ask[id] || 0) + 1; return mat.apply(this, arguments); };
        /* the same for a keypad answer a big moment asks on its own (solve the story he made) */
        const pad = P.pad; P.pad = function () { const id = (window.__pv || {}).id || '?'; if (!A._in && /^big/.test(id)) A.ask[id] = (A.ask[id] || 0) + 1; return pad.apply(this, arguments); };
        const lad = P.ladder; P.ladder = function (sc, lv) { A.levels = lv.map(l => l.n); return lad.apply(this, arguments); };
        const ck = P.check; P.check = function (sc, mk, done) { const make = mk; return ck.call(this, sc, function () { const s = make(); if (A.check == null) A.check = s.length; return s; }, done); }; }); });   /* the game handoff has its own test (v2/tests/half.js) */
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    await pg.goto(`http://v2.test/${page.includes("/") ? page : "g2-math/" + page}.html`); await pg.waitForTimeout(300);
    let last = '', same = 0, checkMiss = 0, practiceMissed = false, bigMissed = false, wide = false, lastAi = null;
    const next = async () => { await pg.click('#next'); await pg.waitForTimeout(60); };
    const key0 = st => st.pv.id + st.h1 + st.next + st.fb + st.head;
    const clickAll = async sel => { while (await pg.$(sel)) await pg.click(sel); };
    for (let step = 0; step < 600; step++) {
      const st = await pg.evaluate(() => ({ pv: window.__pv, ai: window.__ai, big: window.__big, next: !!document.querySelector('#next'), fb: (document.querySelector('#fb') || {}).className || '',
        h1: (document.querySelector('.st-cmd h1') || {}).textContent || '', head: (document.querySelector('main p') || {}).textContent || '', wide: document.documentElement.scrollWidth > innerWidth + 1 }));
      if (process.env.G2SHOTS && key0(st) !== last) await pg.screenshot({ path: `${process.env.G2SHOTS}/${page}-${w}-${String(step).padStart(3, '0')}-${st.pv.id}.png`, fullPage: true });
      if (st.wide && !wide) wide = st.pv.id;
      st.h1.split(/[.!?]/).forEach(s => { if (s.trim().split(/\s+/).filter(Boolean).length > 8) long.add(s.trim()); });
      if (process.env.STDAUDIT && st.pv && st.pv.id) await pg.evaluate(id => { const A = window.__aud; if (!A) return; const m = document.querySelector('#app') || document.body;
        const im = [...m.querySelectorAll('img')].filter(i => !i.classList.contains('st-guide') && i.offsetWidth > 60).map(i => i.getAttribute('src'));
        A.pics[id] = (A.pics[id] || []).concat(im.filter(s => !(A.pics[id] || []).includes(s))); A.words[id] = 1; }, st.pv.id);
      if (st.pv && st.pv.done) break;
      const key = st.pv.id + st.h1 + st.next + st.fb + st.head; if (key === last) { if (++same > 8) { bad(`stuck at ${st.pv.id} (${w}px)`); break; } } else same = 0; last = key;
      const id = st.pv.id, ai = st.ai || {}, inCheck = /On your own ·/.test(st.head), fresh = JSON.stringify(ai) !== lastAi;
      if (st.next && (/ok|no|info/.test(st.fb) || /^(hook|teach\d|check)$/.test(id) || /You got/.test(st.h1))) { await next(); continue; }
      if (id === 'hook2') { await clickAll('[data-a]'); await clickAll('[data-t]'); await clickAll('.dg:not(.pick)'); if (await pg.$('.card[data-c="1"]:not(.pick)')) await pg.click('.card[data-c="1"]'); continue; }
      if (/^teach/.test(id) && await pg.$('[data-g]:not(.pick)')) { await clickAll('[data-g]:not(.pick)'); continue; }
      if (id === 'teach1' && await pg.$('[data-m]')) { for (const i of [0, 1, 2]) await pg.click(`[data-m="${i}"]`); continue; }
      if (id === 'oops' && await pg.$('#nc [data-p]')) { const k = await pg.evaluate(() => window.__oops); await pg.click(`#nc [data-p="${k}"]`); continue; }
      if (!fresh && !st.next && id !== 'big') { bad(`no new question at ${id} (${w}px)`); break; }
      lastAi = JSON.stringify(ai);
      const wrong = miss && ((inCheck && checkMiss < 2 && ++checkMiss) || (!inCheck && id === 'practice' && !practiceMissed && (practiceMissed = true)));
      const pack = async (a, start) => { start = start || [0, 0, 0]; for (let i = 0; i < 3; i++) for (let k = start[i]; k < a[i]; k++) await pg.click(`[data-add="${i}"]`); await pg.click('#matck'); await pg.waitForTimeout(60); };
      const hto = n => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
      const takeTo = async tgt => { for (let g = 0; g < 60; g++) { const cur = await pg.evaluate(() => [0, 1, 2].map(i => document.querySelectorAll(`[data-rm="${i}"]`).length));
          if (cur[2] < tgt[2] && cur[1] > 0 && await pg.$('[data-bk="1"]')) { await pg.click('[data-bk="1"]'); continue; }
          if (cur[1] < tgt[1] && cur[0] > 0 && await pg.$('[data-bk="0"]')) { await pg.click('[data-bk="0"]'); continue; }
          const i = [0, 1, 2].find(k => cur[k] > tgt[k]); if (i == null) break;
          try { await pg.click(`[data-rm="${i}"]`, { timeout: 8000 }); } catch (e) { const why = await pg.evaluate(k => { const b = [...document.querySelectorAll(`[data-rm="${k}"]`)].pop(); if (!b) return 'gone'; const r = b.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return 'box ' + [r.x, r.y, r.width, r.height].map(Math.round).join(',') + ' covered by ' + (t ? t.tagName + '.' + t.className : 'nothing'); }, i); out.fails.push('2.0 G2 Math ' + page + ': cannot tap a piece on the mat at ' + id + ': ' + why); return; } }
        await pg.click('#matck'); await pg.waitForTimeout(60); };
      const less1 = a => { a = a.slice(); if (a[2]) a[2]--; else a[1]--; return a; };
      if (id === 'big' && st.big && st.big.cut && await pg.$('[data-cut]')) { lastAi = null;
        if (miss && !bigMissed) { bigMissed = true; const wc = st.big.cut === 2 ? 3 : 2; await pg.click(`[data-cut="${wc}"]`); await pg.waitForTimeout(60);
          if (await pg.evaluate(n => document.querySelectorAll('.partshow svg [stroke-width="4"]').length !== n, wc)) bad(`big: a wrong cut does not show ${wc} parts (${w}px)`); continue; }
        await pg.click(`[data-cut="${st.big.cut}"]`); await pg.waitForTimeout(60); continue; }
      if (id === 'big' && st.big && st.big.rank) { lastAi = null; for (const n of st.big.rank) await pg.click(`[data-n="${n}"]`);
        await pg.evaluate(k => { const A = window.__aud; if (A) A.ask.big = (A.ask.big || 0) + k; }, st.big.rank.length); continue; }   /* each load is one step of the big moment (as the work mat counts one per truck) */
      if (id === 'big' && st.big && st.big.make && await pg.$('#mk button:not([disabled])')) { lastAi = null; await pg.click('[data-m0="0"]'); if (!st.big.fixed) await pg.click('[data-m1="0"]'); await pg.click('[data-m2="0"]'); continue; }
      if (id === 'big' && st.big && st.big.sort) { lastAi = null; for (let i = 0; i < st.big.sort.length; i++) { await pg.click(`[data-s="${i}"]`); await pg.click(`[data-b="${st.big.sort[i]}"]`); } continue; }
      if (id === 'big' && st.big && st.big.start && !(await pg.$('[data-add]'))) { lastAi = null; await takeTo(hto(st.big.n)); continue; }
      if (id === 'big' && st.big && !st.big.make && !st.big.cut && !st.big.dots && !st.big.ask) { lastAi = null; const cur = await pg.evaluate(() => [...document.querySelectorAll('.col')].map(c => c.querySelectorAll('[data-rm]').length));
        if (cur[1] >= 10) { await clickAll('[data-tr]'); await pg.click('#matck'); await pg.waitForTimeout(60); } else { await clickAll('[data-rm]'); await pack(hto(st.big.n)); } continue; }
      if (ai.kind === 'build' && ai.start && ai.bins && !ai.bins.some(Boolean)) { await takeTo(wrong ? less1(hto(ai.n)) : hto(ai.n)); continue; }
      if (ai.kind === 'build' && ai.start) { await clickAll('[data-rm]'); const a = hto(ai.n); if (wrong) a[1] = (a[1] + 1) % 10; await pack(a); continue; }
      if (ai.kind === 'build') { const a = hto(ai.n); if (wrong) a[1] = (a[1] + 1) % 10; await pack(a); continue; }
      if (ai.kind === 'who' || ai.kind === 'compare') { await pg.click(`[data-c="${wrong ? 1 - ai.right : ai.right}"]`); continue; }
      if (ai.kind === 'sign') { const g = wrong ? (ai.n === '=' ? '<' : '=') : ai.n; await pg.click(`[data-g="${g}"]`); continue; }
      if (ai.kind === 'rank') { const o = ai.nums.slice().sort((x, y) => x - y); if (wrong) o.reverse(); for (const n of o) await pg.click(`[data-r="${ai.nums.indexOf(n)}"]`); continue; }
      if (ai.kind === 'make') { const s = String(wrong ? ai.digits.join('') : ai.n), used = []; for (const c of s) { const i = ai.digits.findIndex((d, j) => String(d) === c && !used.includes(j)); used.push(i); await pg.click(`[data-i="${i}"]`); } await pg.click('#mkck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'pick') { if (fresh && !miss) out.picks.push({ page, id, say: ai.say, opts: ai.opts, right: ai.right });   /* for the status audit: is the right answer the longest choice too often? */
        await pg.click(`.pk[data-c="${wrong ? (ai.right + 1) % ai.opts.length : ai.right}"]`); continue; }
      if (ai.kind === 'digits') { await pg.click(`[data-d="${wrong ? (ai.right + 1) % String(ai.num).length : ai.right}"]`); continue; }
      if (ai.kind === 'stretch') { const a = hto(ai.n); let want = [a[0] * 100, a[1] * 10, a[2]].filter(x => x); const ld = a[0] ? a[0] : a[1];   /* the first digit that is there (Level 1: two digits) */ if (wrong) want = want.map((x, i) => i === 0 && want.length > 1 ? (want.indexOf(ld) < 0 ? ld : ld * 10) : x); /* a wrong slip never repeats a tile (565: 50 + 60 + 5, not 5 + 60 + 5) */ if (new Set(want).size < want.length) want = [a[0] * 100, a[1] * 10, a[2]].filter(x => x);   /* no wrong slip possible (555): answer it right */
        for (const x of want) await pg.click(`.tile[data-v="${x}"]`); await pg.click('#slck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'three') { const k = [0, 1, 2], pr = k.flatMap(i => k.filter(j => j > i && (ai.nums[i] + ai.nums[j]) % 10 === 0).map(j => [i, j]))[0]; for (const i of pr) await pg.click(`[data-t3="${i}"]`);
        const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'story') { if (wrong) { await pg.click(`[data-op="${ai.op === '+' ? '-' : '+'}"]`); continue; } await pg.click(`[data-op="${ai.op}"]`);
        for (const c of String(ai.n)) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.act && await pg.$('#actok')) {   /* act on the picture (rows, clock, graph) instead of the keypad */
        if (ai.act === 'rows' || ai.act === 'addrows') { const rs = await pg.$$('.tkrow'); for (let i = 0; i < rs.length - (wrong ? 1 : 0); i++) await rs[i].click(); }
        if (ai.act === 'clock5') await pg.click(`[data-cn="${((wrong ? ai.n + 5 : ai.n) / 5) % 12 || 12}"]`);
        if (ai.act === 'scale') await pg.click(`[data-lv="${wrong ? ai.n + 1 : ai.n}"]`);
        if (ai.act === 'gap') for (let v = ai.vj + 1; v <= ai.vi - (wrong ? 1 : 0); v++) await pg.click(`[data-gc="${v}"]`);
        if (ai.act === 'longer') for (let v = ai.b + 1; v <= ai.a - (wrong ? 1 : 0); v++) await pg.click(`[data-lg="${v}"]`);
        if (ai.act === 'split') { const rs = await pg.$$('.tkrow'); await rs[0].click(); if (!wrong) await rs[rs.length - 1].click(); }
        if (ai.act === 'minus' && !wrong) { const rs = await pg.$$('.tkrow'); await rs[rs.length - 1].click(); }
        if (ai.act === 'upto') for (let v = 0; v < ai.n + (wrong ? 1 : 0); v++) await pg.click('.tkrow');
        if (ai.act === 'onerow') for (let v = 0; v < ai.n - (wrong ? 1 : 0); v++) await pg.click(`[data-or="${v}"]`);
        if (ai.act === 'pieces') await pg.evaluate(k => { for (let v = 0; v < k; v++) document.querySelector(`[data-pc="${v}"]`).dispatchEvent(new MouseEvent('click')); }, ai.n - (wrong ? 1 : 0));
        await pg.click('#actok'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'tenf') { const tap = await pg.$$('.tf-cell.tap'); if (tap.length && ai.op !== 'n') { const idx = ai.op === '+' ? [...Array(ai.b).keys()].map(i => ai.a + i) : [...Array(ai.b).keys()]; for (const i of idx) await pg.click(`[data-tf="${i}"]`); }
        const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'nline') { if (wrong) await pg.click(`[data-nl="${ai.from}"]`); else for (let h = 1; h <= Math.abs(ai.by); h++) await pg.click(`[data-nl="${ai.from + Math.sign(ai.by) * h}"]`); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'tno') { await pg.click('[data-tb="0"]'); await pg.click(`[data-tk="${wrong ? (ai.t + 1) % 10 : ai.t}"]`); await pg.click('[data-tb="1"]'); await pg.click(`[data-tk="${ai.o}"]`); await pg.click('[data-tk="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'count') { const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'pay') { const V = { q: 25, d: 10, n: 5, p: 1 }; let n = ai.n; const cs = []; for (const c of ['q', 'd', 'n', 'p']) while (n >= V[c]) { cs.push(c); n -= V[c]; } if (wrong) cs.push('p');
        for (const c of cs) await pg.click(`[data-coin="${c}"]`); await pg.click('#mkc'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'tread') { await pg.click(`[data-th="${ai.h}"]`); await pg.click(`[data-tm="${wrong ? (ai.mins ? (ai.m === 0 ? 30 : 0) : (ai.m + 5) % 60) : ai.m}"]`); await pg.click('#tck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'tset') { const hs = ((ai.h - (ai.sh || 12)) % 12 + 12) % 12; for (let k = 0; k < hs; k++) await pg.click('[data-hv="1"]'); const st = ai.step || 5, ms = (ai.m - (ai.sm || 0)) / st + (wrong ? 1 : 0); for (let k = 0; k < ms; k++) await pg.click(`[data-mv="${st}"]`); await pg.click('#tck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'rmeas' && await pg.$('.rdrag')) { const rd = await pg.evaluate(() => window.__rdrag);   /* slide the ruler so 0 is at the ribbon, then tap the end */
        for (let k = rd.o; k !== rd.a; k += rd.a > k ? 1 : -1) await pg.click(`[data-rs="${rd.a > k ? 1 : -1}"]`);
        await pg.click(`[data-rn="${wrong ? ai.n + 1 : ai.n}"]`); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'rmeas' && !ai.start) { await pg.click(`[data-rn="${wrong ? ai.n + 1 : ai.n}"]`); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'rmeas') { const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'rcut') { const d = ai.n - (ai.from || 1) + (wrong ? 1 : 0); for (let k = 0; k < d; k++) await pg.click('[data-rc="1"]'); await pg.click('#rck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'spell') { const tl = await pg.evaluate(() => window.__ai.tiles), used = []; const want = [];   /* tiles may hold a letter team (sh, tch): take the longest tile that fits */
        for (let q = 0, u0 = []; q < ai.n.length;) { let b = -1; tl.forEach((t, j) => { if (!u0.includes(j) && ai.n.startsWith(t, q) && (b < 0 || t.length > tl[b].length)) b = j; }); if (b < 0) { want.push(ai.n[q]); q++; continue; } u0.push(b); want.push(tl[b]); q += tl[b].length; }
        if (wrong) { const d = tl.findIndex(t => !ai.n.includes(t)); want[Math.min(1, want.length - 1)] = tl[d]; }
        for (const c of want) { const i = tl.findIndex((t, j) => t === c && !used.includes(j)); used.push(i); await pg.click(`[data-st="${i}"]`); }
        await pg.click('#spk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'wbuild') { const tl = await pg.evaluate(() => window.__ai.tiles), used = []; const want = ai.want.slice(); if (wrong) { const x = want[0]; want[0] = want[1]; want[1] = x; }
        for (const t of want) { let i = tl.findIndex((v, j) => v === t && !used.includes(j)); if (i < 0) i = tl.findIndex((v, j) => v.toLowerCase() === t.toLowerCase() && !used.includes(j)); used.push(i); await pg.click(`[data-wb="${i}"]`); } await pg.click('#wbk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'sort') { for (let i = 0; i < ai.cards.length; i++) { const b = wrong && i === 0 ? (ai.cards[i][1] + 1) % ai.bins.length : ai.cards[i][1]; await pg.click(`[data-so="${i}"]`); await pg.click(`[data-sb="${b}"]`); }
        await pg.click('#sok'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'findall') { for (let i = 0; i < ai.cards.length; i++) if (ai.find.includes(ai.cards[i]) && !(wrong && ai.cards[i] === ai.find[0])) await pg.click(`[data-fa="${i}"]`); await pg.click('#fak'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'deal') { for (let i = 0; i < (ai.rem ? ai.n - ai.n % ai.k : ai.n); i++) await pg.click(`[data-pl="${wrong ? 0 : i % ai.k}"]`); await pg.click('#dlk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'round') { if (!ai.nop) { await pg.click(`[data-rt="${ai.v}"]`); await pg.waitForTimeout(60); } const lo = ai.lo, hi = ai.lo + 10 * (ai.st || 1); await pg.click(`[data-re="${wrong ? (ai.n === lo ? hi : lo) : ai.n}"]`); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'two') { const typ = async v => { for (const ch of String(v)) await pg.click(`[data-k="${ch}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); };
        await pg.click(`[data-op="${ai.op1}"]`); await typ(ai.r1); await pg.click(`[data-op="${ai.op2}"]`); await typ(wrong ? ai.n + 1 : ai.n); continue; }
      if (ai.kind === 'hchart') { if (ai.mode === 'color') { for (const v of ai.find.slice(wrong ? 1 : 0)) await pg.click(`[data-hc="${v}"]`); await pg.click('#hck'); }
        else { let l = ai.shown[ai.shown.length - 1]; for (let k = 0; k < ai.need; k++) { l += ai.j; await pg.click(`[data-hc="${wrong && !k ? l + 1 : l}"]`); if (wrong) break; } } await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'fline') { if (ai.mode === 'place') await pg.click(`[data-fm="${wrong ? (ai.a > 1 ? ai.a - 1 : ai.a + 1) : ai.a}"]`);
        else { const m = wrong ? (ai.a > 1 ? ai.a - 1 : 2) : ai.a; for (let k = 1; k <= m; k++) await pg.click(`[data-fs="${k}"]`); await pg.click('#flk'); } await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'fbar') { const m = wrong ? (ai.n > 1 ? ai.n - 1 : 2) : ai.n; for (let k = 1; k <= m; k++) await pg.click(`[data-fb="${k}"]`); await pg.click('#fbk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'trays') { const m = wrong ? ai.n - 1 : ai.n; for (let k = 1; k <= m; k++) await pg.click(`[data-tr="${k}"]`); await pg.click('#trk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'fcmp') { if (!ai.pre && !ai.bare) { for (let k = 1; k <= ai.a1; k++) await pg.click(`[data-c1="${k}"]`); for (let k = 1; k <= ai.a2; k++) await pg.click(`[data-c2="${k}"]`); }
        await pg.click(`[data-g="${wrong ? (ai.n === '=' ? '<' : '=') : ai.n}"]`); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'fcut') { for (let k = 1; k < ai.d; k++) await pg.click('[data-cu="1"]'); const m = wrong ? (ai.a > 1 ? ai.a - 1 : 2) : ai.a; for (let k = 1; k <= m; k++) await pg.click(`[data-cs="${k}"]`); await pg.click('#fck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'atile') { const cs = ai.cells.slice(0, wrong ? ai.n - 1 : ai.n); for (const k of cs) await pg.click(`[data-at="${k}"]`); await pg.click('#agk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'group') { for (let i = 0; i < ai.n - (wrong ? ai.g : 0); i++) await pg.click('#gpile'); await pg.click('#grk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'arr') { const r = wrong ? (ai.r < 5 ? ai.r + 1 : ai.r - 1) : ai.r; await pg.click(`[data-ac="${r},${ai.c}"]`); await pg.click('#ark'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'pairs') { for (let i = 0; i < ai.n - (ai.n % 2); i++) await pg.click(`[data-tk="${i}"]`); const oe = ai.n % 2 ? 'odd' : 'even'; await pg.click(`[data-oe="${wrong ? (oe === 'odd' ? 'even' : 'odd') : oe}"]`); continue; }
      if (ai.kind === 'bset') { for (let i = 0; i < ai.cats.length; i++) { if ((ai.keep || []).includes(i)) continue; const fi = ai.cats.findIndex((_, j) => !(ai.keep || []).includes(j)); const v = ai.vals[i] + (wrong && i === fi ? 1 : 0); if (v > 0) await pg.click(`[data-bc="${i},${v}"]`); } await pg.click('#bsk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'shapes') { await pg.click(`[data-sh="${wrong ? (ai.right + 1) % ai.opts.length : ai.right}"]`); continue; }
      if (ai.kind === 'trace') { const k = wrong ? ai.pts.length - 1 : ai.pts.length; for (let i = 0; i < k; i++) await pg.click(`[data-tp="${i}"]`); await pg.click('#trk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'dots') { const a = wrong ? ai.ans.slice(0, -1) : ai.ans; for (const p of a) await pg.click(`[data-dt="${p[0]},${p[1]}"]`); await pg.click('#dtk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'shade') { const k = wrong ? (ai.k < ai.n ? ai.k + 1 : ai.k - 1) : ai.k; for (let i = 0; i < k; i++) await pg.click(`[data-pt="${i}"]`); await pg.click('#shk'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'equal') { await pg.click(`[data-eq="${wrong ? (ai.right + 1) % ai.opts.length : ai.right}"]`); continue; }
      if (ai.kind === 'hop') { const d = ai.to - ai.from, t = Math.floor(d / 10); for (let k = 0; k < t; k++) await pg.click('[data-h="10"]'); for (let k = 0; k < d % 10; k++) await pg.click('[data-h="1"]');
        const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'discs') { const np = ai.places || String(ai.n).length, tg = String(ai.n).padStart(np, '0').split('').map(Number); if (wrong) { const q = tg.findIndex(x => x < 9); tg[q]++; }
        for (let g = 0; g < 200; g++) { const cur = await pg.evaluate(np => [...document.querySelectorAll('.dcol')].map(c => c.querySelectorAll('[data-dr]').length), np);
          const i = cur.findIndex((x, k) => x !== tg[k]); if (i < 0) break; await pg.click(cur[i] < tg[i] ? `[data-da="${i}"]` : `.dcol:nth-child(${i + 1}) [data-dr]`); }
        await pg.click('#dck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'expr') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { await pg.click(`[data-xo="${sts[k][0]}"]`); await pg.waitForTimeout(30);
          const v = wrong && k === sts.length - 1 ? String(+sts[k][1] + 1) : sts[k][1]; for (const c of v) await pg.click(`#w [data-k="${c}"]`); await pg.click('#w [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'barq') { await pg.click(`[data-bo="${ai.op}"]`); await pg.waitForTimeout(30); const v = String(wrong ? ai.n + 1 : ai.n); for (const c of v) await pg.click(`#w [data-k="${c}"]`); await pg.click('#w [data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'mcol') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const v = wrong && k === sts.length - 1 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`#w [data-k="${c}"]`); await pg.click('#w [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'mul2') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const v = wrong && k === sts.length - 1 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`.areaw [data-k="${c}"]`); await pg.click('.areaw [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'area2') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const v = wrong && k === sts.length - 1 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`.areaw [data-k="${c}"]`); await pg.click('.areaw [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'qr') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < 2; k++) { const v = wrong && k === 1 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`#w [data-k="${c}"]`); await pg.click('#w [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'ldiv') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const v = wrong && k === sts.length - 1 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`#w [data-k="${c}"]`); await pg.click('#w [data-k="ck"]'); await pg.waitForTimeout(40); } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'area') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const v = wrong && k === 0 ? String(+sts[k] + 1) : sts[k];
          for (const c of v) await pg.click(`.areaw [data-k="${c}"]`); await pg.click('.areaw [data-k="ck"]'); await pg.waitForTimeout(40); if (wrong && k === 0 && !inCheck) break; } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'col') { const sts = await pg.evaluate(() => window.__ai._steps); for (let k = 0; k < sts.length; k++) { const s = sts[k]; if (s.tr) await pg.click('[data-ctr]');
          const v = wrong && k === 0 ? String((+s.v + 1) % 10) : s.v; for (const c of v) await pg.click(`.colwrap [data-k="${c}"]`); await pg.click('.colwrap [data-k="ck"]'); await pg.waitForTimeout(40);
          if (wrong && k === 0 && !inCheck) break; } await pg.waitForTimeout(40); continue; }
      if (ai.kind === 'pad') { const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.n != null) { let s = String(ai.n).padStart(ai.places || 3, '0'); if (wrong) s = s.slice(0, -1) + ((+s.slice(-1) + 1) % 10);
        for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (st.next) { await next(); continue; }
      bad(`no way forward at ${id} (${w}px)`); break;
    }
    const end = await pg.evaluate(() => ({ aud: window.__aud, grower: !!document.querySelector('.st-grow,[class*=grow]'), home: !!document.querySelector('.home'), done: !!(window.__pv && window.__pv.done), s: STAGE.state(), log: PV.log, stars: document.querySelectorAll('.st-stars .on').length }));
    await ctx.close();
    return { errs, end, long, wide };
  }
  for (const L of LESSONS.filter(l => !process.env.G2ONLY || process.env.G2ONLY.split(',').includes(l.page))) {
    const bad = m => out.fails.push(`2.0 G2 Math ${L.page}: ` + m);
    for (const [w, h, miss] of (process.env.STDAUDIT_FAST ? [[1366, 768, false]] : [[1366, 768, false], [390, 844, true]])) {
      const r = await play(L.page, w, h, miss, bad), tag = `${w}px${miss ? ' with misses' : ''}`;
      if (r.errs.length) bad(`page errors (${tag}): ` + r.errs.join(' | '));
      if (!r.end.done) { bad(`did not reach Done (${tag})`); continue; }
      out.oks.push(`G2 ${L.page} reaches Done (${tag}), ${r.end.stars} stars`);
      if (process.env.STDAUDIT && !miss) { const f = process.env.STDAUDIT, all = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
        all[L.page] = Object.assign({ stars: r.end.stars, product: r.end.log.product.length, grower: r.end.grower, home: r.end.home, paid: r.end.s.firstTry }, r.end.aud); fs.writeFileSync(f, JSON.stringify(all)); }
      if (r.long.size) bad('instruction sentences over 8 words: ' + [...r.long].slice(0, 3).join(' | '));
      if (r.wide) bad(`wider than the screen at ${r.wide} (${tag})`);
      if (r.end.log.product.length !== L.product) bad(`the Done screen should show ${L.product} things he made, shows ${r.end.log.product.length}`);
      const s = r.end.s, expect = s.firstTry * 10 + s.bonuses * 100;
      if (!miss && s.misses.length) bad('a wrong tap in the all-right run at ' + s.misses.join(', '));
      if (!miss && s.cents !== expect) bad(`money ${s.cents} cents, expected ${expect} from ${s.firstTry} first-try answers`);
      if (!miss && r.end.log.checkA !== 6) bad('all-right run should pass the check 6 of 6');
      if (!miss && s.firstTry < L.minPaid) bad(`only ${s.firstTry} first-try answers paid; expected ${L.minPaid}`);
      if (miss && (r.end.log.checkA !== 4 || r.end.log.checkB == null)) bad('a failed check (4 of 6) should give set B');
      if (miss && r.end.log.practiceMiss < 1) bad('the practice miss was not counted');
    }
  }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
