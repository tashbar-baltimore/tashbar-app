/* Keser Girls 3.0, HER WORK IS SAVED (M. Heinemann 2026-12-08: "my students' progress hasn't been being saved"). A girl could open her home,
   her world or a lab without being signed in (her sign-in lives in one tab and runs out after 14 hours), do her work, and nothing was saved.
   With MADE-UP girls on a stand-in database and the real girls' records code (server/keser.js), as on the real site (not a look link):
   - home, her world, Rashi and Gematria send a girl who is not signed in to the sign-in screen;
   - when her sign-in runs out mid-lesson, a bar says "Sign in again to keep saving your work"; what she did meanwhile is saved once she signs
     back in; if a different girl signs in on that tab instead, none of it goes into her records;
   - on a look link (this computer's test page) the practice way in still works without a sign-in. */
const path = require('path'), os = require('os'), fs = require('fs'), cp = require('child_process'), http = require('http');
const ROOT = path.join(__dirname, '..', '..');
const K = require(path.join(ROOT, 'server', 'keser.js')), { fake } = require(path.join(ROOT, 'server', 'fakefs.js'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary' };
module.exports = async (browser) => {
  const fails = [], oks = [], out = fs.mkdtempSync(path.join(os.tmpdir(), 'keser-save-'));
  cp.execFileSync(process.execPath, [path.join(__dirname, '..', 'build.js')], { env: Object.assign({}, process.env, { KESER_OUT: out }), stdio: 'pipe' });
  const srv = http.createServer((q, r) => { const f = path.join(out, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!f.startsWith(out) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok)); const url = 'http://127.0.0.1:' + srv.address().port + '/';
  const shots = path.join(ROOT, 'tests', 'out'); fs.mkdirSync(shots, { recursive: true });
  const say = m => fails.push('Keser her work is saved: ' + m);
  try {
    const db = fake(); db.databaseId = 'keser'; const KEY = 'made-up-admin-key-for-tests-0123456789';
    const api = (fn, args, extra) => K.route(Object.assign({ api: 1, keser: fn, args }, extra || {}), '10.0.7.1', () => db, KEY);
    const lead = (await api('firstLead', ['Mrs. Made-up Lead'], { key: KEY })).result, LT = (await api('staffSignIn', [lead.code])).result.token;
    const a = (await api('addGirl', [LT, { first: 'Tova', grade: '5', cls: '5A' }])).result, b = (await api('addGirl', [LT, { first: 'Chaya', grade: '5', cls: '5A' }])).result;
    const stepsOf = id => [...db.docs.entries()].filter(([k, v]) => k.startsWith('steps/') && v.girl === id).length;
    const realCtx = async (w, h) => { const ctx = await browser.newContext({ viewport: { width: w, height: h } });
      await ctx.addInitScript(() => { window.KESER_API = 'http://keser-api.test/'; window.KESER_REAL = true; });
      await ctx.route('http://keser-api.test/**', async rt => { const res = await K.route(JSON.parse(rt.request().postData() || '{}'), '10.0.7.9', () => db, KEY); await rt.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(res) }); });
      return ctx; };
    const ctx = await realCtx(1366, 768), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/WebGL|GL Driver|favicon|Failed to load resource/i.test(m.text())) errs.push(m.text()); });

    /* 1. not signed in: every page of hers goes to the sign-in screen */
    for (const p of ['home.html', 'world.html', 'rashi/', 'gematria/']) {
      await pg.goto(url + p); await pg.waitForURL(/signin\.html/, { timeout: 8000 }).catch(() => say(p + ' opens without a sign-in (her work would not be saved)'));
    }
    /* 2. signed in: home opens and a step is saved */
    const A = (await api('signIn', [a.code])).result;
    const signIn = async g => pg.evaluate(([t, me]) => { sessionStorage.setItem('keser.girl', t); sessionStorage.setItem('keser.me', JSON.stringify(me)); }, [g.token, g.me]);
    await signIn(A); await pg.goto(url + 'home.html'); await pg.waitForTimeout(400);
    if (!/home\.html/.test(pg.url())) say('a signed-in girl was sent away from home');
    await pg.evaluate(() => { KGIRL.step('Rashi.Letter-match', 'aleph', true); }); await pg.waitForTimeout(3200);
    if (stepsOf(a.girl.id) !== 1) say('a signed-in girl\'s answer was not saved (' + stepsOf(a.girl.id) + ')');
    /* 3. her sign-in runs out mid-lesson */
    for (const [k, v] of db.docs.entries()) if (k.startsWith('sessions/') && v.id === a.girl.id) v.until = 1;
    await pg.evaluate(() => { KGIRL.step('Rashi.Letter-match', 'beis', true); }); await pg.waitForTimeout(3200);
    await pg.waitForSelector('#k-signbar', { timeout: 6000 }).catch(() => say('when her sign-in ran out, no bar asked her to sign in again'));
    if (!/Sign in again to keep saving your work/.test((await pg.textContent('#k-signbar').catch(() => '')) || '')) say('the bar should say "Sign in again to keep saving your work"');
    await pg.evaluate(() => { KGIRL.step('Rashi.Letter-match', 'gimmel', false); KGIRL.done('Rashi.Letter-match'); });
    await pg.screenshot({ path: path.join(shots, 'keser-save-signin-again.png') });
    if (stepsOf(a.girl.id) !== 1) say('steps after her sign-in ran out should wait, not be saved yet');
    await pg.click('#k-signbar a'); await pg.waitForURL(/signin\.html/, { timeout: 8000 }).catch(() => say('Sign in on the bar does not open the sign-in screen'));
    /* she signs back in (the same girl): what she did meanwhile is saved */
    const A2 = (await api('signIn', [a.code])).result; await signIn(A2); await pg.goto(url + 'world.html'); await pg.waitForTimeout(3600);
    if (stepsOf(a.girl.id) !== 4) say('after she signed back in, the 3 waiting steps should be saved (she has ' + stepsOf(a.girl.id) + ' of 4)');
    if (await pg.$('#k-signbar')) say('the "sign in again" bar stays after she signed back in');
    /* 4. her sign-in runs out, then a DIFFERENT girl signs in on that tab: none of it goes to her */
    for (const [k, v] of db.docs.entries()) if (k.startsWith('sessions/') && v.id === a.girl.id) v.until = 1;
    await pg.evaluate(() => { KGIRL.step('Rashi.Letter-match', 'dalet', true); }); await pg.waitForTimeout(3200);
    await pg.evaluate(() => { KGIRL.step('Rashi.Letter-match', 'hei', true); });
    const B = (await api('signIn', [b.code])).result; await signIn(B); await pg.goto(url + 'home.html'); await pg.waitForTimeout(3600);
    if (stepsOf(b.girl.id) !== 0) say('another girl signing in on the tab got the first girl\'s work');
    if (stepsOf(a.girl.id) !== 4) say('the first girl\'s records changed after another girl signed in');
    errs.forEach(e => say('page error: ' + e.slice(0, 160)));
    await ctx.close();
    /* 5. a look link: the practice way in still works without a sign-in */
    const c2 = await browser.newContext({ viewport: { width: 1366, height: 768 } }); const p2 = await c2.newPage();
    await p2.goto(url + 'home.html'); await p2.waitForTimeout(500); if (!/home\.html/.test(p2.url())) say('on a look link, home should open for the practice way in');
    await c2.close();
  } finally { srv.close(); }
  if (!fails.length) oks.push('Keser her work is saved: home, her world, Rashi and Gematria need a sign-in; when it runs out a bar asks her to sign in again and her work in between is saved once she does (never into another girl\'s records); look links keep the practice way in');
  return { fails, oks };
};
