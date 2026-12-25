/* Royal Journey (Kriyah Kingdom 2.0), lane B-NEXT: THE LEARNING SIDE OF ROYAL NEXT, as data A reads (docs/kriah/royal/ROYAL-NEXT.md).
   Four things, each a pure function over lane B's records and ladder (no DOM, no audio, no network, no storage):
   1. place(ask)            the placement path: few signs, the easiest first, never 3 misses in a row, it ends on a success
   2. RETRY / afterMiss()   the retry rule: what comes after a Not yet (another way, back to teaching, aside for tomorrow)
                            and the in-a-row rule (2 misses in a row on any signs: the next read is one he already reads alone)
   3. MASTERY / signs()     what counts as mastered, per sign, in the child's words (chips) and the grown-up's words
   4. map()                 what the grown-up map shows: where he is (one line), lands done / now / ahead, mastered and
                            learning counts per land, trouble signs, today's chazara, and the next lesson
   Rules kept: a tap is never reading; only a grown-up's Right / Not yet on a read aloud counts; no machine Hebrew (this file
   returns the engine's own Hebrew as data, A shows it, the grown-up says it); made-up readers only in tests. */
(function(root){
'use strict';
const LA = () => root.RoyalLadder || require('./ladder.js'), RE = () => root.RoyalRecords || require('./records.js');
const CO = () => root.KriahCourse || (typeof require === 'function' ? require('../../course.js') : null);
const VERSION = 'royal-next-b1';
const copy = x => x == null ? x : JSON.parse(JSON.stringify(x));

/* ---------------- 1. placement ---------------- */
const PLACE = {entry: true, maxRun: 2};   // the first sign is the first letter; never 3 misses in a row (a breather sign he already read comes first)
/* ask(item) -> boolean or Promise of it: the grown-up's Right / Not yet for a read, or his own tap for a pick (as A does today).
   Returns the ladder's placement + landing: how it ends.
   landing.kind: 'right'    his last read was right: the gate opens on his own read
                 'read'     his last read was a miss: one more sign he already read right in this placement (a real read, scored by the
                            grown-up); right -> the gate opens on it; Not yet -> 'together'
                 'together' he has no right read (a new reader) or missed the landing sign: the grown-up and he read the first sign
                            of his start lesson together (aided, never scored as alone) and the gate opens. Placement is never failed. */
async function place(ask, opts){ const o = Object.assign({}, PLACE, opts || {}), q = await LA().quickPlace(ask, o), log = q.log;
  const last = log[log.length - 1], rights = log.filter(x => x.ok);
  let landing;
  if(last && last.ok) landing = {kind: 'right', show: last.show};
  else if(rights.length && !q.halted){ const b = rights.filter(x => !x.breather).pop() || rights[rights.length - 1];
    const it = {lesson: b.lesson, skill: b.skill, show: b.show, say: (sayOf(b.show)), kind: 'name'};
    const ok = !!(await ask(copy(Object.assign({}, findItem(b.show) || it, {landing: true}))));
    log.push({sec: 'landing', lesson: b.lesson, skill: b.skill, show: b.show, ok, landing: true});
    landing = ok ? {kind: 'read', show: b.show} : {kind: 'together', show: firstSignOf(q.start)}; }
  else landing = {kind: 'together', show: firstSignOf(q.start)};
  return Object.assign(q, {landing, asks: log.length, plan: VERSION}); }
function findItem(show){ try{ const Y = root.KriahSystem || require('../../system.js'); for(const s of Y.placeSections()){ const it = s.items.find(x => x.show === show); if(it) return copy(it); } }catch(e){} return null; }
function sayOf(show){ const C = CO(); return (C && C.NAME && C.NAME[show]) || show; }
function firstSignOf(lesson){ const C = CO(), L = C.lesson(lesson, {}, 1) || {}, m = (L.meet || [])[0]; return m ? (m.glyph || m.ex || m.t || '') : ''; }

/* ---------------- 2. the retry rule ---------------- */
const RETRY = {
  first:  {then: 'another-way', aid: true, show: 'the sign beside its big memory picture; they say it together', comesBack: 'fresh', after: 2},
  second: {then: 'teach-again', aid: true, show: 'back to its teaching step ("Let us learn it again"), for a new sign AND for a review sign', comesBack: 'fresh', after: 0},
  third:  {then: 'aside', aid: true, show: 'said together once more, no new try today', comesBack: 'chazara', after: 'next day'},
  maxScoredPerSignPerDay: 3,
  inARow: {misses: 2, then: 'easy', show: 'the next scored read is a sign he already read alone today (or before); the run\'s goal drops by one, never below 2'},
  endOnSuccess: true
};
/* afterMiss(ctx) -> the steps A inserts after a Not yet, in order. ctx: {show, missesToday (including this one), inRow (misses in a row
   on any signs, including this one), teachStep (the sign's teaching step, if the chapter has one, e.g. its meet; null for a sign with
   none), easy (a sign he already read alone, or null), goal, read (reads alone so far toward the goal)}.
   Step kinds: {t:'repair'} (another way, aided), {t:'teach', back:true} (teaching again, aided), {t:'read', again:true} (a fresh
   unaided read of the same sign), {t:'read', easy:true} (a sign he reads alone, for a success), {t:'aside'} (no more tries today; it
   comes back in tomorrow's chazara: records.js schedules it), {goal} (the new goal for the run). */
function afterMiss(ctx){ const n = ctx.missesToday || 1, out = [];
  if(n === 1){ out.push({t: 'repair', show: ctx.show, aid: true}); out.push({t: 'read', show: ctx.show, again: true, gap: RETRY.first.after}); }
  else if(n === 2){ out.push(ctx.teachStep ? {t: 'teach', back: true, show: ctx.show, aid: true, it: ctx.teachStep} : {t: 'repair', show: ctx.show, aid: true, teach: true}); out.push({t: 'read', show: ctx.show, again: true, gap: 0}); }
  else out.push({t: 'aside', show: ctx.show, aid: true});
  if((ctx.inRow || 0) >= RETRY.inARow.misses && ctx.easy && n !== 2){ const at = out.findIndex(x => x.t === 'read' && x.again); out.splice(at >= 0 ? at : out.length, 0, {t: 'read', show: ctx.easy, easy: true}); }
  const res = {steps: out, rule: n === 1 ? 'first' : n === 2 ? 'second' : 'third'};
  if(ctx.goal != null && (ctx.inRow || 0) >= RETRY.inARow.misses) res.goal = Math.max(2, Math.min(ctx.goal, Math.max((ctx.read || 0) + 1, ctx.goal - 1)));
  return res; }
/* the sign to use for an easy read: one he read alone (grown-up heard it, no help) today, else one that is mastered; never the missed one */
function easySign(R, events, today, not){ const ok = (events || []).filter(e => e.mode === 'read' && e.verifiedBy === 'adult' && !e.aidUsed && e.result === 'right');
  const day = e => RE().dayOf(e.at), show = e => String(e.itemId).replace(/^[a-z]+:/, '').replace(/#\d+$/, '').replace(/\|[a-z]+$/, '');
  const todays = ok.filter(e => day(e) === today).map(show).filter(x => x && x !== not);
  if(todays.length) return todays[todays.length - 1];
  const older = ok.map(show).filter(x => x && x !== not && !/\s/.test(x)); return older.length ? older[older.length - 1] : null; }

/* ---------------- 3. mastery ---------------- */
const MASTERY = {
  needs: 'Read alone, aloud, heard by a grown-up (Right), with no help, 3 different times (a different item, or the same item on another day), with no unaided Not yet in between.',
  kept: 'After that, one right read on a later day (1, 3, 7 and 14 days after): he remembers it.',
  never: 'A tap, a flight, a pick, a read with help, a read no grown-up heard, or opening a gate: practice, never mastery.',
  states: {
    new:      {child: 'new',      grownup: 'Not started'},
    learning: {child: 'learning', grownup: 'Learning (his last read alone was Not yet, or only pointing so far)'},
    together: {child: 'learning', grownup: 'Reads it with help'},
    alone:    {child: 'alone',    grownup: 'Reads it alone sometimes'},
    mastered: {child: 'mastered', grownup: 'Reads it alone (mastered)'},
    kept:     {child: 'kept',     grownup: 'Remembers it (checked again on a later day)'}
  }
};
/* signs(R, ids, today) -> per skill id: {id, name, state, child, grownup, stars (0-3: different reads alone of the 3 needed), today
   (read alone today), due (a check is due today), fix (missed alone, repair due)}. A shows: a chip per sign, its stars, gold when
   mastered, a crown when kept. Nothing here moves for a tap. */
function signs(R, ids, today){ const E = RE(), M = E.MASTERY;
  return (ids || []).map(id => { const s = E.summary(R, id, today), raw = R && R.skills && R.skills[id];
    const st = s.status === 'retained' ? 'kept' : s.status === 'independent' ? 'mastered' : s.status === 'guided' ? (s.oralItems > 0 ? 'alone' : 'together') : s.status === 'learning' ? 'learning' : 'new';
    const todayAlone = !!(R && R.log || []).some(e => e.skillId === id && e.mode === 'read' && e.verifiedBy === 'adult' && !e.aidUsed && e.result === 'right' && E.dayOf(e.at) === today);
    return {id, name: LA().skillName(id), state: st, child: MASTERY.states[st].child, grownup: MASTERY.states[st].grownup,
      stars: st === 'mastered' || st === 'kept' ? M : Math.min(M, s.oralItems || 0), today: todayAlone, due: !!s.due, fix: !!(raw && raw.repair)}; }); }

/* ---------------- 4. the grown-up map ---------------- */
/* map(R, at, today): at = {lesson, step, steps} (A's chapter: r.ch.lesson, r.ch.k, r.ch.steps.length; step and steps optional).
   -> {line (one line: where he is), child (the road for him: lands with done / now / ahead, no words he must read),
       lands (per land: lessons, state, signs taught, mastered, learning), trouble (signs missed 2+ times or marked mixed up),
       due (today's chazara, by sign), next ({lesson, title, land})} */
function map(R, at, today){ const C = CO(), L = LA(), ls = L.lessons(), i = Math.max(0, Math.min(ls.length - 1, (at && at.lesson) || 0)), cur = ls[i];
  const landIds = [...new Set(ls.map(x => x.landId))], here = landIds.indexOf(cur.landId);
  const lands = landIds.map((id, j) => { const mine = ls.filter(x => x.landId === id), ids = [...new Set([].concat(...mine.map(x => x.teaches)).filter(t => !/^TW:/.test(t)))];
    const ss = signs(R, ids, today), mastered = ss.filter(x => x.state === 'mastered' || x.state === 'kept').length, learning = ss.filter(x => x.state !== 'new' && x.state !== 'mastered' && x.state !== 'kept').length;
    return {id, name: mine[0].land, from: mine[0].index, to: mine[mine.length - 1].index, state: j < here ? 'done' : j === here ? 'now' : 'ahead', signs: ids.length, mastered, learning}; });
  const E = RE(), sk = (R && R.skills) || {};
  const trouble = Object.keys(sk).map(id => ({id, name: L.skillName(id), misses: sk[id].oral.notyet, mixes: Object.keys(sk[id].confusions || {}).map(k => L.skillName(k))}))
    .filter(x => x.misses >= 2 || x.mixes.length).sort((a, b) => b.misses - a.misses).slice(0, 6);
  const due = Object.keys(sk).filter(id => { const s = E.summary(R, id, today); return s.due; }).map(id => ({id, name: L.skillName(id), fix: !!sk[id].repair}));
  const stepTxt = at && at.steps ? ' · step ' + Math.min(at.steps, (at.step || 0) + 1) + ' of ' + at.steps : '';
  const line = lands[here].name + ' · lesson ' + (i - lands[here].from + 1) + ' of ' + (lands[here].to - lands[here].from + 1) + ': ' + cur.title + stepTxt;
  const nx = ls[i + 1];
  return {line, child: lands.map(x => ({id: x.id, state: x.state})), lands, trouble, due, next: nx ? {lesson: nx.index, title: nx.title, land: nx.land} : null, version: VERSION}; }

const API = {VERSION, PLACE, place, RETRY, afterMiss, easySign, MASTERY, signs, map};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalNext = API;
})(typeof self !== 'undefined' ? self : this);
