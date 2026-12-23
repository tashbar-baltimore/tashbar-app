/* The listener's clip export (kriah-site/tools/clip-export.js), on MADE-UP clips only: no real recording is ever read here.
   node kriah-site/tests/clip-export.test.js */
const assert = require('assert'), fs = require('fs'), os = require('os'), path = require('path'), {execFileSync} = require('child_process');
const X = require('../tools/clip-export.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

// the rule: only the LAST stretch of talk before the grown-up's tap, with 0.15 s either side
const c = (talk, o) => Object.assign({item:'i1', say:'baw', step:'beat', mark:'RIGHT', ms:9000, type:'audio/webm', path:'clips/a.webm', talk}, o);
ok(X.cut(c([500, 2600, 6000, 6900])).from === 5850 && X.cut(c([500, 2600, 6000, 6900])).to === 7050, 'coaxing then reading: the last stretch is kept, padded');
ok(X.cut(c([100, 400])).from === 0, 'the cut never starts before the clip');
ok(X.cut(c([8000, 8950])).to === 9000, 'the cut never ends after the clip');
ok(X.cut(c([])).why === 'no talk', 'no talk: skipped');
ok(X.cut(c(undefined)).why === 'no talk', 'an old clip with no talk times: skipped');
ok(/chatter/.test(X.cut(c([0,300, 500,900, 1000,1500, 2000,2500, 3000,3600])).why), '5 stretches: mostly chatter, skipped');
ok(!X.cut(c([0,300, 500,900, 1000,1500, 2000,2500])).why, '4 stretches: kept');
ok(/shorter/.test(X.cut(c([1000, 1150])).why), 'a last stretch under 0.2 s: skipped');
ok(/longer than 6/.test(X.cut(c([1000, 7500])).why), 'a last stretch over 6 s: skipped');
ok(/mark/.test(X.cut(c([1000, 2000], {mark:null})).why), 'no grown-up mark: skipped (training needs it)');
ok(/20 s/.test(X.cut(c([1000, 2000], {ms:21000})).why), 'over 20 s: skipped');
ok(/unreadable/.test(X.cut(c([1000, 2000, 3000])).why) && /unreadable/.test(X.cut(c([2000, 1000])).why), 'odd or backwards talk times: skipped');
// STEP 4: training only with the separate yes, and a later "no" wins
const RK = 'AbCdEfGhJkMnPqRsTuVw', RK2 = 'ZyXwVuTsRqPnMkJhGfEd';
ok(X.allowed(c([1,2], {train:true, rk:RK})).why === undefined, 'a clip with train:true and a reader key may be used');
ok(/no training/.test(X.allowed(c([1,2], {train:false, rk:RK})).why), 'train:false (parent said no to training): never used');
ok(/no training/.test(X.allowed(c([1,2])).why), 'an old bundled-agreement clip (no train answer): never used');
ok(/no training/.test(X.allowed(c([1,2], {train:true})).why), 'train:true but no reader key: never used');
ok(/said no later/.test(X.allowed(c([1,2], {train:true, rk:RK}), X.noSet([{rk:RK, what:'train'}])).why), 'a later "no to training" note: not used');
ok(/said no later/.test(X.allowed(c([1,2], {train:true, rk:RK}), X.noSet([{rk:RK, what:'all'}])).why), 'a later "delete his recordings" note: not used');
ok(X.allowed(c([1,2], {train:true, rk:RK2}), X.noSet([{rk:RK, what:'all'}])).why === undefined, 'another reader\'s note does not touch this one');
ok(X.readDocs('{"a":1}\n{"a":2}\n').length === 2 && X.readDocs('[{"a":1}]').length === 1, 'reads a JSON array or one object per line');

// the whole export, on made-up tones, if this machine has ffmpeg
let ff = true; try{ execFileSync('ffmpeg', ['-version'], {stdio:'pipe'}); }catch(e){ ff = false; }
if(ff){
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'clipx-')), au = path.join(dir, 'audio'), out = path.join(dir, 'out'); fs.mkdirSync(au);
  const tone = (name, secs) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `sine=frequency=440:duration=${secs}`, path.join(au, name)], {stdio:'pipe'});
  tone('m1.wav', 8); tone('m2.wav', 5); tone('m3.wav', 4);
  const docs = [
    {item:'L:alef', say:'Alef', step:'let', mark:'RIGHT', ms:8000, type:'audio/webm', path:'clips/m1.wav', talk:[300, 2500, 5000, 6200], at:'2026-12-18', uid:'someone', train:true, rk:RK},
    {item:'B:baw', say:'baw', step:'beat', mark:'TWIN:b|k', ms:5000, type:'audio/webm', path:'clips/m2.wav', talk:[1000, 1800], train:true, rk:RK2},
    {item:'B:maw', say:'maw', step:'beat', mark:'RIGHT', ms:4000, type:'audio/webm', path:'clips/m3.wav', talk:[], train:true, rk:RK},
    {item:'B:law', say:'law', step:'beat', mark:'RIGHT', ms:4000, type:'audio/webm', path:'../../etc/passwd', talk:[1000, 1800], train:true, rk:RK},
    {item:'B:taw', say:'taw', step:'beat', mark:'RIGHT', ms:4000, type:'audio/webm', path:'clips/m2.wav', talk:[1000, 1800], train:false, rk:RK},
    {item:'B:saw', say:'saw', step:'beat', mark:'RIGHT', ms:4000, type:'audio/webm', path:'clips/m2.wav', talk:[1000, 1800], train:true, rk:'QqQqQqQqQqQqQqQqQqQq'},
  ];
  fs.writeFileSync(path.join(dir, 'clips.json'), docs.map(d => JSON.stringify(d)).join('\n'));
  fs.writeFileSync(path.join(dir, 'optouts.json'), JSON.stringify([{rk:'QqQqQqQqQqQqQqQqQqQq', what:'train'}]));
  const r = X.run(path.join(dir, 'clips.json'), au, out, {sample:5, seed:7, optouts:path.join(dir, 'optouts.json')});
  ok(r.kept === 2 && r.skipped['no talk'] === 1 && r.skipped['audio file missing'] === 1 && r.skipped['no training permission'] === 1 && r.skipped['parent said no later'] === 1,
    'made-up export: 2 cut, 1 with no talk, 1 whose path leaves the audio folder, 1 with no to training, 1 with a later no');
  const rows = fs.readFileSync(path.join(out, 'clips.csv'), 'utf8').trim().split('\n');
  ok(rows[0] === 'file,item,say,step,mark,ms', 'clips.csv has only file, item, say, step, mark, ms');
  ok(!/someone|2026|clips\/|m1|m2/.test(rows.join('\n')), 'no account, date, path or original name is copied');
  const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(out, f)]).toString();
  const alef = rows.find(l => l.includes('L:alef')).split(','), baw = rows.find(l => l.includes('B:baw')).split(',');
  ok(Math.abs(dur(alef[0]) - 1.5) < 0.06, `the coaxed clip keeps only his reading: 1.5 s (got ${dur(alef[0]).toFixed(2)})`);
  ok(Math.abs(dur(baw[0]) - 1.1) < 0.06, `a plain clip: 0.8 s of talk + padding = 1.1 s (got ${dur(baw[0]).toFixed(2)})`);
  ok(+alef[5] === 1500 && baw[4] === 'TWIN:b|k', 'the length and the grown-up\'s mark are written');
  const s = fs.readFileSync(path.join(out, 'sample.csv'), 'utf8').trim().split('\n');
  ok(s.length === 3 && /rebbe/.test(s[0]), 'sample.csv: every piece (2 of 2) for the rebbe to listen to, with his column');
  ok(/no talk,1/.test(fs.readFileSync(path.join(out, 'skipped.csv'), 'utf8')), 'skipped.csv counts by reason');
  fs.rmSync(dir, {recursive:true, force:true});
} else console.log('(no ffmpeg here: the audio part was not run)');
console.log(`clip-export: all ${n} checks passed${ff ? '' : ' (rule only)'}`);
