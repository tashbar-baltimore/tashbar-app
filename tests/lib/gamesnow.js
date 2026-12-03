/* SNOWLINE (Games Sprint row G-E2, docs/games/designs/G-E2.md; src/GameSnow.js).
   server(): on the real server code:
     - the levels are the reading ladder's sound rungs (READ.PA, READ.PHON, READ.LV) in READ_K8 order, none skipped between the first and last;
     - every level has 20+ items, no item twice, every item has three different gates and the server's answer is the first gate;
     - every item kind's answer is checked by its own rule (design section 8): sounds and key words, the middle vowel, the sounds join into the
       word, sound counts and first / middle / last letters, no two gates that sound alike, made-up words are not real words and rhyme,
       sentence endings share one base word, a swapped sound makes the right word, a split joins back into the word, syllable counts;
     - the core's own check (gcRight_) gives the same answer and refuses an item that is not in its level;
     - the game is NOT registered in GC_GAMES until its page exists (it would become a boy's Reading line by itself). Returns { fails, oks }. */
const R = require('path').join(__dirname, '..', '..', 'server') + '/';
const { createRuntime } = require(R + 'runtime.js'), vm = require('vm'), fs = require('fs'), path = require('path');

/* pairs that sound the same: never two gates of one item */
const HOMO = [['knot', 'not'], ['knew', 'new'], ['knew', 'gnu'], ['write', 'right'], ['write', 'rite'], ['right', 'rite'], ['wrap', 'rap'], ['cent', 'sent'], ['cent', 'scent'],
  ['meat', 'meet'], ['road', 'rode'], ['sea', 'see'], ['blue', 'blew'], ['high', 'hi'], ['night', 'knight'], ['know', 'no'], ['pie', 'pi'], ['flu', 'flew'],
  ['tail', 'tale'], ['sail', 'sale'], ['rain', 'reign'], ['feet', 'feat'], ['son', 'sun'], ['hair', 'hare'], ['herd', 'heard'], ['fur', 'fir'], ['tea', 'tee'],
  ['sew', 'so'], ['sow', 'so'], ['sew', 'sow'], ['horse', 'hoarse'], ['ring', 'wring'], ['hole', 'whole'], ['pair', 'pear'], ['bear', 'bare'], ['plane', 'plain'],
  ['toe', 'tow'], ['read', 'reed'], ['main', 'mane'], ['pail', 'pale'], ['made', 'maid'], ['cell', 'sell'], ['sight', 'site'], ['sight', 'cite'], ['gym', 'jim'],
  ['wait', 'weight'], ['knit', 'nit'], ['knee', 'nee'], ['nose', 'knows'], ['lamb', 'lam'], ['crew', 'crue'], ['few', 'phew'], ['buy', 'by'], ['bye', 'buy'],
  ['tie', 'thai'], ['wood', 'would'], ['hear', 'here'], ['flour', 'flower'], ['mail', 'male'], ['peace', 'piece'], ['week', 'weak'], ['eight', 'ate'], ['seed', 'cede']];
const SAME = {}; HOMO.forEach(([a, b]) => { SAME[a + '|' + b] = SAME[b + '|' + a] = 1; });
/* syllables of the words in "which word has n parts" items (counted by hand) */
const SYL = { basketball: 3, basket: 2, ball: 1, pencil: 2, pen: 1, banana: 3, candy: 2, cat: 1, school: 1, teacher: 2, computer: 3 };
const VOW = /[aeiou]/;

