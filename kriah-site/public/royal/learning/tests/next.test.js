// Royal Next, lane B-NEXT: the placement path, the retry rule, mastery and the grown-up map, on made-up readers only (no DOM, no network).
// Run: node kriah-site/public/royal/learning/tests/next.test.js     exit 1 on any FAIL
const path = require('path'), fs = require('fs'), D = path.join(__dirname, '..');
const RE = require(D + '/records.js'), LA = require(D + '/ladder.js'), P = require(D + '/profiles.js'), NX = require(D + '/next.js'), C = require(D + '/../../course.js');
let fails = 0; const ok = (c, m, ev) => { if(!c){ fails++; console.log('FAIL', m, ev !== undefined ? ':: ' + JSON.stringify(ev).slice(0, 400) : ''); } else console.log('ok  ', m); };
const ev = o => Object.assign({syntheticReaderKey: 'synth-nx', skillId: 'L:א', itemId: 'i:א|name', mode: 'read', aidUsed: false, verifiedBy: 'adult', result: 'right', version: 'test', at: '2026-12-25T10:00:00Z'}, o);
const day = n => new Date(Date.UTC(2026, 11, 25 + n, 10)).toISOString();
const maxRun = log => { let r = 0, m = 0; log.forEach(x => { r = x.ok ? 0 : r + 1; m = Math.max(m, r); }); return m; };
/* the honest rule: never 3 misses in a row on signs he has not shown he reads; a 3rd miss in a row can only be a sign he already read
   right (a breather or the landing sign), and then placement ends at once */
const runOk = log => { let r = 0; for(let j = 0; j < log.length; j++){ const x = log[j]; r = x.ok ? 0 : r + 1;
  if(r >= 3 && (!(x.breather || x.landing) || j !== log.length - 1 && !log.slice(j + 1).every(y => y.landing))) return false; } return true; };

