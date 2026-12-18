/* v2/app/grammar/g3-42.js: Grammar Level 3, Lesson 42: Contractions with not (GRAM.L03.31).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 52). Our own sentences.
   The rules taught (one point a screen): (1) a contraction joins two words into one; an apostrophe takes the place of the letters
   left out (is not, isn't); (2) not joins many verbs, and the apostrophe goes where the o of not was (don't, didn't, wasn't);
   (3) won't means will not: the word changes, so it is learned by itself.
   Break-tested: is not and isn't are both right, so a choice is never between the two words and their contraction; the wrong
   choices are a misplaced or missing apostrophe, another verb's not, or a verb that does not fit the doer (The boys doesn't); can't
   comes from cannot (one word); won't is never beside will not as two choices; ain't and amn't never.
   Two-right test: each pick has one right answer; every tap target is in its line once.
   Who's right?: Naftali (we), Avi (L2), Chaim (check).
   Builds on: Lesson 36 (verbs with will). Engine: gr-unit.js. Story: the lost badge (g2-badge pages). Seat 3L2. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var TWO = 'Which two words make it?', SP = 'Which one is spelled right?', TC = 'Tap the contraction.', FITC = 'Which contraction fits?';
var ONE = 'Which one is written right?', USE = 'Which one uses a contraction right?';
var BINS = ['is, are, was, were + not', 'do, does, did + not'], JOIN = 'Which word joined with not?';
GRU({
  id: 'gr-g3-42', shufPicks: true, code: 'GRAM.L03.31', game: { game: 'switch-yard', skill: 'GRAM.L03.31' },
  alt: {},
  skill: 'I can write contractions with not.',
  builds: 'Lesson 36: verbs with will',
  photos: [['/pics/g2-badge-c2p1b.webp', 'Shmuli slips on a stone on the old bridge and his gold star badge flies out of his hand while two boys gasp and Hop peeks from the leaves'], ['/pics/g2-badge-c2p3b.webp', 'Dov lies on the bridge wall stretching his arm down toward the gold star badge on the ledge, but it is just out of reach, as Shmuli and Eli watch worried'], ['/pics/g2-badge-c3p2.webp', 'Dov ties a tea strainer to a long stick with string at a wooden table while Shmuli, Shaul and Eli watch, with grown-ups behind them and Hop peeking out']],
  hook: { label: 'The Lost Badge', title: 'Two words, <em>one</em> word.',
    pic: '/pics/g2-badge-cover.webp', alt: 'Shmuli, Dov and Shaul lean over an old stone bridge while Shaul holds a long stick with a tea-strainer net toward a gold star badge on a rock below; Hop peeks from the grass',
    pair: [{ text: 'The badge is not here.' }, { text: 'The badge <b>isn\'t</b> here.' }], point: 'Isn\'t is is and not, joined into one word.',
    lines: ['<b>Shmuli dropped his gold badge!</b>', 'It fell on a ledge.', 'Today: contractions with not.'] },
  hookb: P('Which word means is not?', '', ['isn\'t', 'is\'nt', 'isnt'], 0, 'The apostrophe takes the place of the o: <b>isn\'t</b>.', { pay: 'Isn\'t!' }),
  warm: [
    P('Which verb fits?', S('<b>Tomorrow Dov ___ the badge.</b>'), ['will find', 'found', 'will finds'], 0, 'Tomorrow: <b>will find</b>.'),
    P(ONE, '', ['Where is the badge?', 'Where is the badge.', 'where is the badge?'], 0, 'It asks: <b>Where is the badge?</b>')
  ],
  teach: [
    { label: 'two words, one word', title: 'Two words become <em>one</em>.', vs: 'The badge is not here.', text: 'The badge isn\'t here.',
      steps: [['Is and not join into one word.', [2], 'hA'], ['The apostrophe takes the place of the o.', [2], 'hB']],
      end: 'A contraction joins two words. An apostrophe takes the place of the letters left out.' },
    { label: 'not after a verb', title: 'Not joins <em>many</em> verbs.', vs: 'We did not give up.', text: 'We didn\'t give up.',
      steps: [['Did not becomes didn\'t.', [1], 'hA'], ['The apostrophe goes where the o was.', [1], 'hB']],
      end: 'Don\'t, didn\'t, wasn\'t, haven\'t: the apostrophe goes where the o was.' },
    { label: 'won\'t', title: '<em>Won\'t</em> is different.', vs: 'Shmuli will not cry.', text: 'Shmuli won\'t cry.',
      steps: [['Will not becomes won\'t.', [1], 'hA'], ['The word changes. Learn this one by itself.', [1], 'hB']],
      end: 'Won\'t means will not.' }
  ],
  we: [
    P(TWO, S('<b>don\'t</b>'), ['do not', 'did not', 'does not'], 0, '<b>Don\'t</b> is do and not.', { hint: 'Look at the start of the word.' }),
    W('What does won\'t mean? Who\'s right?', S('We won\'t give up.'), ['Naftali', 'Will not. Won\'t is different.'], ['Chaim', 'Want not. It starts with w.'], 0, '<b>Won\'t</b> means will not: <b>We will not give up.</b>', { c: ['Avi', 'Was not. It is about before.'], hint: 'Which one sounds right in the sentence?', pay: 'Naftali is right!' }),
    T('Dov can\'t reach the badge.', ['can\'t'], TC, '<b>Can\'t</b> is cannot.', { hint: 'Look for the apostrophe.' }),
    So(JOIN, BINS, [['isn\'t', 0], ['weren\'t', 0], ['wasn\'t', 0], ['don\'t', 1], ['didn\'t', 1], ['doesn\'t', 1]], 'Isn\'t, weren\'t, wasn\'t: is, were, was. Don\'t, didn\'t, doesn\'t: do, did, does.', { hint: 'Read the start of each word.' })
  ],
  levels: ['Level 1: what it means', 'Level 2: spell it', 'Level 3: use it'],
  L1: [
    P(TWO, S('<b>wasn\'t</b>'), ['was not', 'were not', 'will not'], 0, '<b>Wasn\'t</b> is was and not.'),
    P(TWO, S('<b>doesn\'t</b>'), ['does not', 'do not', 'did not'], 0, '<b>Doesn\'t</b> is does and not.'),
    T('The ledge isn\'t wide.', ['isn\'t'], TC, '<b>Isn\'t</b> is is and not.'),
    So(JOIN, BINS, [['aren\'t', 0], ['wasn\'t', 0], ['isn\'t', 0], ['didn\'t', 1], ['doesn\'t', 1], ['don\'t', 1]], 'Aren\'t, wasn\'t, isn\'t: are, was, is. Didn\'t, doesn\'t, don\'t: did, does, do.'),
    P(TWO, S('<b>can\'t</b>'), ['cannot', 'can now', 'could not'], 0, '<b>Can\'t</b> is cannot.'),
    T('Shaul didn\'t give up.', ['didn\'t'], TC, '<b>Didn\'t</b> is did and not.')
  ],
  L2: [
    P(SP, S('does not'), ['doesn\'t', 'does\'nt', 'doesnt'], 0, 'The apostrophe goes where the o was: <b>doesn\'t</b>.'),
    P(SP, S('were not'), ['weren\'t', 'were\'nt', 'werent'], 0, 'The apostrophe goes where the o was: <b>weren\'t</b>.'),
    W('How do you write has not? Who\'s right?', S('has not'), ['Dovid', 'Has\'nt. The apostrophe goes before the t.'], ['Avi', 'Hasn\'t. It takes the place of the o.'], 1, '<b>Hasn\'t</b>: the apostrophe goes where the o was.', { c: ['Naftali', 'Hasnt. No apostrophe.'], pay: 'Avi is right!' }),
    P(SP, S('do not'), ['don\'t', 'do\'nt', 'dont'], 0, 'The apostrophe goes where the o was: <b>don\'t</b>.'),
    P(SP, S('are not'), ['aren\'t', 'are\'nt', 'arent'], 0, 'The apostrophe goes where the o was: <b>aren\'t</b>.'),
    P(SP, S('will not'), ['won\'t', 'willn\'t', 'wo\'nt'], 0, 'Will not changes: <b>won\'t</b>.')
  ],
  L3: [
    P(FITC, S('<b>Shmuli ___ reach the ledge.</b>'), ['can\'t', 'don\'t', 'isn\'t'], 0, '<b>Shmuli can\'t reach the ledge.</b>'),
    P(FITC, S('<b>The boys ___ give up.</b>'), ['didn\'t', 'doesn\'t', 'isn\'t'], 0, 'More than one boy: <b>The boys didn\'t give up.</b>'),
    P(FITC, S('<b>The water ___ calm.</b>'), ['isn\'t', 'aren\'t', 'don\'t'], 0, 'Water is one thing: <b>The water isn\'t calm.</b>'),
    P(FITC, S('<b>Dov and Shaul ___ scared.</b>'), ['aren\'t', 'isn\'t', 'doesn\'t'], 0, 'Two boys: <b>Dov and Shaul aren\'t scared.</b>'),
    P(ONE, '', ['Shmuli wasn\'t hurt.', 'Shmuli was\'nt hurt.', 'Shmuli wasnt hurt.'], 0, 'The apostrophe goes where the o was: <b>Shmuli wasn\'t hurt.</b>'),
    T('We won\'t lose it again.', ['won\'t'], TC, '<b>Won\'t</b> means will not.')
  ],
  big: { label: 'Shaul\'s plan', pic: '/pics/g2-badge-c3p1.webp', alt: 'Shaul sketches a stick, a string and a tea strainer in a notebook while Shmuli, Eli and Dov watch, with Abba, Zeidy and Rabbi Gold looking on and Hop and Pickle beside them',
    lines: ['<b>Shaul makes a plan to save the badge.</b>', 'Write each line with a contraction.'],
    steps: [
      P(USE, S('The note says: <b>Do not cry, Shmuli.</b>'), ['Don\'t cry, Shmuli.', 'Dont cry, Shmuli.', 'Do\'nt cry, Shmuli.'], 0, 'Do not: <b>don\'t</b>.', { to: '1. Don\'t cry, Shmuli.' }),
      P(USE, S('The note says: <b>The stick is not long enough.</b>'), ['The stick isn\'t long enough.', 'The stick is\'nt long enough.', 'The stick isnt long enough.'], 0, 'Is not: <b>isn\'t</b>.', { to: '2. The stick isn\'t long enough.' }),
      P(USE, S('The note says: <b>We will not give up.</b>'), ['We won\'t give up.', 'We willn\'t give up.', 'We wont give up.'], 0, 'Will not: <b>won\'t</b>.', { to: '3. We won\'t give up.' }),
      P(USE, S('The note says: <b>The net does not leak.</b>'), ['The net doesn\'t leak.', 'The net don\'t leak.', 'The net does\'nt leak.'], 0, 'One net, does not: <b>doesn\'t</b>.', { to: '4. The net doesn\'t leak.' }),
      T('Shmuli didn\'t lose his badge!', ['didn\'t'], TC, '<b>Didn\'t</b> is did and not.')
    ] },
  oops: { who: 'Eli', say: 'Eli wrote about Dov. What went wrong?', wrote: 'Eli wrote <b>Dov doesnt give up.</b>',
    opts: ['It needs an apostrophe: doesn\'t.', 'It needs don\'t.', 'Give needs an s.'], right: 0,
    why: 'The apostrophe goes where the o was: <b>Dov doesn\'t give up.</b>', pay: 'Doesn\'t!',
    fix: P('Fix it. Which one is right?', S('Dov doesnt give up.'), ['Dov doesn\'t give up.', 'Dov does\'nt give up.', 'Dov don\'t give up.'], 0, 'One boy, does not: <b>Dov doesn\'t give up.</b>') },
  mixed: [
    P(ONE, '', ['Is the badge on the ledge?', 'Is the badge on the ledge.', 'is the badge on the ledge?'], 0, 'It asks: <b>Is the badge on the ledge?</b>'),
    P('Which linking verb fits?', S('<b>Yesterday the boys ___ sad.</b>'), ['were', 'was', 'is'], 0, 'More than one, before: <b>were</b>.'),
    P('Which verb fits?', S('<b>Tomorrow Shaul ___ a net.</b>'), ['will make', 'made', 'will makes'], 0, 'Tomorrow: <b>will make</b>.'),
    P('Which sentence joins them right?', S('Shmuli slipped. Shmuli fell. Shmuli cried.'), ['Shmuli slipped, fell, and cried.', 'Shmuli slipped fell and cried.', 'Shmuli slipped, fell, and cries.'], 0, '<b>Shmuli slipped, fell, and cried.</b>')
  ],
  check: [
    T('The badge isn\'t lost.', ['isn\'t'], TC, '<b>Isn\'t</b> is is and not.'),
    P(TWO, S('<b>didn\'t</b>'), ['did not', 'do not', 'does not'], 0, '<b>Didn\'t</b> is did and not.'),
    P(SP, S('was not'), ['wasn\'t', 'was\'nt', 'wasnt'], 0, 'The apostrophe goes where the o was: <b>wasn\'t</b>.'),
    So(JOIN, BINS, [['aren\'t', 0], ['doesn\'t', 1], ['weren\'t', 0]], 'Aren\'t, weren\'t: are, were. Doesn\'t: does.'),
    W('What does won\'t mean? Who\'s right?', S('Dov won\'t fall.'), ['Shmuli', 'Want not.'], ['Chaim', 'Will not.'], 1, '<b>Won\'t</b> means will not: <b>Dov will not fall.</b>', { c: ['Eli', 'Was not.'] }),
    P(FITC, S('<b>The ledge ___ far.</b>'), ['isn\'t', 'aren\'t', 'don\'t'], 0, 'One ledge: <b>The ledge isn\'t far.</b>'),
    P(TWO, S('<b>hasn\'t</b>'), ['has not', 'have not', 'is not'], 0, '<b>Hasn\'t</b> is has and not.'),
    P(SP, S('cannot'), ['can\'t', 'ca\'nt', 'cant'], 0, 'Cannot: <b>can\'t</b>.'),
    P(FITC, S('<b>The boys ___ stop.</b>'), ['didn\'t', 'doesn\'t', 'isn\'t'], 0, 'More than one boy: <b>The boys didn\'t stop.</b>'),
    T('Hop doesn\'t like water.', ['doesn\'t'], TC, '<b>Doesn\'t</b> is does and not.'),
    P(ONE, '', ['We weren\'t scared.', 'We were\'nt scared.', 'We werent scared.'], 0, 'The apostrophe goes where the o was: <b>We weren\'t scared.</b>'),
    P(FITC, S('<b>I ___ see it.</b>'), ['can\'t', 'isn\'t', 'doesn\'t'], 0, '<b>I can\'t see it.</b>')
  ],
  done: { say: 'I can write contractions!', pic: '/pics/g2-badge-c3p4.webp', alt: 'Shmuli holds up his gold star badge as Shaul, holding the wet net, points and laughs at a little frog sitting on Dov\'s head, while Eli claps and Hop and Pickle watch',
    made: 'Shaul\'s plan', home: 'Find a contraction in a book.' }
});
