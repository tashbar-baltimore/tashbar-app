/* The grown-up's live skill map (system.js skillMap; HoS 2026-12-22 11:30 ET, FIX-PROMPT item 5): expected skills, unaided right answers,
   the gap, the next action, reading time. Made-up boys only, in Node.   node kriah-site/tests/skillmap.test.js */
'use strict';
const path = require('path'), P = f => path.join(__dirname, '../public', f);
const C = require(P('course.js')), Y = require(P('system.js'));
let fails = 0; const ok = (c, m) => { if(!c){ fails++; console.log('FAIL', m); } else console.log('ok  ', m); };
const D = 20444; let clock = 1e12; const read = (S, show, right, o) => { clock += 6000; C.mark(S, show, right, Object.assign({day:D, src:'l', now:clock}, o)); };

// a new boy: nothing expected yet, lesson 1's skills are "today's lesson"
{ const S = {}, m = Y.skillMap(S, D);
  ok(m.at === 0 && m.expected === 0 && !m.gaps.length && m.rows.length && m.rows.every(r => r.now && /Today's lesson/.test(r.next)), 'new boy: nothing expected yet; lesson 1 skills say "Today\'s lesson teaches it"');
  ok(m.today === 0 && m.week === 0, 'new boy: 0 minutes'); }

// a boy past three lessons: he read lesson 1's letters right on two days, slipped on one letter three times
{ const S = {course:{v:3, done:{}}}; C.SEQ.slice(0, 3).forEach(s => { S.course.done[s.id] = D; });
  const L = C.SEQ[0].n, good = L[0], bad = L[1];
  for(const d of [D-1, D]) for(let k=0; k<3; k++) read(S, good, true, {day:d});
  read(S, bad, true); read(S, bad, false); read(S, bad, false); read(S, bad, false);
  const m = Y.skillMap(S, D), g = m.rows.find(r => r.id === C.sid(good)), b = m.rows.find(r => r.id === C.sid(bad));
  ok(m.at === 3 && m.expected > 0 && m.rows.filter(r => r.now).every(r => r.lesson === 3), 'past 3 lessons: lessons 1-3 expected, lesson 4 is today');
  ok(g && g.state === 'solid' && g.right === 6 && g.reads === 6 && !g.gap && /^Solid/.test(g.next), 'a letter read right 6 times on 2 days: solid, 6 of 6 unaided, no gap');
  ok(b && b.gap && b.right === 1 && b.reads === 4 && /Repair lesson next/.test(b.next), 'a letter that slipped 3 times: a gap, 1 of 4 unaided, "Repair lesson next" (' + (b && b.next) + ')');
  ok(m.gaps.length >= 1 && m.gaps.some(r => r.id === b.id), 'the gap list names it');
  ok(m.today >= 1, 'reading time today counted (' + m.today + ' min)'); }

// a read right only after "fix it" (help) is not unaided; a long break is not counted as reading
{ const S = {}, L = C.SEQ[0].n[0]; read(S, L, true, {hint:1}); clock += 10 * 60000; read(S, L, true);
  const r = Y.skillMap(S, D).rows.find(x => x.id === C.sid(L));
  ok(r.right === 1 && r.reads === 2, 'a read right after help is not counted as unaided (1 of 2)');
  ok(Y.skillMap(S, D).today === 0, 'a 10-minute break is not counted as reading time'); }
console.log(fails ? fails + ' FAILED' : 'skill map: all passed'); process.exitCode = fails ? 1 : 0;
