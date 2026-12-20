/* Kriyah Kingdom, the General's voice (PROOF): the machine voice (say.js, a stand-in until the recordings come) never says Hebrew.
   Every land name, lesson title and hook (the guide says the hook when a lesson opens) is put through KKSay.machineOk:
   a line holding a Hebrew word or a nekudah sound in English letters must stay silent (it waits for its recording);
   a plain English line must still be spoken. The word list here is this test's own (not say.js's), so it checks say.js.
   node kriah-site/tests/check-voice.js     (also run by tests/run.js) */
'use strict';
const path = require('path'), C = require(path.join(__dirname, '../public/course.js'));
global.self = global; self.KriahCourse = C; require(path.join(__dirname, '../public/say.js'));
const S = self.KKSay;
let fails = 0, n = 0; const ok = (c, m) => { n++; if(!c){ fails++; console.log('FAIL', m); } };
// Hebrew a boy hears in the course, written in English letters, and the nekudah sounds (kodesh words: siddur and chumash lessons)
const HEBREW = ['Siddur','Chumash','Modeh','Ani','Mah','Tovu','Torah','Tziva','pasuk','pesukim','shul','Yid','Bereishis','talmid','Hashem','Shema',
  'bracha','brachos','daven','davening','nekudah','nekudos','Alef','Beis','Kometz','Pasach','Chirik','Segol','Tzeirei','Cholam','Kubutz','Shuruk','Sheva','Dagesh',
  'eh','ay','aw','ee','oo'];
const hebIn = t => HEBREW.filter(w => new RegExp('\\b' + w + '\\b', 'i').test(t));
const lines = [];
C.LANDS.forEach(L => { lines.push(['land', L.name]); if(L.line) lines.push(['land line', L.line]); });   // the courtyard says "Today: {title}. {land line}" (VOICE)
C.SEQ.forEach(s => { lines.push(['title ' + s.id, s.t]); if(s.hook) lines.push(['hook ' + s.id, s.hook]); });
let silent = 0, spoken = 0;
for(const [where, t] of lines){ if(!t) continue; const m = S.machineOk(String(t)), h = hebIn(String(t)) , heb = /[\u0590-\u05FF]/.test(t);
  if(h.length || heb){ silent++; ok(m === null, `${where}: "${t}" has Hebrew (${h.join(', ') || 'letters'}), so the machine voice stays silent (it said: "${m}")`); }
  else if(m !== null) spoken++; }
// plain English lines are still spoken (the voice is not silenced by mistake)
['Read these. The gate opens!', 'Let there be light!', 'Who is reading today?', 'Long words! Cross the bridge!', 'Okay, say it again!']
  .forEach(t => ok(S.machineOk(t) === t, `plain English is spoken: "${t}"`));
ok(spoken >= 20, `most course lines are plain English and spoken (${spoken})`);
// every fixed line the code speaks is on the recording list (VOICE-LINES.md), so nothing is left to the machine voice for good
{ const fs = require('fs'), dir = path.join(__dirname, '../public'), list = fs.readFileSync(path.join(__dirname, '../VOICE-LINES.md'), 'utf8');
  fs.readdirSync(dir).filter(f => f.endsWith('.js')).forEach(f => { const src = fs.readFileSync(path.join(dir, f), 'utf8');
    for(const m of src.matchAll(/KKSay\.speak\(([^;]*?)\)\s*[;}]/g)) for(const q of m[1].matchAll(/'([^']{3,})'/g)) ok(list.includes(q[1]), f + ': "' + q[1] + '" is spoken but not on VOICE-LINES.md'); }); }
// the rebbe's one recording list (REBBE-LIST.md, tools/rebbe-list.js) is current with the course, and every id in REC is on a list
{ const cp = require('child_process'), r = cp.spawnSync(process.execPath, [path.join(__dirname, '../tools/rebbe-list.js'), '--check'], {encoding: 'utf8'});
  ok(r.status === 0, (r.stdout || r.stderr || '').trim());
  const fs = require('fs'), lists = fs.readFileSync(path.join(__dirname, '../VOICE-LINES.md'), 'utf8') + fs.readFileSync(path.join(__dirname, '../REBBE-LIST.md'), 'utf8');
  const m = fs.readFileSync(path.join(__dirname, '../public/say.js'), 'utf8').match(/const REC = (\{[\s\S]*?\});/), rec = m ? Function('return ' + m[1])() : {};
  Object.keys(rec).forEach(id => { ok(lists.includes('| ' + id + ' |'), `REC id ${id} is on VOICE-LINES.md or REBBE-LIST.md`);
    ok(fs.existsSync(path.join(__dirname, '../../art/sounds/kk-say-' + id + '.mp3')), `REC id ${id} has its file art/sounds/kk-say-${id}.mp3`); }); }
console.log(fails ? `check-voice: ${fails} of ${n} FAILED` : `check-voice: all passed (${lines.length} course lines: ${silent} with Hebrew stay silent, ${spoken} spoken)`);
process.exit(fails ? 1 : 0);
