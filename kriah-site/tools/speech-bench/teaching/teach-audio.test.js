/* KKTeach tests: no audio file is read or played; Audio is a stand-in that only records calls. No speech of any kind. */
'use strict';
const path = require('path'), {make} = require('./teach-audio.js');
const DOC = path.join(__dirname, '../../../../docs/kriah/royal/teaching-sounds/');
const REG = require(DOC + 'register.json'), PLAN = require(DOC + 'chapter-1-assets.json');
let okN = 0, bad = 0; const t = (w, v) => v ? okN++ : (bad++, console.log('FAIL', w));
const log = []; class FakeAudio { constructor(u){ this.src = u; this.paused = true; this.ended = false; log.push('new ' + u); }
  play(){ this.paused = false; log.push('play'); return Promise.resolve(); } pause(){ this.paused = true; log.push('pause'); }
  finish(){ this.ended = true; this.paused = true; this.onended && this.onended(); } }
const listener = on => ({on, listening(){ return this.on; }, pause(){ this.on = false; log.push('mic paused'); }, resume(){ this.on = true; log.push('mic resumed'); }, start(){ log.push('MIC STARTED'); }});
const keys = PLAN.need.map(n => n.kind === 'line' ? 'line:' + n.line : n.kind === 'name' ? 'name:' + n.letter : n.kind === 'word' ? 'word:' + n.say_as : 'sound:' + n.text);
// 1. today's register: nothing approved, so every chapter-1 need is said by the grown-up
const T = make({Audio: FakeAudio}); t('today: 0 clips loaded', T.load(REG) === 0);
t('today: all ' + keys.length + ' chapter-1 needs -> grownup', keys.every(k => T.play(k, listener(true)) === 'grownup'));
t('today: nothing played, mic untouched', log.length === 0);
// 2. a stand-in approved entry (TEST ONLY: no file exists, no voice): the wiring, not a pronunciation
const sha = 'f'.repeat(64), src = {id: 'S', status: 'permission-granted', permission_ref: 'TEST'};
const clip = o => Object.assign({id: 'X', source: 'S', status: 'approved', synthetic: false, reader_age: 'adult', havara: 'yeshivish', expert_havara_check: 'TEST',
  teacher_approval: {role: 'rebbe', ref: 'TEST'}, sha256: sha, file: 'kk-teach-test.mp3', kind: 'line', line: 'Listen: Alef!', heb_words: ['Alef']}, o);
const T2 = make({Audio: FakeAudio}); t('stand-in loads', T2.load({sources: [src], clips: [clip()]}, {base: 'sfx/'}) === 1);
const L = listener(true); log.length = 0;
t('approved line -> clip', T2.playLine('Listen:  Alef!', L) === 'clip');
t('mic paused BEFORE the clip plays', log.indexOf('mic paused') >= 0 && log.indexOf('mic paused') < log.indexOf('play'));
t('busy while playing', T2.busy());
const a = log.filter(x => x.startsWith('new '))[0]; t('plays from the given folder', a === 'new sfx/kk-teach-test.mp3');
// finish the clip
const insts = []; const T3 = make({Audio: class extends FakeAudio { constructor(u){ super(u); insts.push(this); } }}); T3.load({sources: [src], clips: [clip()]});
const L3 = listener(true); T3.playLine('Listen: Alef!', L3); insts[0].finish();
t('mic resumed after the clip ends', L3.on === true && !T3.busy());
const L4 = listener(false); log.length = 0; T3.playLine('Listen: Alef!', L4); insts[1].finish();
t('a mic that was off stays off', L4.on === false && !log.includes('mic resumed'));
t('teaching never starts the mic', !log.includes('MIC STARTED'));
t('other lines still -> grownup', T3.playLine('Listen: Beis!', L3) === 'grownup');
// 3. refusals: these never play even if marked approved
const refuse = (w, o, s) => { const R = make({Audio: FakeAudio}); t(w, R.load({sources: [s || src], clips: [clip(o)]}) === 0 && R.refused().includes('X')); };
refuse('synthetic refused', {synthetic: true}); refuse('no synthetic flag refused', {synthetic: undefined});
refuse('TTS made_with refused', {made_with: 'a TTS voice'}); refuse('child reader refused', {reader_age: 'child'});
refuse('no teacher approval refused', {teacher_approval: null}); refuse('no expert check refused', {expert_havara_check: ''});
refuse('no sha refused', {sha256: ''}); refuse('source only requested refused', {}, {id: 'S', status: 'permission-requested'});
const H = make({Audio: FakeAudio}); t('other havara not loaded', H.load({sources: [src], clips: [clip()]}, {havara: 'chassidish'}) === 0);
const M = make({Audio: FakeAudio, muted: () => true}); M.load({sources: [src], clips: [clip()]}); t('muted -> nothing', M.playLine('Listen: Alef!') === 'muted');
t('module has no speechSynthesis or getUserMedia', !/speechSynthesis|getUserMedia|fetch\(|XMLHttpRequest|sendBeacon/.test(require('fs').readFileSync(__dirname + '/teach-audio.js', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')));
console.log(`teach-audio test: ${okN} ok, ${bad} fails (stand-in Audio; no sound, no voice, no file)`); process.exit(bad ? 1 : 0);
