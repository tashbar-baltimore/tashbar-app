// Royal Journey, lane B: ACADEMIC ACCEPTANCE of the learning rules, made-up readers only (no DOM, no network, nothing recorded).
// Run: node kriah-site/public/royal/learning/tests/academic.test.js     exit 1 on any FAIL
// 1 course accuracy  2 placement (short, supportive, never past a gap)  3 truthful "different reads"  4 chazara  5 level goal
const path = require('path'), D = path.join(__dirname, '..'), PUB = path.join(D, '..', '..');
global.KriahItems = require(PUB + '/course-items.js'); const C = require(PUB + '/course.js'); global.KriahCourse = C; global.KriahSystem = require(PUB + '/system.js');
const RE = require(D + '/records.js'), LA = require(D + '/ladder.js'), P = require(D + '/profiles.js'), RV = require(D + '/review.js'), SM = require(D + '/skillmap.js');
let fails = 0; const ok = (c, m, x) => { if(!c){ fails++; console.log('FAIL', m, x !== undefined ? ':: ' + JSON.stringify(x).slice(0, 400) : ''); } else console.log('ok  ', m); };
const at = (d, h) => new Date(Date.UTC(2026, 11, d, h || 10)).toISOString(), K = 'synth-acad';
const ev = (skillId, itemId, o) => Object.assign({syntheticReaderKey: K, skillId, itemId, mode: 'read', aidUsed: false, verifiedBy: 'adult', result: 'right', version: 't', at: at(20)}, o);

