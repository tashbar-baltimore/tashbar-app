/* v2/app/grammar/g3-8.js: Grammar Level 3, Lesson 8: Multiword subjects.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 10, Multiword Subjects). Our own sentences.
   The rules taught: a subject can be many words. The whole subject is every word that tells who or what.
   It has one main word, the person or thing itself (the tiny brown goat: goat). Two subjects can be joined with and (Shmuli and Eli).
   Kept out (MISTAKES): no possessives, no "there is/are", no passives; taps find 2+ words that are each once in the sentence;
   main-word picks show the words as the sentence shows them, so a capital never gives the answer.
   Builds on: Level 3, Lesson 7: subjects. Engine: gr-unit.js. Story: Zeidy's barn party (g1-barn pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; };
var TW = 'Tap every word of the whole subject.', MW = 'Which is the main word of the subject?';
GRU({
  id: 'gr-g3-8', code: 'GRAM.L03.06', game: { game: 'switch-yard', skill: 'GRAM.L03.06' },
  alt2: {"Abba and Zeidy sang.": ["Zeidy and Abba sang."], "The goat and the donkey ate.": ["The donkey and the goat ate."], "The corn and the jam were sweet.": ["The jam and the corn were sweet."], "Shmuli and Eli fed the goats.": ["Eli and Shmuli fed the goats."], "Abba and Eli ate corn.": ["Eli and Abba ate corn."], "The jam and the challah were good.": ["The challah and the jam were good."], "Abba and Shmuli waved.": ["Shmuli and Abba waved."], "The hen and the goat ate.": ["The goat and the hen ate."]},   /* CHECK2 2026-12-23: other orders that are also right (tworight.js B2/B3) */
  alt: { 'The tiny white goat slept.': ['The white tiny goat slept.'], 'Abba and Zeidy carried the table.': ['Zeidy and Abba carried the table.'], 'Shmuli and Eli fed the donkey.': ['Eli and Shmuli fed the donkey.'], 'Zeidy and Abba laughed.': ['Zeidy and Shmuli laughed.', 'Zeidy and Eli laughed.', 'Abba and Zeidy laughed.', 'Abba and Shmuli laughed.', 'Abba and Eli laughed.', 'Shmuli and Zeidy laughed.', 'Shmuli and Abba laughed.', 'Shmuli and Eli laughed.', 'Eli and Zeidy laughed.', 'Eli and Abba laughed.', 'Eli and Shmuli laughed.'] },
  skill: 'I can find a subject that has many words.',
  builds: 'Level 3, Lesson 7: subjects',
  photos: [['/pics/g1-barn-p8.webp', 'Shmuli, Eli and Zeidy laugh in the barn beside the mother goat and her little ones'], ['/pics/g1-barn-p3.webp', 'Shmuli, Eli and Abba eat corn at a table with jam jars and challah'], ['/pics/g1-barn-p7.webp', 'Shmuli gently pets a soft baby goat while Eli claps']],
  hook: { label: 'A long subject', title: 'A <em>long</em> subject',
    pic: '/pics/g1-barn-p8.webp', alt: 'Shmuli, Eli and Zeidy laugh together in the barn beside the mother goat and her little ones',
    pair: [{ text: '<b>The goat</b> jumped.' }, { text: '<b>The tiny brown goat</b> jumped.' }], point: 'The whole subject is every word that tells who.',
    lines: ['<b>The tiny brown goat jumped.</b>', 'Who jumped? Just goat?', 'Or the tiny brown goat?'] },
  hookb: P('Who jumped?', sh('The tiny brown goat jumped.'), ['goat', 'the tiny brown goat', 'the tiny brown goat jumped'], 1, 'Every word that tells who: <b>the tiny brown goat</b>.', { pay: 'All of it!' }),
  warm: [
    P('Which is the subject?', sh('The donkey wore a hat.'), ['a hat', 'the donkey', 'wore a hat'], 1, 'What wore a hat? <b>The donkey</b>.'),
    T('Is the hay soft?', ['the', 'hay'], 'Tap every word of the subject.', 'Tell it: The hay is soft. The subject is <b>the hay</b>.')
  ],
  teach: [
    { label: 'the whole subject', title: 'The <em>whole subject</em> is every word.', text: 'The tiny brown goat jumped.',
      steps: [['Who jumped? Ask it.', [4], 'hB'], ['The tiny brown goat jumped. All four words tell who.', [0, 1, 2, 3], 'hA']],
      end: 'The whole subject is every word that tells who or what.' },
    { label: 'the main word', title: 'It has one <em>main word</em>.', text: 'The tiny brown goat jumped.',
      steps: [['The whole subject is the tiny brown goat.', [0, 1, 2, 3], 'hA'], ['Which word is the thing itself? Goat.', [3], 'hB'], ['Tiny and brown tell about the goat.', [1, 2], 'hA']],
      end: 'The main word is the person or thing itself.' },
    { label: 'joined with and', title: 'Two subjects can join with <em>and</em>.', text: 'Shmuli and Eli fed the donkey.',
      steps: [['Who fed the donkey? Shmuli did.', [0], 'hA'], ['Eli did too.', [2], 'hA'], ['And joins them. The whole subject is Shmuli and Eli.', [0, 1, 2], 'hB']],
      end: 'And can join two subjects into one.' }
  ],
  we: [
    T('The big old barn creaked.', ['The', 'big', 'old', 'barn'], TW, 'What creaked? <b>The big old barn</b>.', { hint: 'Who or what creaked? Take every word.' }),
    W('Which is the main word? Who\'s right?', sh('The big old barn creaked.'), ['Dovid', 'Old. It tells about it.'], ['Naftali', 'Barn. It is the thing.'], 1, 'The thing itself is the <b>barn</b>. Big and old tell about it.', { hint: 'Which word is the thing itself?', pay: 'Naftali is right!' }),
    T('Abba and Zeidy carried the table.', ['Abba', 'and', 'Zeidy'], TW, 'Who carried it? <b>Abba and Zeidy</b>.', { hint: 'Two people did it.' }),
    B('Shmuli and Eli fed the donkey.', 'Both boys fed him. Build it.', 'Join them with and: <b>Shmuli and Eli fed the donkey.</b>', ['or'], { show: sh('Shmuli fed the donkey. Eli fed the donkey.'), hint: 'Use and.' })
  ],
  levels: ['Level 1: the whole subject', 'Level 2: the main word', 'Level 3: join with and'],
  L1: [
    T('The sweet yellow corn grew tall.', ['The', 'sweet', 'yellow', 'corn'], TW, 'What grew tall? <b>The sweet yellow corn</b>.'),
    T('My little brother hid in the hay.', ['My', 'little', 'brother'], TW, 'Who hid? <b>My little brother</b>.'),
    T('The mother goat and her baby slept.', ['The', 'mother', 'goat', 'and', 'her', 'baby'], TW, 'Who slept? <b>The mother goat and her baby</b>.'),
    T('Three tiny goats ran to Zeidy.', ['Three', 'tiny', 'goats'], TW, 'Who ran? <b>Three tiny goats</b>.'),
    P('Which is the whole subject?', sh('The happy gray donkey brayed.'), ['the gray donkey', 'the happy gray donkey', 'the happy gray donkey brayed'], 1, 'Every word that tells who: <b>the happy gray donkey</b>.'),
    T('Eli and his friend peeked in.', ['Eli', 'and', 'his', 'friend'], TW, 'Who peeked? <b>Eli and his friend</b>.')
  ],
  L2: [
    P(MW, sh('The soft warm hay smelled sweet.'), ['soft', 'hay', 'warm'], 1, 'The thing itself is <b>hay</b>. Soft and warm tell about it.'),
    P(MW, sh('The noisy red rooster crowed.'), ['rooster', 'noisy', 'red'], 0, 'The thing itself is the <b>rooster</b>. Noisy and red tell about it.'),
    P(MW, sh('The friendly old farmer waved.'), ['friendly', 'old', 'farmer'], 2, 'The person is the <b>farmer</b>. Friendly and old tell about him.'),
    W('Which is the main word? Who\'s right?', sh('The shiny red lantern swung.'), ['Naftali', 'Lantern. It is the thing.'], ['Chaim', 'Shiny. It tells how it looks.'], 0, 'The thing itself is the <b>lantern</b>. Shiny and red tell about it.', { c: ['Avi', 'Swung. It tells what it did.'] }),
    P(MW, sh('The beautiful round challah sat there.'), ['round', 'challah', 'beautiful'], 1, 'The thing is the <b>challah</b>. Beautiful and round tell about it.'),
    P(MW, sh('My biggest brother laughed.'), ['brother', 'biggest', 'my'], 0, 'The person is my <b>brother</b>. Biggest tells about him.')
  ],
  L3: [
    B('Abba and Zeidy sang.', 'Both of them sang. Build it.', 'Join them with and: <b>Abba and Zeidy sang.</b>', ['or'], { show: sh('Abba sang. Zeidy sang.') }),
    B('The goat and the donkey ate.', 'Both of them ate. Build it.', 'Join them with and: <b>The goat and the donkey ate.</b>', ['but'], { show: sh('The goat ate. The donkey ate.') }),
    P('Which joins them right?', sh('Eli clapped. Shmuli clapped.'), ['Eli clapped Shmuli.', 'Eli and Shmuli clapped.', 'Eli clapped, Shmuli clapped.'], 1, 'Join the two subjects with and: <b>Eli and Shmuli clapped.</b>'),
    B('The corn and the jam were sweet.', 'Both were sweet. Build it.', 'Join them with and. Two things take were: <b>The corn and the jam were sweet.</b>', ['was'], { show: sh('The corn was sweet. The jam was sweet.') }),
    P('Which joins them right?', sh('The lights shone. The moon shone.'), ['The lights and the moon shone.', 'The lights shone the moon.', 'The lights shone, the moon shone.'], 0, 'Join the two subjects with and: <b>The lights and the moon shone.</b>'),
    B('Shmuli and Eli fed the goats.', 'Both boys fed them. Build it.', 'Join them with and: <b>Shmuli and Eli fed the goats.</b>', ['or'], { show: sh('Shmuli fed the goats. Eli fed the goats.') })
  ],
  big: { label: 'Who was at the table?', pic: '/pics/g1-barn-p3.webp', alt: 'Shmuli, Eli and Abba laugh and eat corn at a table with jam jars and challah',
    lines: ['<b>Shmuli\'s note</b> says the same thing twice.', 'Join the subjects with and.'],
    steps: [
      T('The long wooden table stood outside.', ['The', 'long', 'wooden', 'table'], 'First, tap every word of the whole subject.', 'What stood outside? <b>The long wooden table</b>.', { pay: 'Every word!' }),
      B('Abba and Eli ate corn.', 'Both of them ate corn. Build it.', 'Join them with and: <b>Abba and Eli ate corn.</b>', ['or'], { from: 'Abba ate corn. Eli ate corn.', to: 'Abba and Eli ate corn.', show: sh('Abba ate corn. Eli ate corn.') }),
      B('The jam and the challah were good.', 'Both were good. Build it.', 'Two things take were: <b>The jam and the challah were good.</b>', ['was'], { from: 'The jam was good. The challah was good.', to: 'The jam and the challah were good.', show: sh('The jam was good. The challah was good.') }),
      B('Hop and the donkey watched us.', 'Both watched. Build it.', 'Join them with and: <b>Hop and the donkey watched us.</b>', ['but'], { from: 'Hop watched us. The donkey watched us.', to: 'Hop and the donkey watched us.', show: sh('Hop watched us. The donkey watched us.') }),
      B('Zeidy and Abba laughed.', 'Pick two people who laughed. Build it.', 'Any two work: <b>Zeidy and Abba laughed.</b>', ['Shmuli', 'Eli'], { to: '*', show: sh('___ and ___ laughed.') })
    ] },
  oops: { who: 'Naftali', say: 'Naftali tapped the whole subject. What went wrong?', wrote: '<b>The tiny white goat slept.</b><br>Naftali tapped: <b>goat</b>',
    opts: ['He left out the, tiny and white.', 'He should have tapped slept.', 'Goat is not in this sentence.'], right: 0,
    why: 'Goat is only the main word. The whole subject is <b>the tiny white goat</b>.', pay: 'Sharp eyes!',
    fix: T('The tiny white goat slept.', ['The', 'tiny', 'white', 'goat'], 'Fix it. Tap every word of the whole subject.', 'Who slept? <b>The tiny white goat</b>.') },
  mixed: [
    P('Which end mark fits?', '<p class="spsent">Zeidy says it softly:<br><b>Sit by the fire___</b></p>', ['.', '?', '!'], 0, 'Zeidy says it softly. A calm command: a period.'),
    P('Which is the subject?', sh('Is the lantern hot?'), ['hot', 'is the lantern', 'the lantern'], 2, 'Tell it: The lantern is hot. The subject is <b>the lantern</b>.'),
    P('Which one is a fragment?', '', ['Hop hid in the hay.', 'In the hay by the door.', 'Hop hid in the hay by the door.'], 1, 'It does not tell who or what happened. A fragment.')
  ],
  check: [
    T('The old wooden gate swung open.', ['The', 'old', 'wooden', 'gate'], TW, 'What swung open? <b>The old wooden gate</b>.'),
    P(MW, sh('The fat brown hen sat still.'), ['fat', 'brown', 'hen'], 2, 'The thing itself is the <b>hen</b>. Fat and brown tell about it.'),
    T('Zeidy and the boys sang loudly.', ['Zeidy', 'and', 'the', 'boys'], TW, 'Who sang? <b>Zeidy and the boys</b>.'),
    B('Abba and Shmuli waved.', 'Both of them waved. Build it.', 'Join them with and: <b>Abba and Shmuli waved.</b>', ['or'], { show: sh('Abba waved. Shmuli waved.') }),
    W('Which is the main word? Who\'s right?', sh('The tall green corn swayed.'), ['Dovid', 'Corn. It is the thing.'], ['Avi', 'Tall. It tells how big it is.'], 0, 'The thing itself is the <b>corn</b>. Tall and green tell about it.', { c: ['Chaim', 'Swayed. It tells what it did.'] }),
    P('Which is the whole subject?', sh('A sleepy little goat yawned.'), ['a little goat', 'a sleepy little goat yawned', 'a sleepy little goat'], 2, 'Every word that tells who: <b>a sleepy little goat</b>.'),
    P(MW, sh('The bright full moon rose.'), ['moon', 'full', 'bright'], 0, 'The thing itself is the <b>moon</b>. Bright and full tell about it.'),
    T('Zeidy and his friend smiled.', ['Zeidy', 'and', 'his', 'friend'], TW, 'Who smiled? <b>Zeidy and his friend</b>.'),
    P('Which joins them right?', sh('The goat slept. The donkey slept.'), ['The goat slept the donkey.', 'The goat slept, the donkey slept.', 'The goat and the donkey slept.'], 2, 'Join them with and: <b>The goat and the donkey slept.</b>'),
    T('Five little lights blinked.', ['Five', 'little', 'lights'], TW, 'What blinked? <b>Five little lights</b>.'),
    P(MW, sh('The sweet red jam spilled.'), ['red', 'jam', 'sweet'], 1, 'The thing itself is the <b>jam</b>. Sweet and red tell about it.'),
    B('The hen and the goat ate.', 'Both of them ate. Build it.', 'Join them with and: <b>The hen and the goat ate.</b>', ['but'], { show: sh('The hen ate. The goat ate.') })
  ],
  done: { say: 'I can find a whole subject!', pic: '/pics/g1-barn-p7.webp', alt: 'Shmuli gently pets a soft baby goat while Eli claps his hands',
    made: 'Shmuli\'s note, joined with and', home: 'Say a sentence about two people in your family. Join them with and.' }
});
