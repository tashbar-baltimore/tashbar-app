/* SPEECH-BENCH shared Hebrew code: CSV reader, pointed-Hebrew helpers, PROVISIONAL Ashkenazi havara phone maps, phone canon and diff.
   Used by bench.js (the scorer) and adapter.js (phone-model decisions), so both read a sign the same way. No network, no audio. */
'use strict';
/* ---------- CSV (RFC 4180: quotes, doubled quotes, commas and newlines inside quotes) ---------- */
function parseCSV(text, strict){ const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++){ const c = text[i];
    if (q){ if (c === '"'){ if (text[i + 1] === '"'){ f += '"'; i++; } else q = false; } else f += c; continue; }
    if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r'){ if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c; }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  const head = rows.shift();
  if (strict){ if (!head || head.join() !== strict.join()) throw new Error('must have exactly the columns ' + strict.join(',') + ' (it has ' + (head || []).join(',') + ')');   /* REV-SPEECH-TRUTH-2: no extra column (a note can carry a name) */
    rows.forEach((r, i) => { if (r.some(x => x !== '') && r.length !== head.length) throw new Error('row ' + (i + 2) + ' has ' + r.length + ' cells, not ' + head.length); }); }
  return rows.filter(r => r.some(x => x !== '')).map(r => Object.fromEntries(head.map((h, i) => [h, r[i] === undefined ? '' : r[i]]))); }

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

module.exports = {parseCSV, NFD, isEvidence, HEB_ONLY, consonants, hasPoints, pointed, HAVARA, VOW, CONS, phones, CANON, canon, diff};
