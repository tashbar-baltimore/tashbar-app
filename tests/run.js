/* Tashbar test kit. Run: node tests/run.js   (options by environment variable)
     SAMPLE=40      how many lessons to play start-to-finish (spread evenly over all lessons; default 40)
     PLAY=ID,ID     also play these lesson ids (or id prefixes, e.g. LK.CHU.L03)
     ALL=1          play every lesson (slow: about 2 hours)
     UPDATE=1       rewrite tests/baseline.json from this run (use only when a number is meant to change)
     PAGES=4        how many kid pages play lessons side by side (default 4; PAGES=1 plays them all on one page, as before)
     LANE=keser     the Keser-only lane: static checks, art library, 2.0 and Keser checks and Keser tests only (CI uses it for keser/ + art/ changes)
     LANE=quick     the quick lane: static checks, art library, the site built from this repository (page, staff page, parts, every
                    world picture) and the sign-in screen opened as a made-up boy (CI uses it for changes only in web/ tools/ docs/ art/)
     PART=1/2       play only this part of the lessons (sampled lessons and One Bite bites, every 2nd one starting with the 1st);
                    everything else runs in full. CI runs every part on its own machine and passes only if every part passed.
   Everything runs against a pretend server with made-up kids. No Google account, no real student data.
   Fails on: a file that does not parse, a changed web-app access setting, a lesson pack that does not match
   ContentPacks.js, any page error or console error, a lesson that cannot be built or played to "mastered",
   or MORE check questions whose answer was never taught than tests/baseline.json allows. */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const { chromium } = require('playwright');
const B = require('./lib/build.js');
const fails = [], notes = [], report = { timings: {}, counts: {} };
const fail = m => { fails.push(m); console.log('FAIL  ' + m); }, ok = m => console.log('ok    ' + m);
/* DISK WATCHDOG (candidate; GitHub runs 51564429903, 51570004467, 51574669431 died of a full disk at about 22-25 minutes and lost their logs).
   A separate small process (the kit's own long steps block timers): every 20 s it checks the free space; under DISK_MIN_GB (2) it prints the
   biggest folders and FAILs, then stops the kit, while the log can still be kept. It ends by itself when the kit ends. */
require('child_process').spawn(process.execPath, ['-e', `
  const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), kit = ${process.pid}, MIN = ${Number(process.env.DISK_MIN_GB || 2)};
  const alive = () => { try { process.kill(kit, 0); return true; } catch (e) { return false; } };
  setInterval(() => { if (!alive()) process.exit(0); const st = fs.statfsSync('/'), free = st.bavail * st.bsize / 1e9; if (free >= MIN) return;
    const big = []; for (const top of ['/tmp', os.homedir(), ${JSON.stringify(path.join(__dirname, '..'))}, path.join(os.homedir(), '.cache')]) { try { const kids = fs.readdirSync(top).map(x => path.join(top, x)); let o = ''; try { o = cp.execFileSync('du', ['-xsm', '--', ...kids], { encoding: 'utf8', maxBuffer: 32 << 20, timeout: 60000 }); } catch (e) { o = String(e.stdout || ''); } o.split('\\n').filter(Boolean).forEach(l => big.push(l)); } catch (e) {} }
    big.sort((x, y) => parseInt(y) - parseInt(x));
    process.stdout.write('FAIL  disk nearly full (' + free.toFixed(2) + ' GB free); biggest folders (MB): ' + big.slice(0, 20).join(' | ') + '\\n');
    try { process.kill(kit, 'SIGTERM'); } catch (e) {} setTimeout(() => process.exit(1), 3000); }, Number(process.env.DISK_EVERY_MS || 20000));`], { stdio: ['ignore', 'inherit', 'inherit'] }).unref();

const PART = (() => { const m = /^(\d+)\/(\d+)$/.exec(process.env.PART || '1/1'); const k = m ? +m[1] : 0, n = m ? +m[2] : 0;
  if (!(n >= 1 && k >= 1 && k <= n)) { console.log('FAIL  PART must look like 1/2 (got "' + process.env.PART + '")'); process.exit(1); }
  return { k: k - 1, n, mine: (_, i) => i % n === k - 1, tag: n > 1 ? ' (part ' + k + ' of ' + n + ')' : '' }; })();

