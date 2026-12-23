/* Independent spec test for the 2.0 chazara (spaced comeback), written from the HoS's words only (STATUS.md, Meir 2026-12-22 10:59 ET):
   "next day and later days (about 3, 7, 14, 28), moved by mastery and his past schedule ... A coached answer is not mastery."
   Usage: node spec.js <worktree>   Made-up boys only; stand-in store; nothing live. */
const path = require('path'), vm = require('vm');
const ROOT = path.resolve(process.argv[2]), V = process.argv[3] || 'auto';
const { createRuntime } = require(ROOT + '/server/runtime.js');
const res_ = [], f = (k, m) => res_.push(['FAIL', k, m]), ok = (k, m) => res_.push(['ok', k, m || '']);
const MADE = [1, 2].map(n => ({ id: 'made-up-pv' + n, title: 'Made-up ' + n, subject: 'MATH', page: 'g2-math/pv' + n + '.html', rung: '/g2-math/pv' + n + '.html', game: 'yard', gameRung: 'MADE.UP.' + n, approvedBy: 'Made-up', approvedAt: '2026-12-20' }));
const BOOK = 'SELFTEST_SPEC', store = { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: BOOK, V2B_TEST_APPROVED: JSON.stringify(MADE) } };
const rt = createRuntime({ store }); if (rt.loadErrors.length) { console.log('LOAD', rt.loadErrors); process.exit(1); }
const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
const call = (fn, ...a) => { try { return rt.call(fn, a); } catch (e) { return { error: String(e && e.message || e) }; } };
const TABLES = ev('TABLES'), bk = store.books[BOOK] = { tabs: {}, order: [] };
TABLES.forEach(n => { bk.tabs['TL ' + n] = { rows: [['Record ID', 'Record JSON', 'Updated at (UTC)', 'Updated by']] }; bk.order.push('TL ' + n); });
call('msBootstrap');
vm.runInContext("CacheService.getScriptCache().put('ms_tok_st', " + JSON.stringify(JSON.stringify({ role: 'staff', sid: null, pid: null, staff: null, who: { id: 'SPT', name: 'Made-up Rebbe', role: 'head' } })) + ', 600)', rt.ctx);
const lv = {}; vm.runInContext('V2_LADDER', rt.ctx).forEach(S => { lv[S.key] = S.key === 'MATH' ? '/g2-math/pv1.html' : 'none'; });
const boy = (fn, code) => { call('v2bSignUp', 'st', { first: fn, lastInitial: 'Z', grade: 2, code, levels: lv }); return call('msSignInCode', code, 'v2'); };
vm.runInContext("gcDay_ = function () { return globalThis.__d || '2026-12-01'; }", rt.ctx);
const day = d => { rt.ctx.__d = d; }, add = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const src = require('fs').readFileSync(ROOT + '/src/V2Loop.js', 'utf8');
const ver = V !== 'auto' ? V : /V2L\.GAPS/.test(src) ? 'awesome' : /V2L\.STEPS/.test(src) ? 'elegant' : /V2L\.WINDOWS/.test(src) ? 'sharp' : 'base';
let n = 0;
/* mode: right (first try, no help) | coached (right only after he was shown how) | miss | bare (a game that sends right only, nothing else) */
const args = (mode) => ver === 'awesome'
  ? (mode === 'right' ? [true, { item: 'i' + (++n), first: true }] : mode === 'coached' ? [true, { item: 'i' + (++n), first: false, item2: 'j' + n, after: true }]
    : mode === 'miss' ? [false, { item: 'i' + (++n), first: false, item2: 'j' + n, after: false }] : [true])
  : (mode === 'right' ? [true, false] : mode === 'coached' ? [true, true] : mode === 'miss' ? [false, false] : [true]);
const mk = (B) => ({
  pass: (page, d) => vm.runInContext("v2mPost_('" + B.sid + "', 'lesson', 1000, '" + page + ":pass', 'made-up pass', '" + page + "', '" + d + "')", rt.ctx),
  due: () => { const x = call('v2Comeback', B.token, B.sid); return (x && x.due) || []; },
  done: (page, win, mode, tok) => call('v2ComebackDone', tok || B.token, B.sid, page, win, ...args(mode)),
});
const P = 'g2-math/pv1', notes = () => ev('v2lRows_()').length, money = () => ev('v2mRows_(V2M.TAB).length');
const wins = (A, p) => A.due().filter(x => x.page === p).map(x => x.window);
/* walk days from d0 for up to n days, return first day the page is due (and its window) */
const nextDue = (A, p, d0, max) => { for (let i = 0; i <= (max || 70); i++) { const d = add(d0, i); day(d); const w = wins(A, p); if (w.length) return { d, i, w: w[0] }; } return null; };

const boys = ['Ayy', 'Bee', 'Cee', 'Dee', 'Eee', 'Eff', 'Gee'].map((nm, i) => boy(nm, String(7100 + i * 11)));
if (boys.some(b => !b || b.role !== 'kid2')) { console.log('boys failed', boys); process.exit(1); }
const [A, B, C, D, E, F, G] = boys.map(mk), D0 = '2026-12-01';

/* 1. the day he passes: nothing; the next day it comes back */
A.pass(P, D0); day(D0);
wins(A, P).length ? f('1 pass day', 'due on the pass day ' + wins(A, P)) : ok('1 pass day', 'not due the day he passes');
let nd = nextDue(A, P, D0); nd && nd.i === 1 ? ok('1 next day', 'back the next day, window ' + nd.w) : f('1 next day', JSON.stringify(nd));

