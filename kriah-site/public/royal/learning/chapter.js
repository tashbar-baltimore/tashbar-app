/* Royal Journey, lane B: ONE CHAPTER'S TEACHING FLOW, a pure state machine (no DOM). A's journey draws each step and sends the answer.
   Order (blueprint 2-3): warm-up on due skills -> the model (meet) -> teach (he says it with the model: read, helped)
   -> guided (he points with help: recognize, helped) -> fresh (new, unprompted: reads scored by the grown-up; picks are recognition)
   -> checkpoint (what he did, one next target). A Not yet on a fresh read brings targeted repair at once: the look-alike's
   contrast line (engine TWINS), then a FRESH item of that skill with no help. Two Not yets in a row shorten the mission
   and end it on a success. Every scored step makes one contract event; state is plain JSON (save it after every attempt; resume exactly). */
(function(root){
'use strict';
const LA = () => root.RoyalLadder || require('./ladder.js'), RE = () => root.RoyalRecords || require('./records.js');
const V = 'rj-chapter-1', MAXREAD = 4, MAXREC = 3;
function start(i, o){ o = o || {}; const ch = LA().chapter(i); if(!ch) return null; const steps = [];
  (o.warm || []).forEach(it => steps.push({kind: 'warm', item: it, mode: 'read', aid: false}));
  if(ch.model.length) steps.push({kind: 'model', cards: ch.model});
  ch.teach.forEach(it => steps.push({kind: 'teach', item: it, mode: 'read', aid: true}));
  ch.guided.forEach(it => steps.push({kind: 'guided', item: it, mode: 'recognize', aid: true}));
  const r = ch.freshRead.slice(0, MAXREAD), g = ch.freshRecognize.slice(0, MAXREC);   // woven: read, pick, read, pick ...
  for(let k = 0; k < Math.max(r.length, g.length); k++){ if(r[k]) steps.push({kind: 'fresh', item: r[k], mode: 'read', aid: false}); if(g[k]) steps.push({kind: 'fresh', item: g[k], mode: 'recognize', aid: false}); }
  steps.push({kind: 'checkpoint'});
  return {v: V, ladder: ch.version, reader: o.reader || '', lesson: i, title: ch.title, hook: ch.hook, land: ch.land, teaches: ch.teaches, steps, at: 0, misses: 0, row: 0, firstRightAt: null, startedAt: o.at || null, taps: 0, done: false, short: false, log: []}; }
function current(st){ return st && !st.done ? st.steps[st.at] : null; }
const scored = s => !!s && !!s.item;
/* result: 'right' | 'notyet' for a scored step, 'next' for the model and the checkpoint. o: {at, confusedWith, chosen}. Returns {state, event} */
function answer(st, result, o){ o = o || {}; const s = current(st); if(!s) return {state: st, event: null}; st.taps++;
  if(!scored(s)){ if(s.kind === 'checkpoint') st.done = true; st.at++; return {state: st, event: null}; }
  if(result !== 'right' && result !== 'notyet') return {state: st, event: null, why: 'answer right or notyet'};
  const ev = {syntheticReaderKey: st.reader, skillId: s.item.skillId, itemId: s.item.itemId, mode: s.mode, aidUsed: !!s.aid, verifiedBy: s.mode === 'read' ? (o.verifiedBy || 'adult') : 'none',
    result, version: st.ladder + '|' + V + '|' + RE().VERSION, at: o.at || new Date().toISOString()};
  if(o.confusedWith) ev.confusedWith = o.confusedWith;
  st.log.push({k: s.kind, item: s.item.itemId, mode: s.mode, aid: !!s.aid, result}); st.at++;
  if(result === 'right'){ st.row = 0; if(s.mode === 'read' && !s.aid && st.firstRightAt == null) st.firstRightAt = ev.at; }
  else { st.misses++; st.row++;
    if(s.mode === 'read' && !s.aid){   // targeted repair, then a fresh chance with no help
      const R = LA().repairFor(s.item.skillId, {confusedWith: o.confusedWith && String(o.confusedWith).replace(/^L:/, ''), missed: s.item.itemId});
      const again = R.fresh[0] || s.item, ins = [{kind: 'repair', repair: R, of: s.item.itemId}, {kind: 'fresh', item: again, mode: 'read', aid: false, retry: true}];
      st.steps.splice(st.at, 0, ...ins); }
    if(st.row >= 2 && !st.short){ st.short = true;   // struggling: shorten, keep one easy read he has had right (or the teach item, helped), then the checkpoint
      const keep = st.steps.slice(st.at).filter(x => x.kind === 'repair' || x.retry).slice(0, 2);
      st.steps = st.steps.slice(0, st.at).concat(keep, [{kind: 'checkpoint', short: true}]); } }
  return {state: st, event: ev}; }
function summary(st, R){ const reads = st.log.filter(x => x.mode === 'read'), rec = st.log.filter(x => x.mode === 'recognize');
  return {lesson: st.lesson, title: st.title, readAlone: reads.filter(x => !x.aid && x.result === 'right').length + ' of ' + reads.filter(x => !x.aid).length,
    readHelped: reads.filter(x => x.aid).length, recognized: rec.filter(x => x.result === 'right').length + ' of ' + rec.length, misses: st.misses, short: st.short,
    next: st.short ? 'Tomorrow: ' + st.title + ' again, shorter' : 'Next: lesson ' + (st.lesson + 2) + ' of the course', skills: R ? st.teaches.map(id => RE().summary(R, id)) : null}; }
const save = st => JSON.stringify(st), load = s => { try{ const st = JSON.parse(s); return st && st.v === V ? st : null; } catch(e){ return null; } };
const API = {V, start, current, answer, summary, save, load, scored};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalChapter = API;
})(typeof self !== 'undefined' ? self : this);
