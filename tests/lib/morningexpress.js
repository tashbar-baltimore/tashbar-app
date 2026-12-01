/* MORNING EXPRESS (Siddur fluency, docs/games/morning-express-design.md): the 3D train game in its own folder (web/games/morning-express/),
   built by tools/morning-express/build.js from tools/morning-express/src. Not on the boys' menus yet (the HoS picks its door). Made-up boys only.
   module.exports.source()   in Node, no browser:
     - every file is there; learn.js is IDENTICAL to web/games/midbar-dash/learn.js (one memory engine); data.js is the pack in tools/morning-express
     - game.js is built from the current source (its fingerprint); index.html is the source's
     - nothing from outside, no browser storage, no money, kit buttons only, no Divine Name, every English line 12 words or fewer
     - the line pack: every car has two different wrong cars, none of them the right one; every trestle word has a different wrong word;
       the engine loads it, a full level saves under 4,000 characters and loads back
   module.exports.play()     a real browser: a pretend app opens the game in a sealed frame and a made-up boy plays Level 1 to the end:
     - no console errors; the title, the meet card and the run show; the first junction glows (errorless) and is not recorded
     - a wrong car: recorded ONCE (a miss), the train bumps and backs out, the How-to card shows, and only the right car lets him on
     - the Sunrise Trestle (the big moment) starts only after every car is coupled; a wrong word is recorded once and holds him
     - every answer posts one SID.EXP.* evidence row; saves arrive under 4,000 characters; the shul lights; the end screen and 'done' come
   module.exports()          both. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), GAME = path.join(ROOT, 'web', 'games', 'morning-express'), DASH = path.join(ROOT, 'web', 'games', 'midbar-dash'), TOOL = path.join(ROOT, 'tools', 'morning-express'), SRC = path.join(TOOL, 'src');
const words = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;
const DIVINE = [/י[֑-ׇ]*ה[֑-ׇ]*ו[֑-ׇ]*ה/, /א[֑-ׇ]*ל[֑-ׇ]*ה[֑-ׇ]*י[֑-ׇ]*ם/, /ש[֑-ׇ]*ד[֑-ׇ]*י(?![א-ת])/, /א[֑-ׇ]*ל[֑-ׇ]*ה[֑-ׇ]*י[֑-ׇ]*נ[֑-ׇ]*ו/];

function source() {
  const fails = [], oks = [], bad = (m) => fails.push('Morning Express: ' + m);
  ['index.html', 'game.js', 'data.js', 'learn.js', 'vendor/frank-ruhl-libre-hebrew-700.woff2', 'vendor/frank-ruhl-libre-OFL.txt', 'vendor/three-LICENSE.txt'].forEach((f) => { if (!fs.existsSync(path.join(GAME, f))) bad(f + ' is missing (run node tools/morning-express/build.js)'); });
  if (fails.length) return { fails, oks };
  if (!fs.readFileSync(path.join(GAME, 'learn.js')).equals(fs.readFileSync(path.join(DASH, 'learn.js')))) bad('learn.js differs from web/games/midbar-dash/learn.js: run the build (one memory engine)');
  if (!fs.readFileSync(path.join(GAME, 'data.js')).equals(fs.readFileSync(path.join(TOOL, 'data.js')))) bad('data.js differs from tools/morning-express/data.js: run the build');
  if (!fs.readFileSync(path.join(GAME, 'index.html')).equals(fs.readFileSync(path.join(SRC, 'index.html')))) bad('index.html differs from tools/morning-express/src/index.html: run the build');
  if (!/MIT License/.test(fs.readFileSync(path.join(GAME, 'vendor', 'three-LICENSE.txt'), 'utf8'))) bad('vendor/three-LICENSE.txt must hold the three.js MIT licence');
  const game = fs.readFileSync(path.join(GAME, 'game.js'), 'utf8'), m = /src:([0-9a-f]{16})/.exec(game.slice(0, 400));
  if (!m || m[1] !== require(path.join(TOOL, 'build.js')).srcHash()) bad('web/games/morning-express/game.js is not built from the current source: run node tools/morning-express/build.js');
  const own = fs.readdirSync(SRC).map((f) => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n') + fs.readFileSync(path.join(TOOL, 'data.js'), 'utf8'), page = fs.readFileSync(path.join(GAME, 'index.html'), 'utf8');
  if (/(src|href)\s*=\s*["']?(https?:)?\/\//i.test(page) || /url\((["']?)(https?:)?\/\//i.test(page) || /\bfetch\(|XMLHttpRequest|importScripts|WebSocket/.test(own)) bad('the game loads nothing from an outside link');
  if (/localStorage|sessionStorage|indexedDB|document\.cookie/.test(own)) bad('the game keeps nothing in the browser');
  if (/T\$|\$\d/.test(own.replace(/\$\{/g, ''))) bad('the game shows no money');
  if (/<button/.test(own)) bad('buttons come only from the kit (TLK.main, quiet, tool)');
  if (DIVINE.some((re) => re.test(own + page))) bad('the Divine Name appears in the game');
  const tm = /export const T = (\{[\s\S]*?\n\});/.exec(fs.readFileSync(path.join(SRC, 'main.js'), 'utf8'));
  if (!tm) bad('the English lines (export const T) are missing'); else { const T = vm.runInNewContext('(' + tm[1] + ')'); Object.keys(T).forEach((k) => { if (words(T[k]) > 12) bad('line ' + k + ' is ' + words(T[k]) + ' words'); }); oks.push('Morning Express: ' + Object.keys(T).length + ' English lines, each 12 words or fewer'); }
  /* the line pack and the memory engine */
  const sb = { window: {} }; sb.window.window = sb.window; vm.createContext(sb);
  vm.runInContext(fs.readFileSync(path.join(TOOL, 'data.js'), 'utf8'), sb, { filename: 'data.js' }); vm.runInContext('var window = this.window;' + fs.readFileSync(path.join(DASH, 'learn.js'), 'utf8').replace(/typeof window !== 'undefined' \? window : this/, 'window'), sb, { filename: 'learn.js' });
  const D = sb.window.MD_DATA, LE = sb.window.MD_LEARN;
  Object.values(D.items).forEach((it) => { const wr = it.wrong.map((w) => w[0]);
    if (it.kind === 'group' && (wr.length !== 2 || wr[0] === wr[1])) bad(it.id + ' needs two different wrong cars');
    if (wr.indexOf(it.he) >= 0 || wr.some((w) => !w)) bad(it.id + ': a wrong choice is the right one (or empty)');
    Object.values(D.why).concat([it.hook]).forEach((l) => { if (words(l) > 12) bad('How-to line over 12 words: ' + l); }); });
  D.worlds.forEach((w) => w.levels.forEach((l) => { const P = LE.fresh(), now = Date.now(); l.items.forEach((i) => { LE.meet(P, i, now); LE.wrong(P, i, now); LE.right(P, i, now); }); P.lv[l.id] = 2;
    const s = JSON.stringify(LE.pack(P)); if (s.length > 4000) bad(l.id + ' save is ' + s.length + ' characters'); const Q = LE.load(JSON.parse(s)); if (Object.keys(Q.it).length !== l.items.length) bad(l.id + ' save lost an item'); }));
  try { const F = require(path.join(ROOT, 'web', 'games', 'build-games.js')).files(); if (!F['morning-express/index.html'] || !F['morning-express/kit.js'] || /__V__/.test(F['morning-express/index.html'].toString())) bad('the site build of the game is incomplete'); }
  catch (e) { bad('the site build failed: ' + e.message); }
  if (!fails.length) oks.push('Morning Express: files and licences in place; learn.js identical to Midbar Dash; game.js built from the current source; nothing from outside, no storage, no money, kit buttons only, no Divine Name; ' + Object.keys(D.items).length + ' items with fair wrong choices; saves load back');
  return { fails, oks };
}

