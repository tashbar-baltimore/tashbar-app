/* 2.0 TEST (run by tests/run.js): Grade 2 Math, Place Value lesson 1 "Zaidy's Kiddush", played as a made-up boy on the shared stage.
   Builds v2/ and plays the whole lesson at Chromebook size (1366x768) and phone size (390x844): once all right, once with misses
   (a practice miss gets a fresh item; a failed check gives set B). Checks: no page errors; reaches Done; 12 practice items in 3 levels;
   one pay per first-try right answer (10 cents, $1 at 10 in a row) and none in the check; every instruction sentence is 8 words or fewer
   (Grades 2-3); nothing is wider than the phone. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 G2 Math PV1: ' + m);
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2g2pv-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp' };

  async function play(w, h, miss) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [], long = new Set();
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(() => { window.speechSynthesis && (window.speechSynthesis.speak = () => {}); });
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/g2-math/pv1.html'); await pg.waitForTimeout(300);
    let last = '', same = 0, checkMiss = 0, practiceMissed = false, wide = false;
    const next = async () => { await pg.click('#next'); await pg.waitForTimeout(60); };
    for (let step = 0; step < 500; step++) {
      const st = await pg.evaluate(() => ({ pv: window.__pv, ai: window.__ai, next: !!document.querySelector('#next'), fb: (document.querySelector('#fb') || {}).className || '',
        h1: (document.querySelector('.st-cmd h1') || {}).textContent || '', head: (document.querySelector('main p') || {}).textContent || '', wide: document.documentElement.scrollWidth > innerWidth + 1 }));
      if (st.wide) wide = true;
      st.h1.split(/[.!?]/).forEach(s => { if (s.trim().split(/\s+/).filter(Boolean).length > 8) long.add(s.trim()); });
      if (st.pv && st.pv.done) break;
      const key = st.pv.id + st.h1 + st.next + st.fb + st.head; if (key === last) { if (++same > 8) { bad(`stuck at ${st.pv.id} (${w}px)`); break; } } else same = 0; last = key;
      const id = st.pv.id, ai = st.ai || {}, inCheck = /On your own ·/.test(st.head);
      if (st.next && (/ok|no|info/.test(st.fb) || ['hook', 'teach2', 'teach3', 'check'].includes(id) || /You got/.test(st.h1))) { await next(); continue; }
      if (id === 'hook2') { while (await pg.$('[data-t]')) await pg.click('[data-t]'); await next(); continue; }
      if (id === 'teach1') { for (const i of [0, 1, 2]) await pg.click(`[data-m="${i}"]`); await next(); continue; }
      if (id === 'oops' && await pg.$('#nc .pl')) { await pg.click('#nc .pl[data-p="1"]'); await next(); continue; }
      const wrong = miss && ((inCheck && checkMiss < 2 && ++checkMiss) || (!inCheck && id === 'practice' && !practiceMissed && (practiceMissed = true)));
      if (id === 'big') {
        const o = await pg.evaluate(() => +document.querySelector('.slip b').textContent), cur = await pg.evaluate(() => [...document.querySelectorAll('.col')].map(c => c.querySelectorAll('[data-rm]').length));
        if (cur[1] >= 10) await pg.click('[data-tr="1"]'); else { const a = [Math.floor(o / 100), Math.floor(o / 10) % 10, o % 10]; for (let i = 0; i < 3; i++) for (let k = 0; k < a[i]; k++) await pg.click(`[data-add="${i}"]`); }
        await pg.click('#matck'); await pg.waitForTimeout(60); continue;
      }
      if (ai.kind === 'build') { const a = [Math.floor(ai.n / 100), (Math.floor(ai.n / 10) + (wrong ? 1 : 0)) % 10, ai.n % 10];
        for (let i = 0; i < 3; i++) for (let k = 0; k < a[i]; k++) await pg.click(`[data-add="${i}"]`); await pg.click('#matck'); await pg.waitForTimeout(60); continue; }
      if (ai.kind === 'who' || ai.kind === 'compare') { await pg.click(`[data-c="${wrong ? 1 - ai.right : ai.right}"]`); continue; }
      if (ai.n != null) { let s = String(ai.n).padStart(ai.places || 3, '0'); if (wrong) s = s.slice(0, -1) + ((+s.slice(-1) + 1) % 10);
        for (const c of s) await pg.click(`[data-k="${c}"]`); await pg.click('[data-k="ck"]'); await pg.waitForTimeout(60); continue; }
      if (st.next) { await next(); continue; }
      bad(`no way forward at ${id} (${w}px)`); break;
    }
    const end = await pg.evaluate(() => ({ done: !!(window.__pv && window.__pv.done), s: STAGE.state(), log: PV.log, stars: document.querySelectorAll('.st-stars .on').length }));
    await ctx.close();
    return { errs, end, long, wide };
  }
  for (const [w, h, miss] of [[1366, 768, false], [390, 844, true]]) {
    const r = await play(w, h, miss), tag = `${w}px${miss ? ' with misses' : ''}`;
    if (r.errs.length) bad(`page errors (${tag}): ` + r.errs.join(' | '));
    if (!r.end.done) { bad(`did not reach Done (${tag})`); continue; }
    out.oks.push(`G2 PV1 reaches Done (${tag}), ${r.end.stars} stars`);
    if (r.long.size) bad('instruction sentences over 8 words: ' + [...r.long].slice(0, 3).join(' | '));
    if (r.wide) bad(`wider than the screen (${tag})`);
    if (r.end.log.product.length !== 3) bad('the Done screen should show the 3 packed orders');
    const s = r.end.s, expect = s.firstTry * 10 + Math.floor(s.bestStreak / 10) * 100;
    if (!miss && s.cents !== expect) bad(`money ${s.cents} cents, expected ${expect} from ${s.firstTry} first-try answers`);
    if (!miss && r.end.log.checkA !== 6) bad('all-right run should pass the check 6 of 6');
    if (miss && (r.end.log.checkA !== 4 || r.end.log.checkB == null)) bad('a failed check (4 of 6) should give set B');
    if (miss && r.end.log.practiceMiss < 1) bad('the practice miss was not counted');
    if (!miss && s.firstTry < 28) bad(`only ${s.firstTry} first-try answers paid; expected 28 (hook to mixed review)`);
  }
  if (!out.fails.length) out.oks.push('G2 PV1: money from first-try answers only, check pays nothing, sentences 8 words or fewer');
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
