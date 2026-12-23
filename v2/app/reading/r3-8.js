/* v2/app/reading/r3-8.js: Reading Level 3, Lesson 8: A mashal: who is like who? (mashal and nimshal) (RDG.L03.08). Seat RD.
   SOURCE: her Reaching Higher (canva.md section 4): "A mashal: who is the lion like?"; her homophone review (see, sea; here, hear).
   The mashal is Rabbi Akiva's fox and fish (Berachos 61b): the fox calls the fish up onto the land; the fish answer that in the water
   they can live, on the land they can not. Nimshal: we are the fish, the Torah is the water. Told by Abba in our own story,
   The Little Red Ship, on the library's g1-ship pictures (Hop calls a toy fish up onto a toy ship and falls in). Kodesh: looked at by
   a rebbe after it is live. Engine: ../grammar/gr-unit.js as it is. Rule 11: present tense; no -ed/-ing/-est word over 4 letters.
   Rules taught: a mashal is a little story that teaches a big idea; the nimshal tells who is like who; ask why they are alike.
   Two-right test: every 'who is X like?' offers the one match the nimshal on screen gives and two things from the same story that do
   not match; here/hear and see/sea blanks have 3 choices (one sound-alike, one other word), each pinned by its sentence.
   Who's right?: Binyamin (we), Chaim (L2), Yehuda (check). Builds on: Level 3, Lesson 7 (first, next, finally). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WF = 'Which word fits?';
var CH = [
  'It is a hot day. Abba fills a big tub with water. Shmuli and Eli fan their faces.',
  'Shmuli sets his little red ship in the tub. Eli adds a toy fish and a toy duck.',
  'Hop sees the fish. He jumps up on the ship. Eli talks in a Hop voice: “Come up here, little fish! It is dry up here!”',
  'Splash! The ship tips. Hop falls in the water. The boys laugh.',
  'Abba sits by the tub. “That is like a mashal from Rabbi Akiva,” he says. “Here it is.”',
  'A fox sees fish in a river. “Come up here on the land with me,” says the fox. “Here you will be safe from the nets.”',
  'The fish say, “No! In the water we can live. On the land we can not live!”',
  'Abba says, “We are like the fish. The Torah is like the water. We stay in the Torah, even when it is hard.”'
];
/* RD-NEWCHECK2: the check is on a NEW story, "The Shamash" (library photo chanukah-menorah-all-lit, not used elsewhere in reading).
   The mashal is Chazal's candle (Rashi, Bamidbar 11:17: like a candle that lights many and loses nothing); nimshal: Moshe shares his
   spirit with the seventy elders and has no less. Kodesh: looked at by a rebbe after it is live. Then 2 questions on The Little Red Ship. */
var NS = { title: 'The Shamash', pic: '/pics/chanukah-menorah-all-lit.webp', alt: 'A Chanukah menorah with all its candles lit',
  text: 'It is Chanukah. Dov and Zeidy stand by the menorah. Zeidy lights the shamash. With it, he lights one candle, then two, then all eight. Dov looks at the shamash. \u201cIt gives its light to eight candles,\u201d he says. \u201cIs its light less now?\u201d \u201cNo,\u201d says Zeidy. \u201cIt is just as bright. This shamash is a mashal from Chazal. Here is the nimshal. Moshe shares his spirit with seventy elders. Like the shamash, he does not have less. You can teach Torah and not have less too.\u201d' };
