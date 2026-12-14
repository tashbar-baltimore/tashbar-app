/* 2.0 TEST (run by tests/run.js): Grade 2 Math, Place Value lessons on the shared stage, played as a made-up boy.
   Builds v2/ and plays each lesson to Done at Chromebook size (1366x768, all right) and phone size (390x844, with misses:
   a practice miss gets a fresh item; a failed check gives set B). Checks: no page errors; reaches Done; one pay per first-try right
   answer (10 cents, $1 at 10 in a row) and none in the check; every instruction sentence is 8 words or fewer (Grades 2-3);
   nothing is wider than the screen; the Done screen shows what he made. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
const LESSONS = [{ page: 'pv1', minPaid: 29, product: 3 }, { page: 'pv2', minPaid: 28, product: 4 }, { page: 'pv3', minPaid: 26, product: 2 }, { page: 'pv4', minPaid: 28, product: 4 }];
module.exports = async function (browser) {
  const out = { fails: [], oks: [] };
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2g2pv-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('2.0 G2 Math: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp' };

  async function play(page, w, h, miss, bad) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], long = new Set();
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    await pg.goto(`http://v2.test/g2-math/${page}.html`); await pg.waitForTimeout(300);
    let last = '', same = 0, checkMiss = 0, practiceMissed = false, wide = false, lastAi = null;
    const next = async () => { await pg.click('#next'); await pg.waitForTimeout(60); };
    const key0 = st => st.pv.id + st.h1 + st.next + st.fb + st.head;
    const clickAll = async sel => { while (await pg.$(sel)) await pg.click(sel); };
    for (let step = 0; step < 600; step++) {
      const st = await pg.evaluate(() => ({ pv: window.__pv, ai: window.__ai, big: window.__big, next: !!document.querySelector('#next'), fb: (document.querySelector('#fb') || {}).className || '',
        h1: (document.querySelector('.st-cmd h1') || {}).textContent || '', head: (document.querySelector('main p') || {}).textContent || '', wide: document.documentElement.scrollWidth > innerWidth + 1 }));
      if (process.env.G2SHOTS && key0(st) !== last) await pg.screenshot({ path: `${process.env.G2SHOTS}/${page}-${w}-${String(step).padStart(3, '0')}-${st.pv.id}.png`, fullPage: true });
      if (st.wide) wide = true;
      st.h1.split(/[.!?]/).forEach(s => { if (s.trim().split(/\s+/).filter(Boolean).length > 8) long.add(s.trim()); });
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
      if (id === 'big' && st.big && st.big.rank) { lastAi = null; for (const n of st.big.rank) await pg.click(`[data-n="${n}"]`); continue; }
      if (id === 'big' && st.big) { lastAi = null; const cur = await pg.evaluate(() => [...document.querySelectorAll('.col')].map(c => c.querySelectorAll('[data-rm]').length));
        if (cur[1] >= 10) { await clickAll('[data-tr]'); await pg.click('#matck'); await pg.waitForTimeout(60); } else { await clickAll('[data-rm]'); await pack(hto(st.big.n)); } continue; }
      if (ai.kind === 'build' && ai.start) { await clickAll('[data-rm]'); const a = hto(ai.n); if (wrong) a[1] = (a[1] + 1) % 10; await pack(a); continue; }
      if (ai.kind === 'build') { const a = hto(ai.n); if (wrong) a[1] = (a[1] + 1) % 10; await pack(a); continue; }
      if (ai.kind === 'who' || ai.kind === 'compare') { await pg.click(`[data-c="${wrong ? 1 - ai.right : ai.right}"]`); continue; }
      if (ai.kind === 'sign') { const g = wrong ? (ai.n === '=' ? '<' : '=') : ai.n; await pg.click(`[data-g="${g}"]`); continue; }
      if (ai.kind === 'rank') { const o = ai.nums.slice().sort((x, y) => x - y); if (wrong) o.reverse(); for (const n of o) await pg.click(`[data-r="${ai.nums.indexOf(n)}"]`); continue; }
      if (ai.kind === 'make') { const s = String(wrong ? ai.digits.join('') : ai.n), used = []; for (const c of s) { const i = ai.digits.findIndex((d, j) => String(d) === c && !used.includes(j)); used.push(i); await pg.click(`[data-i="${i}"]`); } await pg.click('#mkck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'pick') { await pg.click(`.pk[data-c="${wrong ? (ai.right + 1) % ai.opts.length : ai.right}"]`); continue; }
      if (ai.kind === 'digits') { await pg.click(`[data-d="${wrong ? (ai.right + 1) % String(ai.num).length : ai.right}"]`); continue; }
      if (ai.kind === 'stretch') { const a = hto(ai.n), want = [a[0] * 100, a[1] * 10, a[2]]; if (wrong) want[1] = a[1] ? a[1] : want[1];
        for (const x of want) await pg.click(`.tile[data-v="${x}"]`); await pg.click('#slck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'pad') { const s = String(wrong ? ai.n + 1 : ai.n); for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (ai.n != null) { let s = String(ai.n).padStart(ai.places || 3, '0'); if (wrong) s = s.slice(0, -1) + ((+s.slice(-1) + 1) % 10);
        for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (st.next) { await next(); continue; }
      bad(`no way forward at ${id} (${w}px)`); break;
    }
    const end = await pg.evaluate(() => ({ done: !!(window.__pv && window.__pv.done), s: STAGE.state(), log: PV.log, stars: document.querySelectorAll('.st-stars .on').length }));
    await ctx.close();
    return { errs, end, long, wide };
  }
  for (const L of LESSONS) {
    const bad = m => out.fails.push(`2.0 G2 Math ${L.page}: ` + m);
    for (const [w, h, miss] of [[1366, 768, false], [390, 844, true]]) {
      const r = await play(L.page, w, h, miss, bad), tag = `${w}px${miss ? ' with misses' : ''}`;
      if (r.errs.length) bad(`page errors (${tag}): ` + r.errs.join(' | '));
      if (!r.end.done) { bad(`did not reach Done (${tag})`); continue; }
      out.oks.push(`G2 ${L.page} reaches Done (${tag}), ${r.end.stars} stars`);
      if (r.long.size) bad('instruction sentences over 8 words: ' + [...r.long].slice(0, 3).join(' | '));
      if (r.wide) bad(`wider than the screen (${tag})`);
      if (r.end.log.product.length !== L.product) bad(`the Done screen should show ${L.product} things he made, shows ${r.end.log.product.length}`);
      const s = r.end.s, expect = s.firstTry * 10 + Math.floor(s.bestStreak / 10) * 100;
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
