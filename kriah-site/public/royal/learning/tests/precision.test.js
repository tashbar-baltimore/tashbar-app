// Royal Journey, lane B: blueprint 2026-12-24 (precision view, exact chazara, read-verdict adapter). Made-up learners and
// made-up non-voice fixtures only: no DOM, no audio, no network, no provider, nothing recorded or stored.
// Run: node kriah-site/public/royal/learning/tests/precision.test.js      exit 1 on any FAIL
const path = require('path'), D = path.join(__dirname, '..'), PUB = path.join(D, '..', '..');
global.KriahItems = require(PUB + '/course-items.js'); const C = require(PUB + '/course.js'); global.KriahCourse = C;
const RE = require(D + '/records.js'), RV = require(D + '/review.js'), PR = require(D + '/precision.js'), LI = require(D + '/listener.js');
let fails = 0; const ok = (c, m, x) => { if(!c){ fails++; console.log('FAIL', m, x !== undefined ? ':: ' + JSON.stringify(x).slice(0, 500) : ''); } else console.log('ok  ', m); };
const at = (d, m) => new Date(Date.UTC(2026, 11, d, 10, m || 0)).toISOString();
const ev = (K, skillId, itemId, o) => Object.assign({syntheticReaderKey: K, skillId, itemId, mode: 'read', aidUsed: false, verifiedBy: 'adult', result: 'right', version: 't', at: at(1)}, o);
const build = (K, list) => { const R = RE.empty(K); list.forEach(e => { const r = RE.add(R, e); if(!r.ok) throw new Error(r.why); }); return R; };
const day = d => RE.dayOf(at(d));

/* 1. novice, age 4 (lessons 0-1): first try vs a retry, help kept apart, taps never reading */
{ const K = 'synth-prec-novice4', L = [
    ev(K, 'L:א', 'teach:א', {aidUsed: true, at: at(1, 1)}),                       // taught with help
    ev(K, 'L:א', 'row:א בּ א#0', {result: 'notyet', at: at(1, 2)}),              // first try: Not yet
    ev(K, 'L:א', 'again:row:א בּ א#0', {at: at(1, 3)}),                          // the retry right after the reteach: not a first try
    ev(K, 'L:בּ', 'row:א בּ א#1', {at: at(1, 4)}),                               // first try right
    ...[5, 6, 7, 8, 9].map(m => ev(K, 'L:א', 'pick:א', {mode: 'recognize', verifiedBy: 'none', at: at(1, m)})),   // five taps
    ev(K, 'L:א', 'read:א', {at: at(2, 1)}), ev(K, 'L:בּ', 'read:בּ', {at: at(2, 2)})];
  const R = build(K, L), before = JSON.stringify(R), V = PR.view(R, {lesson: 2, today: day(2)}), a = V.skills.find(p => p.id === 'L:א');
  ok(JSON.stringify(R) === before, 'novice4: the view changes nothing in his record (it reads the log; records.js is the one judge)');
  ok(a.attempted === 3 && a.right === 2 && a.helped === 1, 'novice4: Alef unaided 2 of 3 (the help read is its own count)', a);
  ok(a.firstTries === 2 && a.firstRight === 1, 'novice4: Alef first try 1 of 2 (day 1 Not yet; the retry after the reteach is not a first try; day 2 right)', a);
  ok(V.totals.attempted === 5 && V.totals.helped === 1, 'novice4: five taps on Alef add nothing to reading aloud', V.totals);
  ok(a.status === RE.summary(R, 'L:א', day(2)).status && a.status !== 'independent', `novice4: status is records.js's (${a.status}); 2 days of reads is not "reads it alone"`);
  ok(V.noEvidence.includes('L:ד') && !V.noEvidence.includes('L:א'), 'novice4: Daled (taught in lesson 1, never heard) is "no evidence yet", not a miss');
  ok(!V.trouble.length, 'novice4: one Not yet is not recurring trouble');
  const H = PR.html(R, {lesson: 2, today: day(2)});
  ok(!/rank|class average|percentile|better than|%/i.test(H), 'novice4: the view has no ranking or comparison');
  ok(/not applicable/.test(H), 'novice4: no continuous run, so reading rate is "not applicable"'); }

