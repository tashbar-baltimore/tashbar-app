/* v2/app/g4-words/ws3.js: Grade 4 Word Study, Unit 3 (Long e). Code WS.G4.U03.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 3: her skill and words (evening squeaky reef concrete honey).
   Added (same pattern, until the full list is in): sleep, peach, speed, cheap, these, even, valley, money, key. Our own sentences.
   New rule: long e can be ee (reef), ea (peach), e_e (these), e alone at the end of a syllable (e-ven), and ey or y at the end (honey).
   Builds on: Unit 2 (long a). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws3', skill: 'I can spell long e many ways.', builds: 'Unit 2: long a six ways; Level 2 Unit 14: long e', teams: 'ee|ea|ey|qu',
groups: [
 { blank: 'ee|ea', bin: 'ee, ea', tap: 'ee or ea', words: ['reef', 'sleep', 'speed', 'squeaky', 'peach', 'cheap'] },
 { blank: 'e(?<k>[^aeiou]+)e$', bin: 'e_e', tap: 'e_e', words: ['these', 'concrete', 'scene', 'complete'] },
 { blank: 'ey$', bin: 'ey', tap: 'ey at the end', words: ['honey', 'valley', 'money', 'key'] }
],
SENT: {
 reef: 'Fish swim near the ___ in the sea.', sleep: 'Say Shema before you go to ___.', speed: 'Slow down! Watch your ___.', squeaky: 'The old door is ___.', peach: 'Ima cut a ripe ___ for dessert.', cheap: 'The pen was ___, only a dime.',
 these: 'Are ___ your shoes?', scene: 'The first ___ of the play was funny.', complete: 'Is your homework ___?', concrete: 'The sidewalk is made of ___.', even: 'Two, four and six are ___ numbers.', evening: 'We daven Maariv in the ___.',
 honey: 'We dip apples in ___ on Rosh Hashanah.', valley: 'A river runs through the ___.', money: 'Put your ___ in the tzedakah box.', key: 'Abba has the ___ to the shul.'
},
CLUE: { reef: 'a ridge of rock or coral in the sea', concrete: 'hard stuff for sidewalks', evening: 'the end of the day', valley: 'low land between hills', squeaky: 'making a high, sharp sound', cheap: 'it does not cost much' },
RHY: [ ['beef', ['reef', 'leaf'], ['ref', 'key']], ['deep', ['sleep', 'keep'], ['dip', 'peach']], ['funny', ['honey', 'money'], ['phone', 'even']], ['teach', ['peach', 'reach'], ['rich', 'these']], ['need', ['speed', 'seed'], ['nod', 'cheap']] ],
warm: [ ['eight', 'Chanukah has eight nights.'], ['tray', 'Put it on the tray.'] ],
review: [ ['drain', 'The water went down the drain.'], ['build', 'Let’s build a sukkah.'] ],
heart: [ ['people', 'Many people came.'], ['police', 'The police helped us.'], ['ski', 'Can you ski?'] ],
sortSay: 'Sort by the long e spelling.', sortHint: 'Tap 🔊. Is it ee, ea, e_e or ey?',
/* THE SCENE (WS4, order WS4-1 #3, arrived 2026-12-21): the fruit stand before Rosh Hashanah. He puts each word on the honey jars of its long e spelling and writes each word on the tablecloth. What grows: the pictures of the words come in. */
scene: { pic: '/pics/ws4-sc-fruit-stand.webp', alt: 'A fruit stand: a boy and his grandfather behind six honey jars with blank labels',
 places: [ { x: 23, y: 62, w: 26, h: 14 }, { x: 50, y: 62, w: 26, h: 14 }, { x: 77.5, y: 62, w: 26, h: 14 } ],
 at: { x: 50, y: 89, w: 44 },
 grows: { pieces: ['/pics/ws-w-peach.webp', '/pics/ws-w-honey.webp', '/pics/ws-w-valley.webp', '/pics/ws-w-key.webp'], size: 7, n: 10, path: [[79, 21], [97, 21], 0] } },
