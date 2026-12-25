#!/usr/bin/env node
/* SPEECH-BENCH adapter: phone tokens (infer.py's phones.jsonl, or MOCK token sequences) -> RIGHT / NOT_YET / UNCERTAIN for each CSV row,
   as a predictions CSV that bench.js scores with --predictions. No audio, no network. It never sees the planned utterance or the label:
   only the target sign, the reader's havara and what the model heard.

   Decision (one row): target phones T (havara map) and heard phones H (canon: r variants, long vowels).
     no tokens, or the model heard speech in under 20% of frames  -> UNCERTAIN (no speech)
     H = T and every token's probability >= tau                   -> RIGHT
     H = T but some token below tau                               -> UNCERTAIN (unsure)
     H != T: the differing heard sounds all >= tau and all in the havara's inventory -> NOT_YET with the difference named
             otherwise                                            -> UNCERTAIN (unsure, or a sound outside the havara)
   tau is the grid value with no false green and every no-evidence row to the grown-up on the CALIBRATION data, and the lowest cost (false red 3,
   sent to the grown-up 1; ties: the higher tau). No such value: no operating point, every answer UNCERTAIN.
   Calibration data (Dot 22:00): --split SPLIT.json --calibrate-from cal.jsonl[,...] uses ONLY the calibration speakers on the calibration pairs;
   --phones is a held-out speaker, and the headline is held-out speaker x held-out pairs (nothing is tuned on it). Plain --calibrate (one speaker,
   odd pairs calibrate, even pairs reported) is a pair split only and says so.

   node adapter.js --make-mock mock.jsonl [--havara yeshivish] [--seed 7]     (made-up token sequences from the CSV; MOCK, never audio)
   node adapter.js --make-mock V2.jsonl --speaker MOCK-V2 --seed 8                (every phones line carries a volunteer code, never a name)
   node adapter.js --phones mock.jsonl --out pred.csv [--havara h] [--tau .7 | --calibrate]
   node adapter.js --phones V3.jsonl --out pred.csv --split SPLIT.json --calibrate-from V1.jsonl,V2.jsonl
   then: node bench.js --predictions pred.csv --out <dir> */
'use strict';
const fs = require('fs'), path = require('path');
const {parseCSV, isEvidence, HAVARA, phones, canon, diff} = require('./hebrew.js');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const CSV = arg('--csv', path.join(ROOT, 'docs/kriah/royal/SPEECH-BENCHMARK-100.csv'));
const rows = parseCSV(fs.readFileSync(CSV, 'utf8'));
const inventory = hv => { const s = new Set(); rows.forEach(r => [r.target, r.planned_utterance].forEach(t => (canon(phones(t, hv)) || []).forEach(x => s.add(x)))); ['ɔ', 'a', 'eɪ', 'ɛ', 'i', 'oɪ', 'u', 'aɪ', 'ɔɪ', 'oʊ', 'ə'].filter(v => Object.values(HAVARA[hv]).includes(v) || v === 'ə').forEach(v => s.add(v)); s.delete('|'); return s; };

/* ---------- mock token sequences: made up from the CSV, deterministic, clearly marked mock:true ---------- */
function makeMock(out, hv, seed, speaker){ speaker = speaker || 'MOCK-V1'; if (!/^MOCK-V\d{1,2}$/.test(speaker)) { console.log('REFUSED: a mock speaker is MOCK-V1, MOCK-V2 ...'); process.exit(2); }
  let x = seed >>> 0 || 7; const rnd = () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296);
  const lines = [], kinds = {};
  rows.forEach(r => { let tokens = [], probs = [], speech = .8, kind;
    if (!isEvidence(r.planned_utterance)) { kind = /silence|noise/.test(r.planned_utterance) ? 'silence' : 'garble';   // no evidence: nothing, or a few weak sounds
      if (kind === 'garble') { tokens = ['ə', 'n']; probs = [.32, .28]; speech = .35; } else speech = .05; }
    else { const ph = (canon(phones(r.planned_utterance, hv)) || []).filter(t => t !== '|'); tokens = ph.map(t => (t === 'r' && rnd() < .5 ? 'ʁ' : t)); probs = tokens.map(() => +(.82 + rnd() * .17).toFixed(3));
      const u = rnd(); kind = 'clear';
      if (u < .12) { const k = Math.floor(rnd() * probs.length); probs[k] = +(.3 + rnd() * .25).toFixed(3); kind = 'one weak sound'; }   // the model is unsure of one sound
      else if (u < .18) { const k = Math.floor(rnd() * tokens.length); tokens[k] = 'ʌ'; probs[k] = +(.6 + rnd() * .3).toFixed(3); kind = 'sound outside the havara'; }   // a sound the havara does not have
      else if (u < .24 && tokens.length) { tokens.push('ə'); probs.push(+(.25 + rnd() * .2).toFixed(3)); kind = 'weak extra sound'; } }   // a breath or trailing schwa
    kinds[kind] = (kinds[kind] || 0) + 1;
    lines.push(JSON.stringify({id:r.id, tokens, probs, speech, havara:hv, speaker, model:'MOCK (no audio, no model)', model_sha256:'mock', latency_ms:0, mock:true, kind})); });
  fs.writeFileSync(out, lines.join('\n') + '\n'); console.log(`mock: ${lines.length} rows (${JSON.stringify(kinds)}) -> ${out}`); }

/* ---------- decisions ---------- */
const SPECIAL = new Set(['|', '<unk>', '<s>', '</s>', '<pad>', '']);
const unit = x => typeof x === 'number' && isFinite(x) && x >= 0 && x <= 1;
function decide(r, h, hv, tau){
  if (!(typeof tau === 'number' && isFinite(tau) && tau > 0 && tau <= 1)) return {p:'UNCERTAIN', why:'no safe operating point'};
  if (!h) return {p:'UNCERTAIN', why:'not heard (no row in the phones file)'};
  if (!Array.isArray(h.tokens) || !Array.isArray(h.probs) || h.tokens.length !== h.probs.length || !h.tokens.every(t => typeof t === 'string') || !h.probs.every(unit) || !unit(h.speech))
    return {p:'UNCERTAIN', why:'bad model output'};
  if (h.speech < .2) return {p:'UNCERTAIN', why:'no speech'};
  if (h.tokens.some(t => t === '<unk>')) return {p:'UNCERTAIN', why:'an unknown sound'};
  if (!h.tokens.some(t => !SPECIAL.has(t))) return {p:'UNCERTAIN', why:'no phone heard'};
  const T = (canon(phones(r.target, hv)) || []).filter(t => t !== '|'); if (!T.length) return {p:'UNCERTAIN', why:'target cannot be read phonetically'};
  const H = canon(h.tokens.map(String)), keep = H.map(t => !SPECIAL.has(t)), Hs = H.filter((t, i) => keep[i]), Ps = h.probs.filter((p, i) => keep[i]);
  const conf = Math.min(...Ps);
  if (Hs.join(' ') === T.join(' ')) return conf >= tau ? {p:'RIGHT', conf} : {p:'UNCERTAIN', why:'unsure (' + conf.toFixed(2) + ')', conf};
  /* which heard sounds differ from the target: an alignment of the two; the decision rests only on those sounds */
  const n = T.length, m = Hs.length, D = Array.from({length:n + 1}, () => new Array(m + 1).fill(0));
  for (let i = 0; i <= n; i++) D[i][0] = i; for (let j = 0; j <= m; j++) D[0][j] = j;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (T[i - 1] === Hs[j - 1] ? 0 : 1));
  const bad = []; let i = n, j = m, missing = 0;
  while (i || j){ if (i && j && T[i - 1] === Hs[j - 1] && D[i][j] === D[i - 1][j - 1]) { i--; j--; } else if (i && D[i][j] === D[i - 1][j] + 1) { missing++; i--; } else if (j && D[i][j] === D[i][j - 1] + 1) { bad.push(j - 1); j--; } else { bad.push(j - 1); i--; j--; } }
  const inv = INV[hv], dconf = bad.length ? Math.min(...bad.map(k => Ps[k])) : conf, outside = bad.filter(k => !inv.has(Hs[k]));
  if (outside.length) return {p:'UNCERTAIN', why:'a sound outside the ' + hv + ' havara (' + outside.map(k => Hs[k]).join(' ') + ')', conf:dconf};
  if (dconf < tau) return {p:'UNCERTAIN', why:'unsure of the different sound (' + dconf.toFixed(2) + ')', conf:dconf};
  if (missing && !bad.length && conf < tau) return {p:'UNCERTAIN', why:'unsure (' + conf.toFixed(2) + ')', conf};
  return {p:'NOT_YET', why:diff(T, Hs), conf:dconf}; }

