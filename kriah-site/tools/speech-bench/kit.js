#!/usr/bin/env node
/* SPEECH-BENCH adult recording kit (Kriyah 2.0, private research). NO AUDIO is made, read, copied or sent by this file.
   Nothing here is a voice test: every self-test uses made-up (MOCK) sheets.

   Dot's desk review (Royal board, DEC24 22:00 ET) on 37f570c52, applied here:
   - BLIND first pass: each listener gets only random anonymous codes (a different set and order per listener) and writes what was HEARD:
     pointed Hebrew of at most 3 words, or UNCLEAR / NO_SPEECH / OTHER_SPEECH. No target, card, intent, expected sound or engine output.
   - Then the computer compares the two by SOUND (per havara); a disagreement goes to a SEPARATE adjudicator (not listener 1 or 2), again
     blind: new codes, only the two transcriptions. Only after that does the computer compare what was heard with the target.
   - Free text stays local: real sheets, keys and results are refused inside a git worktree; any text that is not short pointed Hebrew or a
     fixed word is refused (Latin letters, digits, @, long text). This narrows what a sheet can hold; it does NOT stop a name spelled in short pointed Hebrew
     (Dot 23:00): listeners write OTHER_SPEECH for any name, sheets stay offline and unsynced, and only counts leave the laptop.
   - SPLIT.json fixes calibration vs held-out prompt pairs and the rule for calibration vs held-out speakers (adapter.js --split).

   node kit.js                                  papers: docs/kriah/royal/speech-kit/{RECORDING-SCRIPT.md, ANSWER-KEY.csv, SPLIT.json, MANIFEST-TEMPLATE.json}
   node kit.js blind   --out D                  D/KEY.csv (coordinator only), D/BLIND-L1.csv, D/BLIND-L2.csv, D/COPY-PLAN.txt (crypto-random codes)
   node kit.js merge   --key D/KEY.csv --l1 a.csv --l2 b.csv --havara h --out D    D/AGREED.csv, D/ADJUDICATE.csv (blind), D/KEY-ADJ.csv
   node kit.js resolve --dir D --adjudicated D/ADJUDICATE.csv --havara h --speaker V1
                                                D/truth.csv + D/truth-corrections.csv for bench.js, and D/actual-truth.csv for adapter.js --truth:
                                                every clip of that ONE speaker, what was really heard: RIGHT / NOT_YET / AMBIGUOUS / NO_EVIDENCE
                                                (NO_SPEECH, OTHER_SPEECH) / UNRESOLVED (UNCLEAR, or not readable as sounds), never the plan
   node kit.js mock-session --out D --speaker MOCK-V1 --havara h --seed 5 [--heard P01-A=<pointed Hebrew>,P02-B=NO_SPEECH] [--adjudicate UNCLEAR]
                                                made-up listeners hear each card as planned unless --heard says otherwise (MOCK only)
   node kit.js --self-test                      MOCK sheets only
   Add --mock to blind/merge/resolve only for made-up sheets; without it, D must be outside any git worktree. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const {parseCSV, NFD, isEvidence, hasPoints, pointed, HAVARA, phones, canon, diff} = require('./hebrew.js');
const ROOT = path.resolve(__dirname, '..', '..', '..'), DOCS = path.join(ROOT, 'docs/kriah/royal');
const CSV = path.join(DOCS, 'SPEECH-BENCHMARK-100.csv'), KIT = path.join(DOCS, 'speech-kit');
const HVS = Object.keys(HAVARA), SEED = 1225, TOKENS = ['UNCLEAR', 'NO_SPEECH', 'OTHER_SPEECH'];
class Refused extends Error {}
const q = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
const toCSV = (cols, rows) => [cols.join(','), ...rows.map(r => cols.map(c => q(r[c])).join(','))].join('\n') + '\n';
const sounds = (s, hv) => { const p = isEvidence(s) && hasPoints(s) ? canon(phones(s, hv)) : null; return p ? p.join(' ') : ''; };
function load(){ const rows = parseCSV(fs.readFileSync(CSV, 'utf8')); if (rows.length !== 100) throw new Refused('benchmark has ' + rows.length + ' rows, not 100'); return rows; }
const intent = r => r.proposed_label === 'RIGHT' ? 'EXACT_PROMPT' : r.proposed_label === 'NOT_YET' ? 'INTENTIONAL_WRONG' : 'NO_EVIDENCE';
const pairOf = id => id.slice(0, 3);
/* recording order: the same for every volunteer (seeded), the two cards of a pair never next to each other */
function order(rows){ let s = SEED; const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let tries = 0; tries < 500; tries++){ const a = rows.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.every((r, i) => !i || pairOf(r.id) !== pairOf(a[i - 1].id))) return a; }
  throw new Refused('no order keeps pairs apart'); }
/* calibration vs held-out prompt pairs: odd pairs calibrate, even pairs are held out (25/25; 3/2 or 2/3 in every group of 5) */
function split(rows){ const pairs = [...new Set(rows.map(r => pairOf(r.id)))];
  return {_read_me:'Calibration and held-out are fixed BEFORE any recording. adapter.js --split refuses a run that calibrates on a held-out pair or speaker. The headline number is held-out speakers x held-out pairs only; nothing is tuned on it.',
    pairs:{calibration:pairs.filter(p => +p.slice(1) % 2), heldout:pairs.filter(p => !(+p.slice(1) % 2))},
    speakers:{rule:'Volunteer codes only (V1, V2, ...). Write each code into calibration or heldout when the volunteer is enrolled, before the session, by enrollment order: odd enrollment numbers calibrate, even are held out. At least 1 of each. A held-out speaker\'s audio is never used to choose a threshold.', calibration:[], heldout:[]}}; }

