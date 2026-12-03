/* THE STAR CHART (Games Sprint row G-K2, docs/games/designs/G-K2.md; src/GameStars.js).
   server(): on the real server code:
     - every item of every level has ONE right answer (the server's answer is the item's own), its kind is known, no item twice;
     - aim and recall: the meaning is a star of the family named, and no meaning lives in two families (the sky is fixed);
     - front: the word starts with its letter, the letter's star is a front letter, the joined English answer is the letter's meaning + the word's;
     - lit and find: the lit or found words are real positions of the phrase; trace: at least 2 English stars, none alike;
     - KODESH: no Divine Name in any form anywhere in the game's file (L3), and no letter row spells part of one;
     - the levels run in the Chumash ladder's order (LK.CHU, curriculum index), each a real rung; masters is empty (LK.CHU is a BOTH unit);
     - the server refuses an item that is not in its level.
   Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm'), fs = require('fs'), path = require('path');
const KINDS = { aim: 4, recall: 4, front: 5, lit: 4, find: 4, trace: 3 };
const FRONT = { 'ו': 'and', 'ה': 'the', 'ב': 'in', 'ל': 'to', 'מ': 'from' };
const strip = s => String(s).replace(/[֑-ׇ]/g, '').replace(/־/g, ' ');
/* any form of a Divine Name, with the marks taken off (the substitute forms too: none may appear in a game) */
const NAME = /יהו(?!ד)|אלהי|אלקי|אלוק|אלוה|שדי|אדנ|צבאו|(^|[^א-ת])יה([^א-ת]|$)|(^|[^א-ת])אל([^א-ת]|$)/;

function server() {
  const fails = [], oks = [], f = m => fails.push('star chart (server): ' + m);
  const rt = createRuntime({ store: { books: {}, props: {} } });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));
  const L = ev('GC_GAMES.stars.levels.map(function (l) { return { id: l.id, ch: l.ch, skill: l.skill, items: l.items() }; })');
  const FAM = ev('GC_GAMES.stars.families'), home = {}, bad = [];
  Object.keys(FAM).forEach(k => FAM[k].stars.forEach(m => { if (home[m]) bad.push('"' + m + '" lives in two families'); home[m] = k; }));
  let n = 0;
  L.forEach(l => {
    const seen = {};
    if (l.items.length < 20) bad.push(l.id + ' has only ' + l.items.length + ' items (a round needs 20)');
    l.items.forEach(d => {
      n++; const key = JSON.stringify(d), k = d[0], right = ev('gcRight_(GC_GAMES.stars,' + JSON.stringify(l.id) + ',' + key + ')');
      if (!KINDS[k] || d.length !== KINDS[k] || d.some(x => typeof x !== 'string' || !x)) { bad.push(l.id + ' ' + key + ': unknown kind or a missing part'); return; }
      if (right !== d[2]) bad.push(l.id + ' ' + key + ': the server\'s answer is ' + right);
      if (seen[key]) bad.push(l.id + ': the same item twice'); seen[key] = 1;
      const words = strip(d[1]).split(/\s*·\s*|\s+/).filter(Boolean);
      if (k === 'aim' || k === 'recall') { if (home[d[2]] !== d[3]) bad.push(l.id + ' ' + key + ': its meaning is not a star of family ' + d[3]); }
      if (k === 'front') {
        if (strip(d[1]).charAt(0) !== d[3] || !FRONT[d[3]]) bad.push(l.id + ' ' + key + ': the word must start with its front letter');
        if (!home[d[4]]) bad.push(l.id + ' ' + key + ': the word\'s own meaning is not a star');
        const base = d[4].replace(/^an? /, ''), want = d[3] === 'ו' ? 'and ' + d[4] : FRONT[d[3]] + ' the ' + base;
        if (d[2] !== want && !(d[3] === 'ה' && d[2] === 'the ' + base) && !(d[3] === 'מ' && d[2] === 'from ' + d[4])) bad.push(l.id + ' ' + key + ': the joined meaning should be "' + want + '"');
      }
      if (k === 'lit' && !(+d[3] >= 1 && +d[3] <= words.length)) bad.push(l.id + ' ' + key + ': the lit word is not in the phrase');
      if (k === 'find') { const p = d[2].split(',').map(Number); if (p.some(x => !(x >= 1 && x <= words.length)) || p.join(',') !== p.slice().sort((a, b) => a - b).join(',')) bad.push(l.id + ' ' + key + ': the found words are not positions of the phrase, in order'); }
      if (k === 'trace') { const t = d[2].split('|'); if (t.length < 2 || new Set(t).size !== t.length) bad.push(l.id + ' ' + key + ': a trace needs 2+ different stars'); }
    });
  });
  /* find and trace items checked by meaning: "made on Day N" finds light exactly the words of that day */
  const MEAN = {}; L.forEach(l => l.items.forEach(d => { if (d[0] === 'aim' || d[0] === 'recall') MEAN[strip(d[1])] = d[3]; }));
  L.forEach(l => l.items.forEach(d => {
    const m = d[0] === 'find' && /made or named on Day (\d)/.exec(d[3]); if (!m) return;
    const want = strip(d[1]).split(/\s*·\s*/).map((w, i) => MEAN[w] === 'd' + m[1] ? i + 1 : 0).filter(Boolean).join(',');
    if (want !== d[2]) bad.push(l.id + ' ' + JSON.stringify(d) + ': the Day ' + m[1] + ' words are ' + want);
  }));
  if (bad.length) f(bad.slice(0, 8).join('; '));
  /* Kodesh: no Divine Name in any form, anywhere in the file */
  const src = strip(fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'GameStars.js'), 'utf8'));
  const hit = src.split(/\n/).map((s, i) => NAME.test(s) ? i + 1 : 0).filter(Boolean);
  if (hit.length) f('a Divine Name form (or a row that spells part of one) on line ' + hit.join(', ') + ' of src/GameStars.js (master prompt L3)');
  /* the ladder: LK.CHU rungs in the curriculum index's order */
  const c = {}; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'CurriculumIndex.js'), 'utf8'), c);
  const ladder = Object.keys(c.CI_INDEX.sk).filter(k => /^LK\.CHU\.L\d\d\.\d\d$/.test(k)).sort();
  const at = L.map(l => ladder.indexOf(l.skill));
  if (at.some(i => i < 0)) f('every level must practise a real Chumash rung (got ' + L.map(l => l.skill).join(', ') + ')');
  if (at.some((x, i) => i && x < at[i - 1])) f('the levels must follow the Chumash ladder in order');
  if (Object.keys(ev('GC_GAMES.stars.masters')).length) f('LK.CHU is a BOTH unit: the lesson check decides mastery, so masters stays empty (GAME-PLAN section 8)');
  if (ev('gcRight_(GC_GAMES.stars, "A1", ' + JSON.stringify(L[1].items[0]) + ')') !== null || ev('gcRight_(GC_GAMES.stars, "A1", ["aim", "אוֹר", "darkness", "d1"])') !== null) f('an item that is not in its level must be refused');
  if (!fails.length) oks.push('star chart (server): ' + n + ' items in ' + L.length + ' levels, each with one right answer; the sky is fixed (one family per star); no Divine Name; levels in Chumash ladder order; evidence only (BOTH)');
  return { fails, oks };
}
module.exports = { server };