/* 2. older remedial reader, age 12: recurring trouble by type, from what the grown-up marked; exact lesson; a next item from the course */
{ const K = 'synth-prec-remedial12', L = [
    ev(K, 'L:בּ', 'read:בּ', {result: 'notyet', confusedWith: 'L:כּ', at: at(1, 1)}), ev(K, 'L:בּ', 'read:בּ', {result: 'notyet', confusedWith: 'L:כּ', at: at(2, 1)}),
    ev(K, 'L:ך', 'read:ך', {result: 'notyet', at: at(1, 2)}), ev(K, 'L:ך', 'row:ך ד ך#0', {result: 'notyet', at: at(2, 2)}),
    ev(K, 'L:ד', 'read:בַּד', {result: 'notyet', itemSkills: ['L:בּ', 'N:pasach', 'L:ד', 'RU:closed', 'B:בַּ'], at: at(2, 3)}),   // a word miss: the newest sign's
    ev(K, 'L:ג', 'read:ג', {at: at(2, 4)})];
  const R = build(K, L), V = PR.view(R, {lesson: 12, today: day(2)}), T = t => (V.trouble.find(g => g.type === t) || {skills: []}).skills.map(p => p.id);
  ok(T('look-alike letters').includes('L:בּ'), 'remedial12: Beis read as Kaf twice (marked by the grown-up) = look-alike letters', V.trouble);
  ok(T('final form').includes('L:ך'), 'remedial12: Chaf sofis missed twice = final form', V.trouble);
  ok(!V.trouble.some(g => g.skills.some(p => p.id === 'L:ד')), 'remedial12: a missed word whose newest sign is not Daled is not a Daled miss (context)');
  const b = V.skills.find(p => p.id === 'L:בּ');
  ok(b.lesson === 0 && b.next && C.teachOf('L:בּ') === 0, `remedial12: Beis points to lesson 1 (${b.lessonTitle}) and a next item: ${b.next && b.next.show}`, b);
  const nx = [...C.skillsOf(b.next.show, 'read')].concat([...C.skillsOf(b.next.show, 'name')]).filter(id => C.teachOf(id) >= 12);
  ok(!nx.length, 'remedial12: the next item uses only what he was taught before lesson 12', nx);
  const R2 = build(K, L.concat([ev(K, 'L:בּ', 'read:בּ', {result: 'notyet', confusedWith: 'L:ב', at: at(3, 1)}), ev(K, 'L:בּ', 'read:בּ', {result: 'notyet', confusedWith: 'L:ב', at: at(3, 2)}), ev(K, 'L:בּ', 'read:בּ', {result: 'notyet', confusedWith: 'L:ב', at: at(3, 3)})]));
  ok(PR.view(R2, {lesson: 22, today: day(3)}).trouble.some(g => g.type === 'dagesh' && g.skills.some(p => p.id === 'L:בּ')), 'remedial12: Beis read as Veis (marked) = dagesh; the type follows what was marked most');
  ok(PR.typeOf('L:בּ') === 'letter' && PR.typeOf('N:kometz') === 'nekudah' && PR.typeOf('RU:sheva') === 'shva' && PR.typeOf('B:בָּ') === 'blending' && PR.typeOf('RU:closed') === 'rule',
    'types come from the course skill; a plain miss of Beis is not guessed to be a dagesh problem'); }