const ACTION = {'[silence]':'Stay silent for 3 seconds.', '[background noise only]':'Say nothing; let 3 seconds of ordinary room noise record (a chair moving is fine).',
  '[incomplete sound]':'Start the card\'s first sound and stop halfway.', '[unrelated speech]':'Say one short Hebrew word of your own that is not on the card (no names).',
  '[unclear overlapping speech]':'Only if a second consenting volunteer is present: both read the card at once. Otherwise skip.'};
const SHOW_TARGET = new Set(['[incomplete sound]', '[unclear overlapping speech]']);
function writeKit(){ const rows = load(), ord = order(rows); fs.mkdirSync(KIT, {recursive:true});
  const L = ['# SPEECH-BENCH recording script (adults only): DRAFT, NOT APPROVED, DO NOT USE', '',
    'Generated by `node kriah-site/tools/speech-bench/kit.js` from SPEECH-BENCHMARK-100.csv (seed ' + SEED + '; the same order for every volunteer). Nothing is recorded until the HoS writes an approval on the Royal board and the volunteer has signed the consent in SPEECH-BENCH-VOLUNTEER-PROTOCOL.md.', '',
    '## What the coordinator says, once, before card 1', '', '> "Read what you see, the way you always read. Once. Then stop. Some cards are written wrong on purpose: read them exactly as written."', '',
    '## How to show each card', '', '- One card at a time, large, nothing else on it: only the Hebrew in the **Card** column (or, for an action card, the action, said aloud by the coordinator).',
    '- The volunteer never sees the id, the intent or the target. The file is named `<id>.wav` (16 kHz, mono, 16-bit).', '- After each card: Keep or Again (once). A skipped card is simply not recorded (no file).',
    '- The listeners are never in the room and never see this script: they get only `kit.js blind` sheets.', '',
    '| # | file | card (shown to the volunteer) | action |', '|---|---|---|---|'];
  ord.forEach((r, i) => L.push(`| ${i + 1} | ${r.id}.wav | ${isEvidence(r.planned_utterance) ? '<big>' + r.planned_utterance + '</big>' : SHOW_TARGET.has(r.planned_utterance) ? '<big>' + r.target + '</big>' : '(no card)'} | ${ACTION[r.planned_utterance] || 'Read the card.'} |`));
  L.push('', `${ord.length} cards: ${rows.filter(r => intent(r) === 'EXACT_PROMPT').length} exact prompts, ${rows.filter(r => intent(r) === 'INTENTIONAL_WRONG').length} written wrong on purpose, ${rows.filter(r => intent(r) === 'NO_EVIDENCE').length} action cards. About 10 minutes.`, '');
  fs.writeFileSync(path.join(KIT, 'RECORDING-SCRIPT.md'), L.join('\n'));
  /* the answer key: for the coordinator and the computer only, NEVER for a listener or the adjudicator */
  const key = ord.map((r, i) => Object.assign({order:i + 1, id:r.id, group:r.group, intent:intent(r), card_text:r.planned_utterance, target:r.target},
    Object.fromEntries(HVS.map(h => { const t = sounds(r.target, h), c = sounds(r.planned_utterance, h);
      return ['expect_' + h, !c ? (t ? 'target ' + t + ' / card: no speech' : '') : t === c ? t : 'target ' + t + ' / card ' + c + ' (' + diff(t.split(' '), c.split(' ')) + ')']; }))));
  fs.writeFileSync(path.join(KIT, 'ANSWER-KEY.csv'), toCSV(['order', 'id', 'group', 'intent', 'card_text', 'target', ...HVS.map(h => 'expect_' + h)], key));
  fs.writeFileSync(path.join(KIT, 'SPLIT.json'), JSON.stringify(split(rows), null, 2) + '\n');
  fs.writeFileSync(path.join(KIT, 'MANIFEST-TEMPLATE.json'), JSON.stringify({
    _read_me: 'TEMPLATE ONLY. infer.py refuses it as it is (placeholders, no items). Fill it on the offline session laptop only, never in the repository. No names: roles and codes only.',
    approved_by: '<role of the person who approved, e.g. Head of School>', approval_ref: '<Royal board commit or line with the written approval>', consent_ref: '<volunteer code, e.g. V1>',
    havara: '<' + HVS.join('|') + '>', delete_by: '<YYYY-MM-DD, at most 30 days after the session>', items: [] }, null, 2) + '\n');
  const old = path.join(KIT, 'SCORER-SHEET.csv'); if (fs.existsSync(old)) fs.unlinkSync(old);   // it showed the target to the listeners (Dot 22:00): replaced by blind sheets + ANSWER-KEY
  return {cards:ord.length}; }

/* ---------- where real sheets may live: never inside a git worktree (free text stays on the laptop) ---------- */
function inGit(dir){ let d = path.resolve(dir); for (;;){ if (fs.existsSync(path.join(d, '.git'))) return d; const up = path.dirname(d); if (up === d) return null; d = up; } }
function outDir(dir, mock){ if (!dir) throw new Refused('--out/--dir is needed'); if (!mock && inGit(dir)) throw new Refused(dir + ' is inside a git worktree (' + inGit(dir) + '): real sheets, keys and results stay on the offline laptop, outside any repository');
  fs.mkdirSync(dir, {recursive:true}); return dir; }

