/* LOOK HARNESS for The Sky Garden (Games G-E7; master prompt 2.3, gates 2, 4 and 6; model: tools/screens/midbar-dash.js, tools/screens/yard.js).
   Builds a small page from the real files (src/UiKit.html, the kit src/GameKitPlay.html + src/GameKitStage.html, the core
   src/GameCoreUI.html, the game src/GameGardenUI.html) with a made-up Grade 3 boy and the real server's view of the game (src/GameGarden.js
   through server/runtime.js), serves three.js from web/vendor and the art library at /pics/, /sounds/ and /models/, opens the game in staff preview
   (nothing saved, no money), plays a round of A2 Shadow Clocks as a made-up boy (each kind of item, one miss on purpose) at 1366x768 and
   390x844, and saves a picture of each moment plus the numbers (voice lead per item, target size, frames a second, draw calls, plain
   shapes, page errors) into <out dir>/report.json.
     node tools/screens/garden.js <out dir> [scale] [flat]
   CPU=4 slows the CPU 4 times (a weak Chromebook) and lets the game turn flat on its own when the frames drop; the report says when it did.
   Pictures go to <out dir> only (never into the project's docs). Prints a short report. */
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const [outDir, sc, flatArg] = process.argv.slice(2);
if (!outDir) { console.log('usage: node tools/screens/garden.js <out dir> [scale] [flat]'); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const scale = Number(sc || 1), FLAT = flatArg === 'flat';

function view() {
  const { createRuntime } = require(path.join(ROOT, 'server', 'runtime.js'));
  const rt = createRuntime({ store: { books: {}, props: {} } });
  return JSON.parse(vm.runInContext(`(function () { var G = GC_GAMES.garden; G.id = 'garden';
    var v = gcView_(G, { lv: {}, days: {}, boss: {} }, 'TEST-G7', 3, '2026-12-08'); v.levels.forEach(function (l) { l.state = 'open'; }); v.placed = true; v.preview = true; v.cur = v.levels[0].id;
    v.today = { cents: 0, cap: 2500, rounds: 0, ms: 0 }; return JSON.stringify(v); })()`, rt.ctx));
}
function page(V) {
  const rd = f => fs.readFileSync(path.join(ROOT, 'src', f), 'utf8');
  const boot = `<script>
    window.A = { st: { id: 'TEST-G7', name: 'Made-up Boy', grade: 3 } }; window.SRV = { token: 't' };
    var V0 = ${JSON.stringify(V)};
    var API = { gcPreview: function () { return JSON.parse(JSON.stringify(V0)); }, gcMine: function () { return JSON.parse(JSON.stringify(V0)); }, gcStart: function () { return { ok: true, id: 'r1' }; },
      gcSave: function () { return { ok: true, paid: [], cents: 0, today: V0.today, levels: V0.levels, cur: V0.cur, boss: {}, mastered: [], placedNow: [], masteredSkills: [] }; } };
    function chain(okf, nof) { return new Proxy({}, { get: function (_, k) { if (k === 'withSuccessHandler') return function (f) { return chain(f, nof); }; if (k === 'withFailureHandler') return function (f) { return chain(okf, f); };
      return function () { var a = arguments; setTimeout(function () { okf && okf(API[k] ? API[k].apply(null, a) : null); }, 20); }; } }); }
    window.google = { script: { run: chain(null, null) } };
  </script>`;
  return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Sky Garden sample</title></head><body style="margin:0">' +
    boot + rd('UiKit.html') + rd('GameKitPlay.html') + rd('GameKitStage.html') + rd('GameCoreUI.html') + rd('GameGardenUI.html') + '</body></html>';
}

/* the round the made-up boy plays: each kind of item once, one miss on purpose (the 3rd) */
const PLAN = [
  { d: { k: 'pr', ob: 'post', sun: 'early', opts: ['long-w', 'short', 'long-e'], from: ['p3', 'p6', 'c2'] }, ok: true, tag: 'predict-early' },
  { d: { k: 'st', ob: 'post', want: 'longest', notches: ['early', 'am', 'noon'], start: 'noon', from: ['c2', 'p3'] }, ok: true, tag: 'set-longest' },
  { d: { k: 'pr', ob: 'post', sun: 'noon', opts: ['long-w', 'short', 'long-e'], from: ['p3', 'p6', 'c1'] }, ok: false, tag: 'predict-noon-miss' },
  { d: { k: 'sb', ob: 'fence', sun: 'am', from: ['p4', 'p7'] }, ok: true, tag: 'sort-fence' },
  { d: { k: 'pr', ob: 'tree', sun: 'pm', opts: ['mid-w', 'short', 'mid-e'], from: ['c3'] }, ok: true, tag: 'predict-tree-pm' },
  { d: { k: 'sl', ob: 'post', t: 'late', sun: 'late', from: ['p2'] }, ok: true, tag: 'sort-late' },
  { d: { k: 'sb', ob: 'window', sun: 'am', from: ['p4', 'p7'] }, ok: true, tag: 'sort-window' },
  { d: { k: 'sp', ob: 'post', sun: 'am', opts: ['front', 'away', 'side'], from: ['p5'] }, ok: true, tag: 'spot-am' },
  { d: { k: 'pr', ob: 'boy', sun: 'late', opts: ['long-w', 'short', 'long-e'], from: ['p6', 'c2'] }, ok: true, tag: 'predict-boy-late' },
  { d: { k: 'sq', ob: 'post', from: ['p1'] }, ok: true, tag: 'sequence' },
  { d: { k: 'sq', ob: 'post', from: ['c3'] }, ok: true, tag: 'sequence-c3' },
  /* the reviewer's six extra items (gate-2 review): the hidden sun, a SET miss, SET long-west, the open air (a miss), the tree under cloud, the cart */
  { d: { k: 'pr', ob: 'post', sun: 'none', opts: ['long-w', 'short', 'none'], from: ['p3'] }, ok: true, tag: 'none-post' },
  { d: { k: 'st', ob: 'post', want: 'longest', notches: ['noon', 'pm', 'late'], start: 'pm', from: ['c2', 'p3'] }, ok: false, tag: 'set-longest-late-miss' },
  { d: { k: 'st', ob: 'post', want: 'long-w', notches: ['early', 'noon', 'late'], start: 'noon', from: ['p6'] }, ok: true, tag: 'set-longw' },
  { d: { k: 'sb', ob: 'air', sun: 'am', from: ['p4', 'p7'] }, ok: false, tag: 'sort-air-miss' },
  { d: { k: 'pr', ob: 'tree', sun: 'none', opts: ['none', 'short', 'long-e'], from: ['p3'] }, ok: true, tag: 'none-tree' },
  { d: { k: 'sb', ob: 'cart', sun: 'am', from: ['p7'] }, ok: true, tag: 'sort-cart' },
  /* review 3 (g): the bean stake and the gatepost, and 3 and 4 ghosts */
  { d: { k: 'pr', ob: 'tree', sun: 'early', opts: ['long-w', 'short', 'long-e', 'none'], from: ['p3', 'p6', 'c2'] }, ok: true, tag: 'tree-early-4' },
  { d: { k: 'pr', ob: 'stake', sun: 'early', opts: ['long-w', 'short', 'long-e'], from: ['p3', 'p6', 'c2'] }, ok: true, tag: 'stake-early' },
  { d: { k: 'pr', ob: 'stake', sun: 'pm', opts: ['mid-w', 'short', 'mid-e'], from: ['c3'] }, ok: false, tag: 'stake-pm-miss' },
  { d: { k: 'pr', ob: 'gate', sun: 'late', opts: ['long-w', 'short', 'long-e'], from: ['p6', 'c2'] }, ok: true, tag: 'gate-late' },
  { d: { k: 'pr', ob: 'gate', sun: 'am', opts: ['mid-w', 'short', 'mid-e'], from: ['c3'] }, ok: false, tag: 'gate-am-miss' },
  { d: { k: 'pr', ob: 'post', sun: 'noon', opts: ['long-w', 'short', 'long-e', 'none'], from: ['p3', 'p6', 'c1'] }, ok: true, tag: 'post-noon-4' }
];
/* ONLY=<pattern> plays just the plan items whose tag matches (e.g. ONLY=sequence) */
if (process.env.ONLY) { const re = new RegExp(process.env.ONLY); for (let i = PLAN.length - 1; i >= 0; i--) if (!re.test(PLAN[i].tag)) PLAN.splice(i, 1); }

(async () => {
  const { chromium } = require('playwright');
  const V = view(), HTML = page(V);
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--ignore-gpu-blocklist'] });
  const TYPES = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', ogg: 'audio/ogg', mp3: 'audio/mpeg', js: 'text/javascript', glb: 'model/gltf-binary' };
  const report = {};
  for (const [name, [w, h]] of Object.entries({ wide: [1366, 768], phone: [390, 844] }).filter(([n]) => !process.env.SIZES || process.env.SIZES.split(',').indexOf(n) >= 0)) {
    const pg = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale }), errs = [];
    pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await pg.route('**/*', r => {
      const u = new URL(r.request().url());
      if (u.pathname === '/') return r.fulfill({ contentType: 'text/html', body: HTML });
      let f = null;
      if (u.pathname.startsWith('/vendor/')) f = path.join(ROOT, 'web', u.pathname);
      else if (u.pathname.startsWith('/pics/')) f = path.join(ROOT, 'art', u.pathname);
      else if (u.pathname.startsWith('/sounds/')) f = path.join(ROOT, 'art', u.pathname);
      else if (u.pathname.startsWith('/models/')) f = path.join(ROOT, 'art', u.pathname);   /* the kit models (#1369) */
      if (f && fs.existsSync(f)) return r.fulfill({ contentType: TYPES[f.split('.').pop()] || 'application/octet-stream', body: fs.readFileSync(f) });
      errs.push('missing: ' + u.pathname); return r.fulfill({ status: 404, body: '' });
    });
    if (FLAT) await pg.addInitScript(() => { const gc = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, o) { return /webgl/.test(k) ? null : gc.call(this, k, o); }; });
    const CPU = Number(process.env.CPU || 0);
    if (CPU > 1) { const cdp = await pg.context().newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); }
    else await pg.addInitScript(() => { window.TLGARDEN_KEEP3D = true; });   /* the harness's software GPU is slow: keep the 3D garden to look at it (the flat version has its own run: flat) */
    await pg.addInitScript(() => { window.TLGARDEN_HOLD = 1600; });   /* the right run held 1.6 s (the game holds 0.9 s) so the software GPU's slow screenshot catches it; the ms per item here are 0.7 s longer than a boy's */
    await pg.goto('http://garden.test/');
    await pg.waitForFunction(() => window.TLGAME && TLGAME.has('garden'));
    const shot = async (tag) => { const f = name + '-' + tag + '.png'; await pg.screenshot({ path: path.join(outDir, f) }); return f; };
    await pg.evaluate(() => TLGAME.open('garden', { from: 'test', preview: 'staff-test', grade: 3 }));
    await pg.waitForSelector('#tlg [data-tlg="old"]', { timeout: 30000 });
    await pg.waitForTimeout(3500);
    const shots = [await shot('00-map')];
    console.log(name, 'layout', JSON.stringify(await pg.evaluate(() => [...document.querySelectorAll('#tlg .tlg-ui, #tlg .tlg-ui > *')].map(e => [e.className, Math.round(e.getBoundingClientRect().left), Math.round(e.getBoundingClientRect().width)]))));
    /* every next item comes from the plan: put it on the core's "due" list before the core asks for the next one */
    await pg.evaluate(() => { const b = [...document.querySelectorAll('#tlg [data-tlg="old"]')].find(x => x.getAttribute('data-lv') === 'A2'); b.click(); });
    await pg.waitForFunction(() => TLGAME.state() && TLGAME.state().round, null, { timeout: 15000 });
    const items = [];
    const push = (d) => pg.evaluate((d) => { const R = TLGAME.state().round, a = TLGARDEN_TEXT.answer('A2', d); R.due.unshift({ at: 0, item: { lv: 'A2', d: d, a: a, op: '' } }); }, d);
    const answerNow = (ok) => pg.evaluate(([ok]) => { const R = TLGAME.state().round, right = String(R.item.a);
      if (R.input === 'order') return right;   /* the order tiles are tapped one at a time below (tapOrder), a picture after each step */
      return ok ? right : R.world.map(t => t.v).find(x => x !== right); }, [ok]);
    /* a warm-up item (the core's own first pick), answered right; the plan starts after it */
    await pg.waitForFunction(() => { const g = TLGARDEN.state(), R = TLGAME.state().round; return R && R.item && !R.lock && TLGAME.isLive() && (R.input === 'order' || (g && g.live)); }, null, { timeout: 20000 }).catch(() => {});
    await push(PLAN[0].d);
    /* SEQUENCE (#1385): each tile is tapped as a boy would; world.pick plays that step on the model. With tag, a picture after each step and one after an Undo */
    let tapsOnModel = 0;
    const tapOrder = async (right, tag) => { const tiles = await pg.evaluate(() => TLGAME.state().round.order.slice()), seq = right.split(', ');
      /* a step is tapped ON the model (its ghost shadow, api.order) as a boy would; Undo is the tile; with no ghost, the tile */
      const tap = async (o) => { const xy = o === 'del' ? null : await pg.evaluate((o) => { const g = TLGARDEN.state(), r = g.el.getBoundingClientRect();
          if (g.stage.flat) { const dpr = Math.min(window.devicePixelRatio || 1, 2), h = ((g.flat2 && g.flat2.hits) || []).find(x => x.oi === o); return h ? [r.left + h.x / dpr, r.top + h.y / dpr] : null; }
          const t = (g.tg || []).find(x => x.oi === o); if (!t) return null; const p = t.hit.getWorldPosition(new g.stage.THREE.Vector3()).project(g.stage.camera); return [r.left + (p.x + 1) / 2 * r.width, r.top + (1 - p.y) / 2 * r.height]; }, Number(o));
        if (xy) { tapsOnModel++; await pg.mouse.click(xy[0], xy[1]); } else await pg.evaluate((o) => document.querySelector('#tlg [data-tlg="o"][data-o="' + o + '"]').click(), String(o)); };
      for (let j = 0; j < seq.length; j++) {
        await tap(tiles.indexOf(seq[j]));
        if (tag && j < seq.length - 1) { await pg.waitForTimeout(900); const st = await pg.evaluate(() => [TLGARDEN.state().step, Math.round(TLGARDEN.state().sunA)]); console.log(name, 'step', j + 1, JSON.stringify(st)); shots.push(await shot(tag + '-step' + (j + 1)));
          if (j === 1) { await tap('del'); await pg.waitForTimeout(700); const su = await pg.evaluate(() => [TLGARDEN.state().step, Math.round(TLGARDEN.state().sunA)]); console.log(name, 'undo', JSON.stringify(su)); shots.push(await shot(tag + '-undo')); await tap(tiles.indexOf(seq[j])); await pg.waitForTimeout(700); } }
      } };
    { await pg.waitForFunction(() => TLGAME.isLive(), null, { timeout: 12000 }).catch(() => {}); const v = await answerNow(true); if (await pg.evaluate(() => TLGAME.state().round.input !== 'order')) await pg.evaluate((v) => TLGAME.state().api.answer(v), v); else await tapOrder(v, null); }
    for (let i = 0; i < Math.min(PLAN.length, Number(process.env.N || PLAN.length)); i++) {
      const p = PLAN[i], t0 = Date.now();
      await pg.waitForFunction((d) => { const R = TLGAME.state().round; return R && JSON.stringify(R.item.d) === JSON.stringify(d) && !R.lock; }, p.d, { timeout: 15000 }).catch(() => {});
      await pg.waitForTimeout(1300);
      shots.push(await shot(String(i + 1).padStart(2, '0') + '-' + p.tag + '-a-setup'));
      /* wait for the targets to come alive (B5: max(3 s, the line) after the voice starts) */
      const live = await pg.waitForFunction(() => { const g = TLGARDEN.state(); return g && TLGAME.isLive() && (g.live || TLGAME.state().round.input === 'order'); }, null, { timeout: 12000 }).then(() => true).catch(() => false);
      await pg.waitForTimeout(700);
      const info = await pg.evaluate(() => { const g = TLGARDEN.state(), log = window.TLVoice ? TLVoice.log() : [], last = log.filter(l => l.q).slice(-1)[0];
        return { seqGap: TLGARDEN.seqGap ? TLGARDEN.seqGap() : null, fit: TLGARDEN.fit(), cross: TLGARDEN.cross(), sort: TLGARDEN.sort(), labels: TLGARDEN.labels(), px: TLGARDEN.targetPx(), spoke: g.spoke, voiceAt: last ? last.t : null, liveAt: g.liveAt ? (g.liveAt - performance.now()) / 1000 : null, stats: g.stage && g.stage.stats ? g.stage.stats() : null, card: (document.querySelector('#tlg .tlg-q') || {}).innerText }; });
      shots.push(await shot(String(i + 1).padStart(2, '0') + '-' + p.tag + '-b-targets'));
      /* answer: a tap ON the model where the target is (or the order tiles) */
      if (i < PLAN.length - 1) await push(PLAN[i + 1].d);   /* the next planned item waits on the core's list before he answers (the core asks 260 ms after) */
      if (i === 0) console.log(name, 'card', JSON.stringify(await pg.evaluate(() => [...document.querySelectorAll('#tlg .tlg-ui > *')].map(e => [e.className, Math.round(e.getBoundingClientRect().left), Math.round(e.getBoundingClientRect().width), getComputedStyle(e).position]).concat([['scroll', document.querySelector('#tlg').scrollLeft, document.querySelector('#tlg .tlg-ui').scrollLeft, document.scrollingElement.scrollLeft]]))));
      const ans = await answerNow(p.ok);
      if (await pg.evaluate(() => TLGAME.state().round.input === 'order')) await tapOrder(ans, String(i + 1).padStart(2, '0') + '-' + p.tag);
      else {
        /* find the target's place on screen and click it there, as a boy would */
        const xy = await pg.evaluate((v) => { const g = TLGARDEN.state(), bt = g.bins && g.binsOn ? g.bins.querySelector('[data-gv="' + v + '"]') : null; if (bt) { const r = bt.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; } const t = g.tg.find(x => x.v === v); if (!t || !g.stage.THREE) return null; const p = t.hit.getWorldPosition(new g.stage.THREE.Vector3()).project(g.stage.camera); const r = g.el.getBoundingClientRect(); return [r.left + (p.x + 1) / 2 * r.width, r.top + (1 - p.y) / 2 * r.height]; }, ans);
        if (xy) await pg.mouse.click(xy[0], xy[1]); else await pg.evaluate((v) => TLGAME.state().api.answer(v), ans);
      }
      const landed = await pg.waitForFunction(() => TLGAME.state().round.lock, null, { timeout: 2000 }).then(() => true).catch(() => false);
      await pg.waitForTimeout(p.ok ? 150 : 900);   /* a right answer: inside the hold, so the picture shows his shadow fall */
      shots.push(await shot(String(i + 1).padStart(2, '0') + '-' + p.tag + '-c-run'));
      /* the why line shows in the c-run shot (the core moves on 2.2 s after a miss) */
      const youOver = await pg.evaluate(() => { const l = TLGARDEN.labels(); return !!(l && l.youOver); });   /* after a miss: "You" never covers East or West */
      items.push(Object.assign({ tag: p.tag, live, landed, youOver, ms: Date.now() - t0, flat: await pg.evaluate(() => { const g = TLGARDEN.state(); return !!(g && g.stage && g.stage.flat); }) }, info));
      await pg.waitForTimeout(p.ok ? 400 : 900);
    }
    const voice = await pg.evaluate(() => window.TLVoice ? TLVoice.log() : []);
    console.log(name, 'order steps tapped on the model', tapsOnModel);
    report[name] = { items, voice, errs, shots, tapsOnModel };
    await pg.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 1));
  let unfit = 0; for (const n of Object.keys(report)) report[n].items.forEach(x => { if (x.fit && !x.fit.ok) unfit++; });
  let crossed = 0, small = 0, nolab = 0; for (const n of Object.keys(report)) report[n].items.forEach(x => { if (x.cross && !x.cross.ok) crossed++; if (x.sort && !x.sort.ok) small++; if (x.labels && !x.labels.ok) nolab++; });
  { const sg = []; for (const n of Object.keys(report)) (report[n].items || []).forEach(it => { if (it.seqGap != null) sg.push(n + ' ' + it.tag + ' ' + it.seqGap); }); if (sg.length) console.log((sg.some(x => +x.split(' ').pop() < 4) ? 'SEQ FAIL' : 'SEQ ok') + ': gap between shadow rings (px) ' + sg.join(', ')); }
  console.log(crossed ? 'CROSS FAIL: ' + crossed + ' item(s) have a ghost at 80-100 degrees to the upright' : 'CROSS ok: no ghost meets an upright at 80-100 degrees');
  console.log(small ? 'SORT FAIL: ' + small + ' item(s) frame the asked thing under 120 px or the gap under 60 px' : 'SORT ok: every asked thing 120 px+, the gap 60 px+');
  { const yo = []; for (const n of Object.keys(report)) (report[n].items || []).forEach(it => { if (it.youOver) yo.push(n + ' ' + it.tag); }); console.log(yo.length ? 'YOU FAIL: "You" covers East/West on ' + yo.join(', ') : 'YOU ok: "You" never covers East/West'); }
  { const ot = []; for (const n of Object.keys(report)) (report[n].items || []).forEach(it => { if (it.labels && it.labels.onTarget) ot.push(n + ' ' + it.tag); }); console.log(ot.length ? 'ONTARGET FAIL: East/West covers a target on ' + ot.join(', ') : 'ONTARGET ok: East/West never cover a target'); }
  console.log(nolab ? 'LABELS FAIL: ' + nolab + ' item(s) without East/West on screen' : 'LABELS ok: East (sunrise) left and West (sunset) right on every item');
  console.log(unfit ? 'FIT FAIL: ' + unfit + ' item(s) have the sun, the thing or a target outside the space between the card and the bins' : 'FIT ok: every item fits between the card and the bins');
  for (const n of Object.keys(report)) { const r = report[n]; console.log(n, 'errors:', r.errs.length, r.errs.slice(0, 5)); r.items.forEach(x => console.log(' ', x.tag, 'cross', JSON.stringify(x.cross && x.cross.angles), 'sort', JSON.stringify(x.sort), 'live', x.live, 'landed', x.landed, 'FIT', x.fit && x.fit.ok, x.fit && !x.fit.ok ? JSON.stringify(x.fit) : '', 'px', x.px, 'spoke', JSON.stringify(x.spoke), 'fps', x.stats && x.stats.fps, 'flat', x.flat, 'ms', x.ms, 'calls', x.stats && x.stats.calls, 'tris', x.stats && x.stats.tris, 'plain', x.stats && x.stats.plain && x.stats.plain.length)); }
})();
