/* Royal Journey (Kriyah Kingdom 2.0), lane B: THE EVIDENCE RECORD. Pure data, no DOM, no storage, no network.
   Contract (ROYAL-BOARD.md / blueprint section 7): one event per attempt
     {syntheticReaderKey, skillId, itemId, mode, aidUsed, verifiedBy, result, version, at}
     mode: 'read' (said aloud, scored by a grown-up) | 'recognize' (tapped or flown) | 'replay' (never writes)
     verifiedBy: 'adult' | 'none'     result: 'right' | 'notyet'     optional: confusedWith (a look-alike skill id the grown-up named)
   Only read + adult counts toward spoken mastery. Recognition has its own score. No automated speech scoring: any other
   verifier ('mic', 'auto', 'listener', 'asr', ...) is refused, never silently counted.
   Skill status: unknown -> learning -> guided -> independent -> retained.
     learning:    attempted, no right read yet (or only recognition)
     guided:      read right only with help, or unaided right on fewer than MASTERY distinct items
     independent: MASTERY (3) different reads, right, unaided, grown-up verified, since his last unaided Not yet. A different read is
                  a different written item, or the same item on a different day (rj-records-2, -3: a sign lit in a row is that sign; a single letter has no other item
                  until nekudos). The same item asked again on the same day is never a new read.
     retained:    independent, then read right unaided on a later spaced day (1, 3, 7, 14 days), grown-up verified
   A Not yet after independent drops him to learning and schedules repair for the next day (no penalty shown to the child). */
