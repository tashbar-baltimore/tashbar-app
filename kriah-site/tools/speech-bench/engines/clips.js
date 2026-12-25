/* SPEECH-ENGINES: checks the teacher-approved pronunciation clip register (docs/kriah/royal/teaching-sounds/register.json).
   A clip may be "approved" only with: a source whose status is "permission-granted" with a written permission_ref; an ADULT reader
   (role, never a child); the havara and the pointed text; an expert's havara check; a teacher's approval (role and board ref); the file's
   sha256; synthetic:false. Anything generated (TTS, voice cloning, a model) is refused outright: it is never a model sound.
   node clips.js [register.json] | --self-test */
'use strict';
const fs = require('fs'), path = require('path');
const REG = path.join(__dirname, '../../../../docs/kriah/royal/teaching-sounds/register.json');
const HAV = ['yeshivish', 'litvish', 'chassidish', 'yekkish'], KINDS = ['sound', 'name', 'word', 'line'], SRC = ['permission-requested', 'permission-granted', 'not-a-source', 'not-started'];
function check(R){ const errs = [], src = {};
  (R.sources || []).forEach(s => { if (!s.id || src[s.id]) errs.push('source id missing or twice: ' + s.id); src[s.id] = s;
    if (!SRC.includes(s.status)) errs.push(s.id + ': status ' + s.status);
    if (s.status === 'permission-granted' && !s.permission_ref) errs.push(s.id + ': granted without a written permission_ref'); });
  const ids = new Set();
  (R.clips || []).forEach(c => { const w = c.id || '?'; if (!c.id || ids.has(c.id)) errs.push('clip id missing or twice: ' + w); ids.add(c.id);
    if (c.synthetic !== false) errs.push(w + ': synthetic must be false (generated speech is never a model sound)');
    if (/tts|synth|generat|clone|model/i.test(String(c.made_with || ''))) errs.push(w + ': made with ' + c.made_with + ': refused');
    if (c.reader_age !== 'adult') errs.push(w + ': reader_age must be adult (no child voices)');
    const s = src[c.source]; if (!s) errs.push(w + ': unknown source ' + c.source);
    if (c.status === 'approved') {
      if (!s || s.status !== 'permission-granted') errs.push(w + ': approved, but its source has no granted permission');
      if (!HAV.includes(c.havara)) errs.push(w + ': havara');
      const k = c.kind || 'sound';
      if (!KINDS.includes(k)) errs.push(w + ': kind ' + k);
      if ((k === 'sound' || k === 'word') && !/[\u05B0-\u05C7]/.test(c.text || '')) errs.push(w + ': text must be pointed Hebrew');
      if (k === 'name' && !(/[\u05D0-\u05EA]/.test(c.letter || '') && c.say_as)) errs.push(w + ': a letter name needs the letter and say_as');
      if (k === 'line' && !(c.line && Array.isArray(c.heb_words) && c.heb_words.length)) errs.push(w + ': a line needs its exact words (line) and the Hebrew words in it (heb_words)');
      if (!c.expert_havara_check) errs.push(w + ': no expert havara check');
      if (!(c.teacher_approval && c.teacher_approval.role && c.teacher_approval.ref)) errs.push(w + ': no teacher approval (role and board ref)');
      if (!/^[0-9a-f]{64}$/.test(c.sha256 || '')) errs.push(w + ': no sha256 of the approved file'); }
    else if (c.status !== 'pending') errs.push(w + ': status must be pending or approved'); });
  return errs; }
if (require.main === module){
  if (process.argv.includes('--self-test')) { let ok = 0, bad = 0; const t = (w, v) => v ? ok++ : (bad++, console.log('FAIL', w));
    const base = () => ({sources: [{id: 'S', status: 'permission-granted', permission_ref: 'board abc'}], clips: [{id: 'C1', source: 'S', status: 'approved', synthetic: false, reader_age: 'adult', havara: 'yeshivish', text: 'בָּ', expert_havara_check: 'ref', teacher_approval: {role: 'rebbe', ref: 'board x'}, sha256: 'a'.repeat(64)}]});
    t('a complete approved clip passes', check(base()).length === 0);
    const m = f => { const r = base(); f(r); return check(r).length > 0; };
    t('synthetic refused', m(r => r.clips[0].synthetic = true)); t('missing synthetic flag refused', m(r => delete r.clips[0].synthetic));
    t('TTS made_with refused', m(r => r.clips[0].made_with = 'Google TTS')); t('child reader refused', m(r => r.clips[0].reader_age = 'child'));
    t('source only requested: approval refused', m(r => r.sources[0].status = 'permission-requested'));
    t('granted without ref refused', m(r => r.sources[0].permission_ref = ''));
    t('no teacher approval refused', m(r => delete r.clips[0].teacher_approval)); t('no expert check refused', m(r => delete r.clips[0].expert_havara_check));
    t('unpointed text refused', m(r => r.clips[0].text = 'ב'));
    t('a line clip without heb_words refused', m(r => Object.assign(r.clips[0], {kind: 'line', line: 'Listen: Alef!', heb_words: []})));
    t('a complete line clip passes', !m(r => Object.assign(r.clips[0], {kind: 'line', line: 'Listen: Alef!', heb_words: ['Alef']})));
    t('a name clip without say_as refused', m(r => Object.assign(r.clips[0], {kind: 'name', letter: 'א'}))); t('no sha refused', m(r => r.clips[0].sha256 = ''));
    t('the committed register is valid', check(JSON.parse(fs.readFileSync(REG, 'utf8'))).length === 0);
    console.log(`clips self-test: ${ok} ok, ${bad} fails`); process.exit(bad ? 1 : 0); }
  const R = JSON.parse(fs.readFileSync(process.argv[2] || REG, 'utf8')), e = check(R);
  console.log(e.length ? 'REFUSED:\n- ' + e.join('\n- ') : `register ok: ${(R.clips || []).filter(c => c.status === 'approved').length} approved clips, ${(R.clips || []).length} in all; sources: ${(R.sources || []).map(s => s.id + ' ' + s.status).join(', ')}`); process.exit(e.length ? 2 : 0); }
module.exports = {check};
