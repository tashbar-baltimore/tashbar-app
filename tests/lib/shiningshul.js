/* THE SHINING SHUL (how to daven, docs/games/shining-shul-design.md): the shul game in its own folder (web/games/shining-shul/),
   built by tools/shining-shul/build.js from tools/shining-shul/src. Not on the boys' menus yet (the HoS picks its door). Made-up boys only.
   module.exports.source()   in Node, no browser:
     - every file is there; learn.js is IDENTICAL to web/games/midbar-dash/learn.js (one memory engine); data.js is the pack in tools/shining-shul
     - game.js is built from the current source (its fingerprint); index.html is the source's
     - nothing from outside, no browser storage, no money, kit buttons only, no Divine Name, every English line 12 words or fewer
     - the morning pack: every choice has a right action and two different wrong ones; every bracha opens with the bracha words (ה׳ only);
       the engine loads it, a full morning saves under 4,000 characters and loads back
   module.exports.play()     a real browser: a pretend app opens the game in a sealed frame and a made-up boy plays Morning 1 to the end:
     - a wrong choice is recorded ONCE, holds him with How to do it, is shut, and doing nothing never passes a moment
     - the practice Amen glows and is not recorded; Amen in the middle, or no Amen, is a miss that holds him
     - davening starts only with ten; the big moment (the window) plays; evidence rows DAV.SHUL.W1.*; saves; the end screen; no console errors
   module.exports()          both. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), GAME = path.join(ROOT, 'web', 'games', 'shining-shul'), DASH = path.join(ROOT, 'web', 'games', 'midbar-dash'), TOOL = path.join(ROOT, 'tools', 'shining-shul'), SRC = path.join(TOOL, 'src');
const words = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;
const DIVINE = [/י[֑-ׇ]*ה[֑-ׇ]*ו[֑-ׇ]*ה/, /א[֑-ׇ]*ל[֑-ׇ]*ה[֑-ׇ]*י[֑-ׇ]*ם/, /ש[֑-ׇ]*ד[֑-ׇ]*י(?![א-ת])/, /א[֑-ׇ]*ל[֑-ׇ]*ה[֑-ׇ]*י[֑-ׇ]*נ[֑-ׇ]*ו/];

function source() {
  const fails = [], oks = [], bad = (m) => fails.push('The Shining Shul: ' + m);
  ['index.html', 'game.js', 'data.js', 'learn.js', 'vendor/frank-ruhl-libre-hebrew-700.woff2', 'vendor/frank-ruhl-libre-OFL.txt', 'vendor/three-LICENSE.txt'].forEach((f) => { if (!fs.existsSync(path.join(GAME, f))) bad(f + ' is missing (run node tools/shining-shul/build.js)'); });
  if (fails.length) return { fails, oks };
  if (!fs.readFileSync(path.join(GAME, 'learn.js')).equals(fs.readFileSync(path.join(DASH, 'learn.js')))) bad('learn.js differs from web/games/midbar-dash/learn.js: run the build (one memory engine)');
  if (!fs.readFileSync(path.join(GAME, 'data.js')).equals(fs.readFileSync(path.join(TOOL, 'data.js')))) bad('data.js differs from tools/shining-shul/data.js: run the build');
  if (!fs.readFileSync(path.join(GAME, 'index.html')).equals(fs.readFileSync(path.join(SRC, 'index.html')))) bad('index.html differs from tools/shining-shul/src/index.html: run the build');
  if (!/MIT License/.test(fs.readFileSync(path.join(GAME, 'vendor', 'three-LICENSE.txt'), 'utf8'))) bad('vendor/three-LICENSE.txt must hold the three.js MIT licence');
  const game = fs.readFileSync(path.join(GAME, 'game.js'), 'utf8'), m = /src:([0-9a-f]{16})/.exec(game.slice(0, 400));
  if (!m || m[1] !== require(path.join(TOOL, 'build.js')).srcHash()) bad('web/games/shining-shul/game.js is not built from the current source: run node tools/shining-shul/build.js');
  const own = fs.readdirSync(SRC).map((f) => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n') + fs.readFileSync(path.join(TOOL, 'data.js'), 'utf8'), page = fs.readFileSync(path.join(GAME, 'index.html'), 'utf8');
  if (/(src|href)\s*=\s*["']?(https?:)?\/\//i.test(page) || /url\((["']?)(https?:)?\/\//i.test(page) || /\bfetch\(|XMLHttpRequest|importScripts|WebSocket/.test(own)) bad('the game loads nothing from an outside link');
  if (/localStorage|sessionStorage|indexedDB|document\.cookie/.test(own)) bad('the game keeps nothing in the browser');
  if (/T\$|\$\d/.test(own.replace(/\$\{/g, ''))) bad('the game shows no money');
  if (/<button/.test(own)) bad('buttons come only from the kit (TLK.main, quiet, tool)');
  if (DIVINE.some((re) => re.test(own + page))) bad('the Divine Name appears in the game');
  const tm = /export const T = (\{[\s\S]*?\n\});/.exec(fs.readFileSync(path.join(SRC, 'main.js'), 'utf8'));
  if (!tm) bad('the English lines (export const T) are missing'); else { const T = vm.runInNewContext('(' + tm[1] + ')'); Object.keys(T).forEach((k) => { if (words(T[k]) > 12) bad('line ' + k + ' is ' + words(T[k]) + ' words'); }); oks.push('The Shining Shul: ' + Object.keys(T).length + ' English lines, each 12 words or fewer'); }
  /* the line pack and the memory engine */
  const sb = { window: {} }; sb.window.window = sb.window; vm.createContext(sb);
  vm.runInContext(fs.readFileSync(path.join(TOOL, 'data.js'), 'utf8'), sb, { filename: 'data.js' }); vm.runInContext('var window = this.window;' + fs.readFileSync(path.join(DASH, 'learn.js'), 'utf8').replace(/typeof window !== 'undefined' \? window : this/, 'window'), sb, { filename: 'learn.js' });
  const D = sb.window.MD_DATA, LE = sb.window.MD_LEARN;
  /* the morning pack: every choice has a right action and two different wrong ones; every English line 12 words or fewer; the brachos */
  D.worlds.forEach((w) => w.levels.forEach((l) => l.beats.forEach((bt, i) => {
    ['say', 'ask', 'how', 'yes'].forEach((k) => { if (bt[k] && words(bt[k]) > 12) bad(l.id + ' beat ' + i + ' ' + k + ' is ' + words(bt[k]) + ' words'); });
    if (bt.kind === 'choice') { const all = [bt.right[1]].concat(bt.wrong.map((x) => x[1])); if (bt.wrong.length !== 2 || new Set(all).size !== 3) bad(bt.id + ' needs a right action and two different wrong ones');
      if (!bt.how || !bt.yes) bad(bt.id + ' needs How to do it and a yes line'); all.forEach((x) => { if (words(x) > 12) bad(bt.id + ' choice over 12 words'); }); }
    if (bt.kind === 'amen' && (bt.he.indexOf(D.open) !== 0 || !/ה׳/.test(bt.he) || bt.he.split(' ').length < 8)) bad((bt.id || i) + ': a bracha must open with the bracha words (ה׳ only)');
  })));
  [D.heart, D.amen].forEach((o) => Object.values(o).forEach((x) => { if (words(x) > 12) bad('line over 12 words: ' + x); }));
  if (!D.count || D.count.split(' ').length !== 10) bad('the gabbai counts with a pasuk of ten words (never by number)');
  if (Object.keys(D.items).length !== 11) bad('World 1 has 11 recorded moments, found ' + Object.keys(D.items).length);
  D.worlds.forEach((w) => w.levels.forEach((l) => { const P = LE.fresh(), now = Date.now(); l.items.forEach((i) => { LE.meet(P, i, now); LE.wrong(P, i, now); LE.right(P, i, now); }); P.lv[l.id] = 2;
    const s = JSON.stringify(LE.pack(P)); if (s.length > 4000) bad(l.id + ' save is ' + s.length + ' characters'); const Q = LE.load(JSON.parse(s)); if (Object.keys(Q.it).length !== l.items.length) bad(l.id + ' save lost an item'); }));
  try { const F = require(path.join(ROOT, 'web', 'games', 'build-games.js')).files(); if (!F['shining-shul/index.html'] || !F['shining-shul/kit.js'] || /__V__/.test(F['shining-shul/index.html'].toString())) bad('the site build of the game is incomplete'); }
  catch (e) { bad('the site build failed: ' + e.message); }
  if (!fails.length) oks.push('The Shining Shul: files and licences in place; learn.js identical to Midbar Dash; game.js built from the current source; nothing from outside, no storage, no money, kit buttons only, no Divine Name; ' + Object.keys(D.items).length + ' recorded moments with fair choices; saves load back');
  return { fails, oks };
}