today: 'Long e has many spellings.',
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Yehuda', pic: '/pics/ws4-pose-yehuda-think.webp' }, { name: 'Binyamin', pic: '/pics/core-c45-cast-binyamin.webp' } ],
hook: { label: 'Sweet honey', title: 'Long e, many ways.', pic: '/pics/ws4-sc-fruit-stand.webp', alt: 'A boy and his grandfather behind six honey jars',
 pair: [ { text: 'Bees make sweet <b>honey</b>.', pic: '/pics/ws-w-honey.webp', alt: 'A jar of honey with a wooden dipper' },
         { text: 'A <b>bee</b> sat on a flower.', pic: '/pics/ws-w-bee.webp', alt: 'A honeybee on a flower' } ],
 point: 'Honey and bee both say long e. Long e can be spelled ey, ee, ea or e_e.' },
hookb: { kind: 'pick', say: 'Which word ends with long e?', show: '<p class="spsent">Long e says its name: e, like <b>bee</b>.</p>', opts: ['honey', 'hen'], right: 0, n: 'honey',
 why: '<b>Honey</b>: h · o · n · ey. Here ey at the end says long e.', pay: 'The team ey can say long e!' },
teach: [
 { label: 'ee', title: 'Watch me spell <em>reef</em>.', parts: ['r', 'ee', 'f'], notes: ['/r/. Write <b>r</b>.', 'Long e. Write <b>ee</b>.', '/f/. Write <b>f</b>.'], end: 'The team ee says long e: reef.', we: { w: 'sleep', hint: 'Long e: ee, like reef.' } },
 { label: 'ea', title: 'Now <em>peach</em>.', parts: ['p', 'ea', 'ch'], notes: ['/p/. Write <b>p</b>.', 'Long e. Here it is <b>ea</b>.', '/ch/. After ea, write just <b>ch</b>.'], end: 'The team ea says long e: peach.', we: { w: 'cheap', hint: 'Long e: ea, like peach.' } },
 { label: 'ey', title: 'Now <em>valley</em>.', parts: ['v', 'a', 'll', 'ey'], notes: ['/v/. Write <b>v</b>.', 'Short a. Write <b>a</b>.', '/l/. Write <b>ll</b>.', 'Long e at the end. Here it is <b>ey</b>.'], end: 'The ey at the end can say long e: valley, honey.', we: { w: 'honey', hint: 'Long e at the end: ey.' } },
 { label: 'e_e', title: 'Now <em>these</em>.', parts: ['th', 'e', 's', 'e'], notes: ['/th/. Write <b>th</b>.', 'Long e. Write <b>e</b>.', '/z/. Here it is <b>s</b>.', 'Add a silent <b>e</b>. It makes e say its name.'], end: 'e, then s, then silent e: these.', we: { w: 'scene', hint: 'e, then n, then silent e.' } }
],
who: { kind: 'who', say: 'How do you spell "money"? Who’s right?', show: '<p class="spsent">Put your ___ in the tzedakah box.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-c45-cast-dovid.webp', say: 'money' }, { name: 'Tzvi Hirsch', pic: '/pics/core-c45-cast-tzvi.webp', say: 'monee' } ], right: 0, c: 'muney',
 why: 'Long e at the end of money is <b>ey</b>: <b>money</b>, like honey.', pay: 'Dovid used ey!', hint: 'It ends like honey.' },
we3: { w: 'sleep', hint: 'Here long e in the middle is ee.' },
par: { who: 'Yehuda', pic: '/pics/bees-on-flower-pollen.webp', alt: 'Bees on a flower',
 text: 'In the eavening we went to the lake. Abba had the kee to the hut. Ima brought a ripe peech. We saw fish by the reaf. The door was squeeky. I could not sleap, so I read a sefer.',
 fix: [['eavening', 'evening'], ['peech', 'peach'], ['kee', 'key'], ['reaf', 'reef'], ['squeeky', 'squeaky'], ['sleap', 'sleep']] },
oops: { say: 'Avrumi spelled concrete as concreet. Why is it wrong?', pic: '/pics/core-c45-cast-avrumi.webp', alt: 'Avrumi',
 wrote: 'The sidewalk is made of <b>concreet</b>.', opts: ['The last part is e_e: e, t, silent e.', 'It should be ea.', 'It ends in ey.'], right: 0, n: 'e_e',
 why: 'con · cr · e · te: e, t, silent e. <b>Concrete</b>.', pay: 'e_e!', w: 'concrete' },
done: { say: 'I can spell long e many ways!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