/* 3. returning reader: chazara picks the exact sign, keeps first try vs help, and repeats it the next day */
{ const K = 'synth-prec-returning', L = [];
  ['read:א', 'row:א ד#0', 'read:אָ'].forEach((it, k) => L.push(ev(K, 'L:א', it, {at: at(1 + k, 1)})));            // Alef alone on 3 days: independent
  ['read:ד', 'row:ד א#0', 'read:דָּ'].forEach((it, k) => L.push(ev(K, 'L:ד', it, {at: at(1 + k, 2)})));
  let R = build(K, L);
  ok(R.skills['L:א'].status === 'independent', 'returning: Alef read alone on 3 different reads = reads it alone');
  const back = day(9), plan = RV.plan(R, back, 3);
  ok(plan.length && plan[0].why === 'due' && ['L:א', 'L:ד'].includes(plan[0].skill), 'returning: back after a week, chazara opens with a spaced check of an exact sign', plan);
  RE.add(R, ev(K, 'L:ד', 'review:' + plan.find(p => p.skill === 'L:ד').show, {result: 'notyet', confusedWith: 'L:ר', at: at(9, 1)}));   // missed Daled
  RE.add(R, ev(K, 'L:ד', 'repair:ד', {aidUsed: true, at: at(9, 2)}));       // reteach with help
  RE.add(R, ev(K, 'L:ד', 'again:ד', {at: at(9, 3)}));                       // same-day echo
  ok(R.skills['L:ד'].repair === true, 'returning: a help read and a same-day echo do not clear the repair');
  const p10 = RV.plan(R, day(10), 3);
  ok(p10[0] && p10[0].skill === 'L:ד' && p10[0].why === 'repair', 'returning: the next day chazara opens with Daled itself (the exact sign, not the word)', p10);
  ok(p10[0].fresh !== undefined && C.teachOf('L:ד') < 3, `returning: the repair item is ${p10[0].show} (${p10[0].fresh ? 'one he has not read for it' : 'the same, on a new day'})`);
  RE.add(R, ev(K, 'L:ד', 'review:' + p10[0].show, {at: at(10, 1)}));
  ok(!R.skills['L:ד'].repair, 'returning: a right read the next day clears it');
  const V = PR.view(R, {lesson: 3, today: day(10)}), d = V.skills.find(p => p.id === 'L:ד');
  ok(d.helped === 1 && d.firstTries === 5 && d.firstRight === 4, 'returning: Daled first tries 4 of 5 (the echo is not a first try; the help read is separate)', d);
  ok(V.weeks.length === 2 && V.weeks[0].aloneAtEnd === 2, 'returning: week 1 ends with 2 skills read alone (replayed through records.js)', V.weeks);
  const runL = [0, 1, 2, 3, 4, 5].map(m => ev(K, 'L:א', 'arcade:א#' + m, {run: 'run-1', at: new Date(Date.parse(at(11)) + m * 20000).toISOString()}));
  runL.forEach(e => RE.add(R, e)); const rt = PR.view(R, {lesson: 3, today: day(11)}).rate;
  ok(rt.length === 1 && rt[0].reads === 6 && rt[0].perMin === 3, 'returning: reading rate only inside a continuous run, over active time (5 gaps of 20 s after the first read = 3 a minute; no first-interval bias)', rt);
  /* Dot a1b37efe: one grown-up press on a word = one read, however many skills it carries; the same press after a reload = no duplicate */
  const T0 = Date.parse(at(12)), wd = 'בָּד', wsk = [...C.skillsOf(wd, 'read')], press = (n, o) => wsk.map(id => ev(K, id, 'arcade:' + wd + '#' + n, Object.assign({run: 'run-2', attemptId: 'att-' + n, itemSkills: wsk, at: new Date(T0 + n * 15000).toISOString()}, o)));
  [0, 1, 2, 3, 4, 5].forEach(n => press(n).forEach(e => RE.add(R, e)));
  const dup = press(5).map(e => RE.add(R, e));                                                         // the last press sent again after a reload
  const r2 = PR.view(R, {lesson: 30, today: day(12)}).rate.find(x => x.run === 'run-2');
  ok(wsk.length >= 3 && r2 && r2.reads === 6 && r2.perMin === 4, `one press on ${wd} (${wsk.length} skills) = one read: 6 presses = 6 reads, 4 a minute (not ${wsk.length * 6} reads)`, r2);
  ok(dup.every(x => x.ok && /counted once/.test(x.why)) && R.log.filter(e => e.attemptId === 'att-5').length === wsk.length, 'the same attempt after a reload is not counted again (per skill records stay separate: one event per skill)', dup);
  ok(wsk.every(id => Object.keys(R.skills[id].oral.right).length >= 1), 'each skill of the word keeps its own record');
  /* an overnight pause inside one run: only active time counts */
  const T1 = Date.parse(at(13)); [0, 1, 2].forEach(n => RE.add(R, ev(K, 'L:א', 'arcade:א#n' + n, {run: 'run-3', attemptId: 'n' + n, at: new Date(T1 + n * 10000).toISOString()})));
  [0, 1, 2].forEach(n => RE.add(R, ev(K, 'L:א', 'arcade:א#m' + n, {run: 'run-3', attemptId: 'm' + n, at: new Date(T1 + 8 * 3600000 + n * 10000).toISOString()})));
  const r3 = PR.view(R, {lesson: 3, today: day(14)}).rate.find(x => x.run === 'run-3');
  ok(r3 && r3.perMin === 6 && r3.activeSec === 40, 'a run paused overnight: 6 reads, 40 s of reading (the 8-hour pause left out) = 6 a minute, not 0.01', r3);
  [0, 1, 2].forEach(n => RE.add(R, ev(K, 'L:א', 'arcade:א#s' + n, {run: 'run-4', attemptId: 's' + n, at: new Date(T1 + 20 * 3600000 + n * 10000).toISOString()})));
  ok(!PR.view(R, {lesson: 3, today: day(14)}).rate.some(x => x.run === 'run-4'), 'a run with fewer than 5 reads in active time: no rate ("not applicable")'); }

