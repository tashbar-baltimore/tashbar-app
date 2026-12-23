#!/usr/bin/env node
// Tashbar 2.0 lesson checker, v1 (2026-12-13).
// Usage: node check-lesson.js <lesson.json> [--art <path to art/pics>] [--json]
// Runs the machine-checkable rules of the 2.0 Entry Standard on one lesson file
// (format v4, kind "story-case"). A lesson must PASS here before a person reviews it.
// It never replaces the human review: it catches the mistakes people should not have to.
'use strict';
const fs = require('fs'), path = require('path');
const args = process.argv.slice(2);
const file = args.find(a => !a.startsWith('--'));
const artDir = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--art'));
if (!file) { console.error('usage: node check-lesson.js <lesson.json> [--art <art/pics>] [--json]'); process.exit(2); }
const L = JSON.parse(fs.readFileSync(file, 'utf8'));

// Grade rules. Reading words = all text he reads in the lesson (book + cases).
const GRADE = {
  K: { pageMax: 12, sentMax: 6, lessonMin: 20, lessonMax: 120, wpm: 20 },
  1: { pageMax: 25, sentMax: 8, lessonMin: 60, lessonMax: 250, wpm: 35 },
  2: { pageMax: 20, sentMax: 8, lessonMin: 200, lessonMax: 500, wpm: 50 },
  3: { pageMax: 60, sentMax: 14, lessonMin: 300, lessonMax: 800, wpm: 70 },
  4: { pageMax: 90, sentMax: 18, lessonMin: 500, lessonMax: 1200, wpm: 90 },
  5: { pageMax: 120, sentMax: 20, lessonMin: 500, lessonMax: 1200, wpm: 100 },
  6: { pageMax: 160, sentMax: 22, lessonMin: 800, lessonMax: 2000, wpm: 115 },
  7: { pageMax: 200, sentMax: 24, lessonMin: 800, lessonMax: 2000, wpm: 120 },
  8: { pageMax: 250, sentMax: 25, lessonMin: 800, lessonMax: 2000, wpm: 125 },
};
const STOP = new Set(('a an the and or but so of to in on at by for with from up out into onto over under is was were be been are am '
  + 'do did does done have has had he she it they them him her his its their we us you your i me my our this that these those '
  + 'there here then than what who whom whose where when why how which tap words word find story page clue another did not '
  + 'said says say can could will would should very just all any some one two').split(' '));
