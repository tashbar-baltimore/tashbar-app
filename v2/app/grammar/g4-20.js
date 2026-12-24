/* v2/app/grammar/g4-20.js: Grammar Level 4, Lesson 20: Pronouns and the words they stand for (GRAM.L04.19). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - A pronoun takes the place of a noun: he, him (one boy or man), it (one thing), they, them (more than one).
   - The noun it stands for comes first. Match them: one boy is he; two boys are they; the boat is it.
   - When two boys are named, he is not clear: name the boy again (only the oops shows the unclear he).
   Left out on purpose: she, her (not used in this app's stories); I, we, you (they stand for the speaker);
   possessive pronouns (his, their: later). Every "who is he?" sentence names only one boy or man before he,
   so there is one right answer; the other choices are things or groups.
   Builds on: Level 4, Lesson 4: nouns (common and proper).
   Engine: gr-unit.js. Story: Book B5, The Lighthouse (the crew charts the logbook; the old 1904 log). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var PRO = 'Tap every pronoun.';
var STF = 'Who or what does it stand for?';
var FITP = 'Which pronoun fits?';
var TW = 'Tap every pronoun that is wrong.';
var PB = 'Build it. Use a pronoun.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-20', code: 'GRAM.L04.19',
  skill: 'I can match a pronoun to its noun.',
  builds: 'Level 4, Lesson 7: nouns (common and proper)',
  game: { game: 'switch-yard', skill: 'GRAM.L04.19' },
  alt: {},
  photos: [['/pics/core-c45-b5-ch10.webp', 'The crew charts four accounts in the bakery back room'], ['/pics/core-c45-b5-ch11.webp', 'Two boys read the old 1904 logbook'], ['/pics/core-c45-b5-ch1.webp', 'The workboat and the lighthouse on iron legs']],
  hook: { label: 'He and they', title: 'A pronoun <em>takes a noun\'s place</em>',
    pic: '/pics/core-c45-b5-ch10.webp', alt: 'The crew charts four accounts in the bakery back room',
    pair: [{ text: '<b>Nosson</b> drew a map. <b>He</b> drew it fast.' }, { text: '<b>The boys</b> read the log. <b>They</b> read it all.' }], point: '<b>He</b> stands for one boy. <b>They</b> stands for more than one.',
    lines: ['<b>Nosson</b> drew a map. <b>He</b> drew it fast.', '<b>The boys</b> read the log. <b>They</b> read it all.', 'Today: match the pronoun to its noun.'] },
  hookb: P('Who is they?', '<b>Nosson drew a map. The boys read the log. They read it all.</b>', ['Nosson', 'The boys', 'The log'], 1, '<b>They</b> stands for <b>the boys</b>: more than one.', { keep: true, pay: 'The boys!' }),
  warm: [
    T('Cody and Dovid sat by the window.', ['Cody', 'Dovid', 'window'], 'Tap every noun.', 'Nouns: <b>Cody</b>, <b>Dovid</b>, <b>window</b>.'),
    P('Which noun means more than one?', '<b>The ___ read the old map.</b>', ['boy', 'boys', 'boy\'s'], 1, 'More than one: <b>boys</b>.')
  ],
  teach: [
    { label: 'he, him', title: '<em>He</em> and <em>him</em>: one boy.', text: 'Dovid found a log. Reb Shimon thanked him.',
      steps: [['<b>Dovid</b> is the noun. The noun comes first.', [0], 'hA'], ['<b>Him</b> takes his place.', [8], 'hB'], ['One boy or man: he or him.', []]],
      end: 'He and him stand for one boy or man.' },
    { label: 'they, them', title: '<em>They</em> and <em>them</em>: more than one.', text: 'The boys found two maps. They read them.',
      steps: [['<b>The boys</b>: more than one. So <b>they</b>.', [0, 1, 6], 'hA'], ['<b>Two maps</b>: more than one. So <b>them</b>.', [3, 4, 8], 'hB'], ['More than one: they or them.', []]],
      end: 'They and them stand for more than one.' },
    { label: 'it', title: '<em>It</em>: one thing.', text: 'The log was old. It smelled like dust.',
      steps: [['<b>The log</b> is one thing.', [0, 1], 'hA'], ['<b>It</b> takes its place.', [5], 'hB'], ['One thing: it.', []]],
      end: 'It stands for one thing.' }
  ],
  we: [
    P(STF, '<b>Cody climbed the stairs to the lamp. He waved to us.</b>', ['Cody', 'The stairs', 'The lamp'], 0, '<b>He</b> stands for <b>Cody</b>.', { keep: true, hint: 'Find the boy named first.' }),
    T('The boys ran, and Reb Shimon called them.', ['boys', 'them'], 'Tap the pronoun and its noun.', '<b>Them</b> stands for <b>the boys</b>.', { hint: 'Find them. Who is it?' }),
    B('The lamp was bright. It lit the sea.', PB, 'The lamp is one thing: <b>it</b>.', ['They', 'He'], { show: S('The lamp was bright. ___ lit the sea.'), hint: 'One thing: it.' }),
    W('Who is right?', '<b>The waves were big. ___ hit the boat.</b>', ['Binyamin', 'It'], ['Yehuda', 'They'], 1, 'Waves: more than one. <b>They</b>.', { c: ['Avrumi', 'He'], pay: 'Yehuda got it!' })
  ],
  levels: ['Level 1: find the noun', 'Level 2: pick and fix', 'Level 3: build it with a pronoun'],
  L1: [
    P(STF, '<b>The map was torn, so Dovid fixed it with tape.</b>', ['Dovid', 'The map', 'The tape'], 1, '<b>It</b> is one thing: <b>the map</b>.', { keep: true }),
    P(STF, '<b>The boys were cold in the tower. They sat by the fire.</b>', ['The fire', 'The tower', 'The boys'], 2, '<b>They</b>: more than one, <b>the boys</b>.', { keep: true }),
    P(STF, '<b>Reb Shimon lit the lamp for the boys. He smiled.</b>', ['Reb Shimon', 'The lamp', 'The boys'], 0, '<b>He</b> is one man: <b>Reb Shimon</b>.', { keep: true }),
    P(STF, '<b>We found two shells by the sea and kept them.</b>', ['We', 'The sea', 'Two shells'], 2, '<b>Them</b>: more than one, <b>two shells</b>.', { keep: true }),
    P(STF, '<b>Avrumi was tired after the climb, so we let him rest.</b>', ['Avrumi', 'We', 'The climb'], 0, '<b>Him</b> is one boy: <b>Avrumi</b>.', { keep: true }),
    P(STF, '<b>The bell was loud for the boys. It rang all night.</b>', ['The night', 'The bell', 'The boys'], 1, '<b>It</b> is one thing: <b>the bell</b>.', { keep: true })
  ],
  L2: [
    T('The boys were wet, so he went in. Cody saw the boat and fixed them.', ['he', 'them'], TW, 'The boys: <b>they</b> went in. One boat: fixed <b>it</b>.'),
    P(FITP, '<b>The ropes were long. Cody cut ___.</b>', ['it', 'him', 'them'], 2, 'Ropes: more than one. <b>Them</b>.'),
    T('Nosson was sick, so they stayed home. The lamp broke, and Dovid fixed him.', ['they', 'him'], TW, 'Nosson: <b>he</b> stayed home. One lamp: fixed <b>it</b>.'),
    P(FITP, '<b>Binyamin read the log. Then ___ put it away.</b>', ['he', 'they', 'it'], 0, 'One boy: <b>he</b>.'),
    P(FITP, '<b>Reb Shimon was cold. We gave ___ a coat.</b>', ['them', 'it', 'him'], 2, 'One man: <b>him</b>.'),
    T('The maps were old, so it tore. Avrumi was cold, so we gave them a coat.', ['it', 'them'], TW, 'Maps: <b>they</b> tore. Avrumi: gave <b>him</b> a coat.')
  ],
  L3: [
    B('The boys rowed. They got wet.', PB, 'The boys: <b>they</b>.', ['He', 'It'], { show: S('The boys rowed. ___ got wet.') }),
    B('Cody had a rope. He tied it.', PB, 'Cody: <b>he</b>. One rope: <b>it</b>.', ['They', 'them'], { show: S('Cody had a rope. ___ tied ___.') }),
    B('The fog was thick. It hid the boat.', PB, 'One fog: <b>it</b>.', ['They', 'He'], { show: S('The fog was thick. ___ hid the boat.') }),
    B('We saw Dovid and waved to him.', PB, 'Dovid: <b>him</b>.', ['them', 'it'], { show: S('We saw Dovid and waved to ___.') }),
    B('The gulls were loud. We fed them.', PB, 'Gulls: more than one. <b>Them</b>.', ['him', 'it'], { show: S('The gulls were loud. We fed ___.') }),
    B('Reb Shimon was busy. We helped him.', PB, 'Reb Shimon: <b>him</b>.', ['them', 'it'], { show: S('Reb Shimon was busy. We helped ___.') })
  ],
  big: { label: 'Fix the log', pic: '/pics/core-c45-b5-ch11.webp', alt: 'Two boys read the old 1904 logbook',
    lines: ['<b>From the old log, 1904:</b>', 'The fog came in, and they was thick. The keeper rang the bell. He rang them all night. Two ships came near. The keeper saw it.'],
    steps: [
      T('The fog came in, and they was thick. The keeper rang the bell. He rang them all night. Two ships came near. The keeper saw it.', ['they', 'them', 'it'], 'Tap the 3 pronouns that are wrong.', 'Fog: <b>it</b> was thick. Bell: rang <b>it</b>. Two ships: saw <b>them</b>. <b>He</b> is right.', { pay: 'All three!' }),
      B('The fog came in, and it was thick.', 'Fix it. Fog is one thing.', 'One fog: <b>it</b>.', ['they'], { from: 'The fog came in, and they was thick.', to: 'The fog came in, and it was thick.' }),
      B('He rang it all night.', 'Fix it. The bell is one thing.', 'One bell: <b>it</b>.', ['them'], { from: 'He rang them all night.', to: 'He rang it all night.' }),
      B('The keeper saw them.', 'Fix it. Two ships: more than one.', 'Two ships: <b>them</b>.', ['it'], { from: 'The keeper saw it.', to: 'The keeper saw them.' }),
      B('The ships were safe. They sailed home.', 'Add the end with a pronoun.', 'Ships: more than one. <b>They</b>.', ['It', 'He'], { to: '*', show: S('The ships were safe. ___ sailed home.') })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Cody and Nosson ran. He fell.</b>',
    opts: ['Two boys are named. He is not clear. Say who fell.', 'Two boys ran, so it should be they fell.', 'Nothing is wrong. He means Cody.'], right: 0,
    why: 'Who fell? <b>He</b> could be Cody or Nosson. Name the boy: <b>Nosson fell.</b>', pay: 'Name him!',
    fix: B('Cody and Nosson ran. Nosson fell.', 'Fix it. Name the boy who fell.', 'Name him again: <b>Nosson fell</b>.', ['He', 'They'], { alt: ['Nosson and Cody ran. Nosson fell.'] }) },
  mixed: [
    P('What does can mean here?', '<b>Cody can steer the boat.</b>', ['He is able to.', 'He has to.', 'It might happen.'], 0, '<b>Can</b>: he is able to.', { keep: true }),
    P('Which past verb is right?', '<b>Yesterday, Dovid ___ a fish.</b> (catch)', ['catched', 'catches', 'caught'], 2, 'Catch changes: <b>caught</b>.'),
    P('Which verb fits?', '<b>Right now, the boys ___ the log.</b>', ['is reading', 'are reading', 'was reading'], 1, 'Now, many boys: <b>are reading</b>.')
  ],
  check: [
    P(STF, '<b>The rope was wet, so Cody dried it on the boat.</b>', ['Cody', 'The boat', 'The rope'], 2, '<b>It</b>: one thing, <b>the rope</b>.', { keep: true }),
    T('Dovid saw the gulls and fed them.', ['gulls', 'them'], 'Tap the pronoun and its noun.', '<b>Them</b> stands for <b>the gulls</b>.'),
    B('The boys were hungry. They ate.', PB, 'The boys: <b>they</b>.', ['He', 'It'], { show: S('The boys were hungry. ___ ate.') }),
    P(FITP, '<b>Avrumi lost his hat. We found ___.</b>', ['them', 'him', 'it'], 2, 'One hat: <b>it</b>.'),
    W('Who is right?', '<b>Reb Shimon was tired. We helped ___.</b>', ['Avrumi', 'them'], ['Binyamin', 'him'], 1, 'One man: <b>him</b>.', { c: ['Dovid', 'it'] }),
    P(STF, '<b>The boys were late for the boat, so they ran to the dock.</b>', ['The boys', 'The boat', 'The dock'], 0, '<b>They</b>: more than one, <b>the boys</b>.', { keep: true }),
    T('The lamps were dim, so it went out. Nosson was cold, so they got a coat.', ['it', 'they'], TW, 'Lamps: <b>they</b> went out. Nosson: <b>he</b> got a coat.'),
    P(STF, '<b>Tzvi found a shell on the sand. He kept it.</b>', ['The shell', 'Tzvi', 'The sand'], 1, '<b>He</b>: one boy, <b>Tzvi</b>.', { keep: true }),
    P(FITP, '<b>The waves were high. ___ hit the rocks.</b>', ['They', 'It', 'He'], 0, 'Waves: more than one. <b>They</b>.'),
    B('Yehuda had a map. He read it.', PB, 'Yehuda: <b>he</b>. One map: <b>it</b>.', ['They', 'them'], { show: S('Yehuda had a map. ___ read ___.') }),
    W('Is the second sentence right as it is? Who is right?', '<b>Cody and Dovid ran. Then Dovid fell.</b>', ['Tzvi Hirsch', 'It is clear.'], ['Avrumi', 'Say he fell.'], 0, 'Two boys: naming <b>Dovid</b> makes it clear.', { c: ['Yehuda', 'Say they fell.'] }),
    P(STF, '<b>The fog was thick on the water. It hid the light.</b>', ['The fog', 'The light', 'The water'], 0, '<b>It</b>: one thing, <b>the fog</b>.', { keep: true })
  ],
  done: { say: 'I can match a pronoun to its noun!', pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat and the lighthouse on iron legs',
    made: 'The old log, fixed', home: 'Tell a story with he, it and they.' }
});