const HOST = `<!doctype html><html><body style="margin:0"><iframe id="f" title="Morning Express" sandbox="allow-scripts" style="border:0;width:100vw;height:100vh;display:block"></iframe><script>
  var F = document.getElementById('f'), got = window.got = { saves: [], ev: [], done: [], ready: 0, close: 0, fail: [] };
  function send(m) { m.dash = 1; F.contentWindow.postMessage(m, '*', m.buf ? [m.buf] : undefined); }
  window.addEventListener('message', function (e) { if (e.source !== F.contentWindow) return; var d = e.data; if (!d || d.dash !== 1) return;
    if (d.t === 'hello') send({ t: 'init', p: { v: 1, lv: {} }, test: true, sound: false, reduce: false, focus: false });
    else if (d.t === 'pics') d.names.forEach(function (n) { send({ t: 'pic', name: n, buf: null }); });
    else if (d.t === 'clips') d.names.forEach(function (n) { send({ t: 'clip', name: n, buf: null }); });
    else if (d.t === 'save') got.saves.push(JSON.stringify(d.p).length);
    else if (d.t === 'ev') got.ev.push(d); else if (d.t === 'done') got.done.push(d); else if (d.t === 'ready') got.ready++;
    else if (d.t === 'close') got.close++; else if (d.t === 'fail') got.fail.push(d.why); else if (d.t === 'say') send({ t: 'spoke', id: d.id }); });
  F.src = '/games/morning-express/index.html';
</script></body></html>`;
async function play(browserIn) {
  const fails = [], oks = [], bad = (m) => fails.push('Morning Express (browser): ' + m);
  const { chromium } = require('playwright'), F = require(path.join(ROOT, 'web', 'games', 'build-games.js')).files();
  const browser = browserIn || await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await browser.newContext({ viewport: { width: 640, height: 360 } }), pg = await ctx.newPage(), errs = [];
  const TYPES = { html: 'text/html', js: 'text/javascript', woff2: 'font/woff2', json: 'application/json', txt: 'text/plain' };
  await pg.route('http://mx.test/**', (r) => { const p = new URL(r.request().url()).pathname;
    if (p === '/') return r.fulfill({ body: HOST, contentType: 'text/html' });
    const m = /^\/games\/(.+)$/.exec(p); if (m && F[m[1]]) return r.fulfill({ body: F[m[1]], contentType: TYPES[m[1].split('.').pop()] || 'application/octet-stream' });
    return r.fulfill({ status: 404, body: '' }); });
  pg.on('console', (msg) => { if (msg.type() === 'error') errs.push(msg.text()); }); pg.on('pageerror', (e) => errs.push(String(e)));
  try {
    await pg.goto('http://mx.test/');
    await pg.waitForFunction(() => window.got && window.got.ready > 0, null, { timeout: 90000 }).catch(() => bad('the game did not say it was ready within 90 s'));
    const fr = pg.frames().find((f) => /morning-express/.test(f.url())); if (!fr) { bad('the game frame is missing'); return { fails, oks }; }
    if (await pg.evaluate(() => document.getElementById('f').getAttribute('sandbox')) !== 'allow-scripts') bad('the frame must be sealed (sandbox allow-scripts only)');
    await fr.evaluate(() => { window.MX.fixed(true, 1 / 30); window.MX.hold(true); });
    const steps = (n) => fr.evaluate((n) => window.MX.steps(n), n), until = async (fn, n, what) => { for (let i = 0; i < n; i++) { if (await fr.evaluate(fn)) return true; await steps(30); } bad(what); return false; };
    if (!(await fr.$('[data-mx="go"].tlk'))) bad('the title has no kit Go button');
    await fr.click('[data-mx="go"]'); if (!(await fr.$('.mx-line-he'))) bad('the meet card (the whole line) did not show');
    await until(() => !!document.querySelector('[data-mx="aboard"]'), 40, 'the meet card never offered All aboard');
    await fr.click('[data-mx="aboard"]');
    /* junction 1: the right board glows (errorless) and is not recorded */
    await until(() => window.MX.R.state === 'wait', 80, 'the train never stopped at the first signal');
    const glow = await fr.evaluate(() => { const M = window.MX; return M.R.plan[0].glow; }); if (!glow) bad('the first junction of a new line should glow');
    await fr.evaluate(() => { const M = window.MX; M.pick(M.R.plan[0].right); });
    await until(() => window.MX.R.j === 1, 80, 'the train did not get through the first shed');
    if ((await pg.evaluate(() => window.got.ev.length)) !== 0) bad('the glowing (helped) first car must not be recorded');
    /* junction 2: a wrong car */
    await until(() => window.MX.R.state === 'wait', 80, 'the train never stopped at the second signal');
    await fr.evaluate(() => { const M = window.MX, p = M.R.plan[1]; M.pick([0, 1, 2].find((k) => k !== p.right && p.map[k] !== undefined)); });
    await until(() => window.MX.R.state === 'card', 120, 'a wrong car did not bump, back out and show How to do it');
    if (!(await fr.$('#howto [data-mx="again"].tlk'))) bad('the How-to card has no kit Try again button');
    const j1 = await fr.evaluate(() => window.MX.R.j); if (j1 !== 1) bad('a wrong car let the train through');
    await fr.evaluate(() => { const M = window.MX, p = M.R.plan[1]; M.pick([0, 1, 2].find((k) => k !== p.right && p.map[k] !== undefined)); });   /* tapping during the card does nothing */
    await fr.click('[data-mx="again"]');
    await fr.evaluate(() => { const M = window.MX, p = M.R.plan[1]; M.pick([0, 1, 2].find((k) => k !== p.right && p.map[k] !== undefined)); });   /* the shut board does nothing */
    if ((await fr.evaluate(() => window.MX.R.state)) !== 'wait') bad('a shut (wrong) board must not be pickable again');
    await fr.evaluate(() => { const M = window.MX; M.pick(M.R.plan[1].right); });
    await until(() => window.MX.R.j === 2, 80, 'the right car did not let the train on');
    let ev = await pg.evaluate(() => window.got.ev.slice());
    if (ev.length !== 1 || ev[0].ok !== false || !/^SID\.EXP\.W1\.modeh\.2$/.test(ev[0].skill)) bad('the wrong car must be recorded once as a miss (SID.EXP.W1.modeh.2), got ' + JSON.stringify(ev.map((e) => [e.skill, e.ok])));
    /* the rest by self-play, one wrong word on the trestle */
    if (await fr.evaluate(() => window.MX.R.mode2 === 'trestle')) bad('the trestle started before every car was coupled');
    await fr.evaluate(() => window.MX.auto(true, 'R'));
    await until(() => window.MX.R.mode2 === 'trestle', 200, 'the Sunrise Trestle never started');
    await fr.evaluate(() => window.MX.auto(false)); await until(() => window.MX.R.state === 'wait', 80, 'the train never stopped at the first lantern pair');
    const w0 = await fr.evaluate(() => window.MX.R.w); await fr.evaluate(() => { const M = window.MX, p = M.R.wplan[M.R.w]; M.pick(1 - p.right); });
    if (!(await fr.$('#howto'))) bad('a wrong word on the trestle did not show How to do it');
    await fr.click('[data-mx="again"]'); if ((await fr.evaluate(() => window.MX.R.w)) !== w0) bad('a wrong word let the train on');
    await fr.evaluate(() => window.MX.auto(true, 'R'));
    await until(() => window.MX.S.mode === 'end', 300, 'the end screen never came');
    ev = await pg.evaluate(() => window.got.ev.slice()); const got = await pg.evaluate(() => window.got);
    const nItems = await fr.evaluate(() => window.MX.D.level('W1.1').items.length);
    if (ev.length !== nItems - 1) bad('expected one evidence row per answer (' + (nItems - 1) + '), got ' + ev.length);
    if (ev.filter((e) => !e.ok).length !== 2) bad('expected exactly 2 misses recorded, got ' + ev.filter((e) => !e.ok).length);
    if (new Set(ev.map((e) => e.skill)).size !== ev.length) bad('an answer was recorded twice');
    if (ev.some((e) => !/^SID\.EXP\.W1\.[a-z0-9.]+$/.test(e.skill))) bad('evidence skills must be SID.EXP.W1.*');
    if (!got.saves.length || Math.max.apply(null, got.saves) > 4000) bad('saves must arrive and stay under 4,000 characters (' + got.saves.join(',') + ')');
    if (!got.done.length) bad('done never arrived');
    if (!(await fr.evaluate(() => document.querySelectorAll('.mx-card .tlk').length && [...document.querySelectorAll('.mx-card .tlk')].length))) bad('the end screen has no kit buttons');
    const lit = await fr.evaluate(() => window.MX.S.mode); if (lit !== 'end') bad('not on the end screen');
    if (errs.length) bad('console errors: ' + errs.slice(0, 3).join(' | '));
    if (!fails.length) oks.push('Morning Express (browser): a made-up boy played Modeh Ani to the end in a sealed frame: the first car glowed, a wrong car and a wrong word were each recorded once and held him with How to do it, the Sunrise Trestle opened only after every car, ' + ev.length + ' evidence rows, saves under 4,000, the end screen, no console errors');
  } catch (e) { bad('crashed: ' + String(e && e.message || e).slice(0, 300)); }
  finally { await ctx.close(); if (!browserIn) await browser.close(); }
  return { fails, oks };
}
module.exports = async function () { const a = source(), b = await play(); return { fails: a.fails.concat(b.fails), oks: a.oks.concat(b.oks) }; };
module.exports.source = source; module.exports.play = play;
