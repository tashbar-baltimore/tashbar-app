/* Royal Journey, lane B: THE PRECISION VIEW for the grown-up (teacher or parent of his own child only; never on the child's path).
   Blueprint 2026-12-24 item 2 (docs/kriah/KRIYAH-2-ROYAL-JOURNEY.md, "Precision teacher skill map"). It adds to the skill map
   (skillmap.js) only what was missing; it scores nothing itself: every number is read from his event log (records.js R.log), and
   status comes from replaying that log through records.js, so nothing is counted twice and records.js stays the one judge.
     - per skill: unaided reads heard by a grown-up (attempted, right), first-try accuracy, reads with help (never mixed in)
     - recurring trouble by TYPE (letter, final form, dagesh, look-alike letters, nekudah, blending, shva, rule, phrase, pasuk):
       the type is the kind of skill he missed (a fact of the course), never a guessed cause; "mixes it with" only when the
       grown-up marked it (confusedWith)
     - each trouble skill points to the lesson that teaches it and a short next practice item from the course (review.itemFor)
     - ONE PHYSICAL READ = ONE ORAL VERDICT (Dot a1b37efe, bbca72b8): one grown-up press (A's attemptId) is one read however many
       skills it carries; the L/N/B/RU events of that press are SKILL OBSERVATIONS (per-skill rows only). Totals and weeks count reads.
     - growth by week (his own, from his first day); reading rate only for a continuous reading run, from A's explicit activeMs
       (CONTRACT.md), else "not applicable"
     - "no evidence yet" for every taught skill nobody has heard him read
   No ranking, no comparison with other children, no percentages of children. RoyalPrecision.view(R, opts) / html(R, opts) */
