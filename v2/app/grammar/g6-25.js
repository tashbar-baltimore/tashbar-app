/* v2/app/grammar/g6-25.js: Grammar Level 6, Lesson 25: Pronouns as objects of prepositions (GRAM.L06.25). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note: the
   sentences carry the season and the parsha (Vayigash: wagons for Yaakov, clothes for Binyamin; the Chanukah party).
   Story: The Winter Newsletter.
   The rules taught, each checked against words that could break it:
   - After a preposition, use an object pronoun: me, him, us, them (never I, he, we, they).
   - Two objects: cover the other one (with Ezra and me: with me).
   - Between you and me; with us boys (cover boys: with us).
   - The subject forms stay right as subjects (Dov and I lit the menorah): a few blanks are subjects, so a boy must look.
   - Breakers: than I / than me (books differ): never; 'for myself' (right when I is the doer): never offered; her (this is a boys'
     school story): not used; every "X and me" build has the other order in alt; a pronoun blank says who it means (Ezra helped.
     Abba made latkes for Dov and ___.).
   TWO-RIGHT TEST: every blank checked with each choice; every choice right somewhere (MISTAKES 47). Who's right?: Yehuda right in
   Together, Avrumi in the check.
   Builds on: Level 6, Lesson 24 (prepositional phrases). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?', FIXP = 'Fix the pronoun. Build it.', TPH = 'Tap the prepositional phrase.';
var RIGHT = 'Tap every one that is right.';
var ME = ['me', 'I', 'we'], HIM = ['him', 'he', 'we'], THEM = ['them', 'they', 'I'], US = ['us', 'we', 'I'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-25', code: 'GRAM.L06.25', per: 5, shufPicks: true,
  skill: 'I can use pronouns after prepositions.',
  builds: 'Level 6, Lesson 24: prepositional phrases',
  game: { game: 'switch-yard', skill: 'GRAM.L06.25' },
  alt: { 'Rabbi Gold gave prizes to Ezra and me.': ['Rabbi Gold gave prizes to me and Ezra.'], 'Sit between Dov and me.': ['Sit between me and Dov.'],
    'This is between you and me.': ['This is between me and you.'], 'You sat with Ezra and me.': ['You sat with me and Ezra.'],
    'You told stories to Menachem and him.': ['You told stories to him and Menachem.'], 'It was fun for us and them.': ['It was fun for them and us.'],
    'Abba bought sufganiyos for Dov and me.': ['Abba bought sufganiyos for me and Dov.'], 'Rabbi Gold sat with Akiva and me.': ['Rabbi Gold sat with me and Akiva.'] },
  photos: [['/pics/lang-mech7-choir-concert.webp', 'A boys\' choir sings at a school Chanukah concert by a lit menorah'], ['/pics/lang-mech-bubby-letter.webp', 'A boy smiles as he opens a letter at the kitchen table']],
  hook: { label: 'I or me', title: 'I or <em>me</em>?',
    pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys\' choir sings at a school Chanukah concert by a lit menorah',
    pair: [{ text: 'Rabbi Gold gave prizes to Ezra and <b>I</b>.' }, { text: 'Rabbi Gold gave prizes to Ezra and <b>me</b>.' }],
    point: 'Cover Ezra: gave prizes to I? No. To <b>me</b>.',
    lines: ['Rabbi Gold gave prizes to Ezra and I.', 'Rabbi Gold gave prizes to Ezra and me.'] },
  hookb: P(FIT, '<b>Yaakov was old. Yosef sent wagons for ___.</b>', HIM, 0, 'For is a preposition: <b>him</b>.', { pay: 'Him!' }),
  warm: [
    T('Yosef lived in Egypt.', ['in', 'Egypt'], TPH, '<b>In Egypt</b>: the preposition and its object.'),
    P('Which word is the preposition?', S('Yosef sat on the throne.'), ['on', 'sat', 'throne'], 0, '<b>On</b> links sat to the throne.')
  ],
  teach: [
    { label: 'after a preposition', title: 'After a <em>preposition</em>', text: 'Yosef sent wagons for him.',
      steps: [['<b>For</b> is a preposition.', [3], 'hA'], ['Its object is a pronoun: <b>him</b>.', [4], 'hB']],
      end: 'After a preposition use me, him, us, them. Never I, he, we, they.' },
    { label: 'cover the other', title: 'Cover the <em>other</em>', vs: 'Rabbi Gold sat with Akiva and I.', text: 'Rabbi Gold sat with Akiva and me.',
      steps: [['Cover <b>Akiva and</b>.', [4, 5], 'hA'], ['With me. So: <b>me</b>.', [3, 6], 'hB']],
      end: 'Two objects? Cover the other one and listen.' },
    { label: 'between', title: 'Between you and <em>me</em>', vs: 'This is between you and I.', text: 'This is between you and me.',
      steps: [['<b>Between</b> is a preposition.', [2], 'hA'], ['So: <b>me</b>, never I.', [5], 'hB']],
      end: 'Between you and me. With us boys. For him and me.' }
  ],
  we: [
    P(FIT, '<b>The rebbe gave a bracha to Akiva and ___.</b>', ME, 0, 'Cover Akiva: to <b>me</b>.', { hint: 'Cover Akiva and.' }),
    T('Yosef wept with them.', ['with', 'them'], TPH, '<b>With them</b>: them is the object.', { hint: 'Start at the preposition.' }),
    P(FIT, '<b>Menachem came early. Ezra and ___ swept the hall.</b>', ['he', 'him', 'them'], 0, 'Not after a preposition. Cover Ezra: <b>he</b> swept.', { hint: 'Is it after a preposition?' }),
    W('Who is right?', '<b>Rabbi Gold sat with Akiva and ___.</b> Which fits?', ['Avrumi', 'I. Akiva and I sounds polite.'], ['Yehuda', 'Me. Cover Akiva: sat with me.'], 1, 'Cover Akiva: with <b>me</b>.', { c: ['Binyamin', 'Myself. It sounds more polite.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: after a preposition', 'Level 2: two objects', 'Level 3: fix the pronoun'],
  L1: [
    P(FIT, '<b>Yosef hugged his brothers and wept with ___.</b>', THEM, 0, 'With is a preposition: <b>them</b>.'),
    P(FIT, '<b>The rebbe learned with ___ boys.</b>', US, 0, 'Cover boys: with <b>us</b>.'),
    P(FIT, '<b>Binyamin came. Yosef gave five sets of clothes to ___.</b>', HIM, 0, 'To is a preposition: <b>him</b>.'),
    T('Abba sat with us.', ['with', 'us'], TPH, '<b>With us</b>.'),
    P(FIT, '<b>Yosef was the ruler. The brothers bowed before ___.</b>', ['him', 'he', 'they'], 0, 'Before is a preposition: <b>him</b>.'),
    F(RIGHT, ['for him', 'for he', 'with them', 'with they'], ['for him', 'with them'], 'After a preposition: <b>him</b>, <b>them</b>.'),
    P(FIT, '<b>Yaakov sent his sons. He sent food with ___.</b>', THEM, 0, 'With is a preposition: <b>them</b>.')
  ],
  L2: [
    P(FIT, '<b>Sit between Dov and ___.</b>', ME, 0, 'Between is a preposition: <b>me</b>.'),
    P(FIT, '<b>Ezra helped. Abba made latkes for Dov and ___.</b>', HIM, 0, 'Cover Dov: for <b>him</b>.'),
    P(FIT, '<b>Then ___ boys sang a song.</b>', ['we', 'us', 'I'], 0, 'Not after a preposition. Cover boys: <b>we</b> sang.'),
    P(FIT, '<b>Dov and ___ lit the menorah.</b>', ['I', 'me', 'him'], 0, 'Not after a preposition. Cover Dov: <b>I</b> lit.'),
    P(FIT, '<b>The rebbe smiled at Akiva and ___.</b>', ME, 0, 'Cover Akiva: at <b>me</b>.'),
    F(RIGHT, ['with Ezra and me', 'with Ezra and I', 'between you and me', 'between you and I'], ['with Ezra and me', 'between you and me'], 'After with and between: <b>me</b>.'),
    P(FIT, '<b>The brothers came, and ___ bowed.</b>', ['they', 'them', 'him'], 0, 'Not after a preposition: <b>they</b> bowed.')
  ],
  L3: [
    B('Rabbi Gold gave prizes to Ezra and me.', FIXP, 'Cover Ezra: to <b>me</b>.', ['I'], { show: S('Rabbi Gold gave prizes to Ezra and I.') }),
    B('Sit between Dov and me.', FIXP, 'Between is a preposition: <b>me</b>.', ['I'], { show: S('Sit between Dov and I.') }),
    B('Yosef sent wagons for him.', FIXP, 'For is a preposition: <b>him</b>.', ['he'], { show: S('Yosef sent wagons for he.') }),
    B('The rebbe learned with us boys.', FIXP, 'Cover boys: with <b>us</b>.', ['we'], { show: S('The rebbe learned with we boys.') }),
    B('This is between you and me.', FIXP, 'Between is a preposition: <b>me</b>.', ['I'], { show: S('This is between you and I.') }),
    B('Abba sat with them.', FIXP, 'With is a preposition: <b>them</b>.', ['they'], { show: S('Abba sat with they.') })
  ],
  big: { label: 'Fix the thank-you note', pic: '/pics/lang-mech-bubby-letter.webp', alt: 'A boy smiles as he opens a letter at the kitchen table',
    lines: ['<b>Dov\'s thank-you note to the rebbe:</b>', 'Thank you for the Chanukah party. You sat with Ezra and I. You gave prizes to we boys. You told stories to Menachem and he. It was fun for us and they.'],
    steps: [
      B('You sat with Ezra and me.', FIXP, 'Cover Ezra: with <b>me</b>.', ['I'], { from: 'You sat with Ezra and I.', to: 'You sat with Ezra and me.' }),
      B('You gave prizes to us boys.', FIXP, 'Cover boys: to <b>us</b>.', ['we'], { from: 'You gave prizes to we boys.', to: 'You gave prizes to us boys.' }),
      B('You told stories to Menachem and him.', FIXP, 'Cover Menachem: to <b>him</b>.', ['he'], { from: 'You told stories to Menachem and he.', to: 'You told stories to Menachem and him.' }),
      B('It was fun for us and them.', FIXP, 'For is a preposition: <b>them</b>.', ['they'], { from: 'It was fun for us and they.', to: 'It was fun for us and them.' }),
      P('Which word in the note is a preposition?', '', ['with', 'party', 'stories'], 0, '<b>With</b> links sat to Ezra and me.')
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Abba bought sufganiyos for Dov and I.</b>',
    opts: ['For is a preposition. Use me.', 'Sufganiyos needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'Cover Dov: for me. <b>Abba bought sufganiyos for Dov and me.</b>', pay: 'Me!',
    fix: B('Abba bought sufganiyos for Dov and me.', 'Fix it. Build it.', 'Cover Dov: for <b>me</b>.', ['I']) },
  mixed: [
    T('Yosef spoke to his brothers.', ['to'], 'Tap the preposition.', '<b>To</b> links spoke to his brothers.'),
    P(FIT, '<b>The brothers didn\'t have ___ food.</b>', ['any', 'no', 'none'], 0, 'Didn\'t is the no: <b>any</b>.'),
    P(FIT, '<b>Yosef answered ___.</b>', ['well', 'good', 'bad'], 0, 'Answered is an action: <b>well</b>.'),
    P(FIT, '<b>Zeidy sat between Dov and ___.</b>', ME, 0, 'Between is a preposition: <b>me</b>.')
  ],
  check: [
    P(FIT, '<b>Rabbi Gold handed the menorah to Ezra and ___.</b>', ME, 0, 'Cover Ezra: to <b>me</b>.'),
    T('Yosef cried with them.', ['with', 'them'], TPH, '<b>With them</b>.'),
    P(FIT, '<b>Binyamin was young. Yaakov worried about ___.</b>', HIM, 0, 'About is a preposition: <b>him</b>.'),
    B('Abba learned with us boys.', FIXP, 'Cover boys: with <b>us</b>.', ['we'], { show: S('Abba learned with we boys.') }),
    P(FIT, '<b>Akiva and ___ set up the chairs.</b>', ['I', 'me', 'him'], 0, 'Not after a preposition. Cover Akiva: <b>I</b> set up.'),
    F(RIGHT, ['to Dov and me', 'to Dov and I', 'for him', 'for he'], ['to Dov and me', 'for him'], 'After to and for: <b>me</b>, <b>him</b>.'),
    P(FIT, '<b>The brothers were hungry. Yosef sent food to ___.</b>', THEM, 0, 'To is a preposition: <b>them</b>.'),
    W('Who is right?', '<b>Split the cake between you and ___.</b> Which fits?', ['Avrumi', 'Me. Between takes an object.'], ['Yehuda', 'I. You and I sounds right.'], 0, 'Between is a preposition: <b>me</b>.', { c: ['Binyamin', 'Mine. The cake is mine.'] }),
    P(FIT, '<b>Ezra brought cocoa for ___ boys.</b>', US, 0, 'Cover boys: for <b>us</b>.'),
    B('Rabbi Gold sat with Akiva and me.', FIXP, 'Cover Akiva: with <b>me</b>.', ['I'], { show: S('Rabbi Gold sat with Akiva and I.') }),
    P(FIT, '<b>The latkes are for you and ___.</b>', ME, 0, 'For is a preposition: <b>me</b>.'),
    T('Please sit near me.', ['near', 'me'], TPH, '<b>Near me</b>.')
  ],
  done: { say: 'I can use pronouns after prepositions!', pic: '/pics/lang-mech-bubby-letter.webp', alt: 'A boy smiles as he opens a letter at the kitchen table',
    made: 'Dov\'s thank-you note, fixed', home: 'Write who sat with you at the party, with me.' }
});
