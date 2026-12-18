/* v2/app/grammar/g6-14.js: Grammar Level 6, Lesson 14: Pronouns and antecedents, agreement (GRAM.L06.14). Seat 3L4.
   SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule). Story: The Winter Newsletter
   (the sled day).
   The rules taught, each checked against words that could break it:
   - The antecedent is the word a pronoun stands for. One boy: he, him, his. More than one: they, them, their. One thing: it, its.
   - Breakers left out: everyone, each, anybody ... their (Lesson 16); group nouns (the choir: its or their, both said); she and
     her. An owner blank without a pin takes another owner ('The boys hung up his coats': some other boy's): every owner blank
     says 'own' (MISTAKES 64). A pronoun with two nouns it could stand for: never asked ('Akiva thanked Zeidy because he ...').
   TWO-RIGHT TEST: every 'What does the bold word stand for?' has one noun that makes sense; every 'Which word fits?' offers one
   pronoun of the right number and kind and two that are not (his/its with boys; it/him with cookies); each fix build offers only
   the wrong pronoun as the extra tile. Who's right?: Binyamin right in Together, Yehuda in the check (MISTAKES 85).
   Builds on: Level 6, Lesson 13 (subject and object pronouns). Engine: gr-unit.js (C.per 5). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?';
var ANTQ = 'What does the bold word stand for?';
var TAPA = 'Tap the pronoun and its antecedent.';
var FIXA = 'Fix the pronoun. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-14', code: 'GRAM.L06.14', per: 5, shufPicks: true,
  skill: 'I can match a pronoun to its antecedent.',
  builds: 'Level 6, Lesson 13: subject and object pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L06.14' },
  alt: { 'Akiva and Ezra brought their own sleds.': ['Ezra and Akiva brought their own sleds.'] },
  photos: [['/pics/core-c45-p-snow.webp', 'A quiet snowy street of rowhouses while a father shovels'], ['/pics/lang-mech7-coat-rack.webp', 'A boy holds up a warm coat from the rack']],
  hook: { label: 'Antecedents', title: 'His or <em>their</em>?',
    pic: '/pics/lang-mech7-coat-rack.webp', alt: 'A boy holds up a warm coat from the rack',
    pair: [{ text: 'The boys hung up <b>his</b> own coats.' }, { text: 'The boys hung up <b>their</b> own coats.' }],
    point: '<b>Boys</b> is more than one, so the pronoun is <b>their</b>.',
    lines: ['The boys hung up his own coats.', 'The boys hung up their own coats.'] },
  hookb: P(FIT, '<b>Ezra folded ___ own scarf.</b>', ['his', 'their', 'its'], 0, 'Ezra is one boy: <b>his</b>.', { pay: 'His!' }),
  warm: [
    P('Which word fits?', '<b>Akiva and ___ painted the sign.</b>', ['me', 'us', 'I'], 2, 'Cover Akiva: <b>I</b> painted the sign.'),
    P('Which word is an object pronoun?', '<b>They gave him a pen.</b>', ['They', 'him', 'pen'], 1, 'Gave a pen to whom? <b>Him</b>.')
  ],
  teach: [
    { label: 'antecedent', title: 'The <em>antecedent</em>', text: 'Ezra lost his pen.',
      steps: [['<b>His</b> is a pronoun.', [2], 'hA'], ['It stands for <b>Ezra</b>. Ezra is the antecedent.', [0], 'hB']],
      end: 'The antecedent is the word a pronoun stands for.' },
    { label: 'one or more', title: 'One or <em>more</em>', vs: 'The boys lost his own pens.', text: 'The boys lost their own pens.',
      steps: [['<b>Boys</b> is more than one.', [1], 'hA'], ['So the pronoun is <b>their</b>.', [3], 'hB']],
      end: 'One boy: he, him, his. More than one: they, them, their.' },
    { label: 'things', title: 'A <em>thing</em>', text: 'The box lost its lid.',
      steps: [['<b>Box</b> is one thing.', [1], 'hA'], ['One thing takes <b>it</b> or <b>its</b>.', [3], 'hB']],
      end: 'One thing: it, its. There is no apostrophe in its.' }
  ],
  we: [
    P(ANTQ, 'Akiva fixed the sign, and Rabbi Rosen hung <b>it</b>.', ['Akiva', 'sign', 'Rosen'], 1, 'Hung what? The <b>sign</b>: one thing, <b>it</b>.', { hint: 'Which word could be hung up?' }),
    P(FIT, '<b>The fathers brought ___ own chairs.</b>', ['his', 'their', 'its'], 1, 'Fathers is more than one: <b>their</b>.', { hint: 'One father, or more than one?' }),
    T('Menachem lost his camera.', ['Menachem', 'his'], TAPA, '<b>His</b> stands for <b>Menachem</b>.', { hint: 'Find the pronoun first.' }),
    W('Who is right?', '<b>The boys packed ___ own lunches.</b> Which fits?', ['Avrumi', 'His. Each boy packs one lunch.'], ['Yehuda', 'Its. A lunch is a thing.'], 2, '<b>Boys</b> is more than one: <b>their</b>.', { c: ['Binyamin', 'Their. Boys is more than one.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: find the antecedent', 'Level 2: pick the pronoun', 'Level 3: fix it'],
  L1: [
    P(ANTQ, 'The boys cleaned the hall, and <b>they</b> went home.', ['boys', 'hall', 'home'], 0, 'Who went home? The <b>boys</b>.'),
    P(ANTQ, 'Zeidy smiled when the boys thanked <b>him</b>.', ['Zeidy', 'boys', 'thanked'], 0, 'Thanked whom? One man: <b>Zeidy</b>.'),
    P(ANTQ, 'Ezra read the list and put <b>it</b> away.', ['Ezra', 'away', 'list'], 2, 'Put what away? The <b>list</b>.'),
    T('Yisroel brought his sled.', ['Yisroel', 'his'], TAPA, '<b>His</b> stands for <b>Yisroel</b>.'),
    P(ANTQ, 'The snow fell, and <b>it</b> covered the cars.', ['cars', 'snow', 'fell'], 1, 'What covered the cars? The <b>snow</b>.'),
    T('The boys wore their new coats.', ['boys', 'their'], TAPA, '<b>Their</b> stands for the <b>boys</b>.'),
    P(ANTQ, 'Menachem took pictures and showed <b>them</b> to Abba.', ['Menachem', 'pictures', 'Abba'], 1, 'Showed what? The <b>pictures</b>.')
  ],
  L2: [
    P(FIT, '<b>Akiva packed ___ own bag.</b>', ['his', 'their', 'its'], 0, 'Akiva is one boy: <b>his</b>.'),
    P(FIT, '<b>The boys shoveled ___ own paths.</b>', ['his', 'its', 'their'], 2, 'Boys is more than one: <b>their</b>.'),
    P(FIT, '<b>The tree lost all ___ leaves.</b>', ['his', 'its', 'their'], 1, 'A tree is one thing: <b>its</b>.'),
    P(FIT, '<b>The boys were cold, so ___ all went inside.</b>', ['them', 'he', 'they'], 2, 'The boys do the going: <b>they</b>.'),
    P(FIT, '<b>The coats are wet. Please hang ___ up.</b>', ['it', 'they', 'them'], 2, 'Coats is more than one: <b>them</b>.'),
    P(FIT, '<b>The sign fell, so Akiva fixed ___.</b>', ['them', 'it', 'him'], 1, 'One sign: <b>it</b>.'),
    P(FIT, '<b>The cookies were warm, so we ate ___ fast.</b>', ['it', 'them', 'they'], 1, 'Cookies is more than one: <b>them</b>.')
  ],
  L3: [
    B('The boys hung up their own coats.', FIXA, 'Boys is more than one: <b>their</b>.', ['his'], { show: S('The boys hung up his own coats.') }),
    B('Ezra packed his own lunch.', FIXA, 'Ezra is one boy: <b>his</b>.', ['their'], { show: S('Ezra packed their own lunch.') }),
    B('The box lost its lid.', FIXA, 'One thing: <b>its</b>.', ['their'], { show: S('The box lost their lid.') }),
    B('The latkes were hot, so we ate them slowly.', FIXA, 'Latkes is more than one: <b>them</b>.', ['it'], { show: S('The latkes were hot, so we ate it slowly.') }),
    B('Akiva and Ezra brought their own sleds.', FIXA, 'Two boys: <b>their</b>.', ['his'], { show: S('Akiva and Ezra brought his own sleds.') }),
    B('The sign is wet, so we will dry it.', FIXA, 'One sign: <b>it</b>.', ['them'], { show: S('The sign is wet, so we will dry them.') })
  ],
  big: { label: 'Fix the sled day report', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    lines: ['<b>Menachem\'s sled day report:</b>', 'The boys brought his own sleds. The hill was icy, and they slid down them fast. Ezra lost their own hat. The fathers came, and Zeidy gave it cocoa.'],
    steps: [
      B('The boys brought their own sleds.', FIXA, 'Boys is more than one: <b>their</b>.', ['his'], { from: 'The boys brought his own sleds.', to: 'The boys brought their own sleds.' }),
      B('The hill was icy, and they slid down it fast.', FIXA, 'One hill: <b>it</b>.', ['them'], { from: 'The hill was icy, and they slid down them fast.', to: 'The hill was icy, and they slid down it fast.' }),
      B('Ezra lost his own hat.', FIXA, 'Ezra is one boy: <b>his</b>.', ['their'], { from: 'Ezra lost their own hat.', to: 'Ezra lost his own hat.' }),
      B('The fathers came, and Zeidy gave them cocoa.', FIXA, 'Fathers is more than one: <b>them</b>.', ['it'], { from: 'The fathers came, and Zeidy gave it cocoa.', to: 'The fathers came, and Zeidy gave them cocoa.' }),
      T('The fathers came, and Zeidy gave them cocoa.', ['fathers', 'them'], TAPA, '<b>Them</b> stands for the <b>fathers</b>.')
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>The boys wiped his own boots.</b>',
    opts: ['Boys is more than one. Use their.', 'It needs a comma after boys.', 'Nothing is wrong with it.'], right: 0,
    why: '<b>Boys</b> is more than one: <b>The boys wiped their own boots.</b>', pay: 'Their!',
    fix: B('The boys wiped their own boots.', 'Fix it. Build it.', 'Boys is more than one: <b>their</b>.', ['his']) },
  mixed: [
    P('Which word fits?', '<b>Ezra and ___ carried the chairs.</b>', ['him', 'he', 'them'], 1, 'Cover Ezra: <b>he</b> carried the chairs.'),
    P('Which word fits?', '<b>Please ___ the box on the shelf.</b>', ['sit', 'set', 'lie'], 1, 'Set what? <b>The box</b>.'),
    P('Which words fit?', '<b>At noon yesterday, we ___ the hall.</b>', ['are cleaning', 'were cleaning', 'will be cleaning'], 1, '<b>Yesterday</b> is past: <b>were cleaning</b>.'),
    P(FIT, '<b>The boys finished ___ own posters.</b>', ['his', 'their', 'its'], 1, 'Boys is more than one: <b>their</b>.')
  ],
  check: [
    P(ANTQ, 'Yisroel wrote Zeidy a note and mailed <b>it</b>.', ['Yisroel', 'note', 'Zeidy'], 1, 'Mailed what? The <b>note</b>.'),
    P(FIT, '<b>The boys lost ___ own mittens.</b>', ['their', 'his', 'its'], 0, 'Boys is more than one: <b>their</b>.'),
    P(FIT, '<b>The clock lost one of ___ hands.</b>', ['their', 'its', 'his'], 1, 'A clock is one thing: <b>its</b>.'),
    T('Yisroel lost his scarf.', ['Yisroel', 'his'], TAPA, '<b>His</b> stands for <b>Yisroel</b>.'),
    B('The fathers parked their own cars.', FIXA, 'Fathers is more than one: <b>their</b>.', ['his'], { show: S('The fathers parked his own cars.') }),
    P(ANTQ, 'The cocoa was hot, so Rabbi Rosen let <b>it</b> cool.', ['cocoa', 'Rosen', 'cool'], 0, 'What cooled? The <b>cocoa</b>.'),
    P(FIT, '<b>The muffins are fresh. Try ___.</b>', ['they', 'them', 'it'], 1, 'Muffins is more than one: <b>them</b>.'),
    W('Who is right?', '<b>Akiva and Ezra cleaned ___ own desks.</b> Which fits?', ['Avrumi', 'His. Akiva comes first.'], ['Yehuda', 'Their. Two boys own them.'], 1, 'Akiva and Ezra are two boys: <b>their</b>.', { c: ['Binyamin', 'Its. A desk is a thing.'] }),
    B('Menachem fixed his own camera.', FIXA, 'Menachem is one boy: <b>his</b>.', ['their'], { show: S('Menachem fixed their own camera.') }),
    P(FIT, '<b>Zeidy waved, so we waved back at ___.</b>', ['them', 'it', 'him'], 2, 'Zeidy is one man: <b>him</b>.'),
    T('The boys sang their song.', ['boys', 'their'], TAPA, '<b>Their</b> stands for the <b>boys</b>.'),
    P(FIT, '<b>Ezra shoveled ___ own steps.</b>', ['their', 'its', 'his'], 2, 'Ezra is one boy: <b>his</b>.')
  ],
  done: { say: 'I can match a pronoun to its antecedent!', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    made: 'Menachem\'s sled day report, fixed', home: 'Say a sentence about your family with their.' }
});
