/* The saved state (store.js pack/unpack): a made-up boy's whole state, after placement and 40 days of lessons with slips, saves with
   no list inside a list (Firestore refuses one anywhere, and then nothing is saved) and comes back exactly as it was.
   node kriah-site/tests/check-pack.js     (also run by tests/run.js)   SHIP 2026-12-17 */
const path = require('path'), P = f => path.join(__dirname, '../public', f);
const C = require(P('course.js')); global.KriahCourse = C; const Y = require(P('system.js'));
const g = {}; new Function('self', require('fs').readFileSync(P('store.js'), 'utf8'))(g); const T = g.KriahStoreTools;
let fails = 0; const ok = (c, m) => { if(!c){ fails++; console.log('FAIL', m); } };
const S = {grade: 1, items: {x: {h: [{ok: true, ms: 900, code: null, day: 1, mode: null}]}}};
const Pl = Y.placeStart(); for(let i = 0; i < 60; i++) if(!Y.placeAnswer(S, Pl, i % 9 !== 4, 1, i % 9 === 4 ? 'TWIN:ב|כ' : '')) break;
for(let d = 2; d < 42; d++){ const plan = C.next(S), L = C.lesson(plan, S, d); if(!L) break; C.begin(S, L.id); let sc = 0, n = 0;
  [].concat(L.review||[], L.youdo||[], L.words||[], L.check||[]).forEach((it, k) => { const r = (d + k) % 11 !== 0;
    C.mark(S, it.show, r, {day: d, src: 'l', kind: it.kind, answer: it.answer, code: r ? null : 'TWIN:ב|כ'}); if((L.check||[]).includes(it)){ n++; if(r) sc++; } });
  C.finish(S, plan, sc, n, d); }
const nested = []; (function w(o, p){ if(Array.isArray(o)) o.forEach((x, i) => { if(Array.isArray(x)) nested.push(p); w(x, p + '[' + i + ']'); });
  else if(o && typeof o === 'object') for(const k in o) w(o[k], p + '.' + k); })(T.pack(S), 'S');
ok(Object.keys((S.sys||{}).r||{}).length > 20, 'the made-up boy has a record per skill');
ok(!nested.length, 'a list inside a list would be refused by the server: ' + nested.slice(0, 3).join(' '));
const back = T.unpack(JSON.parse(JSON.stringify(T.pack(S))));
ok(JSON.stringify(back.sys) === JSON.stringify(S.sys) && JSON.stringify(back.course) === JSON.stringify(S.course), 'his record and his place come back exactly');
ok(JSON.stringify(back.items) === JSON.stringify(S.items), 'the old item record comes back as before');
ok(JSON.stringify(T.unpack({a: [[1, 2]], b: {c: [1, [2]]}})) === JSON.stringify({a: [[1, 2]], b: {c: [1, [2]]}, items: {}}), 'a state saved before this fix still opens');
if(fails){ console.log(fails + ' failed'); process.exit(1); } console.log('the saved state: no list inside a list, and it comes back whole');
