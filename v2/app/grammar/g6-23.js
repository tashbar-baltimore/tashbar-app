/* v2/app/grammar/g6-23.js: Grammar Level 6, Lesson 23: Avoiding double negatives (GRAM.L06.23). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (Vayeishev, Mikeitz, Vayigash: the pit, the famine, the brothers; Chanukah oil).
   Story: The Winter Newsletter (the parsha corner).
   The rules taught, each checked against words that could break it:
   - Negative words: not, n't, no, never, nobody, nothing, none, nowhere, hardly. One per idea.
   - Fix a double negative by changing the second one (no to any, never to ever, nothing to anything, nobody to anybody) or by
     dropping one.
   - Hardly counts as a negative (could hardly, never couldn't hardly).
   - Breakers: two right fixes (didn't have any / had no): every build is checked for the drop-one sentence its tiles can make;
     those that can are in alt ('The brothers couldn't speak.', 'There wasn't any food in Canaan.'); 'none' as a pronoun (there
     was none inside: right): never beside nobody in a blank about people; 'any' alone (wasn't any in it: right): never beside
     anything.
   TWO-RIGHT TEST: every blank checked with each choice; every choice right somewhere (MISTAKES 47). Who's right?: Binyamin right
   in Together, Yehuda in the check.
   Builds on: Level 6, Lesson 22 (adjective or adverb). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?';
var FIXN = 'Fix the double negative. Build it.', TN = 'Tap the negative word.', TWO = 'Tap the two negatives.';
var NEG = 'Tap every negative word.', ONE = 'Tap every sentence with one negative.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-23', code: 'GRAM.L06.23', per: 5, shufPicks: true,
  skill: 'I can fix double negatives.',
  builds: 'Level 6, Lesson 22: adjective or adverb',
  game: { game: 'switch-yard', skill: 'GRAM.L06.23' },
  alt: { 'There was hardly any food in Canaan.': ['There wasn\'t any food in Canaan.'], 'The brothers could hardly speak.': ['The brothers couldn\'t speak.'],
    'I can hardly wait.': ['I can\'t wait.'], 'We never saw anything.': ['We saw nothing.'] },
  photos: [['/pics/lang-mech7-red-pen-proof.webp', 'A boy circles a word with a red pen at the newsletter desk'], ['/pics/lang-mech-writing-back.webp', 'A boy with a fountain pen thinks at a table in the shul library']],
  hook: { label: 'No or any', title: 'No or <em>any</em>?',
    pic: '/pics/lang-mech7-red-pen-proof.webp', alt: 'A boy circles a word with a red pen at the newsletter desk',
    pair: [{ text: 'The brothers didn\'t have <b>no</b> food.' }, { text: 'The brothers didn\'t have <b>any</b> food.' }],
    point: 'Didn\'t is already a no. One no is enough: <b>any</b>.',
    lines: ['The brothers didn\'t have no food.', 'The brothers didn\'t have any food.'] },
  hookb: P(FIT, '<b>Pharaoh hadn\'t ___ seen such cows.</b>', ['ever', 'never', 'no'], 0, 'Hadn\'t is the no. So: <b>ever</b>.', { pay: 'Ever!' }),
  warm: [
    P(FIT, '<b>Yosef answered ___.</b>', ['well', 'good', 'bad'], 0, 'Answered is an action: <b>well</b>.'),
    T('The latkes smell good.', ['smell'], 'Tap the linking verb.', '<b>Smell</b> links latkes to good.')
  ],
  teach: [
    { label: 'negative words', title: 'No <em>words</em>', text: 'Nobody ate anything.',
      steps: [['<b>Nobody</b> is a negative word.', [0], 'hA'], ['One no is enough: <b>anything</b>.', [2], 'hB']],
      end: 'Negative words: not, n\'t, no, never, nobody, nothing, none, nowhere, hardly.' },
    { label: 'fix with any', title: 'Fix it with <em>any</em>', vs: 'They didn\'t have no food.', text: 'They didn\'t have any food.',
      steps: [['<b>Didn\'t</b> is the no.', [1], 'hA'], ['Change no to <b>any</b>.', [3], 'hB']],
      end: 'Change the second no-word: no to any, never to ever, nothing to anything.' },
    { label: 'drop one', title: 'Or drop <em>one</em>', vs: 'They didn\'t have no food.', text: 'They had no food.',
      steps: [['Drop the n\'t.', [1], 'hA'], ['One no is left: <b>no</b> food.', [2, 3], 'hB']],
      end: 'Hardly counts as a no: could hardly, never couldn\'t hardly.' }
  ],
  we: [
    P(FIT, '<b>The brothers didn\'t have ___ food.</b>', ['any', 'no', 'none'], 0, 'Didn\'t is the no. So: <b>any</b>.', { hint: 'Find the no-word first.' }),
    F(NEG, ['never', 'ever', 'nothing', 'anything'], ['never', 'nothing'], '<b>Never</b> and <b>nothing</b> are no-words.', { hint: 'Which words mean no?' }),
    T('Nobody saw nothing.', ['Nobody', 'nothing'], TWO, 'Two no-words: <b>Nobody</b> and <b>nothing</b>.', { hint: 'Look for two no-words.' }),
    W('Who is right?', '<b>The brothers didn\'t say ___.</b> Which fits?', ['Binyamin', 'Anything. Didn\'t is already a no.'], ['Avrumi', 'Nothing. They were quiet.'], 0, 'Didn\'t is the no: <b>anything</b>.', { c: ['Yehuda', 'None. They said none.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: find the no-words', 'Level 2: one no per idea', 'Level 3: fix it'],
  L1: [
    F(NEG, ['nobody', 'anybody', 'hardly', 'always'], ['nobody', 'hardly'], '<b>Nobody</b> and <b>hardly</b> are no-words.'),
    T('Yosef never forgot his dreams.', ['never'], TN, '<b>Never</b> is the no-word.'),
    T('The brothers didn\'t see anyone.', ['didn\'t'], TN, '<b>Didn\'t</b> is the no-word. Anyone is not.'),
    F(NEG, ['none', 'some', 'nowhere', 'somewhere'], ['none', 'nowhere'], '<b>None</b> and <b>nowhere</b> are no-words.'),
    T('I can hardly wait for Chanukah.', ['hardly'], TN, '<b>Hardly</b> counts as a no-word.'),
    T('We couldn\'t find it nowhere.', ['couldn\'t', 'nowhere'], TWO, 'Two no-words: <b>couldn\'t</b> and <b>nowhere</b>.'),
    F(ONE, ['I don\'t have any.', 'I don\'t have none.', 'I have none.', 'I didn\'t see nobody.'], ['I don\'t have any.', 'I have none.'], 'One no each: <b>don\'t</b>, <b>none</b>.')
  ],
  L2: [
    P(FIT, '<b>After seven years, they had ___ food.</b>', ['no', 'any', 'none'], 0, 'No other no-word: <b>no</b> food.'),
    P(FIT, '<b>Pharaoh had ___ seen such thin cows.</b>', ['never', 'ever', 'no'], 0, 'No other no-word: <b>never</b>.'),
    P(FIT, '<b>The shop was empty. There was ___ inside.</b>', ['nobody', 'anybody', 'ever'], 0, 'No other no-word: <b>nobody</b>.'),
    P(FIT, '<b>The pit was empty. There wasn\'t ___ in it.</b>', ['anything', 'nothing', 'never'], 0, 'Wasn\'t is the no: <b>anything</b>.'),
    P(FIT, '<b>The pit was empty. There was ___ in it.</b>', ['nothing', 'anything', 'ever'], 0, 'No other no-word: <b>nothing</b>.'),
    P(FIT, '<b>They ate all the bread. They had ___ left.</b>', ['none', 'anything', 'no'], 0, 'No other no-word: <b>none</b> left.'),
    P(FIT, '<b>I don\'t know ___ who saw it.</b>', ['anybody', 'nobody', 'nowhere'], 0, 'Don\'t is the no: <b>anybody</b>.')
  ],
  L3: [
    B('Nobody said anything.', FIXN, 'Nobody is the no: <b>anything</b>.', ['nothing'], { show: S('Nobody said nothing.') }),
    B('I can hardly wait.', FIXN, 'Hardly is the no: <b>can</b>.', ['can\'t'], { show: S('I can\'t hardly wait.') }),
    B('We never saw anything.', FIXN, 'Never is the no: <b>anything</b>.', ['nothing'], { show: S('We never saw nothing.') }),
    B('There wasn\'t any water in the pit.', FIXN, 'Wasn\'t is the no: <b>any</b>.', ['no'], { show: S('There wasn\'t no water in the pit.') }),
    B('Ezra doesn\'t need any help.', FIXN, 'Doesn\'t is the no: <b>any</b>.', ['no'], { show: S('Ezra doesn\'t need no help.') }),
    B('Yosef didn\'t tell anyone.', FIXN, 'Didn\'t is the no: <b>anyone</b>.', ['nobody'], { show: S('Yosef didn\'t tell nobody.') })
  ],
  big: { label: 'Fix the parsha corner', pic: '/pics/lang-mech-writing-back.webp', alt: 'A boy with a fountain pen thinks at a table in the shul library',
    lines: ['<b>Menachem\'s parsha corner:</b>', 'Pharaoh couldn\'t find nobody to explain his dreams. Yosef didn\'t take no credit. There wasn\'t hardly any food in Canaan. The brothers couldn\'t hardly speak.'],
    steps: [
      B('Pharaoh couldn\'t find anybody to explain his dreams.', FIXN, 'Couldn\'t is the no: <b>anybody</b>.', ['nobody'], { from: 'Pharaoh couldn\'t find nobody to explain his dreams.', to: 'Pharaoh couldn\'t find anybody to explain his dreams.' }),
      B('Yosef didn\'t take any credit.', FIXN, 'Didn\'t is the no: <b>any</b>.', ['no'], { from: 'Yosef didn\'t take no credit.', to: 'Yosef didn\'t take any credit.' }),
      B('There was hardly any food in Canaan.', FIXN, 'Hardly is the no: <b>was</b>.', ['wasn\'t'], { from: 'There wasn\'t hardly any food in Canaan.', to: 'There was hardly any food in Canaan.' }),
      B('The brothers could hardly speak.', FIXN, 'Hardly is the no: <b>could</b>.', ['couldn\'t'], { from: 'The brothers couldn\'t hardly speak.', to: 'The brothers could hardly speak.' }),
      P('Which word in the corner is a no-word?', '', ['hardly', 'food', 'dreams'], 0, '<b>Hardly</b> counts as a no-word.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>I didn\'t eat no sufganiyos.</b>',
    opts: ['Didn\'t is already a no. Use any.', 'Sufganiyos needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'One no is enough: <b>I didn\'t eat any sufganiyos.</b>', pay: 'Any!',
    fix: B('I didn\'t eat any sufganiyos.', 'Fix it. Build it.', 'Didn\'t is the no: <b>any</b>.', ['no']) },
  mixed: [
    P(FIT, '<b>The sufganiyos taste ___.</b>', ['good', 'well', 'badly'], 0, 'Taste links: <b>good</b>.'),
    T('Yaakov loved Yosef dearly.', ['dearly'], 'Tap the adverb.', '<b>Dearly</b> tells how he loved him.'),
    P(FIT, '<b>Of all the boys, Dov ran ___.</b>', ['fast', 'faster', 'fastest'], 2, 'Of all: <b>fastest</b>.'),
    P(FIT, '<b>I don\'t want ___ more latkes.</b>', ['any', 'no', 'none'], 0, 'Don\'t is the no: <b>any</b>.')
  ],
  check: [
    P(FIT, '<b>We didn\'t see ___ in the snow.</b>', ['anybody', 'nobody', 'nowhere'], 0, 'Didn\'t is the no: <b>anybody</b>.'),
    T('Nobody knew nothing.', ['Nobody', 'nothing'], TWO, 'Two no-words: <b>Nobody</b> and <b>nothing</b>.'),
    P(FIT, '<b>Yosef had ___ been to Egypt before.</b>', ['never', 'ever', 'no'], 0, 'No other no-word: <b>never</b>.'),
    B('Dov didn\'t bring any boots.', FIXN, 'Didn\'t is the no: <b>any</b>.', ['no'], { show: S('Dov didn\'t bring no boots.') }),
    F(ONE, ['We can hardly see.', 'We can\'t hardly see.', 'Nobody came.', 'Nobody never came.'], ['We can hardly see.', 'Nobody came.'], 'One no each: <b>hardly</b>, <b>Nobody</b>.'),
    P(FIT, '<b>The jar was empty. It had ___ in it.</b>', ['nothing', 'anything', 'ever'], 0, 'No other no-word: <b>nothing</b>.'),
    P(FIT, '<b>Pharaoh\'s wise men couldn\'t explain ___.</b>', ['anything', 'nothing', 'never'], 0, 'Couldn\'t is the no: <b>anything</b>.'),
    W('Who is right?', '<b>The brothers had ___ to eat.</b> Which fits?', ['Avrumi', 'Anything. Any fits food.'], ['Yehuda', 'Nothing. There is no other no-word.'], 1, 'No other no-word: <b>nothing</b> to eat.', { c: ['Binyamin', 'Never. They never ate.'] }),
    P(FIT, '<b>Hasn\'t ___ seen my gloves?</b>', ['anybody', 'nobody', 'nowhere'], 0, 'Hasn\'t is the no: <b>anybody</b>.'),
    T('There was hardly any oil left.', ['hardly'], TN, '<b>Hardly</b> counts as a no-word.'),
    B('Akiva couldn\'t find any oil.', FIXN, 'Couldn\'t is the no: <b>any</b>.', ['no'], { show: S('Akiva couldn\'t find no oil.') }),
    P(FIT, '<b>The road was closed. We had ___ to go.</b>', ['nowhere', 'anywhere', 'ever'], 0, 'No other no-word: <b>nowhere</b>.')
  ],
  done: { say: 'I can fix double negatives!', pic: '/pics/lang-mech7-red-pen-proof.webp', alt: 'A boy circles a word with a red pen at the newsletter desk',
    made: 'Menachem\'s parsha corner, fixed', home: 'Fix this at home: I don\'t want no help.' }
});
