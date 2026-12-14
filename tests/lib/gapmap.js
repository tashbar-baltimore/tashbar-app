/* THE TEACHER'S GAP MAP (Games Sprint row G-GAPMAP; src/GameGapMap.js, src/PortalGapMap.html, docs/games/designs/G-GAPMAP.md).
   server(): on the real server code with MADE-UP boys, classes, game states and evidence rows only:
             - a teacher gets only his own classes (asking for another teacher's class gives him his own), the Head of School every class;
               a boy's token is refused; a boy in another class never shows (not in the rows, not in the most-missed items);
             - per boy per game: where he is (level and chapter), mastered / placed / built / working counts, the stuck level named (with
               how often he was right), answers and minutes in the last 7 days; a boy who never played has no games;
             - the class's three most-missed items this week, in the teacher's words ("1 × 7"), by how many boys missed it, then
               by misses; older misses and lesson rows do not count; the week is New York calendar days (day -6 counts, day -7 does not)
               for answers, misses and minutes; the 23-vs-24 edge of the stuck rule; a boy in two classes; stuck boys first; a parent is
               refused; evidence read in chunks gives the same map, and a too-small read says partial and since which day;
             - no money anywhere in the reply (no key or value about cents, balance, pay or $).
   page(browser): the staff portal's Teachers › Track progress › Games gap map at 1366x768 and 390x844 with the same kind of made-up data:
             it opens, shows the most-missed box, the table, the stuck level; no page errors, no failed server call, no money, and no
             sideways page scroll at 390 px. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const vm = require('vm');

/* made-up data, written with the real server code (rt.ctx). now: the clock (ms); today: its New York day; boys: [sid, sid] of the class;
   other: a boy of another class; extra: [[sid, answers on M1 over 2 days]] for the 23-vs-24 edge of the stuck rule; classes: rows of MS_Classes */