/* 2. right on his own: the gap grows (about 3, then 7, 14, 28), then it is known and stops */
let d = nd.d, gaps = [], wsum = [];
for (let k = 0; k < 6; k++) { const w = wins(A, P)[0]; if (w == null) break; const m0 = money(); const r = A.done(P, w, 'right'); if (money() !== m0) f('2 money', 'a review paid'); if (!r || !r.ok) { f('2 right', JSON.stringify(r)); break; } wsum.push(w); const n2 = nextDue(A, P, add(d, 1), 80); if (!n2) { gaps.push('none'); break; } gaps.push(n2.i + 1); d = n2.d; }
(JSON.stringify(gaps.slice(0, 4)) === '[3,7,14,28]' || gaps.slice(0, 4).every((g, i) => Math.abs(g - [3, 7, 14, 28][i]) <= Math.ceil([3, 7, 14, 28][i] * 0.15))) && gaps[4] === 'none'
  ? ok('2 unaided ladder', 'gaps after each right: ' + gaps.join(',') + ' (windows ' + wsum.join(',') + ')') : f('2 unaided ladder', 'gaps ' + gaps.join(',') + ' windows ' + wsum.join(','));
day(add(d, 200)); wins(A, P).length ? f('2 known', 'still due 200 days after the 28-day right') : ok('2 known', 'never due again after 1,3,7,14,28 right');

/* 3. coached right is not mastery: it comes back the next day and does not advance */
B.pass(P, D0); let b1 = nextDue(B, P, D0); B.done(P, b1.w, 'right'); let b2 = nextDue(B, P, add(b1.d, 1));
day(b2.d); const before = b2.w, rc = B.done(P, b2.w, 'coached'); let b3 = nextDue(B, P, add(b2.d, 1));
rc && rc.ok && b3 && b3.i === 0 ? ok('3 coached next day', 'coached at window ' + before + ' -> back next day (window ' + b3.w + ')') : f('3 coached next day', JSON.stringify(rc) + ' then ' + JSON.stringify(b3));
rc && rc.mastered === true ? f('3 coached not mastery', 'server says mastered:true') : ok('3 coached not mastery', 'mastered: ' + (rc && rc.mastered));
/* then right on his own: the gap grows again (not straight to the far end) */
day(b3.d); B.done(P, b3.w, 'right'); const b4 = nextDue(B, P, add(b3.d, 1));
b4 && b4.i + 1 <= 7 ? ok('3 after coached', 'next gap ' + (b4.i + 1) + ' days (not jumped ahead)') : f('3 after coached', JSON.stringify(b4));

/* 4. a miss: back next day, and his teacher hears */
C.pass(P, D0); const c1 = nextDue(C, P, D0); const n0 = notes(); const rm = C.done(P, c1.w, 'miss'); const c2 = nextDue(C, P, add(c1.d, 1));
rm && rm.ok && c2 && c2.i === 0 ? ok('4 miss next day') : f('4 miss next day', JSON.stringify(rm) + ' ' + JSON.stringify(c2));
notes() > n0 ? ok('4 miss tells teacher', (notes() - n0) + ' note(s)') : f('4 miss tells teacher', 'no note for his teacher');

/* 5. a skipped day: still due later, one item, not lost */
D.pass(P, D0); const s1 = nextDue(D, P, D0); day(add(s1.d, 9)); const sw = wins(D, P);
sw.length === 1 ? ok('5 skipped stays due', '9 days late, still due once (window ' + sw[0] + ')') : f('5 skipped stays due', JSON.stringify(sw));

/* 6. same send twice moves it once; a review that is not due is refused */
E.pass(P, D0); const e1 = nextDue(E, P, D0); const r1 = E.done(P, e1.w, 'right'), r2 = E.done(P, e1.w, 'right');
r1 && r1.ok && !(r2 && r2.ok) ? ok('6 twice once') : f('6 twice once', JSON.stringify([r1, r2]));
day(D0); const rn = E.done('g2-math/pv2', 1, 'right'); !(rn && rn.ok) ? ok('6 not due refused') : f('6 not due refused', JSON.stringify(rn));

/* 7. another boy cannot play it for him */
F.pass(P, D0); const f1 = nextDue(F, P, D0); const rx = F.done(P, f1.w, 'right', G.token === undefined ? 'x' : boys[6].token);
!(rx && rx.ok) ? ok('7 other boy refused') : f('7 other boy refused', JSON.stringify(rx));
day(f1.d); wins(F, P).length === 1 ? ok('7 his schedule untouched') : f('7 his schedule untouched', JSON.stringify(wins(F, P)));

/* 8. a game that sends only "right" (not wired for help): what does the server count? (informational) */
G.pass(P, D0); const g1 = nextDue(G, P, D0); const rb = G.done(P, g1.w, 'bare');
res_.push(['info', '8 unwired game', 'a bare right counts as ' + (rb && rb.mastered === false ? 'NOT mastery' : 'mastery (unaided)') + ' ' + JSON.stringify(rb)]);

/* 9. long ago passed, never reviewed: one item comes back, not a pile */
day(D0); const H = mk(boy('Hay', '7299')); H.pass(P, '2026-10-01'); H.pass('g2-math/pv2', '2026-10-01');
const hd = H.due(); hd.length === 2 && hd.every(x => x.page) ? ok('9 old pass', 'one review per skill: ' + hd.map(x => x.page + '@' + x.window).join(',')) : f('9 old pass', JSON.stringify(hd.map(x => x.page + '@' + x.window)));

console.log('version=' + ver); res_.forEach(r => console.log(r.join(' | ')));
console.log('FAILS ' + res_.filter(r => r[0] === 'FAIL').length);
