// Royal Journey seat D (privacy and voice): made-up readers only, synthetic microphone only, nothing recorded.
// Run: node kriah-site/public/royal/privacy/tests/play-privacy.js [shots dir]
// 1. the rules (node): consent declined, yes without training, a teacher cannot answer, withdraw, delete
// 2. the screens (browser, 1366x768 and 390x844, mouse, keys and touch): consent card, teacher-later, reload keeps it, delete
// 3. the microphone taken away mid-session (permission revoked, unplugged, back) seen without ever opening it
// 4. storage isolation on lane A's real journey: 1.0's keys on the same site are never read into or changed; 2.0 writes only royal- keys
// 5. no request leaves the page
const path = require('path'), http = require('http'), fs = require('fs');
const PUB = path.join(__dirname, '..', '..', '..'), PICS = path.join(PUB, '..', '..', 'art', 'pics'), SHOTS = process.argv[2] || null;
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if(!c) fails++; };

/* ---------- 1. the rules ---------- */
globalThis.KKConsent = require(path.join(PUB, 'consent.js'));
const P = require(path.join(PUB, 'royal', 'privacy', 'privacy.js')), K = globalThis.KKConsent;
{ const r = {key:'synth-a', name:'Ari'};
  ok(P.needsConsent(r) && P.forMic(r).record === null, 'new reader: consent not asked yet, recording unknown (off)');
  K.give(r, {rec:false, train:true, by:'parent'});
  ok(P.forMic(r).record === false && P.forMic(r).train === false && !P.mayUpload(r), 'declined: no recording, no training (a yes to training without recording is dropped), nothing sent');
  const r2 = {key:'synth-b', name:'Dovi'}; K.give(r2, {rec:true, train:false, by:'guardian'});
  ok(P.forMic(r2).record === true && P.forMic(r2).train === false, 'recording yes, training no: kept apart');
  ok(!P.mayUpload(r2), 'private preview: nothing uploaded even with a yes');
  let threw = false; try{ K.give({key:'synth-c'}, {rec:true, by:'teacher'}); }catch(e){ threw = true; }
  ok(threw, 'a teacher cannot give the permission');
  const rk = r2.consent.rk; K.give(r2, {rec:true, train:true, by:'guardian'});
  ok(P.withdraw(r2) === 'all' && P.forMic(r2).record === false && r2.consent.rk === rk && r2.consent.log.length === 3, 'withdraw: all off, his key and the log kept (so a later delete can be honoured)');
  const DB = {readers:{a:{key:'a'}, b:{key:'b'}}, last:'a'};
  ok(P.forget(DB, 'a') && !DB.readers.a && DB.last === 'b' && !P.forget(DB, 'zz'), 'delete: the reader is gone, the device moves to the next reader');
  ok(P.OWN.test('royal-journey-v1') && !P.OWN.test('kriahsite:db') && !P.OWN.test('kk:cere'), '2.0 keys are told apart from 1.0 keys'); }

/* ---------- the browser parts ---------- */
const types = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp'};
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]);
  const f = u.startsWith('/art/') ? path.join(PICS, path.basename(u)) : path.join(PUB, u.endsWith('/') ? u + 'index.html' : u);
  if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type':types[path.extname(f)] || 'text/plain'}); fs.createReadStream(f).pipe(r); });
async function shot(p, name){ if(SHOTS){ fs.mkdirSync(SHOTS, {recursive:true}); await p.waitForTimeout(300); await p.screenshot({path:path.join(SHOTS, name + '.png'), fullPage:true}); } }
/* a synthetic microphone: the page sees permission and devices we set; getUserMedia is counted (it must never be called here) */
const fakeMic = () => { const S = window.__mic = {perm:'granted', dev:true, opened:0, ps:null};
  const status = {get state(){ return S.perm; }, onchange:null}; S.ps = status;
  navigator.permissions.query = d => d && d.name === 'microphone' ? Promise.resolve(status) : Promise.reject(new Error('x'));
  const md = navigator.mediaDevices, et = new EventTarget();
  md.enumerateDevices = () => Promise.resolve(S.dev ? [{kind:'audioinput', deviceId:'synthetic'}] : []);
  md.addEventListener = et.addEventListener.bind(et); md.removeEventListener = et.removeEventListener.bind(et);
  md.getUserMedia = () => { S.opened++; return Promise.reject(Object.assign(new Error('no'), {name:'NotAllowedError'})); };
  window.__micSet = (perm, dev) => { const pc = perm !== S.perm; S.perm = perm; const dc = dev !== S.dev; S.dev = dev; if(pc && status.onchange) status.onchange(); if(dc) et.dispatchEvent(new Event('devicechange')); }; };

