// REV-SPEECH-ENGINES teach-audio probes: stand-in Audio, no sound.
const T = require(process.env.HOME + '/rb/se/kriah-site/tools/speech-bench/teaching/teach-audio.js');
const played = []; class A { constructor(s){ this.src = s; played.push(s); } play(){ return Promise.resolve(); } pause(){} }
const src = [{ id: 'S', status: 'permission-granted', permission_ref: 'letter-1' }];
const good = { id: 'c1', kind: 'name', letter: 'Bet', status: 'approved', synthetic: false, reader_age: 'adult', sha256: 'a'.repeat(64), expert_havara_check: 'x', teacher_approval: { role: 't', ref: 'r' }, file: 'bet.mp3', source: 'S', made_with: 'microphone' };
const out = [];
const t = (name, ok, d) => { out.push([name, ok, d]); console.log((ok ? 'PASS ' : 'FAIL ') + name, d || ''); };
let K = T.make({ Audio: A }); K.load({ sources: src, clips: [good] }, { base: 'sfx/' });
t('an approved granted clip plays', K.play('name:Bet') === 'clip' && played.pop() === 'sfx/bet.mp3');
K = T.make({ Audio: A }); K.load({ sources: src, clips: [Object.assign({}, good, { file: 'https://elsewhere.example/bet.mp3' })] }, { base: '' });
const r = K.play('name:Bet'); t('a register file that is a remote URL is refused', r !== 'clip', 'play -> ' + r + ' src ' + played.pop());
K = T.make({ Audio: A }); K.load({ sources: src, clips: [Object.assign({}, good, { file: '../../private/V1/P01-A.wav' })] }, { base: 'sfx/' });
const r2 = K.play('name:Bet'); t('a register file outside sfx/ (../) is refused', r2 !== 'clip', 'play -> ' + r2 + ' src ' + played.pop());
t('the bytes are checked against sha256 before play (no fetch/digest in teach-audio.js)', /digest|subtle|sha256\(/.test(require('fs').readFileSync(process.env.HOME + '/rb/se/kriah-site/tools/speech-bench/teaching/teach-audio.js', 'utf8').replace(/\/\^\[0-9a-f\]\{64\}\$\/\.test\(c\.sha256/, '')), 'sha256 is checked only for its shape');
K = T.make({ Audio: A }); K.load({ sources: src, clips: [Object.assign({}, good, { made_with: 'ElevenLabs' })] });
t('a clip made with a named TTS product (no tts/synth word) is refused', K.play('name:Bet') !== 'clip', '"ElevenLabs" passes the made_with word list; synthetic:false is the only guard');
require('fs').writeFileSync('teach-probe-result.json', JSON.stringify(out, null, 1));
