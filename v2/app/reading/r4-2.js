/* v2/app/reading/r4-2.js: Reading Level 4, Lesson 2: Why did he do it? A character's reason (RDG.L04.02). Seat RD.
   SOURCE: her Our Sages Showed the Way, story 2 (canva.md section 4), retold in our words in
   docs/v2-all/pieces/reading-sages/02-tzedakah-honor.md (Me'il Tzedakah; measured FK 3.7, Level 4), cut to 9 short chunks,
   every part kept. Strand: a word's meaning from the words around it (orphan, ashamed, embarrass, disguised, benefactor).
   Pictures: the library's diamond, coin jars and front door photos. Engine: ../grammar/gr-unit.js as it is.
   Rules taught: a reason tells why a person does something; what a person says or thinks often shows his reason;
   the reason fits what the person wants.
   Two-right test: every "why" item has one choice the story says or shows; the others are never in the story
   (a "he had no money" choice is proven false: "Soon he was rich"). Meaning picks: the sentence around the word pins one meaning.
   Who's right?: Yehuda (we), Binyamin (L2), Tzvi Hirsch (check); oops Avrumi. Builds on: Level 4, Lesson 1 (prove it). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
/* the teach steps light words by place: ix finds a phrase's places in the text (the stage's own word split) */
var ix = function (t, ph) { var w = t.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g), p = ph.match(/[A-Za-z0-9'\u2019]+|[.?!,]/g);
  for (var i = 0; i <= w.length - p.length; i++) { if (p.every(function (x, k) { return w[i + k] === x; })) return p.map(function (_, k) { return i + k; }); }
  throw new Error('ix: ' + ph); };
var RT = 'Who\'s right?', PR = 'Which sentence proves it?';
var CH = [
  'Once there was a poor orphan. He had no father and no mother. He slept on the street. He was cold and hungry.',
  'A kind, rich man took him home. He gave the boy food, clothes and a bed. He sent him to school.',
  'The boy grew up. He learned a trade, so he could work and make a living. Soon he was rich. But the kind man lost all his money.',
  'The man went to the young man for help. He felt ashamed to ask. At last he said in a quiet voice, “I lost all my money. Can you help me?”',
  'The young man thought, “I want to help him. But if he knows the money is from me, he will feel bad. I do not want to embarrass him.”',
  'So he said, “I am sorry. I have no money for you right now.” The man went home sad.',
  'Then the young man dressed a servant in torn clothes. The servant was disguised as a poor man. He sold the man a diamond for only one dinar. It looked real, so the man bought it.',
  'A few days later, the young man sent a second servant. He was dressed as a rich merchant. He paid one thousand dinar for the diamond!',
  'The man was rich again. “Hashem helped me!” he said. He never knew who sent the servants. The young man was glad. He helped his benefactor, and he kept the man\'s honor.'
];
var t1 = 'The young man said he had no money. He did not want to embarrass the man.',
  t2 = 'The young man thought the man would feel bad. He did not want the man to know.',
  t3 = 'He dressed a servant in torn clothes. He wanted to help the man with honor.';
var NS = { title: 'The Extra Juice Box', pic: '/pics/g2-bench-no-drink.webp', alt: 'In a spring park, one boy sits on a bench looking down with empty hands; a second boy stands beside him holding out a juice box',
  text: 'It was a warm day at the park. Chaim sat alone on a bench and looked down. His hands were empty. He had left his drink at home, and he was very thirsty. Yossi saw him from the slide. Yossi had two juice boxes, because his mother packed an extra one. He walked over and held one out. \u201cI have an extra,\u201d he said, so Chaim would not feel bad. Chaim smiled and took it. Later, Yossi let Chaim go first on the slide, because Chaim was new at this park.' };
RDU({
  pages: CH, pics: ['/pics/rd4-orphan-taken-home.webp','/pics/rd4-orphan-taken-home.webp','/pics/rd4-ashamed-asks.webp','/pics/rd4-ashamed-asks.webp','/pics/rd4-ashamed-asks.webp','/pics/rd4-ashamed-asks.webp','/pics/rd4-merchant-diamond.webp','/pics/rd4-merchant-diamond.webp','/pics/rd4-merchant-diamond.webp'],
  alts: ['A kind man puts his coat around a cold boy on a snowy street', 'A kind man puts his coat around a cold boy on a snowy street', 'A poor old man holds his hat and asks a young man for help', 'A poor old man holds his hat and asks a young man for help', 'A poor old man holds his hat and asks a young man for help', 'A poor old man holds his hat and asks a young man for help', 'A merchant holds up a diamond; a bag of money is on the table', 'A merchant holds up a diamond; a bag of money is on the table', 'A merchant holds up a diamond; a bag of money is on the table'],
  id: 'rd-r4-2', code: 'RDG.L04.02', game: { game: 'word-tower', skill: 'RDG.L04.02' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can find why a person in the story does something.',
  builds: 'Level 4, Lesson 1: prove it',
  photos: [['/pics/rd4-orphan-taken-home.webp', 'A kind man puts his coat around a cold boy on a snowy street'], ['/pics/rd4-ashamed-asks.webp', 'A poor old man holds his hat and asks a young man for help'], ['/pics/rd4-merchant-diamond.webp', 'A merchant holds up a diamond; a bag of money is on the table']],
  hook: { label: 'Tzedakah With Honor', title: 'Why did he do it?',
    pic: '/pics/rd4-orphan-taken-home.webp', alt: 'A kind man puts his coat around a cold boy on a snowy street',
    lines: ['<b>A rich man says, “I have no money.”</b>', 'Why would he say that?', 'Today: find the reason.'] },
  hookb: P('Who took the orphan home?', CH[1], ['a kind, rich man', 'his uncle and his aunt', 'a servant'], 0, 'It says: <b>A kind, rich man took him home.</b>', { pay: 'A kind man!' }),
  warm: [
    P('Which sentence proves Moshe is cold?', 'Moshe walks to shul at night. He shivers in his thin coat. He sees a friend from school.', ['He shivers in his thin coat.', 'Moshe walks to shul at night.', 'He sees a friend from school.'], 0, 'He shivers: <b>he is cold</b>.'),
    P('Which word fits?', '<b>Shabbos comes once a ___.</b>', ['week', 'weak', 'wick'], 0, 'Seven days: <b>week</b>.')
  ],
  teach: [
    { label: 'ask why', title: 'A reason tells why', text: t1,
      steps: [['What did he say? <b>He had no money.</b> Ask: <b>why</b>?', ix(t1, 'he had no money'), 'hA'], ['The reason: he did not want to <b>embarrass</b> the man.', ix(t1, 'He did not want to embarrass the man'), 'hD']],
      end: 'A reason tells why a person does something.' },
    { label: 'what he thinks', title: 'Look at what he thinks', text: t2,
      steps: [['Look at what he <b>thinks</b>.', ix(t2, 'The young man thought'), 'hA'], ['His thought shows his reason: <b>the man would feel bad</b>.', ix(t2, 'the man would feel bad'), 'hD']],
      end: 'What a person says or thinks often shows his reason.' },
    { label: 'what he wants', title: 'The reason fits what he wants', text: t3,
      steps: [['What did he <b>do</b>?', ix(t3, 'He dressed a servant in torn clothes'), 'hA'], ['What did he <b>want</b>? To help with honor.', ix(t3, 'He wanted to help the man with honor'), 'hD']],
      end: 'The reason fits what the person wants.' }
  ],
  we: [
    P('Why did the man take him home?', CH[0] + ' ' + CH[1], ['The boy was cold and hungry.', 'The boy was a good worker for his shop.', 'The boy was rich and had a big house.'], 0, 'He was <b>cold and hungry</b>, with no father and no mother.', { hint: 'Read about the boy. What did he need?' }),
    T(CH[3], ['ashamed'], 'Tap the word that shows his feeling.', 'He felt <b>ashamed</b> to ask.', { hint: 'Find the word after felt.' }),
    P('Why did he not give money?', CH[4], ['He did not want to embarrass the man.', 'He had lost all of his money too.', 'He wanted the man to go away fast.'], 0, 'He thought: <b>I do not want to embarrass him.</b>', { hint: 'Read what he thought.' }),
    W(RT, CH[6] + ' Why did the servant wear torn clothes?', ['Yehuda', 'So he looked like a poor man. Then the man would not know who sent him.'], ['Avrumi', 'His good clothes were dirty. I just think so.'], 0, 'Yehuda points to the story: <b>disguised as a poor man</b>.', { c: ['Dovid', 'It was cold outside that day.'], hint: 'Who points to the story?', pay: 'Yehuda found the reason!' })
  ],
  levels: ['Level 1: find the reason', 'Level 2: Tzedakah With Honor', 'Level 3: what does the word mean?'],
  L1: [
    P('Why did Dov take his umbrella?', 'Dov looks out. Dark clouds fill the sky. He takes his umbrella.', ['It looked like rain.', 'The sun was very hot.', 'He lost his new hat.'], 0, 'Dark clouds: <b>it looked like rain</b>.'),
    P('Why did Avi run to shul?', 'Avi looks at the clock. Mincha starts in two minutes! He runs to shul.', ['He did not want to be late.', 'He was racing a friend down the block.', 'He was cold.'], 0, 'Two minutes left: <b>he did not want to be late</b>.'),
    P('Why did Eli give Shmuli half his cookie?', 'Shmuli forgot his snack. Eli sees him. Eli gives him half his cookie.', ['Shmuli had no snack.', 'Eli did not like cookies.', 'The cookie fell on the floor.'], 0, 'Shmuli forgot his snack: <b>he had none</b>.'),
    P('Why did Chaim whisper?', 'Chaim\'s baby sister is sleeping. He wants to tell Ima something. He whispers.', ['He did not want to wake the baby.', 'He had a sore throat from a cold.', 'He was angry at Ima.'], 0, 'The baby is sleeping: <b>he did not want to wake her</b>.'),
    P('Why did Naftali fix the step?', 'Bubby\'s front step is broken. Bubby walks slowly with a cane. Naftali fixes the step.', ['So Bubby will not fall.', 'He wanted a new hammer.', 'The step was too high.'], 0, 'A broken step and a cane: <b>so Bubby will not fall</b>.'),
    P('What is a reason?', '', ['why a person does something', 'where the story takes place', 'the last part of the story'], 0, 'A reason tells <b>why a person does something</b>.'),
    P('Where can you often find a reason?', '', ['in what a person says or thinks', 'in the name of the story', 'in the very first word of the story'], 0, 'Look at <b>what a person says or thinks</b>.')
  ],
  L2: [
    P('Why did the boy sleep on the street?', CH[0], ['He had no home and no family.', 'He liked to sleep under the stars.', 'His bed was broken.'], 0, 'He was an orphan: <b>no home and no family</b>.'),
    P('Why did the boy learn a trade?', CH[2], ['so he could make a living', 'so he could stay in school all day', 'so he could sleep on the street'], 0, 'It says: <b>so he could work and make a living</b>.'),
    W(RT, CH[3] + ' Why did the man ask in a quiet voice?', ['Binyamin', 'He felt ashamed to ask. It says so.'], ['Chaim', 'He was tired from the long walk.'], 0, 'Binyamin points to the words: <b>He felt ashamed to ask.</b>', { c: ['Tzvi Hirsch', 'The young man was sleeping.'], pay: 'Binyamin found the reason!' }),
    P('Why did the man buy the diamond?', CH[6], ['It looked real, and it was only one dinar.', 'He wanted to give it to the young man.', 'The servant was his good friend.'], 0, 'It says: <b>The diamond looked real, so the man bought it.</b>'),
    P('Why did the merchant pay so much?', CH[7], ['The young man sent him.', 'He did not know how to count.', 'He wanted to be poor.'], 0, '<b>The young man sent</b> him. He was a servant dressed as a merchant.'),
    P('Why was the young man glad?', CH[8], ['He helped his benefactor with honor.', 'He had a new diamond to sell.', 'The man came to his house to visit him.'], 0, 'It says: <b>He helped his benefactor, and he kept the man\'s honor.</b>')
  ],
  L3: [
    P('What does orphan mean?', 'He was an orphan. He had no father and no mother.', ['a child with no parents', 'a child who is very rich', 'a man who sells diamonds'], 0, 'The next sentence tells you: <b>no father and no mother</b>.'),
    P('What does ashamed mean?', 'He felt ashamed. His face got red, and he looked down.', ['feeling bad and shy', 'feeling very happy and glad', 'feeling hungry for lunch'], 0, 'A red face, looking down: <b>ashamed</b>.'),
    P('What does embarrass mean?', 'Do not point at his torn shirt. It will embarrass him.', ['make someone feel ashamed', 'make someone feel warm and cozy', 'make someone run very fast'], 0, 'Pointing at a torn shirt makes him <b>feel ashamed</b>.'),
    P('What does disguised mean?', 'The servant was disguised in torn clothes. No one knew who he really was.', ['dressed to look like someone else', 'very sick and in bed all day', 'in a big hurry to get home'], 0, 'No one knew who he was: <b>dressed to look like someone else</b>.'),
    P('What does benefactor mean?', 'The kind man was the boy\'s benefactor. He gave him food, a bed and school.', ['a person who helps you', 'a person who sells you things', 'a person who is lost'], 0, 'He gave him food and a bed: <b>a person who helps you</b>.'),
    So('Which word does each clue fit?', ['orphan', 'disguised', 'ashamed'], [['He had no father and no mother.', 0], ['No parents cared for him.', 0], ['He wore a fake beard.', 1], ['He dressed up like a merchant.', 1], ['His face got red.', 2], ['He looked down and spoke softly.', 2]], 'No parents: <b>orphan</b>. Dressed up: <b>disguised</b>. Red face: <b>ashamed</b>.')
  ],
  big: { label: 'The reason card', pic: '/pics/rd4-ashamed-asks.webp', alt: 'A poor old man holds his hat and asks a young man for help',
    lines: ['<b>Make a reason card for Tzedakah With Honor.</b>', 'What did he do? Why?'],
    steps: [
      P('What did the young man say?', '', ['“I have no money for you.”', '“Here is a big bag of money.”', '“Go away!”'], 0, 'He said: <b>I have no money for you right now.</b>', { to: 'He said: I have no money.' }),
      P('What was his real reason?', '', ['He did not want to embarrass the man.', 'He had no money left at all.', 'He did not like the man at all.'], 0, 'He was rich. The real reason: <b>he did not want to embarrass him</b>.', { to: 'Why: he did not want to embarrass him.' }),
      P(PR, 'He did not want to embarrass the man.', ['“I do not want to embarrass him.”', 'Soon he was rich.', 'So he said, “I am sorry.”'], 0, 'He thought it: <b>I do not want to embarrass him.</b>', { to: 'Proof: “I do not want to embarrass him.”' }),
      P('Why did he send the servants?', '', ['to help the man with honor', 'to buy a diamond for himself', 'to find a new worker for his shop'], 0, 'He wanted to help <b>with honor</b>.', { to: 'Then: servants in disguise, to help with honor.' }),
      B('He did not want to embarrass him.', 'Build his reason.', 'His reason: <b>He did not want to embarrass him.</b>', ['orphan']),
      So('Sort them.', ['what he did', 'his reason', 'not in the story'], [['He sent a servant in torn clothes.', 0], ['He said he had no money.', 0], ['He wanted to keep the man\'s honor.', 1], ['He did not want to embarrass him.', 1], ['He gave the man a cow.', 2], ['He was angry at the man.', 2]], 'He did it <b>to help with honor</b>.')
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi has an answer. What went wrong?', wrote: 'Why did the young man say he had no money? Avrumi says: <b>He had no money.</b>',
    opts: ['The story says he was rich. His real reason was not to embarrass the man.', 'Money needs a capital.', 'He needs a question mark.'], right: 0,
    why: 'It says: <b>Soon he was rich.</b> He said it so the man would not feel bad.', pay: 'Find the real reason!',
    fix: B('He wanted to keep the man\'s honor.', 'Fix it. Build it.', 'The real reason: <b>He wanted to keep the man\'s honor.</b>', ['embarrass'], { show: fixit('He had no money.') }) },
  mixed: [
    P(PR, 'Rabbi Pinchas spoke to the mice. The people promised to take maaser. The mice never came back.', ['The mice never came back.', 'The people promised to take maaser.', 'Rabbi Pinchas spoke to the mice.'], 0, '<b>never came back</b>: they left for good.', { say: 'Which sentence proves the mice left for good?' }),
    P('Which word fits?', '<b>He was sick, and he felt ___.</b>', ['weak', 'week', 'wake'], 0, 'Not strong: <b>weak</b>.'),
    P('Which word fits?', '<b>Please ___ your name on the line.</b>', ['write', 'right', 'ride'], 0, 'With a pen: <b>write</b>.'),
    P('What does plight mean?', 'Every silo had the same plight. The mice ate all the wheat.', ['a bad problem', 'a big party', 'a long trip by boat'], 0, 'Mice ate all the wheat: <b>a bad problem</b>.')
  ],
  checkStory: NS,
  check: [
    P('Why was Chaim so thirsty?', NS.text, ['He left his drink at home.', 'He ran all the way to the park.', 'He gave his drink to Yossi.'], 0, 'It says: <b>He had left his drink at home, and he was very thirsty.</b>'),
    P('Why did Yossi have two juice boxes?', NS.text, ['His mother packed an extra one.', 'He bought them at the store.', 'Chaim gave him one.'], 0, 'It says: <b>Yossi had two juice boxes, because his mother packed an extra one.</b>'),
    P('Why did Yossi walk over to Chaim?', NS.text, ['to give him a drink', 'to ask him to move', 'to show him the slide'], 0, 'It says: <b>He walked over and held one out.</b>', { also: [3] }),
    P('Why did Yossi say, I have an extra?', NS.text, ['so Chaim would not feel bad', 'so Chaim would pay him back', 'because he did not like juice'], 0, 'It says: <b>\u201cI have an extra,\u201d he said, so Chaim would not feel bad.</b>'),
    P('Why did Chaim smile?', NS.text, ['Yossi gave him a drink.', 'He won a race.', 'His mother came.'], 0, 'It says: <b>Chaim smiled and took it.</b> Yossi gave him a drink.', { also: [6] }),
    P('Why did Yossi let Chaim go first?', NS.text, ['Chaim was new at the park.', 'Chaim was the oldest boy.', 'Yossi was too tired to go.'], 0, 'It says: <b>Later, Yossi let Chaim go first on the slide, because Chaim was new at this park.</b>'),
    P('Why did Chaim look down? Find the reason.', NS.text, ['He was thirsty and had no drink.', 'He lost his ball in the grass.', 'He was reading a book.'], 0, 'It says: <b>He had left his drink at home, and he was very thirsty.</b>', { also: [2] }),
    P('Yossi saw Chaim. Where was Yossi?', NS.text, ['on the slide', 'at home', 'on the bench'], 0, 'It says: <b>Yossi saw him from the slide.</b>'),
    P('Chaim had nothing to hold. Prove it.', NS.text, ['His hands were empty.', 'He held a big ball.', 'He held a book.'], 0, 'It says: <b>His hands were empty.</b>'),
    W(RT, CH[4] + ' Why did he not give money right away?', ['Tzvi Hirsch', 'He did not want to embarrass him. He thought so.'], ['Naftali', 'He wanted to keep his money for himself.'], 0, 'Tzvi Hirsch points to the words: <b>I do not want to embarrass him.</b>', { c: ['Binyamin', 'He did not hear the man ask.'] }),
    P('Which sentence proves he felt bad?', CH[3], ['He felt ashamed to ask.', 'The man went to the young man for help.', '“I lost all my money.”'], 0, '<b>ashamed</b>: he felt bad to ask.'),
    P('What is a reason?', '', ['why a person does something', 'who is in the story', 'the time when the story ends'], 0, 'A reason tells <b>why</b>.'),
    P('What does disguised mean?', 'Abba was disguised as a clown on Purim. Nobody knew him!', ['dressed up as someone else', 'very sad and quiet', 'fast asleep in bed'], 0, 'Nobody knew him: <b>dressed to look like someone else</b>.')
  ],
  done: { say: 'I can find the reason!', pic: '/pics/rd4-merchant-diamond.webp', alt: 'A merchant holds up a diamond; a bag of money is on the table',
    made: 'The reason card', home: 'At home, ask: why did someone do a kind thing today?' }
});
