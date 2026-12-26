/* 2.0 TEST (FIX-WBUILD-FIRST-CAP, found in REV-FIX-G3-67-ALTS 2026-12-25): a "build the sentence" line (stage/pv.js wbuild) gives its first word a
   capital when one of the item's own right orders opens with another word. Before, a sentence that starts with a name ('Shmuli will come back
   soon.') never capitalized its line, so 'Soon Shmuli will come back.' (in its alt) showed as 'soon Shmuli ...' and was judged wrong: 53 right
   orders in 21 grammar lessons could never be judged right.
   1. Static: how many grammar builds the new capital reaches (shown, not judged).
   2. On the built page grammar/g3-67 (1366 keys-free taps, 390 touch): its four name-first builds, built with real taps time word first, are
      judged right; the base order is right; a wrong order is wrong; in g6-35 'rabbi Gold came too.' built with the small decoy is wrong;
      in g5-54 (capitals, low:false) 'We visit Zeidy in the spring.' is right and the small decoys 'in' / 'on' put first stay small and wrong.
   Returns { fails, oks }. Run alone: node v2/tests/wbuild-cap.js */
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const R = path.join(__dirname, '..', '..'), G = path.join(R, 'v2', 'app', 'grammar');
const WTOK = /[A-Za-z0-9'\u2019]+|[.?!,]/g, cap = w => w.charAt(0).toUpperCase() + w.slice(1);
function lessonBuilds(f) {   /* the lesson's own build items (n, decoys, its alt lists), read from its file the way gr-unit.js makes them */
  const NAMES = eval(fs.readFileSync(path.join(G, 'gr-unit.js'), 'utf8').match(/NAMES *= *(\/[^\n]*?\/[a-z]*)[,;]/)[1]);
  let C = null; const its = [];
  const GR = new Proxy({}, { get: (t, k) => k === 'build' ? (n, s, w, extra, o) => { const it = Object.assign({ n, extra: extra || [], low: !NAMES.test(String(n).split(' ')[0]) }, o || {}); its.push(it); return it; } : function () { return {}; } });
  new Function('GR', 'GRU', 'PV', 'STAGE', fs.readFileSync(path.join(G, f), 'utf8'))(GR, c => { C = c; }, {}, {});
  return [...new Map(its.map(i => [i.n, i])).values()].map(i => Object.assign(i, { alt: [].concat(C && C.alt && C.alt[i.n] || [], C && C.alt2 && C.alt2[i.n] || [], i.alt || []) }));
}
module.exports = async function (browser) {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 build line first capital: ' + m), ok = m => out.oks.push('2.0 build line first capital: ' + m);
  /* 1. static: how many builds the new capital reaches (a sentence that does not start small, with a right order that opens with another word) */
  let newly = 0;
  for (const f of fs.readdirSync(G).filter(f => /^g\d-\d+\.js$/.test(f))) {
    let its; try { its = lessonBuilds(f); } catch (e) { continue; }
    for (const it of its) { const wt = String(it.n).match(WTOK); if (!wt || it.low) continue;
      if ([wt.join(' ')].concat(it.alt.map(a => (String(a).match(WTOK) || []).join(' '))).some(o => o.split(' ')[0] !== wt[0])) newly++; }
  }
  ok('static: ' + newly + ' builds in the grammar lessons now give a sentence tile put first its capital (decoys never)');
  if (!browser) return out;
  /* 2. real taps on the built page */
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'v2wbcap-'));
  try { cp.execFileSync(process.execPath, [path.join(R, 'v2', 'build.js')], { env: Object.assign({}, process.env, { V2_OUT: dist }), stdio: 'pipe' }); }
  catch (e) { bad('build failed: ' + String(e.stderr || e).slice(0, 200)); return out; }
  const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
  const CASES = [
    ['g3-67', 'Shmuli will come back soon.', 'Soon Shmuli will come back.', true], ['g3-67', 'Shmuli will come back soon.', 'Shmuli will come back soon.', true],
    ['g3-67', 'Shmuli will come back soon.', 'Soon will Shmuli come back.', false], ['g3-67', 'Abba will light the candles later.', 'Later Abba will light the candles.', true],
    ['g3-67', 'Abba will come home soon.', 'Soon Abba will come home.', true], ['g3-67', 'Zeidy will visit tomorrow.', 'Tomorrow Zeidy will visit.', true],
    ['g3-67', 'Yesterday Hop hid in a boot.', 'Hop hid in a boot yesterday.', true], ['g6-35', 'Rabbi Gold came too.', 'rabbi Gold came too.', false],
    /* a capitals lesson (low:false, small decoys): the sentence tile 'we' first takes its capital; the small decoys 'in' and 'on' first stay small and wrong */
    ['g5-54', 'In the spring we visit Zeidy.', 'We visit Zeidy in the spring.', true], ['g5-54', 'In the spring we visit Zeidy.', 'in the spring we visit Zeidy.', false],
    ['g5-54', 'On Monday Cody went to Baltimore.', 'on Monday Cody went to Baltimore.', false], ['g5-54', 'On Monday Cody went to Baltimore.', 'On Monday Cody went to Baltimore.', true]];
  for (const W of [1366, 390]) {
    const ctx = await browser.newContext({ viewport: { width: W, height: W < 500 ? 844 : 768 }, hasTouch: W < 500, deviceScaleFactor: 1 }), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e).slice(0, 150)));
    await ctx.addInitScript(() => { if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
    await ctx.route('**/*', r => { const u = new URL(r.request().url()); if (u.host !== 'v2.test') return r.abort();
      let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(dist, p.slice(1));
      return f.startsWith(dist) && fs.existsSync(f) && fs.statSync(f).isFile() ? r.fulfill({ body: fs.readFileSync(f), contentType: T[path.extname(f)] || 'application/octet-stream' }) : r.fulfill({ status: 404, body: '' }); });
    let page = '';
    try {
      for (const [lesson, n, order, want] of CASES) {
        const tag = W + ' ' + lesson + ' "' + order + '"';
        if (page !== lesson) { page = lesson; await pg.goto('http://v2.test/grammar/' + lesson + '.html'); await pg.waitForFunction(() => window.PV && window.__pv && window.GR, null, { timeout: 30000 });
          for (let s = 0; s < 40 && await pg.evaluate(() => window.__pv.id !== 'practice'); s++) { await pg.evaluate(() => PV.go()); await pg.waitForTimeout(120); } }
        const it = lessonBuilds(lesson + '.js').find(x => x.n === n), low = it ? it.low : true; if (!it) { bad(tag + ': the lesson has no build "' + n + '"'); continue; }
        await pg.evaluate(x => { const o = GR.build(x.n, 'Build it.', 'The sentence.', x.extra, { low: x.low }); o.alt = x.alt; window.__res = null;   /* 'check': judged at Check */
          PV.ask(PV.L.screens.find(s => s.id === 'practice'), o, 'check', function (r) { window.__res = r; }); }, { n: it.n, extra: it.extra, alt: it.alt, low: it.low });
        await pg.waitForSelector('#wbw [data-wb]', { timeout: 8000 });
        const tiles = await pg.evaluate(() => [...document.querySelectorAll('#wbw [data-wb]')].map(b => b.innerText.trim())), used = new Set();
        let miss = null;
        for (const w of order.match(WTOK)) { let i = tiles.findIndex((t, j) => !used.has(j) && t === w); if (i < 0) i = tiles.findIndex((t, j) => !used.has(j) && t.toLowerCase() === w.toLowerCase());
          if (i < 0) { miss = w; break; } used.add(i); await pg.locator('#wbw [data-wb="' + i + '"]').click(); await pg.waitForTimeout(50); }
        if (miss) { bad(tag + ': no tile "' + miss + '" (tiles ' + JSON.stringify(tiles) + ')'); continue; }
        const line = await pg.evaluate(() => document.querySelector('.wbline').innerText.replace(/\s+/g, ' ').trim());
        await pg.locator('#wbk').click(); await pg.waitForFunction(() => window.__res !== null, null, { timeout: 8000 }).catch(() => {});
        const got = await pg.evaluate(() => window.__res);
        if (got !== want) bad(tag + ': judged ' + (got === true ? 'right' : got === false ? 'wrong' : 'nothing') + ', should be ' + (want ? 'right' : 'wrong') + ' (his line: ' + line + ')');
        else ok(tag + ': judged ' + (want ? 'right' : 'wrong') + ' (his line: ' + line + ')');
        await pg.waitForTimeout(250);
      }
      if (errs.length) bad(W + ': page errors ' + errs.slice(0, 2).join(' | '));
    } catch (e) { bad(W + ': ' + String(e).split('\n')[0].slice(0, 200)); }
    await ctx.close();
  }
  fs.rmSync(dist, { recursive: true, force: true });
  return out;
};
if (require.main === module) (async () => { const { chromium } = require('playwright'); const b = await chromium.launch(); const r = await module.exports(b); await b.close();
  r.fails.forEach(x => console.log(' F ' + x)); r.oks.forEach(x => console.log(' ok ' + x)); console.log('FAILS ' + r.fails.length); console.log('OKS ' + r.oks.length); process.exit(r.fails.length ? 1 : 0); })();