(async () => {
  const {chromium} = require('playwright');
  await new Promise(res => srv.listen(0, res)); const base = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch();
  for(const [W, H, how] of [[1366, 768, 'mouse'], [1366, 768, 'keys'], [390, 844, 'touch']]){
    const tag = W + '-' + how, ctx = await b.newContext({viewport:{width:W, height:H}, hasTouch:how === 'touch'}), p = await ctx.newPage();
    const errs = [], away = []; p.on('pageerror', e => errs.push(e.message));
    p.on('request', q => { if(!q.url().startsWith(base) || q.method() !== 'GET') away.push(q.method() + ' ' + q.url()); });
    await p.addInitScript(fakeMic);
    const act = async sel => { if(how === 'touch') await p.tap(sel); else if(how === 'keys'){ await p.focus(sel); await p.keyboard.press(/radio/.test(await p.$eval(sel, e => e.type || '')) ? 'Space' : 'Enter'); } else await p.click(sel); };
    /* 2. consent: Save waits for question 1 and who; question 2 is off while 1 is no */
    await p.goto(base + '/royal/privacy/'); await p.waitForSelector('.rp-parent'); await act('.rp-parent'); await p.waitForSelector('.rp-card .kkconsent');
    await shot(p, tag + '-1-consent');
    ok(await p.$eval('.rp-card .rj-go', e => e.disabled), tag + ': Save waits for the answers');
    await act('input[name="kkc-rec"][value="no"]'); await act('input[name="kkc-who"][value="parent"]');
    ok(await p.$eval('#kkc-train', e => e.disabled), tag + ': no recording: question 2 is off');
    await act('input[name="kkc-rec"][value="yes"]');
    ok(!(await p.$eval('#kkc-train', e => e.disabled)) && await p.$eval('input[name="kkc-train"][value="no"]', e => e.checked), tag + ': recording yes: question 2 opens, starts at No (nothing ticked for him)');
    const fit = await p.evaluate(() => [...document.querySelectorAll('.rp-card button, .rp-card .kkc-yn')].every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 1 && r.height >= 40; }));
    ok(fit, tag + ': every answer and button is on the screen and big enough to tap');
    await act('.rp-card .rj-go'); await p.waitForSelector('#rp-panel');
    const c = await p.evaluate(() => { const r = window.RoyalPrivacyPage.DB().readers.t1; return r.consent && {rec:r.consent.rec.yes, by:r.consent.rec.by, train:r.consent.train.yes}; });
    ok(c && c.rec === true && c.by === 'parent' && c.train === false, tag + ': saved: recording yes by his parent, training no');
    await shot(p, tag + '-2-panel');
    await p.reload(); await p.waitForSelector('#rp-panel');
    ok(/Recording: yes \(parent\)/.test(await p.textContent('#rp-panel')), tag + ': reload: the answers are still there (resume)');
    await act('[data-rp="off"]'); await p.waitForSelector('#rp-panel');
    ok(/Recording: no/.test(await p.textContent('#rp-panel')), tag + ': turn recording off from For grown-ups');
    /* teacher sets him up: recording stays off, teaching goes on, the parent can answer later */
    await p.evaluate(() => { localStorage.setItem('royal-privacy-test-v1', JSON.stringify({readers:{t2:{key:'t2', name:'Yanky'}}, last:'t2'})); });
    await p.reload(); await p.waitForSelector('.rp-teacher'); await act('.rp-teacher'); await p.waitForSelector('#rp-panel');
    ok(/Not answered yet \(a teacher set him up\)/.test(await p.textContent('#rp-panel')), tag + ': a teacher sets him up: recording off, asked later');
    /* 3. the microphone taken away and given back, never opened */
    await p.waitForFunction(() => document.getElementById('rp-mic').dataset.state === 'ready');
    await p.evaluate(() => window.__micSet('denied', true)); const s1 = await p.waitForFunction(() => document.getElementById('rp-mic').dataset.state === 'denied', null, {timeout:3000}).then(() => 1, () => 0);
    await p.evaluate(() => window.__micSet('granted', false)); const s2 = await p.waitForFunction(() => document.getElementById('rp-mic').dataset.state === 'unplugged', null, {timeout:3000}).then(() => 1, () => 0);
    await p.evaluate(() => window.__micSet('granted', true)); const s3 = await p.waitForFunction(() => document.getElementById('rp-mic').dataset.state === 'ready', null, {timeout:3000}).then(() => 1, () => 0);
    ok(s1 && s2 && s3, tag + ': microphone blocked, unplugged and back are each seen at once');
    ok(await p.evaluate(() => window.__mic.opened) === 0, tag + ': the microphone was never opened');
    /* delete */
    await act('[data-rp="del"]'); await shot(p, tag + '-3-delete'); await act('[data-rp="yes"]');
    const gone = await p.evaluate(() => { const d = JSON.parse(localStorage.getItem('royal-privacy-test-v1')); return !Object.keys(d.readers).length && d.last === null; });
    ok(gone, tag + ': delete: nothing about him is left on the device');
    ok(!errs.length, tag + ': no page errors ' + errs.join(' / ')); ok(!away.length, tag + ': no request left the page ' + away.slice(0, 3).join(' '));
    await ctx.close(); }

  /* 4. storage isolation on lane A's real journey (same site as 1.0) */
  { const ctx = await b.newContext({viewport:{width:1366, height:768}}), p = await ctx.newPage(), errs = [], away = [];
    const fonts = new Set(); p.on('pageerror', e => errs.push(e.message)); p.on('request', q => { if(/fonts\.(googleapis|gstatic)\.com/.test(q.url()) && q.method() === 'GET') return fonts.add(new URL(q.url()).host); if(!q.url().startsWith(base) || q.method() !== 'GET') away.push(q.method() + ' ' + q.url()); });
    await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    const ONE = {'kriahsite:db':JSON.stringify({boys:{b1:{id:'b1', name:'Made Up'}}, states:{b1:{x:1}}, classes:{}, codes:{}}), 'kriah:last':'b1', 'kriah:role':'parent', 'kk:cere':'1', 'kriahsite:mute':'0', 'kk:shutday':'Mon Dec 21 2026'};
    await p.goto(base + '/royal/privacy/'); await p.evaluate(o => { localStorage.clear(); for(const k in o) localStorage.setItem(k, o[k]); }, ONE);
    await p.addInitScript(() => { const g = Storage.prototype.getItem; window.__read1 = []; Storage.prototype.getItem = function(k){ if(this === localStorage && !/^royal-/.test(k)) window.__read1.push(k); return g.call(this, k); }; });
    await p.goto(base + '/royal/'); await p.waitForSelector('.rj-go');
    await p.click('.rj-go'); await p.fill('#rjname', 'Isolation'); await p.click('.rj-go'); await p.waitForSelector('.rp-teacher, .rj-adult'); if(await p.$('.rp-teacher')) await p.click('.rp-teacher'); await p.waitForSelector('.rj-adult'); await p.click('.rj-adult');
    for(let i = 0; i < 3; i++){ const s = await p.waitForSelector('.rj-strip.on .rj-ok', {timeout:8000}).catch(() => null); if(!s) break; await p.click('.rj-ok'); await p.waitForTimeout(250); }
    await p.reload(); await p.waitForSelector('.rj-go');
    const st = await p.evaluate(() => { const r1 = window.__read1.slice(), o = {}; for(let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return {all:o, read1:r1}; });
    const changed = Object.keys(ONE).filter(k => st.all[k] !== ONE[k]), extra = Object.keys(st.all).filter(k => !(k in ONE) && !/^royal-/.test(k));
    ok(!changed.length, "isolation: 1.0's keys are unchanged after a 2.0 session " + changed.join(' '));
    ok(!extra.length && Object.keys(st.all).some(k => /^royal-/.test(k)), '2.0 wrote only royal- keys ' + extra.join(' '));
    const r1 = [...new Set(st.read1)];
    ok(!r1.length, "2.0 (and the 1.0 files it loads read only) never read 1.0's saved keys " + r1.join(' '));
    ok(!errs.length, 'isolation run: no page errors ' + errs.join(' / ')); ok(!away.length, 'isolation run: no request left the page (other than the font) ' + away.slice(0, 3).join(' '));
    if(fonts.size) console.log('NOTE for A: the page asks ' + [...fonts].join(', ') + ' for its fonts (a GET with no reader data; the school may want the fonts served from this site)');
    await ctx.close(); }

  await b.close(); srv.close();
  console.log(fails ? `FAILS ${fails}` : 'all ok'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
