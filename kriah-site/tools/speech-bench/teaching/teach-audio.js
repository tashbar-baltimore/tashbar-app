/* TEACHING VOICE runtime (KKTeach): plays a teaching clip ONLY when the teaching register approves it; otherwise it plays
   nothing and returns 'grownup' (the grown-up beside him says it). It never makes speech (no speechSynthesis, no generated
   audio), never opens the microphone, and never sends a clip anywhere.
   Teaching and listening are kept apart: while a clip plays, the listener is paused (cancel any capture), and it is resumed
   only if it was listening before. A teaching clip is never scored (run.py refuses any file in the register).
   Proposed use (the game owner wires it; this lane edits no game file):
     KKTeach.load(register, {base: 'sfx/'}); in KKSay.speak(t, heb): const r = KKTeach.playLine(t, KKVoice); if(r === 'clip') return 'rec';
     on a letter card: KKTeach.play('name:' + letter, KKVoice) ('grownup' means show "Say it to him: Alef") */
(function(root){
'use strict';
const ok = c => c && c.status === 'approved' && c.synthetic === false && c.reader_age === 'adult' && /^[0-9a-f]{64}$/.test(c.sha256 || '')
  && !!c.expert_havara_check && !!(c.teacher_approval && c.teacher_approval.role && c.teacher_approval.ref) && !!c.file && !/tts|synth|generat|clone|model/i.test(String(c.made_with || ''));
const keyOf = c => { const k = c.kind || 'sound'; return k === 'line' ? 'line:' + c.line : k === 'name' ? 'name:' + c.letter : k === 'word' ? 'word:' + c.say_as : 'sound:' + c.text; };
function make(env){
  env = env || {};
  let idx = {}, base = '', cur = null, paused = null, refused = [];
  const T = {
    load(R, o){ idx = {}; refused = []; base = (o && o.base) || '';
      const granted = new Set((R.sources || []).filter(s => s.status === 'permission-granted' && s.permission_ref).map(s => s.id));
      (R.clips || []).forEach(c => { if (ok(c) && granted.has(c.source) && (!o || !o.havara || c.havara === o.havara)) idx[keyOf(c)] = c; else if (c && c.status === 'approved') refused.push(c.id); });
      return Object.keys(idx).length; },
    has(key){ return !!idx[key]; },
    refused(){ return refused.slice(); },
    busy(){ return !!(cur && !cur.paused && !cur.ended); },
    stop(){ if (cur) { try { cur.pause(); } catch (e) {} cur = null; } T._resume(); },
    _resume(){ const L = paused; paused = null; if (L && L.resume) try { L.resume(); } catch (e) {} },
    /* play a teaching clip; returns 'clip', 'grownup' (no approved clip: the grown-up says it) or 'muted' */
    play(key, listener){
      if (env.muted && env.muted()) return 'muted';
      const c = idx[key]; if (!c) return 'grownup';
      const A = env.Audio || root.Audio; if (!A) return 'grownup';
      T.stop();
      if (listener && listener.listening && listener.listening()) { if (listener.pause) listener.pause(); paused = listener; }   // never hear the clip as his reading
      try { cur = new A(base + c.file); const done = () => { if (cur && cur.__k === key) { cur = null; T._resume(); } }; cur.__k = key;
        cur.onended = done; cur.onerror = () => { done(); }; const p = cur.play(); if (p && p.catch) p.catch(() => done()); return 'clip'; }
      catch (e) { cur = null; T._resume(); return 'grownup'; } },
    playLine(text, listener){ return T.play('line:' + String(text || '').replace(/\s+/g, ' ').trim(), listener); } };
  return T; }
const API = {make, ok, keyOf};
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.KKTeach = make();
})(typeof window !== 'undefined' ? window : globalThis);
