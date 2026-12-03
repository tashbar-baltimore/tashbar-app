/* Staff screens on the REAL server code over a MADE-UP school (made-up teacher, made-up boys named "Made-up ...").
   Run: node tools/screens/staff.js OUT TAG [head|teacher] [steps]
   Steps (comma list, default all): home (the page as it opens: Today, since D7 item 1), today, startpick (not in the default), yc, assign, pick, bkt, acc, settings.
   Saves OUT/TAG-<step>-cb.png (1366x768) and -ph.png (390x844). Nothing here is part of the app.
   Same made-up school as tests/lib/classesbucket.js: the server runs in node (server/runtime.js); the page's google.script.run calls it. */
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const { createRuntime } = require(path.join(ROOT, 'server', 'runtime.js'));
const B = require(path.join(ROOT, 'tests', 'lib', 'build.js'));
const { chromium } = require('playwright');
const [OUT = '/tmp/staffshots', TAG = 'now', WHO = 'teacher', STEPS = 'home,today,yc,assign,pick,bkt,acc,settings'] = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });

function school() {
  const BOOK = 'SELFTEST_STAFFSHOTS', store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store }); if (rt.loadErrors.length) throw new Error('server: ' + rt.loadErrors.join('; '));
  const call = (fn, ...a) => rt.call(fn, a);
  const TABLES = JSON.parse(vm.runInContext('JSON.stringify(TABLES)', rt.ctx)), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  call('msBootstrap');
  if (!bk.tabs.MS_Staff) { bk.tabs.MS_Staff = { rows: [['Staff ID', 'Name', 'Code hash', 'Role', 'Active', 'Updated']] }; bk.order.push('MS_Staff'); }   /* staff accounts (pictures only) */
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const names = ['Avi', 'Baruch', 'Chaim', 'Dovid', 'Eli', 'Fishel', 'Gedalya', 'Hillel', 'Yitzy', 'Moshe', 'Nachum', 'Shmuel'];
  const boys = names.map((n, i) => ['MADEUP' + String(i + 1).padStart(2, '0'), 'Made-up ' + n, String(8100 + i), 'grade ' + (3 + (i % 4))]);
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'ss' + i; row[6] = H('ss' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  const day = 864e5, m = d => ({ m: true, at: Date.now() - d * day, first: true, stars: 3 }), SK = [['MATH.OPS.L05.03', 'MATH.OPS.L05.04', 'READ.VOC.L05.06'], ['MATH.OPS.L05.03'], ['READ.VOC.L05.06', 'MATH.OPS.L05.04']];
  const DASH = [{ sum: { w: 'Aleph-Beis Oasis', lv: 'Kaf to Mem', stars: 2 }, it: { alef: [4, 0, 1, 0, 1], beis: [3, 0, 1, 1, 1], gimmel: [2, 0, 1, 0, 1], daled: [1, 0, 1, 2, 1], hei: [3, 0, 1, 0, 1], vav: [1, 0, 1, 3, 1], zayin: [0, 0, -1, 0, 1] }, cur: 'W1.3' },
    { sum: { w: 'Nekudos Canyon', lv: 'Patach', stars: 1 }, it: { 'n.kometz': [3, 0, 1, 0, 1], 'n.patach': [1, 0, 1, 2, 1], 'beis.kometz': [2, 0, 1, 0, 1], 'mem.patach': [0, 0, 1, 1, 1] }, cur: 'W2.2', fm: 1 },
    { sum: { w: 'Aleph-Beis Oasis', lv: 'Aleph to Hei', stars: 0 }, it: { alef: [1, 0, 1, 0, 1], beis: [0, 0, -1, 2, 1] }, cur: 'W1.1' }];   /* Midbar Dash progress for the rebbe's view (made-up) */
  /* Teach (2026-12-01): a few made-up Grade 3 Math skills, mastered long ago (so Reports does not change), being worked on, or stuck (4 misses) */
  const T3 = [{ 'MATH.PV.L04.01': 'm', 'MATH.OPS.L04.04': 'm', 'MATH.OPS.L04.05': 'w' }, { 'MATH.PV.L04.01': 'm', 'MATH.OPS.L04.04': 'w' }, { 'MATH.PV.L04.01': 'm', 'MATH.OPS.L04.04': 's' }, { 'MATH.PV.L04.01': 'm' }, { 'MATH.OPS.L04.04': 'm', 'MATH.OPS.L04.05': 'w' }];
  boys.forEach((b, i) => { const sk = {}, fails = {}; (SK[i] || []).forEach((id, j) => sk[id] = m(j + 1));
    Object.entries(T3[i] || {}).forEach(([id, v]) => { if (v === 'm') sk[id] = m(40); else sk[id] = { m: false, at: Date.now() - 2 * day }; if (v === 's') fails[id] = 4; });
    const writing = i === 0 ? { 'WRIT.PARA.L05.06': { text: 'Made-up paragraph: The park near my house has tall trees, a big slide and a bench where my zeidy sits. In the summer we go after Mincha.', status: 'pending', at: Date.now() - 3600e3 } } : {};   /* his written work (pictures only) */
    bk.tabs.MS_State.rows.push([b[0], JSON.stringify(Object.assign({ id: b[0], skills: sk, fails, writing }, DASH[i] ? { dash: Object.assign({ v: 1, lv: {}, rn: 'ari', pl: 1, n: 3 }, DASH[i]) } : {})), new Date(), 1]); });   /* a few made-up steps climbed this week, so Reports has something to show */
  const tok = (t, id, name, role) => vm.runInContext("CacheService.getScriptCache().put('ms_tok_" + t + "', JSON.stringify({role:'staff',sid:null,pid:null,staff:null,who:{id:'" + id + "',name:'" + name + "',role:'" + role + "'}}), 600000)", rt.ctx);
  tok('st-head', 'STH', 'Made-up Head', 'head'); tok('st-t1', 'STT1', 'Made-up Teacher', 'teacher');
  /* one made-up Block Builders workbook page, so Workbook pages has something to show (pictures only) */
  try { vm.runInContext("CacheService.getScriptCache().put('ms_tok_kid-b', JSON.stringify({role:'kid',sid:'" + boys[1][0] + "'}), 600000)", rt.ctx); call('bbSave', 'kid-b', 'R01', { a: {}, strokes: [], score: 7, total: 8, done: 1 }); } catch (e) { console.log('(no workbook page: ' + e.message + ')'); }
  /* one made-up writing piece sent from the Writing Workshop, so the Writing inbox has something to score (pictures only) */
  try { vm.runInContext("CacheService.getScriptCache().put('ms_tok_kid-w', JSON.stringify({role:'kid',sid:'" + boys[0][0] + "'}), 600000)", rt.ctx);
    call('cwSave', 'kid-w', { task: 'ZZTEST.OPIN.01', title: 'A Fish for Our Class', text: 'I think our class should get a fish. A fish is calm to watch. We can take turns to feed it. It teaches us to care for something. That is why we need a fish.', plan: { claim: 'We should get a fish', _labels: { claim: 'My opinion' } }, status: 'sent', rubric: ['Opinion', 'Reasons', 'Order', 'Capitals'], checks: [{ t: 'At least 5 sentences', ok: true }, { t: 'A closing sentence', ok: false }] }); } catch (e) { console.log('(no writing piece: ' + e.message + ')'); }
  /* levels: Math 3/4/5 and Reading 3/4 so the level groups and "lessons at their level" have something to show */
  boys.forEach((b, i) => { try { call('sgLevel', 'st-head', b[0], 'MATH', 3 + (i % 3)); call('sgLevel', 'st-head', b[0], 'READ', 3 + (i % 2)); } catch (e) {} });
  /* Students (2026-12-01): some made-up boys take more subjects, and one has missed his Math step 5 times in a row (needs help) */
  [[0, ['LANG', 'SCI', 'SOC', 'COMP', 'LIFE']], [2, ['LANG', 'SCI']], [3, ['LANG', 'SCI', 'SOC', 'ELEC']]].forEach(([i, ks]) => ks.forEach(k => { try { call('sgLevel', 'st-head', boys[i][0], k, 3 + (i % 2)); } catch (e) {} }));
  const ev = bk.tabs.MS_Evidence || (bk.tabs.MS_Evidence = { rows: [['timestamp', 'student_id', 'skill_id', 'phase', 'item', 'correct']] });
  for (let k = 0; k < 5; k++) ev.rows.push([new Date(Date.now() - (k + 1) * 6e4), boys[0][0], 'MATH.OPS.L03.03', 'do', 'q' + k, 0]);
  const A = call('crSaveClass', 'st-t1', { name: 'Made-up Math 4', subject: 'Math', sids: boys.slice(0, 6).map(b => b[0]) })[0];
  call('crSaveClass', 'st-t1', { name: 'Made-up Reading', subject: 'Reading', sids: boys.slice(6, 8).map(b => b[0]) });
  try { call('ycSetPeriod', 'st-t1', A.id, 'T1'); } catch (e) {}
  return { rt, call };
}

