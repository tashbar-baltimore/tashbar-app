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
/* Z-READ 2026-12-22: rebuilt against the faults Meir found in r7-2 (MONDAY START HERE, section 3). SHAPE (TEACH-PRACTICE-DEEPEN
   1b, a game follows: The Word Tower floor R8-1): warm-up, ONE walk through the story in its order (Watch me then Together:
   1 part 2, the bad thing; 2 parts 3, 4 and 7, good from it again and again; 3 say it as a lesson for anyone), a short try of
   6, the check on a NEW story (CK, The Broken Arm), never the taught one (gr-unit.js C.short). Copy taps gone ("Where did
   they sail from? Tap the word"); the warm-up "Why did the rabbanim sail?" now shows its text; REV-RD78 MUST (the tap item
   with no word named) gone. */

var So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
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
/* a new story for the check */
var CK = [
  'In the summer, Shloimy broke his arm in the first week of camp. He could not swim or play ball.',
  'Every day Shloimy sat by the lake. An old camp worker, Reb Leib, sat with him and taught him to play chess.',
  'In the second month, a new boy came who spoke little English. Nobody played with him. Shloimy asked him to play chess.',
  'By the end of camp, the new boy had a friend. Shloimy was the best chess player in his bunk.',
  'On the last night, Shloimy said that his broken arm had given him his best summer.'
];
/* the scene: Dot's map of the Mediterranean with the routes from Bari (order R78-2-1) */
var MAP = '/pics/rd8-four-captives-map.webp', MAPALT = 'An old map of the Mediterranean Sea: dotted sea routes go from Bari to Alexandria, Kairouan and Cordoba';
/* POOL-CHK-RD-FIX 2026-12-23 (COORD's look: one picture, nothing in the scene moves as he answers): the voyage on the map. Each part of
   the story he answers right about lights its place on the map (Bari, the sea where the warship caught them, Alexandria, Kairouan,
   Cordoba) with a gold ring and a star, and the glowing marker moves there: the four captives' journey fills in as he proves the theme
   in each part. A place lights when a right answer's question is on that part of the story or names the place. */
var PLACES = [{ x: 57, y: 37.5, n: 'Bari', parts: [0], re: /\bBari\b/ }, { x: 62, y: 49, n: 'the sea', parts: [1], re: /warship|at sea|Ibn Rumahis/ },
  { x: 80.5, y: 78.5, n: 'Alexandria', parts: [2], re: /Alexandria|Shemaryahu/ }, { x: 39.5, y: 70, n: 'Kairouan', parts: [3], re: /Kairouan|Chushiel/ },
  { x: 10, y: 49.5, n: 'Cordoba', parts: [4, 5, 6], re: /Cordoba|Rabbi Moshe|Rav Nasan/ }];
var LIT = [], LAST = -1;
var VOYAGE = function (grew) {
  var it = window.__ai, now = [];
  if (grew && it && (window.__pv || {}).id !== 'check') { var txt = JSON.stringify([it.show || '', it.find || it.n || it.ansText || '', it.kind === 'sort' ? it.cards : '']);   /* only what he answered right: never a decoy he left */
    PLACES.forEach(function (p, i) { if (p.parts.some(function (k) { return txt.indexOf(CH[k].slice(0, 40)) >= 0; }) || p.re.test(txt)) now.push(i); }); }
  var fresh = now.filter(function (i) { return LIT.indexOf(i) < 0; }).slice(0, 1); now = fresh.length ? fresh : now.slice(-1);   /* one new place per right answer: the voyage fills in step by step */
  now.forEach(function (i) { if (LIT.indexOf(i) < 0) LIT.push(i); LAST = i; });
  return '<style>#pvsc .pv-note{width:21%;top:2%;bottom:auto}</style>' + PLACES.map(function (p, i) { var on = LIT.indexOf(i) >= 0;
    return on ? '<span class="vy' + (i === LAST ? ' here' : '') + (now.indexOf(i) >= 0 ? ' new' : '') + '" style="left:' + p.x + '%;top:' + p.y + '%"><i>\u2B50</i></span>' : ''; }).join('') +
    (LIT.length ? '<b class="vycount">' + LIT.length + ' of 5 places proved</b>' : '');
};
document.head.insertAdjacentHTML('beforeend', '<style>.vy{position:absolute;transform:translate(-50%,-50%);width:4.5%;aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 3px #f2b705,0 0 12px 4px rgba(255,190,30,.8)}' +
  '.vy i{position:absolute;left:55%;bottom:65%;font-style:normal;font-size:clamp(11px,1.5vw,18px);line-height:1;background:#5a3a08;border-radius:50%;padding:3px;box-shadow:0 1px 4px rgba(0,0,0,.4)}' +
  '.vy.here{animation:vypulse 1.6s ease-in-out infinite}.vy.new{animation:vypop .6s cubic-bezier(.2,1.6,.4,1),vypulse 1.6s ease-in-out .6s infinite}' +
  '@keyframes vypulse{50%{box-shadow:0 0 0 5px #f2b705,0 0 22px 8px rgba(255,190,30,.85)}}@keyframes vypop{0%{transform:translate(-50%,-50%) scale(2.2);opacity:0}100%{transform:translate(-50%,-50%) scale(1);opacity:1}}' +
  '.vycount{position:absolute;left:2%;top:3%;background:#e6a700;color:#fff;font-size:clamp(12px,1.3vw,15px);padding:3px 10px;border-radius:10px;box-shadow:0 2px 6px rgba(0,0,0,.3)}' +
  '@media (prefers-reduced-motion:reduce){.vy.here,.vy.new{animation:none}}</style>');
