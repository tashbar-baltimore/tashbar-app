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
function tally(list){ const t = {right:0, rightAcc:0, fr:0, wrong:0, fg:0, det:0, none:0, noneUnc:0, unc:0};
  list.forEach(({r, d}) => { if (d.p === 'UNCERTAIN') t.unc++;
    if (r.proposed_label === 'RIGHT') { t.right++; if (d.p === 'RIGHT') t.rightAcc++; if (d.p === 'NOT_YET') t.fr++; }
    else if (r.proposed_label === 'NOT_YET') { t.wrong++; if (d.p === 'RIGHT') t.fg++; if (d.p === 'NOT_YET') t.det++; }
    else { t.none++; if (d.p === 'UNCERTAIN') t.noneUnc++; } }); return t; }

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
  { const heard = {}; rows.forEach(r => { heard[r.id] = {tokens:['m', 'a'], probs:[.99, .99], speech:.9}; }); const c = calibrate(heard, 'yeshivish');
    const all = rows.every(r => decide(r, heard[r.id], 'yeshivish', c.tau).p === 'UNCERTAIN'), ok = c.tau === null && all; if (!ok) bad++;
    console.log((ok ? 'ok   ' : 'FAIL ') + `calibration with no safe threshold: tau ${c.tau}, every read to the grown-up (${all})`); }
  { const c = calibrate({'P01-A': {tokens:['b', 'ɔ'], probs:[.9, .9], speech:.8}}, 'yeshivish'), ok = c.tau === null; if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + `calibration with one trial heard: tau ${c.tau} (${c.why})`); }
  /* ambiguity is only scoring: P40-B heard exactly as the target sounds gets an ordinary answer at runtime */
  { const d = decide(R('P40-B'), H(['l', 'ɛ', 'x', 'ɛ', 'm']), 'yeshivish', .7), ok = d.p === 'RIGHT'; if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + `P40-B at runtime: no row-id exception (${d.p}); its ambiguity is applied only when bench.js scores`); }

  /* speaker and pair hold-out (--split --calibrate-from): MOCK speakers only; the numbers describe made-up tokens, not any engine or reader */
  { const os = require('os'), cp = require('child_process'), d = fs.mkdtempSync(path.join(os.tmpdir(), 'adapter-split-')), me = __filename;
    const run = a => cp.spawnSync(process.execPath, [me, ...a], {encoding:'utf8'}), F = n => path.join(d, n);
    ['MOCK-V1', 'MOCK-V2', 'MOCK-V3'].forEach((v, i) => run(['--make-mock', F(v + '.jsonl'), '--seed', String(11 + i), '--speaker', v]));
    const pairs = [...new Set(rows.map(r => r.id.slice(0, 3)))], sp = (sc, sh) => { fs.writeFileSync(F('split.json'), JSON.stringify({pairs:{calibration:pairs.filter(p => +p.slice(1) % 2), heldout:pairs.filter(p => !(+p.slice(1) % 2))}, speakers:{calibration:sc, heldout:sh}})); return F('split.json'); };
    const chk = (what, a, re, code) => { const r = run(a), ok = r.status === code && re.test(r.stdout); if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok ? '' : ': exit ' + r.status + ' ' + r.stdout.slice(0, 200))); };
    chk('split run: tau from calibration speakers on calibration pairs; HEADLINE = held-out speaker x held-out pairs', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1', 'MOCK-V2'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl') + ',' + F('MOCK-V2.jsonl')], /from calibration speakers MOCK-V1 MOCK-V2[\s\S]*HEADLINE held-out speaker MOCK-V3 x held-out pairs/, 0);
    chk('split run writes only held-out-speaker rows marked by pair', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl')], /HEADLINE/, 0);
    { const txt = fs.readFileSync(F('p.csv'), 'utf8'), ok = /heldout-speaker\/heldout-pair/.test(txt) && /heldout-speaker\/calibration-pair/.test(txt) && !/,"(cal|test)"\n/.test(txt); if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + 'predictions say held-out speaker and which pair half'); }
    chk('a held-out speaker in --calibrate-from is refused', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1'], ['MOCK-V2', 'MOCK-V3']), '--calibrate-from', F('MOCK-V2.jsonl')], /REFUSED: .*not a calibration speaker/, 2);
    chk('a calibration speaker as --phones is refused', ['--phones', F('MOCK-V1.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl')], /REFUSED: .*not a held-out speaker/, 2);
    chk('a speaker on both sides of SPLIT is refused', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1', 'MOCK-V3'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl')], /REFUSED: a speaker is both/, 2);
    chk('the same calibration file twice is refused', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1'], ['MOCK-V3']), '--calibrate-from', F('MOCK-V1.jsonl') + ',' + F('MOCK-V1.jsonl')], /REFUSED: a calibration speaker is given twice/, 2);
    chk('--calibrate-from without --split is refused', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--calibrate-from', F('MOCK-V1.jsonl')], /REFUSED: --calibrate-from needs --split/, 2);
    fs.writeFileSync(F('bad.json'), JSON.stringify({pairs:{calibration:['P01'], heldout:['P01']}, speakers:{calibration:[], heldout:[]}}));
    chk('a SPLIT that puts a pair on both sides is refused', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', F('bad.json'), '--calibrate-from', F('MOCK-V1.jsonl')], /REFUSED: SPLIT pairs/, 2);
    chk('a different havara in a calibration file is refused', (() => { run(['--make-mock', F('L.jsonl'), '--seed', '3', '--speaker', 'MOCK-V1', '--havara', 'litvish']); return ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--split', sp(['MOCK-V1'], ['MOCK-V3']), '--calibrate-from', F('L.jsonl')]; })(), /REFUSED: .*havara differs/, 2);
    chk('plain --calibrate says it is a pair split only, not a speaker hold-out', ['--phones', F('MOCK-V3.jsonl'), '--out', F('p.csv'), '--calibrate'], /SAME speaker \(pair split only, not a speaker hold-out/, 0);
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
const runAll = (heard, hv, tau) => rows.map(r => ({r, d:decide(r, heard[r.id], hv, tau)}));
function calibrate(heardOrList, hv){ const list = Array.isArray(heardOrList) ? heardOrList : [heardOrList], amb = evalAmb(hv), grid = []; for (let t = .3; t <= .951; t += .05) grid.push(+t.toFixed(2));
  /* pooled over the calibration speakers, calibration pairs only: a held-out pair or speaker never chooses tau */
  const rs = grid.map(t => ({t, c:tally([].concat(...list.map(heard => runAll(heard, hv, t).filter(x => half(x.r.id) === 'cal' && !amb.has(x.r.id)))))}));
  const calRows = rows.filter(r => half(r.id) === 'cal' && !amb.has(r.id)), heardShare = list.reduce((s, heard) => s + calRows.filter(r => heard[r.id]).length, 0) / ((calRows.length * list.length) || 1);
  if (heardShare < .8) return {tau:null, cal:null, why:'only ' + Math.round(heardShare * 100) + '% of the calibration trials were heard'};
  /* a usable point must also say something: at least one right read accepted and one miss caught on the calibration half */
  const okT = rs.filter(x => x.c.right && x.c.wrong && x.c.none && x.c.fg === 0 && x.c.noneUnc === x.c.none && x.c.rightAcc > 0 && x.c.det > 0).map(x => Object.assign(x, {cost:3 * x.c.fr + x.c.unc}));
  const best = okT.sort((a, b) => a.cost - b.cost || b.t - a.t)[0]; return best ? {tau:best.t, cal:best.c} : {tau:null, cal:null, why:'no threshold is safe and useful on the calibration half'}; }
if (process.argv.includes('--self-test')) selfTest();
const src = arg('--phones'), out = arg('--out'); if (!src || !out) { console.log('usage: see the top of adapter.js'); process.exit(2); }
const refuse = m => { console.log('REFUSED: ' + m); process.exit(2); };
let heard, meta; try { ({heard, meta} = loadPhones(fs.readFileSync(src, 'utf8'))); } catch(e) { refuse(e.message); }
const hv = arg('--havara', meta.havara);
if (hv !== meta.havara) refuse('the phones file is for ' + meta.havara + ', not ' + hv);
/* speaker hold-out: --split SPLIT.json --calibrate-from cal1.jsonl,cal2.jsonl (calibration speakers) and --phones = a held-out speaker */
const calFrom = arg('--calibrate-from');
if (calFrom && !arg('--split')) refuse('--calibrate-from needs --split SPLIT.json (which pairs and speakers calibrate is fixed before recording)');
if (arg('--split')) { let sp; try { sp = JSON.parse(fs.readFileSync(arg('--split'), 'utf8')); } catch(e) { refuse('--split is not readable JSON'); }
  const all = [...new Set(rows.map(r => r.id.slice(0, 3)))], c = (sp.pairs || {}).calibration || [], h = (sp.pairs || {}).heldout || [];
  if (c.some(p => h.includes(p)) || [...c, ...h].sort().join() !== all.sort().join()) refuse('SPLIT pairs must cover every pair once: calibration or held out');
  const sc = (sp.speakers || {}).calibration || [], sh = (sp.speakers || {}).heldout || [];
  if (sc.some(x => sh.includes(x))) refuse('a speaker is both calibration and held out in SPLIT');
  SPL = {cal:new Set(c), sc, sh}; }
let tau = null, cal = null, noWhy = '', calSpk = [];
if (calFrom) {
  if (!SPL.sh.includes(meta.speaker)) refuse('--phones speaker ' + meta.speaker + ' is not a held-out speaker in SPLIT (' + (SPL.sh.join(' ') || 'none listed') + ')');
  const list = calFrom.split(',').map(f => { let x; try { x = loadPhones(fs.readFileSync(f, 'utf8')); } catch(e) { refuse(f + ': ' + e.message); }
    if (!SPL.sc.includes(x.meta.speaker)) refuse(f + ': speaker ' + x.meta.speaker + ' is not a calibration speaker in SPLIT (a held-out speaker never chooses tau)');
    ['havara', 'model', 'model_sha256', 'mock'].forEach(k => { if (x.meta[k] !== meta[k]) refuse(f + ': ' + k + ' differs from the held-out file (' + x.meta[k] + ' / ' + meta[k] + ')'); });
    return x; });
  calSpk = list.map(x => x.meta.speaker); if (new Set(calSpk).size !== calSpk.length) refuse('a calibration speaker is given twice');
  ({tau, cal, why:noWhy} = calibrate(list.map(x => x.heard), hv));
  const amb = evalAmb(hv), cell = (hs, part) => tally([].concat(...hs.map(h => runAll(h, hv, tau).filter(x => half(x.r.id) === part && !amb.has(x.r.id)))));
  const calH = list.map(x => x.heard), f = t => `right ${t.rightAcc}/${t.right} (false red ${t.fr}), misses caught ${t.det}/${t.wrong} (false green ${t.fg}), no-evidence to grown-up ${t.noneUnc}/${t.none}, uncertain ${t.unc}`;
  const res = runAll(heard, hv, tau), esc = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
  fs.writeFileSync(out, ['id,prediction,confidence,engine,engine_version,latency_ms,cost,evidence,havara,split'].concat(res.map(({r, d}) =>
    [r.id, d.p, d.conf == null ? '' : d.conf.toFixed(3), 'phone-adapter' + (meta.mock ? '-MOCK' : ''), meta.model + ' ' + meta.model_sha256 + ' tau=' + (tau === null ? 'none' : tau), (heard[r.id] || {}).latency_ms || 0, 0, d.why || '', hv, 'heldout-speaker/' + (half(r.id) === 'cal' ? 'calibration-pair' : 'heldout-pair')].map(esc).join(','))).join('\n') + '\n');
  console.log(`${meta.mock ? 'MOCK tokens (no audio; says nothing about any engine or reader). ' : ''}havara ${hv}; tau ${tau === null ? 'NONE: no safe operating point (' + noWhy + '), every read to the grown-up' : tau} from calibration speakers ${calSpk.join(' ')} on calibration pairs only
  fit (calibration speakers x calibration pairs): ${cal ? f(cal) : 'n/a'}
  calibration speakers x held-out pairs: ${f(cell(calH, 'test'))}
  held-out speaker ${meta.speaker} x calibration pairs: ${f(cell([heard], 'cal'))}
  HEADLINE held-out speaker ${meta.speaker} x held-out pairs: ${f(cell([heard], 'test'))}
ambiguous for ${hv} (scoring only): ${[...amb].join(' ') || 'none'}\n-> ${out}`);
  process.exit(0); }
if (process.argv.includes('--calibrate')) ({tau, cal, why:noWhy} = calibrate(heard, hv));
else { tau = Number(arg('--tau', .7)); if (!(isFinite(tau) && tau > 0 && tau <= 1)) refuse('--tau must be a number above 0 and at most 1'); }
const amb = evalAmb(hv), res = runAll(heard, hv, tau), test = tally(res.filter(x => half(x.r.id) === 'test' && !amb.has(x.r.id)));
const esc = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
const csv = ['id,prediction,confidence,engine,engine_version,latency_ms,cost,evidence,havara,split'].concat(res.map(({r, d}) =>
  [r.id, d.p, d.conf == null ? '' : d.conf.toFixed(3), 'phone-adapter' + (meta.mock ? '-MOCK' : ''), meta.model + ' ' + meta.model_sha256 + ' tau=' + (tau === null ? 'none' : tau), (heard[r.id] || {}).latency_ms || 0, 0, d.why || '', hv, half(r.id)].map(esc).join(',')));
fs.writeFileSync(out, csv.join('\n') + '\n');
const f = t => `right ${t.rightAcc}/${t.right} (false red ${t.fr}), misses caught ${t.det}/${t.wrong} (false green ${t.fg}), no-evidence to grown-up ${t.noneUnc}/${t.none}, uncertain ${t.unc}`;
console.log(`${meta.mock ? 'MOCK tokens (no audio). ' : ''}havara ${hv}, ${tau === null ? 'NO SAFE OPERATING POINT (' + noWhy + '): every read goes to the grown-up' : 'tau ' + tau}${cal ? ' (calibrated on the calibration pairs: ' + f(cal) + ')' : ''}\nheld-out pairs, SAME speaker (pair split only, not a speaker hold-out; use --split --calibrate-from for that): ${f(test)}\nambiguous for ${hv} (scoring only, never a runtime exception): ${[...amb].join(' ') || 'none'}\n-> ${out}`);