function seedGames(rt, o) {
  const NOW = o.now, D = n => new Date(NOW - n * 864e5), day = n => vm.runInContext('moneyShift_(' + JSON.stringify(o.today) + ', ' + (-n) + ')', rt.ctx);
  const [b1, b2] = o.boys, ev = [];
  const put = (sid, ago, lv, d, ok, n, real, at) => { for (let i = 0; i < (n || 1); i++) ev.push([at || D(ago).toISOString(), sid, 'MATH.OPS.L03.03', 'game', 'sky ' + lv + ' ' + JSON.stringify(d), ok ? 1 : 0, 1, 1, 0, 3, real ? 1 : 0]); };
  /* boy 1: stuck on M1 (27 answers on 2 days, 22 right), S2 built, S1 mastered, A1-A7 and FX placed */
  for (let k = 0; k < 10; k++) put(b1, 2, 'M1', [0, k], 1); put(b1, 2, 'M1', [1, 2], 1); put(b1, 2, 'M1', [1, 3], 1); put(b1, 2, 'M1', [1, 7], 0, 3);
  for (let k = 0; k < 10; k++) put(b1, 0, 'M1', [k, 0], 1); put(b1, 0, 'M1', [1, 7], 0, 2);
  put(b1, 0, 'S2', [15, 7], 0, 2); put(b1, 0, 'A2', [7, 7], 0); put(b1, 0, 'A2', [8, 8], 0, 2);
  put(b1, 10, 'A2', [9, 9], 0, 9);   /* 10 days ago: not this week */
  /* boy 2 (his rows are real Date objects): working on A2 (one day only: not stuck) */
  for (let k = 1; k <= 5; k++) put(b2, 1, 'A2', [k, k], 1, 2, 1); put(b2, 1, 'A2', [6, 6], 0, 4, 1); put(b2, 1, 'A2', [7, 7], 0, 1, 1); put(b2, 1, 'A2', [8, 8], 0, 2, 1);
  /* the week's edge, by New York calendar days: 00:30 on day -6 counts; 23:30 on day -7 (less than 168 hours ago) does not */
  put(b2, 0, 'A2', [7, 7], 0, 1, 1, day(6) + 'T05:30:00Z'); put(b2, 0, 'A2', [7, 7], 0, 1, 1, day(6) + 'T04:30:00Z');
  if (o.other) put(o.other, 0, 'M7', [7, 8], 0, 10);   /* another class's boy: never on this class's map */
  (o.extra || []).forEach(x => { const h = Math.ceil(x[1] / 2); for (let i = 0; i < x[1]; i++) put(x[0], i < h ? 3 : 1, 'M1', [1, i % 10], i % 3 ? 1 : 0); });
  ev.push([D(0).toISOString(), b1, 'MATH.OPS.L03.03', 'lesson', 'sky M1 [1,7]', 0, 0, 1, 0, 3, 0]);   /* not a game row */
  ev.sort((x, y) => Date.parse(x[0]) - Date.parse(y[0]));   /* the tab is written in time order */
  const st1 = { placed: true, lv: { A1: { s: 'placed' }, A2: { s: 'placed' }, A3: { s: 'placed' }, A4: { s: 'placed' }, A5: { s: 'placed' }, A6: { s: 'placed' }, A7: { s: 'placed' }, S1: { s: 'mastered', q: [day(5), day(3)] }, S2: { s: 'built', q: [day(0)] }, FX: { s: 'placed' }, M1: { s: 'working', miss: [[1, 7]] } },
    days: { [day(0)]: { r: 3, ms: 240000 }, [day(2)]: { r: 2, ms: 180000 }, [day(13)]: { r: 5, ms: 600000 } }, boss: {} };
  const st2 = { placed: true, lv: { A1: { s: 'mastered', q: [day(4), day(2)] }, A2: { s: 'working' } }, days: { [day(1)]: { r: 1, ms: 90000 }, [day(6)]: { r: 1, ms: 90000 }, [day(7)]: { r: 5, ms: 600000 } }, boss: {} };
  const rows = [[b1, 'sky', st1], [b2, 'sky', st2]]; if (o.other) rows.push([o.other, 'sky', { placed: true, lv: { M7: { s: 'working' } }, days: { [day(0)]: { r: 1, ms: 60000 } }, boss: {} }]);
  (o.extra || []).forEach(x => rows.push([x[0], 'sky', { placed: true, lv: { A1: { s: 'placed' }, A2: { s: 'placed' }, A3: { s: 'placed' }, A4: { s: 'placed' }, A5: { s: 'placed' }, A6: { s: 'placed' }, A7: { s: 'placed' }, S1: { s: 'placed' }, S2: { s: 'placed' }, FX: { s: 'placed' }, M1: { s: 'working' } }, days: { [day(1)]: { r: 2, ms: 120000 } }, boss: {} }]));
  vm.runInContext('(function (rows, ev, cls) { var g = gcTab_(); rows.forEach(function (r) { g.appendRow([r[0], r[1], JSON.stringify(r[2]), new Date().toISOString()]); });'
    + ' var e = msTab_("evidence"); ev.forEach(function (r) { var real = r.pop(); if (real) r[0] = new Date(r[0]); e.appendRow(r); });'
    + ' var c = crTab_(CR.CLS); cls.forEach(function (x) { c.appendRow([x[0], x[1], x[2], x[3], "Math", JSON.stringify(x[4]), new Date().toISOString(), true]); }); })('
    + JSON.stringify(rows) + ',' + JSON.stringify(ev) + ',' + JSON.stringify(o.classes) + ')', rt.ctx);
}
function moneyWords(x) {   /* every key and string value that talks about money */
  const bad = []; (function walk(v, k) { if (k && /cent|balance|money|pay|dollar|price|earn|reward/i.test(k)) bad.push('key ' + k);
    if (typeof v === 'string' && /\$|\bT\$|cents?\b|dollars?\b/i.test(v)) bad.push('value "' + v.slice(0, 40) + '"');
    if (v && typeof v === 'object') Object.keys(v).forEach(kk => walk(v[kk], kk)); })(x, '');
  return bad;
}