(async () => {
  const S = school(); const token = WHO === 'head' ? 'st-head' : 'st-t1';
  const page = B.staff().page; if (!page) throw new Error('staff page did not build');
  const browser = await chromium.launch();
  for (const [w, h, sfx] of [[1366, 768, 'cb'], [390, 844, 'ph']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    await ctx.addInitScript(t => { try { sessionStorage.setItem('tl-session', JSON.stringify({ role: 'staff', sid: null, at: Date.now(), token: t })); } catch (e) {} }, token);
    await ctx.addInitScript(() => {
      const chain = (okf, nof) => new Proxy({}, { get(_, k) { if (k === 'withSuccessHandler') return f => chain(f, nof); if (k === 'withFailureHandler') return f => chain(okf, f); if (k === 'withUserObject') return () => chain(okf, nof);
        return (...a) => { window.__srv(k, JSON.stringify(a)).then(r => { const x = JSON.parse(r); if (x.e) { nof && nof(new Error(x.e)); } else okf && okf(x.v); }); }; } });
      window.google = { script: { run: chain(null, null), host: { close() {}, setHeight() {} } } };
    });
    const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
    await pg.exposeFunction('__srv', (fn, a) => { try { const v = S.rt.call(fn, JSON.parse(a)); return JSON.stringify({ v: v === undefined ? null : v }); } catch (e) { return JSON.stringify({ e: String(e && e.message || e) }); } });
    await pg.route('**/*', r => { const u = r.request().url(); if (u === 'http://app.test/') return r.fulfill({ contentType: 'text/html', body: page }); if (/\/vendor\//.test(u)) return r.fulfill({ body: '' }); if (/\/games\/midbar-dash\/data\.js/.test(u)) return r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(path.join(ROOT, 'web', 'games', 'midbar-dash', 'data.js')) }); return r.abort(); });
    await pg.goto('http://app.test/'); await pg.waitForTimeout(5000);
    /* STAFFKIT=file.js: a look to try, run in the page after it opens (pictures only; nothing in the app changes) */
    if (process.env.STAFFKIT) { await pg.evaluate(fs.readFileSync(process.env.STAFFKIT, 'utf8')); await pg.waitForTimeout(600); }
    const dump = async () => { if (process.env.PROBE) console.log(await pg.evaluate(s => [...document.querySelectorAll(s)].slice(0, 2).map(e => e.outerHTML.slice(0, 1500)).join('\n'), process.env.PROBE));   /* PROBE=css: print the first matches' HTML */
      if (process.env.DUMP) console.log(await pg.evaluate(() => [...document.querySelectorAll('button,a,[role=button],select,input')].filter(e => e.offsetParent).map(e => e.tagName + '.' + String(e.className).slice(0, 40) + ' [' + [...e.attributes].filter(a => /^data-/.test(a.name)).map(a => a.name + '=' + a.value).join(' ') + '] ' + (e.textContent || e.value || e.placeholder || '').trim().slice(0, 30)).join('\n'))); };
    const shot = async n => { await pg.waitForTimeout(700); if (process.env.STAFFKIT) { await pg.evaluate(fs.readFileSync(process.env.STAFFKIT, 'utf8')); await pg.waitForTimeout(300); } await dump(); await pg.screenshot({ path: path.join(OUT, TAG + '-' + n + '-' + sfx + '.png'), fullPage: false }); console.log('saved', n, sfx); };
    const click = async sel => { const ok = await pg.evaluate(s => { const b = document.querySelector(s); if (!b) return false; b.click(); return true; }, sel); if (!ok) console.log('  (not found: ' + sel + ')'); await pg.waitForTimeout(900); return ok; };
    const steps = STEPS.split(',');
    if (steps.includes('home')) await shot('home');
    if (steps.includes('prc')) { await pg.evaluate(() => { const b = document.createElement('button'); b.setAttribute('data-tool', String(TL_PORTAL.kit.toolIx('page:reportcards'))); b.hidden = true; document.getElementById('tp').appendChild(b); b.click(); b.remove(); }); await pg.waitForTimeout(1200);
      await pg.fill('#rcQ', process.env.RCBOY || 'Avi'); await pg.waitForTimeout(900); await click('#tp [data-pp=pick]'); await pg.waitForTimeout(5000); await shot('prc1'); await pg.evaluate(() => { const p = document.getElementById('rcPaper'); if (p) { const t = document.getElementById('tpM') || document.getElementById('tp'); p.scrollIntoView(); window.scrollBy(0, 600); const s = p.querySelector('h3:nth-of-type(3)'); if (s) s.scrollIntoView(); } }); await shot('prc2'); }
    if (steps.includes('pskill')) { await pg.evaluate(() => { const b = document.createElement('button'); b.setAttribute('data-tool', String(TL_PORTAL.kit.toolIx('page:progress'))); b.hidden = true; document.getElementById('tp').appendChild(b); b.click(); b.remove(); }); await pg.waitForTimeout(2500);
      await click('#tp [data-pp=tab][data-t=gs]'); await pg.waitForTimeout(3000); await click('#tp [data-pp=gs][data-k=MATH]'); await pg.waitForTimeout(1200); await shot('psk1'); await click('#tp [data-pp=skill]'); await pg.waitForTimeout(1200); await shot('psk2'); }
    if (steps.includes('pme')) { await click('#tp [data-pme]'); await pg.waitForTimeout(3000); await shot('pme'); }
    /* pg:<page>: open that staff portal page through its one tool, e.g. pg:reports, pg:classes */
    for (const st of steps.filter(x => /^pg:/.test(x))) { const k = st.slice(3); await pg.evaluate(k => { const b = document.createElement('button'); b.setAttribute('data-tool', String(TL_PORTAL.kit.toolIx('page:' + k))); b.hidden = true; document.getElementById('tp').appendChild(b); b.click(); b.remove(); }, k); await pg.waitForTimeout(3500); await shot('pg-' + k); }
    /* walk a portal page step by step (pictures only): o:<page> opens it (no picture), c:<css> clicks, e:<js> runs (~ = comma), f:<css>=<text> types, y:<px> scrolls, s:<name> shoots, w:<ms> waits */
    for (const st of steps.filter(x => /^[ocfyswe]:/.test(x))) { const v = st.slice(2);
      if (st[0] === 'e') { await pg.evaluate(v.replace(/~/g, ',')); await pg.waitForTimeout(500); }   /* e:<js>: set up made-up data on the page (pictures only) */
      if (st[0] === 'o') { await pg.evaluate(k => { const b = document.createElement('button'); b.setAttribute('data-tool', String(TL_PORTAL.kit.toolIx('page:' + k))); b.hidden = true; document.getElementById('tp').appendChild(b); b.click(); b.remove(); }, v); await pg.waitForTimeout(3000); }
      if (st[0] === 'c') await click(v.replace(/~/g, ','));
      if (st[0] === 'f') { const k = v.lastIndexOf('='); await pg.fill(v.slice(0, k), v.slice(k + 1)).catch(() => console.log('  (no field ' + v + ')')); await pg.waitForTimeout(500); }
      if (st[0] === 'y') await pg.evaluate(y => { const m = document.getElementById('tpM'); if (m) m.scrollTop = Number(y); }, v);
      if (st[0] === 'w') await pg.waitForTimeout(Number(v));
      if (st[0] === 's') await shot(v); }
    /* pboy: the staff portal's page for one made-up boy (src/PortalBoy.html adds his map, picks, work, parent report, parents), shot at 3 scroll spots */
    if (steps.includes('pwrit')) { await pg.evaluate(id => window.TL_PORTAL && TL_PORTAL.kit.openBoy(id), 'MADEUP01'); await pg.waitForTimeout(4000); await click('#tp [data-pb=written]'); await pg.waitForTimeout(1500);
      await pg.evaluate(() => { const b = document.querySelector('#tp [data-pb=written]'); if (b) b.scrollIntoView({ block: 'start' }); }); await shot('pwrit'); }   /* his written work on his page (one-door item 8) */
    if (steps.includes('pboy')) { await pg.evaluate(() => { const b = ((S.d && S.d.boys) || []).find(x => !x.test); if (b && window.TL_PORTAL) TL_PORTAL.kit.openBoy(b.id); }); await pg.waitForTimeout(4000);
      for (const [i, y] of [[1, 0], [2, 700], [3, 1400]]) { await pg.evaluate(y => { const m = document.getElementById('tpM') || document.getElementById('tp'); if (m) m.scrollTop = y; const t = document.getElementById('tp'); if (t) t.scrollTop = y; }, y); await shot('pboy' + i); }
      if (process.env.REP) { await pg.evaluate(() => { const b = document.querySelector('[data-pb=rep]'); if (b) b.click(); }); await pg.waitForTimeout(2500); await pg.evaluate(() => { const p = document.getElementById('tpPaper'); if (p) p.scrollIntoView(); }); await shot('prep'); } }
    for (const a of ['students','today','curriculum','reports','school']) if (steps.includes(a)) { await click('#sh-top [data-sh=area][data-v=' + a + ']'); await pg.waitForTimeout(1500); await shot(a); if (a === 'curriculum') { await click('#wt [data-wt=sk]'); await pg.evaluate(() => { const d = document.querySelector('#wt .wt-det'); if (d) d.scrollIntoView({ block: 'center' }); }); await shot(a + '-skill'); } await pg.evaluate(() => window.scrollTo(0, 900)); await shot(a + '-2'); await pg.evaluate(() => window.scrollTo(0, 0)); }
    if (steps.includes('cls')) { await click('#sh-top [data-sh=area][data-v=students]'); await pg.waitForTimeout(1200); await click('[data-scv=cls]'); await pg.waitForTimeout(2500); await shot('cls'); await click('[data-scv=boys]'); }   /* Students → Classes (Moshe 2026-12-01) */
    if (steps.includes('me')) { await click('#sh-top [data-sh=me]'); await pg.waitForTimeout(1500); await shot('me'); await click('#sh-top [data-sh=area][data-v=today]'); }   /* My profile (Moshe 2026-12-01) */
    if (steps.includes('md')) { await pg.evaluate(() => { const b = document.createElement('button'); b.setAttribute('data-tool', String(TL_PORTAL.kit.toolIx('btn:mds-btn'))); b.hidden = true; document.getElementById('tp').appendChild(b); b.click(); b.remove(); }); await pg.waitForTimeout(1500); await shot('md'); await click('[data-mds=focus]'); await pg.waitForTimeout(800); await shot('md-focus');
      await click('[data-mds=close]'); }   /* Midbar Dash, the rebbe's view (Teachers › Track progress) */
    if (steps.includes('famall')) { await click('#sh-top [data-sh=area][data-v=school]'); await pg.waitForTimeout(800); await click('[data-sh=do][data-k=famall]'); await shot('famall'); await pg.evaluate(() => { const d = document.getElementById('sh-dlg'); if (d) d.remove(); }); }
    /* run:<key> opens one staff tool (a key of the A list in src/StaffHome.html: msg, staff, famall, store, canteen, classes, now, wk, gs, lkt ...) the way its card does, pictures it, then closes it */
    for (const s of steps.filter(x => /^run:/.test(x))) { const k = s.slice(4); await click('#sh-top [data-sh=area][data-v=today]'); await pg.evaluate(k => window.SH && window.SH.run(k), k); await pg.waitForTimeout(1800); await shot('run-' + k);
      await pg.evaluate(() => { const d = document.querySelector('#app aside.drawer,#app .drawer'); if (d) d.scrollTop = 700; }); await shot('run-' + k + '-2');
      await pg.evaluate(() => { ['#app aside.drawer [data-act=close],#app aside.drawer [data-sy=close],#app aside.drawer .x', '#sh-dlg [data-st=close]', '[data-shfr]', '[data-gi=close]', '#acPanel .x,#acPanel [aria-label=Close]', '#sb .x,#sb [aria-label=Close]'].forEach(s => { const x = document.querySelector(s); if (x) x.click(); }); const d = document.getElementById('sh-dlg'); if (d) d.remove(); }); await pg.waitForTimeout(600); }
    /* startpick: Start a class lesson with Math, Level 4 picked; the Lesson list is drawn open (size=10) so the picture shows its names (pictures only) */
    if (steps.includes('startpick')) { await click('#sh-top [data-sh=area][data-v=today]'); await pg.evaluate(() => window.SH && window.SH.run('start')); await pg.waitForTimeout(2000);
      for (const [id, v] of [['tm-subj', 'MATH'], ['tm-lvl', '4']]) { await pg.evaluate(([id, v]) => { const e = document.getElementById(id); if (e) { e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); } }, [id, v]); await pg.waitForTimeout(700); }
      await pg.evaluate(() => { const e = document.getElementById('tm-skill'); if (e) { e.size = 10; e.style.height = 'auto'; e.scrollIntoView({ block: 'center' }); } }); await shot('startpick');
      await pg.evaluate(() => { const x = document.querySelector('#app aside.drawer button.x'); if (x) x.click(); }); await pg.waitForTimeout(600); }
    if (steps.some(s => ['yc', 'assign', 'pick', 'bkt', 'acc', 'settings'].includes(s))) await click('#sh-top [data-sh=area][data-v=today]');
    if (steps.some(s => ['yc', 'assign', 'pick', 'bkt', 'acc', 'settings'].includes(s))) {
      await click('[data-sh=do][data-k=yc]') || await click('[data-yc=open]'); await pg.waitForTimeout(1500);
      if (steps.includes('yc')) { await shot('yc'); await pg.evaluate(() => { const d = document.querySelector('aside.drawer'); if (d) d.scrollTop = 99999; }); await shot('yc-end'); await pg.evaluate(() => { const d = document.querySelector('aside.drawer'); if (d) d.scrollTop = 0; }); }
      if (steps.includes('assign')) { await click('[data-yc=assign]'); await pg.waitForTimeout(1200); await shot('assign'); await click('[data-yc=cancel]'); }
      if (steps.includes('bkt')) { await click('[data-yc=bkt]'); await pg.waitForTimeout(1500); await click('[data-yc=bgrp]'); await shot('bkt'); await click('[data-yc=cancel]'); }
      if (steps.includes('acc')) { await click('[data-yc=acc]'); await pg.waitForTimeout(1200); await shot('acc'); await click('[data-yc=newrule]'); await shot('rule'); await click('[data-yc=backacc]'); await click('[data-yc=cancel]'); }
      if (steps.includes('settings') && WHO === 'head') { await click('[data-yc=settings]'); await shot('settings'); await click('[data-yc=cancel]'); }
      if (steps.includes('pick')) { await click('[data-yc=pickboys]'); await pg.waitForTimeout(2500); await shot('pick'); }
    }
    errs.forEach(e => console.log('PAGE ERROR', e));
    await ctx.close();
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
