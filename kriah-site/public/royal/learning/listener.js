/* Royal Journey, lane B: THE READ-VERDICT ADAPTER (blueprint 2026-12-24 item 3, "Listener research"; separate from the rollout).
   Research only. No microphone, no audio, no network, no provider, no storage here: a verdict is plain data. Today every verdict that
   counts comes from the grown-up (provenance 'human'). A 'shadow' listener (any machine, now only mock fixtures) may be compared with
   the grown-up for research, and NEVER writes his records, never awards mastery and never replaces the grown-up's Right / Not yet.
   verdict: {verdict: 'correct' | 'notyet' | 'uncertain', confidence 0..1, error (only with evidence), evidence: {level: 'phoneme' |
   'consonant' | 'none', heard}, provenance: 'human' | 'shadow', havara, by}. Rules (normalize):
     - anything else, a missing or invalid confidence, confidence below the profile's floor, or no sound-level (phoneme) evidence of
       what he said, is 'uncertain' with route 'adult': the grown-up decides, never guessed
     - a 'correct' whose evidence is only the consonants (a transcript or bare skeleton) cannot pass a nekudah, blend, rule, phrase
       or pasuk skill, nor a dagesh or final-form letter: same consonants, wrong vowel (vah for וָ) looks identical -> 'uncertain'
     - a specific error is kept only when the evidence names it (heard), never invented
     - the havara profile is chosen by an authorized grown-up; a contrast the profile does not hold distinct (Kubutz and Shuruk,
       or Kometz and Pasach in a profile where they sound the same) cannot be a 'notyet' for that contrast alone
   RoyalListener.normalize(v, target), toEvent(v, base), bench(fixtures, listen, profile) */
(function(root){
'use strict';
const PROFILES = {   // which sound contrasts are distinct, per havara; the grown-up picks one; nothing is guessed from the child
  ashkenazi: {name: 'Ashkenazi (as Tashbar reads)', floor: 0.8, same: [['N:kubutz', 'N:shuruk'], ['N:cholam', 'N:cholamvav']], soft: {'ת': 's'}},
  sefardi: {name: 'Sefardi', floor: 0.8, same: [['N:kubutz', 'N:shuruk'], ['N:cholam', 'N:cholamvav'], ['N:kometz', 'N:pasach'], ['N:tzeirei', 'N:segol']], soft: {'ת': 't'}}};
const VERDICTS = ['correct', 'notyet', 'uncertain'], PROV = ['human', 'shadow'];
const NEEDS_SOUND = id => /^(N|B|RU|PH|PS):/.test(id) || (/^L:/.test(id) && /[\u05BCךםןףץ]/.test(id));   // a consonant match cannot show these
function sameIn(profile, a, b){ const P = PROFILES[profile] || PROFILES.ashkenazi; return P.same.some(p => p.includes(a) && p.includes(b)); }
/* make any verdict safe: returns {verdict, confidence, error, provenance, havara, route, why} */
function normalize(v, target){ v = v || {}; target = target || {}; const P = PROFILES[v.havara] || null, skills = target.skills || [];
  const out = {verdict: v.verdict, confidence: typeof v.confidence === 'number' ? v.confidence : null, error: null, provenance: v.provenance, havara: v.havara || null, route: 'adult', why: ''};
  if(!PROV.includes(v.provenance)) return Object.assign(out, {verdict: 'uncertain', why: 'unknown provenance'});
  if(!P) return Object.assign(out, {verdict: 'uncertain', why: 'no havara chosen by a grown-up'});
  if(!VERDICTS.includes(v.verdict)) return Object.assign(out, {verdict: 'uncertain', why: 'not a verdict'});
  if(v.provenance === 'human'){ if(v.by !== 'adult') return Object.assign(out, {verdict: 'uncertain', why: 'a human verdict must be the grown-up'});
    out.route = 'records'; if(v.error && v.evidence && v.evidence.heard) out.error = v.error; return Object.assign(out, {why: 'the grown-up heard it'}); }
  /* shadow from here: research only; anything not clearly supported goes back to the grown-up (Dot a1b37efe) */
  out.route = 'research'; const adult = why => Object.assign(out, {verdict: 'uncertain', route: 'adult', why});
  if(out.verdict === 'uncertain') return adult('the listener is not sure: the grown-up decides');
  if(!(typeof v.confidence === 'number' && isFinite(v.confidence) && v.confidence >= 0 && v.confidence <= 1)) return adult('no valid confidence (0 to 1): the grown-up decides');
  if(out.confidence < P.floor) return adult('confidence below ' + P.floor + ': the grown-up decides');
  const lvl = (v.evidence || {}).level, heardIt = !!String((v.evidence || {}).heard || '').trim();
  if(out.verdict === 'correct' && lvl === 'consonant' && skills.some(NEEDS_SOUND)) return adult('only the consonants matched: that cannot show the nekudah, dagesh or final form');
  if(lvl !== 'phoneme' || !heardIt) return adult('no sound-level evidence of what he said: the grown-up decides');
  if(out.verdict === 'notyet' && v.contrast && sameIn(v.havara, v.contrast[0], v.contrast[1])) return adult('this havara reads ' + v.contrast.join(' and ') + ' the same');
  if(out.verdict === 'notyet' && v.error) out.error = v.error;   // phoneme evidence is already required above
  return Object.assign(out, {why: 'shadow verdict, for comparison only'}); }
/* a records.js event, only for the grown-up's own verdict; a shadow or uncertain verdict never becomes one */
function toEvent(v, base){ const n = normalize(v, base); if(n.route !== 'records' || n.verdict === 'uncertain') return null;
  return Object.assign({}, base.event, {mode: 'read', verifiedBy: 'adult', result: n.verdict === 'correct' ? 'right' : 'notyet'}); }
/* the benchmark: fixtures are made-up, non-voice rows {id, contrast, target:{show, skills}, truth: 'correct'|'notyet' (the graders'
   agreed label), ms, cost}; listen(fixture) returns a raw shadow verdict. Reports per contrast: false accepts (said correct, truth
   notyet), false rejects (said notyet, truth correct), uncertain (sent to the grown-up), agreements, mean latency, total cost.
   A false accept is the costly error: it would have inflated mastery, so it is reported first. */
function bench(fixtures, listen, profile){ const by = {};
  fixtures.forEach(f => { const raw = Object.assign({havara: profile, provenance: 'shadow', contrast: f.contrastSkills}, listen(f)), n = normalize(raw, f.target), k = f.contrast || 'other';
    const b = by[k] = by[k] || {contrast: k, n: 0, falseAccept: 0, falseReject: 0, uncertain: 0, agree: 0, ms: 0, cost: 0, faIds: []};
    b.n++; b.ms += f.ms || 0; b.cost += f.cost || 0;
    if(n.verdict === 'uncertain') b.uncertain++; else if(n.verdict === f.truth) b.agree++; else if(n.verdict === 'correct'){ b.falseAccept++; b.faIds.push(f.id); } else b.falseReject++; });
  return Object.values(by).map(b => Object.assign(b, {meanMs: b.n ? Math.round(b.ms / b.n) : 0})).sort((a, b) => b.falseAccept - a.falseAccept || a.contrast.localeCompare(b.contrast)); }
const API = {PROFILES, normalize, toEvent, bench, sameIn, NEEDS_SOUND};
if(typeof module !== 'undefined' && module.exports) module.exports = API; else root.RoyalListener = API;
})(typeof self !== 'undefined' ? self : this);