function staticChecks() {
  const files = fs.readdirSync(B.SRC);
  for (const f of files.filter(x => x.endsWith('.js'))) { try { new vm.Script(fs.readFileSync(path.join(B.SRC, f), 'utf8'), { filename: f }); } catch (e) { fail('src/' + f + ' does not parse: ' + String(e).slice(0, 120)); } }
  for (const f of files.filter(x => x.endsWith('.html'))) {            /* every script block in an add-on must parse */
    const t = fs.readFileSync(path.join(B.SRC, f), 'utf8'); const re = /<script>([\s\S]*?)<\/script>/g; let m, n = 0;
    while ((m = re.exec(t))) { n++; if (/<\?/.test(m[1])) continue; try { new vm.Script(m[1], { filename: f + '#' + n }); } catch (e) { fail('src/' + f + ' script block ' + n + ' does not parse: ' + String(e).slice(0, 120)); } }
  }
  const base = {}; files.forEach(f => { const b = f.replace(/\.(js|html)$/, ''); (base[b] = base[b] || []).push(f); });
  Object.values(base).filter(v => v.length > 1).forEach(v => fail('Apps Script forbids a .js and .html with the same name: ' + v.join(', ')));
  const mf = JSON.parse(fs.readFileSync(path.join(B.SRC, 'appsscript.json'), 'utf8'));
  if (!mf.webapp || mf.webapp.access !== 'ANYONE_ANONYMOUS') fail('appsscript.json webapp.access must stay ANYONE_ANONYMOUS'); else ok('web-app access is ANYONE_ANONYMOUS');
  if (fs.existsSync(path.join(B.ROOT, '.clasprc.json'))) fail('.clasprc.json (a sign-in token) is in the repository folder');
  const T = B.packTable(); let bad = 0;
  for (const [name, p] of Object.entries(T)) {
    const fp = path.join(B.PACKS, name + '.html'); if (!fs.existsSync(fp)) { fail('packs/' + name + '.html is missing'); bad++; continue; }
    const b = fs.readFileSync(fp); const h = crypto.createHash('sha256').update(b).digest('hex');
    if (h !== p[1] || b.length !== p[2]) { fail('packs/' + name + '.html does not match ContentPacks.js (sha256 ' + h.slice(0, 12) + ', ' + b.length + ' bytes; table says ' + p[1].slice(0, 12) + ', ' + p[2] + ')'); bad++; }
  }
  if (!bad) ok(Object.keys(T).length + ' lesson packs match ContentPacks.js');
  try { const wm = require('./lib/writemin.js').source(); wm.fails.forEach(fail); wm.oks.forEach(ok); } catch (e) { fail('writing check crashed: ' + String(e).slice(0, 200)); }   /* gap A3a: a write is never right on its own */
  report.counts.packs = Object.keys(T).length;
  picsCheck();
  conflictMarks();
  /* SHARED ART LIBRARY (HoS 2026-11-24): every file in art/ cataloged, sources and licences recorded, size limits, no duplicates */
  try { const a = require('./lib/art.js')(); a.fails.forEach(fail); a.oks.forEach(ok); } catch (e) { fail('art library check crashed: ' + String(e).slice(0, 200)); }
  /* CSS FONT SHORTHAND (gap A4, issue #402): no "font:<size> inherit", which the browser drops */
  try { const cf = require('./lib/cssfont.js')(); cf.fails.forEach(fail); cf.oks.forEach(ok); } catch (e) { fail('CSS font check crashed: ' + String(e).slice(0, 200)); }
  /* LESSON DATA FILES (B1b): a listed lesson must be in the data file it names (two PRs once shared a file name and 6 lessons vanished) */
  try { const cd = require('./lib/corefiles.js')(); cd.fails.forEach(fail); cd.oks.forEach(ok); } catch (e) { fail('lesson data files check crashed: ' + String(e).slice(0, 200)); }
  try { const uf = require('./lib/unitfiles.js')(); uf.fails.forEach(fail); uf.oks.forEach(ok); } catch (e) { fail('unit files check crashed: ' + String(e).slice(0, 200)); }
  /* SPACE (HoS 2026-12-01): no screenshots stored under docs/ (tests/lib/nopics.js) */
  try { const np = require('./lib/nopics.js')(); np.fails.forEach(fail); np.oks.forEach(ok); } catch (e) { fail('no-screenshots check crashed: ' + String(e).slice(0, 200)); }
  /* ONE DOOR (HoS approval 2026-12-01, docs/ONE-DOOR.md): doors into the old screens may only go down (tests/onedoor-baseline.json) */
  try { const od = require('./lib/onedoor.js')(); od.fails.forEach(fail); od.oks.forEach(ok); } catch (e) { fail('one door check crashed: ' + String(e).slice(0, 200)); }
  /* DELETED, NOT HIDDEN (HoS 2026-12-02): old files and routes the cleanup deleted may not come back (tests/lib/deleted.js) */
  try { const dl = require('./lib/deleted.js')(); dl.fails.forEach(fail); dl.oks.forEach(ok); } catch (e) { fail('deleted-for-good check crashed: ' + String(e).slice(0, 200)); }
  /* Kriyah Kingdom's little books: every word read mark by mark and its sound spelled back (kriah-site/tests/check-library.js) */
  try { require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../kriah-site/tests/check-library.js')], {stdio: 'pipe'}); ok('Kriyah library: every word and sound checked'); }
  catch (e) { fail('Kriyah library check: ' + String((e.stdout || '') + (e.stderr || '') || e).slice(0, 600)); }
  /* Kriyah Kingdom, THE ONE SYSTEM: made-up boys walk the whole course (kriah-site/tests/spine.test.js) */
  try { require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../kriah-site/tests/spine.test.js')], {stdio: 'pipe'}); ok('Kriyah system: made-up boys walk the course, gaps found and repaired'); }
  catch (e) { fail('Kriyah system check: ' + String((e.stdout || '') + (e.stderr || '') || e).slice(0, 600)); }
  /* Kriyah Kingdom, HEART: first-minute wins, the guide's memory lines, days this month, praise (kriah-site/tests/heart.test.js) */
  try { require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../kriah-site/tests/heart.test.js')], {stdio: 'pipe'}); ok('Kriyah heart: first-minute wins, welcome back, growth against himself, praise'); }
  catch (e) { fail('Kriyah heart check: ' + String((e.stdout || '') + (e.stderr || '') || e).slice(0, 600)); }
  /* Kriyah Kingdom, one door, one ladder: every old feature has its home, no old door left (kriah-site/tests/check-onedoor.js) */
  try { require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../kriah-site/tests/check-onedoor.js')], {stdio: 'pipe'}); ok('Kriyah one door: every old feature has its home, no old door left'); }
  catch (e) { fail('Kriyah one door: ' + String((e.stdout || '') + (e.stderr || '') || e).slice(0, 600)); }

  /* Kriyah Kingdom, the General's voice: the machine voice never says a Hebrew word or a nekudah sound (kriah-site/tests/check-voice.js) */
  try { require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../kriah-site/tests/check-voice.js')], {stdio: 'pipe'}); ok('Kriyah voice: the machine voice never says Hebrew'); }
  catch (e) { fail('Kriyah voice: ' + String((e.stdout || '') + (e.stderr || '') || e).slice(0, 600)); }

  /* Kriyah Kingdom, the rebbe's group lesson: only what every boy in the group was taught (kriah-site/tests/check-grouplesson.js) */
  try { require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../kriah-site/tests/check-grouplesson.js')], {stdio: 'pipe'}); ok('Kriyah group lesson: only what was taught'); }
  catch (e) { fail('Kriyah group lesson: ' + String((e.stdout || '') + (e.stderr || '') || e).slice(0, 600)); }
  /* Kriyah Kingdom, the listener's clip export: only his reading is kept, nothing that names anyone, on made-up clips (kriah-site/tests/clip-export.test.js) */
  try { require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../kriah-site/tests/clip-export.test.js')], {stdio: 'pipe'}); ok('Kriyah clip export: only his reading, no names'); }
  catch (e) { fail('Kriyah clip export: ' + String((e.stdout || '') + (e.stderr || '') || e).slice(0, 600)); }

  /* Kriyah Kingdom: a boy's saved state has no list inside a list (the server refuses it) and comes back whole (kriah-site/tests/check-pack.js) */
  try { require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../kriah-site/tests/check-pack.js')], {stdio: 'pipe'}); ok('Kriyah saved state: saves on the server and comes back whole'); }
  catch (e) { fail('Kriyah saved state: ' + String((e.stdout || '') + (e.stderr || '') || e).slice(0, 600)); }

  /* Kriyah Kingdom, a second reader (seat CHECK): every item's sound read again by a reader written apart from the lists (kriah-site/tests/check-reader2.js) */
  try { require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../kriah-site/tests/check-reader2.js')], {stdio: 'pipe'}); ok('Kriyah second reader: every item read again, sounds agree'); }
  catch (e) { fail('Kriyah second reader: ' + String((e.stdout || '') + (e.stderr || '') || e).slice(0, 600)); }

  /* Kriyah Kingdom, THE ONE SYSTEM: every lesson's fixed item list, checked letter by letter (kriah-site/tests/check-items.js) */
  try { require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../kriah-site/tests/check-items.js')], {stdio: 'pipe'}); ok('Kriyah item lists: every item taught-only, printed-page, sounded, clean'); }
  catch (e) { fail('Kriyah item lists check: ' + String((e.stdout || '') + (e.stderr || '') || e).slice(0, 600)); }
  /* Kriyah Kingdom, THE ONE SYSTEM's proof: look-alike, forgetting and placed boys walk all 62 lessons (kriah-site/tests/sim-system.js) */
  try { require('child_process').execFileSync(process.execPath, [require('path').join(__dirname, '../kriah-site/tests/sim-system.js')], {stdio: 'pipe', env: Object.assign({}, process.env, {SIM_SWEEP: '1'})}); ok('Kriyah proof: taught-only items, every gap back in 3 days and repaired, placement from every point, every skill forgotten (sweep)'); }
  catch (e) { fail('Kriyah proof (sim-system): ' + String((e.stdout || '') + (e.stderr || '') || e).slice(0, 600)); }
  /* ONE FILE PER UNIT (src/Units.js, HoS 2026-11-29): every src/U_*.html must be named in TL_UNIT_FILES, or it would silently not load */
  { const uj = fs.readFileSync(path.join(B.SRC, 'Units.js'), 'utf8'), named = new Set((uj.match(/'U_[A-Z0-9_]+'/g) || []).map(x => x.slice(1, -1)));
    const uf = files.filter(f => /^U_.*\.html$/.test(f)).map(f => f.replace(/\.html$/, '')), miss = uf.filter(n => !named.has(n));
    miss.forEach(n => fail('src/' + n + '.html is a unit file that src/Units.js TL_UNIT_FILES does not name, so it would not load (unit files are U_<row>.html, row as on BOARD.md)'));
    if (!miss.length) ok('one file per unit: ' + uf.length + ' unit file(s), each named in Units.js (' + named.size + ' units listed)'); }
}

/* No leftover merge-conflict marks in any text file in the repository (25 Nov: #484 left them in docs/CORE-GROWTH-LANES.md). */
function conflictMarks() {
  const { execFileSync } = require('child_process'); let list = [];
  try { list = execFileSync('git', ['ls-files'], { cwd: B.ROOT, stdio: 'pipe', maxBuffer: 64 << 20 }).toString().split('\n').filter(Boolean); } catch (e) { ok('conflict marks: not a git checkout, skipped'); return; }
  const TEXT = /\.(js|mjs|cjs|json|html|css|md|txt|yml|yaml|py|sh|csv)$/i; let bad = 0, n = 0;
  for (const f of list.filter(x => TEXT.test(x))) {
    let t; try { t = fs.readFileSync(path.join(B.ROOT, f), 'utf8'); } catch (e) { continue; } n++;
    const lines = t.split('\n'); for (let i = 0; i < lines.length; i++) if (/^(<{7}|>{7})( |$)/.test(lines[i])) { fail(f + ':' + (i + 1) + ' has a leftover merge-conflict mark'); bad++; break; }
  }
  if (!bad) ok('no merge-conflict marks in ' + n + ' text files');
}

/* PICS-1: every picture link must pass tools/pics-check.js (real screen, real file, licence recorded, size limits,
   no marks on question screens, labels only with words the screen's "how" line teaches). */
function picsCheck() {
  const { execFileSync } = require('child_process'), os = require('os');
  const tmp = path.join(os.tmpdir(), 'tl-screens-' + process.pid + '.json');
  try {
    execFileSync('python3', [path.join(B.ROOT, 'tools', 'pics-screens.py'), tmp], { stdio: 'pipe' });
    const out = execFileSync('node', [path.join(B.ROOT, 'tools', 'pics-check.js'), path.join(B.SRC, 'RealPics.html'), tmp, path.join(B.ROOT, 'art', 'pics')], { stdio: 'pipe' }).toString().trim().split('\n').pop();
    ok('pictures: ' + out);
  } catch (e) {
    const lines = String((e.stdout || '') + (e.stderr || '') || e).trim().split('\n');
    lines.slice(0, -1).slice(0, 40).forEach(l => fail('pictures: ' + l)); fail('pictures: ' + lines[lines.length - 1]);
  } finally { try { fs.unlinkSync(tmp); } catch (e) {} }
}

/* QUICK LANE: build the site from this repository the way firebase-deploy does (TL_FROM_REPO=1 node web/build.js) into a temporary
   folder, then check what a boy's browser needs is there: the student page, the staff page, the lesson parts and every world picture. */
function quickSite() {
  const { execFileSync } = require('child_process'), os = require('os'), OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'tl-site-'));
  try {
    execFileSync('node', [path.join(B.ROOT, 'web', 'build.js')], { cwd: B.ROOT, stdio: 'pipe', maxBuffer: 64 << 20, env: Object.assign({}, process.env, { TL_FROM_REPO: '1', TL_OUT: OUT }) });
    const need = ['index.html', 'boot.js', 'sw.js', 'page-hash.json', 'parts/manifest.json', 'staff/index.html'].filter(f => !fs.existsSync(path.join(OUT, f)));
    if (need.length) fail('quick lane: the site build is missing ' + need.join(', '));
    const m = JSON.parse(fs.readFileSync(path.join(OUT, 'parts', 'manifest.json'), 'utf8')), lost = (m.order || []).filter(h => !fs.existsSync(path.join(OUT, 'parts', h + '.js')));
    if (!(m.order || []).length || lost.length) fail('quick lane: lesson parts missing from the site build (' + lost.length + ' of ' + (m.order || []).length + ')');
    const src = fs.readFileSync(path.join(B.SRC, 'ClassMode.html'), 'utf8'), y = src.match(/const YCW_ART=\{([\s\S]*?)\};/), want = [];
    if (y) y[1].replace(/'([a-z0-9-]+)':(\d+)/g, (_, n, k) => { k = +k; if (k > 1) for (let i = 1; i <= k; i++) want.push(n + '-' + i + '.webp'); else want.push(n + '.webp'); });
    const miss = want.filter(f => !fs.existsSync(path.join(OUT, 'pics', f)));
    if (!want.length || miss.length) fail('quick lane: world pictures missing from the site build: ' + (miss.slice(0, 8).join(', ') || 'YCW_ART not found'));
    if (!need.length && !lost.length && want.length && !miss.length) ok('quick lane: the site builds from this repository: student and staff pages, ' + m.order.length + ' lesson parts, all ' + want.length + ' world pictures');
  } catch (e) { fail('quick lane: the site build failed: ' + String((e.stderr || '') + (e.stdout || '') || e).trim().split('\n').slice(-3).join(' | ').slice(0, 400)); }
  finally { try { fs.rmSync(OUT, { recursive: true, force: true }); } catch (e) {} }
}

/* Keser Girls 3.0 (keser/README.md): every test a Keser piece brings in keser/tests/*.js runs here */
async function keserTests(browser) {
  try { const KT = path.join(__dirname, '..', 'keser', 'tests'); if (fs.existsSync(KT)) for (const f of fs.readdirSync(KT).filter(x => x.endsWith('.js')).sort()) {
      try { const r = await require(path.join(KT, f))(browser); (r.fails || []).forEach(fail); (r.oks || []).forEach(ok); } catch (e) { fail('Keser test ' + f + ' crashed: ' + String(e).slice(0, 200)); } } } catch (e) { fail('Keser tests could not run: ' + String(e).slice(0, 200)); }
}

const FAKE = ({ tools, parts }) => {
  window.__calls = {}; window.__srvErr = []; let rev = 0;
  const api = { msBootstrap: () => ({ version: 't', students: [] }), msAppUrl: () => 'https://example.invalid/app', msQuestTools: () => tools,
    msQuestToolsParts: have => { const got = {}; (have || []).forEach(h => got[h] = 1); const send = {}; parts.order.forEach(h => { if (!got[h]) send[h] = parts.parts[h]; }); return { v: 2, order: parts.order, parts: send }; },
    msSignInCode: () => ({ ok: true, token: 't', role: 'kid', sid: 'TEST-01', name: 'Test Kid' }),
    msLoad: () => ({ role: 'kid', sid: 'TEST-01', roster: [{ id: 'TEST-01', name: 'Test Kid' }], states: {} }),
    msSave: (t, sid, st) => ({ ok: true, balance: Number(st && st.balance) || 0, ledger: (st && st.ledger) || [], rev: ++rev }), soundLoad: () => null, pfHello: () => ({ show: false }) };
  const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
    return (...a) => { window.__calls[k] = (window.__calls[k] || 0) + 1; setTimeout(() => { try { okf && okf(api[k] ? api[k](...a) : null); } catch (e) { window.__srvErr.push(k + ': ' + e); nof && nof(e); } }, 20); }; } });
  window.google = { script: { run: chain(null, null), host: { close() {}, setHeight() {} } } };
};

async function openPage(browser, html, init, throttle, staffSession) {
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } }); if (staffSession) await ctx.addInitScript(() => { try { sessionStorage.setItem('tl-session', JSON.stringify({ role: 'staff', sid: null, at: Date.now(), token: 't' })); } catch (e) {} }); if (init) await ctx.addInitScript(FAKE, init); else await ctx.addInitScript(FAKE, { tools: { css: '', js: '' }, parts: { order: [], parts: {} } });
  /* the test boy is an active boy: code taps are not pointer events, so without this the real 5-quiet-minutes auto sign-out (src/SignOutBar.html)
     fires in the middle of long runs and wipes A.st / A.play ("Cannot set properties of null", "skipped Your turn"). A synthetic wheel event is what
     SignOutBar counts as activity; nothing else in the app listens for it, and it changes nothing on the page. */
  await ctx.addInitScript(() => { setInterval(() => { try { document.documentElement.dispatchEvent(new WheelEvent('wheel', { bubbles: true })); } catch (e) {} }, 30000); });
  const pg = await ctx.newPage(); const errs = [];
  pg.on('pageerror', e => errs.push('page error: ' + String(e).slice(0, 240)));
  pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console error: ' + m.text().slice(0, 240)); });
  /* the content store (job T): /texts/<ID>.json is served from texts/ the way web/build.js publishes it, so a lesson can open a real text */
  const TXP = [path.join(__dirname, '..', 'tools', 'core', 'texts.js'), path.join(process.cwd(), 'tools', 'core', 'texts.js')].find(p => fs.existsSync(p));
  let TX = null; const realText = id => { if (!TX) { TX = {}; try { require(TXP).load().out.forEach(t => { TX[t.id] = t; }); } catch (e) {} } return TX[id]; };
  await pg.route('**/*', r => { const u = r.request().url(); if (u === 'http://app.test/') return r.fulfill({ contentType: 'text/html', body: html });
    const m = /\/texts\/([A-Za-z0-9.]+)\.json$/.exec(u), t = m && realText(m[1]); return t ? r.fulfill({ contentType: 'application/json', body: JSON.stringify(t) }) : r.abort(); });
  if (throttle) { const cdp = await ctx.newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle }); }
  return { ctx, pg, errs };
}

