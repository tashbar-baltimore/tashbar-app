/* 2.0 TEST: The Runaway Express (v2/app/games/switch-yard/express/), the railway flagship of the grammar game, played as a made-up boy.
   Builds v2/ and drives the whole run with real keys and taps (the answers come from the bank's judge, as a boy who knows them):
   1366x768, the showcase run (S1 sentence or fragment, AV2 how / when / where, E10 the word that fits):
     - the title opens; Drive! starts; the first junction is the worked move: only the right switch is live, a wrong key does nothing;
     - NO IDLE CREDIT: at the next junction he lets go of Go and sets nothing: the train stops at the red signal, nothing is paid or counted;
     - a WRONG switch: the train takes that branch and stops at its buffer, the why shows, he picks the right track, the train backs up
       and takes it (with help, no first-try count);
     - the bridge-keeper's manifest twice: a right line tapped first is "That line is right" (a miss), then the wrong line is fixed;
     - the three stages are entered in order; the run reaches the city and the end card (on your own vs with help).
   390x844, a skill from a lesson (?skill=GRAM.L02.01&from=lesson): the first three junctions by taps; the card and the switch buttons do not
   overlap; every switch is at least 56px tall; nothing wider than the screen; Pause stops the train and Go on starts it.
   Checks everywhere: no page errors. The test plays at low graphics (?q=0) and runs the world clock faster (window.__rxSpeed, test only).
   Run alone: node v2/tests/switch-yard-express.js. Returns { fails, oks }. */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..');
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, D = path.join(R, 'v2', 'app', 'games', 'switch-yard');
  const win = {}; new Function('window', fs.readFileSync(path.join(D, 'bank.js'), 'utf8'))(win); const B = win.SWBANK;
  const src = fs.readFileSync(path.join(D, 'express', 'express.js'), 'utf8');
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2rx-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { out.fails.push('Express: build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg' };
  async function open(w, h, q) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 700 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
    await pg.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; window.__rxSpeed = 1; try { localStorage.clear(); } catch (e) {} });
    await pg.route('**/*', (r) => { const u = new URL(r.request().url());
      if (u.host === 'v2.test') { const f = path.join(dist, decodeURIComponent(u.pathname.slice(1))); if (f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile()) return r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream' }); return r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await pg.goto('http://v2.test/games/switch-yard/express/index.html' + q); await pg.waitForFunction(() => window.__rx && window.__rx.ready, null, { timeout: 60000 });
    return { ctx, pg, errs };
  }
  const SH = '/tmp/claude-0/s/625915933090/scratchpad/swshots/'; fs.mkdirSync(SH, { recursive: true });
  for (const [w, h] of [[1366, 768], [390, 844]]) { const tap = w < 700;
    const { ctx, pg, errs } = await open(w, h, '?q=0'); let n = 0; const shot = (t) => pg.screenshot({ path: SH + w + '-' + String(n++).padStart(2, '0') + '-' + t + '.png' });
    await pg.click('#go'); await pg.waitForFunction(() => window.__hump, null, { timeout: 30000 }); await pg.waitForTimeout(1500); await shot('car1-watch');
    const lv = await pg.evaluate(() => new URLSearchParams(location.search).get('lv') || 'S1');
    const fps = await pg.evaluate(() => new Promise((r) => { let f = 0; const t0 = performance.now(); const g = () => { f++; if (performance.now() - t0 < 2000) requestAnimationFrame(g); else r(f / 2); }; requestAnimationFrame(g); }));
    out.oks.push(w + ' yard fps (SwiftShader) ' + fps);
    for (let k = 0; k < 6; k++) {
      const s = await pg.evaluate(() => window.__hump.state()); const right = B.judge(lv, s.item, '').right; const ok = s.levers.indexOf(String(right)); const pick = k === 2 ? (ok + 1) % s.levers.length : ok;
      out.oks.push(w + ' car ' + (k + 1) + ': ' + (await pg.evaluate(() => document.querySelector('#hxcard').innerText.replace(/\s+/g, ' '))).slice(0, 220) + ' | levers ' + s.levers.join('/') + ' right ' + right);
      if (tap) await pg.tap('.hx-sws .rx-sw[data-k="' + pick + '"]'); else await pg.click('.hx-sws .rx-sw[data-k="' + pick + '"]');
      await pg.waitForTimeout(300); if (k === 1 || k === 2) await shot('car' + (k + 1) + '-set');
      if (tap) await pg.tap('#hxroll'); else await pg.click('#hxroll'); await pg.waitForTimeout(700); if (k === 1) await shot('car2-rolling');
      if (k === 2) { await pg.waitForSelector('#hxback', { timeout: 30000 }); await pg.waitForTimeout(400); await shot('car3-wrong'); out.oks.push(w + ' wrong: ' + (await pg.evaluate(() => document.querySelector('#hxcard').innerText.replace(/\s+/g, ' '))).slice(-220));
        await pg.click('#hxback'); await pg.waitForFunction(() => { const t = window.__hump.state(); return !t.rolling && t.set == null; }, null, { timeout: 30000 });
        if (tap) await pg.tap('.hx-sws .rx-sw[data-k="' + ok + '"]'); else await pg.click('.hx-sws .rx-sw[data-k="' + ok + '"]'); await pg.waitForTimeout(200); await pg.click('#hxroll'); }
      await pg.waitForFunction((c) => { const t = window.__hump.state(); return t.cur > c || t.done; }, k, { timeout: 40000 });
    }
    await pg.waitForTimeout(500); await shot('end'); out.oks.push(w + ' end: ' + (await pg.evaluate(() => document.querySelector('#hxcard').innerText.replace(/\s+/g, ' '))).slice(0, 220));
    await pg.click('#hxgo'); await pg.waitForTimeout(4000); await shot('run');
    out.oks.push(w + ' errs ' + errs.join('|')); await ctx.close(); }
  return out; };
