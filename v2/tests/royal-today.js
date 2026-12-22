/* 2.0 TEST (run by tests/run.js): the Morning Door and "Start here" read real assigned 2.0 work (v2/app/royal/today.js).
   1.0 Give Work (#1519) sends an approved 2.0 lesson as V2.<its id on v2/app/lessons/LESSONS.json>. Checks: such a pick shows with the
   list's subject and title (Math is core work, so the door glows); a V2 id not on the list is left out; marking it done keeps it mapped;
   the ycMyDay shape maps the same way; ordinary 1.0 picks are unchanged. Returns { fails, oks }. */
const path = require('path'), { pathToFileURL } = require('url');

module.exports = async function () {
  const out = { fails: [], oks: [] }, bad = m => out.fails.push('2.0 Royal Road today: ' + m);
  let T; try { T = await import(pathToFileURL(path.join(__dirname, '..', 'app', 'royal', 'today.js')).href); }
  catch (e) { bad('today.js did not load: ' + String(e).slice(0, 200)); return out; }
  const list = require(path.join(__dirname, '..', 'app', 'lessons', 'LESSONS.json')).lessons || [];
  const L = list[0] || { id: 'g2-math-pv1', title: "Zeidy's Kiddush", subject: 'Math' };
  T.setLessons(list.length ? list : [L]);
  const desk = { picks: [{ id: 'V2.' + L.id, name: 'from 1.0', by: 'Rabbi Stern' }, { id: 'V2.not-on-the-list', name: 'nope' }, { id: 'SCI.L05.04', name: 'How Bridges Hold Up' }] };
  const d = T.fromDeskAndList(desk, null), all = [...d.core, ...d.addons], v = all.find(p => p.id === 'V2.' + L.id);
  if (!v) bad('an approved V2 lesson given as work does not show');
  else {
    if (v.name !== L.title) bad('the V2 lesson shows "' + v.name + '", not its title "' + L.title + '"');
    if (String(L.subject).toLowerCase() === 'math' && (v.subj !== 'MATH' || !d.core.includes(v))) bad('a Math V2 lesson is not core Math work');
    if (!v.L || v.L.id !== L.id) bad('the V2 lesson does not carry its lesson row (the player needs it)');
  }
  if (all.some(p => p.id === 'V2.not-on-the-list')) bad('a V2 id not on lessons/LESSONS.json is shown');
  if (!d.addons.some(p => p.id === 'SCI.L05.04' && p.subj === 'SCI')) bad('an ordinary 1.0 pick changed');
  if (!T.doorState(d).start) bad('the Morning Door has no Start with core 2.0 work waiting');
  const m = T.markDone(d, 'V2.' + L.id), mv = m.core.find(p => p.id === 'V2.' + L.id);
  if (!mv || !mv.done || mv.name !== L.title) bad('marking the V2 lesson done loses it or its title');
  const y = T.normalizeDay({ core: [{ id: 'V2.' + L.id }, { id: 'V2.not-on-the-list' }] });
  if (y.core.length !== 1 || y.core[0].name !== L.title) bad('the ycMyDay shape does not map V2 lessons the same way');
  T.setLessons([]);
  if (T.fromDeskAndList(desk, null).core.some(p => /^V2\./.test(p.id))) bad('with no approved list, a V2 pick still shows');
  if (!out.fails.length) out.oks.push('2.0 Royal Road today: approved 2.0 lessons given as work (V2.<id>) show with their subject and title; others are left out');
  return out;
};