(async () => {
/* ---- 1. placement: the same start as the candidate's placement for every made-up reader (accuracy kept), the easiest sign first,
   never 3 misses in a row, never past a gap, and it ends on a success (his own read, a landing read, or reading together) */
for(const k of Object.keys(P)){ const p = P[k], asked = [];
  const old = await LA.quickPlace(p.answers);
  const q = await NX.place(it => { asked.push(it); return p.answers(it); });
  ok(q.start === old.start, `${k}: lands where the candidate placement lands (${q.start}: ${q.title})`, {now: q.start, before: old.start});
  ok(asked[0] && asked[0].show === 'א', `${k}: the first sign is the easiest one (Alef), one sign alone`, asked[0]);
  ok(runOk(q.log), `${k}: never 3 misses in a row on new signs (most in a row: ${maxRun(q.log)})`, q.log.map(x => (x.ok ? '+' : '-') + x.show));
  ok(q.reads <= LA.MAXP_STRONG + 1 && q.asks <= LA.MAXP_STRONG + 4, `${k}: short: ${q.reads} placement reads, ${q.asks} signs in all`);
  const cmpOf = g => { const L = g.replace(/^L:/, ''), j = C.SEQ.findIndex(q => /^cmp:/.test(q.id) && (q.teaches || []).some(t => /^TW:/.test(t) && t.slice(3).split('|').includes(L))); return j; };
  const gaps = (p.gaps || []).map(g => Math.max(C.teachOf(g), /^L:/.test(g) ? cmpOf(g) : -1)).filter(i => i >= 0);   // a look-alike gap starts at its side-by-side lesson
  ok(q.start <= Math.min(p.upTo, ...gaps.length ? gaps : [Infinity]), `${k}: never placed past what he does not read (start ${q.start}, first gap ${Math.min(p.upTo, ...gaps.length ? gaps : [Infinity])})`);
  const lastOk = q.log[q.log.length - 1] && q.log[q.log.length - 1].ok;
  ok(q.landing && (q.landing.kind === 'right' && lastOk || q.landing.kind === 'read' && lastOk || q.landing.kind === 'together'), `${k}: ends on a success: ${q.landing.kind}${q.landing.show ? ' ' + q.landing.show : ''}`, q.landing);
  ok(q.log.filter(x => x.breather).every(b => q.log.some(y => !y.breather && y.ok && y.show === b.show)), `${k}: a breather is only a sign he already read right`); }
{ const q = await NX.place(() => false); ok(q.reads === 1 && q.start === 0 && q.landing.kind === 'together', 'a new reader (4 or 11): ONE sign, then he starts at lesson 0 and the gate opens on reading it together', q); }
{ let halts = 0, bad = [];   // a reader who reads well, then gets tired (misses everything from the k-th sign on), for every k
  for(let k = 2; k <= 16; k++){ let i = 0; const q = await NX.place(it => ++i <= k && P.fluent12.answers(it));
    if(!runOk(q.log)) bad.push(k + ': 3 misses in a row on new signs ' + q.log.map(x => (x.ok ? '+' : '-') + x.show + (x.breather ? '(b)' : x.landing ? '(l)' : '')).join(' ')); if(q.halted){ halts++; if(!/tired/.test(q.why) || q.landing.kind !== 'together') bad.push(k + ': ' + q.why + ' / ' + q.landing.kind); }
    if(q.landing.kind === 'read' || q.landing.kind === 'right'){ if(!q.log[q.log.length - 1].ok) bad.push(k + ': landing ' + q.landing.kind + ' on a miss'); } }
  ok(halts > 0 && !bad.length, `a reader who gets tired at any point (15 cases): never 3 misses in a row on new signs; a missed breather stops placement and the gate opens on reading together (${halts} stopped)`, bad); }
{ const q1 = await LA.quickPlace(() => false), q2 = await LA.quickPlace(P.fluent12.answers);
  ok(q1.reads === 2 && !q1.halted && q2.start === 102, "the candidate's own placement (no options) is unchanged: novice 2 reads, fluent 102"); }

/* ---- 2. the retry rule */
{ let r = NX.afterMiss({show: 'בּ', missesToday: 1, inRow: 1});
  ok(r.rule === 'first' && r.steps[0].t === 'repair' && r.steps[0].aid && r.steps[1].t === 'read' && r.steps[1].again && r.steps[1].gap === 2, 'first miss: another way (aided), then the same sign fresh, 2 signs later', r);
  r = NX.afterMiss({show: 'בּ', missesToday: 2, inRow: 1, teachStep: {glyph: 'בּ'}});
  ok(r.rule === 'second' && r.steps[0].t === 'teach' && r.steps[0].back && r.steps[1].t === 'read' && r.steps[1].again && r.steps[1].gap === 0, 'same sign missed twice: back to its teaching, then one more fresh read at once', r);
  r = NX.afterMiss({show: 'ג', missesToday: 2, inRow: 1, teachStep: null});
  ok(r.steps[0].t === 'repair' && r.steps[0].teach && r.steps[1].again, 'a REVIEW sign (no teaching step today) missed twice is also taught again (the candidate only re-teaches new signs)', r);
  r = NX.afterMiss({show: 'בּ', missesToday: 3, inRow: 3});
  ok(r.rule === 'third' && r.steps.length === 1 && r.steps[0].t === 'aside', 'third miss: said together, no new try today; chazara tomorrow (at most 3 scored tries a sign a day)', r);
  r = NX.afterMiss({show: 'ד', missesToday: 1, inRow: 2, easy: 'א', goal: 5, read: 1});
  ok(r.steps.map(x => x.t + (x.easy ? ':easy' : x.again ? ':again' : '')).join(',') === 'repair,read:easy,read:again' && r.goal === 4, '2 misses in a row on different signs: the next read is one he reads alone, and the goal drops by one', r);
  r = NX.afterMiss({show: 'ד', missesToday: 1, inRow: 2, easy: 'א', goal: 2, read: 0}); ok(r.goal === 2, 'the goal never drops below 2', r);
  r = NX.afterMiss({show: 'ד', missesToday: 1, inRow: 2, easy: 'א', goal: 3, read: 2}); ok(r.goal === 3, 'the goal never drops below what he has already read + 1 (it is never "done" by a miss)', r);
  // easySign: one he read alone today, never the missed one, never one read with help
  const evs = [ev({itemId: 'read:א', at: day(0)}), ev({itemId: 'read:בּ', at: day(0), aidUsed: true}), ev({itemId: 'read:ג', at: day(0), result: 'notyet'})];
  ok(NX.easySign(null, evs, RE.dayOf(day(0)), 'ד') === 'א' && NX.easySign(null, evs, RE.dayOf(day(0)), 'א') === null, 'the easy sign: read alone today (not with help, not a miss, not the missed one)');
  // simulate a run with the rule: a reader who misses everything never has 3 scored misses on one sign in a day
  let misses = {}, steps = [{t: 'read', show: 'בּ'}], scored = 0; for(let g = 0; g < 20 && steps.length; g++){ const s = steps.shift(); if(s.t !== 'read') continue; scored++; misses[s.show] = (misses[s.show] || 0) + 1; steps.unshift(...NX.afterMiss({show: s.show, missesToday: misses[s.show], inRow: 1, teachStep: {}}).steps); }
  ok(misses['בּ'] === NX.RETRY.maxScoredPerSignPerDay && scored === 3, 'a reader who misses every time: 3 scored tries on that sign, then aside (never a loop)', {misses, scored}); }

/* ---- 3. mastery: honest, per sign, from the grown-up's verdicts only */
{ const R = RE.empty('synth-nx');
  let s = NX.signs(R, ['L:א'], RE.dayOf(day(0)))[0]; ok(s.state === 'new' && s.stars === 0, 'nothing yet: new, no stars');
  RE.add(R, ev({mode: 'recognize', verifiedBy: 'none', itemId: 'fly:א'})); RE.add(R, ev({mode: 'recognize', verifiedBy: 'none', itemId: 'pick:א'}));
  s = NX.signs(R, ['L:א'], RE.dayOf(day(0)))[0]; ok(s.state === 'learning' && s.stars === 0 && !s.today, 'taps and flights: learning, no star (a tap is never reading)', s);
  RE.add(R, ev({aidUsed: true, itemId: 'teach:א'})); s = NX.signs(R, ['L:א'], RE.dayOf(day(0)))[0]; ok(s.state === 'together' && s.stars === 0, 'read with help: "together", no star', s);
  RE.add(R, ev({itemId: 'read:א', at: day(0)})); s = NX.signs(R, ['L:א'], RE.dayOf(day(0)))[0]; ok(s.state === 'alone' && s.stars === 1 && s.today, 'read alone, grown-up heard: 1 star of 3, lit today', s);
  RE.add(R, ev({itemId: 'again:א', at: day(0)})); s = NX.signs(R, ['L:א'], RE.dayOf(day(0)))[0]; ok(s.stars === 1, 'the same sign again the same day is still 1 different read', s);
  RE.add(R, ev({itemId: 'read:א', at: day(1)})); RE.add(R, ev({itemId: 'read:אָ', at: day(1)}));
  s = NX.signs(R, ['L:א'], RE.dayOf(day(1)))[0]; ok(s.state === 'mastered' && s.stars === 3 && s.child === 'mastered', '3 different reads alone (another item, or the same on another day): mastered, gold', s);
  RE.add(R, ev({itemId: 'read:אַ', at: day(2)})); s = NX.signs(R, ['L:א'], RE.dayOf(day(2)))[0]; ok(s.state === 'kept', 'right again on a later day: kept (he remembers it)', s);
  RE.add(R, ev({itemId: 'read:אֵ', at: day(5), result: 'notyet'})); s = NX.signs(R, ['L:א'], RE.dayOf(day(5)))[0]; ok(s.state === 'learning' && s.fix && s.stars === 0, 'a Not yet alone later: back to learning, fix it, stars reset (honest)', s);
  ok(/3 different/.test(NX.MASTERY.needs) && /never mastery/.test(NX.MASTERY.never), 'the mastery rule is written in plain words for the grown-up'); }

/* ---- 4. the grown-up map */
{ const R = RE.empty('synth-nx'); RE.add(R, ev({itemId: 'read:בּ', skillId: 'L:בּ', result: 'notyet', at: day(0)})); RE.add(R, ev({itemId: 'again:בּ', skillId: 'L:בּ', result: 'notyet', at: day(0), confusedWith: 'L:כּ'}));
  const m = NX.map(R, {lesson: 0, step: 2, steps: 9}, RE.dayOf(day(1)));
  ok(typeof m.line === 'string' && m.line.split('\n').length === 1 && /lesson 1 of \d+/.test(m.line) && /step 3 of 9/.test(m.line), 'one line says where he is: land, lesson n of m, step', m.line);
  ok(m.child.length === m.lands.length && m.child[0].state === 'now' && m.child.slice(1).every(x => x.state === 'ahead'), 'the road for him: this land now, the rest ahead (no words he must read)', m.child);
  ok(m.trouble.length === 1 && m.trouble[0].misses === 2 && m.trouble[0].mixes.length === 1, 'trouble: a sign missed twice, and what the grown-up said he mixed it with', m.trouble);
  ok(m.due.some(x => x.id === 'L:בּ' && x.fix), 'today\'s chazara: the missed sign is due the next day, as a fix', m.due);
  ok(m.next && m.next.lesson === 1, 'the next lesson is named', m.next);
  const last = LA.lessons().length - 1, m2 = NX.map(R, {lesson: last}, 0); ok(m2.child[m2.child.length - 1].state === 'now' && m2.child.slice(0, -1).every(x => x.state === 'done') && m2.next === null, 'at the last lesson: every earlier land done, no next');
  const total = m.lands.reduce((a, x) => a + (x.to - x.from + 1), 0); ok(total === LA.lessons().length, 'the lands cover every lesson once', {total, n: LA.lessons().length}); }

/* ---- 5. the code: pure data and functions (no DOM, audio, network or storage), no Hebrew of its own */
{ const src = fs.readFileSync(D + '/next.js', 'utf8');
  ok(!/document\.|getUserMedia|fetch\(|XMLHttpRequest|localStorage|indexedDB|speechSynthesis|new Audio/.test(src), 'next.js touches no DOM, microphone, network, storage or machine voice');
  ok(!/[\u0590-\u05FF]/.test(src), 'next.js writes no Hebrew of its own (every sign comes from the approved engine)'); }

console.log(fails ? `FAILS ${fails}` : 'ALL PASS'); process.exit(fails ? 1 : 0); })();