/* 3b. the exact nekudah and the exact rule: a Not yet on a word is pinned on its newest sign, and chazara asks that sign the next day */
{ const K = 'synth-prec-older', L = [];
  const w1 = 'בַּד', s1 = [...C.skillsOf(w1, 'read')];                               // Beis, Pasach, Daled, closed syllable, Beis-Pasach
  L.push(ev(K, 'N:pasach', 'read:' + w1, {result: 'notyet', itemSkills: s1, at: at(1, 1)}));
  s1.filter(id => id !== 'N:pasach').forEach((id, k) => L.push(ev(K, id, 'read:' + w1, {result: 'notyet', itemSkills: s1, at: at(1, 2 + k)})));
  const R = build(K, L), newest = s1.slice().sort((a, b) => C.teachOf(b) - C.teachOf(a))[0];
  ok(R.skills[newest].repair && Object.keys(R.skills).filter(id => R.skills[id].repair).length === 1, `older: a missed word repairs only its newest sign (${newest}), not the letters he knows`, Object.keys(R.skills).filter(id => R.skills[id].repair));
  const p2 = RV.plan(R, day(2), C.teachOf(newest) + 1);
  ok(p2[0] && p2[0].skill === newest && p2[0].why === 'repair', `older: the next day chazara opens with ${C.skillName(newest)} itself: ${p2[0] && p2[0].show}`, p2);
  const sh = 'RU:sheva', lt = C.teachOf(sh), R3 = build('synth-prec-rule', [ev('synth-prec-rule', sh, 'read:rule', {result: 'notyet', at: at(1, 1)})]);
  const p3 = RV.plan(R3, day(2), lt + 1), it = p3.find(x => x.skill === sh);
  ok(it && it.why === 'repair' && [...C.skillsOf(it.show, 'read')].includes(sh), `rule: a missed Sheva at the start comes back the next day as a Sheva item (${it && it.show}), taught before lesson ${lt + 2}`, p3);
  ok(!RV.plan(R3, day(1), lt + 1).some(x => x.skill === sh), 'rule: never minutes after the miss (the same day)'); }

