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
const KINDS = { aim: 4, recall: 4, front: 5, lit: 4, find: 4, trace: 4 };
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
      if (k === 'trace') { const t = d[2].split('|'); if (t.length < 2 || new Set(t).size !== t.length || !/^(made|english|steps)$/.test(d[3])) bad.push(l.id + ' ' + key + ': a trace needs 2+ different pieces and says made or english'); }
    });
  });
  /* find and trace items checked by meaning: "made on Day N" finds light exactly the words of that day */
  const MEAN = {}; L.forEach(l => l.items.forEach(d => { if (d[0] === 'aim' || d[0] === 'recall') MEAN[strip(d[1])] = d[3]; }));
  L.forEach(l => l.items.forEach(d => {
    const m = d[0] === 'find' && (/made or named on Day (\d)/.exec(d[3]) || (/The Beginning/.test(d[3]) && [0, '0'])); if (!m) return;
    const fam = m[1] === '0' ? 'b0' : 'd' + m[1], want = strip(d[1]).split(/\s*·\s*/).map((w, i) => MEAN[w] === fam ? i + 1 : 0).filter(Boolean).join(',');
    if (want !== d[2]) bad.push(l.id + ' ' + JSON.stringify(d) + ': the Day ' + m[1] + ' words are ' + want);
  }));
  /* letter finds: exactly the words whose first letter is the one asked */
  L.forEach(l => l.items.forEach(d => {
    const m = d[0] === 'find' && (/hook ו/.exec(d[3]) ? ['', 'ו'] : /first letter is (.)/.exec(d[3])); if (!m) return;
    const want = strip(d[1]).split(/\s*·\s*/).map((w, i) => w.charAt(0) === m[1] ? i + 1 : 0).filter(Boolean).join(',');
    if (want !== d[2]) bad.push(l.id + ' ' + JSON.stringify(d) + ': the words starting with ' + m[1] + ' are ' + want);
  }));
  /* a trace in the order made: each piece's day comes after the one before (The Beginning first) */
  const DAYN = m => { const k = home[m]; return /^d\d$/.test(k || '') ? +k.charAt(1) : -1; };
  L.forEach(l => l.items.forEach(d => {
    if (d[0] !== 'trace' || d[3] !== 'made') return;
    const ns = d[2].split('|').map(DAYN);
    if (ns.some(x => x < 0) || ns.some((x, i) => i && x <= ns[i - 1])) bad.push(l.id + ' ' + JSON.stringify(d) + ': not in the order made (days ' + ns.join(',') + ')');
  }));
  const c = {}; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'CurriculumIndex.js'), 'utf8'), c);
  /* every word he is asked, and every English piece he lights, is one its rung's lesson (or an earlier one) teaches WITH that meaning.
     The taught list, rung by rung, from each lesson's own pairs, sorts and board (src/OneBiteDataKodesh.html; L02.02's board names its
     seven words). A word that only stands inside a pasuk of a lesson is not taught. Add a rung's words here when its levels are written. */
  const TAUGHT = {
    'LK.CHU.L02.02': { 'אור': 'light', 'יום': 'day', 'לילה': 'night', 'שמים': 'sky', 'ארץ': 'land', 'עץ': 'a tree', 'מים': 'water' },
    'LK.CHU.L02.03': { 'ו': 'and' },
    'LK.CHU.L02.04': { 'ה': 'the', 'ב': 'in', 'ל': 'to', 'מ': 'from' },
    'LK.CHU.L02.05': { 'יהי': 'let there be', 'ויהי': 'and there was', 'ויאמר': 'and said' }
  };
  const SMALL = /^(and|the|in|to|from|a) /;
  L.forEach(l => {
    const words = {}, means = {};
    Object.keys(TAUGHT).filter(id => id <= l.skill).forEach(id => Object.keys(TAUGHT[id]).forEach(w => { words[w] = TAUGHT[id][w]; means[TAUGHT[id][w]] = 1; }));
    const knows = m => { let x = m; while (!means[x] && SMALL.test(x)) x = x.replace(SMALL, ''); return !!means[x] || !!means['a ' + x]; };
    l.items.forEach(d => {
      const k = d[0], key = l.id + ' ' + d[1] + ' ';
      if ((k === 'aim' || k === 'recall') && words[strip(d[1])] !== d[2]) bad.push(key + ': not taught as "' + d[2] + '" by ' + l.skill + ' or an earlier lesson');
      if (k === 'front' && (words[strip(d[1]).slice(1)] !== d[4] || !words[d[3]])) bad.push(key + ': its letter or its word is not taught by ' + l.skill + ' or earlier');
      if (k === 'lit' && !knows(d[2])) bad.push(key + ': the lit word\'s meaning "' + d[2] + '" is not taught by ' + l.skill + ' or earlier');
      if (k === 'trace' && d[3] !== 'steps' && d[2].split('|').some(p => !knows(p))) bad.push(key + ': a piece of "' + d[2] + '" is not taught by ' + l.skill + ' or earlier');
      if (k === 'find' || k === 'trace') strip(d[1]).split(/\s*·\s*/).forEach(w => { if (/·/.test(d[1]) && !words[w] && !words[w.slice(1)]) bad.push(key + ': the word ' + w + ' in its row is not taught by ' + l.skill + ' or earlier'); });
    });
  });
  if (bad.length) f(bad.slice(0, 8).join('; '));
  /* Kodesh: a phrase (words with no dots between) comes word for word from a pasuk with no Name in it at all; anything else is a row of
     single words (" · "), never in a pasuk's own order */
  const PESUKIM = [
    'ויהי ערב ויהי בקר יום שלישי', 'ויהי ערב ויהי בקר יום רביעי', 'ויהי ערב ויהי בקר יום חמישי',   /* Bereishis 1:13, 1:19, 1:23 */
    'והיו למאורת ברקיע השמים להאיר על הארץ ויהי כן',   /* 1:15 */
    'ולכל חית הארץ ולכל עוף השמים ולכל רומש על הארץ',   /* 1:30 (start) */
    'ויכלו השמים והארץ וכל צבאם', 'ואד יעלה מן הארץ והשקה את כל פני האדמה'   /* 2:1, 2:6 */
  ];
  const plain = x => strip(x).replace(/ו/g, '');
  /* rows of single words: never two words side by side that stand side by side in a pasuk with a Name (known runs, without ו) */
  /* made by tools/stars-runs.js from the whole Tanach (every pair of the game's words side by side in a pasuk with a Name), plus known runs */
  const RUNS = ["אר בשמים","אר יהי","ארץ ארץ","ארץ יאמר","ארץ יהי","ארץ ים","ארץ שמים","בארץ לכל","בארץ עץ","בים אר","בים בלילה","בים מן","בלילה יאמר","בקר ים","ברקיע השמים","בשמים בארץ","הארץ בים","הארץ יאמר","הארץ יהי","הארץ מן","הארץ על","הי בארץ","הי הי","הי יהי","הי על","הים ארץ","הים בארץ","הים הים","הים יאמר","הים יהי","הים מן","הים על","הלילה הי","הלילה יאמר","המים יאמר","המים יהי","המים מן","המים על","השמים הארץ","השמים יאמר","השמים יהי","השמים להאיר","השמים על","השמים שמים","חית ארץ","חית הארץ","יאמר הארץ","יאמר הי","יאמר הים","יאמר יאמר","יאמר על","יהי אר","יהי בים","יהי בלילה","יהי בקר","יהי הים","יהי מים","יהי על","יהי ערב","ים בים","ים ים","ים לילה","יעלה יעלה","יעלה על","לאר ים","לאר לילה","להאיר על","לילה יאמר","לילה יהי","לילה ים","לילה על","לכל הארץ","לכל חית","מים יאמר","מים מן","מים על","מן האר","מן הארץ","מן הים","מן המים","מן העץ","מן השמים","מן שמים","על אד","על ארץ","על הארץ","על הים","על המים","על העץ","על השמים","על ים","על מים","על על","על עץ","על שמים","עף השמים","ערב בקר","ערב יהי","שמים ארץ","שמים יהי","שמים על"].concat(['שמים ארץ', 'ארץ שמים', 'יום לילה', 'לילה יום', 'יהי אור', 'יאמר יהי', 'יהי יום'].map(r => r.replace(/ו/g, '')));
  L.forEach(l => l.items.forEach(d => {
    const ws = strip(d[1]).split(/\s*·\s*/).map(w => w.replace(/ו/g, ''));
    if (ws.length < 2) return;
    for (let i = 1; i < ws.length; i++) if (RUNS.indexOf(ws[i - 1] + ' ' + ws[i]) >= 0) { fails.push('star chart (server): ' + l.id + ' ' + d[1] + ': two words side by side as in a pasuk with a Name'); break; }
  }));
  L.forEach(l => l.items.forEach(d => {
    const t = strip(d[1]);
    if (/·/.test(t) || !/ /.test(t.trim())) return;
    if (!PESUKIM.some(p => (' ' + plain(p) + ' ').indexOf(' ' + plain(t) + ' ') >= 0))   /* without ו, so full and short spellings both match */ fails.push('star chart (server): ' + l.id + ' ' + d[1] + ': a phrase must come from a listed pasuk with no Name (or be a row of single words)');
  }));
  /* Kodesh: no Divine Name in any form, anywhere in the file */
  const src = strip(fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'GameStars.js'), 'utf8'));
  const hit = src.split(/\n/).map((s, i) => NAME.test(s) ? i + 1 : 0).filter(Boolean);
  if (hit.length) f('a Divine Name form (or a row that spells part of one) on line ' + hit.join(', ') + ' of src/GameStars.js (master prompt L3)');
  /* the ladder: LK.CHU rungs in the curriculum index's order */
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
