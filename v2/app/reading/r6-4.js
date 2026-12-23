/* v2/app/reading/r6-4.js: Reading Level 6, Lesson 4: Show, don't tell: what the words show about him (RDG.L06.04). Seat RD2.
   SOURCE: her Story Map (Canva DAHXzkXT3N8, canva.md section 4: "show, don't tell"). The story "The Clear Steps" is our own,
   written for the library's snowy street picture (core-c45-p-snow: a father shovels). Middah: chesed done quietly.
   Engine: ../grammar/gr-unit.js as it is.
   Rules taught: a telling line names the trait (Shmuli was kind); a showing line lets you see what he does (he shoveled the
   steps before anyone woke up), and you figure out the trait; ask what his actions show about him.
   Word strand: ful means full of, less means without; less is just letters in bless and unless.
   Two-right test: every "What trait does it show?" item has one trait the action shows and two the action rules out;
   "Which line shows?" items have one line with an action and two that name a trait; the big sort's bins are who the line is
   about and whether it shows or tells (no trait bins, which would overlap).
   Who's right?: Chaim (we; Naftali, Avrumi wrong), Eli (L2), Tzvi Hirsch (check); oops Dovid. Shmuli is the story's boy.
   Builds on: Level 6, Lesson 3 (three kinds of beginnings). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WF = 'Which word fits?', TR = 'What trait does it show?', SH = 'Which line shows, not tells?', TL = 'Which line tells, not shows?';
var BINS = ['ful: full of', 'less: without', 'just letters'];
var CH = [
  'The snow fell all night. In the morning, Shmuli looked out the window. Across the street, Reb Gedalya\'s steps were buried. Reb Gedalya was eighty-nine and walked with a cane.',
  'Shmuli pulled on his boots before he even ate. He grabbed the big shovel from the porch. Abba looked up from his coffee and smiled. He took the second shovel and followed.',
  'The snow was deep and wet. Shmuli\'s arms ached. His fingers turned red inside his gloves. But he did not stop until every step was clear.',
  'Then he sprinkled salt on each step, so no one would slip. He looked up at Reb Gedalya\'s dark window and tiptoed away.',
  'An hour later, Reb Gedalya opened his door. He stared at the clean steps. He looked up and down the street, but no one was there. He smiled and walked carefully to shul.',
  'At home, Shmuli\'s brother asked, “Where were you? You missed breakfast.” Shmuli just shrugged and reached for the toast.'
];
RDU({
  pages: CH, pics: ['/pics/core-c45-p-snow.webp','/pics/core-c45-p-snow.webp','/pics/core-c45-p-snow.webp','/pics/bare-tree-in-snow.webp','/pics/bare-tree-in-snow.webp','/pics/bare-tree-in-snow.webp'],
  id: 'rd-r6-4', code: 'RDG.L06.04', game: { game: 'word-tower', skill: 'RDG.L06.04' }, shufPicks: true, per: 5,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can tell what a character is like from what he does.',
  builds: 'Level 6, Lesson 3: three kinds of beginnings',
  photos: [['/pics/bare-tree-in-snow.webp', 'A big tree standing in a snowy field']],
  hook: { label: 'The Clear Steps', title: 'Show, don\'t tell',
    pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses, a father shovels',
    lines: ['<b>No one saw who did it.</b>', 'What do his actions tell you?', 'Today: see what a character is like.'] },
  hookb: P('Which line lets you see it?', '', ['Eli\'s hands shook as he held the paper.', 'Eli was very, very nervous about the test.', 'Eli felt bad.'], 0, 'You <b>see</b> his hands shake.', { pay: 'You saw it!' }),
  warm: [
    P('Which kind of beginning is it?', 'Bang! The door flew open.', ['an action', 'someone talking', 'a question'], 0, 'The door <b>flew open</b>: an action.'),
    P('Which word fits?', '<b>“Shh,” he ___ so the baby would not wake.</b>', ['whispered', 'shouted', 'yelled'], 0, 'Softly: <b>whispered</b>.')
  ],
  teach: [
    { label: 'telling', title: 'Telling', text: 'Shmuli was kind.',
      steps: [['This line <b>tells</b> you a trait: kind.', [2], 'hA'], ['But you do not see him do anything.', [0, 1], 'hB']],
      end: 'A telling line names the trait. It does not show it.' },
    { label: 'showing', title: 'Showing', text: 'Shmuli shoveled Reb Gedalya\'s steps before anyone woke up.',
      steps: [['You <b>see</b> what he does: <b>shoveled</b>.', [1], 'hA'], ['<b>before anyone woke up</b>: no one asked him.', [5, 6, 7, 8], 'hD']],
      end: 'A showing line lets you see what he does. You figure out the trait.' },
    { label: 'figure it out', title: 'What does it show?', text: 'His hands were red, but he kept going.',
      steps: [['<b>hands were red</b>: the work was hard.', [1, 2, 3], 'hA'], ['<b>he kept going</b>: he does not give up.', [6, 7, 8], 'hD']],
      end: 'Ask: what do his actions show about him?' }
  ],
  we: [
    P('What does this show about Shmuli?', CH[1], ['He is eager to help.', 'He does not like Reb Gedalya.', 'He is lazy in the morning.'], 0, 'Boots on <b>before he even ate</b>: he is eager to help.', { hint: 'What does he do before breakfast?' }),
    P(SH, '', ['His fingers turned red, but he did not stop.', 'Shmuli was a hard worker, the hardest in town.', 'Shmuli was a good boy.'], 0, 'You <b>see</b> red fingers and a boy who keeps going.', { hint: 'Which one has an action you can see?' }),
    T(CH[2], ['did', 'not', 'stop'], 'Tap the words: he does not give up.', 'He <b>did not stop</b> until every step was clear.', { hint: 'Look in the last sentence.' }),
    W(RT, CH[3] + ' What does tiptoed away show about Shmuli?', ['Chaim', 'He did not want thanks. He left quietly.'], ['Naftali', 'He was scared of Reb Gedalya.'], 0, 'Chaim is right: he left quietly, so <b>no one would thank him</b>.', { c: ['Avrumi', 'He was cold, so he ran home fast.'], hint: 'Why walk so quietly?', pay: 'Chaim read the action!' })
  ],
  levels: ['Level 1: show or tell', 'Level 2: The Clear Steps', 'Level 3: ful and less'],
  L1: [
    P(TR, 'Yosef gave his last cookie to his little brother.', ['generous', 'lazy', 'scared and shy'], 0, 'He gave his <b>last</b> one: generous.'),
    P(TR, 'Dovid checked his answers three times before he handed in the test.', ['careful', 'rude to others', 'sleepy'], 0, 'Three times: <b>careful</b>.'),
    P(TR, 'Avi\'s hands shook, and he could not say a word.', ['nervous', 'proud of himself', 'bored'], 0, 'Shaking hands, no words: <b>nervous</b>.'),
    P(SH, '', ['Eli slammed his book shut and stomped away.', 'Eli was angry.', 'Eli felt very mad at everyone that day.'], 0, 'You <b>see</b> him slam and stomp.'),
    P(TL, '', ['Naftali was very honest.', 'Naftali gave back the extra change.', 'Naftali told Abba he broke the cup.'], 0, 'It names the trait: <b>honest</b>. You see nothing.'),
    P(TR, 'Chaim sat with the new boy, who was alone at lunch.', ['kind', 'bossy', 'silly'], 0, 'He sat with a boy who was alone: <b>kind</b>.'),
    P('Why do writers show, not tell?', '', ['So you see it and figure it out.', 'So the story has fewer words in it.', 'So there are fewer names.'], 0, 'Showing lets <b>you</b> figure it out.'),
    P(TR, 'Yehuda practiced the shofar every day for a month.', ['hardworking', 'lazy', 'forgetful and late'], 0, 'Every day for a month: <b>hardworking</b>.')
  ],
  L2: [
    P('Why did Shmuli shovel Reb Gedalya\'s steps?', CH[0], ['Reb Gedalya was old and walked with a cane.', 'Reb Gedalya paid him a lot of money to do it.', 'Abba told him to go.'], 0, 'Eighty-nine, <b>with a cane</b>: he could not shovel.'),
    P('What does Abba\'s smile show?', CH[1], ['He was proud of Shmuli.', 'He was angry at Shmuli.', 'He wanted another cup of coffee.'], 0, 'He smiled and <b>followed</b> with a shovel: proud.'),
    P('Why did Shmuli sprinkle salt?', CH[3], ['so no one would slip', 'to melt the snow on the roof', 'to make the steps look nice'], 0, 'It says: <b>so no one would slip</b>.'),
    W(RT, CH[5] + ' What does Shmuli\'s shrug show?', ['Eli', 'He did not want to brag. He kept the chesed quiet.'], ['Dovid', 'He did not hear his brother.'], 0, 'Eli is right: he shrugs and <b>says nothing</b> about it.', { c: ['Avi', 'He was angry about breakfast.'], pay: 'Eli read the shrug!' }),
    P('How did Reb Gedalya feel?', CH[4], ['surprised and glad', 'angry and very upset', 'sleepy and bored'], 0, 'He <b>stared</b>, then he <b>smiled</b>.'),
    T(CH[4], ['stared', 'smiled'], 'Tap two words: how Reb Gedalya felt.', '<b>stared</b>: surprised. <b>smiled</b>: glad.', { hint: 'What does his face do?' }),
    P('Which word fits Shmuli best?', CH[5], ['humble', 'proud', 'lazy and slow'], 0, 'He does good and does not brag: <b>humble</b>.')
  ],
  L3: [
    So('Sort them.', BINS, [['careful', 0], ['thankful', 0], ['fearless', 1], ['helpless', 1], ['bless', 2], ['unless', 2]], 'Full of: <b>careful, thankful</b>. Without: <b>fearless, helpless</b>. Just letters: <b>bless, unless</b>.'),
    P('What does careful mean?', 'He put salt down so no one would slip. He was careful.', ['full of care', 'without care', 'care again'], 0, 'Ful means full of: <b>full of care</b>.'),
    P(WF, '<b>Reb Gedalya was ___ for the clear steps.</b>', ['thankful', 'thankless', 'careless'], 0, 'Full of thanks: <b>thankful</b>.'),
    P('What does tireless mean?', 'Shmuli was tireless. He worked a whole hour and did not stop.', ['without getting tired', 'full of being tired all day', 'tired again'], 0, 'Less means without: <b>without getting tired</b>.'),
    T('A careful, fearless boy will help, unless it is too icy.', ['careful', 'fearless'], 'Tap words that mean full of or without.', '<b>careful</b>: full of care. <b>fearless</b>: without fear. Unless is just letters.'),
    P('Which word has less that means without?', '', ['helpless', 'unless', 'blessing'], 0, 'Without help: <b>helpless</b>.')
  ],
  big: { label: 'My show-don\'t-tell chart', pic: '/pics/core-c45-p-snow.webp', alt: 'A quiet snowy street of rowhouses, a father shovels',
    lines: ['<b>What does Shmuli do? What does it show?</b>', 'Fill in the chart.'],
    steps: [
      P('What does Shmuli do first?', '', ['He pulls on his boots before he eats.', 'He eats a big, warm breakfast first of all.', 'He calls a friend to help.'], 0, 'Boots on <b>before he even ate</b>.', { to: 'He does: boots on before breakfast.' }),
      P('What does that show?', '', ['He is eager to help.', 'He is not hungry at all today.', 'He is lazy.'], 0, 'He cannot wait to help: <b>eager</b>.', { to: 'It shows: he is eager to help.' }),
      P('What does he do when his arms ache?', '', ['He keeps going until every step is clear.', 'He goes inside to rest by the warm stove.', 'He asks Abba to finish the job.'], 0, 'He <b>did not stop</b>.', { to: 'He does: he keeps going.' }),
      P('What does that show?', '', ['He works hard and does not give up.', 'He is weak and needs to rest a lot.', 'He likes snow.'], 0, 'He <b>does not give up</b>.', { to: 'It shows: he works hard.' }),
      P('What does he do at the end?', '', ['He tiptoes away and just shrugs.', 'He knocks on the door to get his thanks.', 'He tells everyone in shul.'], 0, 'He keeps it quiet: <b>tiptoes away, shrugs</b>.', { to: 'He does: tiptoes away; shrugs. It shows: he is humble.' }),
      So('Sort them.', ['shows Shmuli', 'tells about Shmuli', 'about Reb Gedalya'], [['His arms ached, but he kept going.', 0], ['He tiptoed away.', 0], ['Shmuli was kind.', 1], ['Shmuli was humble.', 1], ['He stared at the clean steps.', 2], ['He walked with a cane.', 2]], 'Actions show Shmuli. <b>Was kind</b> and <b>was humble</b> only tell. The steps and the cane are Reb Gedalya\'s.')
    ] },
  oops: { who: 'Dovid', say: 'Dovid has an answer. What went wrong?', wrote: 'Dovid says: <b>The story tells us Shmuli is kind.</b>',
    opts: ['It never says kind. It shows it by what he does.', 'Kind needs a capital letter in the middle.', 'Shmuli is not in this story at all, not even once.'], right: 0,
    why: 'The word kind is not in the story. His <b>actions</b> show it.', pay: 'Show, not tell!',
    fix: B('The story shows Shmuli is kind.', 'Fix it. Build it.', 'His actions <b>show</b> it.', ['tells'], { show: fixit('The story tells us Shmuli is kind.') }) },
  mixed: [
    P('Which kind of beginning is it?', '“Who cleared my steps?” asked Reb Gedalya.', ['someone talking', 'a question', 'an action'], 0, 'His words are in quote marks: <b>someone talking</b>.'),
    P('What stands in Shmuli\'s way?', CH[2], ['deep, wet snow and aching arms', 'his brother, who asked where he was all morning', 'Reb Gedalya\'s cane'], 0, 'The snow was <b>deep and wet</b>, and his <b>arms ached</b>.'),
    P(SH, '', ['He tiptoed away.', 'He was a humble boy.', 'He was good.'], 0, 'You <b>see</b> him tiptoe.'),
    P('What does impolite mean?', '<b>impolite</b>', ['not polite', 'polite again', 'polite before'], 0, 'Im means not: <b>not polite</b>.')
  ],
  check: [
    P('Why were the steps a problem?', CH[0], ['He was old and walked with a cane.', 'He was away on a long trip to visit family.', 'The steps were broken.'], 0, 'Eighty-nine, <b>with a cane</b>.'),
    P(SH, '', ['Shmuli pulled on his boots before he ate.', 'Shmuli was eager.', 'Shmuli liked to help people, more than anyone.'], 0, 'You <b>see</b> him pull on his boots.'),
    P(TR, 'Eli picked up every crumb under the table. No one asked him.', ['helpful', 'lazy', 'silly and loud'], 0, 'No one asked: <b>helpful</b>.'),
    W(RT, CH[2] + ' What do his red fingers show?', ['Tzvi Hirsch', 'The work was hard and cold, but he kept on.'], ['Yehuda', 'He likes the color red.'], 0, 'Tzvi Hirsch is right: cold, hard work, and <b>he did not stop</b>.', { c: ['Chaim', 'He forgot his gloves at home.'] }),
    P(TL, '', ['Avi was brave.', 'Avi walked into the dark room alone.', 'Avi held his breath and opened the door.'], 0, 'It names the trait: <b>brave</b>.'),
    T(CH[3], ['tiptoed', 'away'], 'Tap the words: he kept it quiet.', 'He <b>tiptoed away</b>.'),
    P('What does careful mean?', '<b>careful</b>', ['full of care', 'without care', 'not able to care'], 0, 'Ful means full of: <b>full of care</b>.'),
    P('What does Abba\'s second shovel show?', CH[1], ['He wanted to help too.', 'He needed a new shovel.', 'He was angry.'], 0, 'He <b>took the second shovel and followed</b>.'),
    P(WF, '<b>Thank you! I am so ___.</b>', ['thankful', 'thankless', 'helpless'], 0, 'Full of thanks: <b>thankful</b>.'),
    P('Why do writers show, not tell?', '', ['So you see it and figure it out.', 'So it has fewer words to read.', 'So it has no people in it at all.'], 0, 'Showing lets <b>you</b> figure it out.'),
    P('Which word has less that means without?', '', ['fearless', 'blessing', 'unless'], 0, 'Without fear: <b>fearless</b>.'),
    P('What does the whole story show?', CH[5], ['quiet kindness', 'loud bragging', 'being lazy'], 0, 'He helps and <b>says nothing</b>: quiet kindness.')
  ],
  done: { say: 'I can see what a character is like!', pic: '/pics/bare-tree-in-snow.webp', alt: 'A big tree standing in a snowy field',
    made: 'My show-don\'t-tell chart', home: 'Do one kind thing at home quietly. See if anyone can tell what it shows.' }
});
