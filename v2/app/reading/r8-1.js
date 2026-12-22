/* v2/app/reading/r8-1.js: Reading Level 8, Lesson 1: Theme across a long story (RDG.L08.01). Seat RD-BUILD-78.
   SOURCE: her Our Sages Showed the Way, story 10 "The Four Captives" (pages 118-125; history from Sefer HaKabbalah of the
   Raavad), retold here in our own words at Level 8 (docs/v2-all/pieces/reading-sages.md: the book's text is not copied).
   Kept to what Sefer HaKabbalah tells: four rabbanim sail from Bari to raise money for poor brides; the ship of Ibn
   Rumahis takes them; Rabbi Shemaryahu is redeemed in Alexandria, Rabbi Chushiel in Kairouan, Rabbi Moshe in Cordoba;
   Rabbi Moshe in torn clothes answers the question the dayan Rav Nasan could not, and Rav Nasan gives him his place.
   The fourth rabbi is not named in the book, so the story does not name him. Kodesh/history: reviewed by a rebbe once live.
   Engine: ../grammar/gr-unit.js as it is (one engine), shaped like r7-1..r7-5.
   Rules taught: the topic is what a story is about (a word or two); the theme is the lesson it teaches, said as a sentence
   for anyone's life; a theme shows up again and again across the parts of a long story, so check it in more than one part;
   a story can teach a second theme (Rav Nasan: a great person is humble). The oops: a topic given as the theme.
   Two-right test: every "bad thing or good from it" card is pinned to one part; topic cards are a word or two, theme cards
   are sentences of a lesson. Who's right?: Yehuda (we), Binyamin (L2), Tzvi Hirsch (check); oops Chaim.
   Builds on: Level 7, Lesson 5 (ask your own questions). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', TT = 'Topic or theme?', BG = 'A bad thing, or good from it?';
var BINS = ['topic', 'theme'], BG2 = ['a bad thing', 'good from it'];
var CH = [
  'About a thousand years ago, four great rabbanim sailed from Bari, in Italy. They were collecting money so that poor brides could marry.',
  'At sea, the warship of Ibn Rumahis caught their boat. The rabbanim were chained and carried off to be sold as slaves.',
  'In Alexandria, the Jews paid to free Rabbi Shemaryahu. Soon he was the leader of Torah in all of Egypt.',
  'In Kairouan, in North Africa, the Jews freed Rabbi Chushiel. He opened a yeshiva there, and great talmidim grew up in it.',
  'In Cordoba, in Spain, Rabbi Moshe was freed. He sat at the back of the beis medrash in torn clothes. Nobody knew who he was.',
  'The dayan, Rav Nasan, could not explain a hard question. Rabbi Moshe stood up and explained it clearly. Everyone turned to stare.',
  'Rav Nasan stood up too. He told the people that this stranger should be their dayan instead of him. Rabbi Moshe became the rav, and Torah grew in Spain.'
];
/* the scene waits for picture order R78-2 (a map of the Mediterranean with the four routes from Bari); the library's sea map
   shows the Atlantic, which would teach the wrong places, so the sefer picture stands in until it comes */