/* ---------- calibration on the odd half, report on the even half (labels used ONLY here, never in decide) ---------- */
let SPL = null;   /* --split SPLIT.json: the calibration and held-out pairs and speakers, fixed before recording (kit.js writes it) */
const half = id => SPL ? (SPL.cal.has(id.slice(0, 3)) ? 'cal' : 'test') : (parseInt(id.slice(1), 10) % 2 ? 'cal' : 'test');
/* Royal board MUST (DEC25): every count is against what that speaker ACTUALLY said (kit.js resolve -> actual-truth.csv, one file per
   speaker), never the planned proposed_label. lab: RIGHT / NOT_YET / NO_EVIDENCE / UNRESOLVED / AMBIGUOUS. UNRESOLVED (the listeners could not
   tell) and AMBIGUOUS are counted apart and scored in no cell; NO_EVIDENCE (no speech, other speech) is the only no-evidence row. */
function tally(list){ const t = {right:0, rightAcc:0, fr:0, wrong:0, fg:0, det:0, none:0, noneUnc:0, unc:0, unres:0, amb:0};
  list.forEach(({d, lab}) => { if (lab === 'UNRESOLVED') { t.unres++; return; } if (lab === 'AMBIGUOUS') { t.amb++; return; } if (d.p === 'UNCERTAIN') t.unc++;
    if (lab === 'RIGHT') { t.right++; if (d.p === 'RIGHT') t.rightAcc++; if (d.p === 'NOT_YET') t.fr++; }
    else if (lab === 'NOT_YET') { t.wrong++; if (d.p === 'RIGHT') t.fg++; if (d.p === 'NOT_YET') t.det++; }
    else if (lab === 'NO_EVIDENCE') { t.none++; if (d.p === 'UNCERTAIN') t.noneUnc++; }
    else throw new Error('no truth label (' + lab + ')'); }); return t; }
/* --planned-labels only: the plan as a stand-in for truth (a dry run of the pipe, never a result) */
const plannedTruth = hv => { const amb = evalAmb(hv); return {speaker:'PLANNED', havara:hv, planned:true, label:Object.fromEntries(rows.map(r => [r.id, amb.has(r.id) ? 'AMBIGUOUS' : r.proposed_label === 'RIGHT' || r.proposed_label === 'NOT_YET' ? r.proposed_label : 'NO_EVIDENCE']))}; };
/* actual-truth.csv (kit.js resolve): exactly speaker,id,havara,actual_label,mock; one speaker, one havara; every clip once; any doubt refuses */
const LABELS = ['RIGHT', 'NOT_YET', 'NO_EVIDENCE', 'UNRESOLVED', 'AMBIGUOUS'];
function loadTruth(text){ const t = parseCSV(String(text)); if (!t.length) throw new Refused('empty truth file');
  if (Object.keys(t[0]).join() !== 'speaker,id,havara,actual_label,mock') throw new Refused('truth must have exactly the columns speaker,id,havara,actual_label,mock (from kit.js resolve)');
  const ids = new Set(rows.map(r => r.id)), label = {}, sp = t[0].speaker, hv = t[0].havara, mk = t[0].mock;
  if (mk !== 'true' && mk !== 'false') throw new Refused('truth mock must be true or false');
  if (!(mk === 'true' ? /^MOCK-V\d{1,2}$/ : /^V\d{1,2}$/).test(sp)) throw new Refused('truth speaker must be a volunteer code (' + (mk === 'true' ? 'MOCK-V1' : 'V1') + ', ...), never a name');
  if (!HAVARA[hv]) throw new Refused('truth: unknown havara ' + hv);
  t.forEach(r => { if (r.speaker !== sp) throw new Refused('truth mixes speakers (' + sp + ' and ' + r.speaker + '): one file per speaker');
    if (r.havara !== hv || r.mock !== mk) throw new Refused('truth ' + r.id + ': mixed havara or mock in one file');
    if (!ids.has(r.id)) throw new Refused('truth ' + r.id + ' is not a clip of the benchmark');
    if (label[r.id]) throw new Refused('truth ' + r.id + ' appears twice');
    if (!LABELS.includes(r.actual_label)) throw new Refused('truth ' + r.id + ': label ' + r.actual_label + ' is not one of ' + LABELS.join(' '));
    label[r.id] = r.actual_label; });
  const miss = rows.filter(r => !label[r.id]).map(r => r.id); if (miss.length) throw new Refused('truth for ' + sp + ' is missing ' + miss.length + ' clips (' + miss.slice(0, 4).join(' ') + (miss.length > 4 ? ' ...' : '') + ')');
  return {speaker:sp, havara:hv, mock:mk === 'true', label}; }
/* a phones file and its truth file must be the same speaker, havara and mock status */
function pairTruth(meta, truths, what){ const m = truths.filter(t => t.speaker === meta.speaker); if (m.length !== 1) throw new Refused(what + ': ' + (m.length ? m.length + ' truth files' : 'no truth file') + ' for speaker ' + meta.speaker);
  const t = m[0]; if (t.havara !== meta.havara) throw new Refused(what + ': truth for ' + t.speaker + ' is ' + t.havara + ', the phones are ' + meta.havara);
  if (t.mock !== meta.mock) throw new Refused(what + ': truth and phones differ in mock status'); return t; }