const results = [];
const add = (level, rule, msg) => results.push({ level, rule, msg });
const toks = t => t.split(/\s+/).filter(Boolean);
const norm = w => w.toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9']/g, '').replace(/^'+|'+$/g, '');
const stem = w => w.replace(/'s$/, '').replace(/(ing|ed|es|s)$/, '').replace(/e$/, '');
const sentences = t => t.replace(/([.!?]["”]?)\s+/g, '$1\n').split('\n').filter(Boolean);
function spans(text, ans) {
  const W = toks(text).map(norm), A = toks(ans).map(norm), out = [];
  for (let i = 0; i + A.length <= W.length; i++) if (A.every((a, j) => W[i + j] === a)) out.push([i, i + A.length]);
  return out;
}
const g = GRADE[String((L.meta || {}).grade || '').replace(/^grade\s*/i, '')];
if (!g) add('FAIL', 'meta', 'meta.grade is missing or not K-8.');

// 1. Required parts
for (const k of ['meta', 'skill', 'caseCard', 'scenes', 'nextDay', 'gates'])
  if (!L[k]) add('FAIL', 'shape', `Missing "${k}".`);
const S = L.scenes || [];
const ND = Array.isArray(L.nextDay) ? L.nextDay : (L.nextDay ? [L.nextDay] : []); // a sound-it-out lesson has a list
const has = t => S.some(s => s.type === t);
for (const t of ['hook', 'tip', 'watch', 'page', 'solved', 'case', 'check', 'done'])
  if (!has(t)) add('FAIL', 'flow', `No "${t}" scene. Every story case has: hook, tip, watch, pages, solved, case, check, done.`);
if (L.skill && !/^I can /.test(L.skill.iCan || '')) add('FAIL', 'skill', 'skill.iCan must start "I can ".');

// 2. Pages: words, sentences, pictures
let reading = 0, pagesWithoutPic = 0;
const readers = [...S.filter(s => s.text), ...ND.filter(s => s.text)];
readers.forEach((s, n) => {
  const w = toks(s.text).length; if (!ND.includes(s)) reading += w;
  if (g && w > g.pageMax) add('FAIL', 'reading-load', `Page ${n + 1} has ${w} words (most for this grade: ${g.pageMax}). Split it.`);
  sentences(s.text).forEach(se => { const n2 = toks(se).length; if (g && n2 > g.sentMax) add(String(L.meta.grade) === '2' ? 'FAIL' : 'WARN', 'sentence-length', `"${se.slice(0, 50)}..." has ${n2} words (aim for ${g.sentMax} or fewer).`); });
  if (!s.pic && !s.art && !s.order) pagesWithoutPic++;
});
if (pagesWithoutPic) add('FAIL', 'pictures', `${pagesWithoutPic} reading page(s) have no picture (pic from the art library, or an "order" line for a new one).`);
if (g && reading < g.lessonMin) add('FAIL', 'reading-load', `Only ${reading} words of reading in the lesson. Grade ${L.meta.grade} needs at least ${g.lessonMin}.`);
if (g && reading > g.lessonMax) add('FAIL', 'reading-load', `${reading} words of reading is more than grade ${L.meta.grade} lessons allow (${g.lessonMax}).`);

S.filter(s => s.type === 'because').forEach(b => ['answers', 'proofs'].forEach(k => { if ((b[k] || []).filter(x => x.ok).length !== 1 || (b[k] || []).length !== 3) add('FAIL', 'because', `Build-the-because: "${k}" needs 3 tiles, exactly one right.`); (b[k] || []).filter(x => !x.ok).forEach(x => { if (!x.why) add('FAIL', 'misses-teach', `Build-the-because tile "${x.t}" needs a why.`); }); }));
// 3. Questions
const qs = [];
S.forEach(s => { if (s.ask) qs.push({ s, a: s.ask, check: false }); (s.asks || []).forEach(a => qs.push({ s, a, check: s.type === 'check' })); });
// twins (audit 2026-12-14): a short new text he does alone after two misses; checked like a practice question
qs.slice().forEach(({ a }) => { if (a.twin) qs.push({ s: { text: a.twin.text }, a: a.twin, check: false, twin: true }); });
ND.forEach(nd => [nd.ask, ...(nd.asks || [])].filter(Boolean).forEach(a => qs.push({ s: nd, a, check: true, nextDay: true })));
// case.more (RR-TRY6 2026-12-22): one more short story with the case's questions, so the 2.0 try is about 6; checked like a twin
S.filter(s => s.type === 'case').forEach(c => (c.more || []).forEach(m => { (m.asks || []).forEach(a => qs.push({ s: m, a, check: false, twin: true }));
  const w = toks(m.text || '').length; if (g && w > g.pageMax) add('FAIL', 'reading-load', `A Try it story (case.more) has ${w} words (most for this grade: ${g.pageMax}).`);
  sentences(m.text || '').forEach(se => { if (g && toks(se).length > g.sentMax) add(String(L.meta.grade) === '2' ? 'FAIL' : 'WARN', 'sentence-length', `"${se.slice(0, 50)}..." has ${toks(se).length} words (aim for ${g.sentMax} or fewer).`); });
  if (!m.pic) add('FAIL', 'pictures', 'A Try it story (case.more) has no picture.'); }));
let match = 0, counted = 0;
qs.forEach(({ s, a, check, nextDay }) => {
  const label = `"${a.q}"`;
  const proofs = a.choices ? [].concat(a.proof).flat(9).filter(Boolean) : null;
  if (a.choices && a.proofAll && !Array.isArray(a.proof)) add('FAIL', 'answer-in-text', `${label}: proofAll needs a list of proofs.`);
  // the hint must teach the move, never quote the proof (audit A7)
  const h = (a.hint || '') + ' ' + (a.pickHint || '');
  (proofs || []).forEach(x => { const xs = toks(x).map(norm); for (let i = 0; i + 4 <= xs.length; i++) if (spans(h, xs.slice(i, i + 4).join(' ')).length) { add('FAIL', 'misses-teach', `${label}: the hint quotes the proof ("${xs.slice(i, i + 4).join(' ')}"). Teach the move instead.`); break; } });
  // an inference is a good guess from clues, never a rule about all people (audit 2026-12-20: Gedalya's face-down paper was explained
  // "A boy proud of his mark would show it off"; a modest boy hides a good mark too)
  ['showWhy', 'why', 'hint', 'pickHint'].forEach(k => { if (/\b(a|any|every|no)\s+(boy|person|kid|child|man|one)\b[^.]{0,60}\b(would|always|never)\b/i.test(a[k] || '')) add('FAIL', 'inference-overclaim', `${label}: the ${k} states a rule about all people ("${(a[k] || '').slice(0, 60)}..."). Say what the clues point to, as a good guess.`); });
  // the right choice should not name the proof (audit A2)
  if (a.choices) { const pw = new Set(proofs.flatMap(x => toks(x).map(norm)).filter(w => w.length > 3 && !STOP.has(w)).map(stem)); const named = toks(a.answer).map(norm).filter(w => w.length > 3 && !STOP.has(w)).map(stem).filter(w => pw.has(w)); if (named.length > 1) add('WARN', 'right-names-proof', `${label}: the right choice uses the proof's own words (${named.join(', ')}). Say it as a conclusion.`); }
  if (a.choices) {
    if (!a.choices.includes(a.answer)) add('FAIL', 'answer-in-text', `${label}: the answer is not one of its choices.`);
    if (a.choices.length < 3) add('FAIL', 'questions-need-reading', `${label}: a pick-and-prove question needs at least 3 choices.`);
    if (!proofs.length) add('FAIL', 'answer-in-text', `${label}: a pick-and-prove question needs "proof": the story words that prove the answer.`);
    if (spans(s.text, a.answer).length) add('WARN', 'questions-need-reading', `${label}: the right choice is copied word for word from the story. Say it in other words.`);
  }
  const answers = proofs || [a.answer, ...(a.also || [])];
  answers.forEach(x => { if (!spans(s.text, x).length) add('FAIL', 'answer-in-text', `${label}: the answer "${x}" is not in its page's words.`); });
  if (/\btap (the|a) word\b|\bfirst tap\b|\btap ['‘"]/i.test(a.q)) add('FAIL', 'learning-not-instructions', `${label} asks him to tap a word for the method's sake. Ask about the story instead.`);
  if (!check && !a.hint) add('FAIL', 'misses-teach', `${label} has no hint. A practice miss must teach the move.`);
  if (check && a.hint) add('FAIL', 'independent-check', `${label} is a check question but has a hint. Checks have no hints.`);
  // word-match: a content word of the question is in the answer's sentence (outside the answer)
  if (nextDay || arguments[0].twin) return;
  counted++;
  const sp = spans(s.text, proofs ? proofs[0] : a.answer)[0]; if (!sp) return;
  const W = toks(s.text); let start = 0, end = W.length, acc = 0;
  for (const se of sentences(s.text)) { const n2 = toks(se).length; if (sp[0] >= acc && sp[0] < acc + n2) { start = acc; end = acc + n2; break; } acc += n2; }
  const sent = new Set(W.slice(start, end).filter((_, k) => k + start < sp[0] || k + start >= sp[1]).map(w => stem(norm(w))));
  const qWords = toks(a.q).filter(w => !/^[A-Z]/.test(w.replace(/^[“"]/, '')) || /^(Who|What|Where|When|How|Why)$/.test(w)).map(norm).filter(w => w && !STOP.has(w)).map(stem);
  const hit = qWords.filter(w => w.length > 2 && sent.has(w));
  if (hit.length) { match++; a._match = hit; }
});
if (counted) {
  const share = match / counted;
  const listed = qs.filter(q => q.a._match).map(q => `"${q.a.q}" (${q.a._match.join(', ')})`).join('; ');
  if (share > 1 / 3) add('FAIL', 'questions-need-reading', `${match} of ${counted} questions can be answered by matching a word from the question to the story: ${listed}. At most one in three may.`);
  else add('PASS', 'questions-need-reading', `${match} of ${counted} questions match a story word${match ? ': ' + listed : ''}.`);
}
const checkQs = qs.filter(q => q.check && !q.nextDay);
if (checkQs.length < 2) add('FAIL', 'independent-check', 'The check needs at least 2 questions.');
checkQs.forEach(q => { if (q.a._match) add('FAIL', 'independent-check', `Check question "${q.a.q}" can be answered by word-matching.`); });
const chk = S.find(s => s.type === 'check');
if (chk) {
  if (chk.pic && !chk.picAfter) add('FAIL', 'pictures', 'The check picture must show only after he answers (picAfter: true).');
  const used = S.filter(s => s !== chk && s.text).map(s => s.text);
  if (used.includes(chk.text)) add('FAIL', 'independent-check', 'The check text is used elsewhere in the lesson.');
  if (!chk.unseen) add('WARN', 'independent-check', 'Say whether the check text is new ("unseen": true) or from a book he may have read.');
}
if (ND.some(nd => nd.text && nd.text === (chk || {}).text)) add('FAIL', 'next-day', 'The next-day check repeats the check text.');

// 4. Pictures must not give the answer away in checks; library files must exist
qs.filter(q => q.check).forEach(({ s, a }) => {
  if (s.alt && !a.choices && spans(s.alt, a.answer).length && !s.picAfter) add('FAIL', 'pictures', `The check picture shows the answer "${a.answer}" (its alt text names it) and is shown before he answers.`);
});
if (artDir) {
  const pics = [...S, ...ND].flatMap(s => [s.pic, ...((s.choices || []).map(c => c.pic))]).filter(Boolean);
  [...new Set(pics)].forEach(p => { if (!fs.existsSync(path.join(artDir, p + '.webp')) && !fs.existsSync(path.join(artDir, p + '.jpg'))) add('FAIL', 'pictures', `Picture "${p}" is not in the art library. Use a library file or add an order line.`); });
}


// 4b. Outside audit rules (HoS, 14 Dec 2026): binding on every lesson
{
  const gr = String(L.meta.grade), appMax = /^[23]$/.test(gr) ? 20 : /^[45]$/.test(gr) ? 30 : 40;
  const practice = qs.filter(q => !q.check && !q.twin && !q.nextDay);
  const noTwin = practice.filter(q => !q.a.twin && !/review/i.test(q.a.kind || '') && !/review/i.test(q.s.title || ''));
  if (noTwin.length) add('FAIL', 'audit-twins', `${noTwin.length} practice question(s) have no twin (a new short text he does alone after two misses): ${noTwin.slice(0, 3).map(q => '"' + q.a.q + '"').join(', ')}.`);
  if (practice.some(q => q.a.twin) && !S.some(s => s.type === 'twins')) add('FAIL', 'audit-twins', 'Twins exist but no {"type":"twins"} scene brings them back.');
  if (!S.some(s => s.type === 'because')) add('FAIL', 'audit-because', 'No "build the because" scene before the solved screen.');
  if (!S.some(s => /review/i.test(s.title || '') || /review/i.test((s.ask || {}).kind || ''))) add('FAIL', 'audit-review', 'No review page from the grade before (a page titled "Quick review from Grade N").');
  // a picture must not show the answer before he answers
  qs.filter(q => !q.twin).forEach(({ s, a }) => { if (s.alt && !s.picAfter && !a.choices && a.answer && spans(s.alt, a.answer).length) add('FAIL', 'audit-pictures', `"${a.q}": the picture's alt names the answer "${a.answer}" and it shows before he answers (picAfter).`); });
  // app text blocks
  const blocks = [];
  qs.forEach(({ a }) => ['q', 'hint', 'pickHint', 'showWhy', 'partNote'].forEach(k => a[k] && blocks.push(a[k])));
  S.forEach(s => { ['say', 'sub'].forEach(k => typeof s[k] === 'string' && blocks.push(s[k])); (s.rows || []).forEach(r => r.say && blocks.push(r.say)); });
  const long = blocks.filter(b => toks(b).length > appMax);
  if (long.length) add('FAIL', 'audit-app-words', `${long.length} app text block(s) over ${appMax} words for Grade ${gr}: "${long[0].slice(0, 60)}...".`);
  // the right choice must not be the longest most of the time
  const ch = qs.filter(q => q.a.choices && !q.twin);
  const longest = ch.filter(({ a }) => a.choices.every(c => c === a.answer || c.length < a.answer.length));
  if (ch.length >= 4 && longest.length > ch.length / 3) add('FAIL', 'audit-longest', `The right choice is the longest in ${longest.length} of ${ch.length} questions (at most a third may). Balance the lengths.`);
  if (!/DRAFT|review/i.test(String(L.meta.status || ''))) add('WARN', 'audit-status', `Status is "${L.meta.status}". New and changed lessons are "DRAFT, not reviewed" until a fresh reviewer scores them.`);
}

// 4c. STOP THE FAILS (HoS, 15 Dec 2026): empty clicks, proof check, and only the checks can say ready
{
  const textOf = s => [s.text, ...[s.ask, ...(s.asks || [])].filter(Boolean).map(a => a.twin && a.twin.text)];
  // the texts he reads, plus the skill words the lesson itself teaches (skill, tip, watch me)
  const taught = [JSON.stringify(L.skill || ''), ...S.filter(s => /^(tip|watch|hook)$/.test(s.type)).map(s => JSON.stringify(s))];
  const raw = [...[...S, ...ND].flatMap(textOf), ...taught].filter(Boolean).flatMap(t => toks(t).map(norm)).filter(w => w.length > 2 && !STOP.has(w));
  const root = w => w.replace(/'s$/, '').replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '').slice(0, Math.max(3, w.length - 3));
  const lessonWords = new Set([...raw, ...raw.map(stem), ...raw.map(root)]);
  const content = c => toks(String(c)).map(norm).filter(w => w.length > 2 && !STOP.has(w));
  const empty = c => { const cw = content(c); return cw.length > 0 && !cw.some(w => lessonWords.has(w) || lessonWords.has(stem(w)) || lessonWords.has(root(w))); };
  qs.filter(q => Array.isArray(q.a.choices)).forEach(({ a }) => {
    const bad = a.choices.filter(c => typeof c === 'string' && c !== a.answer && empty(c));
    if (bad.length >= 2) add('FAIL', 'empty-clicks', `"${a.q}": both wrong choices use no word from the lesson's texts (${bad.map(c => '"' + c + '"').join(', ')}). A wrong choice must be a real mistake a reader could make.`);
    else if (bad.length === 1) add('WARN', 'empty-clicks', `"${a.q}": the wrong choice "${bad[0]}" uses no word from the lesson's texts.`);
  });
}
// 4d. MISTAKES 111 (fresh review 18 Dec 2026): the odd one out by its shape. Two choices share a visible label
// ("Yes." / "No.", "Label: ...", "Both ...") and the right one is the only one with its label (or the only one with one,
// or the only one with a colon or semicolon),
// so he can pick it without reading. Same scan as build-kit/oddshape.py.
{
  const lab = c => { let m = /^([^:.,]{1,20}):/.exec(c); if (m) return m[1].trim().toLowerCase();
    m = /^(yes|no)\s*[.,:!]/i.exec(c); if (m) return m[1].toLowerCase();
    return /^(in )?both\b/i.test(c) ? 'both' : null; };
  const odd = qs.filter(({ a }) => Array.isArray(a.choices) && a.choices.length >= 3 && a.choices.every(c => typeof c === 'string')).filter(({ a }) => {
    const labs = a.choices.map(lab), ans = lab(a.answer || ''), cnt = {};
    labs.forEach(l => { if (l) cnt[l] = (cnt[l] || 0) + 1; });
    const vals = Object.values(cnt);
    if ([':', ';'].some(p => String(a.answer).includes(p) && a.choices.filter(c => c.includes(p)).length === 1)) return true;
    if (ans === null) return vals.length > 0 && vals.reduce((x, y) => x + y, 0) === a.choices.length - 1 && Math.max(...vals) >= 2;
    if (cnt[ans] === 1 && Object.entries(cnt).some(([k, v]) => k !== ans && v >= 2)) return true;
    // the right choice is the only one with a colon or semicolon (it alone explains itself)
    return [':', ';'].some(p => String(a.answer).includes(p) && a.choices.filter(c => c.includes(p)).length === 1);
  });
  if (odd.length) add('FAIL', 'odd-shape', `${odd.length} question(s) where the right choice is the odd one out by its label, so he can pick it without reading (MISTAKES 111): ${odd.slice(0, 3).map(q => '"' + q.a.q + '"').join(', ')}. Give every choice its own label, or two of each, or drop the labels.`);
}
// 4e. every picture is in the art library (art/pics/<name>.webp or .jpg), or the boy sees a broken box
{
  const lib = path.join(__dirname, '..', '..', 'art', 'pics');
  if (fs.existsSync(lib)) {
    const names = new Set(); JSON.stringify(L).replace(/"(?:pic|picTo|picFrom|cover)":"([^"]+)"/g, (_, n) => names.add(n));
    const miss = [...names].filter(n => !fs.existsSync(path.join(lib, n + '.webp')) && !fs.existsSync(path.join(lib, n + '.jpg')));
    if (miss.length) add('FAIL', 'pictures-missing', `${miss.length} picture(s) not in art/pics: ${miss.slice(0, 5).join(', ')}.`);
  }
}
const M_ = L.meta || {}, G_ = L.gates || {}, SC_ = G_.scores || G_;
const gateKeys = Object.keys(SC_).filter(k => /^g\d+/.test(k));
const scoredNow = G_.scoredVersion != null && String(G_.scoredVersion) === String(M_.version);
const choiceQs = qs.filter(q => Array.isArray(q.a.choices));
const pcList = Array.isArray(G_.proofCheck) ? G_.proofCheck : G_.proofCheck ? Object.entries(G_.proofCheck).map(([q, ok]) => ({ q, ok })) : null;
const isYes = v => /^yes$/i.test(String(typeof v === 'object' && v ? v.ok : v).trim());
let proofOk = false;
if (scoredNow) {
  if (!pcList) add('FAIL', 'proof-check', 'Reviewed, but gates.proofCheck is missing: the reviewer answers for each question "Does the proof sentence alone show the answer is right?" (yes or no).');
  else {
    const no = pcList.filter(x => !isYes(x)), have = new Set(pcList.map(x => x.q)), miss = choiceQs.filter(q => !have.has(q.a.q));
    if (no.length) add('FAIL', 'proof-check', `${no.length} question(s) got "no" on the proof check: ${no.slice(0, 3).map(x => '"' + x.q + '"').join(', ')}. Fix them, then score again.`);
    if (miss.length) add('FAIL', 'proof-check', `${miss.length} pick-and-prove question(s) have no proof-check answer: ${miss.slice(0, 3).map(q => '"' + q.a.q + '"').join(', ')}.`);
    proofOk = !no.length && !miss.length;
  }
}
const openMust = scoredNow ? (G_.mustFix || []).length : 0;
if (openMust) add('WARN', 'must-fix', `The fresh review of version ${M_.version} left ${openMust} must-fix item(s) open. Fix them (new version), then a new fresh reviewer scores it.`);
const reviewed = scoredNow && gateKeys.length >= 9 && gateKeys.every(k => +SC_[k] >= 3) && !(G_.wrongAnswers || []).length && proofOk && !openMust;
const played = M_.playedVersion != null && String(M_.playedVersion) === String(M_.version) && !!M_.playedBy && !!M_.playedDate;
const checksPass = !results.some(r => r.level === 'FAIL');
const ready = checksPass && reviewed && played;
const shown = ready ? 'PREVIEW READY' : 'DRAFT, not reviewed';
if (/ready/i.test(String(M_.status || '')) && !ready) add('FAIL', 'status', `meta.status says "${M_.status}" but ${[!checksPass && 'the checks fail', !reviewed && 'no fresh review of version ' + M_.version + ' (all gates 3+, no wrong answers, proof check all yes)', !played && 'no play record for version ' + M_.version + ' (playedVersion, playedBy, playedDate)'].filter(Boolean).join('; ')}. Only the checks can say ready: set it to "DRAFT, not reviewed".`);

// 5. Time
const minutes = g ? Math.round(reading / g.wpm + qs.length * 0.4 + 3) : 0;
if (g) add(minutes < 10 ? 'FAIL' : minutes > 25 ? 'WARN' : 'PASS', 'time', `About ${minutes} minutes (${reading} words at about ${g.wpm} words a minute, ${qs.length} questions, teaching).`);

// 6. Words a child should not see
const all = JSON.stringify(S) + JSON.stringify(ND);
if (/[A-Z][a-z]+ [A-Z][a-z]+ (Elementary|School)\b|@|https?:\/\//.test(all.replace(/"(pic|alt|order|source)":"[^"]*"/g, ''))) add('WARN', 'safety', 'Lesson text has an email, link or school name. Check it.');

const fails = results.filter(r => r.level === 'FAIL').length;
if (args.includes('--json')) console.log(JSON.stringify({ file, pass: !fails, reading, minutes, status: { version: M_.version, checksPass, reviewed, scoredNow, proofOk, played, shown }, results }, null, 1));
else {
  console.log(`${path.basename(file)}: ${fails ? 'NOT READY' : 'PASSES the machine checks'} (${reading} words, about ${minutes} minutes). Shown as: ${shown}`);
  results.forEach(r => console.log(`  ${r.level.padEnd(4)} ${r.rule}: ${r.msg}`));
  if (!fails) console.log('  Next: a person reviews it in the Review Room. This check never clears a lesson.');
}
process.exit(fails ? 1 : 0);
