/* SPEECH-ENGINES scorer. PRIVATE, ADULT ONLY. Compares engines ONLY against explicit human ground truth: each speaker's
   actual-truth.csv from kit.js resolve (two blind listeners, a blind adjudicator; the target enters only at the end), never the planned
   label. The split is the frozen SPLIT.json: any threshold is chosen ONLY on calibration speakers x calibration pairs; the HEADLINE is
   held-out speakers x held-out pairs. Nothing is tuned on held-out data.

   Decisions (fixed here, before any recording):
     meta-fc   speech gate first: the Meta model heard speech in under 20% of frames -> UNCERTAIN (on silence, noise and a hum the forced
               choice still "picks" a card's reading with margins up to 11.9 nats: CONTROL-RECEIPT.md). Then margin = target score minus
               the best other choice: >= tau RIGHT, <= -tau NOT_YET, between UNCERTAIN. tau = the smallest value on a fixed grid whose
               calibration false green (actually NOT_YET, said RIGHT) is <= 2%; no such tau -> no operating point, every row UNCERTAIN.
     allo      speech gate first (Meta's speech share for the same clip; Allosaurus alone invents phones on a plain tone), then heard phones (canon) against each choice by edit distance: the target closer than every other by >= 1 -> RIGHT, a wrong
               reading closer than the target by >= 1 -> NOT_YET, else (or nothing heard) UNCERTAIN. Nothing tuned.
     whisper   NEGATIVE CONTROL: Hebrew text with every mark removed equal to the target's letters -> RIGHT; no text or no_speech_prob
               > 0.6 -> UNCERTAIN; else NOT_YET. It cannot hear nekudos; its false greens on vowel mistakes are the point of it.
     meta-free is scored by the reviewed adapter.js (same phones format), not here.
   Truth labels: RIGHT and NOT_YET are scored; NO_EVIDENCE must come out UNCERTAIN (anything else is a no-evidence failure);
   AMBIGUOUS and UNRESOLVED are counted apart and never scored.

   node score.js --heard V3.jsonl[,V4.jsonl] --truth-dir D --split SPLIT.json --calibrate-from V1.jsonl,V2.jsonl --out report.md
     (D holds one folder per speaker with actual-truth.csv, e.g. D/V1/actual-truth.csv)
   node score.js --self-test        (MOCK heard lines and MOCK truth: the numbers describe made-up data, never an engine or a reader) */
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const {parseCSV, canon, consonants} = require('../hebrew.js');
const CSV = path.join(__dirname, '../../../../docs/kriah/royal/SPEECH-BENCHMARK-100.csv');
const ROWS = parseCSV(fs.readFileSync(CSV, 'utf8')), IDS = new Set(ROWS.map(r => r.id)), GROUP = Object.fromEntries(ROWS.map(r => [r.id, r.group]));
const TARGET = Object.fromEntries(ROWS.map(r => [r.id, r.target]));
const LABELS = ['RIGHT', 'NOT_YET', 'NO_EVIDENCE', 'UNRESOLVED', 'AMBIGUOUS'];
const ENG = ['meta-fc', 'allo', 'whisper'];
const GATE = 0.2, FG_MAX = 0.02, GRID = Array.from({length: 61}, (_, i) => +(i * 0.5).toFixed(1));
class Refused extends Error {}
const pair = id => id.split('-')[0];

function readTruth(file){ const t = parseCSV(fs.readFileSync(file, 'utf8')); if (!t.length) throw new Refused('empty truth ' + file);
  if (Object.keys(t[0]).join() !== 'speaker,id,havara,actual_label,mock') throw new Refused('truth columns must be speaker,id,havara,actual_label,mock (kit.js resolve)');
  const sp = t[0].speaker, mk = t[0].mock, hv = t[0].havara, label = {};
  if (!(mk === 'true' ? /^MOCK-V\d{1,2}$/ : mk === 'false' ? /^V\d{1,2}$/ : /^$/).test(sp)) throw new Refused('truth speaker must be a code (V1 / MOCK-V1), never a name');
  t.forEach(r => { if (r.speaker !== sp || r.mock !== mk || r.havara !== hv) throw new Refused('truth mixes speaker, havara or mock: one file per speaker');
    if (!IDS.has(r.id) || label[r.id]) throw new Refused('truth ' + r.id + ' unknown or twice'); if (!LABELS.includes(r.actual_label)) throw new Refused('truth label ' + r.actual_label);
    label[r.id] = r.actual_label; });
  if (Object.keys(label).length !== 100) throw new Refused('truth for ' + sp + ' has ' + Object.keys(label).length + ' clips, not 100');
  return {speaker: sp, mock: mk === 'true', havara: hv, label}; }

