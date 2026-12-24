/* v2/app/grammar/g6-17.js: Grammar Level 6, Lesson 17: Reflexive and intensive pronouns (GRAM.L06.17). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the rainy book sale).
   The rules taught, each checked against words that could break it:
   - The -self words: myself, yourself, himself, itself, ourselves, yourselves, themselves.
   - Reflexive: points back to the doer; you need it (Ezra hurt himself). Intensive: adds punch; take it out and the sentence still
     works (Ezra himself carried the books).
   - A -self word points back to the same person named before it: never the subject (Akiva and I, not myself), never for someone
     else (Rabbi Gold thanked Ezra and me).
   - Breakers: hisself, theirselves (not words: only in a line to fix, never a choice, MISTAKES 69); a pet (the cat cleaned
     himself/itself: both used): never a pet, only things (the lamp, the heater); 'made me a sandwich' (said both ways): never
     asked; 'him' as a decoy where him could mean another boy (Ezra hurt him): never.
   TWO-RIGHT TEST: every blank checked with each choice; every choice right somewhere in the lesson; every build checked for other
   orders (I and Akiva; an intensive at the end: The boys carried every box themselves; We ourselves fixed it): those are in alt.
   Who's right?: Binyamin right in Together, Yehuda in the check.
   Builds on: Level 6, Lesson 16 (indefinite pronouns and agreement). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?';
var FIXP = 'Fix the pronoun. Build it.';
var TRP = 'Tap the reflexive pronoun.', TIN = 'Tap the intensive pronoun.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-17', code: 'GRAM.L06.17', per: 5, shufPicks: true,
  skill: 'I can use reflexive and intensive pronouns.',
  builds: 'Level 6, Lesson 16: indefinite pronouns and agreement',
  game: { game: 'switch-yard', skill: 'GRAM.L06.17' },
  alt: { 'Akiva and I carried the tables.': ['I and Akiva carried the tables.'], 'Rabbi Gold thanked Ezra and me.': ['Rabbi Gold thanked me and Ezra.'],
    'We fixed it ourselves.': ['We ourselves fixed it.'], 'Akiva and I ran the sale.': ['I and Akiva ran the sale.'],
    'The boys themselves carried every box.': ['The boys carried every box themselves.'], 'Rabbi Gold thanked Akiva and me.': ['Rabbi Gold thanked me and Akiva.'],
    'Ezra and I packed the books.': ['I and Ezra packed the books.'] },
  notRight: {   /* REV-GR6A 2026-12-22: these say a different thing (he did it alone), not who it was for */
    'I wrote a note myself.': 'intensive: he wrote it alone; the line says he wrote it for himself',
    'The boys made a snack themselves.': 'intensive: they made it alone; the line says they made it for themselves' },
  photos: [['/pics/lang-use7-rain-hall.webp', 'Boys carry boxes of books into a hall at a rainy book sale'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy writes at the newsletter desk']],
  hook: { label: 'I or myself', title: 'I or <em>myself</em>?',
    pic: '/pics/lang-use7-rain-hall.webp', alt: 'Boys carry boxes of books into a hall at a rainy book sale',
    pair: [{ text: 'Akiva and <b>myself</b> carried the books.' }, { text: 'Akiva and <b>I</b> carried the books.' }],
    point: 'Cover Akiva: myself carried? No. <b>I</b> carried the books.',
    lines: ['Akiva and myself carried the books.', 'Akiva and I carried the books.'] },
  hookb: P(FIT, '<b>Ezra hurt ___ on the box.</b>', ['himself', 'themselves', 'myself'], 0, 'Ezra did it to Ezra: <b>himself</b>.', { pay: 'Himself!' }),
  warm: [
    T('Several of the books got wet.', ['Several'], 'Tap the indefinite pronoun.', '<b>Several</b> is the subject. It means more than one.'),
    F('Tap every pronoun that means one.', ['everyone', 'many', 'each', 'few'], ['everyone', 'each'], '<b>Everyone</b> and <b>each</b> mean one.')
  ],
  teach: [
    { label: 'reflexive', title: 'Back to the <em>doer</em>', text: 'Ezra hurt himself.',
      steps: [['Ezra did it to Ezra.', [0, 2], 'hA'], ['<b>Himself</b> is reflexive. You need it.', [2], 'hB']],
      end: 'The -self words: myself, yourself, himself, itself, ourselves, yourselves, themselves.' },
    { label: 'intensive', title: 'Extra <em>punch</em>', text: 'Ezra himself carried the books.',
      steps: [['<b>Himself</b> adds punch.', [1], 'hA'], ['Take it out: Ezra carried the books. Still works.', [0, 2, 3, 4], 'hB']],
      end: 'Intensive: you can take it out. Reflexive: you cannot.' },
    { label: 'same person', title: 'The same <em>person</em>', vs: 'Akiva and myself carried it.', text: 'Akiva and I carried it.',
      steps: [['Cover Akiva: <b>I</b> carried it.', [2, 3], 'hA'], ['<b>Myself</b> needs an I before it. There is none. So: <b>I</b>.', [2], 'hB']],
      end: 'A -self word points back to the same person named before it.' }
  ],
  we: [
    P(FIT, '<b>The boys dried ___ off.</b>', ['themselves', 'himself', 'ourselves'], 0, 'The boys did it to the boys: <b>themselves</b>.', { hint: 'One boy, or more than one?' }),
    T('Ezra himself stacked every book.', ['himself'], TIN, 'Take it out: Ezra stacked every book. Still works.', { hint: 'Which word can you take out?' }),
    P(FIT, '<b>Rabbi Gold thanked Akiva and ___.</b>', ['me', 'myself', 'I'], 0, 'Cover Akiva: Rabbi Gold thanked <b>me</b>.', { hint: 'Cover Akiva.' }),
    W('Who is right?', '<b>Ezra and ___ packed the books.</b> Which fits?', ['Binyamin', 'I. Cover Ezra: I packed the books.'], ['Avrumi', 'Myself. It sounds more polite.'], 0, 'Cover Ezra: <b>I</b> packed the books.', { c: ['Yehuda', 'Me. Me and Ezra sounds right.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: reflexive pronouns', 'Level 2: reflexive or intensive', 'Level 3: fix the pronoun'],
  L1: [
    P(FIT, '<b>I asked ___ a hard question.</b>', ['myself', 'me', 'I'], 0, 'I asked, and I got asked: <b>myself</b>.'),
    P(FIT, '<b>We taught ___ the new song.</b>', ['ourselves', 'themselves', 'himself'], 0, 'We did it to us: <b>ourselves</b>.'),
    P(FIT, '<b>The lamp turned ___ off.</b>', ['itself', 'himself', 'themselves'], 0, 'One thing: <b>itself</b>.'),
    T('Yisroel wrote himself a note.', ['himself'], TRP, 'Yisroel wrote it for Yisroel: <b>himself</b>.'),
    P(FIT, '<b>Did you hurt ___, Ezra?</b>', ['yourself', 'yourselves', 'himself'], 0, 'One boy, Ezra: <b>yourself</b>.'),
    P(FIT, '<b>Boys, help ___ to cake.</b>', ['yourself', 'yourselves', 'themselves'], 1, 'More than one boy: <b>yourselves</b>.'),
    F('Tap every -self word.', ['himself', 'him', 'ourselves', 'our'], ['himself', 'ourselves'], '<b>Himself</b> and <b>ourselves</b> end in -self or -selves.')
  ],
  L2: [
    T('The boys themselves built the shelf.', ['themselves'], TIN, 'Take it out: The boys built the shelf. Still works.'),
    T('Akiva taught himself to knit.', ['himself'], TRP, 'Take it out: Akiva taught to knit? No. You need it.'),
    F('Tap every sentence with an intensive pronoun.', ['I myself saw it.', 'Ezra hurt himself.', 'We ourselves cleaned up.', 'They helped themselves.'], ['I myself saw it.', 'We ourselves cleaned up.'], 'Take out <b>myself</b> and <b>ourselves</b>: the sentences still work.'),
    P(FIT, '<b>Menachem ___ wrote the article.</b>', ['himself', 'themselves', 'myself'], 0, 'One boy, Menachem: <b>himself</b>. It adds punch.'),
    F('Tap every sentence with a reflexive pronoun.', ['Ezra cut himself.', 'Ezra himself cut it.', 'The boys hid themselves.', 'The boys themselves hid it.'], ['Ezra cut himself.', 'The boys hid themselves.'], 'Take out <b>himself</b> or <b>themselves</b> there, and the sentence breaks.'),
    P(FIT, '<b>Ezra and ___ sorted the books.</b>', ['I', 'myself', 'me'], 0, 'Cover Ezra: <b>I</b> sorted the books.'),
    P(FIT, '<b>Zeidy gave the books to Ezra and ___.</b>', ['me', 'myself', 'I'], 0, 'Cover Ezra: gave the books to <b>me</b>.')
  ],
  L3: [
    B('Akiva and I carried the tables.', FIXP, 'Cover Akiva: <b>I</b> carried.', ['myself'], { show: S('Akiva and myself carried the tables.') }),
    B('The boys warmed themselves.', FIXP, 'Theirselves is not a word: <b>themselves</b>.', ['himself'], { show: S('The boys warmed theirselves.') }),
    B('Rabbi Gold thanked Ezra and me.', FIXP, 'Cover Ezra: thanked <b>me</b>.', ['myself'], { show: S('Rabbi Gold thanked Ezra and myself.') }),
    B('Ezra hurt himself.', FIXP, 'Hisself is not a word: <b>himself</b>.', ['themselves'], { show: S('Ezra hurt hisself.') }),
    B('We fixed it ourselves.', FIXP, 'We did it: <b>ourselves</b>.', ['themselves'], { show: S('We fixed it themselves.') }),
    B('Ezra, did you hurt yourself?', FIXP, 'One boy: <b>yourself</b>.', ['yourselves'], { show: S('Ezra, did you hurt yourselves?') })
  ],
  big: { label: 'Fix the book sale note', pic: '/pics/lang-use7-rain-hall.webp', alt: 'Boys carry boxes of books into a hall at a rainy book sale',
    lines: ['<b>Ezra\'s book sale note:</b>', 'Akiva and myself ran the sale. The boys theirselves carried every box. Rabbi Gold thanked Akiva and myself. We were proud of us.'],
    steps: [
      B('Akiva and I ran the sale.', FIXP, 'Cover Akiva: <b>I</b> ran the sale.', ['myself'], { from: 'Akiva and myself ran the sale.', to: 'Akiva and I ran the sale.' }),
      B('The boys themselves carried every box.', FIXP, 'Theirselves is not a word: <b>themselves</b>.', ['himself'], { from: 'The boys theirselves carried every box.', to: 'The boys themselves carried every box.' }),
      B('Rabbi Gold thanked Akiva and me.', FIXP, 'Cover Akiva: thanked <b>me</b>.', ['myself'], { from: 'Rabbi Gold thanked Akiva and myself.', to: 'Rabbi Gold thanked Akiva and me.' }),
      B('We were proud of ourselves.', FIXP, 'We, then back to us: <b>ourselves</b>.', ['us'], { from: 'We were proud of us.', to: 'We were proud of ourselves.' }),
      P('Which word can you take out?', '', ['themselves', 'ourselves', 'sale'], 0, 'The boys carried every box. Still works: <b>themselves</b> is intensive.')
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>The boys made theirselves a snack.</b>',
    opts: ['Theirselves is not a word. Use themselves.', 'Snack needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'The boys did it for the boys: <b>The boys made themselves a snack.</b>', pay: 'Themselves!',
    fix: B('The boys made themselves a snack.', 'Fix it. Build it.', 'More than one boy: <b>themselves</b>.', ['himself']) },
  mixed: [
    P(FIT, '<b>Look, ___ raining!</b>', ['it\'s', 'its', 'itself'], 0, 'Say the long way: <b>it is</b> raining.'),
    P(FIT, '<b>The shelf lost ___ top.</b>', ['its', 'it\'s', 'itself'], 0, 'It is top? No. Whose top: <b>its</b>.'),
    T('Each of the boys has a box.', ['Each'], 'Tap the indefinite pronoun.', 'Cover of the boys: <b>Each</b> has a box.'),
    P(FIT, '<b>Akiva taught ___ to knit.</b>', ['himself', 'themselves', 'ourselves'], 0, 'Akiva taught Akiva: <b>himself</b>.')
  ],
  check: [
    P(FIT, '<b>Yisroel cut ___ on the paper.</b>', ['himself', 'themselves', 'myself'], 0, 'Yisroel did it to Yisroel: <b>himself</b>.'),
    T('I myself checked every price.', ['myself'], TIN, 'Take it out: I checked every price. Still works.'),
    P(FIT, '<b>Ezra and ___ swept the hall.</b>', ['I', 'me', 'myself'], 0, 'Cover Ezra: <b>I</b> swept the hall.'),
    B('The boys helped themselves.', FIXP, 'Theirselves is not a word: <b>themselves</b>.', ['himself'], { show: S('The boys helped theirselves.') }),
    P(FIT, '<b>Boys, wash ___ before lunch.</b>', ['yourselves', 'yourself', 'themselves'], 0, 'More than one boy: <b>yourselves</b>.'),
    F('Tap every sentence with a reflexive pronoun.', ['Akiva fed himself.', 'Akiva himself fed it.', 'We saw ourselves.', 'We ourselves saw it.'], ['Akiva fed himself.', 'We saw ourselves.'], 'Take those out and the sentence breaks.'),
    P(FIT, '<b>Zeidy drove Ezra and ___ home.</b>', ['me', 'myself', 'I'], 0, 'Cover Ezra: Zeidy drove <b>me</b> home.'),
    W('Who is right?', '<b>The boys made the sign ___.</b> Which fits?', ['Avrumi', 'Ourselves. We all helped.'], ['Yehuda', 'Themselves. Boys means more than one.'], 1, 'The boys, more than one: <b>themselves</b>.', { c: ['Binyamin', 'Himself. Each boy made it.'] }),
    B('Ezra and I packed the books.', FIXP, 'Cover Ezra: <b>I</b> packed.', ['myself'], { show: S('Ezra and myself packed the books.') }),
    P(FIT, '<b>The heater turned ___ on.</b>', ['itself', 'himself', 'themselves'], 0, 'One thing: <b>itself</b>.'),
    T('Menachem himself took the pictures.', ['himself'], TIN, 'Take it out: Menachem took the pictures. Still works.'),
    B('I wrote myself a note.', FIXP, 'I wrote it for me: <b>myself</b>.', ['me'], { show: S('I wrote me a note.') })
  ],
  done: { say: 'I can use reflexive and intensive pronouns!', pic: '/pics/lang-use7-rain-hall.webp', alt: 'Boys carry boxes of books into a hall at a rainy book sale',
    made: 'Ezra\'s book sale note, fixed', home: 'Write one reflexive and one intensive sentence.' }
});
