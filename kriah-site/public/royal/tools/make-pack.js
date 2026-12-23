#!/usr/bin/env node
/* Kriyah 2.0: writes royal/pack.js, the lesson data the 2.0 screens and the private preview use, from the 1.0 engine
   (course.js, read only). Pure data, no engine code: for each lesson asked for, its title, land, the meet / I do / we do
   items, the read items (said aloud, scored by a grown-up) and the pick items (recognition), each with its skill ids.
   Run: node kriah-site/public/royal/tools/make-pack.js [first last]   (default lessons 0-40) */
const path = require('path'), fs = require('fs');
const C = require(path.join(__dirname, '..', '..', 'course.js'));
const a = +(process.argv[2] || 0), b = +(process.argv[3] || 40), out = { version: 'pack-1', made: new Date().toISOString().slice(0, 10), from: 'course.js', NAME: C.NAME, lessons: {} };
const skill = (x, kind) => { try { return [...C.skillsOf(x.show, kind, x.answer)].join('+') || C.sid(x.answer || x.show); } catch (e) { return ''; } };
const item = (x, kind) => Object.assign({ show: x.show, say: x.say, kind: x.kind }, x.answer ? { answer: x.answer, ask: x.ask } : {}, { skillId: kind === 'pick' ? C.sid(x.answer) : skill(x, 'read') });
for (let i = a; i <= b && i < C.SEQ.length; i++) {
  const L = C.lesson(i, {}, 1); if (!L) continue;
  const all = [].concat(L.youdo || [], L.check || []);
  out.lessons[i] = { id: L.id, t: L.t, hook: L.hook, land: L.land && { id: L.land.id, name: L.land.name },
    meet: (L.meet || []).map(m => ({ kind: m.kind, glyph: m.glyph, name: m.name, sound: m.sound })),
    ido: (L.ido || []).map(x => item(x)), wedo: (L.wedo || []).map(x => item(x, x.kind === 'pick' ? 'pick' : 'read')),
    reads: all.filter(x => x.kind !== 'pick').map(x => item(x, 'read')), picks: all.filter(x => x.kind === 'pick').map(x => item(x, 'pick')) };
}
const file = path.join(__dirname, '..', 'pack.js');
fs.writeFileSync(file, '/* Made by royal/tools/make-pack.js from course.js; do not edit by hand. */\nwindow.ROYAL_PACK = ' + JSON.stringify(out) + ';\n');
console.log('pack.js:', Object.keys(out.lessons).length, 'lessons,', fs.statSync(file).size, 'bytes');
