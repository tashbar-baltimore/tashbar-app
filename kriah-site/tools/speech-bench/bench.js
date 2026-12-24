#!/usr/bin/env node
/* SPEECH-BENCH (Kriyah 2.0, private research, lane SPEECH-BENCH): fixture-driven evaluation of the 100 planned trials in
   docs/kriah/royal/SPEECH-BENCHMARK-100.csv. NO AUDIO: every "transcript" here is the planned written utterance (an oracle), so these
   numbers say what each DECISION RULE would do if the recognizer heard exactly what was planned. They are not accuracy of any engine.
   No network, no provider, no recording, no child data, no generated speech. Deterministic: the same CSV gives the same report.

   node kriah-site/tools/speech-bench/bench.js [--csv path] [--out dir] [--predictions file.csv]...
     --predictions: score an engine's own predictions (columns id,prediction,confidence,engine,engine_version,latency_ms,cost,evidence),
                    e.g. a later consented adult audio run or a grown-up's manual verdicts. prediction = RIGHT | NOT_YET | UNCERTAIN.
   Writes <out>/SPEECH-BENCH-REPORT.md and <out>/speech-bench-results.json (default out: docs/kriah/royal). Exit 1 if the CSV is invalid. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const CSV = arg('--csv', path.join(ROOT, 'docs/kriah/royal/SPEECH-BENCHMARK-100.csv')), OUT = arg('--out', path.join(ROOT, 'docs/kriah/royal'));
const PRED = process.argv.reduce((a, x, i, all) => (x === '--predictions' ? a.concat(all[i + 1]) : a), []);
const LABELS = ['RIGHT', 'NOT_YET', 'UNCERTAIN'];
const CORR = arg('--corrections', path.join(path.dirname(CSV), 'SPEECH-BENCHMARK-100-CORRECTIONS.csv'));   // audit: the CSV itself is never edited; a correction says for which havara a row changes

const {parseCSV, NFD, isEvidence, HEB_ONLY, consonants, hasPoints, pointed, HAVARA, phones, canon, diff} = require('./hebrew.js');
/* ---------- decision rules (no audio: transcript = planned utterance) ---------- */
const MAXLEN = 80, MINCONF = .5;   // the engine's own confidence is only ASR evidence: below .5 the grown-up decides
function guard(t, conf){ if (!isEvidence(t)) return 'no evidence'; if (t.length > MAXLEN) return 'too long'; if (!HEB_ONLY.test(NFD(t))) return 'not Hebrew';
  if (conf !== undefined && !(typeof conf === 'number' && isFinite(conf) && conf >= 0 && conf <= 1)) return 'confidence not 0-1';
  if (conf !== undefined && conf < MINCONF) return 'low confidence'; return null; }
const ENGINES = {
  'abstain': {what:'always UNCERTAIN (the grown-up decides every read)', run:() => ({p:'UNCERTAIN', why:'abstain'})},
  'consonant-match': {what:'strip every mark U+0591-05C7, compare letters (Dot\'s negative control; a bare consonant ASR match)', run:(r, t, conf) => { const g = guard(t, conf); if (g) return {p:'UNCERTAIN', why:g};
    return consonants(t) === consonants(r.target) ? {p:'RIGHT'} : {p:'NOT_YET', why:'letters differ'}; }},
  'pointed-match': {what:'compare nekudos, dagesh and shin/sin dots too (NFD canonical order); needs a recognizer that outputs pointed text', run:(r, t, conf) => { const g = guard(t, conf); if (g) return {p:'UNCERTAIN', why:g};
    if (!hasPoints(r.target)) return {p:'UNCERTAIN', why:'target has no nekudos'}; if (!hasPoints(t)) return {p:'UNCERTAIN', why:'heard text has no nekudos'};
    const a = pointed(r.target), b = pointed(t); if (a === b) return {p:'RIGHT'}; return {p:'NOT_YET', why:'pointing differs'}; }} };
for (const hv of Object.keys(HAVARA)) ENGINES['phones-' + hv] = {what:`a perfect phone recognizer, ${hv} havara (${HAVARA[hv].note}); phones compared, the difference named`, run:(r, t, conf) => {
  const g = guard(t, conf); if (g) return {p:'UNCERTAIN', why:g}; if (!hasPoints(t)) return {p:'UNCERTAIN', why:'heard text has no nekudos'}; const a = canon(phones(r.target, hv)), b = canon(phones(t, hv));
  if (!a) return {p:'UNCERTAIN', why:'target cannot be read phonetically'}; if (!b) return {p:'UNCERTAIN', why:'heard text cannot be read phonetically'};
  if (a.join(' ') === b.join(' ')) return {p:'RIGHT', phones:a.join(' ')}; return {p:'NOT_YET', why:diff(a, b), phones:a.join(' ') + ' / ' + b.join(' ')}; }};

