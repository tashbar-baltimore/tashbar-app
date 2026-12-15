/* v2/app/g2-words/ws1.js: Grade 2 Word Study, Unit 1: short a and short i.
   SOURCE: Mrs. Khaver's Grade 2 spelling book (the book the boys use in school), Unit 1 "Short a and Short i":
   her 10 words (has wag bad six will sat had fix him if), review words (can hit), high-frequency words (why for help),
   her word sort, "compare vowel sounds", rhyme time, word meanings, her sentences about Max, her proofread paragraph and her spelling test.
   Built in her style on the 2.0 stage (plan: docs/v2-all/khaver-core/PLAN.md). Builds on Grade 1 Word Study: short a (cat, hat) and short i (pin, sit).
   I can hear short a and short i, and spell words with them. Same order of parts as every lesson (STANDARD.md). */
(function () {
  var P = PV.pick;
  var PIC = { tank: '/pics/aquarium-with-plants.webp', bee: '/pics/core-c45-p-spell.webp', desk: '/pics/core-t-workshop.webp', dovid: '/pics/core-f-cast-dovid.webp', avi: '/pics/core-f-cast-avi.webp' };
  /* her list */
  var A = ['has', 'wag', 'bad', 'sat', 'had'], I = ['six', 'will', 'fix', 'him', 'if'], ALL = A.concat(I);
  var SENT = { had: 'Max ___ a cold.', sat: 'We ___ and played a game.', if: 'Max must rest ___ he is sick.', will: 'I hope Max ___ get well.', him: 'Then I can play with ___ again.',
    wag: 'The dog likes to ___ its tail.', has: 'Dan ___ a red pen.', six: 'I have ___ sefarim.', fix: 'Can you ___ the fish tank?', bad: 'The milk went ___.' };
  var CLUE = { fix: 'to make it better', has: 'holds something', six: 'the number after five', wag: 'to move back and forth', bad: 'not good' };
  var SND = function (w) { return w === 'six' || w === 'fix' ? w.slice(0, -1) + ' · x says /ks/' : w.split('').join(' · '); };
  var vowel = function (w) { return A.indexOf(w) >= 0 || /a/.test(w) ? 'short a' : 'short i'; };
  var spellWhy = function (w) { return 'Say it slowly: ' + SND(w) + '. It is spelled <b>' + w + '</b>.'; };
  var hearOf = function (w) { return w + '. ' + SENT[w].replace('___', w) + ' ' + w + '.'; };
  var spellHear = function (w, say) { return { kind: 'spell', n: w, say: say || 'Listen. Spell the word.', hear: hearOf(w), why: spellWhy(w), short: 'Spell "' + w + '"', pay: w + ' is on the word wall!' }; };
  var spellSent = function (w) { return { kind: 'spell', n: w, say: 'Spell the missing word.', sent: SENT[w], hear: SENT[w].replace('___', 'blank'), why: SENT[w].replace('___', '<b>' + w + '</b>'), short: SENT[w], pay: 'Yes: ' + w + '.' }; };
  var spellClue = function (w) { return { kind: 'spell', n: w, say: 'Read the clue. Spell the word.', clue: CLUE[w], hear: CLUE[w], why: CLUE[w] + ': <b>' + w + '</b>.', short: 'Clue: ' + CLUE[w], pay: w + '!' }; };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  var sortItem = function (n, say) { var ws = shuffle(shuffle(A).slice(0, n / 2).concat(shuffle(I).slice(0, n / 2)));
    return { kind: 'sort', say: say || 'Sort by the middle sound.', bins: ['short a (as in apple)', 'short i (as in igloo)'], cards: ws.map(function (w) { return [w, A.indexOf(w) >= 0 ? 0 : 1]; }),
      why: 'Short a: <b>' + ws.filter(function (w) { return A.indexOf(w) >= 0; }).join(', ') + '</b>. Short i: <b>' + ws.filter(function (w) { return A.indexOf(w) < 0; }).join(', ') + '</b>.', short: 'Sort ' + ws.join(', '), ansText: 'a | i' }; };
  /* her "compare vowel sounds": tap every word with the same vowel sound */
  var sameVowel = function (v) { var pool = v === 'a' ? A : I, other = v === 'a' ? I : A, find = shuffle(pool).slice(0, 2), cards = shuffle(find.concat(shuffle(other).slice(0, 2)));
    return { kind: 'findall', say: 'Tap every word with short ' + v + '.', cards: cards, find: find, why: 'Short ' + v + ': <b>' + find.join(', ') + '</b>.', short: 'Short ' + v + ' words', ansText: find.join(', ') }; };
  /* her "rhyme time" */
  var RHY = [['mix', ['six', 'fix'], ['sat', 'him']], ['mad', ['bad', 'had'], ['six', 'wag']], ['hill', ['will', 'fill'], ['wag', 'has']], ['bag', ['wag', 'rag'], ['bad', 'him']], ['hat', ['sat', 'cat'], ['six', 'had']]];
  var rhyme = function (k) { var r = RHY[k == null ? Math.floor(Math.random() * RHY.length) : k];
    return { kind: 'findall', say: 'Tap the words that rhyme with ' + r[0] + '.', show: '<p class="spsent">Rhymes with <b>' + r[0] + '</b></p>', cards: shuffle(r[1].concat(r[2])), find: r[1].slice(), why: r[1].join(' and ') + ' end like <b>' + r[0] + '</b>.', short: 'Rhymes with ' + r[0], ansText: r[1].join(', ') }; };
  var LEVELS = [
    { name: 'Level 1: hear the vowel', n: 4, gen: function (k) { return [sortItem(4), sameVowel('i'), rhyme(), sameVowel('a')][k]; } },
    { name: 'Level 2: spell it', n: 4, gen: function (k) { return spellHear([P(A), P(I), P(ALL), P(ALL)][k]); } },
    { name: 'Level 3: use it', n: 4, gen: function (k) { return k % 2 ? spellClue(P(Object.keys(CLUE))) : spellSent(P(ALL)); } }
  ];
  /* her spelling test: she reads the word, a sentence, the word; he spells it. Plus a sort and a rhyme. */
  var checkSet = function () { var w = shuffle(ALL); return [spellHear(w[0], 'Spell it.'), spellHear(w[1], 'Spell it.'), sortItem(4, 'Sort them.'), spellHear(w[2], 'Spell it.'), rhyme(), spellHear(w[3], 'Spell it.')]; };

  var S = [];
  S.push({ id: 'hook', sec: 'warm', label: 'The fish tank', run: function (sc) {
    PV.show(sc, STAGE.say('Dan and I <em>fixed</em> the fish tank!') +
      '<div class="scene"><img src="' + PIC.tank + '" alt="A fish tank with green plants and small fish"><div class="side">' +
      '<p>I got to <b>help fix</b> the fish tank.</p><p>Then Dan and I <b>sat</b> down.</p><p>Listen to the middle sound of <b>fix</b> and <b>sat</b>.</p></div></div>');
    PV.next('Let\'s see');
  } });
  S.push({ id: 'hookb', sec: 'warm', label: 'The fish tank', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Which word has the sound in apple?', show: '<p class="spsent">🍎 /a/ as in <b>apple</b></p>', opts: ['fix', 'sat'], right: 1, n: 'sat',
      why: 's · <b>a</b> · t. The middle sound is /a/, like apple. <b>sat</b>.', pay: 'sat has short a!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review1', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'spell', n: 'cat', say: 'Warm-up! Spell it.', hear: 'cat. The cat sat. cat.', why: 'c · a · t: <b>cat</b>.', short: 'Spell "cat"', pay: 'You remember cat!' }, 'learn', PV.go);
  } });
  S.push({ id: 'review2', sec: 'warm', label: 'Warm-up', run: function (sc) {
    PV.ask(sc, { kind: 'spell', n: 'pin', say: 'Warm-up! Spell it.', hear: 'pin. A pin is sharp. pin.', why: 'p · i · n: <b>pin</b>.', short: 'Spell "pin"', pay: 'You remember pin!' }, 'learn', PV.go);
  } });
  /* I do: sound boxes fill one sound per tap */
  var boxes = function (sc, title, word, parts, notes, end) {
    var k = 0;
    PV.show(sc, STAGE.say(title) + '<div class="spboxes" id="tb">' + parts.map(function () { return '<span class="spbox"></span>'; }).join('') + '</div><ul class="steps">' + notes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>');
    var more = function () { var bx = PV.$$('#tb .spbox'); if (bx[k]) { bx[k].textContent = parts[k]; bx[k].classList.add('on'); } k++;
      var li = PV.$$('.steps li')[k - 1]; if (li) { li.classList.add('on'); STAGE.speak(li.innerHTML); }
      if (k < notes.length) PV.next('Show me', more); else { PV.fb('ok', end, false); PV.next(); } };
    PV.next('Show me', more);
  };
  S.push({ id: 'teach1', sec: 'learn', label: 'Learn: short a', run: function (sc) {
    boxes(sc, 'Watch me spell <em>sat</em>.', 'sat', ['s', 'a', 't'], ['First sound: /s/. Write <b>s</b>.', 'Middle sound: /a/, like apple. Write <b>a</b>.', 'Last sound: /t/. Write <b>t</b>.'], 'Three sounds, three boxes: sat.');
  } });
  S.push({ id: 'teach2', sec: 'learn', label: 'Learn: short i', run: function (sc) {
    boxes(sc, 'Now <em>six</em>. Listen closely.', 'six', ['s', 'i', 'x'], ['First sound: /s/. Write <b>s</b>.', 'Middle sound: /i/, like igloo. Write <b>i</b>.', 'Now /ks/. One letter makes it: <b>x</b>.'], 'x says /ks/. Six has 3 letters.');
  } });
  S.push({ id: 'teach3', sec: 'learn', label: 'Learn: will', run: function (sc) {
    boxes(sc, 'A rule for <em>will</em>.', 'will', ['w', 'i', 'll'], ['First sound: /w/. Write <b>w</b>.', 'Middle sound: short i. Write <b>i</b>.', 'Short vowel, then /l/ at the end? Write <b>ll</b>.'], 'Short vowel, then l at the end: ll. will.');
  } });
  S.push({ id: 'we1', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Say each word. Listen to the middle.', false];
    PV.ask(sc, sortItem(4, 'Sort by the middle sound.'), 'learn', PV.go); } });
  S.push({ id: 'we2', sec: 'together', label: 'Together · Who\'s right?', run: function (sc) { PV.nextHint = ['Short vowel, then l at the end.', true];
    PV.ask(sc, { kind: 'who', say: 'How do you spell "will"? Who\'s right?', show: '<p class="spsent">I hope Max ___ get well.</p>',
      opts: [{ name: 'Dovid', say: 'wil', pic: PIC.dovid }, { name: 'Avi', say: 'will', pic: PIC.avi }], right: 1,
      why: 'Short i, then l at the end: write <b>ll</b>. <b>will</b>.', pay: 'Avi used the ll rule!' }, 'learn', PV.go); } });
  S.push({ id: 'we3', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Remember: x says /ks/.', true]; PV.ask(sc, spellHear('fix'), 'learn', PV.go); } });
  S.push({ id: 'we4', sec: 'together', label: 'Together', run: function (sc) { PV.nextHint = ['Rhymes end the same.', true]; PV.ask(sc, rhyme(1), 'learn', PV.go); } });
  S.push({ id: 'practice', sec: 'practice', label: 'Practice', run: function (sc) { PV.ladder(sc, LEVELS, PV.go); } });
  /* the big moment: her proofread paragraph. Find all 6 mistakes, then fix one at a time. */
  var PAR = [['hadd', 'had'], ['fixe', 'fix'], ['saat', 'sat'], ['hime', 'him'], ['wil', 'will'], ['iff', 'if']];
  var TEXT = 'I hadd a fun day at school. I got to help fixe the fish tank. Then Dan and I saat down. I told hime about a book. I said, "I wil bring it. You can read it iff you like."';
  S.push({ id: 'big', sec: 'build', label: 'Fix the note', run: function (sc) {
    var toks = TEXT.split(' '), cards = [], tail = [];
    toks.forEach(function (t) { var m = t.match(/^("?)([A-Za-z']+)([.,"]*)$/); if (m[1] && tail.length) tail[tail.length - 1] += m[1]; cards.push(m[2]); tail.push((m[3] || '') + ' '); });
    PV.ask(sc, { kind: 'findall', inline: true, tail: tail, say: 'Dan\'s note has 6 mistakes. Tap them.', show: '<div class="story"><img src="' + PIC.desk + '" alt="A boy writes at his desk"><div><p>Read Dan\'s note. Tap each word he spelled wrong.</p></div></div>',
      cards: cards, find: PAR.map(function (p) { return p[0]; }), why: 'The 6 mistakes: <b>' + PAR.map(function (p) { return p[0]; }).join(', ') + '</b>.', pay: 'You found all 6!' }, 'learn', PV.go);
  } });
  S.push({ id: 'big2', sec: 'build', label: 'Fix the note', run: function (sc) {
    var i = 0, one = function () { if (i >= PAR.length) { PV.go(); return; } var p = PAR[i];
      PV.ask(sc, { kind: 'spell', n: p[1], say: 'Fix it. Spell it the right way.', show: '<p class="spsent">Dan wrote <s style="color:#e0452b">' + p[0] + '</s></p>', hear: hearOf(p[1]), why: spellWhy(p[1]), pay: p[0] + ' → ' + p[1] },
        'learn', function (ok) { PV.log.product.push({ from: p[0], to: p[1] }); i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#b5651d">Fix ' + (i + 1) + ' of 6</p>' }); };
    one();
  } });
  S.push({ id: 'oops', sec: 'build', label: 'What went wrong?', run: function (sc) {
    PV.ask(sc, { kind: 'pick', say: 'Dovid spelled six as sax. Why?', show: '<div class="story"><img src="' + PIC.dovid + '" alt="Dovid"><div><p>I have <b>sax</b> sefarim.</p></div></div>',
      opts: ['He wrote short a. Six has short i.', 'He forgot the x at the end.', 'Six needs two x\'s.'], right: 0, n: 'short i',
      why: 'Six says /i/, like igloo. Not /a/.', pay: 'Six has short i!' }, 'learn', function () {
      PV.ask(sc, { kind: 'spell', n: 'six', say: 'Fix it.', show: '<p class="spsent">I have ___ sefarim.</p>', hear: hearOf('six'), why: spellWhy('six'), pay: 'six!' }, 'learn', PV.go);
    });
  } });
  S.push({ id: 'mixed', sec: 'mixed', label: 'Mixed review', run: function (sc) {
    var items = [
      { kind: 'spell', n: 'can', say: 'Spell it.', hear: 'can. I can help. can.', why: 'c · a · n: <b>can</b>.', short: 'Spell "can"' },
      { kind: 'spell', n: 'hit', say: 'Spell it.', hear: 'hit. He hit the ball. hit.', why: 'h · i · t: <b>hit</b>.', short: 'Spell "hit"' },
      P([{ kind: 'spell', n: 'help', say: 'A word to know by heart.', hear: 'help. Can you help me? help.', why: 'h · e · l · p: <b>help</b>.', short: 'Spell "help"' },
        { kind: 'spell', n: 'why', say: 'A word to know by heart.', hear: 'why. Why is it dark? why.', why: 'w · h · y: <b>why</b>.', short: 'Spell "why"' },
        { kind: 'spell', n: 'for', say: 'A word to know by heart.', hear: 'for. This is for you. for.', why: 'f · o · r: <b>for</b>.', short: 'Spell "for"' }]),
      sameVowel(P(['a', 'i']))
    ];
    var i = 0, one = function () { if (i >= items.length) { PV.go(); return; } PV.ask(sc, items[i], 'learn', function () { i++; one(); }, { head: '<p style="margin:0 0 4px;font-weight:800;color:#2c6aad">Mixed review · ' + (i + 1) + ' of 4</p>' }); };
    one();
  } });
  var stars = 1;
  S.push({ id: 'check', sec: 'check', label: 'Spelling test', run: function (sc) {
    PV.show(sc, STAGE.say('Now your <em>spelling test</em>. No hints.') + '<p style="font-size:22px">6 questions. Get 5 right to pass. Tap 🔊 to hear again.</p>');
    PV.next('Start', function () { PV.check(sc, checkSet, function (st) { stars = st; PV.go(); }); });
  } });
  S.push({ id: 'done', sec: 'done', label: 'Done', run: function (sc) {
    PV.show(sc, STAGE.say('I can spell short a and short i!') +
      '<div class="donepic"><img src="' + PIC.bee + '" alt="A spelling bee on a stage"><div>' + STAGE.finish(stars) + '</div></div>' +
      '<p style="font-size:20px;text-align:center;margin:0 0 8px"><b>The words you fixed in Dan\'s note</b></p><div class="product">' +
      PV.log.product.map(function (o) { return '<div class="slip"><s>' + o.from + '</s><b>' + o.to + '</b></div>'; }).join('') + '</div>' +
      '<div class="home">🏠 <b>At home:</b> ask someone to read you the 10 words. Spell each one.</div>');
    window.__pv.done = true;
  } });
  window.addEventListener('DOMContentLoaded', function () { PV.run({ id: 'g2-ws1', skill: 'I can spell words with short a and short i.', grower: { label: 'Word wall', slots: 40 }, screens: S }); });
})();