function server() {
  const fails = [], oks = [], f = m => fails.push('gap map (server): ' + m), BOOK = 'SELFTEST_GM1';
  const { createRuntime } = require(R + 'runtime.js');
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } }, rt = createRuntime({ store });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const res = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
  const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  res('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  const boys = [['TESTGM01', 'Made-up Avi', '7611', 'grade 4'], ['TESTGM02', 'Made-up Dovid', '7612', 'grade 5'], ['TESTGM03', 'Made-up Shmuel', '7613', 'grade 3'], ['TESTGM04', 'Made-up Other', '7614', 'grade 4'], ['TESTGM05', 'Made-up Boruch', '7615', 'grade 4'], ['TESTGM06', 'Made-up Zev', '7616', 'grade 4']];
  const roster = bk.tabs.MS_Roster.rows; boys.forEach((b, i) => { const row = roster[0].map(() => ''); row[0] = b[0]; row[1] = b[1]; row[5] = 'gmsalt' + i; row[6] = H('gmsalt' + i, b[2]); row[7] = true; row[8] = b[3]; roster.push(row); });
  const tok = (t, id, name, role) => vm.runInContext("CacheService.getScriptCache().put('ms_tok_" + t + "', JSON.stringify({role:'staff',sid:null,pid:null,staff:{id:'" + id + "',name:'" + name + "',role:'" + role + "'},who:{id:'" + id + "',name:'" + name + "',role:'" + role + "'}}), 600)", rt.ctx);
  tok('gm-t', 'GMT', 'Made-up Teacher', ''); tok('gm-o', 'GMO', 'Made-up Other Teacher', ''); tok('gm-h', 'GMH', 'Made-up Head', 'head');
  vm.runInContext("CacheService.getScriptCache().put('ms_tok_gm-p', JSON.stringify({role:'parent',sid:null,pid:'TESTPAR1',staff:null}), 600)", rt.ctx);
  const NOW = Date.parse('2026-12-03T17:00:00Z'), today = '2026-12-03';
  vm.runInContext('gcDay_ = function () { return "' + today + '"; }; gcNow_ = function () { return ' + NOW + '; };', rt.ctx);
  seedGames(rt, { now: NOW, today, boys: ['TESTGM01', 'TESTGM02'], other: 'TESTGM04', extra: [['TESTGM05', 23], ['TESTGM06', 24]],
    classes: [['CLSA', 'GMT', 'Made-up Teacher', 'Made-up Class 4A', ['TESTGM01', 'TESTGM02', 'TESTGM03']], ['CLSB', 'GMO', 'Made-up Other Teacher', 'Made-up Class 4B', ['TESTGM04']],
      ['CLSC', 'GMO', 'Made-up Other Teacher', 'Made-up Class 4C', ['TESTGM05', 'TESTGM06', 'TESTGM02']]] });

  /* who may look */
  const A = res('msSignInFast', '7611');
  if (!A || !A.token) f('the made-up boy could not sign in');
  else { const k = res('gcGapMap', A.token, 'CLSA'); if (!k || !k.error || k.ok) f('a boy\'s token must be refused (got ' + JSON.stringify(k).slice(0, 120) + ')'); }
  const pr = res('gcGapMap', 'gm-p', 'CLSA'); if (!pr || !pr.error || pr.ok) f('a parent\'s token must be refused (got ' + JSON.stringify(pr).slice(0, 120) + ')');
  const t = res('gcGapMap', 'gm-t', '');
  if (!t || !t.ok) return { fails: fails.concat('gap map (server): the teacher\'s call failed: ' + JSON.stringify(t).slice(0, 200)), oks };
  if (t.classes.length !== 1 || t.classes[0].id !== 'CLSA' || !t.cls || t.cls.id !== 'CLSA') f('a teacher sees only his own class (got ' + JSON.stringify(t.classes) + ')');
  const t2 = res('gcGapMap', 'gm-t', 'CLSB'); if (!t2 || !t2.cls || t2.cls.id !== 'CLSA' || JSON.stringify(t2).indexOf('TESTGM04') >= 0) f('asking for another teacher\'s class must give him only his own');
  const h = res('gcGapMap', 'gm-h', 'CLSB'); if (!h || !h.ok || h.classes.length !== 3 || !h.cls || h.cls.id !== 'CLSB' || h.boys.length !== 1) f('the Head of School sees every class (got ' + JSON.stringify(h && { c: h.classes, cls: h.cls, e: h.error }).slice(0, 200) + ')');
  const o = res('gcGapMap', 'gm-o', ''); if (!o || !o.cls || o.cls.id !== 'CLSB') f('the other teacher gets his own class');

  /* the boys */
  const B = {}; t.boys.forEach(b => { B[b.id] = b; });
  if (t.boys.length !== 3 || B.TESTGM04) f('the class has its 3 boys and no one else (got ' + t.boys.map(b => b.id).join(', ') + ')');
  const g1 = B.TESTGM01 && B.TESTGM01.games[0], g2 = B.TESTGM02 && B.TESTGM02.games[0];
  const want1 = { cur: 'M1', curName: 'Times 0 and 1', chapter: 'The Pine Cliffs', mastered: 1, placed: 8, built: 1, working: 0, answers: 32, right: 22, minutes: 7 };
  if (!g1) f('boy 1 has no Sky Bridges row');
  else {
    Object.keys(want1).forEach(k => { if (g1[k] !== want1[k]) f('boy 1: ' + k + ' should be ' + want1[k] + ', got ' + g1[k]); });
    if (g1.stuck.length !== 1 || g1.stuck[0].lv !== 'M1' || g1.stuck[0].name !== 'Times 0 and 1' || g1.stuck[0].pct !== 81 || g1.stuck[0].why !== 'many wrong' || g1.stuck[0].answers !== 27 || g1.stuck[0].days !== 2) f('boy 1 is stuck on Times 0 and 1 (27 answers on 2 days, 81% right), got ' + JSON.stringify(g1.stuck));
  }
  /* boy 2: the week is today and the 6 New York days before it, for answers AND minutes: day -6 counts, day -7 (even less than 168 hours ago) does not */
  const want2 = { cur: 'A2', curName: 'Doubles', mastered: 1, placed: 0, built: 0, working: 1, answers: 18, right: 10, minutes: 3 };
  if (!g2) f('boy 2 has no Sky Bridges row');
  else { Object.keys(want2).forEach(k => { if (g2[k] !== want2[k]) f('boy 2: ' + k + ' should be ' + want2[k] + ', got ' + g2[k]); }); if (g2.stuck.length) f('boy 2 practised on one day only: not stuck yet (got ' + JSON.stringify(g2.stuck) + ')'); }
  if (!B.TESTGM03 || B.TESTGM03.games.length || B.TESTGM03.answers !== 0) f('a boy who never played has no games and no answers');
  if (B.TESTGM01 && (B.TESTGM01.answers !== 32 || B.TESTGM01.minutes !== 7)) f('boy 1 week totals: 32 answers, 7 minutes (got ' + B.TESTGM01.answers + ', ' + B.TESTGM01.minutes + ')');

  if (t.boys.map(b => b.id).join(',') !== 'TESTGM01,TESTGM02,TESTGM03') f('order: stuck boys first, then by name (got ' + t.boys.map(b => b.id).join(',') + ')');
  /* the three most-missed this week: by how many boys (a tie: by misses), and one boy's many misses come after an item 2 boys missed */
  const got = (t.missed || []).map(m => m.text + '|' + m.misses + '|' + m.boys + '|' + m.lvName).join('; ');
  const wantM = '8 + 8|4|2|Doubles; 7 + 7|3|2|Doubles; 1 × 7|5|1|Times 0 and 1';
  if (got !== wantM) f('the three most-missed items should be "' + wantM + '", got "' + got + '"');
  if ((t.missed || []).some(m => m.gameName !== 'The Sky Bridges')) f('each most-missed item names its game');
  const who = (t.missed || []).map(m => (m.who || []).join('+')).join('; ');
  if (who !== 'Made-up Avi+Made-up Dovid; Made-up Avi+Made-up Dovid; Made-up Avi') f('each most-missed item names the boys of this class who missed it (got "' + who + '")');

  /* the other teacher's second class: the 23-vs-24 edge of the stuck rule, a boy in two classes, stuck boys first */
  const c = res('gcGapMap', 'gm-o', 'CLSC'), CB = {}; ((c && c.boys) || []).forEach(b => { CB[b.id] = b; });
  if (!c || !c.cls || c.cls.id !== 'CLSC' || (c.classes || []).length !== 2) f('a teacher with two classes gets both and the one he asks for (got ' + JSON.stringify(c && { cls: c.cls, n: (c.classes || []).length, e: c.error }) + ')');
  else {
    const s5 = CB.TESTGM05 && CB.TESTGM05.games[0], s6 = CB.TESTGM06 && CB.TESTGM06.games[0];
    if (!s5 || s5.stuck.length || s5.working !== 1) f('23 answers on 2 days is not stuck yet (got ' + JSON.stringify(s5 && s5.stuck) + ')');
    if (!s6 || s6.stuck.length !== 1 || s6.stuck[0].answers !== 24) f('24 answers on 2 days with no strong round is stuck (got ' + JSON.stringify(s6 && s6.stuck) + ')');
    if (c.boys.map(b => b.id).join(',') !== 'TESTGM06,TESTGM05,TESTGM02') f('order in class 4C: the stuck boy first, then by name (got ' + c.boys.map(b => b.id).join(',') + ')');
    const d2 = CB.TESTGM02 && CB.TESTGM02.games[0]; if (!d2 || d2.answers !== 18 || d2.minutes !== 3) f('a boy in two classes shows the same in both (got ' + JSON.stringify(d2 && { a: d2.answers, m: d2.minutes }) + ')');
  }

  /* reading the evidence in chunks: small chunks give the same answer; a too-small total says partial and from which day it counted */
  vm.runInContext('GM.CHUNK = 7;', rt.ctx); const small = res('gcGapMap', 'gm-t', 'CLSA');
  if (JSON.stringify(small) !== JSON.stringify(t)) f('reading the evidence 7 rows at a time must give the same map');
  vm.runInContext('GM.CHUNK = 5; GM.EV_MAX = 10;', rt.ctx); const part = res('gcGapMap', 'gm-t', 'CLSA');
  if (!part || part.partial !== true || part.since !== today) f('when the rows to read run out inside the 14 days, the reply says partial and since which day (got ' + JSON.stringify(part && { p: part.partial, s: part.since, e: part.error }) + ')');
  if (t.partial) f('a full read must not say partial');
  vm.runInContext('GM.CHUNK = 20000; GM.EV_MAX = 400000;', rt.ctx);

  /* no money */
  [t, h].forEach(x => { const bad = moneyWords(x); if (bad.length) f('money in the reply (no money on staff screens): ' + bad.slice(0, 4).join(', ')); });
  if (!fails.length) oks.push('gap map (server): teacher sees only his class, Head every class, a boy is refused; each boy\'s level, mastered / working / stuck (named, with % right), answers and minutes this week; the class\'s 3 most-missed items in plain words; no money');
  return { fails, oks };
}