(function(root){
'use strict';
const CO = () => root.KriahCourse || require('../../course.js'), RE = () => root.RoyalRecords || require('./records.js'), RV = () => root.RoyalReview || require('./review.js');
const FINAL = /[ךםןףץ]/, SHVA = /^RU:(sheva|sheva2|chataf|kaf-sheva)$/;
/* the kind of skill, from its id and its sign: what the course teaches, not why he missed it */
function typeOf(id, mixed){ const k = String(id).split(':')[0], v = String(id).slice(k.length + 1);
  if(k === 'L'){ if(FINAL.test(v)) return 'final form';
    const m = Object.keys(mixed || {}).sort((a, b) => mixed[b] - mixed[a])[0], w = m && /^L:/.test(m) ? m.slice(2) : null;   // only what the grown-up marked
    if(w && w.replace(/\u05BC/g, '') === v.replace(/\u05BC/g, '') && w !== v) return 'dagesh';   // Beis read as Veis: the dot itself
    if(w && (CO().TWINS || []).some(t => [t[0], t[1]].includes(v) && [t[0], t[1]].includes(w))) return 'look-alike letters';
    return 'letter'; }
  if(k === 'TW') return 'look-alike letters'; if(k === 'N') return 'nekudah'; if(k === 'B') return 'blending';
  if(k === 'RU') return SHVA.test(id) ? 'shva' : 'rule'; if(k === 'PH') return 'phrase'; if(k === 'PS') return 'pasuk'; return 'other'; }
/* the dagesh and look-alike types come only from a confusion the grown-up marked; a plain miss of בּ is a letter miss */
const TYPES = ['letter', 'final form', 'dagesh', 'look-alike letters', 'nekudah', 'blending', 'shva', 'rule', 'phrase', 'pasuk', 'other'];
const PREFIX = /^[a-z]+:/;   // the step a read came from (read:, row:, gate:, again:, repair:, teach:, ...)
const heard = e => e.mode === 'read' && e.verifiedBy === 'adult';
/* replay the log through records.js (the one judge) up to and including day d */
function replay(log, d){ const R0 = RE().empty(''); log.forEach(e => { if(d == null || RE().dayOf(e.at) <= d) RE().add(R0, e); }); return R0; }
/* the physical reads: one per grown-up press (attemptId; an old event without one: its time + sign), the first event's facts kept */
const pressOf = e => e.attemptId || (e.at + '|' + String(e.itemId).replace(PREFIX, ''));
function presses(log){ const m = new Map(); log.forEach(e => { if(!heard(e)) return; const id = pressOf(e); let p = m.get(id);
    if(!p) m.set(id, p = {id, at: e.at, day: RE().dayOf(e.at), itemId: e.itemId, key: RE().itemKey(String(e.itemId), e), right: e.result === 'right',
      aid: !!e.aidUsed || /^repair:/.test(String(e.itemId)), first: !/^(again|repair):/.test(String(e.itemId)), run: e.run, activeMs: e.activeMs, skills: []});
    p.skills.push(e.skillId); }); return [...m.values()]; }
function view(R, opts){ opts = opts || {}; const C = CO(), log = (R && R.log) || [], today = opts.today != null ? opts.today : log.length ? RE().dayOf(log[log.length - 1].at) : 0;
  const lesson = opts.lesson != null ? opts.lesson : Math.max(-1, ...Object.keys((R && R.skills) || {}).map(id => C.teachOf(id))) + 1;
  const per = {}, P = id => per[id] = per[id] || {id, attempted: 0, right: 0, firstTries: 0, firstRight: 0, helped: 0, notyet: 0, context: 0, mixed: {}};
  const firstSeen = new Set();
  log.forEach(e => { if(!heard(e)) return; const p = P(e.skillId), day = RE().dayOf(e.at);
    if(e.aidUsed){ if(e.result === 'right') p.helped++; return; }   // with help: its own count, never in the unaided numbers
    if(e.result !== 'right' && !RE().focusOf(e)){ p.context++; return; }   // missed a word whose newest sign is another skill: not this skill's miss
    p.attempted++; if(e.result === 'right') p.right++; else { p.notyet++; if(e.confusedWith) p.mixed[e.confusedWith] = (p.mixed[e.confusedWith] || 0) + 1; }
    const key = e.skillId + '|' + RE().itemKey(String(e.itemId).replace(PREFIX, ''), e) + '@' + day;   // his first unaided read of this sign that day
    if(!firstSeen.has(key) && !/^(again|repair):/.test(String(e.itemId))){ firstSeen.add(key); p.firstTries++; if(e.result === 'right') p.firstRight++; } });
  const status = id => RE().summary(R, id, today).status;
  const skills = Object.values(per).map(p => Object.assign(p, {type: typeOf(p.id, p.mixed), name: C.skillName(p.id), status: status(p.id), lesson: C.teachOf(p.id),
    lessonTitle: (C.SEQ[C.teachOf(p.id)] || {}).t || ''})).sort((a, b) => a.lesson - b.lesson);
  /* recurring trouble: a skill with 2 or more unaided Not yets that he does not yet read alone, grouped by type */
  const trouble = skills.filter(p => p.notyet >= 2 && p.status !== 'independent' && p.status !== 'retained');
  const byType = TYPES.map(t => ({type: t, skills: trouble.filter(p => p.type === t)})).filter(g => g.skills.length);
  const avoid = new Set(); trouble.forEach(p => { const it = RV().itemFor(R, p.id, Math.max(lesson, p.lesson + 1), avoid);
    p.next = it ? {show: it.show, say: it.say, from: it.from, fresh: it.fresh} : null; if(it) avoid.add(it.show); });
  /* growth by week from his first day: unaided reads, first-try rights, and skills he reads alone at the end of the week */
  const days = log.map(e => RE().dayOf(e.at)), d0 = days.length ? Math.min(...days) : today, weeks = [];
  const PR = presses(log);
  for(let w = 0; d0 + w * 7 <= today; w++){ const a = d0 + w * 7, b = Math.min(today, a + 6), pw = PR.filter(p => p.day >= a && p.day <= b && !p.aid);
    const obs = log.filter(e => { const d = RE().dayOf(e.at); return d >= a && d <= b && heard(e) && !e.aidUsed; }).length;
    const Rw = replay(log, b), alone = Object.keys(Rw.skills).filter(id => ['independent', 'retained'].includes(Rw.skills[id].status)).length;
    weeks.push({week: w + 1, from: a, to: b, reads: pw.length, right: pw.filter(p => p.right).length, observations: obs, aloneAtEnd: alone}); }
  /* reading rate (Dot a1b37efe, bbca72b8; A d566b57f3): ONE metric, B's only (A shows none of its own). A valid read is one unaided
     press (attemptId) in a continuous run with A's explicit activeMs: the time from the sign showing to the press, the clock stopped
     while the page is hidden or a grown-up panel is open; help (repair:, aidUsed) has no reading time. activeMs missing, not a
     number, 0, or over 60 s (a pause): not a valid read for the rate (it still counts as a read). Not yet reads are reads (right is
     shown beside). Rate = valid reads / their summed active time. Fewer than 5 valid reads: not applicable. Speed is never a grade. */
  const MAXMS = 60000, runs = {};
  PR.filter(p => p.run && !p.aid).forEach(p => (runs[p.run] = runs[p.run] || []).push(p));
  const rate = Object.keys(runs).map(k => { const all = runs[k], v = all.filter(p => typeof p.activeMs === 'number' && isFinite(p.activeMs) && p.activeMs > 0 && p.activeMs <= MAXMS);
    const ms = v.reduce((a, p) => a + p.activeMs, 0), r1 = x => Math.round(x * 10) / 10;
    return v.length >= 5 && ms > 0 ? {run: k, reads: v.length, right: v.filter(p => p.right).length, untimed: all.length - v.length, activeSec: r1(ms / 1000),
      perMin: r1(v.length / (ms / 60000)), rightPerMin: r1(v.filter(p => p.right).length / (ms / 60000))} : null; }).filter(Boolean);
  /* taught by now (before this lesson), never heard read aloud: no evidence, not "can't" */
  const heardIds = new Set(skills.map(p => p.id)); const noEvidence = [];
  C.SEQ.slice(0, Math.max(0, lesson)).forEach(q => (q.teaches || []).forEach(id => { if(!/^TW:/.test(id) && !heardIds.has(id) && !noEvidence.includes(id)) noEvidence.push(id); }));
  /* headline totals are PHYSICAL READS (one per press); the per-skill sums are kept apart as skill observations */
  const obs = skills.reduce((a, p) => ({attempted: a.attempted + p.attempted, right: a.right + p.right, firstTries: a.firstTries + p.firstTries, firstRight: a.firstRight + p.firstRight, helped: a.helped + p.helped}), {attempted: 0, right: 0, firstTries: 0, firstRight: 0, helped: 0});
  const alone = PR.filter(p => !p.aid), seen = new Set(), firsts = alone.filter(p => { const k = p.key + '@' + p.day; if(!p.first || seen.has(k)) return false; seen.add(k); return true; });
  const T = {attempted: alone.length, right: alone.filter(p => p.right).length, firstTries: firsts.length, firstRight: firsts.filter(p => p.right).length, helped: PR.filter(p => p.aid && p.right).length};
  return {today, lesson, totals: T, observations: obs, skills, trouble: byType, weeks, rate, noEvidence}; }
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const of = (r, n) => n ? r + ' of ' + n : 'none yet';
function html(R, opts){ const V = view(R, opts), C = CO(), name = id => esc(C.skillName(id));
  return `<section class="rjprec"><h2>Exactly where he is</h2>
<p>Read alone to a grown-up: <b>${of(V.totals.right, V.totals.attempted)}</b> reads right (one read = one grown-up press, however many skills are in it). First try: <b>${of(V.totals.firstRight, V.totals.firstTries)}</b>. With help (not counted as reading alone): <b>${V.totals.helped}</b>.</p>
${V.trouble.length ? '<h3>What keeps tripping him</h3><ul>' + V.trouble.map(g => `<li><b>${esc(g.type)}</b>: ` + g.skills.map(p => `<span dir="auto">${name(p.id)}</span> (Not yet ${p.notyet} of ${p.attempted}${Object.keys(p.mixed).length ? '; mixes it with ' + Object.keys(p.mixed).map(name).join(', ') : ''}). Taught in lesson ${p.lesson + 1}, ${esc(p.lessonTitle)}.${p.next ? ` Next: he reads <b dir="rtl" lang="he" style="font-size:1.6em;line-height:1">${esc(p.next.show)}</b> (you should hear: ${esc(p.next.say)}).` : ''}`).join(' ') + '</li>').join('') + '</ul>'
  : '<p>Nothing keeps tripping him yet (no skill with 2 or more Not yets that he does not yet read alone).</p>'}
<h3>Week by week</h3><table class="rjprec-w"><thead><tr><th>Week</th><th>Reads alone to a grown-up</th><th>Right</th><th>Skills he reads alone by the end</th></tr></thead><tbody>${V.weeks.map(w => `<tr><td>${w.week}</td><td>${w.reads}</td><td>${w.right}</td><td>${w.aloneAtEnd}</td></tr>`).join('')}</tbody></table>
<p>Reading rate: ${V.rate.length ? V.rate.map(r => `${r.perMin} reads a minute while reading (${r.right} of ${r.reads} right, ${r.activeSec} s of reading; pauses, help and a hidden page left out)`).join('; ') + '. Speed is never a grade.' : 'not applicable yet (only for a continuous reading run with 5 or more timed reads alone).'}</p>
<p>No evidence yet (taught, never heard him read): ${V.noEvidence.length ? V.noEvidence.slice(0, 12).map(id => '<span dir="auto">' + name(id) + '</span>').join(', ') + (V.noEvidence.length > 12 ? ', and ' + (V.noEvidence.length - 12) + ' more' : '') + '. This is unknown, not "cannot".' : 'none.'}</p></section>`; }
const API = {view, html, typeOf, TYPES};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalPrecision = API;
})(typeof self !== 'undefined' ? self : this);
