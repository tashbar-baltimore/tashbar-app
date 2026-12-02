/* MIDBAR DASH 3D (HoS 2026-12-01; docs/games/midbar-3d.md): the 3D Kriah runner in its own folder (web/games/midbar-3d/), built by
   tools/midbar-3d/build.js from tools/midbar-3d/src. Not on the boys' menus yet (the HoS chooses). Made-up boys only; no real names or codes.
   module.exports.source()   in Node, no browser:
     - every file is there (page, game, the learning engine, the Hebrew font, the three.js and font licences); the site build serves it with its kit
     - data.js and learn.js are IDENTICAL to web/games/midbar-dash/ (one learning engine, never two that drift apart)
     - the built game.js matches tools/midbar-3d/src (its fingerprint), so nobody edits the copy or forgets to build
     - nothing from an outside link, no browser storage, no money, no Divine Name, every English line 12 words or fewer
   module.exports.play()     a real browser (WebGL drawn by the processor): a pretend app page opens the game in a sealed frame (scripts only),
                             answers init and pictures like src/MidbarDash.html, and a made-up boy plays a level to the end:
     - it loads with no console errors; the title and the run show; a right door opens and he runs through
     - a wrong door: the answer is recorded ONCE (a miss), the How-to card shows, the door shuts, and he gets through only by the right door
     - every answer posts one KRI.DASH.* evidence row; progress saves post back (under 4,000 characters); the end screen and 'done' come
   module.exports()          both. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), GAME = path.join(ROOT, 'web', 'games', 'midbar-3d'), DASH = path.join(ROOT, 'web', 'games', 'midbar-dash'), SRC = path.join(ROOT, 'tools', 'midbar-3d', 'src');
const words = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;

function source() {
  const fails = [], oks = [], bad = (m) => fails.push('Midbar Dash 3D: ' + m);
  ['index.html', 'game.js', 'data.js', 'learn.js', 'vendor/frank-ruhl-libre-hebrew-700.woff2', 'vendor/frank-ruhl-libre-OFL.txt', 'vendor/three-LICENSE.txt'].forEach((f) => { if (!fs.existsSync(path.join(GAME, f))) bad(f + ' is missing (run node tools/midbar-3d/build.js)'); });
  if (fails.length) return { fails, oks };
  ['data.js', 'learn.js'].forEach((f) => { if (!fs.readFileSync(path.join(GAME, f)).equals(fs.readFileSync(path.join(DASH, f)))) bad(f + ' differs from web/games/midbar-dash/' + f + ': run node tools/midbar-3d/build.js (one learning engine for both games)'); });
  if (!fs.readFileSync(path.join(GAME, 'vendor', 'frank-ruhl-libre-hebrew-700.woff2')).equals(fs.readFileSync(path.join(DASH, 'vendor', 'frank-ruhl-libre-hebrew-700.woff2')))) bad('the Hebrew font differs from Midbar Dash\'s');
  if (!/MIT License/.test(fs.readFileSync(path.join(GAME, 'vendor', 'three-LICENSE.txt'), 'utf8'))) bad('vendor/three-LICENSE.txt must hold the three.js MIT licence');
  const game = fs.readFileSync(path.join(GAME, 'game.js'), 'utf8'), hash = require(path.join(ROOT, 'tools', 'midbar-3d', 'build.js')).srcHash(), m = /src:([0-9a-f]{16})/.exec(game.slice(0, 400));
  if (!m || m[1] !== hash) bad('web/games/midbar-3d/game.js is not built from the current tools/midbar-3d/src: run node tools/midbar-3d/build.js');
  if (!fs.readFileSync(path.join(GAME, 'index.html')).equals(fs.readFileSync(path.join(SRC, 'index.html')))) bad('index.html differs from tools/midbar-3d/src/index.html: run the build');
  const own = fs.readdirSync(SRC).map((f) => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n'), page = fs.readFileSync(path.join(GAME, 'index.html'), 'utf8');
  if (/(src|href)\s*=\s*["']?(https?:)?\/\//i.test(page) || /url\((["']?)(https?:)?\/\//i.test(page) || /\bfetch\(|XMLHttpRequest|importScripts|WebSocket/.test(own)) bad('the game loads nothing from an outside link (everything comes over postMessage)');
  if (/localStorage|sessionStorage|indexedDB|document\.cookie/.test(own)) bad('the game keeps nothing in the browser (the sealed frame has no storage)');
  if (/T\$|\$\d/.test(own.replace(/\$\{/g, ''))) bad('the game shows no money');
  if (/<button(?![^>]*class="tlk tlk-tile)/.test(own)) bad('buttons come only from the kit (TLK.main, quiet, tool, back) or kit tiles');
  const DIVINE = [/י[֑-ׇ]*ה[֑-ׇ]*ו[֑-ׇ]*ה/, /א[֑-ׇ]*ל[֑-ׇ]*ה[֑-ׇ]*י[֑-ׇ]*ם/, /ש[֑-ׇ]*ד[֑-ׇ]*י(?![א-ת])/];
  if (DIVINE.some((re) => re.test(own + page))) bad('the Divine Name appears in the game');
  const tm = /export const T = (\{[\s\S]*?\n\});/.exec(fs.readFileSync(path.join(SRC, 'main.js'), 'utf8'));
  if (!tm) bad('the English lines (export const T) are missing'); else { const T = vm.runInNewContext('(' + tm[1] + ')'); Object.keys(T).forEach((k) => { if (words(T[k]) > 12) bad('line ' + k + ' is ' + words(T[k]) + ' words'); }); oks.push('Midbar Dash 3D: ' + Object.keys(T).length + ' English lines, each 12 words or fewer'); }
  try { const F = require(path.join(ROOT, 'web', 'games', 'build-games.js')).files(); if (!F['midbar-3d/index.html'] || !F['midbar-3d/kit.js'] || /__V__/.test(F['midbar-3d/index.html'].toString())) bad('the site build of the game is incomplete'); }
  catch (e) { bad('the site build failed: ' + e.message); }
  if (!fails.length) oks.push('Midbar Dash 3D: files, licences and font in place; data.js and learn.js identical to Midbar Dash; game.js built from the current source; nothing from outside, no storage, no money, kit buttons only');
  return { fails, oks };
}

/* the pretend app page: the same jobs as src/MidbarDash.html (a sealed frame; init, pictures, saves, evidence, voice lines) */
const HOST = `<!doctype html><html><body style="margin:0"><iframe id="f" title="Midbar Dash 3D" sandbox="allow-scripts" style="border:0;width:100vw;height:100vh;display:block"></iframe><script>
  var F = document.getElementById('f'), got = window.got = { saves: [], ev: [], done: [], ready: 0, close: 0, fail: [], pics: 0, clips: [] };
  function send(m) { m.dash = 1; F.contentWindow.postMessage(m, '*', m.buf ? [m.buf] : undefined); }
  window.addEventListener('message', function (e) { if (e.source !== F.contentWindow) return; var d = e.data; if (!d || d.dash !== 1) return;
    if (d.t === 'hello') send({ t: 'init', p: window.BOY, test: true, sound: false, reduce: false, focus: false, grade: '3', mastered: [] });
    else if (d.t === 'pics') d.names.forEach(function (n) { got.pics++; fetch('/pics/' + n + '.webp').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) { send({ t: 'pic', name: n, buf: b }); }, function () { send({ t: 'pic', name: n, buf: null }); }); });
    else if (d.t === 'clips') d.names.forEach(function (n) { got.clips.push(n); send({ t: 'clip', name: n, buf: null }); });
    else if (d.t === 'save') got.saves.push(JSON.stringify(d.p).length);
    else if (d.t === 'ev') got.ev.push(d);
    else if (d.t === 'done') got.done.push(d);
    else if (d.t === 'ready') got.ready++;
    else if (d.t === 'close') got.close++;
    else if (d.t === 'fail') got.fail.push(d.why);
    else if (d.t === 'say') send({ t: 'spoke', id: d.id }); });
  F.src = '/games/midbar-3d/index.html';
</script></body></html>`;
async function play(browserIn) {
  const fails = [], oks = [], bad = (m) => fails.push('Midbar Dash 3D (browser): ' + m);
  const { chromium } = require('playwright'), F = require(path.join(ROOT, 'web', 'games', 'build-games.js')).files();
  const browser = browserIn || await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await browser.newContext({ viewport: { width: 640, height: 360 } }), pg = await ctx.newPage(), errs = [];
  const TYPES = { html: 'text/html', js: 'text/javascript', woff2: 'font/woff2', json: 'application/json', txt: 'text/plain', webp: 'image/webp' };
  await pg.route('http://m3d.test/**', (r) => { const u = new URL(r.request().url()), p = u.pathname;
    if (p === '/') return r.fulfill({ body: HOST, contentType: 'text/html' });
    let m = /^\/games\/(.+)$/.exec(p); if (m && F[m[1]]) return r.fulfill({ body: F[m[1]], contentType: TYPES[m[1].split('.').pop()] || 'application/octet-stream' });
    m = /^\/pics\/(dash-[a-z0-9-]+\.webp)$/.exec(p); const f = m && path.join(ROOT, 'art', 'pics', m[1]); if (f && fs.existsSync(f)) return r.fulfill({ body: fs.readFileSync(f), contentType: 'image/webp' });
    return r.fulfill({ status: 404, body: '' }); });
  pg.on('console', (msg) => { if (msg.type() === 'error') errs.push(msg.text()); }); pg.on('pageerror', (e) => errs.push(String(e)));
  /* a made-up boy who has found his starting spot (placement done) */
  await pg.addInitScript(() => { window.BOY = { v: 1, pl: 1, rn: 'ari', r0: 'ari', lv: {} }; });
  try {
    await pg.goto('http://m3d.test/');
    await pg.waitForFunction(() => window.got && window.got.ready > 0, null, { timeout: 90000 }).catch(() => bad('the game did not say it was ready within 90 s'));
    const fr = pg.frames().find((f) => /midbar-3d/.test(f.url()));
    if (!fr) { bad('the game frame is missing'); return { fails, oks }; }
    const sandbox = await pg.evaluate(() => document.getElementById('f').getAttribute('sandbox')); if (sandbox !== 'allow-scripts') bad('the frame must be sealed (sandbox allow-scripts only)');
    const t0 = await fr.evaluate(() => ({ screen: MD3.screen(), gl: !!document.querySelector('#stage canvas'), play: !!document.querySelector('[data-m3="play"].tlk-main'), stand: MD3.S.stand }));
    if (t0.screen !== 'title' || !t0.gl || !t0.play || t0.stand) bad('the title (3D scene, a kit Play button, talking to the app) did not show: ' + JSON.stringify(t0));
    await fr.evaluate(() => { MD3.quality(0); MD3.fixed(true, 12); MD3.auto(true, 'RWRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR'); });
    await fr.click('[data-m3="play"]');
    for (let i = 0; i < 40; i++) { const s = await fr.evaluate(() => MD3.screen()); if (s === 'run') break; if (s === 'story') await fr.click('[data-m3="story"]'); else if (s === 'how') await fr.click('[data-m3="howgo"]'); else if (s === 'meet') await fr.click('[data-m3="next"]'); await pg.waitForTimeout(250); }
    if (await fr.evaluate(() => MD3.screen()) !== 'run') bad('Play, the story and the meet cards did not lead to the run');
    await fr.waitForFunction(() => MD3.screen() === 'end', null, { timeout: 420000, polling: 500 }).catch(() => bad('the level did not reach the end screen within 7 minutes'));
    await pg.waitForTimeout(600);
    const o = await fr.evaluate(() => ({ log: MD3.log, end: MD3.screen(), next: !!document.querySelector('[data-m3="play"].tlk-main'), again: !!document.querySelector('[data-m3="again"]'), stars: document.querySelector('.m3-card') && document.querySelector('.m3-card').textContent }));
    const got = await pg.evaluate(() => window.got), answers = o.log.filter((x) => x.k === 'answer'), wrong = answers.filter((x) => !x.ok);
    if (answers.length < 8) bad('a full run should pass at least 8 gates (got ' + answers.length + ')');
    if (wrong.length !== 1) bad('the one wrong door should be recorded exactly once (got ' + wrong.length + ' misses)');
    else { const w = wrong[0], after = o.log.slice(o.log.indexOf(w) + 1), shut = after.find((x) => x.k === 'shut'), how = after.find((x) => x.k === 'howto'), thr = after.find((x) => x.k === 'through'), nextAns = after.find((x) => x.k === 'answer');
      if (!shut || !shut.shut || shut.cleared) bad('after a wrong door he must fall, the door must shut, and the wall must still block him (' + JSON.stringify(shut) + ')');
      if (!how || how.item !== w.item) bad('the How-to card must show after a wrong door');
      if (!thr || thr.item !== w.item || (nextAns && o.log.indexOf(nextAns) < o.log.indexOf(thr))) bad('he must get through that wall only by its right door, with no second answer recorded'); }
    const evN = got.ev.filter((e) => /^KRI\.DASH\.W[1-6]\.[a-z0-9.]+$/.test(e.skill)).length, helped = answers.filter((x) => x.helped).length;
    if (evN !== answers.length - helped || got.ev.length !== evN) bad('every answer posts one KRI.DASH evidence row (answers ' + answers.length + ', helped ' + helped + ', rows ' + got.ev.length + ')');
    if (got.ev.filter((e) => e.ok === false).length !== 1) bad('the evidence must hold exactly one miss');
    if (!got.saves.length || got.saves.some((n) => n > 4000)) bad('progress must be saved back to the app, each save under 4,000 characters (got ' + JSON.stringify(got.saves.slice(-3)) + ')');
    if (got.done.length !== 1 || !o.next || !o.again || o.end !== 'end') bad('the end screen (kit Next and Again) and one done message must come (' + JSON.stringify({ done: got.done.length, end: o.end }) + ')');
    if (!got.pics) bad('the game must ask the app for its library pictures');
    /* the rebbe's recorded letter names: a world whose recordings are in asks the app for every clip it needs, once each (2026-12-02: the 3D game had never asked) */
    { const D0 = require(path.join(ROOT, 'web', 'games', 'midbar-dash', 'data.js')), need = D0.clipsReady && D0.clipsReady.W1 ? D0.clipsFor('W1') : [];
      const miss = need.filter((n) => got.clips.indexOf(n) < 0), dup = got.clips.filter((n, i) => got.clips.indexOf(n) !== i);
      if (miss.length || dup.length) bad('World 1 is ready, so the game must ask the app for each of its ' + need.length + ' clips once (missing ' + miss.slice(0, 5).join(' ') + (dup.length ? '; asked twice ' + dup.slice(0, 3).join(' ') : '') + ')'); }
    const realErrs = errs.filter((e) => !/GL Driver Message|GPU stall|WebGL-/.test(e)); realErrs.slice(0, 5).forEach((e) => bad('console error: ' + e.slice(0, 200)));
    /* HIS CAMP between runs (round 3): from the end screen he opens his camp, spends light he earned on the campfire (saved), and Go run! starts a run */
    let campOk = '';
    try {
      const saves0 = (await pg.evaluate(() => window.got.saves.length));
      await fr.evaluate(() => { MD3.S.p.lt = (MD3.S.p.lt || 0) + 100; MD3.auto(false); MD3.fixed(true, 1); });
      await fr.click('[data-m3="camp"]');
      await fr.waitForFunction(() => MD3.CAMP, null, { timeout: 90000, polling: 300 });
      const left0 = await fr.evaluate(() => MD3.lightLeft()), kitOnly = await fr.evaluate(() => [].slice.call(document.querySelectorAll('#campui button')).every((b) => /\btlk\b/.test(b.className)));
      if (!kitOnly) bad('every button in his camp must come from the kit');
      await fr.evaluate(() => MD3.CAMP.debug.openCard('campfire')); await fr.click('.mc-yes');
      const c = await fr.evaluate(() => ({ code: MD3.campCode(), left: MD3.lightLeft(), built: MD3.CAMP.getState().built, log: MD3.log.filter((x) => x.k === 'build') }));
      const saves1 = await pg.evaluate(() => window.got.saves.length);
      if (c.code[0] !== '1' || c.built.campfire !== 1 || !c.log.length || left0 - c.left !== c.log[0].cost || saves1 <= saves0) bad('building the campfire must spend his light once and save it (' + JSON.stringify({ left0, c, saves0, saves1 }) + ')');
      /* round 4: in his camp he buys a camel glow with light (worn at once, saved); Zeidy's scroll shows his badges */
      await fr.click('[data-m3="camel"]'); const lb = await fr.evaluate(() => MD3.lightLeft()); await fr.click('[data-m3="tz"][data-id="c1"]');
      const tz = await fr.evaluate(() => ({ tb: MD3.S.p.tb, eq: MD3.S.p.eq, left: MD3.lightLeft(), camp: MD3.CAMP.getState().light, kit: [].slice.call(document.querySelectorAll('#camel button')).every((b) => /\btlk\b/.test(b.className)) }));
      if (tz.tb !== 'c1' || !tz.eq || tz.eq.c !== 'c1' || lb - tz.left !== 30 || tz.camp !== tz.left || !tz.kit) bad('buying the camel glow must spend 30 light once, wear it and show the new light in his camp (' + JSON.stringify(tz) + ')');
      await fr.click('[data-m3="camelx"]');
      await fr.click('.mc-leave');
      const s = await fr.waitForFunction(() => !MD3.CAMP && ['story', 'meet', 'how', 'run'].indexOf(MD3.screen()) >= 0 && MD3.screen(), null, { timeout: 30000, polling: 300 }).then((h) => h.jsonValue(), () => '');
      const sc = await fr.evaluate(() => { MD3.scroll(); return { scr: MD3.screen(), b: MD3.badges(), n: document.querySelectorAll('.m3-scroll .tlk-pill').length }; });
      if (sc.scr !== 'scroll' || sc.b.indexOf('s1') < 0 || !sc.n) bad("Zeidy's scroll must list the sounds he read and his First sound badge (" + JSON.stringify(sc) + ')');
      if (!s) bad('Go run! in his camp must start a run'); else campOk = 'bought a camel glow (30 light, worn, saved); Zeidy\'s scroll shows ' + sc.n + ' sounds and ' + sc.b.length + ' badges; ' + 'built the campfire for ' + c.log[0].cost + ' light, saved, then Go run! went to ' + s;
    } catch (e) { bad('his camp: ' + String(e && e.message || e).slice(0, 200)); }
    /* THE BIG MOMENTS: each one starts and finishes; inside it the one wrong pick is counted once and only the right pick lets him on */
    const toRun = async (lid) => { await fr.evaluate((l) => MD3.startLevel(l), lid); for (let i = 0; i < 80; i++) { const s = await fr.evaluate(() => MD3.screen()); if (s === 'run') return true; if (s === 'story') await fr.click('[data-m3="story"]'); else if (s === 'how') await fr.click('[data-m3="howgo"]'); else if (s === 'meet') await fr.evaluate(() => MD3.meetNext()); await pg.waitForTimeout(150); } return false; };
    const MOMENTS = [['W1.1', 'storm'], ['W2.1', 'chase'], ['W3.1', 'collapse'], ['W4.1', 'slide'], ['W5.1', 'leap'], ['W6.1', 'night']], seen = [];
    for (const [lid, kind] of MOMENTS) {
      await fr.evaluate((k) => { MD3.log.length = 0; MD3.moment(k); MD3.auto(false); }, kind);
      if (!(await toRun(lid))) { bad('the ' + kind + ' level ' + lid + ' did not start'); continue; }
      await fr.evaluate(() => { MD3.auto(true, 'RWRRRRRRRRRRRRRRRRRRRRRR'); MD3.fixed(true, 12); });
      const ok = await fr.waitForFunction((k) => MD3.log.some((x) => x.k === 'moment' && x.kind === k && x.ev === 'end'), kind, { timeout: 240000, polling: 400 }).then(() => true, () => false);
      const L = await fr.evaluate(() => MD3.log.slice()), st = L.find((x) => x.k === 'moment' && x.ev === 'start');
      if (!st || st.kind !== kind) { bad('the ' + kind + ' moment did not start in ' + lid); continue; }
      if (!ok) { bad('the ' + kind + ' moment did not finish in ' + lid + ' (' + JSON.stringify(L.slice(-4)) + ')'); continue; }
      const ans = L.filter((x) => x.k === 'answer'), wr = ans.filter((x) => !x.ok);
      if (wr.length !== 1) bad('in the ' + kind + ' moment the one wrong pick must be recorded once (got ' + wr.length + ')');
      else { const after = L.slice(L.indexOf(wr[0]) + 1), thr = after.find((x) => x.k === 'through'), how = after.find((x) => x.k === 'howto');
        if (!thr || thr.item !== wr[0].item) bad('in the ' + kind + ' moment he must get on only by the right pick after a miss');
        if (!how) bad('in the ' + kind + ' moment the How-to card must show after a miss'); }
      seen.push(kind);
    }
    /* THE FINALES at the end of a world: the Great Gate (W1-3), the lantern (W4), the water jars (W5), everyone home (W6) */
    const FIN = [['W1.1', 'gate'], ['W2.1', 'gate'], ['W3.1', 'gate'], ['W4.1', 'lantern'], ['W5.1', 'water'], ['W6.1', 'camp']], fins = [];
    for (const [lid, kind] of FIN) {
      await fr.evaluate(() => { MD3.log.length = 0; MD3.moment(''); MD3.auto(false); });
      if (!(await toRun(lid))) { bad('the finale level ' + lid + ' did not start'); continue; }
      await fr.evaluate(() => { MD3.auto(true, 'RRRRRRRRRRRR'); MD3.fixed(true, 12); });
      await fr.waitForFunction(() => MD3.RC && MD3.RC.n >= 1, null, { timeout: 120000, polling: 300 }).catch(() => {});
      await fr.evaluate(() => MD3.finale());
      const ok = await fr.waitForFunction(() => MD3.screen() === 'end', null, { timeout: 120000, polling: 400 }).then(() => true, () => false);
      const L = await fr.evaluate(() => MD3.log.slice()), a = L.find((x) => x.k === 'finale' && x.ev === 'start'), b = L.find((x) => x.k === 'finale' && x.ev === 'end');
      if (!a || a.kind !== kind || !b || !ok) bad('the ' + kind + ' finale in ' + lid + ' did not play to the end screen (' + JSON.stringify(L.filter((x) => x.k === 'finale')) + ')'); else fins.push(lid + ' ' + kind);
    }
    const realErrs2 = errs.filter((e) => !/GL Driver Message|GPU stall|WebGL-/.test(e)); if (realErrs2.length > realErrs.length) realErrs2.slice(realErrs.length, realErrs.length + 5).forEach((e) => bad('console error: ' + e.slice(0, 200)));
    if (!fails.length && campOk) oks.push('Midbar Dash 3D: his camp opened from the end screen (kit buttons only); ' + campOk);
    if (!fails.length) oks.push('Midbar Dash 3D: every big moment started and finished with one wrong pick counted once (' + seen.join(', ') + '); every finale played to the end screen (' + fins.join(', ') + ')');
    if (!fails.length) oks.push('Midbar Dash 3D: a made-up boy played W1 to the end in the sealed frame (' + answers.length + ' gates): right doors open, the one wrong door counted once with the How-to card, the door shut and only the right door let him through; ' + evN + ' KRI.DASH rows, ' + got.saves.length + ' saves, no console errors');
  } catch (e) { bad('crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  await ctx.close(); if (!browserIn) await browser.close();
  return { fails, oks };
}
module.exports = async function (browser) { const a = source(); if (a.fails.length) return a; const b = await play(browser); return { fails: a.fails.concat(b.fails), oks: a.oks.concat(b.oks) }; };
module.exports.source = source;
module.exports.play = play;