(function(root){
'use strict';
const VERSION = 'rj-records-3', MASTERY = 3, SPACING = [1, 3, 7, 14];
const MODES = ['read', 'recognize', 'replay'], VERIFIERS = ['adult', 'none'], RESULTS = ['right', 'notyet'];
const KEYS = ['syntheticReaderKey', 'skillId', 'itemId', 'mode', 'aidUsed', 'verifiedBy', 'result', 'version', 'at'];
const dayOf = at => Math.floor(Date.parse(at) / 864e5);
/* the written item an event is about, whatever step asked it: 'read:בָּ', 'again:בָּ', 'review:בָּ', 'gate:בָּ' and 'i:בָּ|beat' are one item.
   Different reads are counted with this key plus the day (rj-records-2). */
/* optional ev.itemSkills: every skill of the item read. A Not yet on a word is pinned on its NEWEST sign(s) (the latest taught):
   'בְּרָא' missed by a reader who stops at Sheva is a Sheva miss, not a Beis-Kometz one. Without itemSkills, every event is its own. */
const CO = () => root.KriahCourse || (typeof require === 'function' ? (() => { try{ return require('../../course.js'); }catch(e){ return null; } })() : null);
function focusOf(ev){ const L = ev.itemSkills; if(!Array.isArray(L) || L.length < 2 || !L.includes(ev.skillId)) return true; const C = CO(); if(!C) return true;
  const t = id => C.teachOf(id), top = Math.max(...L.map(t)); return t(ev.skillId) >= top; }
/* rj-records-3 (candidate 3): a row is read one lit sign at a time ('row:א  בּ  א#2' is its third sign). The item read is THAT sign, so it is
   keyed by the sign itself ('א'), the same key as 'read:א': a sign read alone or lit in any row is one item, and the same sign on the same day
   counts once. Without this, the two Alefs of one row were two "different reads" and a boy could reach "reads it alone" in one sitting.
   The sign is taken from the row as A's partsOf does (spaces, or a made-up word's beats) and must carry the event's skill; else the id is kept. */
const BEATS = /[\u05D0-\u05EA][\u0591-\u05C7]*/g;
const itemKey = (id, ev) => { const t = String(id).replace(/^[a-z]+:/, '').replace(/\|[a-z]+$/, ''), m = /#(\d+)$/.exec(t); if(!m) return t;
  const row = t.slice(0, m.index).trim(), parts = /\s/.test(row) ? row.split(/\s+/) : (row.match(BEATS) || []), x = parts[+m[1]]; if(!x) return t;
  const C = CO(); if(ev && ev.skillId && C && C.skillsOf){ try{ if(![...C.skillsOf(x, /[\u05B0-\u05BB\u05C7]/.test(x) ? 'read' : 'name')].includes(ev.skillId)) return t; }catch(e){ return t; } }
  return x; };

function check(ev){
  if(!ev || typeof ev !== 'object') return 'not an event';
  for(const k of KEYS) if(ev[k] === undefined || ev[k] === null || ev[k] === '') if(k !== 'aidUsed') return 'missing ' + k;
  if(!/^(synth|test|demo|fake)[-:_]/i.test(String(ev.syntheticReaderKey))) return 'syntheticReaderKey must be made-up (synth-, test-, demo-, fake-)';
  if(!MODES.includes(ev.mode)) return 'mode must be read, recognize or replay';
  if(!VERIFIERS.includes(ev.verifiedBy)) return 'verifiedBy "' + ev.verifiedBy + '" refused: only a grown-up (adult) or none; no automated speech scoring';
  if(!RESULTS.includes(ev.result)) return 'result must be right or notyet';
  if(typeof ev.aidUsed !== 'boolean') return 'aidUsed must be true or false';
  if(isNaN(Date.parse(ev.at))) return 'at must be a date';
  return '';
}

function empty(key){ return {version: VERSION, reader: key || '', skills: {}, log: [], refused: []}; }
function sk(R, id){ return R.skills[id] = R.skills[id] || {oral: {right: {}, aided: {}, notyet: 0, since: {}, last: null}, recog: {right: 0, notyet: 0}, selfRead: {right: 0, notyet: 0},
  status: 'unknown', step: -1, due: null, confusions: {}, firstAt: null}; }

/* add one event: returns {ok, why}; R is changed in place (the caller saves it) */
function add(R, ev){
  const why = check(ev); if(why){ R.refused.push({why, ev}); return {ok: false, why}; }
  if(R.reader && ev.syntheticReaderKey !== R.reader){ R.refused.push({why: 'another reader', ev}); return {ok: false, why: 'another reader'}; }
  if(ev.attemptId && R.log.some(e => e.attemptId === ev.attemptId && e.skillId === ev.skillId)) return {ok: true, why: 'the same spoken attempt again (a reload or a double send): counted once'};   // CONTRACT.md attemptId (Dot a1b37efe)
  R.reader = ev.syntheticReaderKey; R.log.push(ev);
  if(ev.mode === 'replay') return {ok: true, why: 'replay: kept in his log, no skill change'};
  const s = sk(R, ev.skillId), day = dayOf(ev.at), right = ev.result === 'right'; if(!s.firstAt) s.firstAt = ev.at;
  if(ev.mode === 'recognize'){ s.recog[right ? 'right' : 'notyet']++; settle(s, day); return {ok: true, why: 'recognition (separate score)'}; }
  if(ev.verifiedBy !== 'adult'){ s.selfRead[right ? 'right' : 'notyet']++; settle(s, day); return {ok: true, why: 'read with no grown-up: spoken mastery stays pending'}; }
  const O = s.oral;
  if(!right && !ev.aidUsed && !focusOf(ev)){ O.context = (O.context || 0) + 1; O.last = {day, right: false, aid: false, context: true}; settle(s, day);   // a word with a newer sign in it was missed:
    return {ok: true, why: 'Not yet on a word whose newest sign is another skill: counted, no reset, no repair for this one'}; }   // the newest sign gets the repair
  if(!right){ O.notyet++; if(ev.confusedWith) s.confusions[ev.confusedWith] = (s.confusions[ev.confusedWith] || 0) + 1;
    if(!ev.aidUsed){ O.since = {}; if(s.status === 'independent' || s.status === 'retained'){ s.status = 'learning'; s.step = -1; } s.due = day + 1; s.repair = true; }
    O.last = {day, right: false, aid: ev.aidUsed}; settle(s, day); return {ok: true, why: 'Not yet: repair next'}; }
  const key = itemKey(ev.itemId, ev);
  if(ev.aidUsed){ O.aided[key] = (O.aided[key] || 0) + 1; O.last = {day, right: true, aid: true}; settle(s, day); return {ok: true, why: 'right with help: guided, not mastery'}; }
  O.right[key] = (O.right[key] || 0) + 1; O.since[key + '@' + day] = 1; O.last = {day, right: true, aid: false};
  const wasRepair = s.repair; if(s.repair && s.due != null && day < s.due) return (settle(s, day), {ok: true, why: 'right the same day as his Not yet: counted, the repair stays for the next day (an echo right after the reteach does not clear it)'});
  s.repair = false;
  if(!wasRepair && (s.status === 'independent' || s.status === 'retained') && s.due != null && day >= s.due){   // a spaced check passed
    s.step = Math.min(s.step + 1, SPACING.length - 1); s.due = day + SPACING[s.step]; s.status = 'retained'; s.repair = false; return {ok: true, why: 'spaced check right: retained'}; }
  settle(s, day); return {ok: true, why: 'unaided right read'};
}
function settle(s, day){
  if(s.status === 'retained') return;
  const n = Object.keys(s.oral.since).length;
  if(n >= MASTERY){ if(s.status !== 'independent'){ s.status = 'independent'; s.step = 0; s.due = day + SPACING[0]; s.repair = false; } return; }
  if(s.status === 'independent') return;
  if(s.repair){ s.status = 'learning'; return; }   // his last unaided read was Not yet: learning until he reads it alone again
  const anyRight = Object.keys(s.oral.right).length || Object.keys(s.oral.aided).length || s.recog.right || s.selfRead.right;
  s.status = (Object.keys(s.oral.right).length || Object.keys(s.oral.aided).length) ? 'guided' : anyRight || s.oral.notyet || s.recog.notyet || s.selfRead.notyet ? 'learning' : 'unknown';
}

/* what the grown-up sees, per skill: spoken evidence and recognition kept apart */
function summary(R, id, today){ const s = R.skills[id]; if(!s) return {id, status: 'unknown', oralItems: 0, need: MASTERY, recog: '0 of 0', selfRead: 0, due: false};
  const items = Object.keys(s.oral.since).length;
  return {id, status: s.status, oralItems: items, oralAll: Object.keys(s.oral.right).length, need: Math.max(0, MASTERY - items), aided: Object.values(s.oral.aided).reduce((a, b) => a + b, 0),
    notyet: s.oral.notyet, recog: s.recog.right + ' of ' + (s.recog.right + s.recog.notyet), selfRead: s.selfRead.right + s.selfRead.notyet,
    due: s.due != null && today != null && today >= s.due, dueDay: s.due, repair: !!s.repair, confusions: s.confusions}; }
function due(R, today){ return Object.keys(R.skills).filter(id => { const s = R.skills[id]; return s.due != null && today >= s.due; }); }
function counts(R){ const c = {read: 0, readRight: 0, recognize: 0, recognizeRight: 0, replay: 0, selfRead: 0};
  R.log.forEach(e => { if(e.mode === 'replay') c.replay++; else if(e.mode === 'recognize'){ c.recognize++; if(e.result === 'right') c.recognizeRight++; }
    else if(e.verifiedBy === 'adult'){ c.read++; if(e.result === 'right') c.readRight++; } else c.selfRead++; }); return c; }

const API = {VERSION, MASTERY, SPACING, KEYS, check, empty, add, summary, due, counts, dayOf, itemKey, focusOf};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalRecords = API;
})(typeof self !== 'undefined' ? self : this);
