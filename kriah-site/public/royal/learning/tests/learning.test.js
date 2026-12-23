// Royal Journey, lane B: the learning rules on made-up readers only (no DOM, no network).
// Run: node kriah-site/public/royal/learning/tests/learning.test.js     exit 1 on any FAIL
const path = require('path'), fs = require('fs'), D = path.join(__dirname, '..');
const RE = require(D + '/records.js'), LA = require(D + '/ladder.js'), P = require(D + '/profiles.js'), CH = require(D + '/chapter.js'), MIC = require(D + '/mic.js');
let fails = 0; const ok = (c, m, ev) => { if(!c){ fails++; console.log('FAIL', m, ev !== undefined ? ':: ' + JSON.stringify(ev).slice(0, 300) : ''); } else console.log('ok  ', m); };
const ev = (o) => Object.assign({syntheticReaderKey: 'synth-t', skillId: 'L:א', itemId: 'i:א|name', mode: 'read', aidUsed: false, verifiedBy: 'adult', result: 'right', version: 'test', at: '2026-12-23T10:00:00Z'}, o);
const day = n => new Date(Date.UTC(2026, 11, 23 + n, 10)).toISOString();

(async () => {
/* ---- 1. the record: recognition apart from spoken reading; no automated scoring; mastery = 3 distinct unaided adult reads; retention later */
{ const R = RE.empty();
  for(const v of ['mic', 'auto', 'asr', 'listener', 'model']) ok(!RE.add(R, ev({verifiedBy: v})).ok, `a "${v}" verifier is refused (no automated speech scoring)`);
  ok(!RE.add(R, ev({syntheticReaderKey: 'yossi'})).ok, 'a reader key that is not made-up is refused');
  ok(!RE.add(R, ev({mode: 'listen'})).ok && !RE.add(R, ev({result: 'maybe'})).ok && !RE.add(R, ev({at: 'x'})).ok, 'mode, result and date are checked');
  ok(Object.keys(R.skills).length === 0 && R.refused.length === 9, 'refused events change nothing and are kept for the record of refusals');
  RE.add(R, ev({mode: 'recognize', verifiedBy: 'none', itemId: 'i:א בּ|pick'})); RE.add(R, ev({mode: 'recognize', verifiedBy: 'none', itemId: 'i:בּ א|pick'})); RE.add(R, ev({mode: 'recognize', verifiedBy: 'none', itemId: 'i:א ל|pick'}));
  ok(RE.summary(R, 'L:א').status === 'learning' && RE.summary(R, 'L:א').oralItems === 0 && RE.summary(R, 'L:א').recog === '3 of 3', 'three right picks: recognition 3 of 3, spoken reading still 0, status learning (never mastery)');
  RE.add(R, ev({verifiedBy: 'none'})); ok(RE.summary(R, 'L:א').oralItems === 0 && RE.summary(R, 'L:א').selfRead === 1, 'a read with no grown-up listening is kept apart (pending), not counted');
  RE.add(R, ev({aidUsed: true})); ok(RE.summary(R, 'L:א').status === 'guided' && RE.summary(R, 'L:א').oralItems === 0, 'a read right with help: guided, not mastery');
  RE.add(R, ev({mode: 'replay', at: day(0)})); ok(RE.summary(R, 'L:א').status === 'guided', 'replay never writes');
  RE.add(R, ev({})); RE.add(R, ev({})); RE.add(R, ev({}));
  ok(RE.summary(R, 'L:א').status === 'guided' && RE.summary(R, 'L:א').oralItems === 1, 'the same item right 3 times is ONE item, not mastery (a lucky or memorised answer)');
  RE.add(R, ev({itemId: 'i:אָ|beat'})); RE.add(R, ev({itemId: 'i:אָב|word'}));
  ok(RE.summary(R, 'L:א').status === 'independent', '3 distinct unaided reads, grown-up verified: independent');
  ok(RE.summary(R, 'L:א', RE.dayOf(day(0))).due === false && RE.summary(R, 'L:א', RE.dayOf(day(1))).due === true, 'the first spaced check is due the next day, not the same day');
  RE.add(R, ev({at: day(1)})); ok(RE.summary(R, 'L:א').status === 'retained', 'right on the spaced day: retained');
  const s = R.skills['L:א']; ok(s.due === RE.dayOf(day(1)) + 3, 'then the next check in 3 days (1, 3, 7, 14)');
  RE.add(R, ev({at: day(4), result: 'notyet', confusedWith: 'L:ע'})); ok(RE.summary(R, 'L:א').status === 'learning' && RE.summary(R, 'L:א').repair && R.skills['L:א'].confusions['L:ע'] === 1, 'a Not yet later: back to learning, repair tomorrow, the look-alike named');
  ok(!RE.add(R, ev({syntheticReaderKey: 'synth-other'})).ok, "another reader's event never mixes into his record");
  const c = RE.counts(R); ok(c.recognize === 3 && c.selfRead === 1 && c.replay === 1 && c.read === 8, 'counts keep spoken, pointing, self-read and replay apart', c); }

/* ---- 2. the ladder adapter is read-only and versioned */
{ const C = require(D + '/../../course.js'), before = JSON.stringify(C.SEQ), legacy = JSON.parse(JSON.stringify(P.returning.legacy1)), L0 = JSON.stringify(legacy);
  const dry = LA.migrateDryRun(legacy); ok(JSON.stringify(legacy) === L0 && dry.wrote === 'nothing', 'the dry-run migration never changes the 1.0 record');
  ok(dry.skills.find(x => x.skillId === 'L:א').proposed === 'independent-recheck' && dry.skills.find(x => x.skillId === 'L:ג').proposed === 'learning', '1.0 reads map honestly: 3 days unaided -> recheck once; pointing only -> learning', dry.skills);
  const frozen = Object.freeze({}); LA.chapter(0); await LA.quickPlace(() => false); LA.authorityPlace(() => true); LA.repairFor('L:בּ', {confusedWith: 'כּ'});
  ok(JSON.stringify(C.SEQ) === before && Object.keys(frozen).length === 0, 'chapter, placement and repair leave the approved course unchanged');
  ok(/^ladder-103-[0-9a-f]+$/.test(LA.version()), 'the ladder is versioned (' + LA.version() + ')');
  const ch = LA.chapter(0); ok(ch.teaches.join() === 'L:א,L:בּ' && ch.freshRead.length >= 2 && ch.freshRecognize.every(x => x.mode === 'recognize'), 'chapter 1 is the approved lesson 0: Alef and Beis, reads and picks kept apart');
  const src = fs.readFileSync(D + '/ladder.js', 'utf8') + fs.readFileSync(D + '/chapter.js', 'utf8');
  ok(!/[\u05D0-\u05EA]{2,}/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')), 'no Hebrew is written in the learning code: every word comes from the approved engine'); }

/* ---- 3. placement against the exact ladder: short, never past a gap, not babyish for a strong reader */
{ const res = {};
  for(const k of Object.keys(P)){ const q = await LA.quickPlace(P[k].answers), a = LA.authorityPlace(P[k].answers); res[k] = {q, a}; console.log('     ', k, 'quick', q.start, q.title, q.reads, 'reads', q.misses, 'misses | 1.0', a.start, a.reads, 'reads'); }
  ok(res.novice4.q.start === 0 && res.novice4.q.reads <= 3, 'the new 4-year-old starts at lesson 0 within 3 reads (not a long exam)');
  ok(res.remedial12.q.start <= res.remedial12.a.start && res.remedial12.q.start === 11, 'the 12-year-old who mixes Beis/Kaf starts at "Side by side: Beis and Kaf", never past his hidden gap');
  const capOf = q => q.misses <= 2 ? LA.MAXP_STRONG : LA.MAXP;
  ok(res.fluent12.q.start >= 100 && res.fluent12.q.reads <= LA.MAXP_STRONG, 'the fluent 12-year-old goes high in at most ' + LA.MAXP_STRONG + ' reads, all right (no babyish recap)');
  for(const k of Object.keys(P)) ok(res[k].q.reads <= capOf(res[k].q) && res[k].q.start <= res[k].a.start || k === 'remedial12', k + ': never placed past the full 1.0 checkup');
  ok(res.returning.q.start === 1, 'the returning reader (who has lesson 0) would place at lesson 1'); }

/* ---- 4. a chapter: model -> teach -> guided -> fresh; a deliberate miss brings targeted repair and a fresh read; resume exact */
{ const R = RE.empty(), st = CH.start(0, {reader: 'synth-novice-4'}); const kinds = st.steps.map(s => s.kind + (s.mode ? ':' + s.mode : ''));
  ok(kinds[0] === 'model' && kinds.includes('teach:read') && kinds.includes('guided:recognize') && kinds.includes('fresh:read') && kinds[kinds.length - 1] === 'checkpoint', 'order: model, teach, guided, fresh, checkpoint', kinds);
  ok(st.steps.filter(s => s.kind === 'fresh').length <= 7, 'a short mission: at most 4 fresh reads and 3 picks');
  let n = 0, missed = false, sawRepair = false, after = null;
  for(; n < 60 && !st.done; n++){ const s = CH.current(st); let res = 'next';
    if(CH.scored(s)){ res = s.mode === 'read' && !s.aid && !missed ? (missed = true, 'notyet') : 'right'; }
    if(s.kind === 'repair'){ sawRepair = true; ok(!!s.repair.line && s.repair.fresh.length >= 0, 'repair shows a specific line: "' + s.repair.line + '"'); }
    if(sawRepair && s.retry && !after) after = s;
    if(n === 5){ const snap = CH.save(st), back = CH.load(snap); ok(JSON.stringify(back) === snap && CH.current(back).item?.itemId === CH.current(st).item?.itemId, 'save and load resume the exact step'); }
    const r = CH.answer(st, res, {at: day(0)}); if(r.event){ const a = RE.add(R, r.event); if(!a.ok) ok(false, 'event refused: ' + a.why, r.event);
      ok(RE.KEYS.every(k => k in r.event), 'event carries every contract field (' + r.event.mode + ')'); } }
  ok(st.done && sawRepair && after && !after.aid, 'a deliberate miss -> repair -> a fresh read with no help -> the chapter ends', {n, sawRepair});
  const sm = CH.summary(st, R); ok(/ of /.test(sm.readAlone) && st.firstRightAt, 'the checkpoint says what he read alone (' + sm.readAlone + ') and when his first unaided right read was');
  ok(R.log.filter(e => e.mode === 'recognize').every(e => e.verifiedBy === 'none') && R.log.filter(e => e.mode === 'read').every(e => e.verifiedBy === 'adult'), 'picks are verifiedBy none; reads are verifiedBy adult');
  ok(['learning', 'guided'].includes(RE.summary(R, 'L:א').status), 'honest after chapter 1: Alef is "' + RE.summary(R, 'L:א').status + '" (lesson 0 has only one oral item per letter; 3 distinct items come in later lessons)'); }

/* ---- 5. struggling: two Not yets in a row shorten the mission and end on a success */
{ const st = CH.start(0, {reader: 'synth-novice-4'}); let n = 0, rows = 0;
  for(; n < 60 && !st.done; n++){ const s = CH.current(st); let res = 'next'; if(CH.scored(s)) res = s.mode === 'read' && !s.aid && rows < 2 ? (rows++, 'notyet') : 'right'; CH.answer(st, res, {at: day(0)}); }
  ok(st.done && st.short && st.log[st.log.length - 1].result === 'right', 'two misses in a row: shortened, and the last scored step is a success', st.log.slice(-3)); }

/* ---- 6. the microphone never scores; states pause or carry on honestly */
{ ok(MIC.stateOf({present: true, permission: 'granted'}, {record: true}) === 'ready', 'mic ready');
  ok(MIC.stateOf({present: true, permission: 'denied'}, {record: true}) === 'denied' && MIC.pauses('denied'), 'blocked mic: pause with a recovery card');
  ok(MIC.stateOf({present: false}, {record: true}) === 'unplugged' && MIC.pauses('unplugged'), 'unplugged: pause with a recovery card');
  ok(MIC.stateOf({present: false}, {record: false}) === 'declined' && !MIC.pauses('declined'), 'guardian said no: never pauses; adult-scored teaching goes on');
  const src = fs.readFileSync(D + '/mic.js', 'utf8') + fs.readFileSync(D + '/records.js', 'utf8') + fs.readFileSync(D + '/chapter.js', 'utf8');
  ok(!/getUserMedia|MediaRecorder|AudioContext|fetch\(|XMLHttpRequest|firebase|upload/i.test(src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')), 'the learning code never touches audio capture, the network or a database'); }

console.log(fails ? fails + ' FAIL' : 'ALL PASS'); process.exitCode = fails ? 1 : 0;
})();
