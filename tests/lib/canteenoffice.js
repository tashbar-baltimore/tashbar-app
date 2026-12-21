/* THE 2.0 CANTEEN OFFICE OPENS ON THE STAFF SIGN-IN (HoS 2026-12-17: "nothing should require more than 1 or 2 clicks"; docs/world-home/patch-1.0-canteen-office.diff).
   On the real server code with MADE-UP staff and boys only: cnKioskFromStaff gives a kiosk token to a signed-in staff member whose role
   opens the counter (canteen or head, as cnKioskSignIn), and the token opens the kiosk; a teacher, a boy, a staff member who is not active,
   and a made-up token get { ok: false } (they type the canteen code). It is on API_ALLOW, so 2.0 can call it. Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm');
module.exports = function () {
  const fails = [], oks = [], BOOK = 'SELFTEST_CNO1';
  const store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK } };
  const rt = createRuntime({ store }); const call = (fn, ...a) => rt.call(fn, a);
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks };
  const TABLES = JSON.parse(vm.runInContext('JSON.stringify(TABLES)', rt.ctx)), bk = store.books[BOOK] = { tabs: {}, order: [] };
  TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
  call('msBootstrap');
  const H = (s, c) => vm.runInContext('msHash_(' + JSON.stringify(s) + ',' + JSON.stringify(c) + ')', rt.ctx);
  bk.tabs.MS_Staff = { rows: [['id', 'name', 'salt', 'hash', 'active', 'role', 'am', 'pm'],
    ['TCO1', 'Made-up Canteen', 'c1', H('c1', '5101'), true, 'canteen', '', ''], ['TCO2', 'Made-up Head', 'c2', H('c2', '5102'), true, 'head', '', ''],
    ['TCO3', 'Made-up Teacher', 'c3', H('c3', '5103'), true, 'teacher', 'A', ''], ['TCO4', 'Made-up Old Canteen', 'c4', H('c4', '5104'), false, 'canteen', '', '']] };
  if (bk.order.indexOf('MS_Staff') < 0) bk.order.push('MS_Staff');
  const roster = bk.tabs.MS_Roster.rows, row = roster[0].map(() => ''); row[0] = 'TEST-CO01'; row[1] = 'Made-up Boy'; row[5] = 'cob'; row[6] = H('cob', '7631'); row[7] = true; row[8] = 'grade 5'; roster.push(row);
  const ok = (c, msg) => { (c ? oks : fails).push('Canteen Office from the staff sign-in: ' + msg); return c; };
  const tokOf = code => { if (code === '5101') { /* a canteen-only code never gets a staff session in 1.0 (msStaffMatch_); stand in for one */
      vm.runInContext("CacheService.getScriptCache().put('ms_tok_co-canteen', JSON.stringify({role:'staff',sid:null,pid:null,staff:{id:'TCO1',name:'Made-up Canteen',role:'canteen'},who:null}), 6000)", rt.ctx); return 'co-canteen'; }
    const r = call('msSignInCode', code); return r && r.token; };
  try {
    const allow = JSON.parse(vm.runInContext('JSON.stringify(API_ALLOW)', rt.ctx));
    ok(allow.indexOf('cnKioskFromStaff') >= 0, 'it is on API_ALLOW (2.0 can call it)');
    [['5101', 'canteen'], ['5102', 'head']].forEach(([code, role]) => {
      const t = tokOf(code); if (!ok(t, 'the made-up ' + role + ' signs in with his staff code')) return;
      const r = call('cnKioskFromStaff', t);
      ok(r && r.ok && r.token && r.role === role, 'the ' + role + ' role opens the counter with no canteen code');
      let me = null; try { me = vm.runInContext('cnKiosk_(' + JSON.stringify(r && r.token) + ')', rt.ctx); } catch (e) {}
      ok(me && me.role === role, 'its token is a real kiosk token (' + role + ')');
    });
    const tt = tokOf('5103'); ok(tt && !call('cnKioskFromStaff', tt).ok, 'a teacher types the canteen code');
    const bt = tokOf('7631'); ok(bt && !call('cnKioskFromStaff', bt).ok, 'a boy cannot open the counter');
    ok(!tokOf('5104') || !call('cnKioskFromStaff', tokOf('5104')).ok, 'a staff member who is not active cannot');
    ok(!call('cnKioskFromStaff', 'made-up-token').ok && !call('cnKioskFromStaff', '').ok && !call('cnKioskFromStaff', { x: 1 }).ok, 'a made-up or empty token cannot');
  } catch (e) { fails.push('Canteen Office from the staff sign-in crashed: ' + String(e && e.stack || e).slice(0, 300)); }
  return { fails, oks };
};