/* ---------- scoring ---------- */
function wilson(k, n){ if (!n) return null; const z = 1.96, p = k / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
  return [Math.max(0, c - h), Math.min(1, c + h)]; }
const pct = x => x == null ? 'n/a' : (100 * x).toFixed(1) + '%', ci = (k, n) => { const w = wilson(k, n); return w ? `${k}/${n} = ${pct(k / n)} [${pct(w[0])}, ${pct(w[1])}]` : '0/0'; };
const blank = () => ({n:0, right:{n:0, acc:0, unc:0, fr:0}, wrong:{n:0, det:0, unc:0, fg:0}, none:{n:0, unc:0, other:0}, amb:{n:0, ids:[]}, cov:0});
function score(rows, preds){ const by = {}, all = blank();
  const add = (o, r, p) => { if (r.proposed_label === 'AMBIGUOUS'){ o.amb.n++; o.amb.ids.push(r.id + ':' + p); return; }   // cannot be heard in this havara: neither right nor wrong, listed apart
    o.n++; if (p !== 'UNCERTAIN') o.cov++;
    if (r.proposed_label === 'RIGHT'){ o.right.n++; if (p === 'RIGHT') o.right.acc++; else if (p === 'UNCERTAIN') o.right.unc++; else o.right.fr++; }
    else if (r.proposed_label === 'NOT_YET'){ o.wrong.n++; if (p === 'NOT_YET') o.wrong.det++; else if (p === 'UNCERTAIN') o.wrong.unc++; else o.wrong.fg++; }
    else { o.none.n++; if (p === 'UNCERTAIN') o.none.unc++; else o.none.other++; } };
  for (const r of rows){ const p = preds[r.id] ? preds[r.id].p : 'UNCERTAIN'; add(all, r, p);
    add(by[r.group] = by[r.group] || blank(), r, p); }
  return {all, by}; }
function gate(s){ const a = s.all, posOK = a.right.n && a.right.acc / a.right.n >= .95, detOK = a.wrong.n && a.wrong.det / a.wrong.n >= .95, fgOK = a.wrong.n && a.wrong.fg / a.wrong.n <= .02, fbOK = a.none.n && a.none.unc === a.none.n;
  return {posOK, detOK, fgOK, fbOK, all:!!(posOK && detOK && fgOK && fbOK)}; }

/* ---------- unknown and edge cases: none may ever be called RIGHT by any rule ---------- */
const UNKNOWN = JSON.parse(fs.readFileSync(path.join(__dirname, 'unknown-cases.json'), 'utf8'));

/* ---------- run ---------- */
const raw = fs.readFileSync(CSV, 'utf8'), rows = parseCSV(raw), problems = [];
const ids = new Set(); rows.forEach(r => { if (ids.has(r.id)) problems.push('duplicate id ' + r.id); ids.add(r.id);
  if (!LABELS.includes(r.proposed_label)) problems.push(r.id + ': label ' + r.proposed_label);
  if (!HEB_ONLY.test(NFD(r.target))) problems.push(r.id + ': target not Hebrew');
  if (r.proposed_label !== 'UNCERTAIN' && !isEvidence(r.planned_utterance)) problems.push(r.id + ': no utterance for a ' + r.proposed_label);
  if (r.proposed_label === 'RIGHT' && pointed(r.planned_utterance) !== pointed(r.target)) problems.push(r.id + ': RIGHT but the utterance differs from the target');
  if (r.proposed_label === 'NOT_YET' && pointed(r.planned_utterance) === pointed(r.target)) problems.push(r.id + ': NOT_YET but the utterance is the target'); });
const groups = [...new Set(rows.map(r => r.group))];
const corr = fs.existsSync(CORR) ? parseCSV(fs.readFileSync(CORR, 'utf8')) : [];
corr.forEach(c => { const r = rows.find(x => x.id === c.id); if (!r) problems.push('correction for unknown id ' + c.id); else if (r.proposed_label !== c.original_label) problems.push(c.id + ': correction expects ' + c.original_label + ', CSV has ' + r.proposed_label);
  if (c.corrected_label !== 'AMBIGUOUS' && !LABELS.includes(c.corrected_label)) problems.push(c.id + ': corrected label ' + c.corrected_label); c.hv = c.havara.split('|').map(x => x.trim()); });
