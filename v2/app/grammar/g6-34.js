/* v2/app/grammar/g6-34.js: Grammar Level 6, Lesson 34: Agreement with indefinite pronouns and inverted sentences (GRAM.L06.34).
   Seat 3L4. SOURCE: skill and order from her Grade 6 grammar book (Glencoe order). Our own sentences (her rule); her Canva note:
   the sentences carry the season and the parsha (Vayechi: each of the sons gets a bracha; the wagons from Egypt; a snow day in
   Teves). Story: the snow day news.
   The rules taught, each checked against words that could break it:
   - Everyone, everybody, someone, somebody, nobody, each, either, neither: one at a time (is, was, has, a verb with s).
   - Both, many, few, several: more than one (are, were, have).
   - All, some, most: look at the noun after of (some of the snow is; some of the boys are).
   - There, here and question words are not the subject: find the subject after the verb (There are two sleds; Where are the
     mittens?).
   - Breakers: none and "a number of" (books differ) are kept out; "There's" is kept out; each of + plural noun is asked (each is
     still one); a time word fixes the tense so a past form is never a second right answer; every build whose tiles also make a
     true reordered sentence (Two sleds are there; Today everyone is home) lists it in alt.
   TWO-RIGHT TEST: every blank checked with each choice; every repeated choice right somewhere. Who's right?: Yehuda right in
   Together, Avrumi in the check.
   Builds on: Level 6, Lesson 33 (agreement with compound subjects). Engine: gr-unit.js (C.per 5, shufPicks). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which verb fits?', FIXV = 'Fix the verb. Build it.', REAL = 'Tap the real subject.';
var NK = 'What kind of clause is bold?', NKO = ['a noun clause', 'an adjective clause', 'an adverb clause'];
var K = 'What kind of sentence is it?', KO = ['simple', 'compound', 'complex'];
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g6-34', code: 'GRAM.L06.34', per: 5, shufPicks: true,
  skill: 'I can match verbs with everyone and there.',
  builds: 'Level 6, Lesson 33: agreement with compound subjects',
  game: { game: 'switch-yard', skill: 'GRAM.L06.34' },
  alt: { 'There are two sleds.': ['Two sleds are there.'], 'Where are the mittens?': ['The mittens are where?'], 'Both of the boys are here.': ['Here are both of the boys.'],
    'Everyone is home today.': ['Today everyone is home.'], 'There are three sleds.': ['Three sleds are there.'], 'There are two letters from Zeidy.': ['Two letters from Zeidy are there.'],
    'Nobody is late today.': ['Today nobody is late.'], 'Most of the boys are here.': ['Here are most of the boys.'] },
  photos: [['/pics/core-c45-p-snow.webp', 'A quiet snowy street of rowhouses while a father shovels'], ['/pics/lang-mech-newsletter-desk.webp', 'A boy with glasses marks a printed sheet with a red pen']],
  hook: { label: 'Everyone is', title: 'Everyone <em>is</em> or <em>are</em>?',
    pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    pair: [{ text: 'Everyone <b>are</b> home today.' }, { text: 'Everyone <b>is</b> home today.' }],
    point: 'Everyone means each one: <b>is</b>.',
    lines: ['Everyone are home today.', 'Everyone is home today.'] },
  hookb: P(FIT, S('Everyone ___ ready for Shabbos.'), ['is', 'are', 'be'], 0, 'Each one: <b>is</b>.', { pay: 'Is!' }),
  warm: [
    P(FIT, S('Dov and Ezra ___ ready now.'), ['are', 'is', 'was'], 0, 'Two of them: <b>are</b>.'),
    P(FIT, S('Neither the boys nor Dov ___ late today.'), ['is', 'are', 'were'], 0, 'Dov is nearer: <b>is</b>.')
  ],
  teach: [
    { label: 'everyone and both', title: 'Everyone <em>is</em>, both <em>are</em>', text: 'Everyone is ready for Shabbos.',
      steps: [['<b>Everyone</b> means each one.', [0], 'hA'], ['One at a time: <b>is</b>.', [1], 'hB']],
      end: 'Everyone, someone, each, neither, nobody: is. Both, few, many, several: are.' },
    { label: 'some of', title: 'Some: look after <em>of</em>', text: 'Some of the boys are cold.',
      steps: [['<b>Some</b> can go either way. Look after <b>of</b>.', [0, 1], 'hA'], ['<b>Boys</b> are many: <b>are</b>.', [3, 4], 'hB']],
      end: 'All, some, most: look at the noun after of.' },
    { label: 'there and here', title: '<em>There</em> is not the subject', text: 'There are two sleds in the yard.',
      steps: [['<b>There</b> is not the subject.', [0], 'hD'], ['The subject comes after: <b>two sleds</b>. So <b>are</b>.', [1, 2, 3], 'hB']],
      end: 'There, here, where? Find the subject after the verb.' }
  ],
  we: [
    P(FIT, S('Somebody ___ at the door.'), ['is', 'are', 'were'], 0, 'One person: <b>is</b>.', { hint: 'Is somebody one or many?' }),
    T('There are two sleds in the yard.', ['sleds'], REAL, 'The subject is <b>sleds</b>: are.', { hint: 'Look after the verb.' }),
    P(FIT, S('Some of the snow ___ melting.'), ['is', 'are', 'were'], 0, 'Snow is one mass: <b>is</b>.', { hint: 'Look after of.' }),
    W('Who is right?', '<b>Each of the boys ___ a sled.</b> Which fits?', ['Avrumi', 'Have. Boys are many.'], ['Yehuda', 'Has. Each means one.'], 1, 'Each means one: <b>has</b>.', { c: ['Binyamin', 'Having. It sounds right.'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: everyone, both, each', 'Level 2: some of, there, where', 'Level 3: fix the verb'],
  L1: [
    P(FIT, S('Both of Yosef\'s sons ___ with Yaakov now.'), ['are', 'is', 'was'], 0, 'Both are two: <b>are</b>.'),
    P(FIT, S('Everybody ___ hungry after the fast.'), ['is', 'are', 'were'], 0, 'Each one: <b>is</b>.'),
    P(FIT, S('Many of the boys ___ sleds.'), ['have', 'has', 'is'], 0, 'Many: <b>have</b>.'),
    P(FIT, S('Last night, everyone ___ tired.'), ['was', 'were', 'is'], 0, 'Each one, last night: <b>was</b>.'),
    F('Tap every word that takes is.', ['everyone', 'both', 'someone', 'many', 'each'], ['everyone', 'someone', 'each'], 'One at a time: <b>everyone, someone, each</b>.'),
    P(FIT, S('Several of the steps ___ icy.'), ['are', 'is', 'was'], 0, 'Several: <b>are</b>.'),
    P(FIT, S('Each of the sons ___ a bracha.'), ['gets', 'get', 'getting'], 0, 'Each means one: <b>gets</b>.')
  ],
  L2: [
    P(FIT, S('All of the soup ___ gone.'), ['is', 'are', 'were'], 0, 'Soup is one: <b>is</b>.'),
    P(FIT, S('All of the boys ___ here.'), ['are', 'is', 'was'], 0, 'Boys are many: <b>are</b>.'),
    P(FIT, S('There ___ three wagons outside.'), ['are', 'is', 'was'], 0, 'The subject is wagons: <b>are</b>.'),
    P(FIT, S('Here ___ the bus!'), ['is', 'are', 'were'], 0, 'The subject is one bus: <b>is</b>.'),
    T('Where are the mittens?', ['mittens'], REAL, 'The subject is <b>mittens</b>: are.'),
    P(FIT, S('Most of the ice ___ thin.'), ['is', 'are', 'were'], 0, 'Ice is one: <b>is</b>.'),
    P(FIT, S('There ___ a letter from Zeidy.'), ['is', 'are', 'were'], 0, 'One letter: <b>is</b>.')
  ],
  L3: [
    B('Everyone is ready.', FIXV, 'Each one: <b>is</b>.', ['are'], { show: S('Everyone are ready.') }),
    B('There are two sleds.', FIXV, 'The subject is sleds: <b>are</b>.', ['is'], { show: S('There is two sleds.') }),
    B('Some of the boys are cold.', FIXV, 'Boys are many: <b>are</b>.', ['is'], { show: S('Some of the boys is cold.') }),
    B('Each of the sons has a bracha.', FIXV, 'Each means one: <b>has</b>.', ['have'], { show: S('Each of the sons have a bracha.') }),
    B('Where are the mittens?', FIXV, 'The subject is mittens: <b>are</b>.', ['is'], { show: S('Where is the mittens?') }),
    B('Both of the boys are here.', FIXV, 'Both are two: <b>are</b>.', ['is'], { show: S('Both of the boys is here.') })
  ],
  big: { label: 'Fix the snow day news', pic: '/pics/lang-mech-newsletter-desk.webp', alt: 'A boy with glasses marks a printed sheet with a red pen',
    lines: ['<b>The snow day news has four wrong verbs:</b>', 'Everyone are home today. There is three sleds. Some of the snow are melting. Each of the boys have a shovel.'],
    steps: [
      B('Everyone is home today.', FIXV, 'Each one: <b>is</b>.', ['are'], { from: 'Everyone are home today.', to: 'Everyone is home today.' }),
      B('There are three sleds.', FIXV, 'The subject is sleds: <b>are</b>.', ['is'], { from: 'There is three sleds.', to: 'There are three sleds.' }),
      B('Some of the snow is melting.', FIXV, 'Snow is one: <b>is</b>.', ['are'], { from: 'Some of the snow are melting.', to: 'Some of the snow is melting.' }),
      B('Each of the boys has a shovel.', FIXV, 'Each means one: <b>has</b>.', ['have'], { from: 'Each of the boys have a shovel.', to: 'Each of the boys has a shovel.' }),
      P('Which word is always one at a time?', '', ['each', 'both', 'many'], 0, '<b>Each</b> means one.')
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>There is two letters from Zeidy.</b>',
    opts: ['The subject is letters. Use are.', 'There needs a capital letter.', 'Nothing is wrong with it.'], right: 0,
    why: 'Find the subject after the verb: <b>There are two letters from Zeidy.</b>', pay: 'Are!',
    fix: B('There are two letters from Zeidy.', 'Fix it. Build it.', 'The subject is letters: <b>are</b>.', ['is']) },
  mixed: [
    P(FIT, S('Either Dov or the twins ___ coming now.'), ['are', 'is', 'was'], 0, 'The twins are nearer: <b>are</b>.'),
    P(K, S('We waited until the bus came.'), KO, 2, 'An until clause: <b>complex</b>.'),
    P(NK, S('We know <b>that Yosef is alive</b>.'), NKO, 0, 'We know something: a <b>noun clause</b>.'),
    P(FIT, S('Somebody ___ singing in the hall.'), ['is', 'are', 'were'], 0, 'One person: <b>is</b>.')
  ],
  check: [
    P(FIT, S('Nobody ___ cold in the shul today.'), ['is', 'are', 'were'], 0, 'Nobody is one at a time: <b>is</b>.'),
    P(FIT, S('Few of the boys ___ late yesterday.'), ['were', 'was', 'is'], 0, 'Few, yesterday: <b>were</b>.'),
    T('Here are the gloves.', ['gloves'], REAL, 'The subject is <b>gloves</b>: are.'),
    P(FIT, S('Some of the cocoa ___ cold.'), ['is', 'are', 'were'], 0, 'Cocoa is one: <b>is</b>.'),
    B('Nobody is late today.', FIXV, 'Nobody is one at a time: <b>is</b>.', ['are'], { show: S('Nobody are late today.') }),
    P(FIT, S('There ___ two wagons from Egypt.'), ['are', 'is', 'was'], 0, 'The subject is wagons: <b>are</b>.'),
    W('Who is right?', '<b>Some of the boys ___ cold.</b> Which fits?', ['Avrumi', 'Are. Boys are many.'], ['Binyamin', 'Is. Some is one word.'], 0, 'Look after of: boys, so <b>are</b>.', { c: ['Yehuda', 'Be. It sounds right.'] }),
    P(FIT, S('Neither of the sleds ___ broken.'), ['is', 'are', 'were'], 0, 'Neither means not one: <b>is</b>.'),
    B('Most of the boys are here.', FIXV, 'Boys are many: <b>are</b>.', ['is'], { show: S('Most of the boys is here.') }),
    P(FIT, S('Where ___ my scarf?'), ['is', 'are', 'were'], 0, 'The subject is one scarf: <b>is</b>.'),
    F('Tap every one that is right.', ['Everyone is here.', 'Everyone are here.', 'There are two buses.', 'There is two buses.'], ['Everyone is here.', 'There are two buses.'], 'Everyone <b>is</b>. Two buses: there <b>are</b>.'),
    P(FIT, S('Many of the brothers ___ afraid then.'), ['were', 'was', 'is'], 0, 'Many, then: <b>were</b>.')
  ],
  done: { say: 'I can match verbs with everyone and there!', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses while a father shovels',
    made: 'The snow day news, fixed', home: 'Say what everyone at home is doing. Start with: Everyone is ...' }
});