/* ---------- what a listener may write: short pointed Hebrew, or one fixed word ---------- */
function heardValue(v, where){ const s = NFD(String(v == null ? '' : v)).trim();
  if (!s) throw new Refused(where + ': empty (write what you heard, or ' + TOKENS.join(' / ') + ')');
  if (TOKENS.includes(s.toUpperCase())) return s.toUpperCase();
  if (/[A-Za-z0-9@.:/\\_#$%&*=+<>|~`^{}\[\]()!?,;'"]/.test(s)) throw new Refused(where + ': only pointed Hebrew or ' + TOKENS.join(' / ') + ' (no Latin letters, digits or notes; never a name: write OTHER_SPEECH)');
  if (!/^[\u05D0-\u05EA\u0591-\u05C7\u05BE ]+$/.test(s)) throw new Refused(where + ': a sign that is not Hebrew');
  if (s.split(/\s+/).length > 3 || s.length > 30) throw new Refused(where + ': more than 3 words: this is not a card reading; write OTHER_SPEECH, never the words');
  if (!hasPoints(s)) throw new Refused(where + ': no nekudos: write the sound you heard with its nekudos, or UNCLEAR');
  return s; }

/* ---------- 1. blind sheets ---------- */
function makeBlind(dir, opt){ const rows = load(), rnd = opt.seed != null ? (() => { let x = opt.seed >>> 0 || 1; return n => { x = (x * 1103515245 + 12345) % 2147483648; return x % n; }; })() : (n => crypto.randomInt(n));
  const used = new Set(), code = () => { const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let c; do { c = Array.from({length:6}, () => A[rnd(A.length)]).join(''); } while (used.has(c)); used.add(c); return c; };
  const key = [], sheets = {L1:[], L2:[]};
  for (const L of ['L1', 'L2']){ const ids = rows.map(r => r.id); for (let i = ids.length - 1; i > 0; i--){ const j = rnd(i + 1); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    ids.forEach(id => { const c = code(); key.push({code:c, listener:L, id}); sheets[L].push({code:c, heard:''}); }); }
  fs.writeFileSync(path.join(dir, 'KEY.csv'), toCSV(['code', 'listener', 'id'], key));
  for (const L of ['L1', 'L2']) fs.writeFileSync(path.join(dir, 'BLIND-' + L + '.csv'), toCSV(['code', 'heard'], sheets[L]));
  fs.writeFileSync(path.join(dir, 'COPY-PLAN.txt'), ['Coordinator, on the offline laptop: give each listener a folder with only these copies (never the originals, the key or the script).',
    'A missing <id>.wav (a skipped card): the listener writes NO_SPEECH for that code.', ...key.map(k => `${k.listener}: ${k.id}.wav -> ${k.listener}/${k.code}.wav`)].join('\n') + '\n');
  return {codes:key.length}; }

function readBlind(text, keyRows, L){ const s = parseCSV(text); if (!s.length) throw new Refused('empty ' + L + ' sheet');
  const cols = Object.keys(s[0]); if (cols.join() !== 'code,heard') throw new Refused(L + ' sheet must have exactly the columns code,heard (it has ' + cols.join(',') + ')');
  const mine = new Map(keyRows.filter(k => k.listener === L).map(k => [k.code, k.id])), out = {};
  for (const r of s){ if (!mine.has(r.code)) throw new Refused(L + ': code ' + r.code + ' is not one of ' + L + '\'s codes'); const id = mine.get(r.code); if (out[id]) throw new Refused(L + ': code ' + r.code + ' twice');
    out[id] = heardValue(r.heard, L + ' ' + r.code); }
  if (Object.keys(out).length !== mine.size) throw new Refused(L + ': ' + (mine.size - Object.keys(out).length) + ' codes not filled');
  return out; }
function readKey(text){ const k = parseCSV(text), ids = new Set(load().map(r => r.id)), codes = new Set();
  k.forEach(r => { if (!ids.has(r.id) || !/^L[12]$/.test(r.listener) || codes.has(r.code)) throw new Refused('KEY.csv is not a key this kit made (row ' + JSON.stringify(r) + ')'); codes.add(r.code); });
  if (k.length !== 200) throw new Refused('KEY.csv has ' + k.length + ' rows, not 200'); return k; }

/* two hearings agree when both are the same fixed word, or both Hebrew with the same sounds in this havara */
const same = (a, b, hv) => a === b || (!TOKENS.includes(a) && !TOKENS.includes(b) && sounds(a, hv) && sounds(a, hv) === sounds(b, hv));

/* ---------- 2. merge: compare the two listeners; disagreements to a blind adjudication sheet ---------- */
function merge(keyText, l1Text, l2Text, hv, dir, opt){ if (!HVS.includes(hv)) throw new Refused('unknown havara ' + hv);
  const key = readKey(keyText), a = readBlind(l1Text, key, 'L1'), b = readBlind(l2Text, key, 'L2'), agreed = [], adj = [], kadj = [];
  const rnd = opt.seed != null ? (() => { let x = (opt.seed + 99) >>> 0; return n => { x = (x * 1103515245 + 12345) % 2147483648; return x % n; }; })() : (n => crypto.randomInt(n));
  const used = new Set(key.map(k => k.code)), code = () => { const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let c; do { c = 'J' + Array.from({length:5}, () => A[rnd(A.length)]).join(''); } while (used.has(c)); used.add(c); return c; };
  for (const id of load().map(r => r.id)){
    if (same(a[id], b[id], hv)) agreed.push({id, heard:a[id]});
    else { const c = code(), flip = rnd(2); kadj.push({code:c, id}); adj.push({code:c, heard_a:flip ? b[id] : a[id], heard_b:flip ? a[id] : b[id], decision:''}); } }
  for (let i = adj.length - 1; i > 0; i--){ const j = rnd(i + 1); [adj[i], adj[j]] = [adj[j], adj[i]]; }
  fs.writeFileSync(path.join(dir, 'AGREED.csv'), toCSV(['id', 'heard'], agreed));
  fs.writeFileSync(path.join(dir, 'ADJUDICATE.csv'), toCSV(['code', 'heard_a', 'heard_b', 'decision'], adj));
  fs.writeFileSync(path.join(dir, 'KEY-ADJ.csv'), toCSV(['code', 'id'], kadj));
  return {agreed:agreed.length, adjudicate:adj.length}; }

/* ---------- 3. resolve: adjudicated sheet -> final heard -> truth against the target (the only step that sees the target) ---------- */
function verdict(r, h, hv){ if (h === 'UNCLEAR' || h === 'NO_SPEECH' || h === 'OTHER_SPEECH') return {label:'UNCERTAIN', text:'[' + h.toLowerCase() + ']'};
  const a = sounds(r.target, hv), b = sounds(h, hv); if (!a || !b) return {label:'UNCERTAIN', text:'[cannot be read as sounds]'};
  if (pointed(h) === pointed(r.target)) return {label:'RIGHT', text:h};
  if (a === b) return {label:'AMBIGUOUS', text:h, why:'written differently, sounds the same in ' + hv};
  return {label:'NOT_YET', text:h, why:diff(a.split(' '), b.split(' '))}; }
const ACTUAL = {RIGHT:'RIGHT', NOT_YET:'NOT_YET', AMBIGUOUS:'AMBIGUOUS', NO_SPEECH:'NO_EVIDENCE', OTHER_SPEECH:'NO_EVIDENCE', UNCLEAR:'UNRESOLVED'};
function speakerCode(sp, mock){ if (typeof sp !== 'string' || !(mock ? /^MOCK-V\d{1,2}$/ : /^V\d{1,2}$/).test(sp)) throw new Refused('--speaker must be a volunteer code (' + (mock ? 'MOCK-V1' : 'V1') + ', ...), never a name'); return sp; }
/* REV-SPEECH-TRUTH-2: a resolve sheet with an extra column or a row with extra cells refuses (a note column can carry a name) */
function sheet(text, cols, name){ try { return parseCSV(text, cols); } catch(e) { throw new Refused(name + ' ' + e.message); } }
function resolve(dir, adjText, hv, speaker, mock){ if (!HVS.includes(hv)) throw new Refused('unknown havara ' + hv); speakerCode(speaker, !!mock);
  ['truth.csv', 'truth-corrections.csv', 'actual-truth.csv'].forEach(f => { const q = path.join(dir, f); if (fs.existsSync(q)) fs.unlinkSync(q); });   /* a refused resolve leaves no old truth behind */
  const rows = load(), heard = {}, unresolved = [];
  const known = new Set(rows.map(r => r.id));   /* REV-SPEECH-TRUTH MUST: a clip twice, or not a clip, refuses (never last-one-wins) */
  sheet(fs.readFileSync(path.join(dir, 'AGREED.csv'), 'utf8'), ['id', 'heard'], 'AGREED').forEach(r => { if (!known.has(r.id)) throw new Refused('AGREED ' + r.id + ' is not a clip of the benchmark');
    if (r.id in heard) throw new Refused('AGREED ' + r.id + ' appears twice'); heard[r.id] = heardValue(r.heard, 'AGREED ' + r.id); });
  const kadj = new Map(), kids = new Set();   /* KEY-ADJ: a code twice, a clip twice, or a clip that does not exist refuses (never last-one-wins) */
  sheet(fs.readFileSync(path.join(dir, 'KEY-ADJ.csv'), 'utf8'), ['code', 'id'], 'KEY-ADJ').forEach(r => { if (kadj.has(r.code)) throw new Refused('KEY-ADJ code ' + r.code + ' appears twice');
    if (!known.has(r.id)) throw new Refused('KEY-ADJ ' + r.id + ' is not a clip of the benchmark'); if (kids.has(r.id)) throw new Refused('KEY-ADJ ' + r.id + ' appears twice');
    kids.add(r.id); kadj.set(r.code, r.id); });
  if (!/^\s*$/.test(adjText)) sheet(adjText, ['code', 'heard_a', 'heard_b', 'decision'], 'ADJUDICATE must keep exactly code,heard_a,heard_b,decision:');
  const adj = parseCSV(adjText); if (adj.length !== kadj.size) throw new Refused('ADJUDICATE has ' + adj.length + ' rows, the key ' + kadj.size);
  if (adj.length && Object.keys(adj[0]).join() !== 'code,heard_a,heard_b,decision') throw new Refused('ADJUDICATE must keep exactly code,heard_a,heard_b,decision');
  const seen = new Set();
  for (const r of adj){ const id = kadj.get(r.code); if (!id || seen.has(r.code)) throw new Refused('adjudication code ' + r.code + ' unknown or twice'); seen.add(r.code);
    if (id in heard) throw new Refused('adjudication ' + r.code + ': this clip is already in AGREED');
    const d = String(r.decision).trim(); if (!d) throw new Refused('adjudication ' + r.code + ': no decision (A, B, UNCLEAR or what was heard)');
    const v = d.toUpperCase() === 'A' ? heardValue(r.heard_a, r.code) : d.toUpperCase() === 'B' ? heardValue(r.heard_b, r.code) : heardValue(d, 'adjudication ' + r.code);
    if (v === 'UNCLEAR') { unresolved.push(id); continue; } heard[id] = v; }
  const out = [], amb = [], head = Object.keys(rows[0]), actual = [];
  for (const r of rows){ const h = heard[r.id];
    if (h === undefined && !unresolved.includes(r.id)) throw new Refused(r.id + ': in neither AGREED nor the adjudication (a sheet was cut)');
    const t = h === undefined ? {label:'UNCERTAIN'} : verdict(r, h, hv);
    actual.push({speaker, id:r.id, havara:hv, actual_label:h === undefined ? 'UNRESOLVED' : ACTUAL[h] || ACTUAL[t.label] || 'UNRESOLVED', mock:mock ? 'true' : 'false'});
    if (h === undefined) continue;
    if (t.label === 'AMBIGUOUS'){ amb.push({id:r.id, why:t.why}); out.push(Object.assign({}, r, {planned_utterance:t.text, proposed_label:'NOT_YET', approved_havara:hv, notes:'heard: ' + t.why})); }
    else out.push(Object.assign({}, r, {planned_utterance:t.text, proposed_label:t.label, approved_havara:hv, notes:t.why ? 'heard: ' + t.why : ''})); }
  fs.writeFileSync(path.join(dir, 'truth.csv'), toCSV(head, out));
  fs.writeFileSync(path.join(dir, 'actual-truth.csv'), toCSV(['speaker', 'id', 'havara', 'actual_label', 'mock'], actual));
  fs.writeFileSync(path.join(dir, 'truth-corrections.csv'), toCSV(['id', 'havara', 'original_label', 'corrected_label', 'reason', 'source', 'date', 'reviewer'],
    amb.map(a => ({id:a.id, havara:hv, original_label:'NOT_YET', corrected_label:'AMBIGUOUS', reason:a.why, source:'blind listeners', date:'', reviewer:'two listeners or adjudicator'}))));
  return {n:out.length, amb:amb.map(a => a.id), unresolved, actual:actual.reduce((o, r) => (o[r.actual_label] = (o[r.actual_label] || 0) + 1, o), {}), labels:out.reduce((o, r) => (o[r.proposed_label] = (o[r.proposed_label] || 0) + 1, o), {})}; }

/* ---------- self-test: MOCK sheets only (made-up hearings; no voice, no audio) ---------- */
function selfTest(){ const rows = load(), byId = Object.fromEntries(rows.map(r => [r.id, r])), ok = [], bad = [];
  const t = (name, f) => { try { const m = f(); (m === true ? ok : bad).push(name + (m === true ? '' : ': ' + m)); } catch (e) { bad.push(name + ': threw ' + (e.stack || e).toString().slice(0, 300)); } };
  const refuses = (name, f, re) => t(name, () => { try { f(); return 'not refused'; } catch (e) { return e instanceof Refused && re.test(e.message) ? true : 'wrong refusal: ' + e.message; } });
  const tmp = () => fs.mkdtempSync(path.join(require('os').tmpdir(), 'kit-mock-'));
  const R = f => fs.readFileSync(f, 'utf8');
  /* a made-up listener: writes the card as heard (no-evidence rows: NO_SPEECH), with overrides by id */
  const fill = (d, L, over) => { const key = parseCSV(R(path.join(d, 'KEY.csv'))).filter(k => k.listener === L), m = new Map(key.map(k => [k.code, k.id]));
    const s = parseCSV(R(path.join(d, 'BLIND-' + L + '.csv'))).map(r => { const id = m.get(r.code), o = (over || {})[id];
      return {code:r.code, heard:o !== undefined ? o : isEvidence(byId[id].planned_utterance) ? byId[id].planned_utterance : 'NO_SPEECH'}; });
    return toCSV(['code', 'heard'], s); };
  const session = (o1, o2, adjFill, hv) => { const d = tmp(); makeBlind(d, {seed:5}); const l1 = fill(d, 'L1', o1), l2 = fill(d, 'L2', o2);
    const m = merge(R(path.join(d, 'KEY.csv')), l1, l2, hv || 'yeshivish', d, {seed:5});
    const adj = parseCSV(R(path.join(d, 'ADJUDICATE.csv'))).map(r => Object.assign(r, {decision:adjFill ? adjFill(r) : 'A'}));
    const res = resolve(d, toCSV(['code', 'heard_a', 'heard_b', 'decision'], adj), hv || 'yeshivish', 'MOCK-V1', true); return {d, m, res}; };
  const actualOf = d => Object.fromEntries(parseCSV(R(path.join(d, 'actual-truth.csv'))).map(r => [r.id, r]));

  t('blind sheets: only code and heard; no id, target, card, intent or answer', () => { const d = tmp(); makeBlind(d, {seed:3});
    for (const L of ['L1', 'L2']){ const txt = R(path.join(d, 'BLIND-' + L + '.csv')); if (txt.split('\n')[0] !== 'code,heard') return 'header ' + txt.split('\n')[0];
      if (/P\d\d-[AB]|[\u05D0-\u05EA]|RIGHT|NOT_YET|EXACT|WRONG/.test(txt)) return L + ' leaks an id, Hebrew or an answer'; }
    return true; });
  t('codes: 200 unique, letters only from a fixed alphabet (no id inside), a different set and order per listener', () => { const d = tmp(); makeBlind(d, {seed:3}); const k = parseCSV(R(path.join(d, 'KEY.csv')));
    if (new Set(k.map(x => x.code)).size !== 200) return 'not unique'; if (k.some(x => !/^[A-HJKMNP-Z2-9]{6}$/.test(x.code))) return 'code shape';
    const o1 = k.filter(x => x.listener === 'L1').map(x => x.id).join(), o2 = k.filter(x => x.listener === 'L2').map(x => x.id).join(); if (o1 === o2) return 'same order';
    const c1 = new Set(k.filter(x => x.listener === 'L1').map(x => x.code)); return k.filter(x => x.listener === 'L2').some(x => c1.has(x.code)) ? 'shared code' : true; });
  t('real-session codes are crypto-random (two runs differ)', () => { const a = tmp(), b = tmp(); makeBlind(a, {}); makeBlind(b, {}); return R(path.join(a, 'KEY.csv')) !== R(path.join(b, 'KEY.csv')) ? true : 'same codes twice'; });
  for (const hv of HVS) t('as planned, ' + hv + ': truth = plan; ambiguity found by sound', () => { const {m, res} = session(null, null, null, hv);
    const want = hv === 'chassidish' ? 'P10-B,P40-B' : 'P40-B'; if (m.adjudicate) return m.adjudicate + ' to adjudicate';
    if (res.amb.sort().join() !== want) return 'ambiguous ' + res.amb.join(' '); const L = res.labels; return L.RIGHT === 50 && L.NOT_YET === 45 && L.UNCERTAIN === 5 ? true : JSON.stringify(L); });
  t('same sounds, different spelling between listeners: agreed, no adjudication', () => { const {m} = session({'P40-A':'לֶכֶם'}, null); return m.adjudicate === 0 ? true : m.adjudicate + ' to adjudicate'; });
  t('listeners disagree: blind adjudication sheet (new codes, no id/target), decided B', () => { let sheet = '';
    const {m, res, d} = session({'P01-B':'בָּ'}, null, r => { sheet = JSON.stringify(r); return r.heard_a === 'בַּ' ? 'A' : 'B'; });
    if (m.adjudicate !== 1) return 'adjudicate ' + m.adjudicate; const txt = R(path.join(d, 'ADJUDICATE.csv'));
    if (/P\d\d-|RIGHT|NOT_YET|target/.test(txt) || txt.split('\n')[0] !== 'code,heard_a,heard_b,decision') return 'adjudication sheet leaks: ' + txt.slice(0, 120);
    return /"P01-B",[^\n]*"NOT_YET"/.test(R(path.join(d, 'truth.csv'))) ? true : 'P01-B not NOT_YET after picking בַּ'; });
  t('adjudicator writes what was heard (own text): used; truth against target only then', () => { const {d} = session({'P01-A':'בִּ'}, null, () => 'בָּ'); return /"P01-A",[^\n]*"RIGHT"/.test(R(path.join(d, 'truth.csv'))) ? true : 'not RIGHT'; });
  t('adjudicator UNCLEAR: left out and counted as unresolved', () => { const {res} = session({'P02-A':'מַ'}, null, () => 'UNCLEAR'); return res.unresolved.join() === 'P02-A' && res.n === 99 ? true : 'unresolved ' + res.unresolved; });
  t('a volunteer read the wrong card correctly: truth RIGHT (what was heard, not the plan)', () => { const {d} = session({'P03-B':'קָ'}, {'P03-B':'קָ'}); return /"P03-B",[^\n]*"RIGHT"/.test(R(path.join(d, 'truth.csv'))) ? true : 'not RIGHT'; });
  t('OTHER_SPEECH and UNCLEAR are no evidence (UNCERTAIN), never right or wrong', () => { const {d} = session({'P04-A':'OTHER_SPEECH', 'P05-A':'UNCLEAR'}, {'P04-A':'OTHER_SPEECH', 'P05-A':'UNCLEAR'});
    const s = R(path.join(d, 'truth.csv')); return /"P04-A",[^\n]*"UNCERTAIN"/.test(s) && /"P05-A",[^\n]*"UNCERTAIN"/.test(s) ? true : 'not UNCERTAIN'; });
  t('the bench scores the truth file (0 CSV problems)', () => { const {d} = session(null, null, null, 'chassidish');
    const r = require('child_process').spawnSync(process.execPath, [path.join(__dirname, 'bench.js'), '--csv', path.join(d, 'truth.csv'), '--corrections', path.join(d, 'truth-corrections.csv'), '--out', d], {encoding:'utf8'});
    return r.status === 0 && fs.existsSync(path.join(d, 'speech-bench-results.json')) ? true : 'bench exit ' + r.status + ' ' + (r.stderr || r.stdout).slice(0, 200); });
  const d0 = tmp(); makeBlind(d0, {seed:9}); const K = R(path.join(d0, 'KEY.csv')), ok1 = fill(d0, 'L1'), ok2 = fill(d0, 'L2');
  const withL1 = (id, v) => fill(d0, 'L1', {[id]:v});
  refuses('a Latin name is refused', () => merge(K, withL1('P06-A', 'Moshe'), ok2, 'yeshivish', tmp(), {seed:1}), /never a name/);
  refuses('a note with digits is refused', () => merge(K, withL1('P06-A', 'כמו 2'), ok2, 'yeshivish', tmp(), {seed:1}), /no Latin letters, digits/);
  refuses('a long Hebrew sentence is refused (write OTHER_SPEECH, never the words)', () => merge(K, withL1('P06-A', 'אָמַר לִי שֶׁהוּא בָּא מָחָר'), ok2, 'yeshivish', tmp(), {seed:1}), /more than 3 words/);
  refuses('unpointed Hebrew is refused', () => merge(K, withL1('P06-A', 'מלך'), ok2, 'yeshivish', tmp(), {seed:1}), /no nekudos/);
  refuses('an empty answer is refused', () => merge(K, withL1('P06-A', ''), ok2, 'yeshivish', tmp(), {seed:1}), /empty/);
  refuses('an extra column (notes) is refused', () => merge(K, ok1.replace('code,heard', 'code,heard,notes'), ok2, 'yeshivish', tmp(), {seed:1}), /exactly the columns/);
  refuses('a code from the other listener is refused', () => { const k2 = parseCSV(K).find(x => x.listener === 'L2').code; return merge(K, ok1.replace(/\n"[^"]+"/, '\n"' + k2 + '"'), ok2, 'yeshivish', tmp(), {seed:1}); }, /not one of L1/);
  refuses('a missing code is refused', () => merge(K, ok1.split('\n').slice(0, -2).join('\n') + '\n', ok2, 'yeshivish', tmp(), {seed:1}), /not filled/);
  refuses('a key that is not 200 rows is refused', () => merge(K.split('\n').slice(0, 50).join('\n'), ok1, ok2, 'yeshivish', tmp(), {seed:1}), /not 200/);
  refuses('an unknown havara is refused', () => merge(K, ok1, ok2, 'sefardi', tmp(), {seed:1}), /unknown havara/);
  refuses('real sheets inside a git worktree are refused', () => outDir(path.join(ROOT, 'docs', 'tmp-speech-sheets'), false), /inside a git worktree/);
  t('mock sheets may be written anywhere; real ones outside a worktree are accepted', () => { outDir(tmp(), false); return true; });
  refuses('an adjudication with no decision is refused', () => { const d = tmp(); makeBlind(d, {seed:2}); merge(R(path.join(d, 'KEY.csv')), fill(d, 'L1', {'P01-A':'בִּ'}), fill(d, 'L2'), 'yeshivish', d, {seed:2});
    return resolve(d, R(path.join(d, 'ADJUDICATE.csv')), 'yeshivish', 'MOCK-V1', true); }, /no decision/);
  t('actual-truth: all 100 clips of one speaker, what was heard (planned-right read wrong = NOT_YET; planned-wrong read right = RIGHT)', () => {
    const {d, res} = session({'P01-A':'בַּ', 'P01-B':'בָּ'}, {'P01-A':'בַּ', 'P01-B':'בָּ'}), a = actualOf(d);
    if (Object.keys(a).length !== 100 || Object.values(a).some(r => r.speaker !== 'MOCK-V1' || r.havara !== 'yeshivish' || r.mock !== 'true')) return 'rows/speaker/havara';
    return a['P01-A'].actual_label === 'NOT_YET' && a['P01-B'].actual_label === 'RIGHT' && res.actual.RIGHT === 50 && res.actual.NOT_YET === 44 ? true : JSON.stringify([a['P01-A'], a['P01-B'], res.actual]); });
  t('actual-truth: NO_SPEECH/OTHER_SPEECH = NO_EVIDENCE; UNCLEAR (agreed or adjudicated) = UNRESOLVED, counted apart', () => {
    const {d} = session({'P04-A':'OTHER_SPEECH', 'P05-A':'UNCLEAR', 'P02-A':'מַ'}, {'P04-A':'OTHER_SPEECH', 'P05-A':'UNCLEAR'}, () => 'UNCLEAR'), a = actualOf(d);
    return a['P04-A'].actual_label === 'NO_EVIDENCE' && a['P05-A'].actual_label === 'UNRESOLVED' && a['P02-A'].actual_label === 'UNRESOLVED' ? true : JSON.stringify([a['P04-A'], a['P05-A'], a['P02-A']]); });
  t('actual-truth: same sounds, different nekudos = AMBIGUOUS (not NOT_YET)', () => { const a = actualOf(session(null, null, null, 'chassidish').d); return a['P10-B'].actual_label === 'AMBIGUOUS' && a['P40-B'].actual_label === 'AMBIGUOUS' ? true : a['P10-B'].actual_label; });
  refuses('resolve with a name as speaker is refused', () => { const d = tmp(); makeBlind(d, {seed:2}); merge(R(path.join(d, 'KEY.csv')), fill(d, 'L1'), fill(d, 'L2'), 'yeshivish', d, {seed:2}); return resolve(d, R(path.join(d, 'ADJUDICATE.csv')), 'yeshivish', 'Moshe', true); }, /never a name/);
  refuses('resolve with a real code on a mock session is refused', () => { const d = tmp(); makeBlind(d, {seed:2}); merge(R(path.join(d, 'KEY.csv')), fill(d, 'L1'), fill(d, 'L2'), 'yeshivish', d, {seed:2}); return resolve(d, R(path.join(d, 'ADJUDICATE.csv')), 'yeshivish', 'V1', true); }, /volunteer code/);
  refuses('resolve with a cut AGREED sheet is refused', () => { const d = tmp(); makeBlind(d, {seed:2}); merge(R(path.join(d, 'KEY.csv')), fill(d, 'L1'), fill(d, 'L2'), 'yeshivish', d, {seed:2});
    const f = path.join(d, 'AGREED.csv'); fs.writeFileSync(f, R(f).split('\n').slice(0, -3).join('\n') + '\n'); return resolve(d, R(path.join(d, 'ADJUDICATE.csv')), 'yeshivish', 'MOCK-V1', true); }, /in neither AGREED/);
  /* REV-SPEECH-TRUTH MUST 2 (3CC, Royal board): a tampered or doubled sheet refuses; it never collapses to the last row */
  { const tam = (what, edit, re) => refuses(what, () => { const {d} = session({'P02-A':'מַ'}); edit(d); return resolve(d, R(path.join(d, 'ADJUDICATE.csv')).replace(/,""\n/g, ',"A"\n'), 'yeshivish', 'MOCK-V1', true); }, re);
    const add = (d, f, line) => fs.appendFileSync(path.join(d, f), line + '\n');
    t('a session with one adjudicated clip still resolves (control)', () => { const {d, m} = session({'P02-A':'מַ'}); return m.adjudicate === 1 && fs.existsSync(path.join(d, 'actual-truth.csv')) ? true : 'adjudicate ' + m.adjudicate; });
    tam('AGREED with the same clip twice is refused (not last-one-wins)', d => add(d, 'AGREED.csv', '"P01-A","NO_SPEECH"'), /AGREED P01-A appears twice/);
    tam('AGREED with a clip that is not in the benchmark is refused (not dropped)', d => add(d, 'AGREED.csv', '"Q01-A","בָּ"'), /AGREED Q01-A is not a clip/);
    tam('an adjudicated clip that is also in AGREED is refused (not overwritten)', d => add(d, 'AGREED.csv', '"P02-A","NO_SPEECH"'), /already in AGREED/);
    tam('KEY-ADJ naming a clip that is not in the benchmark is refused', d => fs.writeFileSync(path.join(d, 'KEY-ADJ.csv'), R(path.join(d, 'KEY-ADJ.csv')).replace('"P02-A"', '"Q99-A"')), /KEY-ADJ Q99-A is not a clip/);
    tam('KEY-ADJ with the same code twice is refused', d => { const k = parseCSV(R(path.join(d, 'KEY-ADJ.csv')))[0].code; add(d, 'KEY-ADJ.csv', '"' + k + '","P03-A"'); }, /KEY-ADJ code .* appears twice/);
    tam('KEY-ADJ with the same clip under two codes is refused', d => add(d, 'KEY-ADJ.csv', '"JZZZZZ","P02-A"'), /KEY-ADJ P02-A appears twice/);
    /* REV-SPEECH-TRUTH-2 (3CC SHOULD, required): a resolve sheet with an extra column, or a row with an extra cell, refuses (a note can carry a name) */
    const recol = (d, f, from, to) => fs.writeFileSync(path.join(d, f), R(path.join(d, f)).replace(from, to));
    tam('AGREED with an extra column (notes) is refused', d => recol(d, 'AGREED.csv', /^"?id"?,"?heard"?/, '"id","heard","notes"'), /AGREED must have exactly the columns id,heard/);
    tam('AGREED with a row that has an extra cell is refused', d => add(d, 'AGREED.csv', '"P50-B","NO_SPEECH","a name"'), /AGREED row .* has 3 cells, not 2/);
    tam('KEY-ADJ with an extra column is refused', d => recol(d, 'KEY-ADJ.csv', /^"?code"?,"?id"?/, '"code","id","notes"'), /KEY-ADJ must have exactly the columns code,id/);
    tam('ADJUDICATE with a row that has an extra cell is refused', d => recol(d, 'ADJUDICATE.csv', /\n$/, ',"a name"\n'), /ADJUDICATE must keep exactly .* has 5 cells, not 4/);
    t('a refused resolve leaves no old truth file behind', () => { const {d} = session({'P02-A':'מַ'}); add(d, 'AGREED.csv', '"P01-A","NO_SPEECH"');
      try { resolve(d, R(path.join(d, 'ADJUDICATE.csv')).replace(/,""\n/g, ',"A"\n'), 'yeshivish', 'MOCK-V1', true); return 'not refused'; } catch (e) { if (!(e instanceof Refused)) throw e; }
      return ['truth.csv', 'truth-corrections.csv', 'actual-truth.csv'].every(f => !fs.existsSync(path.join(d, f))) ? true : 'an old truth file is still there'; }); }
  t('the recording order keeps each pair apart and is the same every time', () => { const a = order(rows).map(r => r.id).join(); return a === order(rows).map(r => r.id).join() && !/(P\d\d)-.,\1-/.test(a) ? true : 'order changed or pair adjacent'; });
  t('SPLIT: 25 calibration and 25 held-out pairs, at least 2 of each in every group of 5, no overlap', () => { const s = split(rows), c = new Set(s.pairs.calibration);
    if (c.size !== 25 || s.pairs.heldout.length !== 25 || s.pairs.heldout.some(p => c.has(p))) return 'sizes ' + c.size + '/' + s.pairs.heldout.length;
    const g = {}; rows.filter(r => r.id.endsWith('-A')).forEach(r => { g[r.group] = g[r.group] || [0, 0]; g[r.group][c.has(pairOf(r.id)) ? 0 : 1]++; });
    return Object.values(g).every(x => x[0] >= 2 && x[1] >= 2 && x[0] + x[1] === 5) ? true : JSON.stringify(g); });
  ok.forEach(x => console.log('ok   ' + x)); bad.forEach(x => console.log('FAIL ' + x)); console.log(ok.length + ' ok, ' + bad.length + ' failed (MOCK sheets; no voice, no audio; says nothing about any engine or reader)'); return bad.length ? 1 : 0; }

if (require.main === module){ const a = process.argv, g = k => { const i = a.indexOf(k); return i > 0 ? a[i + 1] : null; }, mock = a.includes('--mock');
  try {
    if (a.includes('--self-test')) process.exit(selfTest());
    const cmd = a[2];
    if (cmd === 'blind'){ const d = outDir(g('--out'), mock); console.log('blind: ' + makeBlind(d, {seed:mock && g('--seed') ? +g('--seed') : null}).codes + ' codes in ' + d + (mock ? ' (MOCK)' : '')); }
    else if (cmd === 'merge'){ const d = outDir(g('--out'), mock); const m = merge(fs.readFileSync(g('--key'), 'utf8'), fs.readFileSync(g('--l1'), 'utf8'), fs.readFileSync(g('--l2'), 'utf8'), g('--havara'), d, {seed:mock && g('--seed') ? +g('--seed') : null});
      console.log(`merge: ${m.agreed} agreed, ${m.adjudicate} to a separate blind adjudicator (ADJUDICATE.csv)`); }
    else if (cmd === 'resolve'){ const d = outDir(g('--dir'), mock); const r = resolve(d, fs.readFileSync(g('--adjudicated'), 'utf8'), g('--havara'), g('--speaker'), mock);
      console.log(`truth: ${r.n} trials ${JSON.stringify(r.labels)}; ambiguous ${r.amb.join(' ') || 'none'}; unresolved ${r.unresolved.length}; actual-truth ${JSON.stringify(r.actual)}`); }
    else if (cmd === 'mock-session'){ const d = outDir(g('--out'), true), hv = g('--havara') || 'yeshivish', seed = +(g('--seed') || 5), sp = speakerCode(g('--speaker'), true);
      const over = Object.fromEntries((g('--heard') || '').split(',').filter(Boolean).map(x => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
      const rows = load(), byId = Object.fromEntries(rows.map(r => [r.id, r])); Object.keys(over).forEach(id => { if (!byId[id]) throw new Refused(id + ' is not a trial'); });
      makeBlind(d, {seed}); const key = parseCSV(fs.readFileSync(path.join(d, 'KEY.csv'), 'utf8'));
      const fillL = L => toCSV(['code', 'heard'], key.filter(k => k.listener === L).map(k => ({code:k.code, heard:over[k.id] !== undefined ? over[k.id] : isEvidence(byId[k.id].planned_utterance) ? byId[k.id].planned_utterance : 'NO_SPEECH'})));
      merge(fs.readFileSync(path.join(d, 'KEY.csv'), 'utf8'), fillL('L1'), fillL('L2'), hv, d, {seed});
      const adj = parseCSV(fs.readFileSync(path.join(d, 'ADJUDICATE.csv'), 'utf8')).map(r => Object.assign(r, {decision:g('--adjudicate') || 'A'}));
      const r = resolve(d, toCSV(['code', 'heard_a', 'heard_b', 'decision'], adj), hv, sp, true);
      console.log(`MOCK session ${sp} (made-up listeners, no audio): actual-truth ${JSON.stringify(r.actual)} -> ${path.join(d, 'actual-truth.csv')}`); }
    else console.log('kit: ' + writeKit().cards + ' cards written to ' + path.relative(ROOT, KIT));
  } catch (e) { if (e instanceof Refused) { console.error('REFUSED: ' + e.message); process.exit(2); } throw e; } }
module.exports = {order, split, makeBlind, merge, resolve, heardValue, Refused, ACTUAL};