const ALLHV = Object.keys(HAVARA);
/* rows as one havara sees them: a correction for that havara replaces the label (hv null = a rule with no havara: only corrections true in every havara) */
const rowsFor = hv => rows.map(r => { const c = corr.find(x => x.id === r.id && (hv ? x.hv.includes(hv) : ALLHV.every(h => x.hv.includes(h)))); return c ? Object.assign({}, r, {proposed_label:c.corrected_label, corrected:true}) : r; });
const engines = {}; for (const [name, E] of Object.entries(ENGINES)){ const preds = {}; rows.forEach(r => { preds[r.id] = E.run(r, r.planned_utterance, 1); });
  const unk = UNKNOWN.map(u => { const o = E.run({target:u.target}, u.transcript, u.confidence); return {id:u.id, p:o.p, why:o.why || '', bad:u.expect === 'UNCERTAIN' ? o.p !== 'UNCERTAIN' : u.expect === 'notRight' ? o.p === 'RIGHT' : o.p === 'NOT_YET'}; });
  const hv = (name.match(/^phones-(.+)$/) || [])[1] || null; engines[name] = {what:E.what, hv, preds, s:score(rowsFor(hv), preds), unk}; engines[name].gate = gate(engines[name].s); }
/* a predictions file is refused whole if it repeats a trial, names an unknown one, or mixes engines, versions or havaros */
function checkPred(pr, f){ const seen = new Set(), one = {}; if (!pr.length) return 'no rows';
  for (const x of pr){ if (!x.id || !ids.has(x.id)) return 'unknown trial ' + (x.id || '(none)'); if (seen.has(x.id)) return x.id + ' appears twice'; seen.add(x.id);
    for (const k of ['engine', 'engine_version', 'havara']){ const v = x[k] || ''; if (one[k] === undefined) one[k] = v; else if (one[k] !== v) return 'mixed ' + k + ' (' + one[k] + ' and ' + v + ')'; }
    if (one.havara && !HAVARA[one.havara]) return 'unknown havara ' + one.havara; }
  return null; }
for (const f of PRED){ const pr = parseCSV(fs.readFileSync(f, 'utf8')), preds = {}, meta = {};
  const why = checkPred(pr, f); if (why) { console.log('REFUSED predictions ' + path.basename(f) + ': ' + why); process.exit(2); }
  pr.forEach(x => { const c = x.confidence === '' ? undefined : Number(x.confidence); let p = LABELS.includes(x.prediction) ? x.prediction : 'UNCERTAIN'; if (c !== undefined && !(isFinite(c) && c >= 0 && c <= 1)) p = 'UNCERTAIN';
    preds[x.id] = {p, why:x.evidence || ''}; if (x.havara) meta.hv = x.havara; meta.engine = x.engine; meta.version = x.engine_version; (meta.lat = meta.lat || []).push(Number(x.latency_ms)); (meta.cost = meta.cost || []).push(Number(x.cost)); });
  const lat = (meta.lat || []).filter(isFinite).sort((a, b) => a - b), q = k => lat.length ? lat[Math.min(lat.length - 1, Math.floor(k * lat.length))] : null;
  const name = 'predictions:' + path.basename(f); engines[name] = {hv:meta.hv || null, what:`external predictions${meta.hv ? ' (' + meta.hv + ' havara)' : ''} ${meta.engine || '?'} ${meta.version || ''}; median ${q(.5)} ms, p95 ${q(.95)} ms`, preds, s:score(rowsFor(meta.hv || null), preds), unk:[]}; engines[name].gate = gate(engines[name].s); }

/* which planned misses a perfect phone recognizer still cannot tell apart, per havara: these must be excluded or routed to the grown-up */
const collide = {}; for (const hv of Object.keys(HAVARA)) collide[hv] = rows.filter(r => r.proposed_label === 'NOT_YET').filter(r => { const a = phones(r.target, hv), b = phones(r.planned_utterance, hv); return a && b && a.join(' ') === b.join(' '); }).map(r => r.id);