var MAP = '/pics/core-gm-world-chumash.webp', MAPALT = 'A closed sefer with a blue velvet cover and gold edges';
GRU({
  id: 'rd-r8-1', code: 'RDG.L08.01', game: { game: 'word-tower', skill: 'RDG.L08.01' }, shufPicks: true, per: 5,
  grower: { label: 'Theme map', slots: 40 },
  skill: 'I can find the theme of a long story and show it in more than one part.',
  builds: 'Level 7, Lesson 5: ask your own questions',
  photos: [[MAP, MAPALT], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'The Four Captives', title: 'Theme across a long story', pic: MAP, alt: MAPALT,
    lines: ['<b>The Four Captives</b>', 'Four rabbanim are caught at sea.', 'Today: the lesson a whole story teaches.'] },
  hookb: P('Is being caught at sea good or bad?', CH[1], ['bad, it looks like the end', 'good, it is a fun trip on a boat', 'it does not matter'], 0, 'It looks very bad. <b>Read on to see what Hashem made of it.</b>', { pay: 'Now read on!' }),
  warm: [
    P('Which question word fits?', 'Answer: <b>in Cordoba</b>', ['Where', 'Who', 'When'], 0, 'A place: <b>Where</b>.'),
    P('Is this answer right there?', 'Why did the rabbanim sail?', ['yes, in one line', 'no, I must think', 'no answer at all'], 0, 'One line says it: <b>to collect money for poor brides</b>.')
  ],
  teach: [
    { label: 'topic or theme', title: 'Topic or theme?', text: 'Topic: captives. Theme: Hashem can turn bad into good.', marks: true,
      steps: [['The topic is what it is about: <b>captives</b>.', [0, 2], 'hB'], ['The theme is the lesson: <b>Hashem can turn bad into good</b>.', [6, 7, 8, 9, 10, 11], 'hA']],
      end: 'A topic is a word. A theme is a lesson.' },
    { label: 'across the story', title: 'Find it again and again', text: 'They were caught. Then each rabbi led a new land.', marks: true,
      steps: [['A bad thing: <b>they were caught</b>.', [0, 1, 2], 'hD'], ['Good came from it: <b>each rabbi led a new land</b>.', [5, 6, 7, 8, 9, 10], 'hA'], ['It happens in Egypt, in Africa, and in Spain.', [], 'hA']],
      end: 'A theme shows up again and again in the story.' },
    { label: 'a lesson for life', title: 'Say it as a lesson', text: 'Hashem can turn a bad thing into good.', marks: true,
      steps: [['Say it for anyone, not only for the rabbanim.', [0, 1, 2, 3, 4, 5, 6, 7], 'hA'], ['It is true in our lives, too.', [], 'hA']],
      end: 'A theme is a lesson for life, said in a sentence.' }
  ],
  we: [
    So(TT, BINS, [['captives', 0], ['Hashem can turn bad into good.', 1], ['a ship at sea', 0], ['A great person is humble.', 1]], 'Topics: <b>captives, a ship</b>. Themes: <b>the lessons</b>.', { hint: 'Is it a word, or a lesson?' }),
    T(CH[2], ['leader'], 'What did Rabbi Shemaryahu become? Tap the word.', 'He became the <b>leader</b> of Torah in Egypt.', { hint: 'Read the last sentence.' }),
    So(BG, BG2, [['They were chained.', 0], ['Rabbi Chushiel opened a yeshiva.', 1], ['They were sold as slaves.', 0], ['Torah grew in Spain.', 1]], 'Bad: <b>chained, sold</b>. Good from it: <b>a yeshiva, Torah in Spain</b>.', { hint: 'Did it hurt, or did it help Torah grow?' }),
    W(RT, 'What is the theme of the whole story?', ['Yehuda', 'Hashem can turn a bad thing into good.'], ['Naftali', 'Ships sail on the sea.'], 0, 'Yehuda says it as a lesson, and it fits <b>every part</b>.', { c: ['Chaim', 'Rabbi Moshe wore torn clothes.'], hint: 'A lesson that fits every part.', pay: 'Yehuda found the theme!' })
  ],
  levels: ['Level 1: topic or theme', 'Level 2: The Four Captives', 'Level 3: the theme in every part'],
  L1: [
    So(TT, BINS, [['rain', 0], ['Help without being asked.', 1], ['a lost key', 0], ['Do not give up.', 1]], 'Topics: <b>rain, a key</b>. Themes: <b>the lessons</b>.'),
    P('Which is a theme?', '', ['Treat seforim with kavod.', 'a box of old seforim from the shul', 'moving day'], 0, 'A lesson for life: <b>treat seforim with kavod</b>.'),
    P('Which is a topic?', '', ['a bakery', 'Be kind to a new boy.', 'Keep trying when it is hard.'], 0, 'A word or two: <b>a bakery</b>.'),
    P('Where do you find the theme?', '', ['in many parts of the story', 'only in the title', 'only in the very first line of it'], 0, 'A theme shows up <b>in many parts</b>.'),
    T('Shimmy lost the race. He trained every day. Next year he won.', ['trained', 'every', 'day'], 'What shows the lesson? Tap 3 words.', 'He <b>trained every day</b>: keep trying.'),
    P('What is the theme?', 'Shimmy lost the race. He trained every day. Next year he won.', ['Keep trying, and you can do it.', 'Races are long.', 'Shimmy likes to run in races with his friends.'], 0, 'A lesson for life: <b>keep trying</b>.'),
    P('How do you say a theme?', '', ['as a lesson for anyone', 'as one word', 'as the name of the main character'], 0, 'Say it <b>as a lesson for anyone</b>.')
  ],
  L2: [
    T(CH[0], ['poor', 'brides'], 'Who was the money for? Tap 2 words.', 'For <b>poor brides</b>, so they could marry.'),
    T(CH[1], ['chained'], 'What was done to the rabbanim? Tap the word.', 'They were <b>chained</b>.'),
    T(CH[3], ['yeshiva'], 'What did Rabbi Chushiel open? Tap the word.', 'He opened a <b>yeshiva</b>.'),
    W(RT, CH[4] + ' Why did nobody know him?', ['Binyamin', 'He was a stranger in torn clothes.'], ['Chaim', 'He hid behind a door.'], 0, 'Binyamin reads the clue: <b>torn clothes</b>, and he was new.', { c: ['Avrumi', 'He did not come in.'], pay: 'Binyamin read the clue!' }),
    T(CH[5], ['clearly'], 'How did Rabbi Moshe explain it? Tap the word.', 'He explained it <b>clearly</b>.'),
    T(CH[6], ['instead'], 'Tap the word: Rav Nasan gave his place.', 'The stranger should be dayan <b>instead</b> of him.'),
    P('Where did Rabbi Moshe become the rav?', CH[6], ['in Cordoba', 'in Bari', 'in Egypt'], 0, 'He was freed <b>in Cordoba</b>, in Spain.')
  ],
  L3: [
    So(BG, BG2, [['The warship caught their boat.', 0], ['Rabbi Shemaryahu led Egypt.', 1], ['Rabbi Moshe sat in torn clothes.', 0], ['Rabbi Moshe became the rav.', 1]], 'Bad: <b>caught, torn clothes</b>. Good from it: <b>led Egypt, the rav</b>.'),
    P('In how many places does the theme show?', '', ['three: Egypt, Africa, Spain', 'one: the warship that caught them', 'none at all'], 0, 'In <b>Egypt, Africa and Spain</b>, good came from the bad.'),
    P('What does Rav Nasan teach?', CH[6], ['A great person is humble.', 'A dayan must always win every argument.', 'Old clothes are best.'], 0, 'He gave his place: <b>a great person is humble</b>.'),
    W(RT, 'Is this the theme? Rabbis can be caught at sea.', ['Avrumi', 'No. That is one event, not a lesson.'], ['Naftali', 'Yes. It is in the story.'], 0, 'Avrumi knows: a theme is <b>a lesson</b> for every part, not one event.', { c: ['Chaim', 'Yes. It is the first part.'] }),
    B('Hashem can turn bad into good.', 'Build the theme.', 'The theme: <b>Hashem can turn bad into good</b>.', ['captives']),
    P('Which part does NOT show the theme?', '', ['They sailed from Bari.', 'Rabbi Chushiel opened a yeshiva.', 'Torah grew in Spain.'], 0, 'Sailing from Bari is before the bad thing. <b>It does not show good from bad.</b>'),
    P('Why check more than one part?', '', ['A theme fits the whole story.', 'Every part of a story is always short.', 'The end is never true.'], 0, 'A theme fits <b>the whole story</b>, not one part.')
  ],
  big: { label: 'My theme map', pic: MAP, alt: MAPALT,
    lines: ['<b>Map the theme.</b>', 'The bad thing, then the good in each land.'],
    steps: [
      T(CH[1], ['slaves'], 'The bad thing: what were they sold as?', 'They were sold as <b>slaves</b>.', { to: 'Bad: sold as slaves.' }),
      T(CH[2], ['Egypt'], 'Good from it: tap the land.', 'He led Torah in all of <b>Egypt</b>.', { to: 'Egypt: Rabbi Shemaryahu leads.' }),
      T(CH[3], ['talmidim'], 'Who grew up there? Tap the word.', 'Great <b>talmidim</b> grew up in his yeshiva.', { to: 'Africa: a yeshiva and talmidim.' }),
      T(CH[6], ['grew'], 'What did Torah do in Spain? Tap the word.', 'Torah <b>grew</b> in Spain.', { to: 'Spain: Torah grew.' }),
      P('So what is the theme?', '', ['Hashem can turn bad into good.', 'Ships at sea are always dangerous.', 'Spain is far.'], 0, 'It fits every land: <b>Hashem can turn bad into good</b>.', { to: 'Theme: Hashem can turn bad into good.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote the theme. What went wrong?', wrote: 'Chaim writes: <b>The theme is captives.</b>',
    opts: ['Captives is a topic. A theme is a lesson.', 'Captives needs a capital letter.', 'A theme must be a long word.'], right: 0,
    why: 'Captives is what it is <b>about</b>. A theme is a <b>lesson</b> said in a sentence.', pay: 'A theme is a lesson!',
    fix: B('Good can come from a bad thing.', 'Fix it. Build a theme.', 'A lesson for life: <b>good can come from a bad thing</b>.', ['captives'], { show: fixit('The theme is captives.') }) },
  mixed: [
    P('Which question word fits?', 'Answer: <b>Rav Nasan</b>', ['Who', 'Where', 'When'], 0, 'A person: <b>Who</b>.'),
    P('What does a summary keep?', '', ['the big points', 'every small detail', 'only the title'], 0, 'A summary keeps <b>the big points</b>.'),
    P('How did Binyamin change in The Last Box?', '', ['careless, then careful', 'careful, then careless', 'sad, then angry'], 0, 'He dropped boxes, then set them down gently: <b>careless, then careful</b>.'),
    P('Which is a theme?', '', ['Do not give up.', 'a race', 'a long road'], 0, 'A lesson: <b>do not give up</b>.')
  ],
  check: [
    So(TT, BINS, [['the sea', 0], ['Good can come from bad.', 1], ['a beis medrash', 0], ['A great person is humble.', 1]], 'Topics: <b>the sea, a beis medrash</b>. Themes: <b>the lessons</b>.'),
    T(CH[0], ['Bari'], 'Where did they sail from? Tap the word.', 'They sailed from <b>Bari</b>, in Italy.'),
    T(CH[4], ['torn', 'clothes'], 'What did Rabbi Moshe wear? Tap 2 words.', 'He sat in <b>torn clothes</b>.'),
    So(BG, BG2, [['They were sold as slaves.', 0], ['Rabbi Chushiel opened a yeshiva.', 1], ['Nobody knew Rabbi Moshe.', 0], ['Torah grew in Spain.', 1]], 'Bad: <b>sold, unknown</b>. Good from it: <b>a yeshiva, Torah in Spain</b>.'),
    W(RT, 'What is the theme?', ['Tzvi Hirsch', 'Hashem can turn a bad thing into good.'], ['Avrumi', 'Four rabbanim went on a boat.'], 0, 'Tzvi Hirsch gives a lesson that fits <b>every part</b>.', { c: ['Naftali', 'Cordoba is in Spain.'] }),
    T(CH[5], ['stare'], 'What did everyone do? Tap the word.', 'Everyone turned to <b>stare</b>.'),
    P('Which is a topic?', '', ['captives', 'Good can come from bad.', 'A great person is humble.'], 0, 'A word or two: <b>captives</b>.'),
    P('What does Rav Nasan teach?', CH[6], ['A great person is humble.', 'Always sit in front of everyone.', 'Never ask a question.'], 0, 'He gave his place: <b>humble</b>.'),
    P('Where does the theme show?', '', ['in many parts of the story', 'only in the first part of the story', 'only in the title'], 0, 'A theme shows up <b>in many parts</b>.'),
    P('Which part shows good from bad?', '', ['Rabbi Shemaryahu led Egypt.', 'The warship caught their boat.', 'They sailed from Bari.'], 0, 'After he was freed, <b>he led Egypt</b>.'),
    P('How do you say a theme?', '', ['as a lesson for anyone', 'as one word', 'as the place where it happens'], 0, 'Say it <b>as a lesson for anyone</b>.'),
    P('Why did they sail at first?', CH[0], ['to collect money for poor brides', 'to find new lands far across the sea', 'to fight the warship'], 0, 'They sailed <b>for poor brides</b>.')
  ],
  done: { say: 'I can find the theme!', pic: MAP, alt: MAPALT,
    made: 'My theme map', home: 'Tell someone the story of the four captives. What lesson does it teach?' }
});