async function page(browser) {
  const fails = [], oks = [], S = require('./staffscreens.js');
  for (const [w, hgt] of [[1366, 768], [390, 844]]) {
    let ctx;
    try {
      const P = await S.staffPage({ browser, width: w, height: hgt, wait: 4000 }); ctx = P.ctx; const pg = P.pg;
      const today = vm.runInContext('gcDay_()', P.rt.ctx);
      seedGames(P.rt, { now: Date.now(), today, boys: ['TESTSS01', 'TESTSS02'], classes: [['CLSP', 'SST', 'Made-up Rebbe', 'Made-up Class 5A', ['TESTSS01', 'TESTSS02', 'TESTSS04']]] });
      const before = P.errs.length;
      const opened = await pg.evaluate(() => { const ix = TL_PORTAL.kit.toolIx('page:gapmap'); if (ix < 0) return false; const b = document.createElement('button'); b.setAttribute('data-tool', String(ix)); b.hidden = true; document.getElementById('tp').appendChild(b); b.click(); b.remove(); return true; });
      if (!opened) { fails.push('gap map page: Teachers › Track progress has no "Games gap map" tool'); continue; }
      await pg.waitForTimeout(1500);
      const s = await pg.evaluate(() => { const M = document.getElementById('tpM'), el = document.scrollingElement;
        return { view: TL_PORTAL.kit.P.view, text: M ? M.innerText : '', rows: M ? M.querySelectorAll('.gm-tab tbody tr').length : 0, stuck: M ? M.querySelectorAll('.gm-stk').length : 0,
          miss: M ? M.querySelectorAll('.gm-miss li').length : 0, need: M && M.querySelector('.gm-need') ? M.querySelector('.gm-need').innerText : '', wide: Math.max(el.scrollWidth, document.body.scrollWidth) - window.innerWidth }; });
      const at = 'gap map page (' + w + ' px): ';
      if (s.view !== 'gapmap') fails.push(at + 'did not open (view ' + s.view + ')');
      if (s.rows !== 3) fails.push(at + 'the table should have a row for each of the 3 boys (got ' + s.rows + ')');
      if (s.miss !== 3 || s.text.indexOf('1 × 7') < 0) fails.push(at + 'the "Most missed this week" box should show 3 items, with 1 × 7 (got ' + s.miss + ')');
      if (s.stuck !== 1 || s.text.indexOf('Times 0 and 1') < 0) fails.push(at + 'the stuck level should be named (got ' + s.stuck + ' stuck chips)');
      if (!/Needs you/.test(s.need) || s.need.indexOf('Times 0 and 1') < 0) fails.push(at + 'the "Needs you" line should name the stuck boy\'s level (got "' + s.need + '")');
      if (/\$|\bcents?\b|balance/i.test(s.text)) fails.push(at + 'money on a staff screen');
      if (s.wide > 1) fails.push(at + 'the page scrolls sideways by ' + s.wide + ' px');
      P.errs.slice(before).forEach(e => fails.push(at + 'page error: ' + e));
      (await pg.evaluate(() => window.__srvErr || [])).forEach(e => fails.push(at + 'server call failed: ' + e));
    } catch (e) { fails.push('gap map page test crashed: ' + String(e && e.stack || e).slice(0, 300)); }
    if (ctx) await ctx.close();
  }
  if (!fails.length) oks.push('gap map page: Teachers › Track progress › Games gap map opens at 1366 and 390 px with the most-missed box, a row per boy, the stuck level named; no money, no sideways scroll, no errors');
  return { fails, oks };
}

module.exports = { server, page, seedGames };