function server() {
  const fails = [], oks = [], f = m => fails.push('snowline (server): ' + m);
  const rt = createRuntime({ store: { books: {}, props: { SCHOOL_STAGING_DATABASE_ID: 'SELFTEST_GS1' } } });
  if (rt.loadErrors.length) return { fails: rt.loadErrors.map(e => 'server file failed to load: ' + e), oks: [] };
  const ev = s => JSON.parse(vm.runInContext('JSON.stringify(' + s + ')', rt.ctx));

  if (ev('typeof GS_SNOW') !== 'object') return { fails: ['snowline (server): GS_SNOW is missing (src/GameSnow.js)'], oks };
  const page = fs.existsSync(path.join(__dirname, '..', '..', 'src', 'GameSnowUI.html'));
  if (!page && ev('!!GC_GAMES.snow')) f('GC_GAMES.snow is registered but src/GameSnowUI.html does not exist: boys would get a game with no page on their list');

  /* 1. ladder order, none skipped */
  const L = ev('GS_SNOW.levels.map(function (l) { return { id: l.id, ch: l.ch, op: l.op, skill: l.skill, items: l.items() }; })');
  const ladder = ev('READ_K8.map(function (r) { return r[0]; })');
  const pos = L.map(l => ladder.indexOf(l.skill));
  L.forEach((l, i) => { if (pos[i] < 0) f(l.id + ': ' + l.skill + ' is not a rung of READ_K8'); });
  for (let i = 1; i < pos.length; i++) if (pos[i] < pos[i - 1]) f(L[i].id + ' (' + L[i].skill + ') comes before ' + L[i - 1].id + ' on the ladder');
  const lo = Math.min(...pos), hi = Math.max(...pos), have = new Set(L.map(l => l.skill));
  ladder.slice(lo, hi + 1).filter(id => /^READ\.(PA|PHON|LV)\./.test(id) && !have.has(id)).forEach(id => f('rung ' + id + ' is skipped (between the first and last level)'));
  const M = ev('GS_SNOW.masters');
  L.forEach(l => { if (!(M[l.skill] || []).includes(l.id)) f(l.id + ' does not master its rung ' + l.skill); });
  const chs = ev('GS_SNOW.chapters.map(function (c) { return c.id; })');
  let lastCh = -1; L.forEach(l => { const c = chs.indexOf(l.ch); if (c < 0) f(l.id + ': unknown chapter ' + l.ch); if (c < lastCh) f(l.id + ': chapters out of order'); lastCh = c; });
  if (!fails.length) oks.push('snowline: ' + L.length + ' levels are the sound rungs ' + L[0].skill + ' to ' + L[L.length - 1].skill + ' in ladder order, none skipped');

  /* 2. every item */
  const AT = ev('GS_AT'), real = new Set();
  L.forEach(l => l.items.forEach(d => { if (d[0] !== 'non' && d[0] !== 'snd' && d[0] !== 'split') d.slice(AT[d[0]], AT[d[0]] + 3).forEach(w => real.add(w)); }));
  ['hat', 'rib', 'hot', 'cup', 'hem', 'sit', 'net', 'dog', 'map', 'fish', 'zit', 'chap', 'chug', 'shot', 'job', 'jot', 'mob', 'fat', 'fit', 'met', 'van', 'vim', 'lop', 'lap'].forEach(w => real.add(w));
  ev('(GC_GAMES.__snowtest = GS_SNOW, true)');
  let n = 0;
  L.forEach(l => {
    const seen = {};
    if (l.items.length < 20) f(l.id + ' has only ' + l.items.length + ' items (a round needs 20)');
    l.items.forEach(d => {
      n++; const key = JSON.stringify(d), bad = m => f(l.id + ' ' + key + ': ' + m);
      if (seen[key]) bad('the same item twice'); seen[key] = 1;
      const k = AT[d[0]]; if (k == null) return bad('unknown kind');
      const g = d.slice(k, k + 3), right = g[0];
      if (g.length !== 3 || g.some(x => typeof x !== 'string' || !x.trim()) || new Set(g).size !== 3) bad('needs three different gates');
      if (ev('GS_SNOW.answer(' + JSON.stringify(l.id) + ',' + key + ')') !== right) bad('the answer is not the first gate');
      if (ev('gcRight_(GC_GAMES.__snowtest,' + JSON.stringify(l.id) + ',' + key + ')') !== right) bad('the core\'s check disagrees');
      for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (SAME[g[i].toLowerCase() + '|' + g[j].toLowerCase()]) bad(g[i] + ' and ' + g[j] + ' sound the same');
      const w = d[1];
      if (d[0] === 'snd') { if (!/^[a-z]$/.test(right) || g.some(x => !/^[a-z]$/.test(x))) bad('gates must be single letters'); if (!d[5] || d[5].indexOf(right) < 0) bad('the key word ' + d[5] + ' has no ' + right); if (g.includes('c') || (g.includes('k') && g.includes('q') && right !== 'q')) bad('two letters with the same sound'); }
      if (d[0] === 'mid') { if (!/^[a-z]{3}$/.test(w) || w[1] !== right || g.some(x => !/^[aeiou]$/.test(x))) bad('the middle letter of ' + w + ' is not ' + right); }
      if (d[0] === 'blend') { const s = w.split('|'); if (s.join('') !== right || s.length < 3 || s.length > 4) bad('the sounds ' + w + ' do not make ' + right); }
      if (d[0] === 'chop') {
        const a = d[2];
        if (a === 'n') { const sounds = w.replace(/sh|ch|th|wh|ck|ng/g, '#').length; if (String(sounds) !== right) bad(w + ' has ' + sounds + ' sounds, not ' + right); }
        else if (a === 'first' ? !w.startsWith(right) : a === 'last' ? !w.endsWith(right) : a === 'mid' ? !(w.length === 3 && w[1] === right) : true) bad('the ' + a + ' sound of ' + w + ' is not ' + right);
        if (a === 'first' && g.slice(1).some(x => w.startsWith(x) && x.length >= right.length)) bad('a wrong gate also starts ' + w);
      }
      if (d[0] === 'non') {
        g.forEach(x => { if (real.has(x)) bad(x + ' is a real word'); });
        const rime = right.slice(right.search(VOW)); if (!d[4] || !d[4].endsWith(rime) || d[4] === right) bad('the rhyme word ' + d[4] + ' does not rhyme with ' + right);
      }
      if (d[0] === 'cloze') {
        if (w.split('_').length !== 2) bad('a sentence needs exactly one _');
        if (g.some(x => x.slice(0, 3) !== right.slice(0, 3))) bad('all gates must be the same base word');
      }
      if (d[0] === 'swap') { const [a, b] = d[2].split('>'); if (!a || !b || w.indexOf(a) < 0 || w.replace(a, b) !== right) bad(w + ' with ' + d[2] + ' does not make ' + right); }
      if (d[0] === 'split') {
        if (/^#\d$/.test(w)) { const want = +w.slice(1); g.forEach((x, i) => { if (SYL[x] == null) bad('no syllable count for ' + x); else if ((SYL[x] === want) !== (i === 0)) bad(x + ' has ' + SYL[x] + ' parts'); }); }
        else g.forEach(x => { if (x.split('-').length !== 2 || x.replace('-', '') !== w) bad(x + ' does not split ' + w); });
      }
      if (d[0] === 'read' || d[0] === 'non') { if (g.some(x => !/^[a-z]+$/.test(x))) bad('a gate is not one plain word'); }
    });
    const other = l.items.filter(d => d[0] !== l.op && !(l.op === 'read' && (d[0] === 'non' || d[0] === 'cloze')));
    if (other.length) f(l.id + ': ' + other.length + ' items of a kind this level does not take');
  });
  /* an item that is not in its level is refused */
  if (ev('gcRight_(GC_GAMES.__snowtest, "F1", ["read","hop","hip","hot"])') !== null) f('the core accepts an item from another level');
  ev('(delete GC_GAMES.__snowtest, true)');
  if (!fails.length) oks.push('snowline: all ' + n + ' items have one right gate, checked by their kind\'s rule');
  return { fails, oks };
}

module.exports = { server };
if (require.main === module) { const r = server(); r.oks.forEach(x => console.log('ok   ' + x)); r.fails.forEach(x => console.log('FAIL ' + x)); process.exit(r.fails.length ? 1 : 0); }
