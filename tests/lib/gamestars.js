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
const KINDS = { aim: 4, recall: 4, front: 5, lit: 4, find: 4, trace: 4, count: 5 };   /* count: part 5 = the positions of the words that count (shown on a miss) */
const FRONT = { 'ו': 'and', 'ה': 'the', 'ב': 'in', 'ל': 'to', 'מ': 'from' };
const strip = s => String(s).replace(/־/g, ' ').replace(/[֑-ׇ]/g, '');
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
    const seen = {}, fam1 = {};
    if (l.items.length < 20) bad.push(l.id + ' has only ' + l.items.length + ' items (a round needs 20)');
    l.items.forEach(d => {
      n++; const key = JSON.stringify(d), k = d[0], right = ev('gcRight_(GC_GAMES.stars,' + JSON.stringify(l.id) + ',' + key + ')');
      if (!KINDS[k] || d.length !== KINDS[k] || d.some(x => typeof x !== 'string' || !x)) { bad.push(l.id + ' ' + key + ': unknown kind or a missing part'); return; }
      if (right !== d[2]) bad.push(l.id + ' ' + key + ': the server\'s answer is ' + right);
      if (seen[key]) bad.push(l.id + ': the same item twice'); seen[key] = 1;
      if ((k === 'aim' || k === 'recall') && fam1[strip(d[1])] && fam1[strip(d[1])] !== d[3]) bad.push(l.id + ' ' + key + ': the same word has two right families in one level');
      if (k === 'aim' || k === 'recall') fam1[strip(d[1])] = d[3];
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
      if (k === 'count' && !(+d[2] >= 0 && +d[2] <= words.length && String(+d[2]) === d[2])) bad.push(l.id + ' ' + key + ': the count is not a number of the row\'s words');
      if (k === 'trace') { const t = d[2].split('|'); if (t.length < 2 || new Set(t).size !== t.length || !/^(made|english|steps)$/.test(d[3])) bad.push(l.id + ' ' + key + ': a trace needs 2+ different pieces and says made or english'); }
    });
  });
  /* find and trace items checked by meaning: "made on Day N" finds light exactly the words of that day */
  const MEAN = {}; L.forEach(l => l.items.forEach(d => { if (d[0] === 'aim' || d[0] === 'recall') MEAN[strip(d[1])] = d[3]; }));
  L.forEach(l => l.items.forEach(d => {
    const m = d[0] === 'find' && (/(?:made or named on|whose star is in) Day (\d)/.exec(d[3]) || (/The Beginning/.test(d[3]) && [0, '0'])); if (!m) return;
    const fam = m[1] === '0' ? 'b0' : 'd' + m[1], want = strip(d[1]).split(/\s*·\s*/).map((w, i) => MEAN[w] === fam ? i + 1 : 0).filter(Boolean).join(',');
    if (want !== d[2]) bad.push(l.id + ' ' + JSON.stringify(d) + ': the Day ' + m[1] + ' words are ' + want);
  }));
  /* letter finds: exactly the words whose first letter is the one asked */
  L.forEach(l => l.items.forEach(d => {
    const m = d[0] === 'find' && (/hook ו/.exec(d[3]) ? ['', 'ו'] : /first letter is (.)/.exec(d[3])); if (!m) return;
    const want = strip(d[1]).split(/\s*·\s*/).map((w, i) => w.charAt(0) === m[1] ? i + 1 : 0).filter(Boolean).join(',');
    if (want !== d[2]) bad.push(l.id + ' ' + JSON.stringify(d) + ': the words starting with ' + m[1] + ' are ' + want);
  }));
  /* root, tail and flip finds and counts: exactly the words whose aim in the game puts them there */
  const AIMS = {}; L.forEach(l => l.items.forEach(d => { if (d[0] === 'aim') (AIMS[strip(d[1])] = AIMS[strip(d[1])] || {})[d[3]] = d[2]; }));
  const BYQ = [[/tail that means them/, 'tails', 'them or their'], [/hook tail/, 'tails', 'his or its'], [/dotted ה tail/, 'tails', 'her or its'], [/the say root/, 'roots', 'say'], [/the call root/, 'roots', 'call'], [/the create root/, 'roots', 'create'], [/the flip/, 'times', 'it happened'], [/the my tail/, 'tails', 'my'], [/the our tail/, 'tails', 'our'], [/means "your, all of you"/, 'tails', 'your (all of you)'],
    [/I-did ending/, 'doers', 'I did'], [/we-did ending/, 'doers', 'we did'], [/say he or it will/, 'doers', 'he or it will'], [/say I will/, 'doers', 'I will'], [/road to Charan/, 'road', null]];
  L.forEach(l => l.items.forEach(d => {
    if (d[0] !== 'find' && d[0] !== 'count') return;
    const q = BYQ.filter(b => b[0].test(d[3]))[0]; if (!q) { if (d[0] === 'count') bad.push(l.id + ' ' + d[1] + ': a count the test cannot check'); return; }
    const ws = strip(d[1]).split(/\s*·\s*/), pos = ws.map((w, i) => (q[2] === null ? !!(AIMS[w] || {})[q[1]] : (AIMS[w] || {})[q[1]] === q[2]) ? i + 1 : 0).filter(Boolean);
    ws.forEach(w => { if (!AIMS[w] && !AIMS[w.slice(1)]) bad.push(l.id + ' ' + d[1] + ': the word ' + w + ' has no aim in the game, so the test cannot check it'); });   /* a word aimed only elsewhere (water, sky) is not in this family */
    const want = d[0] === 'count' ? String(pos.length) : pos.join(',');
    if (want !== d[2]) bad.push(l.id + ' ' + JSON.stringify(d) + ': the right answer is ' + want);
    if (d[0] === 'count' && (d[4] || '') !== (pos.join(',') || '0')) bad.push(l.id + ' ' + JSON.stringify(d) + ': part 5 must list the words that count: ' + (pos.join(',') || '0'));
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
    'LK.CHU.L02.05': { 'יהי': 'let there be', 'ויהי': 'and there was', 'ויאמר': 'and said' },
    'LK.CHU.L02.06': { 'רקיע': 'a sky dome', 'מארת': 'lights in the sky' },   /* its pairs: יְהִי רָקִיעַ a sky dome, יְהִי מְאֹרֹת lights in the sky */
    'LK.CHU.L03.01': { 'ויאמר': 'say', 'לאמר': 'say', 'ויקרא': ['call', 'and He called'], 'קרא': 'call', 'ויברא': ['create', 'and He created'], 'ברא': 'create' },
    'LK.CHU.L03.02': { 'למינו': 'his or its', 'אתו': 'his or its', 'מלאכתו': 'his or its', 'למינה': 'her or its', 'אתם': ['them or their', 'them'], 'להם': ['them or their', 'to them'] },
    'LK.CHU.L03.03': { 'ויאמר': 'it happened', 'ותוצא': ['it happened', 'and it brought out'], 'וירא': ['it happened', 'and He saw'], 'ויקרא': 'it happened', 'ויהי': 'it happened', 'יהי': 'let it be', 'תוצא': 'let it be' },   /* יִהְיֶה is in its no-flip bin as "it will be", not "let it be" */
    'LK.CHU.L03.07': { 'פרי': 'fruit', 'זרע': 'a seed', 'אחד': 'one' },   /* its pairs and board; עץ, מים again */
    'LK.CHU.L04.02': { 'אחי': 'my', 'בני': 'my', 'אבי': 'my', 'אחיך': 'your (one person)', 'אביך': 'your (one person)', 'אחינו': 'our', 'אבינו': 'our', 'בשרנו': 'our', 'אחיכם': 'your (all of you)', 'אביכם': 'your (all of you)', 'אביהם': 'them or their', 'שניהם': 'them or their' },   /* its whose-sorts and board (Hei-Mem = their) */
    'LK.CHU.L04.03': { 'שמתי': 'I did', 'עשיתי': 'I did', 'ראינו': 'we did', 'שמענו': 'we did', 'אעשרנו': 'I will', 'אעזבך': 'I will', 'יראה': 'he or it will', 'יהיה': 'he or it will', 'תתן': 'you will', 'תלך': 'you will', 'נלכה': 'we will' },   /* its past/future and who sorts; תלך by its Tav front (board) */
    'LK.CHU.L04.04': { 'ויצא': 'and he went out', 'וילך': 'and he went', 'וילן': 'and he stayed the night', 'ויקח': 'and he took', 'וישם': 'and he put', 'וישכב': 'and he lay down', 'וישבת': 'and He rested', 'ויברך': 'and He blessed', 'ויקדש': 'and He made holy' }
  };
  const SMALL = /^(and|the|in|to|from|a) /;
  L.forEach(l => {
    const words = {}, means = {};
    Object.keys(TAUGHT).filter(id => id <= l.skill).forEach(id => Object.keys(TAUGHT[id]).forEach(w => [].concat(TAUGHT[id][w]).forEach(m => { (words[w] = words[w] || []).push(m); means[m] = 1; })));
    const knows = m => { let x = m; while (!means[x] && SMALL.test(x)) x = x.replace(SMALL, ''); return !!means[x] || !!means['a ' + x] || !!means['and ' + x]; };
    l.items.forEach(d => {
      const k = d[0], key = l.id + ' ' + d[1] + ' ';
      if ((k === 'aim' || k === 'recall') && (words[strip(d[1])] || []).indexOf(d[2]) < 0) bad.push(key + ': not taught as "' + d[2] + '" by ' + l.skill + ' or an earlier lesson');
      if (k === 'front' && ((words[strip(d[1]).slice(1)] || []).indexOf(d[4]) < 0 || !words[d[3]])) bad.push(key + ': its letter or its word is not taught by ' + l.skill + ' or earlier');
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
    'ויכלו השמים והארץ וכל צבאם', 'ואד יעלה מן הארץ והשקה את כל פני האדמה',   /* 2:1, 2:6 */
    'ויצא יעקב מבאר שבע וילך חרנה', 'ויפגע במקום וילן שם כי בא השמש ויקח מאבני המקום וישם מראשתיו וישכב במקום ההוא'   /* 28:10, 28:11 (no Name in either) */
  ];
  const plain = x => strip(x).replace(/ו/g, '');
  /* rows of single words: never two words side by side that stand side by side in a pasuk with a Name (known runs, without ו) */
  /* made by tools/stars-runs.js from the whole Tanach (every pair of the game's words side by side in a pasuk with a Name), plus known runs */
  const RUNS = ["אבי אבי","אבי את","אבי בני","אבי יאמר","אבי לאמר","אבי לכל","אבי תלך","אביהם יאמר","אביהם יברך","אביך אחיך","אביך את","אביכם את","אד אחי","אחד את","אחד בארץ","אחד בני","אחד הי","אחד יאמר","אחד יהיה","אחד יעלה","אחד יצא","אחד ישם","אחד לכל","אחד מן","אחד תצא","אחי אביך","אחי את","אחי בני","אחי הי","אחי חרנה","אחי יאמר","אחי יהי","אחי ירא","אחי לאמר","אחי מן","אחי על","אחיך אחיך","אחיך את","אחיך בים","אחיך יאמר","אחיך יהיה","אחיך לאמר","אחיכם בני","אחינ בשרנ","אר ברא","אר בשמים","אר יהי","ארץ ארץ","ארץ את","ארץ בני","ארץ יאמר","ארץ יהי","ארץ ים","ארץ לאמר","ארץ שמים","את אבי","את אביך","את אביכם","את אחד","את אחי","את אחיכם","את אחינ","את ארץ","את את","את אתם","את במקם","את בני","את האר","את הארץ","את הים","את הלילה","את המים","את המקם","את השמים","את זרע","את חית","את יאמר","את ים","את יעלה","את יעקב","את יקח","את לאמר","את להם","את לכל","את על","את עף","את עץ","את ערב","את פרי","את שבע","את שם","את שניהם","אתם אחד","אתם אחיכם","אתם ארץ","אתם את","אתם בארץ","אתם בים","אתם במים","אתם בני","אתם הי","אתם הים","אתם הלילה","אתם יאמר","אתם יעקב","אתם יפגע","אתם יראה","אתם ישבת","אתם לאמר","אתם להם","אתם לכל","אתם על","אתם שם","בארץ לכל","בארץ עץ","בארץ קרא","בארץ שם","בים אחד","בים אחיך","בים אר","בים בלילה","בים ברא","בים מן","בלילה יאמר","במקם ארץ","בני אחד","בני אחי","בני את","בני אתם","בני בני","בני בקר","בני יאמר","בני יהי","בני יעקב","בני יקרא","בני ישכב","בני לאמר","בני על","בני שם","בקר אחד","בקר במקם","בקר בני","בקר ים","בקר שבע","ברא את","ברא אתם","ברא השמים","ברקיע השמים","בשמים בארץ","הארץ את","הארץ אתם","הארץ בים","הארץ יאמר","הארץ יהי","הארץ יהיה","הארץ יקרא","הארץ ישבת","הארץ לאמר","הארץ מן","הארץ על","הארץ שבע","הארץ תתן","הי אחד","הי אחי","הי את","הי בארץ","הי בני","הי הי","הי יהי","הי להם","הי על","הים אחד","הים ארץ","הים את","הים בארץ","הים בני","הים הים","הים יאמר","הים יהי","הים ילך","הים יצא","הים יקרא","הים מן","הים על","הים שם","הלילה את","הלילה הי","הלילה יאמר","הלילה ישם","המים יאמר","המים יהי","המים מן","המים מראשתי","המים נלכה","המים על","המים קרא","המים שם","השמים את","השמים הארץ","השמים יאמר","השמים יהי","השמים ילך","השמים יצא","השמים להאיר","השמים על","השמים שמים","זרע את","זרע זרע","זרע יעקב","זרע יראה","זרע מן","זרע על","זרע עץ","חית ארץ","חית הארץ","יאמר אבי","יאמר אחד","יאמר אחי","יאמר אחיך","יאמר את","יאמר בני","יאמר הארץ","יאמר הי","יאמר הים","יאמר יאמר","יאמר יעקב","יאמר לאמר","יאמר להם","יאמר על","יאמר קרא","יאמר שם","יברך את","יברך אתם","יברך יברך","יהי אר","יהי אתם","יהי בים","יהי בלילה","יהי בני","יהי בקר","יהי הים","יהי יהיה","יהי להם","יהי מארת","יהי מים","יהי על","יהי ערב","יהי רקיע","יהי שם","יהיה אר","יהיה בארץ","יהיה במקם","יהיה להם","יהיה לכל","יהיה על","יהיה שם","יכל אחי","יכל את","יכל יעקב","ילך את","ילך אתם","ילך יאמר","ילך יקח","ילך ישכב","ילך שם","ילן שם","ים אחד","ים בים","ים ים","ים לילה","ים קרא","ים תתן","יעלה את","יעלה יעלה","יעלה על","יעקב אביהם","יעקב אביך","יעקב אחי","יעקב את","יעקב בני","יעקב יאמר","יעקב יברך","יעקב ילך","יעקב יעקב","יעקב יקרא","יעקב לאמר","יעקב מן","יעקב שם","יצא אחד","יצא את","יצא בני","יצא יצא","יצא מים","יצא מן","יצא על","יצא שם","יצא שניהם","יצא תצא","יקדש את","יקדש יהי","יקח את","יקח אתם","יקח בני","יקח יצא","יקח להם","יקרא ארץ","יקרא את","יקרא בני","יקרא יאמר","יקרא יעקב","יקרא להם","יקרא לכל","יקרא על","יקרא שם","ירא את","ירא אתם","ירא בני","ירא יקח","יראה את","יראה בארץ","יראה זרע","יראה יצא","ישבת את","ישבת בארץ","ישבת בים","ישבת הארץ","ישכב על","ישם את","ישם אתם","ישם על","ישם שם","לאמר אביך","לאמר את","לאמר אתם","לאמר בים","לאמר בני","לאמר בקר","לאמר הארץ","לאמר יצא","לאמר נלכה","לאמר על","לאמר קרא","לאר ים","לאר לילה","להאיר להם","להאיר על","להם אביהם","להם ארץ","להם את","להם אתם","להם בארץ","להם בים","להם בני","להם יהי","להם ירא","להם לאמר","להם מים","להם על","לילה יאמר","לילה יהי","לילה ים","לילה יצא","לילה על","לכל בני","לכל הארץ","לכל המקם","לכל חית","לכל מלאכת","למינ את","מארת ברקיע","מבאר שבע","מים אחד","מים את","מים במקם","מים יאמר","מים מבאר","מים מן","מים על","מים תלך","מן בני","מן האר","מן הארץ","מן הים","מן המים","מן המקם","מן העץ","מן השמים","מן שמים","מראשתי את","נלכה שם","על אבי","על אד","על אחד","על אחיכם","על אחינ","על ארץ","על בני","על הארץ","על הים","על המים","על המקם","על העץ","על השמים","על זרע","על ים","על יעקב","על מים","על מלאכת","על על","על עץ","על פרי","על שם","על שמים","עף השמים","עץ זרע","עץ פרי","ערב את","ערב בקר","ערב יהי","ערב יהיה","עשיתי את","עשיתי יהי","עשיתי להם","עשיתי על","פרי הארץ","פרי למינ","פרי עץ","קרא את","קרא לאמר","קרא להם","קרא לילה","קרא לכל","קרא על","קרא שם","ראינ את","רקיע השמים","שבע ארץ","שבע יקרא","שבע על","שם אבי","שם את","שם אתם","שם בים","שם הים","שם המקם","שם יהי","שם יהיה","שם יקרא","שם לאמר","שם מים","שם על","שם ערב","שם שם","שמים ארץ","שמים יהי","שמים על","שמענ את","שמענ על","שמתי את","שניהם את","תלך את","תלך שם","תצא הארץ","תצא מן","תתן את","תתן על","ארץ למינה","הארץ למינה","זרע למינה","למינה את","למינה יהי","למינה ירא","למינה עץ"].concat(['שמים ארץ', 'ארץ שמים', 'יום לילה', 'לילה יום', 'יהי אור', 'יאמר יהי', 'יהי יום'].map(r => r.replace(/ו/g, '')));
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
  /* the page's chart (src/GameStarsUI.html FAM) holds the server's families exactly: the same stars in the same families, so a key in the sky is always the server's answer; and no Divine Name on the page either */
  const ui = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'GameStarsUI.html'), 'utf8'), fm = /var FAM = (\{[\s\S]*?\n  \});/.exec(ui);
  if (!fm) f('src/GameStarsUI.html must keep its chart in "var FAM = { ... };"');
  else { let PF = {}; try { PF = vm.runInNewContext('(' + fm[1] + ')'); } catch (e) { f('the page chart could not be read: ' + e); }
    Object.keys(FAM).forEach(k => { const a = JSON.stringify(FAM[k].stars), b = JSON.stringify((PF[k] || {}).stars); if (a !== b) f('the page chart\'s family ' + k + ' is ' + b + ', the server\'s is ' + a + ' (keep them the same)'); });
    Object.keys(PF).forEach(k => { if (!FAM[k]) f('the page chart has a family the server does not: ' + k); }); }
  /* L3: a miss's "You picked" line is struck through in red by the core, so it must never hold Hebrew: label() for every find and count item, with wrong picks */
  const lm = /function label\(c, it\) \{[\s\S]*?\n  \}\n/.exec(ui);
  if (!lm) f('src/GameStarsUI.html must keep its "You picked" text in function label(c, it)');
  else { let lab = null; try { lab = vm.runInNewContext('(function () { function words(d) { return String(d[1] || "").split(/\\s*·\\s*|\\s+/).filter(Boolean); } ' + lm[0] + ' return label; })()'); } catch (e) { f('label() could not be read: ' + e); }
    if (lab) L.forEach(l => l.items.forEach(d => { if (d[0] !== 'find' && d[0] !== 'count' && d[0] !== 'trace') return; const nw = strip(d[1]).split(/\s*·\s*|\s+/).filter(Boolean).length;
      [d[0] === 'find' ? Array.from({ length: nw }, (_, i) => i + 1).join(',') : d[0] === 'count' ? '1' : d[2].split('|').reverse().join('|'), ''].forEach(pick => { let t = ''; try { t = String(lab(pick, { d: d })); } catch (e) { t = 'crash'; }
        if (/[\u0590-\u05FF]/.test(t) || t === 'crash') f(l.id + ' ' + JSON.stringify(d).slice(0, 80) + ': the struck-through "You picked" line would show "' + t.slice(0, 60) + '" (Hebrew is never struck through, L3)'); }); })); }
  const uh = strip(ui).split(/\n/).map((s, i) => NAME.test(s) ? i + 1 : 0).filter(Boolean);
  if (uh.length) f('a Divine Name form on line ' + uh.join(', ') + ' of src/GameStarsUI.html (master prompt L3)');
  if (!fails.length) oks.push('star chart (server): ' + n + ' items in ' + L.length + ' levels, each with one right answer; the sky is fixed (one family per star); no Divine Name; the page chart matches the server; levels in Chumash ladder order; evidence only (BOTH)');
  return { fails, oks };
}
module.exports = { server };