async function kidTests(browser) {
  const K = B.kid(); K.loadErrors.forEach(e => fail('server file failed to load: ' + e));
  /* timings, CPU slowed 4x like a school Chromebook */
  { const { ctx, pg, errs } = await openPage(browser, K.page, K, 4); const t0 = Date.now(); await pg.goto('http://app.test/', { waitUntil: 'commit' });
    await pg.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /^\s*[0-9]\s*$/.test(b.textContent)), null, { timeout: 90000 }); report.timings.signInPadMs = Date.now() - t0;
    await pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }).catch(() => fail('lesson add-ons did not finish loading in 3 minutes')); report.timings.allLessonsLoadedMs = Date.now() - t0;
    const t1 = Date.now(); await pg.evaluate(() => { SRV.token = 't'; const me = { id: 'TEST-01', name: 'Test Kid' }; if (!ROSTER.some(x => x.id === me.id)) ROSTER.push(me); A.st = loadStudent(me); A.session = 0; A.view = 'hub'; render(); });
    await pg.waitForFunction(() => document.body.innerText.length > 200, null, { timeout: 60000 }); report.timings.kidHomeMs = Date.now() - t1; await pg.waitForTimeout(3000);
    report.counts.serverCallsToKidHome = Object.values(await pg.evaluate(() => window.__calls)).reduce((a, b) => a + b, 0);
    await pg.setViewportSize({ width: 390, height: 800 }); await pg.waitForTimeout(500); fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); await pg.screenshot({ path: path.join(__dirname, 'out', 'kid-home-phone.png') });
    errs.forEach(e => fail('kid page (timing run): ' + e)); await ctx.close(); }
  /* K-1 FIRST (tests/lib/k1fast.js): on a K-1 Chromebook the K boy's PLAY shows fast */
  try { const kf = await require('./lib/k1fast.js')(browser, openPage, K); kf.fails.forEach(fail); kf.oks.forEach(ok); } catch (e) { fail('K-1 first check crashed: ' + String(e).slice(0, 200)); }
  /* 2.0 (v2/README.md): every test a 2.0 piece brings in v2/tests/*.js runs here; each exports async (browser) => { fails, oks } */
  /* V2SHARD=skip (GitHub, candidate): the 2.0 tests run in their own shards on fresh machines (tests/v2shard.js, the 'shard' job), not here */
  if (process.env.V2SHARD === 'skip') ok('2.0 tests: run by tests/v2shard.js in the workflow\'s 2.0 test shards (every file of v2/tests, once)');
  else try { const V2T = path.join(__dirname, '..', 'v2', 'tests'); if (fs.existsSync(V2T)) for (const f of fs.readdirSync(V2T).filter(x => x.endsWith('.js')).sort()) {
      /* each 2.0 test may build the whole site into a temp folder (about 315 MB with the full core); 26 never remove it, and on GitHub's runner
         the copies filled the disk (candidate run 51564429903: 'No space left on device'). Remove only the temp folders this test made, after it ends;
         Playwright's own folders stay. No check is skipped or changed. */
      const TMP = require('os').tmpdir(), had = new Set(fs.readdirSync(TMP));
      try { const r = await require(path.join(V2T, f))(browser); (r.fails || []).forEach(fail); (r.oks || []).forEach(ok); } catch (e) { fail('2.0 test ' + f + ' crashed: ' + String(e).slice(0, 200)); }
      for (const d of fs.readdirSync(TMP)) if (!had.has(d) && !/^playwright/i.test(d)) { try { if (fs.statSync(path.join(TMP, d)).isDirectory()) fs.rmSync(path.join(TMP, d), { recursive: true, force: true }); } catch (e) {} }
      /* disk guard (candidate GitHub runs 51564429903 and 51570004467 died of a full disk, which also lost their logs): say the free space after
         each 2.0 test, and if it falls under 2.5 GB, FAIL with the test and the biggest folders, and stop the 2.0 tests so the log survives */
      try { const st = fs.statfsSync('/'), free = st.bavail * st.bsize / 1e9; console.log('disk  after 2.0 test ' + f + ': ' + free.toFixed(1) + ' GB free');
        if (free < 2.5) { const { execFileSync } = require('child_process'), big = []; for (const top of [TMP, path.join(__dirname, '..'), require('os').homedir()]) { try { execFileSync('du', ['-xsm', '--', ...fs.readdirSync(top).map(x => path.join(top, x))], { encoding: 'utf8', maxBuffer: 16 << 20 }).split('\n').filter(Boolean).forEach(l => big.push(l)); } catch (e) { if (e.stdout) String(e.stdout).split('\n').filter(Boolean).forEach(l => big.push(l)); } }
          big.sort((x, y) => parseInt(y) - parseInt(x)); fail('disk nearly full after 2.0 test ' + f + ' (' + free.toFixed(1) + ' GB free); biggest folders (MB): ' + big.slice(0, 12).join(' | ')); break; } } catch (e) {}
    } } catch (e) { fail('2.0 tests could not run: ' + String(e).slice(0, 200)); }
  await keserTests(browser);
  /* lessons */
  /* the lessons page, plus PAGES-1 more kid pages opened the same way: the sampled lessons and the One Bite bites are shared out over them
     and played side by side (the kit had grown past 40 minutes on one page). Every lesson is still played once, with the same checks. */
  const kidPage = async () => { const P = await openPage(browser, K.page, K, 0); await P.pg.goto('http://app.test/');
    await P.pg.waitForFunction(() => window.TLT && typeof BANK_ALL !== 'undefined' && Object.keys(BANK_ALL).length > 500, null, { timeout: 180000 }); await P.pg.waitForTimeout(20000); return P; };
  const [main, ...extra] = await Promise.all(Array.from({ length: Math.max(1, Number(process.env.PAGES || 4)) }, kidPage));
  const { ctx, pg, errs } = main, pages = [pg].concat(extra.map(P => P.pg));
  const audit = await pg.evaluate(() => { const out = { skills: 0, broken: [], untaught: [] }; const low = x => String(x == null ? '' : x).toLowerCase().replace(/\s+/g, ' ').trim();
    for (const id of Object.keys(BANK_ALL)) { out.skills++; let items; try { items = buildMission(id); } catch (e) { out.broken.push(id + ': cannot build (' + String(e).slice(0, 80) + ')'); continue; }
      if (!items || !items.length) { out.broken.push(id + ': no questions'); continue; }
      items.forEach((it, i) => { if (it._bad) out.broken.push(id + ' #' + i + ': ' + it._bad); if (it.t === 'mc' && (!it.shown || it.shown.indexOf(it.correct) < 0)) out.broken.push(id + ' #' + i + ': right answer is not among the choices'); });
      if (typeof GEN !== 'undefined' && GEN[id]) continue;
      const taught = low(JSON.stringify(items.filter(x => x.phase !== 'check')) + JSON.stringify((window.TL_TEACH || {})[id] || '') + JSON.stringify((window.ONE_BITE || {})[id] || ''));   /* a hand-written One Bite is teaching the boy sees */
      items.filter(x => x.phase === 'check' && (x.t === 'mc' || x.t === 'type') && typeof x.correct === 'string' && x.correct.length > 2).forEach(x => { const a = low(JSON.stringify(x.correct).slice(1, -1)); if (a && taught.indexOf(a) < 0) out.untaught.push(id + ' | ' + String(x.q).slice(0, 70) + ' | ' + x.correct.slice(0, 40)); }); }
    return out; });
  report.counts.lessons = audit.skills; report.counts.checkAnswersNeverTaught = audit.untaught.length; report.untaught = audit.untaught;
  audit.broken.forEach(b => fail('broken lesson: ' + b)); if (!audit.broken.length) ok(audit.skills + ' lessons build with well-formed questions');
  const all = (await Promise.all(pages.map(p => p.evaluate(() => { window.OB_LIVE = 'off'; window.TL_CHEM_SING = false; return Object.keys(BANK_ALL); }))))[0]; let ids = [];   /* the engine's own flow; One Bite has its own test below. The Chemdas song screen (TorahTracks.html) waits for a tap before LK.CHEM.L04.* starts, so it is switched off here like One Bite. */
  if (process.env.ALL) ids = all; else { const n = Math.max(1, Number(process.env.SAMPLE || 40)); const step = Math.max(1, Math.floor(all.length / n)); for (let i = 0; i < all.length && ids.length < n; i += step) ids.push(all[i]);
    (process.env.PLAY || '').split(',').filter(Boolean).forEach(p => all.filter(id => id.indexOf(p) === 0).forEach(id => { if (ids.indexOf(id) < 0) ids.push(id); })); }
  let done = 0; const mine = ids.filter(PART.mine);
  const played = (await Promise.all(pages.map((p, k) => (async () => { const out = [];
    for (let i = k; i < mine.length; i += pages.length) { const id = mine[i]; out.push([i, await p.evaluate(async id => { const sleep = ms => new Promise(r => setTimeout(r, ms)); const o = { id, steps: 0, noBox: 0 };
      try { document.dispatchEvent(new Event('wheel')); A.overlay = null; SRV.token = 't'; SRV.states = {}; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); A.session = 0; A.view = 'hub';
        const pre = id.split('.')[0], map = /^(LK|HEB)$/.test(pre) ? 'LK' : /^(READ|WRIT|LANG)$/.test(pre) ? 'READ' : /^(SS|SOC|FACT)$/.test(pre) ? 'SS' : /^(COMP|VOC)$/.test(pre) ? 'COMP' : pre; const subj = WORLD[pre] ? pre : WORLD[map] ? map : Object.keys(WORLD)[0];
        startMission(subj, id, 'skill'); const p = A.play;
        while (A.view === 'play' && A.play === p && o.steps < 80) { o.steps++; A.overlay = null; render(); const it = p.items[p.i]; const el = document.querySelector('.play'); if (!el) { o.err = 'no lesson screen at question ' + p.i; break; }
          if (it.phase !== 'check' && it.phase !== 'warm' && !/How to do it/i.test(el.innerHTML)) o.noBox++;
          p.shownAt = 0; p.cool = 0; if (it.t === 'write') p.text = new Array((it.min || 5) + 2).join('word ');
          answer(it.t === 'num' ? String(it.a) : it.t === 'write' ? p.text : it.correct); if (!(p.fb && p.fb.ok)) { o.err = 'right answer not accepted at question ' + p.i + ' (' + it.t + '): ' + String(it.q).slice(0, 60); break; }
          await sleep(5); next(); await sleep(5); }
        o.m = !!(A.st && A.st.skills[id] && A.st.skills[id].m); } catch (e) { o.err = String(e && e.stack || e).slice(0, 240); } return o; }, id)]); }
    return out; })()))).flat().sort((x, y) => x[0] - y[0]).map(x => x[1]);
  for (const r of played) { const id = r.id;
    if (!r.m || r.err) fail('lesson ' + id + ' did not play to mastered: ' + (r.err || 'not mastered after ' + r.steps + ' questions')); else done++;
    if (r.noBox) notes.push(id + ': ' + r.noBox + ' teach or practice screen(s) with no "How to do it" box'); }
  /* THE MAP ENGINE (GameMap.html; its old map home was deleted 2026-12-02, docs/ONE-DOOR.md: the new shell is every boy's home and
     tests/lib/shell-*.js check it). From a real kmMyMap answer (tests/lib/kidmap.js, made-up boys): no old page is drawn; the level check is
     off (HoS 2026-12-01) and Play goes straight into his next lesson; today's 3 rounds with the games locked until they are done; a lesson
     that is not ready says so and opens nothing. */
  try { const km = require('./lib/kidmap.js')();
    const g = await pg.evaluate(async M => { const sleep = ms => new Promise(r => setTimeout(r, ms)), o = {};
      A.overlay = null; A.play = null; SRV.token = 't'; window.TL_MAP = M; A.st = loadStudent({ id: M.sid, name: 'Made-up Boy A' }); A.view = 'hub'; GM.sid = ''; render(); await sleep(60);
      const gm = document.getElementById('gm'); o.oldPage = !!(gm && gm.children.length) || !!document.querySelector('#gm-nav button,.gm-hts,.gm-goal');
      o.gmOn = document.body.classList.contains('gm-on');
      const S = window.GM_STATE ? GM_STATE() : null; o.state = !!S; if (S) { o.pick = S.pick && S.pick.now; o.rounds = (S.P.rounds || []).length; o.open = !!S.P.open; o.name = S.name(o.pick || ''); }
      window.GM_PLAY(M.subjects.MATH.now); await sleep(300); o.play = A.view === 'play' && A.play && A.play.id; const cf = document.getElementById('pf-cf'); if (cf) { o.lc = true; cf.remove(); }
      A.play = null; A.view = 'hub'; render(); await sleep(40);
      window.GM_PLAY('NOPE.NONE.L01.01'); await sleep(80); o.nope = A.view === 'hub' && /not ready/i.test((document.getElementById('gm-toast') || {}).textContent || '');
      window.TL_MAP = null; A.st = loadStudent({ id: 'TEST-01', name: 'Test Kid' }); render(); await sleep(30); return o; }, km.map);
    const want = km.map.names[km.map.subjects.MATH.now] || [];
    if (km.map.lc && ['MATH', 'READ'].some(k => (km.map.lc[k] || []).some(v => v === 1))) fail('map engine: level check off (HoS 2026-12-01), but the made-up boy\'s map still has a level check waiting');
    else if (g.oldPage) fail('map engine: the old map home is deleted, but something of it was drawn');
    else if (!g.gmOn || !g.state) fail('map engine: the home must be marked (gm-on) and GM_STATE must answer (got ' + JSON.stringify(g) + ')');
    else if (g.play !== km.map.subjects.MATH.now || g.lc) fail('map engine: Play must go straight into his next lesson, no level check (got ' + g.play + ')');
    else if (g.rounds !== 3 || g.open) fail('map engine: today\'s 3 rounds with the games locked until they are done (got ' + g.rounds + ' rounds, open ' + g.open + ')');
    else if (!g.nope) fail('map engine: a lesson that is not ready must say so and open nothing');
    else ok('map engine: no old page drawn; Play goes straight into ' + (want[0] || g.play) + '; 3 rounds today, games locked until done; a lesson that is not ready says so');
    /* THE NEW SHELL (docs/SHELL-CONTRACT.md): every tests/lib/shell-*.js file checks its own places on the page (each restores the page afterwards) */
    for (const f of require('fs').readdirSync(require('path').join(__dirname, 'lib')).filter(f => /^shell-[a-z0-9-]+\.js$/.test(f)).sort()) {
      try { const sr = await require('./lib/' + f).page(pg, km.map); sr.fails.forEach(fail); sr.oks.forEach(ok); } catch (e) { fail('new shell test ' + f + ' crashed: ' + String(e && e.stack || e).slice(0, 300)); }
    }
    try { const yp = await require('./lib/classesbucket.js').page(pg); yp.fails.forEach(fail); yp.oks.forEach(ok); } catch (e) { fail('your classes & bucket page test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  }
  catch (e) { fail('map home test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  /* CORE GROWTH (tests/lib/core.js, job T): every core lesson reached the page, no clash with an existing lesson */
  try { const cg = await require('./lib/core.js').page(pg); cg.fails.forEach(fail); cg.oks.forEach(ok); } catch (e) { fail('core skills page check crashed: ' + String(e).slice(0, 200)); }
  /* A WRITE IS NEVER RIGHT ON ITS OWN (tests/lib/writemin.js, gap A3a): blank and short pieces fail, grade minimums */
  try { const wm = await require('./lib/writemin.js').page(pg); wm.fails.forEach(fail); wm.oks.forEach(ok); } catch (e) { fail('writing page check crashed: ' + String(e).slice(0, 200)); }
  /* A LESSON NEVER STARTS WITHOUT ITS ACTIVITY KINDS (tests/lib/latekinds.js, gap A6): the new kinds are in the kit the moment it exists */
  try { const lk = await require('./lib/latekinds.js').page(pg); lk.fails.forEach(fail); lk.oks.forEach(ok); } catch (e) { fail('late kinds check crashed: ' + String(e).slice(0, 200)); }
  /* EVERY LIVE WRITING UNIT ENDS IN A WORKSHOP PIECE (tests/lib/unitpieces.js, gap A3c): Grade 2+ W13 units, at the grade minimum */
  try { const up = await require('./lib/unitpieces.js').page(pg); up.fails.forEach(fail); up.oks.forEach(ok); } catch (e) { fail('writing units check crashed: ' + String(e).slice(0, 200)); }
  /* SCIENCE INDEX NAMES (tests/lib/sciindex.js, issue #391): staff see the same name as the Science lesson a boy really gets */
  try { const si = await require('./lib/sciindex.js').page(pg); si.fails.forEach(fail); si.oks.forEach(ok); } catch (e) { fail('science index page check crashed: ' + String(e).slice(0, 200)); }
  /* ONE BITE player (tests/lib/onebite.js) */
  try { const ob = await require('./lib/onebite.js')(pg, pages.slice(1), PART); ob.fails.forEach(fail); ob.oks.forEach(ok); Object.assign(report.counts, ob.counts); }
  catch (e) { fail('One Bite test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  /* PICS-2 teaching pictures (tests/lib/teachpics.js): TODAY WE LEARN, WATCH ME and passages show a linked picture and do not break the screen */
  try { const tp = await require('./lib/teachpics.js')(pg); tp.fails.forEach(fail); tp.oks.forEach(ok); }
  catch (e) { fail('teaching pictures test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  /* QUALITY GATE + K-1 GAMES ONLY (HoS 2026-11-22: "we need guardrails"): new lessons must meet the quality rules, listed ones may not get worse */
  try { const q = await require('./lib/obquality.js')(pg); q.fails.forEach(fail); q.oks.forEach(ok); Object.assign(report.counts, q.counts); } catch (e) { fail('quality gate crashed: ' + String(e).slice(0, 200)); }
  try { const k = await require('./lib/k1home.js')(pg); k.fails.forEach(fail); k.oks.forEach(ok); } catch (e) { fail('K-1 games-only check crashed: ' + String(e).slice(0, 200)); }
  try { const w = await require('./lib/signin.js')(pg); w.fails.forEach(fail); w.oks.forEach(ok); } catch (e) { fail('sign-in check crashed: ' + String(e).slice(0, 200)); }
  try { const gm = await require('./lib/games.js').page(pg); gm.fails.forEach(fail); gm.oks.forEach(ok); } catch (e) { fail('games page check crashed: ' + String(e).slice(0, 200)); }
  try { const gt = await require('./lib/gametower.js').page(pg); gt.fails.forEach(fail); gt.oks.forEach(ok); } catch (e) { fail('word tower page check crashed: ' + String(e).slice(0, 200)); }   /* THE WORD TOWER (Games G-E1W) */
  try { const gw = await require('./lib/gamekit.js').page(pg); gw.fails.forEach(fail); gw.oks.forEach(ok); } catch (e) { fail('game kit world check crashed: ' + String(e).slice(0, 200)); }   /* THE GAME KIT's world (Games G-KIT, gate 0 b) */
  try { const gc = await require('./lib/gamecheck.js').page(pg); gc.fails.forEach(fail); gc.oks.forEach(ok); } catch (e) { fail('game checks page crashed: ' + String(e).slice(0, 200)); }   /* THE GAME CHECKS for every game (Games G-KIT, gate 0 d) */
  try { const gk = await require('./lib/kingdom.js').page(pg); gk.fails.forEach(fail); gk.oks.forEach(ok); } catch (e) { fail('kingdom page check crashed: ' + String(e).slice(0, 200)); }   /* MY KINGDOM (Games G-META) */
  /* BLOCK BUILDERS workbook (tests/lib/blockbuilders.js, HoS 2026-11-22) */
  try { const bb = await require('./lib/blockbuilders.js')(pg); bb.fails.forEach(fail); bb.oks.forEach(ok); Object.assign(report.counts, bb.counts); }
  catch (e) { fail('Block Builders test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  /* CHUMASH & TIMELINE LAB, its own curriculum (tests/lib/chumashlab.js, 2026-11-26) */
  try { const cl = await require('./lib/chumashlab.js')(pg); cl.fails.forEach(fail); cl.oks.forEach(ok); }
  catch (e) { fail('Chumash Lab test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  /* Store Fun tab (tests/lib/storefx.js, HoS 2026-11-22): no two items share a name, a picture, a tap blast, a trail or nearly the same app colors */
  /* THE BUTTON SYSTEM (tests/lib/uikit.js, src/UiKit.html, HoS 2026-11-23): every part of the kit, measured inside the real page */
  try { const uk = await require('./lib/uikit.js')(pg); uk.fails.forEach(fail); uk.oks.forEach(ok); }
  catch (e) { fail('button system test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  /* CHANUKAH OLIVE OIL (tests/lib/oiltrail.js, src/OilTrail.html, HoS 2026-11-23) */
  try { const ot = await require('./lib/oiltrail.js')(pg); ot.fails.forEach(fail); ot.oks.forEach(ok); }
  catch (e) { fail('olive oil test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  /* CHANUKAH SUFGANIYAH JELLY TRAIL (tests/lib/jellytrail.js, src/JellyTrail.html, HoS 2026-11-24) */
  try { const jt = await require('./lib/jellytrail.js')(pg); jt.fails.forEach(fail); jt.oks.forEach(ok); } catch (e) { fail('jelly trail test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const sf = require('./lib/storefx.js'), n = sf.names(), e = await sf.effects(pg); n.fails.concat(e.fails).forEach(fail);
    if (!n.fails.length && !e.fails.length) ok('store Fun tab: ' + n.count + ' items, no two share a name, picture, tap blast, trail or app colors (closest app colors: ' + (e.closest && e.closest.d) + ')'); }
  catch (e) { fail('store check crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  report.counts.lessonsPlayed = mine.length; report.counts.lessonsMastered = done; report.counts.screensWithNoHowToBox = notes.length; if (done === mine.length) ok(done + ' of ' + mine.length + ' sampled lessons played to mastered' + (PART.n > 1 ? PART.tag + ', ' + ids.length + ' in all' : ''));
  (await pg.evaluate(() => window.__srvErr)).forEach(e => fail('server call failed: ' + e)); errs.forEach(e => fail('kid page: ' + e)); await ctx.close();
  for (const P of extra) { (await P.pg.evaluate(() => window.__srvErr)).forEach(e => fail('server call failed: ' + e)); P.errs.forEach(e => fail('kid page: ' + e)); await P.ctx.close(); }
}

async function staffTests(browser) {
  const S = B.staff(); if (!S.page) return fail('staff portal did not build: ' + S.error);
  const { ctx, pg, errs } = await openPage(browser, S.page, null, 4, true); const t0 = Date.now(); await pg.goto('http://app.test/', { waitUntil: 'commit' });
  await pg.waitForFunction(() => document.body && document.body.innerText.trim().length > 20, null, { timeout: 60000 }).catch(() => fail('staff portal showed nothing in 60 seconds')); report.timings.staffFirstScreenMs = Date.now() - t0;
  await pg.waitForTimeout(3000); report.counts.serverCallsStaffFirstScreen = Object.values(await pg.evaluate(() => window.__calls)).reduce((a, b) => a + b, 0);
  await pg.screenshot({ path: path.join(__dirname, 'out', 'staff-first-screen.png') }); errs.forEach(e => fail('staff portal: ' + e)); if (!errs.length) ok('staff portal first screen opens with no errors'); await ctx.close();
}

(async () => {
  staticChecks();
  /* KESER-ONLY LANE (HoS 2026-11-26): the test check runs LANE=keser for a pull request that changes only keser/ and art/ (and at least one keser/ file).
     Such a change cannot reach 1.0 or 2.0 code, so the boys' lesson and staff pages are not played; everything that CAN be affected still runs:
     every static check above (files parse, packs, picture links, conflict marks, the art library), the 2.0 and Keser checks, and every Keser test. */
  if (process.env.LANE === 'keser') {
    const browser = await chromium.launch();
    try { await keserTests(browser); } catch (e) { fail('Keser lane crashed: ' + String(e && e.stack || e).slice(0, 400)); }
    await browser.close();
    try { const v = require('./lib/v2check.js')(); v.fails.forEach(fail); v.oks.forEach(ok); } catch (e) { fail('2.0 check crashed: ' + String(e).slice(0, 200)); }
    try { const k = require('./lib/kesercheck.js')(); k.fails.forEach(fail); k.oks.forEach(ok); } catch (e) { fail('Keser Girls 3.0 check crashed: ' + String(e).slice(0, 200)); }
    console.log('\nKESER-ONLY LANE: boys\' lesson and staff pages not played (this change touches only keser/ and art/)');
    console.log(fails.length ? '\n' + fails.length + ' FAILURE(S)' : '\nALL TESTS PASSED'); process.exit(fails.length ? 1 : 0);
  } else if (process.env.LANE === 'quick') {
    /* QUICK LANE (Esti 2026-11-29, issue #806: "yes build it"): a pull request that changes ONLY web/, tools/, docs/ and art/ cannot change
       a lesson, the app code (src/) or a pack, so the lessons are not played. Everything such a change CAN break still runs: every static
       check above (files, packs, picture links, conflict marks, the art library and the world pictures on the site), a real site build
       from this repository (what firebase-deploy publishes), and the sign-in screen opened as a made-up boy. */
    try { quickSite(); } catch (e) { fail('quick lane site build crashed: ' + String(e && e.stack || e).slice(0, 400)); }
    const browser = await chromium.launch();
    try { const K = B.kid(); K.loadErrors.forEach(e => fail('server file failed to load: ' + e));
      const { ctx, pg, errs } = await openPage(browser, K.page, K); await pg.goto('http://app.test/', { waitUntil: 'commit' });
      await pg.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /^\s*[0-9]\s*$/.test(b.textContent)), null, { timeout: 90000 })
        .then(() => ok('quick lane: the sign-in keypad shows for a made-up boy'), () => fail('quick lane: the sign-in keypad did not show in 90 seconds'));
      await pg.waitForTimeout(2000); errs.forEach(e => fail('kid page (quick lane): ' + e)); await ctx.close(); }
    catch (e) { fail('quick lane sign-in check crashed: ' + String(e && e.stack || e).slice(0, 400)); }
    await browser.close();
    console.log('\nQUICK LANE: lessons and staff pages not played (this change touches only web/, tools/, docs/ and art/)');
    console.log(fails.length ? '\n' + fails.length + ' FAILURE(S)' : '\nALL TESTS PASSED'); process.exit(fails.length ? 1 : 0);
  } else if (process.env.LANE) { console.log('FAIL  LANE must be "keser", "quick" or not set (got "' + process.env.LANE + '")'); process.exit(1); }
  const browser = await chromium.launch();
  try { await kidTests(browser); await staffTests(browser); } catch (e) { fail('test run crashed: ' + String(e && e.stack || e).slice(0, 400)); }
  try { const v = require('./lib/v2check.js')(); v.fails.forEach(fail); v.oks.forEach(ok); } catch (e) { fail('2.0 check crashed: ' + String(e).slice(0, 200)); }
  try { const k = require('./lib/kesercheck.js')(); k.fails.forEach(fail); k.oks.forEach(ok); } catch (e) { fail('Keser Girls 3.0 check crashed: ' + String(e).slice(0, 200)); }   /* keser/README.md */
  try { const kr = await require('./lib/keserserver.js')(); kr.fails.forEach(fail); if (!kr.fails.length) ok('Keser girls\' records (server/keser.js, made-up girls): ' + kr.oks.length + ' rules hold: own database, own codes, a girl sees only herself, codes shown once, never logged'); }
  catch (e) { fail('Keser records test crashed: ' + String(e && e.stack || e).slice(0, 300)); }   /* Keser Girls 3.0 piece 1 */
  /* 2.0 SIGN-UP (HoS 2026-12-20): one new boy at a time, every field given, codes unique and hashed, a parent's own son only, level changes recorded, his day */
  try { const v = require('./lib/v2money.js')(); v.fails.forEach(fail); v.oks.forEach(m => ok('2.0 money: ' + m)); }
  catch (e) { fail('2.0 money test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { for (const mo of ['off', 'on']) { const v = await require('./lib/v2slice57.js')(undefined, mo); v.fails.forEach(fail); v.oks.concat(mo === 'off' ? v.gaps.map(g => 'NOTE gap: ' + g) : []).forEach(m => ok('2.0 G5-7 slice: ' + m)); } }
  catch (e) { fail('2.0 G5-7 slice test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const v = await require('./lib/v2signup.js')(); v.fails.forEach(fail); v.oks.forEach(m => ok('2.0 sign-up: ' + m)); }
  catch (e) { fail('2.0 sign-up test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  /* 2.0 GIVE WORK on the school server (src/V2Give.js) and the release candidate's TEST SCOPE (src/V2Boys.js V2B_TEST_BOYS): made-up people only */
  try { const v = await require('./lib/v2giveserver.js')(); v.fails.forEach(fail); v.oks.forEach(m => ok('2.0 Give Work (server): ' + m)); }
  catch (e) { fail('2.0 Give Work (server) test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const v = await require('./lib/v2scope.js')(); v.fails.forEach(fail); v.oks.forEach(m => ok('2.0 test scope: ' + m)); }
  catch (e) { fail('2.0 test scope test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const c = await require('./lib/canteen.js')(); c.fails.forEach(fail); if (!c.fails.length) ok('canteen on the Firebase engine: sell, same sale charged once, crew cashier, two kiosks at once, last sale, undo'); report.timings.canteenSaleMs = c.ms.sale; }
  catch (e) { fail('canteen test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const w = await require('./lib/writtenwork.js')(); w.fails.forEach(fail); if (!w.fails.length) ok('written work in the staff portal: a teacher sees what he handed in and approves it; a boy cannot'); }
  catch (e) { fail('written work test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const sl = await require('./lib/saveload.js')(); sl.fails.forEach(fail); sl.oks.forEach(ok); }   /* a class saving lessons at once: no "busy" (MS_State/MS_Evidence row-merge) */
  catch (e) { fail('class saving test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const cs = require('./lib/core.js').server(); cs.fails.forEach(fail); cs.oks.forEach(ok); } catch (e) { fail('core skills check crashed: ' + String(e).slice(0, 200)); }   /* CORE GROWTH: the one way to add a skill (src/CoreSkills.js) */
  try { const si = require('./lib/sciindex.js').server(); si.fails.forEach(fail); si.oks.forEach(ok); } catch (e) { fail('science index check crashed: ' + String(e).slice(0, 200)); }   /* issue #391: index names = real Science lessons; planned topics kept */
  try { const k = require('./lib/kidmap.js')(); k.fails.forEach(fail); if (!k.fails.length) ok("boy's own map (kmMyMap): rides with sign-in, only his own data, goal now, unit, Kodesh, growth; staff and bad tokens refused"); report.timings.kidMapMs = k.ms.map; report.timings.kidSignInWithMapMs = k.ms.signIn; }
  catch (e) { fail('kid map test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const gp = await require('./lib/gapmap.js').page(browser); gp.fails.forEach(fail); gp.oks.forEach(ok); } catch (e) { fail('gap map page test crashed: ' + String(e).slice(0, 300)); }   /* Games G-GAPMAP: the teacher's gap map (src/PortalGapMap.html) */
  try { const sp = await require('./lib/staffportal.js')(browser); sp.fails.forEach(fail); sp.oks.forEach(ok); } catch (e) { fail('staff portal test crashed: ' + String(e).slice(0, 300)); }   /* ONE DOOR: every portal tool opens its own page (the classic staff screen and its tests, staffcard.js and stafflook.js, are deleted) */
  try { const d = require('./lib/dailyplan.js').server(); d.fails.forEach(fail); d.oks.forEach(ok); }
  catch (e) { fail("today's list test crashed: " + String(e && e.stack || e).slice(0, 300)); }
  try { const yc = require('./lib/classesbucket.js')(); yc.fails.forEach(fail); yc.oks.forEach(ok); }   /* Your Classes & Bucket (src/ClassesBucket.js) */
  catch (e) { fail('your classes & bucket test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const ow = require('./lib/ownwork.js')(); ow.fails.forEach(fail); ow.oks.forEach(ok); } catch (e) { fail('own lessons and worksheets test crashed: ' + String(e && e.stack || e).slice(0, 300)); }   /* Give Work and Start class take a teacher's own lessons and worksheets (HoS 2026-12-14) */
  try { const co = require('./lib/canteenoffice.js')(); co.fails.forEach(fail); co.oks.forEach(ok); } catch (e) { fail('Canteen Office from the staff sign-in test crashed: ' + String(e && e.stack || e).slice(0, 300)); }   /* 2.0 Canteen Office opens on the staff sign-in, canteen or head role (HoS 2026-12-17) */
  try { const vg = require('./lib/v2give.js')(); vg.fails.forEach(fail); vg.oks.forEach(ok); } catch (e) { fail('2.0 lessons in Give Work test crashed: ' + String(e && e.stack || e).slice(0, 300)); }   /* Give Work gives approved 2.0 lessons as V2.<id> (HoS 2026-12-18) */
  try { const pmx = require('./lib/parentmsg.js')(); pmx.fails.forEach(fail); pmx.oks.forEach(ok); } catch (e) { fail('two-way parent messages test crashed: ' + String(e && e.stack || e).slice(0, 300)); }   /* a teacher's answer to a parent goes back to the parent (HoS 2026-12-14) */
  try { const fc = require('./lib/flagchecker.js')(); fc.fails.forEach(fail); fc.oks.forEach(ok); } catch (e) { fail('flag checker check crashed: ' + String(e).slice(0, 200)); }   /* HoS 2026-11-24: docs/FLAG-CHECKER.md */
  try { const rc = require('./lib/reportcard.js')(); rc.fails.forEach(fail); if (!rc.fails.length) ok('report cards (src/ReportCard.js, made-up boy): the score is the average of weekly scores (strong last days do not lift it), too little data says so, only the chosen period counts, the basis is given, a boy cannot open one'); } catch (e) { fail('report card check crashed: ' + String(e).slice(0, 200)); }
  try { const l = require('./lib/levelpass.js')(); l.fails.forEach(fail); if (!l.fails.length) ok('level checks and the 🎫 Level Pass: 25% before the check, full pay after, known skills skipped and not paid, one check per level, staff placement wins, no check = never cut'); report.timings.levelCheckStartMs = l.ms.start; report.timings.levelCheckSaveMs = l.ms.save; }
  catch (e) { fail('level pass test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  /* BONUS TESTS (HoS 2026-12-01, src/BonusTests.js): $5 for taking a Level Check or a unit check, paid once by the server */
  try { const bt = require('./lib/bonustests.js').server(); bt.fails.forEach(fail); bt.oks.forEach(ok); } catch (e) { fail('bonus tests (server) crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const gm = require('./lib/games.js').server(); gm.fails.forEach(fail); gm.oks.forEach(ok); } catch (e) { fail('games (server) crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const gd = require('./lib/gameduel.js').server(); gd.fails.forEach(fail); gd.oks.forEach(ok); } catch (e) { fail('game duel (server) crashed: ' + String(e && e.stack || e).slice(0, 300)); }   /* THE GAME DUEL (Games G-E8) */
  try { const gt = require('./lib/gametower.js').server(); gt.fails.forEach(fail); gt.oks.forEach(ok); } catch (e) { fail('word tower (server) crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  try { const gk = require('./lib/gamecheck.js').server(); gk.fails.forEach(fail); gk.oks.forEach(ok); } catch (e) { fail('game checks (server) crashed: ' + String(e && e.stack || e).slice(0, 300)); }   /* THE GAME CHECKS for every game (Games G-KIT, gate 0 d) */
  try { const gg = require('./lib/gapmap.js').server(); gg.fails.forEach(fail); gg.oks.forEach(ok); } catch (e) { fail('gap map (server) crashed: ' + String(e && e.stack || e).slice(0, 300)); }   /* Games G-GAPMAP (src/GameGapMap.js) */
  try { const gk = require('./lib/kingdom.js').server(); gk.fails.forEach(fail); gk.oks.forEach(ok); } catch (e) { fail('kingdom (server) crashed: ' + String(e && e.stack || e).slice(0, 300)); }   /* MY KINGDOM (Games G-META) */
  await browser.close();
  const bp = path.join(__dirname, 'baseline.json'); const base = fs.existsSync(bp) ? JSON.parse(fs.readFileSync(bp, 'utf8')) : null;
  if (process.env.UPDATE || !base) { fs.writeFileSync(bp, JSON.stringify({ checkAnswersNeverTaught: report.counts.checkAnswersNeverTaught, lessons: report.counts.lessons }, null, 1) + '\n'); console.log('baseline written'); }
  else { if (report.counts.checkAnswersNeverTaught > base.checkAnswersNeverTaught) fail('check questions whose answer is never taught went UP: ' + report.counts.checkAnswersNeverTaught + ' (baseline ' + base.checkAnswersNeverTaught + '). See tests/out/report.json "untaught".');
    if (report.counts.lessons < base.lessons) fail('lessons went DOWN: ' + report.counts.lessons + ' (baseline ' + base.lessons + ')'); }
  report.notes = notes; report.fails = fails; fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', 'report.json'), JSON.stringify(report, null, 1));
  console.log('\nTIMINGS (CPU slowed 4x): ' + JSON.stringify(report.timings)); console.log('COUNTS: ' + JSON.stringify(report.counts));
  console.log(fails.length ? '\n' + fails.length + ' FAILURE(S)' : '\nALL TESTS PASSED'); process.exit(fails.length ? 1 : 0);
})();