(async () => {
/* 1. accuracy: every item uses only what is taught by its lesson; every scored item tells the grown-up what to hear;
      a letter item's words start with that letter's name; placement items test the skill they name */
{ let late = [], nosay = [], name = [], n = 0;
  for(let i = 0; i < C.SEQ.length; i++){ const L = C.lesson(i, {}, 0);
    for(const part of ['meet', 'ido', 'wedo', 'youdo', 'check']) for(const it of (L[part] || [])){ if(!it || !it.show) continue; n++;
      const ids = [...C.skillsOf(it.show, it.kind, it.answer)]; if(ids.some(id => C.teachOf(id) > i)) late.push(i + ' ' + it.show);
      if(part !== 'meet' && it.kind !== 'pick' && !it.say) nosay.push(i + ' ' + it.show);
      if(it.kind === 'name' && it.say && C.NAME && [...it.show.replace(/\s/g, '')].length <= 2 && C.NAME[it.show] && !String(it.say).startsWith(C.NAME[it.show])) name.push(i + ' ' + it.show + ' says ' + it.say); } }
  ok(n > 2000 && !late.length, `course: ${n} items in ${C.SEQ.length} lessons, none uses a skill taught later`, late.slice(0, 5));
  ok(!nosay.length, 'course: every scored item tells the grown-up what he should say', nosay.slice(0, 5));
  ok(!name.length, 'course: each single letter item is said with that letter\'s name', name.slice(0, 5));
  const bad = []; KriahSystem.placeSections().forEach(s => s.items.forEach(it => { if(it.skill && ![...C.skillsOf(it.show, it.kind, it.answer)].concat([it.skill]).includes(it.skill)) bad.push(it.show); if(!it.say) bad.push(it.show + ' (no words)'); }));
  ok(!bad.length, 'placement: every item names its skill and the words to hear', bad.slice(0, 5)); }

/* 2. placement acceptance: at most 14 reads (16 for a reader with at most 2 misses), never more than 3 misses in a row, never past the first thing he lacks
      (or exactly at the look-alike lesson for it), and for a reader with no early gap not far below his level */
{ const firstGap = p => Math.min(p.upTo, ...(p.gaps || []).map(g => C.teachOf(g)));
  const cmpFor = g => C.SEQ.findIndex(q => /^cmp:/.test(q.id) && (q.teaches || []).some(t => /^TW:/.test(t) && t.slice(3).split('|').includes(g.slice(2))));
  for(const id of Object.keys(P)){ const p = P[id]; let seq = '', row = 0, worst = 0; const q = await LA.quickPlace(it => { const a = p.answers(it); seq += a ? '+' : '-'; row = a ? 0 : row + 1; worst = Math.max(worst, row); return a; });
    const fg = firstGap(p), look = (p.gaps || []).filter(g => /^L:/.test(g)).map(cmpFor).filter(i => i >= 0), atGap = q.start <= fg || look.includes(q.start);
    const near = (p.gaps || []).length || p.upTo > 1e6 ? true : q.start >= Math.min(fg, C.SEQ.length - 1) - 8;
    ok(seq.length <= (seq.split("").filter(c => c === "-").length <= 2 ? LA.MAXP_STRONG : LA.MAXP) && worst <= 3 && atGap && near, `placement ${id.padEnd(10)} -> lesson ${q.start} (${C.SEQ[q.start].t}); first gap ${fg > 1e6 ? 'none' : fg}; ${seq.length} reads ${seq}; ${worst} misses in a row${q.confident ? '' : '; NOT SURE, starts lower'}`); } }
{ // an older reader who passed every nekudah is not sent back to the rules taught before that (they go to review)
  const p = P.sheva13, q = await LA.quickPlace(it => p.answers(it));
  ok(q.start === 45 && q.verifyLater.some(v => /one item each/.test(v)), 'placement: proven levels are not searched again; the lower reading rules get one item each, the rest is chazara', q.verifyLater); }

/* 3. truthful mastery: "3 different reads" = a different written item, or the same item on another day; the same item under
      another step name, or again the same day, is not a new read; a Not yet starts the count again; recognition never counts */
{ const R = RE.empty(K); ['read:א', 'again:א', 'review:א', 'gate:א'].forEach(i => RE.add(R, ev('L:א', i)));
  ok(RE.summary(R, 'L:א', 0).oralItems === 1 && R.skills['L:א'].status === 'guided', 'the same item four ways on one day is ONE read (guided, not reads-alone)', RE.summary(R, 'L:א', 0));
  RE.add(R, ev('L:א', 'read:א', {at: at(21)})); RE.add(R, ev('L:א', 'read:א', {at: at(22)}));
  ok(R.skills['L:א'].status === 'independent', 'the same single letter read alone on 3 different days: reads it alone');
  RE.add(R, ev('L:א', 'read:א', {at: at(23), result: 'notyet'}));
  ok(R.skills['L:א'].status === 'learning' && RE.summary(R, 'L:א', 0).oralItems === 0, 'a Not yet after that: back to learning, the count starts again');
  const Q = RE.empty(K); for(let d = 20; d < 26; d++) RE.add(Q, ev('L:בּ', 'fly:בּ', {mode: 'recognize', verifiedBy: 'none', at: at(d)}));
  ok(Q.skills['L:בּ'].status === 'learning' && RE.summary(Q, 'L:בּ', 0).oralItems === 0, 'six days of flying Beis right: no reading credit at all');
  const H = RE.empty(K); for(let d = 20; d < 26; d++) RE.add(H, ev('L:בּ', 'repair:בּ', {aidUsed: true, at: at(d)}));
  ok(H.skills['L:בּ'].status === 'guided', 'six days read right WITH help: "reads it with help", never alone'); }

/* 4. chazara: repair first, then due spaced checks, then skills still being built, then one never heard; only taught content;
      a fresh item when the course has one; short (3) */
{ const R = RE.empty(K), d = n => RE.dayOf(at(n));
  // day 20, lessons 0-4: Alef read alone 3 days -> independent (spaced check due day+1); Beis missed; Gimmel read with help
  ['read:א'].forEach(() => { RE.add(R, ev('L:א', 'read:א', {at: at(17)})); RE.add(R, ev('L:א', 'read:א', {at: at(18)})); RE.add(R, ev('L:א', 'read:א', {at: at(19)})); });
  RE.add(R, ev('L:בּ', 'read:בּ', {at: at(20), result: 'notyet'})); RE.add(R, ev('L:ג', 'teach:ג', {at: at(20), aidUsed: true}));
  const p = RV.plan(R, d(21), 5), why = p.map(x => x.why + ':' + x.skill);
  ok(p.length <= 3 && why[0] === 'repair:L:בּ' && why[1] === 'due:L:א' && why[2] === 'build:L:ג', 'chazara order: missed last time, then due spaced check, then still building', why);
  ok(p.every(x => [...C.skillsOf(x.show, x.kind, x.answer)].every(id => C.teachOf(id) < 5) && x.say), 'chazara items use only what was taught before this lesson and tell the grown-up what to hear', p);
  const late = RV.plan(R, d(21), 30); ok(late.find(x => x.skill === 'L:א').fresh && late.find(x => x.skill === 'L:א').show !== 'א', 'later in the course, chazara picks a NEW item for Alef (it can count as a new read)', late);
  ok(RV.plan(R, d(19), 5).every(x => x.why !== 'due') && RV.plan(R, d(20), 5).some(x => x.why === 'due'), 'a spaced check is not asked before its day (independent on day 19: due on day 20, not 19)');
  const placed = RV.plan(RE.empty(K), d(21), 34); ok(placed.length === 1 && placed[0].why === 'check' && C.teachOf(placed[0].skill) === 0, 'a placed reader with no record: one earliest never-heard skill each chapter (cumulative)', placed);
  // the spaced chain: a due check read right on its day makes "remembers it"; then the next check is 3 days later
  RE.add(R, ev('L:א', 'review:אָ', {at: at(21)})); ok(R.skills['L:א'].status === 'retained' && R.skills['L:א'].due === d(24), 'due check right on day 21: remembers it, next check after 3 days', R.skills['L:א']);
  ok(!RV.plan(R, d(22), 30).some(x => x.skill === 'L:א'), 'not asked again before the next spaced day'); ok(RV.plan(R, d(24), 30).some(x => x.skill === 'L:א' && x.why === 'due'), 'asked again on day 24'); }

/* 4b. supportive chazara: a miss is repaired the NEXT day (never minutes later, e.g. right after placement); never a skill this
       lesson itself teaches or contrasts (lesson 11 teaches Beis vs Kaf: Kaf is not chazara that day) */
{ const R = RE.empty(K), d = n => RE.dayOf(at(n));
  RE.add(R, ev('L:כּ', 'probe:כּ', {result: 'notyet', at: at(20)})); RE.add(R, ev('L:ג', 'probe:ג', {result: 'notyet', at: at(20)}));
  ok(!RV.plan(R, d(20), 15).some(x => x.why === 'repair'), 'a placement miss is not asked again the same day');
  ok(RV.plan(R, d(21), 15).filter(x => x.why === 'repair').map(x => x.skill).join() === 'L:ג,L:כּ' || RV.plan(R, d(21), 15).filter(x => x.why === 'repair').length === 2, 'the next day both misses come back first', RV.plan(R, d(21), 15));
  ok(!RV.plan(R, d(21), 11).some(x => x.skill === 'L:כּ'), 'lesson 11 (Beis and Kaf side by side) does not open with Kaf as chazara: it is taught that day', RV.plan(R, d(21), 11)); }

/* 4c. a Not yet on a word is pinned on its newest sign: a reader who stops at Sheva misses a Sheva word; Beis and Kometz,
       which he reads alone, keep their status and get no repair (needs the page to send itemSkills) */
{ const it = RV.pool()['RU:sheva'] ? RV.pool()['RU:sheva'].find(x => [...C.skillsOf(x.show, x.kind, x.answer)].length >= 3) : null;
  ok(!!it, 'a Sheva word exists in the course', it);
  if(it){ const ids = [...C.skillsOf(it.show, it.kind, it.answer)], newest = Math.max(...ids.map(id => C.teachOf(id))), old = ids.filter(id => C.teachOf(id) < newest), R = RE.empty(K);
    old.forEach(id => [17, 18, 19].forEach(dd => RE.add(R, ev(id, 'x' + dd + ':' + 'item' + dd, {at: at(dd)}))));   // he reads these alone
    ids.forEach(id => RE.add(R, ev(id, 'probe:' + it.show, {result: 'notyet', at: at(20), itemSkills: ids})));
    ok(old.every(id => R.skills[id].status === 'independent' && !R.skills[id].repair), `missed "${it.show}": the older signs (${old.map(LA.skillName).join(', ')}) stay "reads it alone", no repair`, old.map(id => [id, R.skills[id].status, R.skills[id].repair]));
    ok(ids.filter(id => C.teachOf(id) === newest).every(id => R.skills[id].repair), `the newest sign (${ids.filter(id => C.teachOf(id) === newest).join(', ')}) gets the repair`);
    const R2 = RE.empty(K); ids.forEach(id => RE.add(R2, ev(id, 'probe:' + it.show, {result: 'notyet', at: at(20)})));
    ok(ids.every(id => R2.skills[id].repair), 'without itemSkills (older page): every skill of the word is marked, as before'); } }

/* 5. the level goal says what done means and never calls the gate mastery */
{ const R = RE.empty(K); RE.add(R, ev('L:א', 'gate:א בּ')); RE.add(R, ev('L:בּ', 'gate:א בּ'));
  const g = SM.goal(R, 0, RE.dayOf(at(20)));
  ok(/Goal: he reads Alef, Beis alone/.test(g.text) && /not the goal/.test(g.text) && /0 of 2 read alone/.test(g.text) && !g.done, 'level goal: names the skills, 3 different reads, the gate is not the goal, 0 of 2 after the gate alone', g.text);
  ok(g.skills.every(s => /1 of 3 different reads/.test(s.spoken)), 'each skill shows its own count (1 of 3 after the gate)', g.skills.map(s => s.spoken)); }

{ // 4d (candidate 3): A's rows are read one lit sign at a time, itemId 'row:<row>#n'. The item read is that sign, so one row (or many rows the same day)
  // never gives a sign 2-3 "different reads"; a new reader is not "reads it alone" after one sitting.
  const R = RE.empty('synth-row'), at = '2027-01-04T10:00:00Z', e = (skillId, itemId, x) => Object.assign({syntheticReaderKey: 'synth-row', skillId, itemId, mode: 'read', aidUsed: false, verifiedBy: 'adult', result: 'right', version: 't', at}, x || {});
  ok(RE.itemKey('row:א  בּ  א#2', {skillId: 'L:א'}) === 'א' && RE.itemKey('again:בָּא#0', {skillId: 'L:בּ'}) === 'בָּ' && RE.itemKey('row:א  בּ  א#1', {skillId: 'L:א'}) === 'א  בּ  א#1', 'a row part is keyed by its own sign (and only when the sign carries the skill)');
  ['row:א  בּ  א#0', 'row:א  בּ  א#2', 'again:א  בּ  א#0', 'row:בּ  א  ל#1', 'read:א'].forEach(id => RE.add(R, e('L:א', id)));
  ok(RE.summary(R, 'L:א').oralItems === 1 && RE.summary(R, 'L:א').status === 'guided', 'Alef lit in three rows and read alone, all one day: ONE read, not mastery', RE.summary(R, 'L:א'));
  RE.add(R, e('L:א', 'row:א  בּ  א#0', {at: '2027-01-05T10:00:00Z'})); RE.add(R, e('L:א', 'read:אָ', {at: '2027-01-05T10:00:00Z'}));
  ok(RE.summary(R, 'L:א').oralItems === 3 && RE.summary(R, 'L:א').status === 'independent', 'the next day: the same sign again (a new day) and a new item: 3 different reads, reads it alone');
  RE.add(R, e('L:בּ', 'row:א  בּ  א#1', {result: 'notyet', at: '2027-01-05T10:01:00Z'}));
  ok(RE.summary(R, 'L:בּ').repair && RE.summary(R, 'L:א').status === 'independent', 'a Not yet on one lit sign marks only that sign (Beis), never the row\'s other signs'); }

{ // 4e (candidate 4): a right read minutes after the reteach (the same day) is counted but does NOT clear the repair: the next day's chazara still
  // retries it. Only a right read on a later day clears it. A twin pair missed at the lamp pins the Not yet on the newer twin.
  const R = RE.empty('synth-echo'), e = (skillId, itemId, at, x) => Object.assign({syntheticReaderKey: 'synth-echo', skillId, itemId, mode: 'read', aidUsed: false, verifiedBy: 'adult', result: 'right', version: 't', at}, x || {});
  const d1 = '2027-02-01T10:00:00Z', d1b = '2027-02-01T10:03:00Z', d2 = '2027-02-02T10:00:00Z';
  RE.add(R, e('L:ו', 'gate:ו ן', d1, {result: 'notyet', itemSkills: ['L:ו', 'L:ן']})); RE.add(R, e('L:ן', 'gate:ו ן', d1, {result: 'notyet', itemSkills: ['L:ו', 'L:ן']}));
  ok(RE.summary(R, 'L:ן').repair && !RE.summary(R, 'L:ו').repair && RE.summary(R, 'L:ו').notyet === 0, 'a twin pair missed at the lamp: Not yet on the newer twin (final Nun) only');
  RE.add(R, e('L:ן', 'gate:ן ו', d1b, {itemSkills: ['L:ן', 'L:ו']}));
  ok(RE.summary(R, 'L:ן').repair && RE.summary(R, 'L:ן').oralItems === 1, 'right 3 minutes later, after the reteach: counted (1 read), the repair stays for tomorrow');
  ok(RV.plan(R, RE.dayOf(d2), 20)[0].why === 'repair' && RV.plan(R, RE.dayOf(d2), 20)[0].skill === 'L:ן', 'the next day chazara opens with final Nun');
  RE.add(R, e('L:ן', 'review:ן', d2));
  ok(!RE.summary(R, 'L:ן').repair && RE.summary(R, 'L:ן').oralItems === 2, 'right alone on the next day: the repair is cleared (2 different reads)'); }

/* 6. chazara fits the reader's stage (learning-quality audit, Dec 25): a reader at the Chumash Hall was asked to name bare letters */
{ const R = RE.empty(K); ['L:בּ', 'L:א', 'L:ד'].forEach((id, j) => RE.add(R, ev(id, 'read:w' + j, {at: at(20)})));   // one read each: 'build'
  const p102 = RV.plan(R, RE.dayOf(at(21)), 102), p45 = RV.plan(R, RE.dayOf(at(21)), 45), p10 = RV.plan(R, RE.dayOf(at(21)), 10);
  ok(p102.length === 3 && p102.every(x => x.kind !== 'name' && ['real', 'part', 'line'].includes(x.kind)), 'chazara at the Chumash Hall (102): real words with the letter, never a bare letter name', p102.map(x => x.skill + ' ' + x.show + ':' + x.kind));
  ok(p45.length === 3 && p45.every(x => x.kind !== 'name'), 'chazara at Meet Sheva (45): the letter read with a nekudah, never its bare name', p45.map(x => x.skill + ' ' + x.show + ':' + x.kind));
  ok(p10.length && p10.some(x => x.kind === 'name'), 'chazara before the nekudos (10): a letter alone is still right', p10.map(x => x.show + ':' + x.kind));
  ok(p102.every(x => C.teachOf(x.skill) < 102 && [...C.skillsOf(x.show, x.kind, x.answer)].every(id => C.teachOf(id) < 102)), 'each chazara word uses only what was taught before the lesson');
  let bad = [], n = 0;   // every lesson from the first nekudah, every letter: a bare name only when the course has nothing else for it
  for(let i = RV.NEK0; i < C.SEQ.length; i++) for(const id of Object.keys(RV.pool()).filter(id => /^L:/.test(id) && C.teachOf(id) < i)){ n++;
    const it = RV.itemFor(RE.empty(K), id, i, new Set()), alt = RV.pool()[id].some(x => x.top < i && x.kind !== 'name'), real = RV.pool()[id].some(x => x.top < i && ['real', 'part', 'line'].includes(x.kind));
    if(it && it.kind === 'name' && alt) bad.push(i + ' ' + id); else if(it && i >= RV.WORDS0 && real && !['real', 'part', 'line'].includes(it.kind)) bad.push(i + ' ' + id + ' ' + it.kind); }
  ok(!bad.length && n > 1000, 'all ' + n + ' (lesson, letter) chazara picks: no bare name after the nekudos start, a real word from the closed words on', bad.slice(0, 8)); }

console.log(fails ? fails + ' FAIL' : 'ALL PASS'); process.exitCode = fails ? 1 : 0;
})();