/* 4. the read-verdict adapter: made-up, non-voice fixtures; two mock listeners (no audio, no provider) */
{ const fx = [   // truth = the label the grown-up graders agreed on; heard = what a mock "heard" (text), never a recording
    {id: 'f1', contrast: 'kometz/pasach', target: {show: 'וָ', skills: ['N:kometz', 'B:וָ']}, truth: 'notyet', heard: 'vah', ms: 300, cost: 0},
    {id: 'f2', contrast: 'kometz/pasach', target: {show: 'וָ', skills: ['N:kometz', 'B:וָ']}, truth: 'correct', heard: 'vaw', ms: 300, cost: 0},
    {id: 'f3', contrast: 'dagesh', target: {show: 'בּ', skills: ['L:בּ']}, truth: 'notyet', heard: 'v', ms: 250, cost: 0},
    {id: 'f4', contrast: 'tzeirei/segol', target: {show: 'מֵ', skills: ['N:tzeirei', 'B:מֵ']}, truth: 'notyet', heard: 'meh', ms: 300, cost: 0},
    {id: 'f5', contrast: 'kubutz/shuruk', target: {show: 'מֻ', skills: ['N:kubutz', 'B:מֻ']}, truth: 'correct', heard: 'moo', contrastSkills: ['N:kubutz', 'N:shuruk'], ms: 300, cost: 0},
    {id: 'f6', contrast: 'wrong consonant', target: {show: 'ד', skills: ['L:ד']}, truth: 'notyet', heard: 'r', ms: 200, cost: 0},
    {id: 'f7', contrast: 'silence', target: {show: 'א', skills: ['L:א']}, truth: 'notyet', heard: '', ms: 900, cost: 0}];
  const want = {f1: 'vaw', f2: 'vaw', f3: 'b', f4: 'may', f5: 'moo', f6: 'd', f7: '?'};
  const skel = s => s.replace(/[aeiouywh]/g, '');   // a bare consonant skeleton (vowel letters and the w/h of aw/ah dropped): what a generic transcript match sees
  const skeleton = f => f.heard ? {verdict: skel(f.heard) === skel(want[f.id]) ? 'correct' : 'notyet', confidence: 0.95, evidence: {level: 'consonant', heard: f.heard}} : {verdict: 'uncertain', confidence: 0.2, evidence: {level: 'none'}};
  const phoneme = f => f.heard ? {verdict: f.heard === want[f.id] ? 'correct' : 'notyet', confidence: 0.9, error: f.heard !== want[f.id] ? 'heard ' + f.heard : undefined, evidence: {level: 'phoneme', heard: f.heard}} : {verdict: 'uncertain', confidence: 0.1, evidence: {level: 'none'}};
  const raw = fx.map(f => skeleton(f)).filter((v, k) => v.verdict === 'correct' && fx[k].truth === 'notyet').length;
  const S = LI.bench(fx, skeleton, 'ashkenazi'), P = LI.bench(fx, phoneme, 'ashkenazi'), sum = (B, k) => B.reduce((a, b) => a + b[k], 0);
  ok(raw >= 2 && sum(S, 'falseAccept') === 0, `a consonant-only listener would have passed ${raw} wrong vowels/dots; after the rules: 0 false accepts (sent to the grown-up as uncertain)`, S);
  ok(sum(P, 'falseAccept') === 0 && sum(P, 'agree') >= 5, 'a phoneme-level mock agrees with the graders on 5+ of 7, 0 false accepts', P);
  ok(P.find(b => b.contrast === 'kubutz/shuruk').falseReject === 0, 'kubutz/shuruk: never a Not yet for a contrast this havara reads the same');
  ok(P.find(b => b.contrast === 'silence').uncertain === 1, 'silence: uncertain, the grown-up decides');
  ok(LI.normalize({verdict: 'correct', confidence: 0.99, provenance: 'shadow', havara: 'ashkenazi', evidence: {level: 'phoneme', heard: 'alef'}}, {skills: ['L:א']}).route === 'research', 'a shadow verdict is research only');
  const U = (v, s) => LI.normalize(Object.assign({provenance: 'shadow', havara: 'ashkenazi'}, v), {skills: s || ['L:א']});
  ok(['correct', 'notyet'].every(vd => { const n = U({verdict: vd, confidence: 0.99}); return n.verdict === 'uncertain' && n.route === 'adult'; }), 'Dot: a confident shadow verdict with no evidence, even for a plain letter, is uncertain and goes to the grown-up');
  ok([NaN, 1.5, -0.1, '0.9', undefined, Infinity].every(c => U({verdict: 'correct', confidence: c, evidence: {level: 'phoneme', heard: 'alef'}}).route === 'adult'), 'Dot: a missing or invalid confidence (NaN, over 1, below 0, text, none, Infinity) goes to the grown-up');
  ok(U({verdict: 'uncertain', confidence: 0.3}).route === 'adult', 'Dot: uncertain is routed to the grown-up (not to research)');
  ok(U({verdict: 'correct', confidence: 0.95, evidence: {level: 'phoneme', heard: ''}}).route === 'adult', 'Dot: "phoneme" evidence with nothing heard is no evidence');
  ok(LI.toEvent({verdict: 'correct', confidence: 0.99, provenance: 'shadow', havara: 'ashkenazi', evidence: {level: 'phoneme'}}, {skills: ['L:א'], event: {}}) === null, 'a shadow verdict never becomes a records event');
  const e = LI.toEvent({verdict: 'notyet', provenance: 'human', by: 'adult', havara: 'ashkenazi'}, {skills: ['L:א'], event: ev('synth-prec-l', 'L:א', 'read:א', {})});
  ok(e && e.verifiedBy === 'adult' && e.result === 'notyet' && RE.add(RE.empty('synth-prec-l'), e).ok, "the grown-up's own verdict is the only one that becomes an event");
  ok(LI.normalize({verdict: 'correct', provenance: 'human', by: 'child', havara: 'ashkenazi'}).verdict === 'uncertain', 'a "human" verdict that is not the grown-up is refused');
  ok(LI.normalize({verdict: 'correct', confidence: 0.99, provenance: 'shadow', evidence: {level: 'phoneme'}}, {skills: ['L:א']}).verdict === 'uncertain', 'no havara chosen by a grown-up: uncertain');
  ok(LI.normalize({verdict: 'notyet', confidence: 0.6, provenance: 'shadow', havara: 'ashkenazi', evidence: {level: 'phoneme'}}, {skills: ['L:א']}).verdict === 'uncertain', 'below the confidence floor: uncertain');
  ok(!LI.normalize({verdict: 'notyet', confidence: 0.95, error: 'dropped consonant', provenance: 'shadow', havara: 'ashkenazi', evidence: {level: 'consonant'}}, {skills: ['L:א']}).error, 'no specific error without phoneme evidence');
  ok(RE.add(RE.empty('synth-prec-l'), Object.assign(ev('synth-prec-l', 'L:א', 'read:א', {}), {verifiedBy: 'shadow'})).ok === false, 'records.js still refuses any verifier but the grown-up'); }

console.log(fails ? fails + ' FAIL' : 'ALL PASS'); process.exit(fails ? 1 : 0);