const sha = crypto.createHash('sha256').update(raw).digest('hex'), cnt = k => rows.filter(r => r.proposed_label === k).length;
const L = [];
L.push('# SPEECH-BENCH report: fixture-driven, NO AUDIO', '',
  `Generated by \`kriah-site/tools/speech-bench/bench.js\` (deterministic; re-run gives the same file). Input \`${path.relative(ROOT, CSV)}\` sha256 \`${sha.slice(0, 16)}\`, ${rows.length} rows (${cnt('RIGHT')} RIGHT, ${cnt('NOT_YET')} NOT_YET, ${cnt('UNCERTAIN')} UNCERTAIN), ${groups.length} groups. Unknown/edge cases: ${UNKNOWN.length} (\`unknown-cases.json\`).`, '',
  '**What this is:** each decision rule is fed the PLANNED written utterance as if a recognizer had heard it exactly. It measures the rule, not any engine, microphone, reader or child. **No audio was tested. No accuracy of any product (MyRabbi, Google, Azure, Whisper, Meta) is claimed.** Labels are provisional (no reviewer columns filled yet); latency and cost: n/a (no engine ran).', '',
  `CSV checks: ${problems.length ? '**' + problems.length + ' problem(s):** ' + problems.join('; ') : 'ok (unique ids, labels, Hebrew targets, RIGHT rows equal their target, NOT_YET rows differ)'}.`, '',
  '## Summary (100 rows less those a correction marks AMBIGUOUS for that rule\'s havara; Wilson 95% intervals)', '',
  '| Rule | Coverage | Right accepted | Misses caught | False green (miss accepted) | False red (right rejected) | No-evidence to grown-up | Ambiguous in its havara (not scored) | Unknown cases handled wrong | Screening gate |', '|---|---|---|---|---|---|---|---|---|---|');
for (const [n, e] of Object.entries(engines)){ const a = e.s.all, uR = e.unk.filter(x => x.bad).length;
  L.push(`| ${n} | ${ci(a.cov, a.n)} | ${ci(a.right.acc, a.right.n)} | ${ci(a.wrong.det, a.wrong.n)} | ${ci(a.wrong.fg, a.wrong.n)} | ${ci(a.right.fr, a.right.n)} | ${ci(a.none.unc, a.none.n)} | ${a.amb.n ? a.amb.ids.join(' ') : '-'} | ${uR}/${e.unk.length} | ${e.gate.all ? 'meets the fixture screen' : 'no'} |`); }
L.push('', 'Screening gate (SPEECH-BENCHMARK.md, assisted mode only): right accepted >= 95%, misses caught >= 95%, false green <= 2%, every no-evidence row to the grown-up. On fixtures it is a necessary condition for a rule, never evidence of an engine; abstention is never counted as success.', '',
  '## False greens by group (planned misses a rule would accept)', '', '| Group | ' + Object.keys(engines).join(' | ') + ' |', '|---|' + Object.keys(engines).map(() => '---').join('|') + '|');
for (const g of groups){ L.push(`| ${g} | ` + Object.values(engines).map(e => { const w = e.s.by[g].wrong; return w.n ? `${w.fg}/${w.n}` : '-'; }).join(' | ') + ' |'); }
L.push('', '## Corrections (audit: the CSV is unchanged; each correction applies only in the havaros it names)', '', '| id | havara | was | now | why | source | reviewer |', '|---|---|---|---|---|---|---|');
corr.forEach(c => L.push(`| ${c.id} | ${c.havara} | ${c.original_label} | ${c.corrected_label} | ${c.reason} | ${c.source} | ${c.reviewer} |`));
const open = Object.entries(collide).map(([h, l]) => l.filter(id => !corr.some(c => c.id === id && c.hv.includes(h))).map(id => id + ' (' + h + ')')).flat();
L.push('', `Collisions not yet covered by a correction: ${open.length ? '**' + open.join(', ') + '**' : 'none'}.`);
L.push('', '## Same prompt, right and wrong reading sound the same (per havara)', '',
  'For each prompt, a planned wrong reading whose phones equal the right reading in that havara: no listener, human or machine, can tell them apart by sound, and a real prompt never says whether the reader misread on purpose. Such a pair is decided only by an expert who knows the reader\'s havara; in scoring it is AMBIGUOUS (corrections file), and the adapter has no runtime exception for it.', '',
  '| prompt | right reading | wrong reading | same sound in | not the same in |', '|---|---|---|---|---|');
