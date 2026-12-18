/* 2.0 TEST (run by tests/run.js): the Royal Road's sound (v2/app/royal/sound.js, plan docs/world-home/SOUND.md).
   Checks, in a real browser: every sound file is in the built site and decodes; nothing is made before his first tap; after it the
   sounds play and the hall ambience loops; the speaker button sits beside Sign out, turns sound off, and the choice is remembered
   after a reload; with "reduce motion" there is no sound until he turns it on; staff get no ambience; no page errors.
   Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');

/* counts what the page does with WebAudio, without changing it */
const SPY = () => { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; window.__snd = { ctx: 0, decoded: 0, started: 0, loops: 0 };
  window.AudioContext = class extends C { constructor(o) { super(o); __snd.ctx++; }
    decodeAudioData(b, ok, no) { return super.decodeAudioData(b, x => { __snd.decoded++; ok && ok(x); }, no); }
    createBufferSource() { const s = super.createBufferSource(), st = s.start.bind(s); s.start = (...a) => { __snd.started++; if (s.loop) __snd.loops++; return st(...a); }; return s; } }; };
const PAGE = '<!DOCTYPE html><html><body style="height:600px"><div class="me"><button type="button" class="quiet" id="out">Sign out</button></div>' +
  '<script type="module">import S from "/royal/sound.js"; window.S = S;</script></body></html>';

module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 Royal Road sound: ' + m);
  const src = fs.readFileSync(path.join(R, 'v2', 'app', 'royal', 'sound.js'), 'utf8'), files = [...new Set(src.match(/\/sounds\/[a-z0-9-]+\.(ogg|mp3)/g) || [])];
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2snd-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const missing = files.filter(f => !fs.existsSync(path.join(dist, f)));
  if (missing.length) bad('not in the built site: ' + missing.join(', ')); else out.oks.push('2.0 Royal Road sound: all ' + files.length + ' sound files are in the built site');
  let own = null; if (!browser) { own = await require('playwright').chromium.launch(); browser = own; }
  async function open(ctxOpts, storage) {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 }, ctxOpts)), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    await pg.addInitScript(SPY);
    if (storage) await pg.addInitScript(v => { try { localStorage.setItem('tl2.sound', v); } catch (e) {} }, storage);
    await pg.route('**/*', r => { const u = new URL(r.request().url());
      if (u.host !== 'v2.test') return r.abort();
      if (u.pathname === '/__sound.html') return r.fulfill({ contentType: 'text/html', body: PAGE });
      const f = path.join(dist, decodeURIComponent(u.pathname.slice(1)));
      if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ path: f }); return r.fulfill({ status: 404, body: '' }); });
    await pg.goto('http://v2.test/__sound.html'); await pg.waitForFunction(() => window.S, null, { timeout: 10000 });
    return { ctx, pg, errs };
  }
  const snd = pg => pg.evaluate(() => Object.assign({}, window.__snd));
  try {
    /* 1. a boy, sound on by default */
    let { ctx, pg, errs } = await open({});
    await pg.evaluate(() => { S.play('royal-door-open'); S.coin(0); S.ambience('hall'); });
    if ((await snd(pg)).ctx) bad('a sound was made before his first tap'); else out.oks.push('2.0 Royal Road sound: silent until his first tap');
    await pg.evaluate(() => S.button(document.querySelector('.me')));
    const first = await pg.evaluate(() => { const b = document.querySelector('.me button[data-sound]'); return b && b.nextElementSibling && b.nextElementSibling.id === 'out' && b.classList.contains('quiet') && b.getAttribute('aria-pressed'); });
    if (first !== 'true') bad('the speaker button is not a kit button just before Sign out, showing "on" (' + first + ')');
    await pg.mouse.click(600, 400);
    const want = files.length / 2 - 2;   /* every one-shot, and the one loop asked for (the hall); the garden and K-1 loops load when asked */
    try { await pg.waitForFunction(n => window.__snd.decoded >= n, want, { timeout: 20000 }); out.oks.push('2.0 Royal Road sound: every sound decodes after the first tap'); }
    catch (e) { bad('only ' + (await snd(pg)).decoded + ' of ' + want + ' sounds decoded'); }
    await pg.waitForFunction(() => window.__snd.loops >= 1, null, { timeout: 5000 }).catch(() => bad('the hall ambience did not start after his first tap'));
    const before = (await snd(pg)).started;
    await pg.evaluate(() => { S.play('royal-door-open'); S.coin(2); S.ting(1); S.doorPoint(4); S.step('marble'); S.step('gravel'); S.k1Stone(7); S.play('royal-garden-glow'); });
    const made = (await snd(pg)).started - before; if (made < 8) bad('only ' + made + ' of 8 sounds played'); else out.oks.push('2.0 Royal Road sound: the coins, doors, steps, garden and K-1 sounds play');
    await pg.click('.me button[data-sound]');
    const off = await pg.evaluate(() => [localStorage.getItem('tl2.sound'), document.querySelector('.me button[data-sound]').getAttribute('aria-pressed')]);
    const b2 = (await snd(pg)).started; await pg.evaluate(() => S.play('royal-door-open'));
    if (off[0] !== 'off' || off[1] !== 'false' || (await snd(pg)).started !== b2) bad('the speaker button did not turn sound off (' + off + ')');
    await pg.reload(); await pg.waitForFunction(() => window.S); await pg.mouse.click(600, 400); await pg.evaluate(() => S.play('royal-door-open'));
    if ((await snd(pg)).ctx) bad('sound came back after a reload though he turned it off'); else out.oks.push('2.0 Royal Road sound: the speaker button turns sound off and it is remembered on this computer');
    if (errs.length) bad('page errors: ' + errs.join(' | '));
    await ctx.close();
    /* 2. reduce motion: no sound until he turns it on */
    ({ ctx, pg, errs } = await open({ reducedMotion: 'reduce' }));
    await pg.evaluate(() => S.button(document.querySelector('.me'))); await pg.mouse.click(600, 400); await pg.evaluate(() => S.play('royal-door-open'));
    if ((await snd(pg)).ctx) bad('sound played with "reduce motion"');
    await pg.click('.me button[data-sound]'); await pg.waitForFunction(() => window.__snd.decoded >= 3, null, { timeout: 20000 }).catch(() => {});
    if (!(await snd(pg)).ctx) bad('with "reduce motion", the speaker button did not turn sound on'); else out.oks.push('2.0 Royal Road sound: with "reduce motion" there is no sound until he turns it on');
    if (errs.length) bad('page errors (reduce motion): ' + errs.join(' | '));
    await ctx.close();
    /* 3. staff: no ambience */
    ({ ctx, pg, errs } = await open({}));
    await pg.evaluate(() => { S.who('staff'); S.ambience('hall'); }); await pg.mouse.click(600, 400); await pg.waitForTimeout(1500);
    if ((await snd(pg)).loops) bad('staff got the hall ambience'); else out.oks.push('2.0 Royal Road sound: staff get no ambience');
    if (errs.length) bad('page errors (staff): ' + errs.join(' | '));
    await ctx.close();
  } catch (e) { bad('test crashed: ' + String(e).slice(0, 200)); }
  if (own) await own.close();
  return out;
};
if (require.main === module) module.exports().then(r => { r.oks.forEach(o => console.log('ok  ', o)); r.fails.forEach(f => console.log('FAIL', f)); process.exit(r.fails.length ? 1 : 0); });
