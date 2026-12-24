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

/* ---------- CSV (RFC 4180: quotes, doubled quotes, commas and newlines inside quotes) ---------- */
function parseCSV(text){ const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++){ const c = text[i];
    if (q){ if (c === '"'){ if (text[i + 1] === '"'){ f += '"'; i++; } else q = false; } else f += c; continue; }
    if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r'){ if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c; }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift(); return rows.filter(r => r.some(x => x !== '')).map(r => Object.fromEntries(head.map((h, i) => [h, r[i] === undefined ? '' : r[i]]))); }

/* ---------- Hebrew ---------- */
const NFD = s => String(s).normalize('NFD');
const isEvidence = s => typeof s === 'string' && s.trim() !== '' && !/^\s*\[.*\]\s*$/.test(s);   // [silence], [noise ...]: a stand-in for no evidence
const HEB_ONLY = /^[\u05D0-\u05EA\u0591-\u05C7\u05F3\u05F4\u05BE\s]+$/;
const consonants = s => NFD(s).replace(/[\u0591-\u05C7]/g, '').replace(/\s+/g, ' ').trim();   // Dot's text baseline: strip every mark U+0591-05C7
const hasPoints = s => /[\u05B0-\u05BC\u05C1\u05C2\u05C7]/.test(NFD(s));   // general ASR writes no nekudos: then the sound itself is unknown
const pointed = s => NFD(s).replace(/[\u0591-\u05AF\u05BD\u05BF\u05C0\u05C3-\u05C6]/g, '').replace(/\s+/g, ' ').trim();   // keep nekudos, dagesh, shin/sin dots; drop teamim and meteg

/* Havaros: PROVISIONAL maps for research, to be confirmed by a qualified Ashkenazi reader (SPEECH-BENCHMARK.md: some traditions merge
   sounds). Phone symbols follow the espeak-style IPA set the Meta phone model outputs (a, i, ɛ, e, o, u, ɔ, eɪ, aɪ, b, v, p, f, t, s, ʃ, x ...). */
const HAVARA = {
  yeshivish: {kamatz:'ɔ', patach:'a', tzere:'eɪ', segol:'ɛ', chirik:'i', cholam:'oɪ', kubutz:'u', note:'common American yeshiva reading'},
  litvish:   {kamatz:'ɔ', patach:'a', tzere:'eɪ', segol:'ɛ', chirik:'i', cholam:'eɪ', kubutz:'u', note:'Lithuanian: cholam like tzere'},
  chassidish:{kamatz:'u', patach:'a', tzere:'aɪ', segol:'ɛ', chirik:'i', cholam:'ɔɪ', kubutz:'i', note:'Polish/Galician: kamatz u, kubutz/shuruk i'},
  yekkish:   {kamatz:'ɔ', patach:'a', tzere:'eɪ', segol:'ɛ', chirik:'i', cholam:'oʊ', kubutz:'u', note:'German: cholam ow'} };
const VOW = {'\u05B8':'kamatz', '\u05C7':'kamatz', '\u05B3':'kamatz', '\u05B7':'patach', '\u05B2':'patach', '\u05B5':'tzere', '\u05B6':'segol', '\u05B1':'segol', '\u05B4':'chirik', '\u05B9':'cholam', '\u05BA':'cholam', '\u05BB':'kubutz'};
const CONS = {'א':'', 'ב':['b', 'v'], 'ג':'ɡ', 'ד':'d', 'ה':'h', 'ו':'v', 'ז':'z', 'ח':'x', 'ט':'t', 'י':'j', 'כ':['k', 'x'], 'ך':['k', 'x'], 'ל':'l', 'מ':'m', 'ם':'m', 'נ':'n', 'ן':'n',
  'ס':'s', 'ע':'', 'פ':['p', 'f'], 'ף':['p', 'f'], 'צ':'ts', 'ץ':'ts', 'ק':'k', 'ר':'r', 'ש':null, 'ת':['t', 's']};
/* pointed Hebrew -> Ashkenazi phone tokens, or null when it cannot be read phonetically (unpointed letter, unknown sign) */
function phones(s, hv){ const H = HAVARA[hv], out = [];
  for (const word of NFD(s).replace(/[\u0591-\u05AF\u05BD\u05BF\u05C0\u05C3-\u05C6]/g, '').split(/[\s\u05BE]+/).filter(Boolean)){
    const units = []; for (const ch of word){ if (/[\u05D0-\u05EA]/.test(ch)) units.push({l:ch, m:''}); else if (/[\u05B0-\u05C7]/.test(ch) && units.length) units[units.length - 1].m += ch; else return null; }
    const w = [];
    for (let i = 0; i < units.length; i++){ const u = units[i], dg = u.m.includes('\u05BC'), last = i === units.length - 1, next = units[i + 1];
      let vk = [...u.m].map(c => VOW[c]).find(Boolean) || null; const shva = u.m.includes('\u05B0');
      if (u.l === 'ו' && !vk && dg && (i === 0 || !units[i - 1].v)) { w.push('u'.replace('u', H.kubutz)); u.v = true; continue; }   // shuruk
      if (u.l === 'ו' && (u.m.includes('\u05B9')) && i > 0 && !units[i - 1].v) { w.push(H.cholam); units[i - 1].v = true; u.v = true; continue; }   // cholam male
      if (u.l === 'י' && !vk && !shva && i > 0 && /(chirik|tzere|segol)/.test(units[i - 1].vk || '')) continue;   // yud after chirik/tzere: a vowel letter
      if (u.l === 'ה' && last && !u.m) continue;   // final hei without mappik: silent
      let c = CONS[u.l]; if (c === undefined) return null;
      if (u.l === 'ש') { if (u.m.includes('\u05C1')) c = 'ʃ'; else if (u.m.includes('\u05C2')) c = 's'; else return null; }
      if (Array.isArray(c)) c = dg ? c[0] : c[1];
      if (!vk && !shva && !(last) && !(u.l === 'ו' || u.l === 'י') && !(next && next.l === 'ו' && next.m.includes('\u05B9'))) return null;   // a letter with no sign, not at the end: unpointed, cannot be judged
      u.vk = vk; u.v = !!vk;
      if (vk && last && i > 0 && /[חעה]/.test(u.l) && vk === 'patach') { w.push('a'); if (c) w.push(c); continue; }   // patach genuva
      if (c) w.push(c);
      if (vk) w.push(H[vk]); else if (shva && i === 0) w.push('ə'); }
    out.push(...w, '|'); }
  out.pop(); return out.length ? out : null; }
/* the Meta phone model writes some sounds more than one way; a reader's r may be rolled, tapped, uvular or American: these never decide right or wrong */
const CANON = {'r':'r', 'ɾ':'r', 'ʁ':'r', 'ɹ':'r', 'χ':'x', 'g':'ɡ', 'ɑ':'a', 'aː':'a', 'iː':'i', 'uː':'u', 'ɔː':'ɔ', 'eː':'eɪ', 'oː':'oʊ'};
const canon = list => list && list.map(x => CANON[x] || x);
/* phone diff for a diagnosis: "ɔ→a", "missing l", "extra ɔ" (Levenshtein alignment) */
function diff(a, b){ const n = a.length, m = b.length, D = Array.from({length:n + 1}, (_, i) => Array.from({length:m + 1}, (_, j) => i + j * (i ? 0 : 1)));
  for (let i = 0; i <= n; i++) D[i][0] = i; for (let j = 0; j <= m; j++) D[0][j] = j;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  const ops = []; let i = n, j = m;
  while (i || j){ if (i && j && a[i - 1] === b[j - 1] && D[i][j] === D[i - 1][j - 1]) { i--; j--; }
    else if (i && D[i][j] === D[i - 1][j] + 1) { ops.unshift('missing ' + a[i - 1]); i--; } else if (j && D[i][j] === D[i][j - 1] + 1) { ops.unshift('extra ' + b[j - 1]); j--; }
    else { ops.unshift(a[i - 1] + '→' + b[j - 1]); i--; j--; } }   /* a missing or extra sound is named before a swap, so "kɔsav / kɔsɔ" reads "a→ɔ, missing v" */
  return ops.filter(o => !/\|/.test(o)).join(', '); }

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
function score(rows, preds){ const by = {}, all = {n:0, right:{n:0, acc:0, unc:0, fr:0}, wrong:{n:0, det:0, unc:0, fg:0}, none:{n:0, unc:0, other:0}, cov:0};
  const add = (o, r, p) => { o.n++; if (p !== 'UNCERTAIN') o.cov++;
    if (r.proposed_label === 'RIGHT'){ o.right.n++; if (p === 'RIGHT') o.right.acc++; else if (p === 'UNCERTAIN') o.right.unc++; else o.right.fr++; }
    else if (r.proposed_label === 'NOT_YET'){ o.wrong.n++; if (p === 'NOT_YET') o.wrong.det++; else if (p === 'UNCERTAIN') o.wrong.unc++; else o.wrong.fg++; }
    else { o.none.n++; if (p === 'UNCERTAIN') o.none.unc++; else o.none.other++; } };
  for (const r of rows){ const p = preds[r.id] ? preds[r.id].p : 'UNCERTAIN'; add(all, r, p);
    add(by[r.group] = by[r.group] || {n:0, right:{n:0, acc:0, unc:0, fr:0}, wrong:{n:0, det:0, unc:0, fg:0}, none:{n:0, unc:0, other:0}, cov:0}, r, p); }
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
const engines = {}; for (const [name, E] of Object.entries(ENGINES)){ const preds = {}; rows.forEach(r => { preds[r.id] = E.run(r, r.planned_utterance, 1); });
  const unk = UNKNOWN.map(u => { const o = E.run({target:u.target}, u.transcript, u.confidence); return {id:u.id, p:o.p, why:o.why || '', bad:u.expect === 'UNCERTAIN' ? o.p !== 'UNCERTAIN' : u.expect === 'notRight' ? o.p === 'RIGHT' : o.p === 'NOT_YET'}; });
  engines[name] = {what:E.what, preds, s:score(rows, preds), unk}; engines[name].gate = gate(engines[name].s); }
for (const f of PRED){ const pr = parseCSV(fs.readFileSync(f, 'utf8')), preds = {}, meta = {};
  pr.forEach(x => { const c = x.confidence === '' ? undefined : Number(x.confidence); let p = LABELS.includes(x.prediction) ? x.prediction : 'UNCERTAIN'; if (c !== undefined && !(isFinite(c) && c >= 0 && c <= 1)) p = 'UNCERTAIN';
    preds[x.id] = {p, why:x.evidence || ''}; meta.engine = x.engine; meta.version = x.engine_version; (meta.lat = meta.lat || []).push(Number(x.latency_ms)); (meta.cost = meta.cost || []).push(Number(x.cost)); });
  const lat = (meta.lat || []).filter(isFinite).sort((a, b) => a - b), q = k => lat.length ? lat[Math.min(lat.length - 1, Math.floor(k * lat.length))] : null;
  const name = 'predictions:' + path.basename(f); engines[name] = {what:`external predictions ${meta.engine || '?'} ${meta.version || ''}; median ${q(.5)} ms, p95 ${q(.95)} ms`, preds, s:score(rows, preds), unk:[]}; engines[name].gate = gate(engines[name].s); }

/* which planned misses a perfect phone recognizer still cannot tell apart, per havara: these must be excluded or routed to the grown-up */
const collide = {}; for (const hv of Object.keys(HAVARA)) collide[hv] = rows.filter(r => r.proposed_label === 'NOT_YET').filter(r => { const a = phones(r.target, hv), b = phones(r.planned_utterance, hv); return a && b && a.join(' ') === b.join(' '); }).map(r => r.id);

const sha = crypto.createHash('sha256').update(raw).digest('hex'), cnt = k => rows.filter(r => r.proposed_label === k).length;
const L = [];
L.push('# SPEECH-BENCH report: fixture-driven, NO AUDIO', '',
  `Generated by \`kriah-site/tools/speech-bench/bench.js\` (deterministic; re-run gives the same file). Input \`${path.relative(ROOT, CSV)}\` sha256 \`${sha.slice(0, 16)}\`, ${rows.length} rows (${cnt('RIGHT')} RIGHT, ${cnt('NOT_YET')} NOT_YET, ${cnt('UNCERTAIN')} UNCERTAIN), ${groups.length} groups. Unknown/edge cases: ${UNKNOWN.length} (\`unknown-cases.json\`).`, '',
  '**What this is:** each decision rule is fed the PLANNED written utterance as if a recognizer had heard it exactly. It measures the rule, not any engine, microphone, reader or child. **No audio was tested. No accuracy of any product (MyRabbi, Google, Azure, Whisper, Meta) is claimed.** Labels are provisional (no reviewer columns filled yet); latency and cost: n/a (no engine ran).', '',
  `CSV checks: ${problems.length ? '**' + problems.length + ' problem(s):** ' + problems.join('; ') : 'ok (unique ids, labels, Hebrew targets, RIGHT rows equal their target, NOT_YET rows differ)'}.`, '',
  '## Summary (all 100 rows; Wilson 95% intervals)', '',
  '| Rule | Coverage | Right accepted | Misses caught | False green (miss accepted) | False red (right rejected) | No-evidence to grown-up | Unknown cases handled wrong | Screening gate |', '|---|---|---|---|---|---|---|---|---|');
for (const [n, e] of Object.entries(engines)){ const a = e.s.all, uR = e.unk.filter(x => x.p === 'RIGHT').length;
  L.push(`| ${n} | ${ci(a.cov, a.n)} | ${ci(a.right.acc, a.right.n)} | ${ci(a.wrong.det, a.wrong.n)} | ${ci(a.wrong.fg, a.wrong.n)} | ${ci(a.right.fr, a.right.n)} | ${ci(a.none.unc, a.none.n)} | ${uR}/${e.unk.length} | ${e.gate.all ? 'meets the fixture screen' : 'no'} |`); }
L.push('', 'Screening gate (SPEECH-BENCHMARK.md, assisted mode only): right accepted >= 95%, misses caught >= 95%, false green <= 2%, every no-evidence row to the grown-up. On fixtures it is a necessary condition for a rule, never evidence of an engine; abstention is never counted as success.', '',
  '## False greens by group (planned misses a rule would accept)', '', '| Group | ' + Object.keys(engines).join(' | ') + ' |', '|---|' + Object.keys(engines).map(() => '---').join('|') + '|');
for (const g of groups){ L.push(`| ${g} | ` + Object.values(engines).map(e => { const w = e.s.by[g].wrong; return w.n ? `${w.fg}/${w.n}` : '-'; }).join(' | ') + ' |'); }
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