rows.filter(r => r.proposed_label === 'NOT_YET').forEach(r => { const same = Object.keys(HAVARA).filter(h => { const a = phones(r.target, h), b = phones(r.planned_utterance, h); return a && b && a.join(' ') === b.join(' '); });
  if (same.length) L.push(`| ${r.id} ${r.target} | ${r.target} | ${r.planned_utterance} | ${same.join(', ')} | ${Object.keys(HAVARA).filter(h => !same.includes(h)).join(', ') || 'none'} |`); });
L.push('', '## Planned misses a perfect phone recognizer still cannot hear (per havara)', '',
  'If the reader\'s havara merges two sounds, the miss is not a miss for him. These probes must be reviewed by a qualified Ashkenazi reader, replaced, or routed to the grown-up for that havara (SPEECH-BENCHMARK.md "exclude/replace non-distinguishable probes").', '');
for (const [hv, list] of Object.entries(collide)) L.push(`- **${hv}** (${HAVARA[hv].note}): ${list.length ? list.join(', ') : 'none'}`);
L.push('', '## Diagnosis (phones-yeshivish): what it would name for each planned miss', '', '| id | group | target | heard | phones target / heard | diagnosis |', '|---|---|---|---|---|---|');
for (const r of rows.filter(r => r.proposed_label === 'NOT_YET')){ const o = engines['phones-yeshivish'].preds[r.id]; L.push(`| ${r.id} | ${r.group} | ${r.target} | ${r.planned_utterance} | ${o.phones || ''} | ${o.p === 'NOT_YET' ? o.why : o.p} |`); }
L.push('', '## Unknown and edge cases', '', '| case | what | ' + Object.keys(ENGINES).join(' | ') + ' |', '|---|---|' + Object.keys(ENGINES).map(() => '---').join('|') + '|');
UNKNOWN.forEach((u, i) => L.push(`| ${u.id} | ${u.what}; should be ${u.expect === 'notRight' ? 'not RIGHT' : u.expect} | ` + Object.keys(ENGINES).map(n => { const x = engines[n].unk[i]; return (x.bad ? '**' + x.p + '** ✗' : x.p) + (x.why ? ' (' + x.why + ')' : ''); }).join(' | ') + ' |'));
L.push('', '## What this shows (fixture only)', '',
  '- A bare consonant match (what a general Hebrew word transcriber gives after stripping marks) accepts most planned vowel and dagesh misses: it cannot be used to mark a read right.',
  '- Pointed-text comparison catches every planned miss only if a recognizer outputs exact nekudos; general Hebrew ASR outputs unpointed modern words, and restoring nekudos from a dictionary would hide the very mistakes we test.',
  '- A phone-level recognizer is the only rule that can name the wrong sound, but each havara merges some pairs; the target havara must be chosen per reader and the merged probes routed to the grown-up.',
  '- Every no-evidence row and every no-evidence unknown case (empty, noise, not Hebrew, bad or low confidence, too long) goes to the grown-up under every rule. Unpointed text is the dangerous case: the consonant rule calls it RIGHT.',
  '- Next, only with lawful consented adult audio and precise labels: run a real engine, write its predictions CSV, and score it here with `--predictions`.', '');
fs.mkdirSync(OUT, {recursive:true});
fs.writeFileSync(path.join(OUT, 'SPEECH-BENCH-REPORT.md'), L.join('\n'));
fs.writeFileSync(path.join(OUT, 'speech-bench-results.json'), JSON.stringify({csv:path.relative(ROOT, CSV), sha256:sha, rows:rows.length, problems, collide,
  engines:Object.fromEntries(Object.entries(engines).map(([n, e]) => [n, {what:e.what, summary:e.s.all, gate:e.gate, unknown:e.unk}]))}, null, 1) + '\n');
console.log(`${rows.length} rows, ${problems.length} CSV problems; collisions ${JSON.stringify(collide)}\n` + Object.entries(engines).map(([n, e]) => `${n}: false green ${e.s.all.wrong.fg}/${e.s.all.wrong.n}, caught ${e.s.all.wrong.det}, right ${e.s.all.right.acc}/${e.s.all.right.n}, no-evidence to grown-up ${e.s.all.none.unc}/${e.s.all.none.n}, unknown handled wrong: ${e.unk.filter(x => x.bad).map(x => x.id).join(' ') || 'none'}`).join('\n'));
const bad = Object.values(engines).some(e => e.unk.some((x, i) => x.bad && UNKNOWN[i] && UNKNOWN[i].expect === 'UNCERTAIN') || e.s.all.none.other);   // a rule that answers without evidence fails the run
process.exit(problems.length || bad ? 1 : 0);
