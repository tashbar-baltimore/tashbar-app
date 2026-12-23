/* Royal Journey, lane B: THE GROWN-UP'S SKILL MAP (one, for the grown-up's panel only; never on the child's path).
   Per skill: where he is (unknown / learning / guided / independent / retained), spoken reading he did ALONE and the grown-up
   heard (distinct items, of the 3 needed), reading with help, recognition (pointing / flying) as a separate count, what he mixes up,
   and when it comes back. Plain words, no percentages, no rank. RoyalSkillMap.html(R, ids, today) -> HTML string */
(function(root){
'use strict';
const RE = () => root.RoyalRecords || require('./records.js'), LA = () => root.RoyalLadder || require('./ladder.js');
const WORD = {unknown: 'Not started', learning: 'Learning', guided: 'Reads it with help', independent: 'Reads it alone', retained: 'Remembers it (checked again later)'};
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
function rows(R, ids, today){ return ids.map(id => { const s = RE().summary(R, id, today), name = LA().skillName(id);
  const spoken = s.status === 'independent' || s.status === 'retained' ? 'Read alone, heard by a grown-up: ' + s.oralItems + ' different reads'
    : 'Read alone, heard by a grown-up: ' + s.oralItems + ' of ' + RE().MASTERY + ' different reads';
  const mix = Object.keys(s.confusions || {}).map(k => 'mixes it with ' + esc(LA().skillName(k)) + ' (' + s.confusions[k] + ')').join(', ');
  const back = s.repair ? 'Fix it tomorrow' : s.dueDay != null ? (s.due ? 'Check it again today' : 'Check it again in ' + (s.dueDay - today) + ' day' + (s.dueDay - today === 1 ? '' : 's')) : '';
  return {id, name, status: s.status, word: WORD[s.status], spoken, helped: s.aided, notyet: s.notyet, recog: s.recog, selfRead: s.selfRead, mix, back}; }); }
function html(R, ids, today){ const C = RE().counts(R), rs = rows(R, ids, today);
  return `<section class="rjmap"><h2>What he can read</h2>
<p class="rjmap-sum">Read aloud to a grown-up: <b>${C.readRight} right of ${C.read}</b>. Pointing and games (not reading): <b>${C.recognizeRight} of ${C.recognize}</b>.${C.selfRead ? ' Read with no grown-up listening: ' + C.selfRead + ' (not counted yet).' : ''}</p>
<table class="rjmap-t"><thead><tr><th>Skill</th><th>Where he is</th><th>Reading aloud</th><th>With help</th><th>Pointing</th><th>Next</th></tr></thead><tbody>
${rs.map(r => `<tr data-skill="${esc(r.id)}" data-status="${r.status}"><th scope="row" dir="auto">${esc(r.name)}</th><td>${esc(r.word)}</td><td>${esc(r.spoken)}${r.notyet ? '; Not yet ' + r.notyet : ''}${r.mix ? '<br><small>' + r.mix + '</small>' : ''}</td><td>${r.helped}</td><td>${esc(r.recog)}</td><td>${esc(r.back)}</td></tr>`).join('')}
</tbody></table><p class="rjmap-note">Only reading aloud, heard by a grown-up, counts toward "reads it alone": 3 different reads (a new item, or the same item on another day) with no help and no Not yet in between. Pointing and games are practice. Nothing is scored by the microphone.</p></section>`; }
/* the level's goal, in plain words for the grown-up: what this lesson teaches, what "done" means, and where he is on each skill.
   Opening the gate is one good read; it is not mastery, and this says so. goal(R, lesson, today) -> {html, text, skills, done} */
function goal(R, lesson, today){ const CC = root.KriahCourse || require('../../course.js'), q = CC.SEQ[lesson] || {}, M = RE().MASTERY;
  const ids = (q.teaches || []).filter(id => !/^TW:/.test(id)), rs = rows(R, ids, today), alone = rs.filter(r => r.status === 'independent' || r.status === 'retained').length, kept = rs.filter(r => r.status === 'retained').length;
  const names = rs.map(r => r.name).join(', ');
  const text = ids.length ? `This level: ${q.t}. Goal: he reads ${names} alone, heard by you, ${M} different reads each with no Not yet in between; then a check on a later day (after 1, 3, 7 and 14 days). Opening the gate is one good read, not the goal. Now: ${alone} of ${ids.length} read alone, ${kept} remembered on a later day.`
    : `This level: ${q.t}. It practises what he has learned; there is no new sign. The goal is reading it with no Not yet.`;
  const html = `<section class="rjgoal"><h3>This level's goal</h3><p>${esc(text)}</p>${rs.length ? '<ul>' + rs.map(r => `<li data-skill="${esc(r.id)}" data-status="${r.status}"><b dir="auto">${esc(r.name)}</b>: ${esc(r.word)}. ${esc(r.spoken)}.${r.back ? ' ' + esc(r.back) + '.' : ''}</li>`).join('') + '</ul>' : ''}</section>`;
  return {html, text, skills: rs, done: ids.length > 0 && alone === ids.length}; }
const API = {rows, html, goal, WORD};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalSkillMap = API;
})(typeof self !== 'undefined' ? self : this);
