/* Royal Journey (Kriyah Kingdom 2.0), lane B: THE LADDER ADAPTER. Read-only over the approved 1.0 engine (course.js, system.js):
   nothing here writes to a 1.0 record or file. Every call into the engine gets a deep copy, so the engine's own habit of
   setting up S.sys / S.course on the object it is given can never touch a real record.
   - lessons(), chapter(i): the approved course, lesson by lesson; items keep the engine's own Hebrew (never made here)
   - quickPlace: a short adaptive placement (at most MAXP reads) over the engine's own placement sections; it never starts a
     reader past a band it did not check, and lists what it sampled for the next days
   - authorityPlace: the full 1.0 checkup (system.js), for the grown-up's "detailed check" and for comparison
   - repairFor: targeted repair: the look-alike's contrast line from the engine's TWINS and fresh items for the skill
   - migrateDryRun: what a 1.0 record would become in 2.0, as a report; it never changes the record */
(function(root){
'use strict';
const CO = () => root.KriahCourse || (typeof require === 'function' ? require('../../course.js') : null);
const SY = () => root.KriahSystem || (typeof require === 'function' ? require('../../system.js') : null);
const copy = x => x == null ? x : JSON.parse(JSON.stringify(x));
const MAXP = 14, MAXP_STRONG = 16;   // at most 14 reads; 2 more only for a reader who has missed at most 2 (a struggling reader never reads more)
let VER = null;
function version(){ if(VER) return VER; const C = CO(); let h = 0; const s = C.SEQ.map(x => x.id).join('|'); for(let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return VER = 'ladder-' + C.SEQ.length + '-' + (h >>> 0).toString(16); }

function lessons(){ const C = CO(); return C.SEQ.map((s, i) => ({index: i, id: s.id, title: s.t, land: (C.LANDS[s.u] || {}).name || '', landId: (C.LANDS[s.u] || {}).id || '', teaches: (s.teaches || []).slice()})); }
const itemId = it => 'i:' + String(it.show || '').normalize('NFC').replace(/\s+/g, ' ').trim() + '|' + (it.kind || 'read');
function skillsOfItem(it){ const C = CO(); return [...C.skillsOf(it.show, it.kind, it.answer)]; }
function primarySkill(it, teaches){ const ids = skillsOfItem(it); return ids.find(id => (teaches || []).includes(id)) || ids[0] || null; }
const tag = (it, teaches, part) => Object.assign(copy(it), {itemId: itemId(it), skillId: primarySkill(it, teaches), part, mode: it.kind === 'pick' ? 'recognize' : 'read'});

/* one chapter = one approved lesson: model (meet) -> teach (I do: he hears and says it, with the model) -> guided (we do: he points, with help)
   -> fresh (you do + check: new, unprompted; reads are said aloud and scored by the grown-up, picks are recognition) */
function chapter(i){ const C = CO(), L = C.lesson(i, {}, 1); if(!L) return null; const teaches = (C.SEQ[i].teaches || []).slice();
  const seen = new Set(), uniq = arr => arr.filter(x => { const k = x.itemId + x.part; if(seen.has(k)) return false; seen.add(k); return true; });
  const fresh = uniq([...(L.check || []), ...(L.youdo || [])].map(it => tag(it, teaches, 'fresh')));
  return {index: i, id: L.id, title: L.t, hook: L.hook, land: copy(L.land), teaches, version: version(),
    model: copy(L.meet || []), teach: (L.ido || []).map(it => tag(it, teaches, 'teach')), guided: (L.wedo || []).map(it => tag(it, teaches, 'guided')),
    freshRead: fresh.filter(x => x.mode === 'read'), freshRecognize: fresh.filter(x => x.mode === 'recognize'), words: (L.words || []).map(it => tag(it, teaches, 'words'))}; }

function skillName(id){ return CO().skillName(id); }
function lessonOfSkill(id){ return CO().teachOf(id); }
/* the look-alike for a letter skill, from the engine's own list (TWINS: [a, b, the line that tells them apart]) */
function twinOf(id, other){ const C = CO(), g = String(id || '').replace(/^L:/, ''), o = other ? String(other).replace(/^L:/, '') : null;
  const t = (C.TWINS || []).find(p => (p[0] === g || p[1] === g) && (!o || p[0] === o || p[1] === o)); return t ? {a: t[0], b: t[1], line: t[2], other: t[0] === g ? t[1] : t[0]} : null; }
function repairFor(id, opts){ opts = opts || {}; const i = lessonOfSkill(id), ch = i >= 0 ? chapter(i) : null;
  let tw = twinOf(id, opts.confusedWith); if(tw && !opts.confusedWith && CO().teachOf('L:' + tw.other) > i) tw = null;   // an untaught look-alike only when the grown-up named that mix-up
  const pool = ch ? [...ch.freshRead, ...ch.teach].filter(x => (x.skillId === id || skillsOfItem(x).includes(id)) && x.itemId !== opts.missed) : [];
  const seen = new Set(); const fresh = pool.filter(x => !seen.has(x.itemId) && seen.add(x.itemId));
  return {skillId: id, name: skillName(id), lesson: i, contrast: tw, model: ch ? ch.model.filter(m => 'L:' + m.t === id || m.t === String(id).replace(/^[LN]:/, '')) : [], fresh: fresh.slice(0, 3),
    line: tw ? tw.line : 'Look again, then read it with the grown-up.'}; }

/* ---- quick placement: per section, the middle then the last item; after a miss, the first item, then halve back to the first
   one he does not have. Before the letters band counts as passed, the later letter of each "Side by side" look-alike lesson is read
   (hidden look-alike gaps); a miss there starts him at that side-by-side lesson. One slip in the whole placement is forgiven (another
   item of the same lesson is asked). At most MAXP reads. ask(item) -> true / false, or a Promise of it (the grown-up's tap). Returns a Promise. */
async function quickPlace(ask, opts){ opts = opts || {}; const C = CO(), secs = SY().placeSections(), log = [], verifyLater = []; let n = 0, start = null, why = '', forgiven = false, run2 = 0, halted = false;
  /* Royal Next (B-NEXT) options, all off by default so the candidate's placement is unchanged:
     opts.entry: the very first sign is the easiest one (the first letter); a miss there places him at lesson 0 after one read.
     opts.maxRun = k: never k+1 misses in a row: after k misses in a row the next ask is a BREATHER, a sign he already read right
       in this placement (a real read, kept in the log as breather:true, not a placement probe and not counted toward the cap);
       a miss on a breather means he is tired: the placement stops there and he starts at the lowest lesson still open. */
  const cap = () => halted ? n : log.filter(x => !x.ok && !x.breather).length <= 2 ? MAXP_STRONG : MAXP, rights = [];
  const breathe = async () => { const b = rights.filter(x => !log.some(y => y.breather && y.show === x.show)).pop() || rights[rights.length - 1]; if(!b) return true;
    const ok = !!(await ask(copy(b))); log.push({sec: 'breather', lesson: b.lesson, skill: b.skill, show: b.show, ok, breather: true}); run2 = 0; if(!ok) halted = true; return ok; };
  const probe = async (it, sec) => { if(halted) return false; if(opts.maxRun && run2 >= opts.maxRun && !(await breathe())) return false;
    n++; const ok = !!(await ask(copy(it))); log.push({sec, lesson: it.lesson, skill: it.skill, show: it.show, ok});
    if(ok) rights.push(it); run2 = ok ? 0 : run2 + 1; return ok; };
  const again = async (it, sec, items) => { if(forgiven || n >= cap()) return false; forgiven = true;   // the one forgiven slip: another item of the same skill (a different skill would hide a gap)
    const alt = items.find(x => x.skill === it.skill && x.show !== it.show); return alt ? await probe(alt, sec) : false; };
  if(opts.entry && secs.length){ const e = secs[0].items[0];
    if(!(await probe(e, secs[0].id))) return done(e.lesson, 'He starts at the very beginning: ' + C.SEQ[e.lesson].t + '.'); }
  let items = [], floor = -1;   // items: this section's items above what earlier sections already proved (floor = the last lesson proven)
  const firm = async (s, k) => { const it = items[k]; return (await probe(it, secs[s].id)) || (await again(it, secs[s].id, secs[s].items)); };
  const twins = async (s, below) => { const lo = items[0].lesson, hi = Math.min(items[items.length - 1].lesson, below - 1);
    for(let i = lo; i <= hi && n < cap(); i++){ const q = C.SEQ[i]; if(!/^cmp:/.test(q.id)) continue; const tw = (q.teaches || []).find(t => /^TW:/.test(t)); if(!tw) continue;
      const [a, b] = tw.slice(3).split('|'), later = C.teachOf('L:' + a) > C.teachOf('L:' + b) ? a : b;   // the letter as the engine writes it (its own glyph), read by name
      const it = items.find(x => x.skill === 'L:' + later) || {lesson: C.teachOf('L:' + later), skill: 'L:' + later, show: later, say: C.NAME[later], kind: 'name'};
      if(!((await probe(it, secs[s].id)) || (await again(it, secs[s].id, items)))) return i; } return -1; };
  for(let s = 0; s < secs.length && start == null; s++){ const all = secs[s].items; items = all.filter(x => x.lesson > floor);
    if(items.length < all.length){   // skills of this section taught below what he already proved: ONE item each (not a search), lowest first
      const below = all.filter(x => x.lesson <= floor), firsts = [...new Map(below.map(x => [x.skill, x])).values()];
      for(const it of firsts){ if(n >= cap()) break; if(!((await probe(it, secs[s].id)) || (await again(it, secs[s].id, all)))){ start = it.lesson; why = 'He reads well past it, but not ' + C.SEQ[it.lesson].t + ' yet; he starts there.'; break; } }
      if(start != null) break;
      verifyLater.push(secs[s].name + ' up to lesson ' + floor + ' (' + [...new Set(below.map(x => C.SEQ[x.lesson].t))].join(', ') + '): one item each, more in chazara'); }
    if(!items.length) continue; const last = items.length - 1;
    if(n >= cap()){ start = items[0].lesson; why = 'Placement stopped at ' + n + ' reads; he starts at the first lesson not checked (' + secs[s].name + ').'; break; }
    let lo = 0, hi = null, run = 0; const mid = Math.floor(last / 2);
    if(await firm(s, mid)){ lo = mid + 1; if(await firm(s, last)){ const t = s === 0 ? await twins(s, Infinity) : -1; if(t >= 0){ start = t; why = 'He mixes a look-alike pair; he starts at ' + C.SEQ[t].t + '.'; break; }
        verifyLater.push(secs[s].name); floor = items[last].lesson; continue; } hi = last; run = 1; }   // the top was a miss: one in a row already
    else { if(!await firm(s, 0)){ start = items[0].lesson; why = floor >= 0 ? 'He reads everything before ' + C.SEQ[items[0].lesson].t + ', not that yet; he starts there.' : 'He does not read the first ' + secs[s].name.toLowerCase() + ' yet; he starts at the beginning of them.'; break; }
      lo = 1; hi = mid; for(let j = 1; j < mid && n < cap(); j *= 2){ if(await firm(s, j)) lo = j + 1; else { hi = j; break; } } }   // a weaker reader: climb up from the bottom (fewer misses)
    // after 2 misses in a row, stop halving down from above: ask the lowest open lesson (a supportive start, never 4+ misses in a row)
    while(hi > lo && n < cap()){ const m = run >= 2 ? lo : Math.floor((lo + hi) / 2); if(await (run >= 2 ? probe(items[m], secs[s].id) : firm(s, m))){   /* at the lowest open lesson no retry: a miss there places him there, which is already the safe start */ lo = m + 1; run = 0; } else { hi = m; run++; } }
    start = items[Math.min(lo, hi)].lesson;   // if reads ran out mid-search: the lowest lesson not shown (never past an unchecked lesson)
    if(s === 0 && n < cap()){ const t = await twins(s, start); if(t >= 0 && t < start){ start = t; why = 'He mixes a look-alike pair; he starts at ' + C.SEQ[t].t + '.'; break; } }
    why = hi > lo ? 'Not sure where in ' + secs[s].name + ' (reads ran out); he starts at the first lesson not shown. The grown-up can run the detailed check.' : 'First lesson he does not have yet, in ' + secs[s].name + '.'; }
  if(start == null){ start = C.SEQ.length - 1; why = 'He read every sampled item; he starts at the top. The detailed check confirms.'; }
  if(halted && start != null) why = 'He missed a sign he had read a minute before, so placement stopped (he was tired); he starts at ' + C.SEQ[start].t + ', the first lesson he did not show. It is checked again as he goes.';
  return done(start, why);
  function done(start, why){ const confident = !/not sure|stopped/i.test(why);
  return {start, title: C.SEQ[start].t, land: (C.LANDS[C.SEQ[start].u] || {}).name, reads: n, misses: log.filter(x => !x.ok && !x.breather).length, breathers: log.filter(x => x.breather).length, log, verifyLater, confident, why, halted, version: version()}; } }

/* the full 1.0 checkup on a copy, for comparison and for the grown-up's detailed check */
function authorityPlace(ask){ const Y = SY(), P = Y.placeStart(), S = {}; let n = 0;
  for(; n < 400 && !P.done; n++){ const it = Y.placeItem(P); if(!it) break; Y.placeAnswer(S, P, !!ask(copy(it)), 1); }
  const r = Y.placeResult(P); return {start: r.start, title: r.lesson && r.lesson.t, reads: n, line: r.line}; }

/* ---- 1.0 record -> 2.0, as a dry run. 1.0 keeps per skill [day, right, helped, source]; source 'k'/'p' = he pointed (recognition).
   1.0 never kept which item he read, so no 1.0 record can show 3 distinct items: the best it reaches is "independent, recheck"
   (one fresh unaided read, grown-up verified, confirms it). Nothing is written. */
function migrateDryRun(S){ const before = JSON.stringify(S || {}), r = ((S || {}).sys || {}).r || {}, out = [];
  Object.keys(r).sort().forEach(id => { const h = r[id] || [], read = h.filter(x => x[3] !== 'k' && x[3] !== 'p'), rec = h.length - read.length;
    const unaided = read.filter(x => x[1] && !x[2]), days = new Set(unaided.map(x => x[0])).size, lastMiss = read.filter(x => !x[1]).map(x => x[0]).pop();
    const lastRight = unaided.map(x => x[0]).pop(), clean = lastMiss == null || (lastRight != null && lastRight > lastMiss);
    const state = unaided.length >= 3 && days >= 2 && clean ? 'independent-recheck' : (unaided.length || read.some(x => x[1])) ? 'guided' : read.length || rec ? 'learning' : 'unknown';
    out.push({skillId: id, name: skillName(id), reads: read.length, unaidedRight: unaided.length, days, recognition: rec, proposed: state,
      why: state === 'independent-recheck' ? '3+ unaided right reads on 2+ days in 1.0; 1.0 did not keep items, so one fresh read confirms' : state === 'guided' ? 'right reads in 1.0, not enough for mastery' : state === 'learning' ? 'only misses or pointing in 1.0' : 'no 1.0 evidence'}); });
  const at = S && S.course ? S.course.at || 0 : 0;
  return {schema: 'rj-migrate-1', from: '1.0 S.sys.r + S.course.at', ladder: version(), lessonAt: at, skills: out, wrote: JSON.stringify(S || {}) !== before ? 'CHANGED (bug)' : 'nothing'}; }

const API = {version, lessons, chapter, itemId, skillsOfItem, skillName, lessonOfSkill, twinOf, repairFor, quickPlace, authorityPlace, migrateDryRun, MAXP, MAXP_STRONG};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalLadder = API;
})(typeof self !== 'undefined' ? self : this);
