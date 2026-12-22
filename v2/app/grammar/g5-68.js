/* v2/app/grammar/g5-68.js: Grammar Level 5, Lesson 68: Pronouns after with, to and for (GRAM.L05.55). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past g5-35 (subject and object pronouns) and g5-66/67 (phrases with on, with, to): after with, to, for or between, use me, him, us, them.
   The rules taught (each checked against words that could break them):
   - After with, to, for and between, the pronoun is me, him, us or them.
   - With two people, take the other one out to test: "for Dovid and me" -> "for me".
   - Put the other person first: Dovid and me.
   Break cases kept out: than I / than me; who / whom; her (the app shows boys and men).
   Two-right test: every blank sits right after with, to, for or between, so only the object pronoun fits. tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Tzvi Hirsch in the check.
   Builds on: g5-35: subject and object pronouns. Engine: gr-unit.js.
   Story: Book B1, the lost esrog: Rabbi Feldman thanks the boys who found it. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?', TP = 'Tap the pronoun after the little word.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-68', code: 'GRAM.L05.55', shufPicks: true,
  skill: 'I can use me after with, to, for.',
  builds: 'g5-35: subject and object pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.55' },
  notRight: {
    'Rabbi Feldman smiled at me and Dovid.': 'put the other person first: Dovid and me',
    'The secret stays between me and Avrumi.': 'put the other person first: Avrumi and me',
    'Abba made a sukkah lamp for me and him.': 'put the other person first: him and me',
    'Rabbi Feldman gave the box to me and Dovid.': 'put the other person first: Dovid and me',
    'Rabbi Feldman read the note with me and Yehuda.': 'put the other person first: Yehuda and me',
    'Rabbi Feldman sent a letter to me and Binyamin.': 'put the other person first: Binyamin and me',
    'You smiled at him.': 'the ask is to fix the note: both boys stay',
    'Rabbi Feldman read the note with Yehuda.': 'the ask is to fix the line: both boys stay',
    'The letter came to Binyamin.': 'the ask is to fix the line: both boys stay',
    'Rabbi Feldman smiled at Dovid.': 'the ask is to fix the line: both boys stay',
    'Rabbi Feldman gave the box to Dovid.': 'the ask is to fix the line: both boys stay'
  },
  photos: [['/pics/core-c45-b1-ch5.webp', 'Rabbi Feldman stands by his desk beside the silver box'], ['/pics/core-c45-b1-ch9b.webp', 'Rabbi Feldman and the six boys lean in, delighted']],
  hook: { label: 'I or me?', title: '<em>for Dovid and I</em> or <em>for Dovid and me</em>?',
    pic: '/pics/core-c45-b1-ch9b.webp', alt: 'Rabbi Feldman and the six boys lean in, delighted',
    pair: [{ text: 'The prize is for Dovid and I.' }, { text: 'The prize is for Dovid and <b>me</b>.' }], point: 'Take Dovid out: "for me." So <b>me</b> is right.',
    lines: ['The prize is for Dovid and I.', 'The prize is for Dovid and <b>me</b>.'] },
  hookb: P(FIT, S('Rabbi Feldman sat with ___.'), ['us', 'we', 'our'], 0, 'After <b>with</b>: <b>us</b>.', { pay: 'With us!' }),
  warm: [
    P(FIT, S('___ found the silver box.'), ['We', 'Us', 'Our'], 0, 'Who found it? Before the verb: <b>We</b>.'),
    P('Which word tells about the verb?', S('Dovid ran to the office.'), ['to the office', 'Dovid ran', 'ran to'], 0, '<b>to the office</b> tells where he ran.')
  ],
  teach: [
    { label: 'after for', title: 'After with, to, for', text: 'Rabbi Feldman made tea for us.',
      steps: [['The little word: <b>for</b>.', [4], 'hB'],
        ['After it: <b>us</b>, not we.', [5], 'hA']],
      end: 'After with, to, for: me, him, us, them.' },
    { label: 'two people', title: 'Take the other one out.', vs: 'The note was for Dovid and I.', text: 'The note was for Dovid and me.',
      steps: [['Take Dovid out: <b>for me</b>. That sounds right.', [3, 6], 'hA'],
        ['So keep <b>me</b>. Sentence 1 is wrong.', [6], 'hB']],
      end: 'Put the other person first: Dovid and me.' },
    { label: 'between', title: 'Between two', text: 'The secret stays between Avrumi and me.',
      steps: [['The little word: <b>between</b>.', [3], 'hB'],
        ['After it: <b>me</b>, never I.', [6], 'hA']],
      end: 'between you and me, between him and me.' }
  ],
  we: [
    P(FIT, S('Yehuda walked home with ___.'), ['him', 'he', 'his'], 0, 'After <b>with</b>: <b>him</b>.', { hint: 'What comes after with?' }),
    T('Rabbi Feldman gave the box to them.', ['them'], TP, 'After <b>to</b>: <b>them</b>.', { hint: 'Find the word to.' }),
    W('Who is right?', S('The prize is for Dovid and ___.'), ['Yehuda', 'me<br>Take Dovid out: for me.'], ['Binyamin', 'I<br>I sounds more polite.'], 0, 'Take Dovid out: for <b>me</b>.', { c: ['Tzvi Hirsch', 'we<br>We is for two boys.'], hint: 'Take Dovid out. What sounds right?', pay: 'Yehuda got it!' }),
    B('Rabbi Feldman smiled at Dovid and me.', 'Fix it. Build it.', 'Take Dovid out: at <b>me</b>.', ['I'], { show: S('Rabbi Feldman smiled at Dovid and I.') })
  ],
  levels: ['Level 1: which word fits?', 'Level 2: two people', 'Level 3: build it'],
  L1: [
    P(FIT, S('Abba made a sukkah lamp for ___.'), ['them', 'they', 'their'], 0, 'After <b>for</b>: <b>them</b>.'),
    T('The boys sat with him at lunch.', ['him'], TP, 'After <b>with</b>: <b>him</b>.'),
    P(FIT, S('Rabbi Feldman read the note to ___.'), ['us', 'we', 'our'], 0, 'After <b>to</b>: <b>us</b>.'),
    So('Which word can come after for?', ['after for', 'not after for'], [['me', 0], ['him', 0], ['us', 0], ['I', 1], ['he', 1], ['we', 1]], 'After for: <b>me, him, us</b>. Not I, he, we.')
  ],
  L2: [
    P(FIT, S('The secret stays between Avrumi and ___.'), ['me', 'I', 'my'], 0, 'After <b>between</b>: <b>me</b>.'),
    P(FIT, S('Rabbi Feldman read the note with Yehuda and ___.'), ['me', 'I', 'mine'], 0, 'Take Yehuda out: with <b>me</b>.'),
    W('Who is right?', S('The letter came to Binyamin and ___.'), ['Yehuda', 'him<br>Take Binyamin out: to him.'], ['Avrumi', 'he<br>He is for a boy.'], 0, 'Take Binyamin out: to <b>him</b>.', { c: ['Tzvi Hirsch', 'his<br>It is his letter.'] }),
    T('Rabbi Feldman sent a letter to Binyamin and me.', ['me'], TP, 'Take Binyamin out: to <b>me</b>.')
  ],
  L3: [
    B('Rabbi Feldman gave the box to Dovid and me.', 'Fix it. Build it.', 'Take Dovid out: to <b>me</b>.', ['I'], { show: S('Rabbi Feldman gave the box to Dovid and I.') }),
    P('Which one is right?', '', ['Abba made a lamp for him and me.', 'Abba made a lamp for he and I.', 'Abba made a lamp for him and I.'], 0, 'After for: <b>him</b> and <b>me</b>.'),
    B('The secret stays between Avrumi and me.', 'Fix it. Build it.', 'After between: <b>me</b>.', ['I'], { show: S('The secret stays between Avrumi and I.') }),
    P(FIT, S('Mrs. Gold baked a cake for ___.'), ['us', 'we', 'ours'], 0, 'After <b>for</b>: <b>us</b>.')
  ],
  big: { label: 'Fix Dovid\'s thank-you note', pic: '/pics/core-c45-b1-ch5.webp', alt: 'Rabbi Feldman stands by his desk beside the silver box',
    lines: ['<b>Dovid\'s note, first try:</b>', 'Thank you for the prize for Yehuda and I. You smiled at he and I. The trip with you and we was fun.'],
    steps: [
      B('Thank you for the prize for Yehuda and me.', 'Fix it. Build it.', 'Take Yehuda out: for <b>me</b>.', ['I'], { from: 'Thank you for the prize for Yehuda and I.', to: '*', pay: 'Fixed!' }),
      B('You smiled at him and me.', 'Fix it. Build it.', 'After at: <b>him</b> and <b>me</b>.', ['he', 'I'], { from: 'You smiled at he and I.', to: '*' }),
      B('The trip with you and us was fun.', 'Fix it. Build it.', 'Take you out: with <b>us</b>.', ['we'], { from: 'The trip with you and we was fun.', to: '*' }),
      W('Who is right?', S('Rabbi Feldman said thank you to Dovid and ___.'), ['Binyamin', 'me<br>Take Dovid out: to me.'], ['Tzvi Hirsch', 'I<br>I comes after and.'], 0, 'Take Dovid out: to <b>me</b>.', { c: ['Avrumi', 'myself<br>It is about me.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Rabbi Feldman read the note to Yehuda and I.</b>',
    opts: ['After to, use me: Yehuda and me.', 'Yehuda needs to come last.', 'Nothing is wrong with what he wrote.'], right: 0,
    why: 'Take Yehuda out: to <b>me</b>.', pay: 'Sharp!',
    fix: P(FIT, S('Rabbi Feldman read the note to Yehuda and ___.'), ['me', 'I', 'my'], 0, 'Take Yehuda out: to <b>me</b>.') },
  mixed: [
    P('What does the phrase tell?', S('We waited until morning.'), ['when', 'where', 'how'], 0, '<b>until morning</b> tells when.'),
    P(FIT, S('Dovid and ___ found the esrog.'), ['I', 'me', 'us'], 0, 'Take Dovid out: <b>I</b> found it.'),
    P('Which word is right?', S('This is the ___ box of all.'), ['biggest', 'bigger', 'most big'], 0, 'Of all: <b>biggest</b>.'),
    P('Which noun does the phrase tell about?', S('The box on the desk was silver.'), ['box', 'desk', 'silver'], 0, '<b>on the desk</b> tells which <b>box</b>.')
  ],
  check: [
    P(FIT, S('Rabbi Feldman walked with ___.'), ['them', 'they', 'their'], 0, 'After <b>with</b>: <b>them</b>.'),
    T('Mrs. Gold baked a cake for us.', ['us'], TP, 'After <b>for</b>: <b>us</b>.'),
    W('Who is right?', S('The prize went to Avrumi and ___.'), ['Tzvi Hirsch', 'me<br>Take Avrumi out: to me.'], ['Yehuda', 'I<br>I is more polite.'], 0, 'Take Avrumi out: to <b>me</b>.', { c: ['Binyamin', 'mine<br>The prize is mine.'] }),
    B('Rabbi Feldman read the note with Yehuda and me.', 'Fix it. Build it.', 'Take Yehuda out: with <b>me</b>.', ['I'], { show: S('Rabbi Feldman read the note with Yehuda and I.') }),
    P(FIT, S('The secret stays between Dovid and ___.'), ['me', 'I', 'my'], 0, 'After <b>between</b>: <b>me</b>.'),
    So('Which word can come after with?', ['after with', 'not after with'], [['them', 0], ['us', 0], ['him', 0], ['they', 1], ['we', 1], ['he', 1]], 'After with: <b>them, us, him</b>.'),
    P(FIT, S('Abba made a sukkah lamp for Binyamin and ___.'), ['me', 'I', 'my'], 0, 'Take Binyamin out: for <b>me</b>.'),
    T('The boys gave the esrog to him.', ['him'], TP, 'After <b>to</b>: <b>him</b>.'),
    P('Which one is right?', '', ['Rabbi Feldman smiled at Dovid and me.', 'Rabbi Feldman smiled at Dovid and I.', 'Rabbi Feldman smiled at I and Dovid.'], 0, 'Take Dovid out: at <b>me</b>.'),
    B('The letter came to Binyamin and him.', 'Fix it. Build it.', 'After to: <b>him</b>.', ['he'], { show: S('The letter came to Binyamin and he.') }),
    P(FIT, S('Rabbi Feldman sat with Avrumi and ___.'), ['us', 'we', 'our'], 0, 'Take Avrumi out: with <b>us</b>.'),
    P(FIT, S('Yehuda read the note to ___.'), ['them', 'they', 'theirs'], 0, 'After <b>to</b>: <b>them</b>.')
  ],
  done: { say: 'I can use me after with, to, for!', pic: '/pics/core-c45-b1-ch10.webp', alt: 'A boy shows a homemade wind alarm to Rabbi Feldman and the boys in a sukkah',
    made: 'Dovid\'s thank-you note', home: 'Say: "This is for you and me."' }
});