function readHeard(file){ const L = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l, i) => { try { return JSON.parse(l); } catch (e) { throw new Refused(file + ' line ' + (i + 1) + ' is not JSON'); } });
  if (!L.length) throw new Refused('empty heard file ' + file);
  const sp = L[0].speaker, mk = L[0].mock, hv = L[0].havara, by = {};
  L.forEach(r => { if (r.control) throw new Refused('control probes are not trials: ' + r.id);
    if (r.speaker !== sp || r.mock !== mk || r.havara !== hv) throw new Refused(file + ': one speaker, havara and mock status per file');
    if (!ENG.includes(r.engine) && r.engine !== 'meta-free') throw new Refused('unknown engine ' + r.engine);
    if (!IDS.has(r.id)) throw new Refused('heard ' + r.id + ' is not a benchmark clip');
    const k = r.engine + ' ' + r.id; if (by[k]) throw new Refused('heard ' + k + ' twice'); by[k] = r; });
  if (!(mk === true ? /^MOCK-V\d{1,2}$/ : mk === false ? /^V\d{1,2}$/ : /^$/).test(sp)) throw new Refused('heard speaker must be a code (V1 / MOCK-V1), never a name');
  return {speaker: sp, mock: mk, havara: hv, by}; }

function readSplit(file){ const s = JSON.parse(fs.readFileSync(file, 'utf8')), P = s.pairs || {}, S = s.speakers || {};
  if (!Array.isArray(P.calibration) || !Array.isArray(P.heldout)) throw new Refused('SPLIT must have pairs.calibration and pairs.heldout');
  const cal = new Set(P.calibration), held = new Set(P.heldout); for (const p of cal) if (held.has(p)) throw new Refused('pair ' + p + ' is in both halves');
  return {cal, held, rule: S.rule || ''}; }
const speakerHalf = sp => (+sp.replace(/^(MOCK-)?V/, '')) % 2 ? 'calibration' : 'held_out';   /* the enrollment rule the kit fixed: odd calibrate, even held out */

