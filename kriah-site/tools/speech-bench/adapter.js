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
   tau is calibrated (--calibrate): rows of odd pairs (P01, P03, ...) are the calibration half; tau is the grid value with no false green and every
   no-evidence row to the grown-up on that half, and the lowest cost (false red 3, sent to the grown-up 1; ties: the higher tau); the even half is held out and reported apart.

   node adapter.js --make-mock mock.jsonl [--havara yeshivish] [--seed 7]     (made-up token sequences from the CSV; MOCK, never audio)
   node adapter.js --phones mock.jsonl --out pred.csv [--havara h] [--tau .7 | --calibrate]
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
function makeMock(out, hv, seed){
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
    lines.push(JSON.stringify({id:r.id, tokens, probs, speech, havara:hv, model:'MOCK (no audio, no model)', model_sha256:'mock', latency_ms:0, mock:true, kind})); });
  fs.writeFileSync(out, lines.join('\n') + '\n'); console.log(`mock: ${lines.length} rows (${JSON.stringify(kinds)}) -> ${out}`); }

/* ---------- decisions ---------- */
function decide(r, h, hv, tau){
  if (!h || !h.tokens || !h.tokens.length || !(h.speech >= .2)) return {p:'UNCERTAIN', why:'no speech'};
  if (h.tokens.length !== h.probs.length || h.probs.some(p => !(typeof p === 'number' && p >= 0 && p <= 1))) return {p:'UNCERTAIN', why:'bad model output'};
  const T = (canon(phones(r.target, hv)) || []).filter(t => t !== '|'); if (!T.length) return {p:'UNCERTAIN', why:'target cannot be read phonetically'};
  const H = canon(h.tokens.map(String)), keep = H.map(t => t !== '|'), Hs = H.filter((t, i) => keep[i]), Ps = h.probs.filter((p, i) => keep[i]);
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
const half = id => (parseInt(id.slice(1), 10) % 2 ? 'cal' : 'test');
function tally(list){ const t = {right:0, rightAcc:0, fr:0, wrong:0, fg:0, det:0, none:0, noneUnc:0, unc:0};
  list.forEach(({r, d}) => { if (d.p === 'UNCERTAIN') t.unc++;
    if (r.proposed_label === 'RIGHT') { t.right++; if (d.p === 'RIGHT') t.rightAcc++; if (d.p === 'NOT_YET') t.fr++; }
    else if (r.proposed_label === 'NOT_YET') { t.wrong++; if (d.p === 'RIGHT') t.fg++; if (d.p === 'NOT_YET') t.det++; }
    else { t.none++; if (d.p === 'UNCERTAIN') t.noneUnc++; } }); return t; }

const INV = Object.fromEntries(Object.keys(HAVARA).map(h => [h, inventory(h)]));
if (process.argv.includes('--self-test')) {   /* fixed MOCK token sequences with known answers (no audio) */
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
  ['yeshivish', 'chassidish'].forEach(h => { const c = parseCSV(fs.readFileSync(path.join(path.dirname(CSV), 'SPEECH-BENCHMARK-100-CORRECTIONS.csv'), 'utf8')).filter(x => x.havara.split('|').includes(h)).map(x => x.id).sort().join(' ');
    const want = h === 'chassidish' ? 'P10-B P40-B' : 'P40-B'; if (c !== want) bad++; console.log((c === want ? 'ok   ' : 'FAIL ') + `${h}: rows the grown-up always decides (corrections): ${c}`); });
  console.log(bad ? bad + ' FAIL' : 'all ok'); process.exit(bad ? 1 : 0); }
if (process.argv.includes('--make-mock')) { makeMock(arg('--make-mock'), arg('--havara', 'yeshivish'), +arg('--seed', 7)); process.exit(0); }
const src = arg('--phones'), out = arg('--out'); if (!src || !out) { console.log('usage: see the top of adapter.js'); process.exit(2); }
const heard = Object.fromEntries(fs.readFileSync(src, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)).map(h => [h.id, h]));
const hvs = new Set(Object.values(heard).map(h => h.havara)); const hv = arg('--havara', [...hvs][0] || 'yeshivish');
if (!HAVARA[hv]) { console.log('unknown havara ' + hv); process.exit(2); }
if ([...hvs].some(x => x && x !== hv)) { console.log('REFUSED: the phones file is for ' + [...hvs].join(',') + ', not ' + hv); process.exit(2); }
/* a correction (SPEECH-BENCHMARK-100-CORRECTIONS.csv) that makes a row AMBIGUOUS for this havara: the adapter never answers it, the grown-up does */
const CORR = path.join(path.dirname(CSV), 'SPEECH-BENCHMARK-100-CORRECTIONS.csv');
const amb = new Set((fs.existsSync(CORR) ? parseCSV(fs.readFileSync(CORR, 'utf8')) : []).filter(c => c.corrected_label === 'AMBIGUOUS' && c.havara.split('|').includes(hv)).map(c => c.id));
const run = tau => rows.map(r => ({r, d:amb.has(r.id) ? {p:'UNCERTAIN', why:'cannot be heard in ' + hv + ' havara (correction)'} : decide(r, heard[r.id], hv, tau)}));
let tau = +arg('--tau', .7), cal = null;
if (process.argv.includes('--calibrate')) {
  const grid = []; for (let t = .3; t <= .951; t += .05) grid.push(+t.toFixed(2));
  const rs = grid.map(t => ({t, c:tally(run(t).filter(x => half(x.r.id) === 'cal' && !amb.has(x.r.id)))}));
  /* hard limits: no miss accepted, every no-evidence row to the grown-up; then the fewest costly mistakes: a false red (telling a boy who read
     right that he did not) costs 3, a read sent to the grown-up costs 1. Ties: the higher tau (more careful). */
  const okT = rs.filter(x => x.c.fg === 0 && x.c.noneUnc === x.c.none).map(x => Object.assign(x, {cost:3 * x.c.fr + x.c.unc}));
  const best = okT.sort((a, b) => a.cost - b.cost || b.t - a.t)[0]; tau = best ? best.t : grid[grid.length - 1]; cal = rs.find(x => x.t === tau).c; }
const res = run(tau), test = tally(res.filter(x => half(x.r.id) === 'test' && !amb.has(x.r.id)));
const meta = Object.values(heard)[0] || {}, esc = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
const csv = ['id,prediction,confidence,engine,engine_version,latency_ms,cost,evidence,havara,split'].concat(res.map(({r, d}) =>
  [r.id, d.p, d.conf == null ? '' : d.conf.toFixed(3), 'phone-adapter' + (meta.mock ? '-MOCK' : ''), (meta.model || '') + ' ' + (meta.model_sha256 || '') + ' tau=' + tau, (heard[r.id] || {}).latency_ms || 0, 0, d.why || '', hv, half(r.id)].map(esc).join(',')));
fs.writeFileSync(out, csv.join('\n') + '\n');
const f = t => `right ${t.rightAcc}/${t.right} (false red ${t.fr}), misses caught ${t.det}/${t.wrong} (false green ${t.fg}), no-evidence to grown-up ${t.noneUnc}/${t.none}, uncertain ${t.unc}`;
console.log(`${meta.mock ? 'MOCK tokens (no audio). ' : ''}havara ${hv}, tau ${tau}${cal ? ' (calibrated on the odd half: ' + f(cal) + ')' : ''}\nheld-out even half: ${f(test)}\nambiguous for ${hv}: ${[...amb].join(' ') || 'none'}\n-> ${out}`);
