/* SPEECH-ENGINES: the choices for the phoneme-sensitive forced choice, built from the benchmark CSV and one PROVISIONAL havara map.
   For each card (row) the choices are its target and every planned reading of the same target (the planned mistakes), as phone
   lists in the Meta model's IPA. A row whose target cannot be read phonetically, or whose choices sound the same in this havara
   (e.g. P40-B, P10-B in chassidish), is marked ambiguous: no forced choice may score it (it goes to the grown-up).
   No audio here. Usage: node hyps.js --havara yeshivish --out hyps.json [--csv SPEECH-BENCHMARK-100.csv] | --self-test */
'use strict';
const fs = require('fs'), path = require('path');
const {parseCSV, HAVARA, phones, canon} = require('../hebrew.js');
const CSV = path.join(__dirname, '../../../../docs/kriah/royal/SPEECH-BENCHMARK-100.csv');
const key = p => p ? p.join(' ') : null;
function build(rows, hv){
  if (!HAVARA[hv]) throw new Error('unknown havara ' + hv);
  const byTarget = {}; rows.forEach(r => { (byTarget[r.target] = byTarget[r.target] || new Set()).add(r.target).add(r.planned_utterance); });
  const out = {havara: hv, provisional: true, note: 'havara map is PROVISIONAL until a qualified Ashkenazi reader reviews it', items: {}};
  rows.forEach(r => {
    const tp = canon(phones(r.target, hv));
    const ch = [...byTarget[r.target]].map(u => ({text: u, is_target: u === r.target, phones: canon(phones(u, hv))}));
    const seen = {}; let ambiguous = !tp || r.group === 'no reliable evidence';
    ch.forEach(c => { const k = key(c.phones); if (!k) { if (c.is_target) ambiguous = true; return; } if (seen[k] && seen[k] !== c.text) ambiguous = ambiguous || c.is_target || seen[k] === r.target; seen[k] = seen[k] || c.text; });
    /* duplicates by sound: keep one entry per distinct phone list; the target's sound twice means the mistake cannot be heard in this havara */
    const uniq = []; const ks = new Set(); ch.forEach(c => { const k = key(c.phones); if (!k || ks.has(k)) return; ks.add(k); uniq.push(c); });
    const tk = key(tp); if (ch.some(c => !c.is_target && key(c.phones) === tk)) ambiguous = true;
    out.items[r.id] = {target: r.target, group: r.group, planned: r.planned_utterance, ambiguous, choices: ambiguous ? [] : uniq.map(c => ({text: c.text, is_target: key(c.phones) === tk, phones: c.phones}))};
  });
  return out; }
function selfTest(){
  const rows = parseCSV(fs.readFileSync(CSV, 'utf8')); let ok = 0, bad = 0; const t = (what, v) => { if (v === true) { ok++; } else { bad++; console.log('FAIL', what, v); } };
  for (const hv of Object.keys(HAVARA)){ const h = build(rows, hv);
    t(hv + ': 100 items', Object.keys(h.items).length === 100 || Object.keys(h.items).length);
    t(hv + ': every scored item has exactly one target choice and at least one other', Object.values(h.items).every(i => i.ambiguous || (i.choices.filter(c => c.is_target).length === 1 && i.choices.length >= 2)) || 'no');
    t(hv + ': no-evidence probes are never scored', Object.values(h.items).filter(i => i.group === 'no reliable evidence').every(i => i.ambiguous) || 'scored'); }
  const y = build(rows, 'yeshivish'), c = build(rows, 'chassidish');
  t('P01-B yeshivish: kamatz ɔ against patach a', JSON.stringify(y.items['P01-B'].choices.map(x => x.phones.join(''))) === JSON.stringify(['bɔ', 'ba']) || JSON.stringify(y.items['P01-B'].choices));
  t('P10-B chassidish is ambiguous (merges there)', c.items['P10-B'].ambiguous === true || 'scored');
  t('P40-B is ambiguous in every havara', Object.keys(HAVARA).every(hv => build(rows, hv).items['P40-B'].ambiguous) || 'scored');
  try { build(rows, 'sefardish'); t('unknown havara refused', 'accepted'); } catch (e) { t('unknown havara refused', true); }
  console.log(`hyps self-test: ${ok} ok, ${bad} fails`); process.exit(bad ? 1 : 0); }
if (require.main === module){
  const a = process.argv.slice(2), g = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  if (a.includes('--self-test')) selfTest();
  const hv = g('--havara'), out = g('--out'); if (!hv || !out) { console.log('usage: node hyps.js --havara h --out hyps.json'); process.exit(2); }
  const h = build(parseCSV(fs.readFileSync(g('--csv') || CSV, 'utf8')), hv); fs.writeFileSync(out, JSON.stringify(h, null, 1));
  const n = Object.values(h.items); console.log(`hyps ${hv}: ${n.length} items, ${n.filter(i => !i.ambiguous).length} scorable, ${n.filter(i => i.ambiguous).length} to the grown-up -> ${out}`); }
module.exports = {build};