GRU({
  id: 'rd-r8-1', code: 'RDG.L08.01', game: { game: 'word-tower', skill: 'RDG.L08.01' }, shufPicks: true, short: true,
  grower: { label: 'Theme map', slots: 24 },
  scene: { pic: MAP, alt: MAPALT, over: VOYAGE },
  skill: 'I can find the theme of a long story and show it in more than one part.',
  builds: 'Level 7, Lesson 5: ask your own questions',
  photos: [[MAP, MAPALT], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'The Four Captives', title: 'Theme across a long story', pic: MAP, alt: MAPALT,
    lines: ['<b>The Four Captives</b>', 'Four rabbanim are caught at sea.', 'Today: the lesson a whole story teaches.'] },
  hookb: P('Is being caught at sea good or bad?', CH[1], ['bad, it looks like the end', 'good, they wanted to go to sea', 'it does not matter'], 0, 'It looks very bad. <b>Read on to see what Hashem made of it.</b>', { pay: 'Now read on!' }),
  warm: [
    P('Which question word fits?', 'Answer: <b>in Cordoba</b>', ['Where', 'Who', 'When'], 0, 'A place: <b>Where</b>.'),
    P('Is this answer right there? Why did they sail?', CH[0], ['yes, in one line', 'no, I must think', 'no answer at all'], 0, 'One line says it: <b>to collect money for poor brides</b>.')
  ],
  /* one walk through the story, in its order */
  teach: [
    { label: 'the bad thing', title: 'Step 1: a bad thing happens', text: 'The rabbanim were chained and carried off to be sold as slaves.',
      steps: [['Part 2: the rabbanim are <b>chained</b> and <b>sold as slaves</b>.', [3, 9, 10, 11], 'hB'], ['It looks like the end. Ask: what will come of it?', [], 'hB']],
      end: 'Step 1: notice the bad thing. Then read on.' },
    { label: 'again and again', title: 'Step 2: find it again and again', text: 'Soon he was the leader of Torah in all of Egypt.',
      steps: [['Part 3: Rabbi Shemaryahu is freed. He becomes <b>the leader of Torah</b> in Egypt.', [4, 5, 6], 'hA'], ['Part 4: Rabbi Chushiel opens a yeshiva. Part 7: Torah grows in Spain.', [], 'hA'], ['Bad, then good, three times. That is the theme showing.', [], 'hD']],
      end: 'Step 2: a theme shows up again and again. Check it in more than one part.' },
    { label: 'a lesson for life', title: 'Step 3: say it as a lesson', text: 'Hashem can turn a bad thing into good.',
      steps: [['The topic is what it is about, in a few words: <b>captives</b>.', [], 'hB'], ['The theme is a lesson, in a sentence, for anyone.', [0, 1, 2, 3, 4, 5, 6, 7], 'hA']],
      end: 'Step 3: a topic is said in a few words. A theme is a lesson for life.' }
  ],
  we: [
    So(BG, BG2, [['They were chained.', 0], ['Rabbi Chushiel opened a yeshiva.', 1], ['They were sold as slaves.', 0], ['Torah grew in Spain.', 1]], 'Bad: <b>chained, sold</b>. Good from it: <b>a yeshiva, Torah in Spain</b>.', { hint: 'Step 1: did it hurt, or did it help Torah grow?' }),
    P('Which part shows the same pattern again?', CH[3], ['Rabbi Chushiel was freed and opened a yeshiva.', 'The warship of Ibn Rumahis caught their boat at sea.', 'The four rabbanim sailed away from Bari in Italy.'], 0, 'Freed, then a yeshiva: <b>bad, then good</b> again.', { hint: 'Step 2: find a bad thing that became good.' }),
    W(RT, 'What is the theme of the whole story?', ['Yehuda', 'Hashem can turn a bad thing into good.'], ['Naftali', 'Ships sail on the sea.'], 0, 'Yehuda says it as a lesson, and it fits <b>every part</b>.', { c: ['Chaim', 'Rabbi Moshe wore torn clothes.'], hint: 'Step 3: a lesson that fits every part.', pay: 'Yehuda found the theme!' })
  ],
  levels: ['Level 1: topic or theme', 'Level 2: The Four Captives', 'Level 3: the theme in every part'],
  L1: [
    So(TT, BINS, [['Captives', 0], ['Hashem can turn bad into good', 1], ['A ship at sea in a storm', 0], ['Be humble', 1]], 'Topics: <b>captives, a ship</b>. Themes: <b>the lessons</b>.'),
    F('Tap every theme.', ['A lost dog', 'Be honest even when it is hard', 'The dog ran into the park', 'A friend helps when it counts'], ['Be honest even when it is hard', 'A friend helps when it counts'], 'Themes are lessons for anyone: <b>be honest, a friend helps</b>. The dog running is a thing that happens, not a lesson.'),
    P('Which is a topic?', '', ['A lost dog', 'Be honest even when it is hard', 'Hard work pays off in the end'], 0, 'What it is about, not a lesson: <b>a lost dog</b>.'),
    P('How do you say a theme?', '', ['as a lesson for anyone', 'as one word', 'as the place where it happens'], 0, 'Say it <b>as a lesson for anyone</b>.')
  ],
  L2: [
    So(BG, BG2, [['They were sold as slaves.', 0], ['Rabbi Shemaryahu led Egypt.', 1], ['Nobody knew Rabbi Moshe.', 0], ['Rabbi Moshe became the rav.', 1]], 'Bad: <b>sold, unknown</b>. Good from it: <b>leading Egypt, the rav of Cordoba</b>.'),
    P('Why did nobody know Rabbi Moshe?', CH[4], ['He sat at the back in torn clothes.', 'He had never been to a beis medrash.', 'He would not tell anyone his name.'], 0, 'At the back, <b>in torn clothes</b>: he looked like a poor stranger.'),
    P('Why did Rav Nasan give up his place?', CH[5], ['Rabbi Moshe explained what he could not.', 'Rav Nasan was too old to be dayan.', 'The people asked him to leave Cordoba.'], 0, 'Rav Nasan could not explain it. <b>Rabbi Moshe could.</b>'),
    W(RT, CH[6] + ' What else does Rav Nasan teach?', ['Binyamin', 'A great person is humble.'], ['Chaim', 'Always sit in the front.'], 0, 'He gave his own place to a stranger: <b>a great person is humble</b>.', { c: ['Dovid', 'Never ask a hard question.'], pay: 'Binyamin found a second theme!' })
  ],
  L3: [
    F('Tap every part that shows good from bad.', ['Rabbi Shemaryahu led Torah in Egypt.', 'The warship caught their boat.', 'Rabbi Chushiel opened a yeshiva.', 'They sailed from Bari.'], ['Rabbi Shemaryahu led Torah in Egypt.', 'Rabbi Chushiel opened a yeshiva.'], 'After each was freed, Torah grew: <b>Egypt, the yeshiva</b>.'),
    P('Why check a theme in many parts?', '', ['It must fit the whole story.', 'The first part is always the theme of the story.', 'All the parts are the same length.'], 0, 'One part can fool you. A theme <b>fits the whole story</b>.'),
    So(TT, BINS, [['The sea', 0], ['Good can come from bad', 1], ['A beis medrash in Spain', 0], ['A great person is humble', 1]], 'Topics: <b>the sea, a beis medrash</b>. Themes: <b>the lessons</b>.'),
    P('Which part does NOT show good from bad?', '', ['They sailed from Bari to help poor brides.', 'Rabbi Moshe was freed and became the rav.', 'Rabbi Chushiel was freed and taught talmidim.'], 0, 'Sailing came <b>before</b> the bad thing. The others show good after it.')
  ],
  check: [
    So(TT, BINS, [['A broken arm at camp', 0], ['A hard time can bring good', 1], ['Summer camp', 0], ['Be a friend to someone alone', 1]], 'Topics: <b>a broken arm, camp</b>. Themes: <b>the lessons</b>.'),
    So(BG, BG2, [['Shloimy broke his arm.', 0], ['He learned to play chess.', 1], ['He could not swim.', 0], ['The new boy found a friend.', 1]], 'Bad: <b>the arm, no swimming</b>. Good from it: <b>chess, a friend</b>.', { show: '<p class="spsent">' + CK[0] + ' ' + CK[3] + '</p>' }),
    F('Tap each good thing from the hard time.', ['Reb Leib taught him chess.', 'He could not play ball.', 'He was the best chess player in his bunk.', 'He broke his arm in the first week.'], ['Reb Leib taught him chess.', 'He was the best chess player in his bunk.'], 'Good that came from the broken arm: <b>chess, and the best in his bunk</b>.', { show: '<p class="spsent">' + CK[1] + ' ' + CK[3] + '</p>' }),
    F('Tap every theme.', ['A lake', 'Good can come from a hard time', 'Shloimy sat by the lake every day', 'A kind word can make a friend'], ['Good can come from a hard time', 'A kind word can make a friend'], 'Lessons for anyone: <b>good from a hard time, a kind word</b>. Sitting by the lake is a thing that happens.'),
    W(RT, CK[4] + ' What is the theme of Shloimy\'s story?', ['Tzvi Hirsch', 'A hard time can bring something good.'], ['Avrumi', 'Shloimy went to camp in the summer.'], 0, 'Tzvi Hirsch gives a lesson that fits <b>every part</b>.', { c: ['Naftali', 'Chess is the best game.'] }),
    P('Which is the topic?', '', ['A broken arm at camp', 'A hard time can bring good', 'Be kind to a new boy'], 0, 'A few words, not a lesson: <b>a broken arm at camp</b>.'),
    P('What second theme does part 3 teach?', CK[2], ['Be a friend to someone who is alone.', 'Chess is a hard game to learn well.', 'New boys should learn English first.'], 0, 'Nobody played with him, and Shloimy did: <b>be a friend to someone alone</b>.'),
    P('Why did Shloimy learn chess?', CK[0] + ' ' + CK[1], ['His arm kept him out of sports.', 'His Abba sent him a chess set in the mail.', 'He wanted to beat the new boy at it.'], 0, 'He could not swim or play ball (part 1), so he sat with Reb Leib: <b>his arm kept him out</b>.'),
    P('Why does Shloimy call it his best summer?', CK[4], ['Good came from his broken arm.', 'He swam more than anyone else at camp.', 'His arm did not hurt him at all.'], 0, 'Chess and a new friend: <b>good came from his broken arm</b>.'),
    P('How do you check a theme?', '', ['See that it fits more than one part.', 'Read only the very last line of the story.', 'Count how many names are in it.'], 0, 'A theme <b>fits more than one part</b>.'),
    P('Which is said as a theme?', '', ['A friend can help you through a hard time', 'Shloimy at camp', 'A broken arm'], 0, 'A theme is a lesson for anyone: <b>a friend can help you through a hard time</b>.'),
    P('What is a topic?', '', ['what a story is about, in a few words', 'the lesson it teaches', 'the last line'], 0, 'A topic: <b>what it is about</b>, in a few words.')
  ],
  done: { say: 'I can find the theme!', pic: MAP, alt: MAPALT,
    made: 'My theme map', home: 'Tell someone the story of the four captives. What lesson does it teach?' }
});