const INV = Object.fromEntries(Object.keys(HAVARA).map(h => [h, inventory(h)]));
if (process.argv.includes('--make-mock')) { makeMock(arg('--make-mock'), arg('--havara', 'yeshivish'), +arg('--seed', 7), arg('--speaker', 'MOCK-V1')); process.exit(0); }
class Refused extends Error {}
function selfTest(){   /* fixed MOCK token sequences with known answers (no audio) */
  const R = id => rows.find(r => r.id === id), H = (tokens, probs, speech) => ({tokens, probs: probs || tokens.map(() => .95), speech: speech == null ? .8 : speech});
  const cases = [
    ['P01-A', H(['b', 'ɔ']), 'RIGHT', 'בָּ heard b ɔ'],
    ['P39-A', H(['ʃ', 'ɔ', 'ʁ', 'oɪ', 'm'].map((t, i) => i === 2 ? 'l' : t)), 'RIGHT', 'שָׁלוֹם heard right'],
    ['P36-B', H(['m', 'ɛ', 'ʁ', 'ɛ', 'x']), 'NOT_YET', 'מֶלֶךְ heard with r (uvular): a miss, l→r'],
    ['P01-B', H(['b', 'a']), 'NOT_YET', 'בָּ heard b a (patach): ɔ→a'],
    ['P01-B', H(['b', 'a'], [.95, .4]), 'UNCERTAIN', 'the different sound is weak (.4)'],
    ['P01-A', H(['b', 'ɔ'], [.95, .4]), 'UNCERTAIN', 'right sounds but one weak (.4)'],
    ['P01-A', H(['b', 'ʌ']), 'UNCERTAIN', 'a sound outside the havara'],
    ['P01-A', H([]), 'UNCERTAIN', 'no tokens'],
    ['P01-A', H(['b', 'ɔ'], null, .1), 'UNCERTAIN', 'speech in 10% of frames'],
    ['P01-A', H(['b', 'ɔ'], [.9]), 'UNCERTAIN', 'tokens and probabilities do not match'],
    ['P01-A', H(['b', 'ɔ'], [.9, NaN]), 'UNCERTAIN', 'a probability that is not a number'],
    ['P21-B', H(['v', 'a']), 'NOT_YET', 'בַּ heard v a: b→v (dagesh)'],
    ['P24-B', H(['s', 'a']), 'NOT_YET', 'תַּ heard s a: t→s (sav)'],
    ['P45-B', H(['m', 'i', 'ʃ', 'p', 'ɔ', 't', 'ɔ']), 'NOT_YET', 'מִשְׁפָּט heard with an extra ɔ'] ];
  let bad = 0; cases.forEach(([id, h, want, what]) => { const d = decide(R(id), h, 'yeshivish', .7); const ok = d.p === want; if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + `${id} ${what}: ${d.p}${d.why ? ' (' + d.why + ')' : ''}`); });
  /* malformed rows: never a crash, never an answer */
  [['tokens not a list', {tokens:'bɔ', probs:[.9], speech:.8}], ['probabilities not a list', {tokens:['b', 'ɔ'], probs:'.9', speech:.8}], ['a token not text', {tokens:['b', 7], probs:[.9, .9], speech:.8}],
   ['speech not a number', {tokens:['b', 'ɔ'], probs:[.9, .9], speech:NaN}], ['speech above 1', {tokens:['b', 'ɔ'], probs:[.9, .9], speech:1.5}], ['a probability above 1', {tokens:['b', 'ɔ'], probs:[.9, 1.2], speech:.8}],
   ['only separators', {tokens:['|', '|'], probs:[.9, .9], speech:.8}], ['only unknown', {tokens:['<unk>'], probs:[.9], speech:.8}], ['one unknown among right sounds', {tokens:['b', '<unk>', 'ɔ'], probs:[.9, .9, .9], speech:.8}],
   ['no row at all', undefined], ['null row', null]].forEach(([what, h]) => { let d; try { d = decide(R('P01-A'), h, 'yeshivish', .7); } catch(e) { d = {p:'CRASH', why:e.message}; }
    const ok = d.p === 'UNCERTAIN'; if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + `P01-A ${what}: ${d.p} (${d.why})`); });
  [NaN, 0, 1.5, null, undefined].forEach(t => { const d = decide(R('P01-A'), H(['b', 'ɔ']), 'yeshivish', t), ok = d.p === 'UNCERTAIN'; if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + `threshold ${t}: ${d.p} (${d.why})`); });
  /* whole files: refused, not half-read */
  const L = o => JSON.stringify(Object.assign({havara:'yeshivish', speaker:'MOCK-V1', model:'MOCK', model_sha256:'mock', mock:true, tokens:['b', 'ɔ'], probs:[.9, .9], speech:.8}, o));
  [['a line that is not JSON', L({id:'P01-A'}) + '\n{oops'], ['the same trial twice', L({id:'P01-A'}) + '\n' + L({id:'P01-A'})], ['an id not in the benchmark', L({id:'Z99'})], ['no id', L({id:''})],
   ['mock and real rows mixed', L({id:'P01-A'}) + '\n' + L({id:'P01-B', mock:false, model:'facebook/wav2vec2-xlsr-53-espeak-cv-ft', model_sha256:'abc'})], ['two models', L({id:'P01-A'}) + '\n' + L({id:'P01-B', model_sha256:'other'})],
   ['two havaros', L({id:'P01-A'}) + '\n' + L({id:'P01-B', havara:'litvish'})], ['a speaker name', L({id:'P01-A', speaker:'Moshe'})], ['no speaker', L({id:'P01-A', speaker:undefined})], ['two speakers in one file', L({id:'P01-A'}) + '\n' + L({id:'P01-B', speaker:'MOCK-V2'})], ['a real code on a mock row', L({id:'P01-A', speaker:'V1'})], ['mock not true/false', L({id:'P01-A', mock:'yes'})], ['an empty file', ''], ['a line that is a list', '[1,2]']]
    .forEach(([what, text]) => { let r; try { loadPhones(text); r = 'accepted'; } catch(e) { r = e instanceof Refused ? 'refused: ' + e.message : 'CRASH ' + e.message; }
      const ok = r.startsWith('refused'); if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + `file with ${what}: ${r}`); });
  { const good = loadPhones(L({id:'P01-A'}) + '\n' + L({id:'P01-B', tokens:['b', 'a']})); const ok = Object.keys(good.heard).length === 2 && good.meta.mock === true; if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + 'a clean two-row mock file is read'); }
  /* no safe threshold: every read wrong with high confidence -> no operating point, every answer UNCERTAIN */
  { const heard = {}; rows.forEach(r => { heard[r.id] = {tokens:['m', 'a'], probs:[.99, .99], speech:.9}; }); const c = calibrate([{heard, truth:plannedTruth('yeshivish')}], 'yeshivish');
    const all = rows.every(r => decide(r, heard[r.id], 'yeshivish', c.tau).p === 'UNCERTAIN'), ok = c.tau === null && all; if (!ok) bad++;
    console.log((ok ? 'ok   ' : 'FAIL ') + `calibration with no safe threshold: tau ${c.tau}, every read to the grown-up (${all})`); }
  { const c = calibrate([{heard:{'P01-A': {tokens:['b', 'ɔ'], probs:[.9, .9], speech:.8}}, truth:plannedTruth('yeshivish')}], 'yeshivish'), ok = c.tau === null; if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + `calibration with one trial heard: tau ${c.tau} (${c.why})`); }
  /* ambiguity is only scoring: P40-B heard exactly as the target sounds gets an ordinary answer at runtime */
  { const d = decide(R('P40-B'), H(['l', 'ɛ', 'x', 'ɛ', 'm']), 'yeshivish', .7), ok = d.p === 'RIGHT'; if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + `P40-B at runtime: no row-id exception (${d.p}); its ambiguity is applied only when bench.js scores`); }

  /* Royal board MUST (DEC25): counts follow each speaker's ADJUDICATED truth, not the plan. Made-up hearings, no audio. */
  { const hv = 'yeshivish', heard = {}; rows.forEach(r => { const ok = isEvidence(r.planned_utterance), ph = ok ? (canon(phones(r.planned_utterance, hv)) || []).filter(t => t !== '|') : [];
      heard[r.id] = {tokens:ph, probs:ph.map(() => .95), speech:ok ? .8 : .05}; });   /* the "model" hears every card exactly as planned */
    const P = plannedTruth(hv), T = {speaker:'MOCK-V3', havara:hv, mock:true, label:Object.assign({}, P.label, {'P02-A':'NOT_YET', 'P02-B':'RIGHT', 'P04-A':'UNRESOLVED', 'P04-B':'NO_EVIDENCE'})};
    const held = tr => tally(runAll(heard, hv, .7, tr).filter(x => half(x.r.id) === 'test')), a = held(P), b = held(T), want = (what, ok) => { if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + what); };
    want(`planned RIGHT, actually read wrong (P02-A), model says RIGHT: a FALSE GREEN against truth (planned ${a.fg}, truth ${b.fg})`, a.fg === 0 && b.fg === 1);
    want(`planned NOT_YET, actually read right (P02-B), model says NOT_YET: a FALSE RED against truth (planned ${a.fr}, truth ${b.fr})`, a.fr === 0 && b.fr === 1);
    want(`listeners UNCLEAR (P04-A): unresolved ${b.unres}; right ${b.right} = plan ${a.right} - P04-A - P02-A + P02-B and out of no-evidence ${b.none}`, b.unres === 1 && b.right === a.right - 1 && a.unres === 0);
    want(`actually silent (P04-B) but the model claims a reading: no-evidence to grown-up ${b.noneUnc}/${b.none} (plan ${a.noneUnc}/${a.none})`, b.none === a.none + 1 && b.noneUnc === a.noneUnc);
    let thrown = ''; try { tally([{d:{p:'RIGHT'}, lab:undefined}]); } catch(e) { thrown = e.message; } want('a row with no truth label throws, never counted as no-evidence', /no truth label/.test(thrown));
    const tr = (o, edit) => { const lines = ['speaker,id,havara,actual_label,mock'].concat(rows.map(r => [o.speaker || 'MOCK-V1', r.id, o.havara || hv, P.label[r.id], 'true'].join(','))); return (edit || (x => x))(lines).join('\n') + '\n'; };
    { const t = loadTruth(tr({})); want('a clean 100-clip truth file is read', Object.keys(t.label).length === 100 && t.speaker === 'MOCK-V1' && t.mock === true); }
    [['a missing clip', tr({}, l => l.slice(0, -1))], ['a clip twice', tr({}, l => l.concat([l[1]]))], ['a clip not in the benchmark', tr({}, l => l.concat(['MOCK-V1,P99-A,yeshivish,RIGHT,true']))],
     ['a name as speaker', tr({speaker:'Moshe'})], ['a real code marked mock', tr({speaker:'V1'})], ['two speakers', tr({}, l => [l[0], l[1].replace('MOCK-V1', 'MOCK-V2')].concat(l.slice(2)))],
     ['two havaros', tr({}, l => [l[0], l[1].replace(',yeshivish,', ',litvish,')].concat(l.slice(2)))], ['an unknown label (UNCERTAIN)', tr({}, l => [l[0], l[1].replace(/,(RIGHT|NOT_YET|NO_EVIDENCE),/, ',UNCERTAIN,')].concat(l.slice(2)))],
     ['an extra notes column', tr({}, l => [l[0] + ',notes'].concat(l.slice(1).map(x => x + ',')))], ['an empty file', '']]
      .forEach(([what, text]) => { let r; try { loadTruth(text); r = 'accepted'; } catch(e) { r = e instanceof Refused ? 'refused: ' + e.message : 'CRASH ' + e.message; } want(`truth with ${what}: ${r}`, r.startsWith('refused')); }); }

  /* speaker and pair hold-out (--split --calibrate-from): MOCK speakers only; the numbers describe made-up tokens, not any engine or reader */
  { const os = require('os'), cp = require('child_process'), d = fs.mkdtempSync(path.join(os.tmpdir(), 'adapter-split-')), me = __filename;
    const run = a => cp.spawnSync(process.execPath, [me, ...a], {encoding:'utf8'}), F = n => path.join(d, n);
    ['MOCK-V1', 'MOCK-V2', 'MOCK-V3'].forEach((v, i) => run(['--make-mock', F(v + '.jsonl'), '--seed', String(11 + i), '--speaker', v]));
    const kit = a => cp.spawnSync(process.execPath, [path.join(__dirname, 'kit.js'), 'mock-session', ...a], {encoding:'utf8'});
    ['MOCK-V1', 'MOCK-V2', 'MOCK-V3'].forEach((v, i) => kit(['--out', F('t' + v), '--speaker', v, '--seed', String(21 + i)]));
    kit(['--out', F('tX'), '--speaker', 'MOCK-V3', '--seed', '31', '--heard', 'P02-A=מַ,P02-B=מָ,P04-A=UNCLEAR,P04-B=NO_SPEECH']);
    const T = v => F('t' + v + '/actual-truth.csv'), T3 = [T('MOCK-V1'), T('MOCK-V2'), T('MOCK-V3')].join(','), T13 = [T('MOCK-V1'), T('MOCK-V3')].join(',');
    const pairs = [...new Set(rows.map(r => r.id.slice(0, 3)))], sp = (sc, sh) => { fs.writeFileSync(F('split.json'), JSON.stringify({pairs:{calibration:pairs.filter(p => +p.slice(1) % 2), heldout:pairs.filter(p => !(+p.slice(1) % 2))}, speakers:{calibration:sc, heldout:sh}})); return F('split.json'); };
    const chk = (what, a, re, code) => { const r = run(a), ok = r.status === code && re.test(r.stdout); if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok ? '' : ': exit ' + r.status + ' ' + r.stdout.slice(0, 200))); };
    chk('split run: tau from calibration speakers on calibration pairs; HEADLINE = held-out speaker x held-out pairs', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1', 'MOCK-V2'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl') + ',' + F('MOCK-V2.jsonl'), '--truth', T3], /from calibration speakers MOCK-V1 MOCK-V2[\s\S]*HEADLINE held-out speaker MOCK-V3 x held-out pairs/, 0);
    chk('split run writes only held-out-speaker rows marked by pair', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl'), '--truth', T13], /HEADLINE/, 0);
    { const txt = fs.readFileSync(F('p.csv'), 'utf8'), ok = /heldout-speaker\/heldout-pair/.test(txt) && /heldout-speaker\/calibration-pair/.test(txt) && !/,"(cal|test)"\n/.test(txt); if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + 'predictions say held-out speaker and which pair half'); }
    chk('a held-out speaker in --calibrate-from is refused', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1'], ['MOCK-V2', 'MOCK-V3']), '--calibrate-from', F('MOCK-V2.jsonl'), '--truth', [T('MOCK-V2'), T('MOCK-V3')].join(',')], /REFUSED: .*not a calibration speaker/, 2);
    chk('a calibration speaker as --phones is refused', ['--phones', F('MOCK-V1.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl'), '--truth', T13], /REFUSED: .*not a held-out speaker/, 2);
    chk('a speaker on both sides of SPLIT is refused', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1', 'MOCK-V3'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl'), '--truth', T13], /REFUSED: a speaker is both/, 2);
    chk('the same calibration file twice is refused', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl') + ',' + F('MOCK-V1.jsonl'), '--truth', T13], /REFUSED: a calibration speaker is given twice/, 2);
    chk('--calibrate-from without --split is refused', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--calibrate-from', F('MOCK-V1.jsonl'), '--truth', T13], /REFUSED: --calibrate-from needs --split/, 2);
    fs.writeFileSync(F('bad.json'), JSON.stringify({pairs:{calibration:['P01'], heldout:['P01']}, speakers:{calibration:[], heldout:[]}}));
    chk('a SPLIT that puts a pair on both sides is refused', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', F('bad.json'), '--calibrate-from', F('MOCK-V1.jsonl'), '--truth', T13], /REFUSED: SPLIT pairs/, 2);
    chk('a different havara in a calibration file is refused', (() => { run(['--make-mock', F('L.jsonl'), '--seed', '3', '--speaker', 'MOCK-V1', '--havara', 'litvish']); return ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1'], ['MOCK-V3']), '--calibrate-from', F('L.jsonl'), '--truth', T13]; })(), /REFUSED: .*havara differs/, 2);
    chk('plain --calibrate says it is a pair split only, not a speaker hold-out', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--calibrate', '--truth', T('MOCK-V3')], /actual truth per speaker[\s\S]*SAME speaker \(pair split only, not a speaker hold-out/, 0);
    const S = sp(['MOCK-V1', 'MOCK-V2'], ['MOCK-V3']), base = ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', S, '--calibrate-from', F('MOCK-V1.jsonl') + ',' + F('MOCK-V2.jsonl')];
    chk('no --truth is refused (the plan is never the score)', base, /REFUSED: --truth .* is needed/, 2);
    chk('--planned-labels on a speaker hold-out is refused', base.concat(['--planned-labels']), /REFUSED: a speaker hold-out is scored only against adjudicated truth/, 2);
    chk('a calibration speaker with no truth file is refused', base.concat(['--truth', T13]), /REFUSED: .*no truth file for speaker MOCK-V2/, 2);
    chk('the held-out speaker with no truth file is refused', base.concat(['--truth', [T('MOCK-V1'), T('MOCK-V2')].join(',')]), /REFUSED: --phones: no truth file for speaker MOCK-V3/, 2);
    chk('two truth files for one speaker are refused', base.concat(['--truth', T3 + ',' + F('tX/actual-truth.csv')]), /REFUSED: two truth files for the same speaker/, 2);
    chk('the same truth file twice is refused', base.concat(['--truth', T3 + ',' + T('MOCK-V1')]), /REFUSED: a truth file is given twice/, 2);
    run(['--make-mock', F('MOCK-V4.jsonl'), '--seed', '9', '--speaker', 'MOCK-V4']); kit(['--out', F('tMOCK-V4'), '--speaker', 'MOCK-V4', '--seed', '9']);
    chk('a truth file for a speaker not in the run is refused', base.concat(['--truth', T3 + ',' + T('MOCK-V4')]), /REFUSED: truth for MOCK-V4 has no phones file/, 2);
    kit(['--out', F('tL'), '--speaker', 'MOCK-V3', '--seed', '5', '--havara', 'litvish']);
    chk('a truth file in another havara is refused', base.concat(['--truth', [T('MOCK-V1'), T('MOCK-V2'), F('tL/actual-truth.csv')].join(',')]), /REFUSED: .*truth for MOCK-V3 is litvish/, 2);
    { fs.writeFileSync(F('cut.csv'), fs.readFileSync(T('MOCK-V2'), 'utf8').split('\n').slice(0, -3).join('\n') + '\n');
      chk('a truth file missing clips is refused', base.concat(['--truth', [T('MOCK-V1'), F('cut.csv'), T('MOCK-V3')].join(',')]), /REFUSED: .*missing 2 clips/, 2); }
    { const A = run(base.concat(['--truth', T3])), B = run(base.concat(['--truth', [T('MOCK-V1'), T('MOCK-V2'), F('tX/actual-truth.csv')].join(',')]));
      const tauOf = x => (x.stdout.match(/tau [^ ]+ from calibration speakers/) || [''])[0], fit = x => (x.stdout.match(/fit [^\n]*/) || [''])[0], head = x => (x.stdout.match(/HEADLINE[^\n]*/) || [''])[0];
      const ok = A.status === 0 && B.status === 0 && tauOf(A) && tauOf(A) === tauOf(B) && fit(A) === fit(B) && head(A) !== head(B) && /unresolved 1/.test(head(B)) && /unresolved 0/.test(head(A)); if (!ok) bad++;
      console.log((ok ? 'ok   ' : 'FAIL ') + `held-out truth changes the HEADLINE only, never tau or the fit (${tauOf(A)}):\n       ${head(A)}\n       ${head(B)}`); }
    /* REV-SPEECH-TRUTH MUST 1 (3CC, Royal board): a real-format run uses the frozen pairs and the enrollment rule (odd codes calibrate, even held out).
       The files are the same MADE-UP tokens and sheets, only re-flagged mock:false with codes V1-V3 to reach the real-run path. */
    { const re = (v, n) => { fs.writeFileSync(F('V' + n + '.jsonl'), fs.readFileSync(F('MOCK-V' + n + '.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => JSON.stringify(Object.assign(JSON.parse(l), {speaker:'V' + n, mock:false, model:'made-up tokens', model_sha256:'none'}))).join('\n') + '\n');
        fs.writeFileSync(F('TV' + n + '.csv'), fs.readFileSync(T('MOCK-V' + n), 'utf8').replace(/"MOCK-V\d+"/g, '"V' + n + '"').replace(/"true"/g, '"false"')); };
      [1, 2, 3].forEach(n => re(null, n));
      const fz = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/kriah/royal/speech-kit/SPLIT.json'), 'utf8')).pairs, w = (n, pairs, sc, sh) => { fs.writeFileSync(F(n), JSON.stringify({pairs, speakers:{calibration:sc, heldout:sh}})); return F(n); };
      const TR = [F('TV1.csv'), F('TV2.csv'), F('TV3.csv')].join(','), real = (sp, ho, cal) => ['--phones', F(ho + '.jsonl'), '--out', F('p.csv'), '--split', sp, '--calibrate-from', cal.map(c => F(c + '.jsonl')).join(','), '--truth', TR];
      chk('real format, frozen pairs, odd codes calibrate (V1 V3), V2 held out: runs', real(w('fz.json', fz, ['V1', 'V3'], ['V2']), 'V2', ['V1', 'V3']), /tau [^ ]+ from calibration speakers V1 V3[\s\S]*HEADLINE held-out speaker V2/, 0);
      chk('real format, pairs swapped after the results: refused', real(w('sw.json', {calibration:fz.heldout, heldout:fz.calibration}, ['V1', 'V3'], ['V2']), 'V2', ['V1', 'V3']), /REFUSED: SPLIT pairs differ from the frozen/, 2);
      chk('real format, one pair moved: refused', real(w('mv.json', {calibration:fz.calibration.slice(1), heldout:fz.heldout.concat(fz.calibration[0])}, ['V1', 'V3'], ['V2']), 'V2', ['V1', 'V3']), /REFUSED: SPLIT pairs differ from the frozen/, 2);
      chk('real format, an even code calibrates (V2): refused', real(w('ev.json', fz, ['V2', 'V3'], ['V1']), 'V1', ['V2', 'V3']), /REFUSED: SPLIT speakers break the enrollment rule/, 2);
      chk('real format, an odd code held out (V3): refused', real(w('od.json', fz, ['V1'], ['V2', 'V3']), 'V2', ['V1']), /REFUSED: SPLIT speakers break the enrollment rule/, 2);
      chk('a MOCK run with swapped pairs is refused too (pairs frozen for every run)', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', w('ms.json', {calibration:fz.heldout, heldout:fz.calibration}, ['MOCK-V1', 'MOCK-V2'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl') + ',' + F('MOCK-V2.jsonl'), '--truth', T3], /REFUSED: SPLIT pairs differ from the frozen/, 2);
      chk('a MOCK run on the frozen pairs keeps its own MOCK speaker codes (receipt unchanged)', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', w('mf.json', fz, ['MOCK-V1', 'MOCK-V2'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl') + ',' + F('MOCK-V2.jsonl'), '--truth', T3], /tau 0.3 from calibration speakers MOCK-V1 MOCK-V2[\s\S]*HEADLINE held-out speaker MOCK-V3/, 0);
      /* REV-SPEECH-TRUTH-2 MUST 2: a real-format run without the frozen speaker split is refused (hand-picked --tau, or one speaker calibrating on itself) */
      chk('real format, hand-picked --tau 0.4 without the split: refused', ['--phones', F('V2.jsonl'), '--out', F('p.csv'), '--tau', '0.4', '--truth', F('TV2.csv')], /REFUSED: a real run is scored only on the frozen speaker split/, 2);
      /* REV-SPEECH-TRUTH-3 SHOULD: the plan is never truth for real-format data, with or without a tau, a calibration or the split */
      chk('real format, --planned-labels --tau 0.4 without the split: refused', ['--phones', F('V2.jsonl'), '--out', F('p.csv'), '--tau', '0.4', '--planned-labels'], /REFUSED: --planned-labels is a dry run of the pipe on MOCK tokens only/, 2);
      chk('real format, --planned-labels --calibrate without the split: refused', ['--phones', F('V2.jsonl'), '--out', F('p.csv'), '--calibrate', '--planned-labels'], /REFUSED: --planned-labels is a dry run of the pipe on MOCK tokens only/, 2);
      chk('real format, --planned-labels alone: refused', ['--phones', F('V2.jsonl'), '--out', F('p.csv'), '--planned-labels'], /REFUSED: --planned-labels is a dry run of the pipe on MOCK tokens only/, 2);
      chk('real format, --calibrate on its own speaker without the split: refused', ['--phones', F('V2.jsonl'), '--out', F('p.csv'), '--calibrate', '--truth', F('TV2.csv')], /REFUSED: a real run is scored only on the frozen speaker split/, 2);
      /* invalid SPLIT shapes and tokens refuse with a reason, never a crash and never passed over */
      const raw = (n, txt) => { fs.writeFileSync(F(n), txt); return F(n); };
      chk('SPLIT pairs as one string: refused, no crash', real(raw('s1.json', JSON.stringify({pairs:{calibration:fz.calibration.join(','), heldout:fz.heldout}, speakers:{calibration:['V1', 'V3'], heldout:['V2']}})), 'V2', ['V1', 'V3']), /REFUSED: SPLIT pairs and speakers must be lists of codes/, 2);
      chk('SPLIT that is null: refused, no crash', real(raw('s2.json', 'null'), 'V2', ['V1', 'V3']), /REFUSED: SPLIT must be an object/, 2);
      chk('SPLIT with an unknown key in pairs: refused', real(raw('s3.json', JSON.stringify({pairs:Object.assign({extra:['P51']}, fz), speakers:{calibration:['V1', 'V3'], heldout:['V2']}})), 'V2', ['V1', 'V3']), /REFUSED: SPLIT pairs may hold only calibration and heldout/, 2);
      chk('SPLIT speaker code with a leading 0 (V03): refused', real(w('s4.json', fz, ['V1', 'V03'], ['V2']), 'V2', ['V1', 'V3']), /REFUSED: SPLIT speakers must be codes like V1/, 2);
      chk('SPLIT speaker code "V" with no number: refused', real(w('s5.json', fz, ['V1', 'V3'], ['V2', 'V']), 'V2', ['V1', 'V3']), /REFUSED: SPLIT speakers must be codes like V1/, 2);
      { const whole = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/kriah/royal/speech-kit/SPLIT.json'), 'utf8')); whole.speakers.calibration = ['V1', 'V3']; whole.speakers.heldout = ['V2'];
        chk('the committed SPLIT.json as it is (read-me and rule text kept), V1 V3 calibrate, V2 held out: runs', real(raw('s7.json', JSON.stringify(whole)), 'V2', ['V1', 'V3']), /HEADLINE held-out speaker V2/, 0);
        chk('SPLIT speakers with a rule that is not text: refused', real(raw('s8.json', JSON.stringify(Object.assign({}, whole, {speakers:Object.assign({}, whole.speakers, {rule:['V9']})}))), 'V2', ['V1', 'V3']), /REFUSED: SPLIT speakers may hold only/, 2); }
      chk('SPLIT speaker listed twice: refused', real(w('s6.json', fz, ['V1', 'V3', 'V1'], ['V2']), 'V2', ['V1', 'V3']), /REFUSED: SPLIT lists a code twice/, 2);
      /* REV-SPEECH-TRUTH-2 MUST 1: a refused run leaves no predictions behind */
      { const good = real(w('fz2.json', fz, ['V1', 'V3'], ['V2']), 'V2', ['V1', 'V3']); run(good); const was = fs.existsSync(F('p.csv'));
        const r = run(real(w('sw2.json', {calibration:fz.heldout, heldout:fz.calibration}, ['V1', 'V3'], ['V2']), 'V2', ['V1', 'V3'])), ok = was && r.status === 2 && !fs.existsSync(F('p.csv')); if (!ok) bad++;
        console.log((ok ? 'ok   ' : 'FAIL ') + 'a refused run after a good one leaves no old --out predictions behind'); }
      chk('--out naming an input file is refused (never overwrites it)', ['--phones', F('V2.jsonl'), '--out', F('TV2.csv'), '--split', w('fz3.json', fz, ['V1', 'V3'], ['V2']), '--calibrate-from', F('V1.jsonl') + ',' + F('V3.jsonl'), '--truth', TR], /REFUSED: --out is one of the input files/, 2); }
    fs.rmSync(d, {recursive:true}); }
  console.log(bad ? bad + ' FAIL' : 'all ok'); process.exit(bad ? 1 : 0); }

/* the phones file: one JSON object per line; any doubt about the whole file refuses it (nothing is half-read) */
function loadPhones(text){
  const lines = String(text).split('\n').filter(l => l.trim()); if (!lines.length) throw new Refused('empty file');
  const heard = {}, ids = new Set(rows.map(r => r.id)), keys = ['havara', 'model', 'model_sha256', 'mock', 'speaker']; let meta = null;
  lines.forEach((l, n) => { let h; try { h = JSON.parse(l); } catch(e) { throw new Refused('line ' + (n + 1) + ' is not JSON'); }
    if (!h || typeof h !== 'object' || Array.isArray(h)) throw new Refused('line ' + (n + 1) + ' is not an object');
    if (typeof h.id !== 'string' || !h.id) throw new Refused('line ' + (n + 1) + ' has no id');
    if (!ids.has(h.id)) throw new Refused(h.id + ' is not a trial of the benchmark');
    if (heard[h.id]) throw new Refused(h.id + ' appears twice');
    if (typeof h.mock !== 'boolean') throw new Refused(h.id + ': mock must be true or false');
    if (!HAVARA[h.havara]) throw new Refused(h.id + ': unknown havara ' + h.havara);
    if (typeof h.speaker !== 'string' || !(h.mock ? /^MOCK-V\d{1,2}$/ : /^V\d{1,2}$/).test(h.speaker)) throw new Refused(h.id + ': speaker must be a volunteer code (' + (h.mock ? 'MOCK-V1' : 'V1') + ', ...), never a name');
    const m = Object.fromEntries(keys.map(k => [k, h[k]]));
    if (!meta) meta = m; else { const k = keys.find(k => meta[k] !== m[k]); if (k) throw new Refused('mixed ' + k + ' (' + meta[k] + ' and ' + m[k] + '): one model, one havara, mock or real, per file'); }
    heard[h.id] = h; });
  return {heard, meta}; }
/* calibration: grid tau with, on the odd half, no false green and every no-evidence row to the grown-up; lowest cost (false red 3, abstain 1;
   ties the higher tau). No such tau, or a half with no right, wrong or no-evidence rows: NO operating point (tau null), every answer UNCERTAIN.
   Ambiguity (corrections) is evaluation-only ground truth: ambiguous rows are left out of these counts, never out of the decisions. */
const CORR = path.join(path.dirname(CSV), 'SPEECH-BENCHMARK-100-CORRECTIONS.csv');
const evalAmb = hv => new Set((fs.existsSync(CORR) ? parseCSV(fs.readFileSync(CORR, 'utf8')) : []).filter(c => c.corrected_label === 'AMBIGUOUS' && c.havara.split('|').includes(hv)).map(c => c.id));
const runAll = (heard, hv, tau, truth) => { if (!truth || !truth.label) throw new Error('runAll needs a truth'); return rows.map(r => ({r, d:decide(r, heard[r.id], hv, tau), lab:truth.label[r.id]})); };
/* list: [{heard, truth}], the calibration speakers only */
function calibrate(list, hv){ const grid = []; for (let t = .3; t <= .951; t += .05) grid.push(+t.toFixed(2));
  /* pooled over the calibration speakers, calibration pairs only: a held-out pair or speaker never chooses tau */
  const rs = grid.map(t => ({t, c:tally([].concat(...list.map(x => runAll(x.heard, hv, t, x.truth).filter(y => half(y.r.id) === 'cal'))))}));
  const scorable = x => rows.filter(r => half(r.id) === 'cal' && !['UNRESOLVED', 'AMBIGUOUS'].includes(x.truth.label[r.id]));
  const heardShare = list.reduce((s, x) => s + scorable(x).filter(r => x.heard[r.id]).length, 0) / (list.reduce((s, x) => s + scorable(x).length, 0) || 1);
  if (heardShare < .8) return {tau:null, cal:null, why:'only ' + Math.round(heardShare * 100) + '% of the calibration trials were heard'};
  /* a usable point must also say something: at least one right read accepted and one miss caught on the calibration half */
  const okT = rs.filter(x => x.c.right && x.c.wrong && x.c.none && x.c.fg === 0 && x.c.noneUnc === x.c.none && x.c.rightAcc > 0 && x.c.det > 0).map(x => Object.assign(x, {cost:3 * x.c.fr + x.c.unc}));
  const best = okT.sort((a, b) => a.cost - b.cost || b.t - a.t)[0]; return best ? {tau:best.t, cal:best.c} : {tau:null, cal:null, why:'no threshold is safe and useful on the calibration half'}; }
if (process.argv.includes('--self-test')) selfTest();
const src = arg('--phones'), out = arg('--out'); if (!src || !out) { console.log('usage: see the top of adapter.js'); process.exit(2); }
/* REV-SPEECH-TRUTH-2 MUST: a refused run leaves no predictions behind: the old --out goes first (never an input file) */
{ const ins = [src, arg('--split'), arg('--calibrate-from'), arg('--truth')].filter(Boolean).join(',').split(',').map(f => path.resolve(f));
  if (ins.includes(path.resolve(out))) { console.log('REFUSED: --out is one of the input files'); process.exit(2); }
  if (fs.existsSync(out)) fs.unlinkSync(out); }
const refuse = m => { console.log('REFUSED: ' + m); process.exit(2); };
let heard, meta; try { ({heard, meta} = loadPhones(fs.readFileSync(src, 'utf8'))); } catch(e) { refuse(e.message); }
const hv = arg('--havara', meta.havara);
if (hv !== meta.havara) refuse('the phones file is for ' + meta.havara + ', not ' + hv);
/* truth: --truth a.csv,b.csv (kit.js resolve actual-truth.csv, one per speaker). --planned-labels (the plan, a dry run) only without --truth. */
const planned = process.argv.includes('--planned-labels'), truthArg = arg('--truth');
if (planned && truthArg) refuse('--planned-labels and --truth together: pick one');
if (!planned && !truthArg) refuse('--truth actual-truth.csv[,...] is needed (what each speaker really said, from kit.js resolve); --planned-labels only for a dry run of the pipe');
if (planned && !meta.mock) refuse('--planned-labels is a dry run of the pipe on MOCK tokens only: a real-format run is scored only against adjudicated truth (--truth) on the frozen speaker split');   /* REV-SPEECH-TRUTH-3 SHOULD: no plan-as-truth tallies, tau or headline on real-format data */
let truths = [];
if (truthArg) { const files = truthArg.split(','); if (new Set(files.map(f => path.resolve(f))).size !== files.length) refuse('a truth file is given twice');
  truths = files.map(f => { try { return loadTruth(fs.readFileSync(f, 'utf8')); } catch(e) { refuse(f + ': ' + (e instanceof Refused ? e.message : 'not readable')); } });
  const sps = truths.map(t => t.speaker); if (new Set(sps).size !== sps.length) refuse('two truth files for the same speaker'); }
const truthFor = (m, what) => { if (planned) return plannedTruth(hv); try { return pairTruth(m, truths, what); } catch(e) { refuse(e.message); } };
const f = t => `right ${t.rightAcc}/${t.right} (false red ${t.fr}), misses caught ${t.det}/${t.wrong} (false green ${t.fg}), no-evidence to grown-up ${t.noneUnc}/${t.none}, uncertain ${t.unc}; unresolved ${t.unres} and ambiguous ${t.amb} not scored`;
const TRUTHWORD = planned ? 'PLANNED LABELS (a dry run of the pipe, NOT adjudicated truth: never a result)' : 'adjudicated actual truth per speaker';
const esc = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
const writePred = (res, tau, splitOf) => fs.writeFileSync(out, ['id,prediction,confidence,engine,engine_version,latency_ms,cost,evidence,havara,split'].concat(res.map(({r, d}) =>
  [r.id, d.p, d.conf == null ? '' : d.conf.toFixed(3), 'phone-adapter' + (meta.mock ? '-MOCK' : ''), meta.model + ' ' + meta.model_sha256 + ' tau=' + (tau === null ? 'none' : tau), (heard[r.id] || {}).latency_ms || 0, 0, d.why || '', hv, splitOf(r)].map(esc).join(','))).join('\n') + '\n');
/* speaker hold-out: --split SPLIT.json --calibrate-from cal1.jsonl,cal2.jsonl (calibration speakers) and --phones = a held-out speaker */
const calFrom = arg('--calibrate-from');
if (calFrom && !arg('--split')) refuse('--calibrate-from needs --split SPLIT.json (which pairs and speakers calibrate is fixed before recording)');
if (arg('--split')) { let sp; try { sp = JSON.parse(fs.readFileSync(arg('--split'), 'utf8')); } catch(e) { refuse('--split is not readable JSON'); }
  /* REV-SPEECH-TRUTH-2: the SPLIT file has one shape; anything else refuses (never a crash, never an unknown key or token passed over) */
  const isObj = o => o !== null && typeof o === 'object' && !Array.isArray(o);
  if (!isObj(sp) || Object.keys(sp).some(k => !['_read_me', 'pairs', 'speakers'].includes(k))) refuse('SPLIT must be an object with only pairs and speakers');
  for (const k of ['pairs', 'speakers']) if (sp[k] !== undefined && (!isObj(sp[k]) || Object.keys(sp[k]).some(x => !['calibration', 'heldout'].includes(x) && !(k === 'speakers' && x === 'rule' && typeof sp[k][x] === 'string')))) refuse('SPLIT ' + k + ' may hold only calibration and heldout' + (k === 'speakers' ? ' (and the rule text)' : ''));
  const all = [...new Set(rows.map(r => r.id.slice(0, 3)))], c = (sp.pairs || {}).calibration || [], h = (sp.pairs || {}).heldout || [];
  if (![c, h, (sp.speakers || {}).calibration || [], (sp.speakers || {}).heldout || []].every(x => Array.isArray(x) && x.every(y => typeof y === 'string'))) refuse('SPLIT pairs and speakers must be lists of codes');   /* REV-SPEECH-TRUTH-2: never a crash */
  { const spk = meta.mock ? /^MOCK-V[1-9][0-9]?$/ : /^V[1-9][0-9]?$/, lists = [c, h, (sp.speakers || {}).calibration || [], (sp.speakers || {}).heldout || []];
    if ([...c, ...h].some(x => !/^P[0-9]{2}$/.test(x))) refuse('SPLIT pairs must be codes like P01');
    if ([...lists[2], ...lists[3]].some(x => !spk.test(x))) refuse('SPLIT speakers must be codes like ' + (meta.mock ? 'MOCK-V1' : 'V1') + ' (no spaces, no leading 0, no names)');
    if (lists.some(l => new Set(l).size !== l.length)) refuse('SPLIT lists a code twice'); }
  if (c.some(p => h.includes(p)) || [...c, ...h].sort().join() !== all.sort().join()) refuse('SPLIT pairs must cover every pair once: calibration or held out');
  const sc = (sp.speakers || {}).calibration || [], sh = (sp.speakers || {}).heldout || [];
  if (sc.some(x => sh.includes(x))) refuse('a speaker is both calibration and held out in SPLIT');
  SPL = {cal:new Set(c), sc, sh};
  /* REV-SPEECH-TRUTH MUST: a real run uses the frozen pairs (docs SPLIT.json) and the enrollment rule (odd codes calibrate, even are held out), never a split chosen after the results */
  /* the pairs are frozen for EVERY run, mock included (so a mock demo cannot show a split chosen after the results either) */
  { let fz; try { fz = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/kriah/royal/speech-kit/SPLIT.json'), 'utf8')).pairs; } catch(e) { refuse('the frozen docs/kriah/royal/speech-kit/SPLIT.json is not readable'); }
    if ([...c].sort().join() !== [...fz.calibration].sort().join() || [...h].sort().join() !== [...fz.heldout].sort().join()) refuse('SPLIT pairs differ from the frozen docs/kriah/royal/speech-kit/SPLIT.json'); }
  if (!meta.mock) { const num = x => +String(x).slice(1); if (sc.some(x => num(x) % 2 !== 1) || sh.some(x => num(x) % 2 !== 0)) refuse('SPLIT speakers break the enrollment rule: odd codes calibrate, even codes are held out'); } }
let tau = null, cal = null, noWhy = '', calSpk = [];
if (calFrom) {
  if (planned) refuse('a speaker hold-out is scored only against adjudicated truth: give --truth, not --planned-labels');
  if (!SPL.sh.includes(meta.speaker)) refuse('--phones speaker ' + meta.speaker + ' is not a held-out speaker in SPLIT (' + (SPL.sh.join(' ') || 'none listed') + ')');
  const list = calFrom.split(',').map(fl => { let x; try { x = loadPhones(fs.readFileSync(fl, 'utf8')); } catch(e) { refuse(fl + ': ' + e.message); }
    if (!SPL.sc.includes(x.meta.speaker)) refuse(fl + ': speaker ' + x.meta.speaker + ' is not a calibration speaker in SPLIT (a held-out speaker never chooses tau)');
    ['havara', 'model', 'model_sha256', 'mock'].forEach(k => { if (x.meta[k] !== meta[k]) refuse(fl + ': ' + k + ' differs from the held-out file (' + x.meta[k] + ' / ' + meta[k] + ')'); });
    return x; });
  calSpk = list.map(x => x.meta.speaker); if (new Set(calSpk).size !== calSpk.length) refuse('a calibration speaker is given twice');
  const used = [meta.speaker, ...calSpk], extra = truths.filter(t => !used.includes(t.speaker)).map(t => t.speaker); if (extra.length) refuse('truth for ' + extra.join(' ') + ' has no phones file in this run');
  const hoTruth = truthFor(meta, '--phones'), calX = list.map((x, i) => ({heard:x.heard, truth:truthFor(x.meta, calFrom.split(',')[i])}));
  ({tau, cal, why:noWhy} = calibrate(calX, hv));   /* the held-out truth is not passed in: it cannot choose tau */
  const cell = (xs, part) => tally([].concat(...xs.map(x => runAll(x.heard, hv, tau, x.truth).filter(y => half(y.r.id) === part))));
  writePred(runAll(heard, hv, tau, hoTruth), tau, r => 'heldout-speaker/' + (half(r.id) === 'cal' ? 'calibration-pair' : 'heldout-pair'));
  console.log(`${meta.mock ? 'MOCK tokens (no audio; says nothing about any engine or reader). ' : ''}havara ${hv}; scored against ${TRUTHWORD}; tau ${tau === null ? 'NONE: no safe operating point (' + noWhy + '), every read to the grown-up' : tau} from calibration speakers ${calSpk.join(' ')} on calibration pairs only
  fit (calibration speakers x calibration pairs): ${cal ? f(cal) : 'n/a'}
  calibration speakers x held-out pairs: ${f(cell(calX, 'test'))}
  held-out speaker ${meta.speaker} x calibration pairs: ${f(cell([{heard, truth:hoTruth}], 'cal'))}
  HEADLINE held-out speaker ${meta.speaker} x held-out pairs: ${f(cell([{heard, truth:hoTruth}], 'test'))}
-> ${out}`);
  process.exit(0); }
if (!meta.mock && !planned) refuse('a real run is scored only on the frozen speaker split: --split SPLIT.json --calibrate-from <calibration speakers>; never a hand-picked --tau or one speaker calibrating on itself');   /* REV-SPEECH-TRUTH-2 MUST */
const truth = truthFor(meta, '--phones');
if (!planned && truths.length !== 1) refuse('without --split, give exactly one truth file (the --phones speaker)');
if (process.argv.includes('--calibrate')) ({tau, cal, why:noWhy} = calibrate([{heard, truth}], hv));
else { tau = Number(arg('--tau', .7)); if (!(isFinite(tau) && tau > 0 && tau <= 1)) refuse('--tau must be a number above 0 and at most 1'); }
const res = runAll(heard, hv, tau, truth), test = tally(res.filter(x => half(x.r.id) === 'test'));
writePred(res, tau, r => half(r.id));
console.log(`${meta.mock ? 'MOCK tokens (no audio). ' : ''}havara ${hv}; scored against ${TRUTHWORD}; ${tau === null ? 'NO SAFE OPERATING POINT (' + noWhy + '): every read goes to the grown-up' : 'tau ' + tau}${cal ? ' (calibrated on the calibration pairs: ' + f(cal) + ')' : ''}\nheld-out pairs, SAME speaker (pair split only, not a speaker hold-out; use --split --calibrate-from for that): ${f(test)}\n-> ${out}`);
