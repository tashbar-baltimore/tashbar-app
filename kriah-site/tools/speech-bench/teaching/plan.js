/* TEACHING VOICE, chapter 1: the exact clips a qualified adult reader must record, derived from the candidate's own code
   (never typed by hand, so the list cannot drift from what the game says). Read-only over the candidate: it loads
   learning/ladder.js (which loads course.js), pegs.js and checks the quest.js line templates it copies.
   No audio is made, fetched or played here. Nothing is generated: every clip waits for a real adult reader.
   node plan.js --public <candidate kriah-site/public> [--chapter 0] [--out file.json] [--check file.json] | --self-test */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
// the lines quest.js says on chapter screens (copied here; --public checks they are still there, word for word)
const TPL = { meet: "p && p.line ? p.line + ' Say it 3 times!'", listen: "say(`Listen: ${it.say}!`, true)", hook: "|| Q.L.hook);" };
const NEK = ['Kometz','Pasach','Chirik','Segol','Tzeirei','Cholam','Kubutz','Shuruk','Sheva','Chataf','Dagesh'];
function load(pub){
  const ladder = require(path.join(pub, 'royal', 'learning', 'ladder.js'));
  const box = {}; box.window = box; vm.runInNewContext(fs.readFileSync(path.join(pub, 'pegs.js'), 'utf8'), box);
  const quest = fs.readFileSync(path.join(pub, 'quest.js'), 'utf8');
  return {ladder, pegs: box.KriahPegs, quest, course: require(path.join(pub, 'course.js'))}; }
function hebWords(line, known){ return [...new Set(String(line).split(/[^A-Za-z\-']+/).filter(w => known.has(w)))]; }
function derive(src, chapter){
  const miss = Object.entries(TPL).filter(([, t]) => !src.quest.includes(t)).map(([k]) => k);
  if (miss.length) throw new Error('quest.js lines changed (' + miss.join(', ') + '): re-read quest.js before planning');
  const ch = src.ladder.chapter(chapter), P = src.pegs.letters, NAME = (src.course.NAME || (src.course.KriahCourse || {}).NAME) || {};
  const known = new Set([...Object.values(NAME).flatMap(n => String(n).split(/\s+/).filter(w => /^[A-Z]/.test(w))), ...NEK, ...Object.values(P).map(p => p.word).filter(Boolean)]);
  const need = [], add = o => { if (!need.some(x => x.id === o.id)) need.push(Object.assign({status: 'waiting-for-reader', now: 'the grown-up says it'}, o)); };
  const lineClip = (id, where, line) => add({id, kind: 'line', where, line, heb_words: hebWords(line, known)});
  if (ch.hook) lineClip('c' + (chapter + 1) + '-hook', 'the land card and the first meet screen', ch.hook);
  ch.model.forEach(m => { const p = P[m.t] || {}, nm = m.name || p.name, slug = String(nm).toLowerCase();
    if (p.line) lineClip(`c${chapter + 1}-meet-${slug}`, `meet card: ${nm} (I do)`, p.line + ' Say it 3 times!');
    add({id: `name-${slug}`, kind: 'name', where: `the ${nm} card, "hear it again"`, letter: m.t, say_as: nm});
    if (m.sound && m.sound !== 'quiet') add({id: `sound-${slug}`, kind: 'sound', where: `the ${nm} card, "hear the sound"`, text: m.t, say_as: m.sound,
      reader_note: 'the sound alone, as a rebbe teaches it to a boy; the havara expert decides how a lone stop sound is said'});
    if (p.word) add({id: `word-${p.word.toLowerCase()}`, kind: 'word', where: `the ${nm} poster picture`, say_as: p.word, text: '',
      reader_note: 'pointed text to be written in by the havara expert (not guessed here)'}); });
  ch.teach.forEach(it => { if (it.kind === 'name' && !(it.parts && it.parts.length > 1)) lineClip(`c${chapter + 1}-listen-${String(it.say).toLowerCase()}`, `watch me: ${it.say}`, `Listen: ${it.say}!`); });
  return {chapter: chapter + 1, title: ch.title || ch.name || '', from: 'candidate ladder chapter(' + chapter + ') + pegs.js + quest.js line templates', need}; }
function selfTest(){ let ok = 0, bad = 0; const t = (w, v) => v ? ok++ : (bad++, console.log('FAIL', w));
  const fake = {quest: Object.values(TPL).join('\n'), course: {NAME: {'א': 'Alef', 'בּ': 'Beis'}},
    pegs: {letters: {'א': {name: 'Alef', sound: 'quiet', word: 'Avatiach', line: 'Alef. Avatiach. Quiet!'}, 'בּ': {name: 'Beis', sound: 'b', word: 'Balonim', line: 'Beis. Balonim. b!'}}},
    ladder: {chapter: () => ({hook: 'Alef and Beis. Look at them!', model: [{t: 'א', name: 'Alef', sound: 'quiet'}, {t: 'בּ', name: 'Beis', sound: 'b'}],
      teach: [{kind: 'name', say: 'Alef'}, {kind: 'name', say: 'Beis'}]})}};
  const d = derive(fake, 0), ids = d.need.map(x => x.id);
  t('hook, 2 meets, 2 listens', ['c1-hook', 'c1-meet-alef', 'c1-meet-beis', 'c1-listen-alef', 'c1-listen-beis'].every(i => ids.includes(i)));
  t('Alef is quiet: no sound clip', !ids.includes('sound-alef') && ids.includes('sound-beis'));
  t('meet line is the exact spoken words', d.need.find(x => x.id === 'c1-meet-beis').line === 'Beis. Balonim. b! Say it 3 times!');
  t('heb words found', d.need.find(x => x.id === 'c1-meet-alef').heb_words.join() === 'Alef,Avatiach');
  t('every need waits for a reader', d.need.every(x => x.status === 'waiting-for-reader'));
  t('nothing has a file or sha', d.need.every(x => !x.sha256 && !x.file));
  let threw = false; try { derive(Object.assign({}, fake, {quest: 'changed'}), 0); } catch (e) { threw = true; } t('changed quest.js lines refused', threw);
  console.log(`teaching plan self-test: ${ok} ok, ${bad} fails`); process.exit(bad ? 1 : 0); }
if (require.main === module){
  const a = process.argv.slice(2), g = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
  if (a.includes('--self-test')) selfTest();
  const pub = g('--public'); if (!pub) { console.log('need --public <candidate kriah-site/public>'); process.exit(2); }
  const d = derive(load(path.resolve(pub)), +(g('--chapter') || 0)), j = JSON.stringify(d, null, 1) + '\n';
  if (g('--check')) { const same = fs.readFileSync(g('--check'), 'utf8') === j; console.log(same ? 'plan matches the candidate' : 'PLAN IS STALE: re-run with --out'); process.exit(same ? 0 : 1); }
  if (g('--out')) fs.writeFileSync(g('--out'), j); else process.stdout.write(j); }
module.exports = {derive, TPL};
