/* Royal Journey, lane B: CHAZARA (cumulative spaced review). Pure rules: no DOM, no storage, no network, never writes.
   RoyalReview.plan(R, today, lesson, opts) -> up to opts.max (3) read items to ask at the START of a chapter, before new teaching:
     1. 'repair'  a skill from an earlier lesson whose last unaided read was Not yet, from the next day on (never minutes after the miss)
     Never a skill this lesson itself teaches or contrasts (it is taught today).
     2. 'due'     a spaced check that is due (1, 3, 7, 14 days after "reads it alone"); only this can make it "remembers it"
     3. 'build'   an earlier skill he reads with help or on fewer than 3 different reads: one more read
     4. 'check'   at most one earlier skill nobody has heard him read yet (placement skipped it), earliest first
   Each item is, when the course has one, a written thing he has NOT read before for that skill (else the shortest one again: a new
   day is still a new read), made only of what was
   taught before this lesson, with the words the grown-up should hear. The grown-up scores it with Right / Not yet as any read;
   a Not yet gets the usual repair. Items: {show, say, kind, skill, why, from, fresh} (from = the lesson the item comes from). */
(function(root){
'use strict';
const CO = () => root.KriahCourse || require('../../course.js'), RE = () => root.RoyalRecords || require('./records.js');
const ORDER = {repair: 0, due: 1, build: 2, check: 3}, MAX = 3;
let cache = null;
function pool(){ if(cache) return cache; const C = CO(), out = {};   // every read item of the course, by skill (built once)
  for(let i = 0; i < C.SEQ.length; i++){ const L = C.lesson(i, {}, 1); if(!L) continue;
    ['ido', 'wedo', 'youdo', 'check'].forEach(part => (L[part] || []).forEach(it => { if(!it || !it.show || it.kind === 'pick' || !it.say) return;
      const ids = [...C.skillsOf(it.show, it.kind, it.answer)], top = Math.max(...ids.map(id => C.teachOf(id)));
      if(!ids.length || top < 0) return;
      ids.forEach(id => { const a = out[id] = out[id] || []; if(!a.some(x => x.show === it.show)) a.push({show: it.show, say: it.say, kind: it.kind, answer: it.answer, from: i, top}); }); })); }
  return (cache = out); }
/* the reader's stage decides what a chazara read looks like (learning-quality audit, Dec 25: a reader placed at the Chumash Hall was
   asked to name bare letters). Before the nekudos (lesson < NEK0): the shortest item, a letter alone is right. From the first nekudah on: never
   a bare letter name when another item shows the skill (he reads it with its nekudah, as he reads now). From the closed words on
   (lesson >= WORDS0): a real word first. Within a stage: the shortest, least else to get wrong. */
const NEK0 = 22, WORDS0 = 70, REAL = {real: 1, part: 1, line: 1};
const tier = (x, lesson) => lesson < NEK0 ? 0 : x.kind === 'name' ? 2 : lesson >= WORDS0 && !REAL[x.kind] ? 1 : 0;
const byStage = lesson => (a, b) => tier(a, lesson) - tier(b, lesson) || a.show.length - b.show.length || a.from - b.from;
/* a fresh item for skill id, taught entirely before lesson, not already read for this skill and not in avoid */
function itemFor(R, id, lesson, avoid){ const s = R && R.skills[id], key = RE().itemKey, seen = new Set();
  if(s){ [s.oral.right, s.oral.since, s.oral.aided].forEach(o => Object.keys(o || {}).forEach(k => seen.add(key(k)))); }
  const c = (pool()[id] || []).filter(x => x.top < lesson && !seen.has(x.show) && !avoid.has(x.show));
  c.sort(byStage(lesson));
  const old = (pool()[id] || []).filter(x => x.top < lesson && !avoid.has(x.show)).sort(byStage(lesson));
  if(c[0] && !(old[0] && tier(old[0], lesson) < tier(c[0], lesson))) return Object.assign({fresh: true}, c[0]);   // a fresh item, unless only a younger kind is fresh: then a stage item again (a new day is a new read)
  return old[0] ? Object.assign({fresh: false}, old[0]) : null; }   // nothing new yet (a single letter before nekudos): the same item on a new day still counts
function plan(R, today, lesson, opts){ opts = opts || {}; const C = CO(), max = opts.max == null ? MAX : opts.max, avoid = new Set(opts.avoid || []), out = [], used = new Set();
  const today_ = new Set(), q = C.SEQ[lesson] || {};   // what this lesson itself teaches or contrasts is taught today: never asked as chazara before it
  (q.teaches || []).forEach(t => { today_.add(t); if(/^TW:/.test(t)) t.slice(3).split('|').forEach(g => today_.add('L:' + g)); });
  const earlier = id => { const t = C.teachOf(id); return t >= 0 && t < lesson && !/^TW:/.test(id) && !today_.has(id); };   // look-alike pairs are tapped, not read
  const want = [];
  Object.keys((R && R.skills) || {}).filter(earlier).forEach(id => { const s = R.skills[id];
    if(s.repair){ if(s.due == null || today >= s.due) want.push({id, why: 'repair', at: s.due || 0}); }   // fixed the NEXT day, never minutes after the miss
    else if((s.status === 'independent' || s.status === 'retained') && s.due != null && today >= s.due) want.push({id, why: 'due', at: s.due});
    else if(s.status === 'guided' || s.status === 'learning') want.push({id, why: 'build', at: C.teachOf(id)}); });
  want.sort((a, b) => ORDER[a.why] - ORDER[b.why] || a.at - b.at || C.teachOf(a.id) - C.teachOf(b.id));
  const add = (id, why) => { if(out.length >= max || used.has(id)) return; const it = itemFor(R, id, lesson, avoid); if(!it) return;
    used.add(id); avoid.add(it.show); out.push(Object.assign({}, it, {skill: id, why})); };
  want.forEach(w => add(w.id, w.why));
  if(out.length < max && opts.check !== false){   // cumulative: one earlier skill never heard yet (placement skipped it), earliest taught first
    const known = new Set(Object.keys((R && R.skills) || {}).filter(id => { const s = R.skills[id]; return s.oral && (Object.keys(s.oral.right).length || s.oral.notyet || Object.keys(s.oral.aided).length); }));
    const ids = Object.keys(pool()).filter(id => earlier(id) && !known.has(id)).sort((a, b) => C.teachOf(a) - C.teachOf(b));
    for(const id of ids){ const n = out.length; add(id, 'check'); if(out.length > n) break; } }
  return out; }
/* the words for the grown-up, one line per item */
const WHY = {repair: 'missed last time', due: 'spaced check (remembers it?)', build: 'one more different item', check: 'not heard yet'};
const API = {plan, itemFor, pool, WHY, MAX, NEK0, WORDS0};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalReview = API;
})(typeof self !== 'undefined' ? self : this);