RDU({
  checkStory: NS,
  pages: CH, pics: ['/pics/g1-ship-p1.webp', '/pics/g1-ship-p5.webp', '/pics/g1-ship-p6.webp', '/pics/g1-ship-p7.webp', '/pics/g1-ship-p8.webp', '/pics/rd3-mashal-fox-fish.webp', '/pics/rd3-mashal-fox-fish.webp', '/pics/g1-ship-p3.webp'],
  alts: ['On a hot day Shmuli and Eli fan themselves in the backyard while Abba carries a big metal tub of water', 'Shmuli puts a toy fish and Eli puts a yellow duck on a little red ship in the tub while Hop watches', 'Hop jumps onto the tipping ship in the tub while Shmuli and Eli shout with their hands up', 'A giant splash from the tub soaks Shmuli, Eli and a surprised wet Hop, with the ship upside down in the water', 'Hop sleeps curled up on a striped towel in the sun while Shmuli and Eli tiptoe away with the ship, fingers to their lips', 'A fox on a riverbank calls to fish in the river.', 'A fox on a riverbank calls to fish in the river.', 'Eli points at the little red ship and the tub of water while Shmuli thinks and Hop peeks over the rim'],
  id: 'rd-r3-8', code: 'RDG.L03.08', game: { game: 'word-tower', skill: 'RDG.L03.08' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell who is like who in a mashal.',
  builds: 'Level 3, Lesson 7: first, next, finally',
  photos: [['/pics/g1-ship-p2.webp', 'Shmuli smiles and holds up his little red sailboat'], ['/pics/g1-ship-p6.webp', 'Hop jumps onto the tipping ship in the tub while Shmuli and Eli shout with their hands up'], ['/pics/g1-ship-p7.webp', 'Hop splashes into the tub as the toy ship tips over, while Shmuli and Eli laugh']],
  hook: { label: 'The Little Red Ship', title: 'Who is like who?',
    pic: '/pics/g1-ship-cover.webp', alt: 'Shmuli and Eli splash their hands in a tub of water with a little red sailboat, while Hop peeks from a flower pot',
    lines: ['<b>Hop jumps on a toy ship.</b>', 'Then Abba tells a mashal.', 'Today: find who is like who.'] },
  hookb: P('What does Abba fill?', CH[0], ['a big tub', 'a big cup', 'a big pot'], 0, 'It says: <b>Abba fills a big tub</b> with water.', { pay: 'A tub!' }),
  warm: [
    P('What comes first?', 'First, Abba fills the tub. Next, Shmuli sets in his ship.', ['Abba fills the tub.', 'Shmuli sets in his ship.', 'Hop falls in.'], 0, 'It says <b>First</b>: Abba fills the tub.'),
    P('What does soggy mean?', 'Hop is soggy. He drips on the grass.', ['very wet', 'very hot', 'very old'], 0, 'He drips: <b>very wet</b>.')
  ],
  teach: [
    { label: 'a mashal', title: 'A mashal is a story', text: 'A fox talks to the fish.',
      steps: [['In a <b>mashal</b>, a fox can talk!', [1, 2], 'hA'], ['It is a little story with a big idea.', [], 'hD']],
      end: 'A mashal is a little story that teaches a big idea.' },
    { label: 'the nimshal', title: 'Who is like who?', text: 'We are like the fish.',
      steps: [['The <b>nimshal</b> tells who is like who.', [2], 'hA'], ['<b>We</b> are like the <b>fish</b>.', [0, 4], 'hD']],
      end: 'The nimshal tells what the mashal means.' },
    { label: 'why alike', title: 'Why are they alike?', text: 'The Torah is like the water.',
      steps: [['Fish need <b>water</b> to live.', [5], 'hA'], ['We need the <b>Torah</b> to live.', [1], 'hD']],
      end: 'Ask: why are they alike? Fish need water. We need the Torah.' }
  ],
  we: [
    P('In the mashal, who talks to the fish?', CH[5], ['a fox', 'a duck', 'Hop'], 0, 'It says: <b>A fox</b> sees fish in a river.', { hint: 'Read the first words.' }),
    P('Who is like the fish?', CH[7], ['we are', 'the fox is', 'the nets are'], 0, 'Abba says: <b>We are like the fish.</b>', { hint: 'Find the word like.' }),
    T('The Torah is like the water.', ['Torah', 'water'], 'Tap 2 words: what is like what?', 'The <b>Torah</b> is like the <b>water</b>.', { hint: 'Look on both sides of like.' }),
    W(RT, 'The fox says, Come up here on the land. Who is the fox like?', ['Binyamin', 'Someone who wants to pull us out of the Torah.'], ['Avi', 'A good friend. He wants to help.'], 0, 'He calls the fish out of the water: the fox is like <b>someone who pulls us out of the Torah</b>.', { c: ['Dovid', 'A fish. He lives in the river.'], hint: 'Where does the fox want them to go?', pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: little mashals', 'Level 2: the fox and the fish', 'Level 3: see, sea, here, hear'],
  L1: [
    P('What is the boy like?', 'A seed needs water and sun to grow. A boy needs Torah and good friends to grow.', ['the seed', 'the sun', 'the water'], 0, 'Both need things to grow: the boy is like <b>the seed</b>.'),
    P('Who is the rebbe like?', 'A ship needs a captain to get home. We need our rebbe to show us the way.', ['the captain', 'the ship', 'home'], 0, 'Both show the way: <b>the captain</b>.'),
    P('What is the kind word like?', 'A candle lights a dark room. A kind word lights a sad heart.', ['the candle', 'the room', 'the heart'], 0, 'Both light things up: <b>the candle</b>.'),
    P('Who are the sticks like?', 'One stick can snap. Ten sticks in a bunch can not snap. So it is with friends who stick together.', ['friends', 'a fire', 'trees'], 0, 'Together they are strong: <b>friends</b>.'),
    P('Who is the boy like?', 'Ants work all summer, so they have food in winter. A boy who learns now will know a lot later.', ['the ants', 'the winter', 'the food'], 0, 'Both work now for later: <b>the ants</b>.'),
    P('What is a mashal?', '', ['a little story with a big idea', 'a list of words', 'a song about fish'], 0, 'A mashal is <b>a little story with a big idea</b>.')
  ],
  L2: [
    P('What does the fox say to the fish?', CH[5], ['Come up here on the land.', 'Swim far away from me.', 'Let us go to sleep.'], 0, 'It says: <b>Come up here on the land.</b>'),
    P('Why do the fish say no?', CH[6], ['In the water they can live.', 'The fox is too big.', 'The land is too hot.'], 0, 'They say: <b>In the water we can live.</b>'),
    W(RT, 'Abba says, We are like the fish. The Torah is like the water. What is the water like?', ['Chaim', 'The Torah. We need it to live.'], ['Yehuda', 'A bath. It is a hot day.'], 0, 'Abba says: <b>The Torah is like the water.</b>', { c: ['Naftali', 'The fox. He is by the water.'], pay: 'Chaim got it!' }),
    P('Whose mashal is it?', CH[4], ['Rabbi Akiva\'s', 'Hop\'s', 'Eli\'s'], 0, 'Abba says: a mashal from <b>Rabbi Akiva</b>.'),
    P('How is Hop like the fox?', CH[2], ['He calls the fish to come out of the water.', 'He has a long tail.', 'He is a big animal.'], 0, 'He calls: <b>Come up here, little fish!</b> Just like the fox.'),
    P('What should we do when it is hard?', CH[7], ['Stay in the Torah.', 'Go up on the land.', 'Jump in a tub.'], 0, 'Abba says: <b>We stay in the Torah, even when it is hard.</b>')
  ],
  L3: [
    So('Sort them.', ['see: with your eyes', 'sea: lots of water', 'hear: with your ears'], [['I ___ with my eyes.', 0], ['Fish swim in the ___.', 1], ['I ___ with my ears.', 2], ['Look! I ___ a ship.', 0], ['The ___ is deep.', 1], ['Shh! Do you ___ that sound?', 2]], 'Eyes: <b>see</b>. Lots of water: <b>sea</b>. Ears: <b>hear</b>.'),
    P(WF, '<b>Come up ___ on the land.</b>', ['here', 'hear', 'hair'], 0, 'A place: <b>here</b>.'),
    P(WF, '<b>Big fish live in the ___.</b>', ['sea', 'see', 'she'], 0, 'Lots of water: the <b>sea</b>.'),
    P(WF, '<b>Shh! I can ___ a sound.</b>', ['hear', 'here', 'hair'], 0, 'With your ears: <b>hear</b>.'),
    P(WF, '<b>Can you ___ the red ship?</b>', ['see', 'sea', 'she'], 0, 'With your eyes: <b>see</b>.'),
    B('Come up here.', 'Fix it. Build it.', 'A place: <b>here</b>.', ['hear'], { show: fixit('Come up hear.') })
  ],
  big: { label: 'The mashal card', pic: '/pics/rd3-mashal-fox-fish.webp', alt: 'A fox on a riverbank calls to fish in the river',
    lines: ['<b>Make a mashal card for the fox and the fish.</b>', 'Then fix see, sea, here and hear.'],
    steps: [
      P('Who is like the fish?', '', ['we are', 'the fox is', 'the land is'], 0, 'Abba says: <b>we are like the fish</b>.', { to: 'The fish: us' }),
      P('What is like the water?', '', ['the Torah', 'a tub', 'a river'], 0, '<b>The Torah</b> is like the water.', { to: 'The water: the Torah' }),
      P('Who is the fox like?', '', ['someone who pulls us out of the Torah', 'a good friend', 'a fish'], 0, 'He calls them out of the water: <b>someone who pulls us out</b>.', { to: 'The fox: someone who pulls us out of the Torah' }),
      P('What is the big idea?', '', ['We need the Torah to live.', 'Foxes can talk.', 'Fish can swim fast.'], 0, '<b>We need the Torah to live</b>, like fish need water.', { to: 'The big idea: we need the Torah to live.' }),
      B('I can hear the sea.', 'Fix it. Build it.', 'Ears: <b>hear</b>. Lots of water: <b>sea</b>.', ['hair'], { show: fixit('I can here the see.') }),
      So('Sort them.', ['in the mashal', 'in the nimshal', 'not in the story'], [['a fox', 0], ['fish in a river', 0], ['the Torah', 1], ['us', 1], ['a cat', 2], ['a cake', 2]], 'Mashal: <b>a fox, fish in a river</b>. Nimshal: <b>the Torah, us</b>.')
    ] },
  oops: { who: 'Naftali', say: 'Naftali read the mashal. What went wrong?', wrote: 'Naftali says: <b>The fox wants to help them.</b>',
    opts: ['The fox wants to pull them out of the water.', 'Fox needs a capital.', 'Help needs an s.'], right: 0,
    why: 'He calls them up onto the land, where they can not live. <b>The fox wants to pull them out.</b>', pay: 'Not a friend!',
    fix: B('The fox wants to pull them out.', 'Fix it. Build it.', 'He calls them out of the water: <b>he wants to pull them out</b>.', ['help'], { show: fixit('The fox wants to help them.') }) },
  mixed: [
    P('What does pant mean?', 'Eli runs fast. He puffs and pants.', ['breathes hard', 'sings', 'eats'], 0, 'After a fast run: <b>breathes hard</b>.'),
    P('Why does the ship tip?', CH[2] + ' ' + CH[3], ['Hop jumps on it.', 'The water is hot.', 'Eli lifts it.'], 0, '<b>Hop jumps up on the ship.</b> Splash!'),
    P(WF, '<b>Hop is wet ___.</b>', ['too', 'two', 'to'], 0, 'Also: <b>too</b>.'),
    P('What is the message of the mashal?', '', ['Stay with the Torah.', 'Fish are wet.', 'Foxes talk a lot.'], 0, '<b>Stay with the Torah.</b> We need it to live.')
  ],
  check: [
    P('Who is like the shamash?', NS.text, ['Moshe', 'the elders', 'Dov'], 0, 'Moshe shares and has no less: <b>Like the shamash, he does not have less.</b>'),
    P('Who are like the eight candles?', NS.text, ['the seventy elders', 'Zeidy', 'Dov'], 0, 'They get from Moshe, like candles from the shamash: <b>Moshe shares his spirit with seventy elders.</b>'),
    P('Is the shamash less bright now?', NS.text, ['No, it is not.', 'Yes, it is less.', 'It goes out.'], 0, 'Zeidy says: <b>It is just as bright.</b>'),
    P('What does Zeidy light first?', NS.text, ['the shamash', 'one candle', 'all eight'], 0, 'It says: <b>Zeidy lights the shamash.</b>'),
    P('What big idea does the mashal teach?', NS.text, ['When you share, you do not have less.', 'A menorah has eight candles.', 'Dov likes Chanukah.'], 0, 'Zeidy says it: <b>You can teach Torah and not have less too.</b>'),
    T(NS.text, ['bright'], 'How does the shamash shine? Tap the word.', 'It is just as <b>bright</b>.'),
    P(WF, '<b>Dov can ___ the light.</b>', ['see', 'sea', 'she'], 0, 'With his eyes: <b>see</b>.'),
    B('Come here and see.', 'Fix it. Build it.', 'A place: <b>here</b>.', ['sea'], { show: fixit('Come hear and see.') }),
    W(RT, 'A candle lights a dark room. A kind word lights a sad heart. What is the candle like?', ['Yehuda', 'A kind word. Both make things bright.'], ['Avrumi', 'A room. It is dark.'], 0, 'Both light things up: <b>a kind word</b>.', { c: ['Tzvi Hirsch', 'A heart. It is sad.'] }),
    P('What is the nest like?', 'A bird flies back to its nest at night. A boy comes back to shul each day.', ['shul', 'the bird', 'the night'], 0, 'Both are a place to come back to: <b>shul</b>.'),
    P('Back to The Little Red Ship. Who are we like?', CH[7], ['the fish', 'the fox', 'the ship'], 0, 'Abba says: <b>We are like the fish.</b>'),
    P('Back to The Little Red Ship. Why do the fish stay?', CH[6], ['They can live there.', 'The fox is in the water.', 'It is a hot day.'], 0, 'They say: <b>In the water we can live.</b>')
  ],
  done: { say: 'I can tell who is like who!', pic: '/pics/g1-ship-p8.webp', alt: 'Hop naps on a blanket in the sun while Shmuli and Eli walk off together',
    made: 'The mashal card', home: 'Tell your family the mashal of the fox and the fish.' }
});