const HOST = `<!doctype html><html><body style="margin:0"><iframe id="f" title="The Shining Shul" sandbox="allow-scripts" style="border:0;width:100vw;height:100vh;display:block"></iframe><script>
  var F = document.getElementById('f'), got = window.got = { saves: [], ev: [], done: [], ready: 0, close: 0, fail: [], clips: 0 };
  function send(m) { m.dash = 1; F.contentWindow.postMessage(m, '*', m.buf ? [m.buf] : undefined); }
  window.addEventListener('message', function (e) { if (e.source !== F.contentWindow) return; var d = e.data; if (!d || d.dash !== 1) return;
    if (d.t === 'hello') send({ t: 'init', p: { v: 1, lv: {} }, test: true, sound: false, reduce: false, focus: false });
    else if (d.t === 'pics') d.names.forEach(function (n) { send({ t: 'pic', name: n, buf: null }); });
    else if (d.t === 'clips') { got.clips += d.names.length; d.names.forEach(function (n) { send({ t: 'clip', name: n, buf: null }); }); }
    else if (d.t === 'save') got.saves.push(JSON.stringify(d.p).length);
    else if (d.t === 'ev') got.ev.push(d); else if (d.t === 'done') got.done.push(d); else if (d.t === 'ready') got.ready++;
    else if (d.t === 'close') got.close++; else if (d.t === 'fail') got.fail.push(d.why); else if (d.t === 'say') send({ t: 'spoke', id: d.id }); });
  F.src = '/games/shining-shul/index.html';
</script></body></html>`;
async function play(browserIn) {
  const fails = [], oks = [], bad = (m) => fails.push('The Shining Shul (browser): ' + m);
  const { chromium } = require('playwright'), F = require(path.join(ROOT, 'web', 'games', 'build-games.js')).files();
  const browser = browserIn || await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await browser.newContext({ viewport: { width: 640, height: 360 } }), pg = await ctx.newPage(), errs = [];
  const TYPES = { html: 'text/html', js: 'text/javascript', woff2: 'font/woff2', json: 'application/json', txt: 'text/plain' };
  await pg.route('http://ss.test/**', (r) => { const p = new URL(r.request().url()).pathname;
    if (p === '/') return r.fulfill({ body: HOST, contentType: 'text/html' });
    const m = /^\/games\/(.+)$/.exec(p); if (m && F[m[1]]) return r.fulfill({ body: F[m[1]], contentType: TYPES[m[1].split('.').pop()] || 'application/octet-stream' });
    return r.fulfill({ status: 404, body: '' }); });
  pg.on('console', (msg) => { if (msg.type() === 'error') errs.push(msg.text()); }); pg.on('pageerror', (e) => errs.push(String(e)));
  try {
    await pg.goto('http://ss.test/');
    await pg.waitForFunction(() => window.got && window.got.ready > 0, null, { timeout: 90000 }).catch(() => bad('the game did not say it was ready within 90 s'));
    const fr = pg.frames().find((f) => /shining-shul/.test(f.url())); if (!fr) { bad('the game frame is missing'); return { fails, oks }; }
    if (await pg.evaluate(() => document.getElementById('f').getAttribute('sandbox')) !== 'allow-scripts') bad('the frame must be sealed (sandbox allow-scripts only)');
    if ((await pg.evaluate(() => window.got.clips)) !== 6) bad('the game should ask the app for the six bracha clips');
    await fr.evaluate(() => { window.SS.fixed(true, 1 / 30); window.SS.hold(true); });
    const steps = (n) => fr.evaluate((n) => window.SS.steps(n), n), until = async (fn, n, what) => { for (let i = 0; i < n; i++) { if (await fr.evaluate(fn)) return true; await steps(15); } bad(what); return false; };
    if (!(await fr.$('[data-ss="go"].tlk'))) bad('the title has no kit Start button');
    await fr.click('[data-ss="go"]'); if (!(await fr.$('[data-ss="begin"].tlk'))) bad('the story card did not show');
    await fr.click('[data-ss="begin"]');
    if (!(await fr.$('#strip .ss-cur'))) bad('the "You are here" strip does not show the current part');
    /* the door: a wrong choice is recorded once, holds him with How to do it, and is shut */
    await until(() => window.SS.P.ph === 'ask', 60, 'the first moment (the door) never asked');
    const wk = await fr.evaluate(() => window.SS.P.order.findIndex((x) => x.k !== 'r'));
    await fr.evaluate((k) => window.SS.pick(k), wk);
    if (!(await fr.$('#howto [data-ss="again"].tlk'))) bad('a wrong choice did not show How to do it with a kit Try again');
    await fr.evaluate((k) => window.SS.pick(k), wk);   /* tapping during the card does nothing */
    await steps(200); if ((await fr.evaluate(() => window.SS.P.i)) !== 1) bad('the How-to card must hold him (no going on by itself)');
    await fr.click('[data-ss="again"]'); await fr.evaluate((k) => window.SS.pick(k), wk);
    if ((await fr.evaluate(() => window.SS.P.ph)) !== 'ask') bad('a shut (wrong) choice must not be pickable again');
    await steps(400); if ((await fr.evaluate(() => window.SS.P.i)) !== 1) bad('doing nothing must not pass a moment');
    await fr.evaluate(() => window.SS.pick(window.SS.P.order.findIndex((x) => x.k === 'r')));
    let ev = await pg.evaluate(() => window.got.ev.slice());
    if (ev.length !== 1 || ev[0].ok !== false || ev[0].skill !== 'DAV.SHUL.W1.door') bad('the wrong door choice must be recorded once as a miss (DAV.SHUL.W1.door), got ' + JSON.stringify(ev.map((e) => [e.skill, e.ok])));
    /* the practice Amen in the empty shul: glows, and is not recorded */
    await fr.evaluate(() => window.SS.auto(true, 'R'));
    await until(() => window.SS.beat().kind === 'practice', 200, 'the practice Amen never came');
    await fr.evaluate(() => window.SS.auto(false));
    await until(() => window.SS.P.ph === 'ring', 200, 'the practice bracha never ended');
    if (!(await fr.$('.ss-amen.ss-glow'))) bad('the practice Amen should glow when the bracha ends');
    const n0 = await pg.evaluate(() => window.got.ev.length); await fr.evaluate(() => window.SS.amen()); await steps(5);
    if ((await pg.evaluate(() => window.got.ev.length)) !== n0) bad('the practice Amen must not be recorded');
    /* the first real bracha: Amen too early is a miss and holds him; then Amen when it ends */
    await fr.evaluate(() => window.SS.auto(true, 'R'));
    await until(() => window.SS.beat().kind === 'amen', 300, 'the chazzan never started the brachos');
    await fr.evaluate(() => window.SS.auto(false));
    if ((await fr.evaluate(() => window.SS.P.men)) !== 10) bad('davening began without ten men');
    await until(() => window.SS.P.ph === 'reveal' && window.SS.P.w >= 2, 100, 'the bracha words did not appear');
    await fr.evaluate(() => window.SS.amen());
    if (!(await fr.$('#howto'))) bad('Amen in the middle of a bracha did not hold him with How to do it');
    await fr.click('[data-ss="again"]');
    await until(() => window.SS.P.ph === 'ring', 200, 'the bracha never ended after Try again');
    await fr.evaluate(() => window.SS.amen());
    /* the second bracha: no answer at all is a miss and holds him */
    await until(() => window.SS.beat().item === 'b2' && window.SS.P.ph === 'ring', 300, 'the second bracha never ended');
    await until(() => window.SS.P.ph === 'hold', 300, 'not answering Amen did not hold him');
    await fr.click('[data-ss="again"]');
    await fr.evaluate(() => window.SS.auto(true, 'R'));
    await until(() => window.SS.P.ph === 'big', 600, 'the big moment (the first window) never came');
    await until(() => window.SS.S.mode === 'end', 300, 'the end screen never came');
    ev = await pg.evaluate(() => window.got.ev.slice()); const got = await pg.evaluate(() => window.got);
    if (ev.length !== 11) bad('expected one evidence row per moment (11), got ' + ev.length);
    if (ev.filter((e) => !e.ok).length !== 3) bad('expected exactly 3 misses recorded, got ' + ev.filter((e) => !e.ok).length);
    if (new Set(ev.map((e) => e.skill)).size !== ev.length) bad('a moment was recorded twice');
    if (ev.some((e) => !/^DAV\.SHUL\.W1\.[a-z0-9]+$/.test(e.skill))) bad('evidence skills must be DAV.SHUL.W1.*');
    if (!got.saves.length || Math.max.apply(null, got.saves) > 4000) bad('saves must arrive and stay under 4,000 characters (' + got.saves.join(',') + ')');
    if (!got.done.length) bad('done never arrived');
    if (!(await fr.$('.ss-card [data-ss="again-day"].tlk'))) bad('the end screen has no kit buttons');
    if (!(await fr.evaluate(() => window.SS.V.blaze === 1 && window.SS.V.lit.every(Boolean)))) bad('the lamps and the window did not light');
    if (errs.length) bad('console errors: ' + errs.slice(0, 3).join(' | '));
    if (!fails.length) oks.push('The Shining Shul (browser): a made-up boy played Morning 1 to the end in a sealed frame: a wrong choice, an early Amen and a missing Amen were each recorded once and held him with How to do it; the practice Amen glowed and was not recorded; davening waited for ten; the window blazed; 11 evidence rows, saves under 4,000, the end screen, no console errors');
  } catch (e) { bad('crashed: ' + String(e && e.message || e).slice(0, 300)); }
  finally { await ctx.close(); if (!browserIn) await browser.close(); }
  return { fails, oks };
}
module.exports = async function () { const a = source(), b = await play(); return { fails: a.fails.concat(b.fails), oks: a.oks.concat(b.oks) }; };
module.exports.source = source; module.exports.play = play;