const ed = (a, b) => { const D = Array.from({length: a.length + 1}, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 0; j <= b.length; j++) D[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return D[a.length][b.length]; };

function decide(eng, r, tau, gate){
  if (!r) return {p: 'UNCERTAIN', why: 'not heard'};
  if (eng === 'meta-fc') {
    if (!(r.speech >= GATE)) return {p: 'UNCERTAIN', why: 'speech gate'};
    if (!r.choices || !r.choices.length || !r.scores || r.scores.some(v => v == null)) return {p: 'UNCERTAIN', why: 'no scorable choices'};
    if (tau == null) return {p: 'UNCERTAIN', why: 'no operating point'};
    const ti = r.choices.findIndex(c => c.is_target), other = Math.max(...r.scores.filter((_, k) => k !== ti)), m = r.scores[ti] - other;
    return m >= tau ? {p: 'RIGHT', m} : m <= -tau ? {p: 'NOT_YET', m} : {p: 'UNCERTAIN', why: 'small margin', m}; }
  if (eng === 'allo') {
    if (!(gate >= GATE)) return {p: 'UNCERTAIN', why: 'speech gate (Allosaurus invents phones on a plain tone: CONTROL receipt)'};
    const h = canon((r.tokens || []).filter(t => t !== '|')); if (!h.length || !r.choices || !r.choices.length) return {p: 'UNCERTAIN', why: 'nothing heard or no choices'};
    const sp = a => a.flatMap(x => [...x]);   /* Allosaurus has no single eɪ / oɪ / aɪ / ɔɪ / oʊ: both sides are compared letter by letter */
    const d = r.choices.map(c => ed(sp(h), sp(canon(c.phones.filter(t => t !== '|'))))), ti = r.choices.findIndex(c => c.is_target), dt = d[ti], dmin = Math.min(...d.filter((_, k) => k !== ti));
    return dt + 1 <= dmin ? {p: 'RIGHT'} : dmin + 1 <= dt ? {p: 'NOT_YET'} : {p: 'UNCERTAIN', why: 'tie'}; }
  if (eng === 'whisper') {
    if (!r.text || r.no_speech_prob > 0.6) return {p: 'UNCERTAIN', why: 'no text'};
    return consonants(r.text).replace(/[^\u05D0-\u05EA ]/g, '') === consonants(TARGET[r.id]) ? {p: 'RIGHT'} : {p: 'NOT_YET'}; }
  throw new Refused('engine ' + eng); }

function tally(list){ const c = {n: 0, right_ok: 0, right_red: 0, right_unc: 0, wrong_ok: 0, wrong_green: 0, wrong_unc: 0, noev: 0, noev_ok: 0, apart: 0, lat: []};
  list.forEach(({t, p, lat}) => { if (lat != null) c.lat.push(lat);
    if (t === 'AMBIGUOUS' || t === 'UNRESOLVED') { c.apart++; return; }
    if (t === 'NO_EVIDENCE') { c.noev++; if (p === 'UNCERTAIN') c.noev_ok++; return; }
    c.n++; if (t === 'RIGHT') c[p === 'RIGHT' ? 'right_ok' : p === 'NOT_YET' ? 'right_red' : 'right_unc']++; else c[p === 'NOT_YET' ? 'wrong_ok' : p === 'RIGHT' ? 'wrong_green' : 'wrong_unc']++; });
  return c; }
const wilson = (k, n) => { if (!n) return '-'; const z = 1.96, p = k / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d; return `${(100 * p).toFixed(1)}% [${(100 * Math.max(0, c - h)).toFixed(0)}-${(100 * Math.min(1, c + h)).toFixed(0)}]`; };
const pct = a => { if (!a.length) return '-'; const s = a.slice().sort((x, y) => x - y), q = f => s[Math.min(s.length - 1, Math.floor(f * s.length))]; return q(0.5) + ' / ' + q(0.95); };

function calibrate(cals, split){ const rows = [];
  cals.forEach(({h, t}) => Object.values(h.by).filter(r => r.engine === 'meta-fc' && split.cal.has(pair(r.id))).forEach(r => rows.push({r, t: t.label[r.id]})));
  const wrong = rows.filter(x => x.t === 'NOT_YET'); if (!wrong.length) return null;
  for (const tau of GRID) { const fg = wrong.filter(x => decide('meta-fc', x.r, tau).p === 'RIGHT').length / wrong.length; if (fg <= FG_MAX) return tau; }
  return null; }

function score(o){
  const split = readSplit(o.split), truths = {};
  fs.readdirSync(o.truthDir).forEach(d => { const f = path.join(o.truthDir, d, 'actual-truth.csv'); if (fs.existsSync(f)) { const t = readTruth(f); if (truths[t.speaker]) throw new Refused('two truth files for ' + t.speaker); truths[t.speaker] = t; } });
  const load = files => files.map(f => { const h = readHeard(f), t = truths[h.speaker]; if (!t) throw new Refused('no truth for ' + h.speaker);
    if (t.havara !== h.havara || t.mock !== h.mock) throw new Refused(h.speaker + ': truth and heard differ in havara or mock status'); return {h, t}; });
  const cal = load(o.calFrom), test = load(o.heard), all = cal.concat(test), mock = all[0].h.mock;
  if (all.some(x => x.h.mock !== mock)) throw new Refused('mock and real files mixed');
  const seen = new Set(); all.forEach(x => { if (seen.has(x.h.speaker)) throw new Refused(x.h.speaker + ' given twice'); seen.add(x.h.speaker); });
  if (!mock) { cal.forEach(x => { if (speakerHalf(x.h.speaker) !== 'calibration') throw new Refused(x.h.speaker + ' is a held-out speaker (enrollment rule): it cannot calibrate'); });
    test.forEach(x => { if (speakerHalf(x.h.speaker) !== 'held_out') throw new Refused(x.h.speaker + ' is a calibration speaker: it is not a held-out result'); }); }
  const tau = calibrate(cal, split);
  const L = [`# SPEECH-ENGINES report${mock ? ' — MOCK DATA: made-up heard lines and made-up truth, NOT a voice result, NOT any engine\'s accuracy' : ''}`, '',
    `Truth: blind listeners' adjudicated actual labels (kit.js resolve), never the planned label. Calibration speakers: ${cal.map(x => x.h.speaker).join(', ')} on ${split.cal.size} calibration pairs. HEADLINE: held-out speakers ${test.map(x => x.h.speaker).join(', ')} x ${split.held.size} held-out pairs. Havara ${all[0].h.havara} (provisional map).`,
    `meta-fc tau (from calibration only, false green <= 2%): ${tau == null ? 'NONE: no safe operating point, every meta-fc row is UNCERTAIN' : tau + ' nats'}. Speech gate ${GATE}. allo: untuned edit distance. whisper: negative control.`, '',
    '| engine | N scored | right kept (95% CI) | false red | false green (wrong said RIGHT) | wrong caught | to grown-up (UNCERTAIN) | no-evidence to grown-up | apart (ambiguous/unresolved) | latency ms median / p95 |', '|---|---|---|---|---|---|---|---|---|---|'];
  const res = {};
  for (const e of ENG) { const list = [];
    test.forEach(({h, t}) => Object.values(h.by).filter(r => r.engine === e && split.held.has(pair(r.id))).forEach(r => { const m = h.by['meta-fc ' + r.id] || h.by['meta-free ' + r.id];
      list.push({id: r.id, t: t.label[r.id], p: decide(e, r, e === 'meta-fc' ? tau : null, m ? m.speech : undefined).p, lat: r.latency_ms}); }));
    if (!list.length) { L.push(`| ${e} | not run | | | | | | | | |`); continue; }
    const c = tally(list), R = c.right_ok + c.right_red + c.right_unc, W = c.wrong_ok + c.wrong_green + c.wrong_unc; res[e] = c;
    L.push(`| ${e}${e === 'whisper' ? ' (negative control)' : ''} | ${c.n} | ${wilson(c.right_ok, R)} | ${wilson(c.right_red, R)} | ${wilson(c.wrong_green, W)} | ${wilson(c.wrong_ok, W)} | ${c.right_unc + c.wrong_unc} | ${c.noev_ok}/${c.noev} | ${c.apart} | ${pct(c.lat)} |`);
    const g = {}; list.forEach(x => (g[GROUP[x.id]] = g[GROUP[x.id]] || []).push(x));
    res[e].groups = Object.fromEntries(Object.entries(g).map(([k, v]) => { const q = tally(v); return [k, `green ${q.wrong_green}/${q.wrong_ok + q.wrong_green + q.wrong_unc}, kept ${q.right_ok}/${q.right_ok + q.right_red + q.right_unc}, uncertain ${q.right_unc + q.wrong_unc}`]; })); }
  L.push('', '## By category (held-out)', ''); for (const e of Object.keys(res)) { L.push(`**${e}**`, ''); Object.entries(res[e].groups).forEach(([k, v]) => L.push(`- ${k}: ${v}`)); L.push(''); }
  L.push('Screening bar for an ASSISTED mode only (not autonomous scoring, not children): >= 95% right kept, >= 95% wrong caught, <= 2% false green on clear wrong reads, 100% no-evidence to the grown-up, judged on the intervals, per sound class. Adult results say nothing about children.');
  if (o.out) fs.writeFileSync(o.out, L.join('\n') + '\n');
  return {tau, res, text: L.join('\n')}; }

function selfTest(){ let ok = 0, bad = 0; const t = (w, v) => { if (v === true) ok++; else { bad++; console.log('FAIL', w, v); } };
  const D = fs.mkdtempSync(path.join(os.tmpdir(), 'se-score-')), H = require('./hyps.js').build(ROWS, 'yeshivish');
  const SPL = path.join(__dirname, '../../../../docs/kriah/royal/speech-kit/SPLIT.json');
  /* MOCK speaker: reads every card as planned (truth = plan), except the ones listed; the mock engine's forced-choice margin is +-m */
  const mk = (sp, o = {}) => { fs.mkdirSync(path.join(D, 'truth', sp), {recursive: true});
    const tr = ['speaker,id,havara,actual_label,mock'].concat(ROWS.map(r => { let l = o.truth && o.truth[r.id] || (r.proposed_label === 'RIGHT' ? 'RIGHT' : r.proposed_label === 'NOT_YET' ? 'NOT_YET' : 'NO_EVIDENCE'); if (H.items[r.id].ambiguous && l !== 'NO_EVIDENCE') l = 'AMBIGUOUS'; return `"${sp}","${r.id}","yeshivish","${l}","true"`; }));
    fs.writeFileSync(path.join(D, 'truth', sp, 'actual-truth.csv'), tr.join('\n') + '\n');
    const lines = []; ROWS.forEach(r => { const h = H.items[r.id], said = (o.truth && o.truth[r.id]) || r.proposed_label, ch = h.choices;
      const ti = ch.findIndex(c => c.is_target), s = ch.map((c, k) => k === ti ? (said === 'RIGHT' ? -5 : -5 - (o.m || 4)) : (said === 'RIGHT' ? -5 - (o.m || 4) : -5));
      if (o.flip && o.flip.includes(r.id)) s.reverse();
      lines.push({id: r.id, engine: 'meta-fc', speaker: sp, havara: 'yeshivish', mock: true, choices: ch, scores: ch.length ? s : [], speech: r.group === 'no reliable evidence' ? (o.noevSpeech || 0.02) : 0.7, latency_ms: 200});
      const best = ch.length ? (said === 'RIGHT' ? ch[ti] : ch.find((c, k) => k !== ti)) : null;
      lines.push({id: r.id, engine: 'allo', speaker: sp, havara: 'yeshivish', mock: true, choices: ch, tokens: best && r.group !== 'no reliable evidence' ? best.phones : [], latency_ms: 40});
      lines.push({id: r.id, engine: 'whisper', speaker: sp, havara: 'yeshivish', mock: true, text: r.group === 'no reliable evidence' ? '' : (said === 'RIGHT' ? r.target : r.planned_utterance), no_speech_prob: r.group === 'no reliable evidence' ? 1 : 0.1, latency_ms: 1000}); });
    const f = path.join(D, sp + '.jsonl'); fs.writeFileSync(f, lines.map(x => JSON.stringify(x)).join('\n') + '\n'); return f; };
  const v1 = mk('MOCK-V1'), v3 = mk('MOCK-V3'), v2 = mk('MOCK-V2'), v4 = mk('MOCK-V4', {flip: ['P02-B', 'P04-B']});
  const run = (o) => { try { return score(Object.assign({split: SPL, truthDir: path.join(D, 'truth')}, o)); } catch (e) { if (e instanceof Refused) return {refused: e.message}; throw e; } };
  const r = run({heard: [v2], calFrom: [v1, v3]});
  t('mock run labelled MOCK in the report', /MOCK DATA/.test(r.text || '') || r);
  t('tau chosen from calibration speakers', r.tau === 0 || r.tau > 0 || r.tau);
  t('mock clean speaker: meta-fc no false green', r.res['meta-fc'].wrong_green === 0 || r.res['meta-fc']);
  t('whisper negative control: false greens on vowel mistakes (bare letters match)', r.res.whisper.wrong_green > 0 || r.res.whisper);
  t('no-evidence probes all go to the grown-up (speech gate)', r.res['meta-fc'].noev_ok === r.res['meta-fc'].noev || r.res['meta-fc']);
  const r4 = run({heard: [v4], calFrom: [v1, v3]}); t('a swapped card is a false green or red, never hidden', (r4.res['meta-fc'].wrong_green + r4.res['meta-fc'].right_red) >= 1 || r4.res['meta-fc']);
  const v6 = mk('MOCK-V6', {noevSpeech: 0.5}), r6 = run({heard: [v6], calFrom: [v1, v3]}); t('no-evidence with speech-like frames and no choices still UNCERTAIN', r6.res['meta-fc'].noev_ok === r6.res['meta-fc'].noev || r6.res['meta-fc']);
  const vt = mk('MOCK-V8', {truth: {'P02-A': 'NOT_YET'}}), r8 = run({heard: [vt], calFrom: [v1, v3]});
  const W = x => x.res['meta-fc'].wrong_ok + x.res['meta-fc'].wrong_green + x.res['meta-fc'].wrong_unc;
  t('truth is what was heard, not the plan (P02-A planned RIGHT, heard wrong: one more wrong trial)', W(r8) === W(r) + 1 || [W(r8), W(r)]);
  t('allo behind the speech gate: phones on a non-speech clip are never scored', decide('allo', {tokens: ['b', 'ɔ'], choices: H.items['P01-B'].choices}, null, 0.0).p === 'UNCERTAIN' && decide('allo', {tokens: ['b', 'ɔ'], choices: H.items['P01-B'].choices}, null, 0.7).p === 'RIGHT' || 'no');
  t('speaker given twice refused', /twice/.test(run({heard: [v2], calFrom: [v1, v2]}).refused || ''));
  fs.appendFileSync(v2, JSON.stringify({id: 'CTRL-SILENCE', engine: 'meta-fc', speaker: 'MOCK-V2', havara: 'yeshivish', mock: true, control: 'not speech'}) + '\n');
  t('control probe in a trial file refused', /control/.test(run({heard: [v2], calFrom: [v1, v3]}).refused || ''));
  const real = path.join(D, 'real.jsonl'); fs.writeFileSync(real, JSON.stringify({id: 'P01-A', engine: 'meta-fc', speaker: 'V2', havara: 'yeshivish', mock: false}) + '\n');
  t('real heard file without its truth refused', /no truth/.test(run({heard: [real], calFrom: [v1]}).refused || ''));
  const nm = path.join(D, 'name.jsonl'); fs.writeFileSync(nm, JSON.stringify({id: 'P01-A', engine: 'allo', speaker: 'Yosef', havara: 'yeshivish', mock: false}) + '\n');
  t('a name as speaker refused', /never a name/.test(run({heard: [nm], calFrom: [v1]}).refused || ''));
  fs.writeFileSync(path.join(D, 'truth', 'MOCK-V3', 'actual-truth.csv'), 'speaker,id,havara,actual_label,mock\n"MOCK-V3","P01-A","yeshivish","RIGHT","true"\n');
  t('a truth file missing clips refused', /not 100/.test(run({heard: [v4], calFrom: [v1]}).refused || ''));
  fs.rmSync(D, {recursive: true, force: true});
  console.log(`score self-test: ${ok} ok, ${bad} fails (MOCK data only)`); process.exit(bad ? 1 : 0); }

if (require.main === module){ const a = process.argv.slice(2), g = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  if (a.includes('--self-test')) selfTest();
  if (g('--out') && fs.existsSync(g('--out'))) fs.unlinkSync(g('--out'));
  try { const r = score({heard: (g('--heard') || '').split(',').filter(Boolean), truthDir: g('--truth-dir'), split: g('--split'), calFrom: (g('--calibrate-from') || '').split(',').filter(Boolean), out: g('--out')}); console.log(r.text); }
  catch (e) { if (e instanceof Refused || e.code === 'ENOENT') { console.log('REFUSED: ' + e.message); process.exit(2); } throw e; } }
module.exports = {decide, score, Refused};
