/* v2/app/reading/r3-4.js: Reading Level 3, Lesson 4: What do you think, and why? A reason from the story (RDG.L03.04). Seat RD.
   SOURCE: her Reaching Higher (canva.md section 4): the questions climb to an opinion with a reason; her growing homophone review
   (here: where, were, wear). Our own story, Rain on Sukkos, on the library's g1-sukkah pictures. Engine: ../grammar/gr-unit.js as it is.
   Reading questions are taps (PROMPT-V6 seat 4): he never writes an opinion; he picks the reason that is IN the story and FITS the
   opinion, or the whole answer (opinion + story reason). So each question still has one right answer (RULES 1).
   Halacha (Kodesh is looked at by a rebbe after it is live): the rain comes at lunch on Chol Hamoed ('four days later' than Erev
   Sukkos), when one may eat in the house in hard rain; never the first night. Abba says only 'we may eat inside', and they go back out
   when it stops. The chain is made on Erev Sukkos.
   Rule 11: present tense; no -ed/-ing/-est word over 4 letters; 'Hashem' is not used.
   Rules taught: an opinion is what you think; a good reason comes from the story; a reason must be true AND fit.
   Two-right test: in every 'Which reason fits?' only one choice both is in the story (or plainly true) and backs up the opinion; the
   others are true-but-off-point (red mittens, a kippah, tall) or not in the story. 'Pick the best answer' offers one yes + story reason,
   one yes + a reason that does not fit, one no + a reason that does not hold.
   Who's right?: Dovid (we), Binyamin (L2), Chaim (check). Builds on: Level 3, Lesson 3 (infer). */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', RF = 'Which reason fits?', RS = 'Find why in the story.', BA = 'Pick the best one.', WF = 'Which word fits?';
var CH = [
  'It is the day before Sukkos. Shmuli and Eli make a long paper chain for the sukkah. It is red and green.',
  'Shmuli stands on a stool. He hangs the chain in the sukkah. Eli holds the end of the chain.',
  'Then it rains hard! Abba and the boys run back to the house. They hold a box over their heads.',
  'Four days later, it is lunch time. It rains again. Eli folds his arms. “I want to eat in the sukkah!” he says.',
  'Abba says, “When it rains this hard, we may eat inside. When it stops, we can go back out.”',
  'So they eat in the house. Shmuli and Eli look out at the rain. Hop sits in a boot by the door.',
  'Then the rain stops! The boys run out. A rainbow shines over the sukkah.',
  'Abba, Zeidy and the boys eat soup in the sukkah. A drop of rain lands on Eli\'s kippah. They all laugh.'
];
/* RD3-FIX 2026-12-22 (REV-RD3 review: the check re-asked Rain on Sukkos 9 of 12): the check is on a NEW story, The Red Hat, told
   on the library picture rd-l1-red-hat (in the rain outside school, Eli kneels and holds out his red hat to Dov, who stands sad with
   his arms folded). Each question gives an opinion; he taps the sentence of the story that backs it up. */
/* WS1-CONNEC 2026-12-23 (fresh review ws1-r34-r48-rev1: two right answers on 3 check items): the new story has 4 more sentences so each check set has 5 questions on it; the doubled hat items and the Hop items are out. */
var NS = { title: 'The Red Hat', pic: '/pics/rd-l1-red-hat.webp',
  alt: 'In the rain outside school, Eli kneels and holds out his red knit hat to Dov, who stands with his arms folded, looking sad',
  text: 'It rains hard after school. Dov has no hat, and he is cold and wet. He folds his arms and looks down. Eli sees him. Eli takes off his red hat and kneels down. \u201cTake my hat,\u201d he says. \u201cI live close by.\u201d Dov smiles a little. Eli runs home in the rain, but he does not mind. The next day, Dov brings the hat back. \u201cThank you, Eli,\u201d he says. Now they walk to school together.' };
RDU({
  checkStory: NS,
  pages: CH, pics: ['/pics/g1-sukkah-p1.webp','/pics/g1-sukkah-p2.webp','/pics/g1-sukkah-p3.webp','/pics/g1-sukkah-p4.webp','/pics/g1-sukkah-p4.webp','/pics/g1-sukkah-p5.webp','/pics/g1-sukkah-p6.webp','/pics/g1-sukkah-p8.webp'],
  alts: ['Shmuli and Eli hold up a long green and red paper chain at a kitchen table with scissors and paper scraps, while Hop peeks out of a box', 'Shmuli stands on a step stool and hangs the paper chain across the sukkah while Eli holds the other end and Hop peeks out of a basket of decorations', 'Shmuli, Eli and Abba run through the pouring rain with a box of decorations held over their heads, laughing, while Hop peeks out of the box', 'Abba carries a pot and talks to Eli, who stands unhappy with his arms folded by a door, while rain streaks the window and Hop peeks around the curtain', 'Abba carries a pot and talks to Eli, who stands unhappy with his arms folded by a door, while rain streaks the window and Hop peeks around the curtain', 'Shmuli and Eli lean on their hands at the table and look happily out at the rain, while Hop sits in a boot by the door', 'Shmuli and Eli run out of the house and point up at a rainbow over the sukkah, while Hop hides under a wooden chair', 'Eli laughs with his hands out as a drop of rain splashes on his kippah in the sukkah, while Abba, Shmuli and Zeidy laugh and Hop peeks from under the table'],
  id: 'rd-r3-4', code: 'RDG.L03.04', game: { game: 'word-tower', skill: 'RDG.L03.04' }, shufPicks: true,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can say what I think and give a reason from the story.',
  builds: 'Level 3, Lesson 3: infer',
  photos: [['/pics/g1-sukkah-p2.webp', 'Shmuli stands on a step stool and hangs the paper chain across the sukkah while Eli holds the other end'], ['/pics/g1-sukkah-p4.webp', 'Abba carries a pot and talks to Eli, who stands unhappy with his arms folded by a door while rain streaks the window'], ['/pics/g1-sukkah-p6.webp', 'Shmuli and Eli run out of the house and point up at a rainbow over the sukkah']],
  hook: { label: 'Rain on Sukkos', title: 'What do you think, and why?',
    pic: '/pics/g1-sukkah-cover.webp', alt: 'Shmuli and Eli share an umbrella in the rain outside a decorated sukkah while Hop hides under the table inside',
    lines: ['<b>The sukkah is ready. Then it rains!</b>', 'What do you think of that?', 'Today: give a reason from the story.'] },
  hookb: P('What do the boys make?', CH[0], ['a paper chain', 'a sukkah roof', 'a cake'], 0, 'It says: they make <b>a long paper chain</b>.', { pay: 'A chain!' }),
  warm: [
    P('How does he feel?', 'Dovid yawns and rubs his eyes.', ['sleepy', 'grumpy', 'afraid'], 0, 'He yawns: he is <b>sleepy</b>.'),
    P('Why do they run to the house?', CH[2], ['It rains hard.', 'It is time for bed.', 'Zeidy calls them.'], 0, 'It says: <b>Then it rains hard!</b>')
  ],
  teach: [
    { label: 'an opinion', title: 'What I think', text: 'I think Eli is a good helper.',
      steps: [['What I think: <b>Eli is a good helper</b>.', [2, 3, 4, 5, 6], 'hA'], ['That is an opinion. It needs a reason.', [1], 'hD']],
      end: 'An opinion is what you think. It needs a reason.' },
    { label: 'a reason', title: 'A reason from the story', text: 'He holds the end of the chain.',
      steps: [['Why do I think so? <b>He holds the end of the chain</b>.', [0, 1, 2, 3, 4, 5, 6], 'hA'], ['It is in the story. It backs up what I think.', [1], 'hD']],
      end: 'A good reason comes from the story.' },
    { label: 'it must fit', title: 'The reason must fit.', text: 'Eli has a red kippah.',
      steps: [['Does this show he is a good helper?', [0, 1, 2, 3, 4], 'hB'], ['<b>No.</b> It may be true, but it does not fit.', [3, 4], 'hD']],
      end: 'A reason must be true, and it must fit.' }
  ],
  we: [
    P('Shmuli thinks Eli helps a lot. ' + RF, '', ['He holds the end of the chain.', 'He has red mittens on his two hands.', 'He likes to eat hot soup at lunch.'], 0, 'It is in the story, and it fits: <b>He holds the end of the chain.</b>', { hint: 'What does Eli do in the sukkah?' }),
    W(RT, 'Eli folds his arms. “I want to eat in the sukkah!” Eli is upset. Who gives a reason from the story?', ['Dovid', 'He folds his arms. He wants the sukkah.'], ['Yehuda', 'He does not like soup.'], 0, 'It is in the story: he <b>folds his arms</b> and wants the sukkah.', { c: ['Binyamin', 'He is sleepy. It is late.'], hint: 'Find it in the words.', pay: 'Dovid got it!' }),
    T('Eli folds his arms. He wants the sukkah.', ['folds', 'arms'], 'Why do you think Eli is upset? Tap 2 words.', 'He <b>folds</b> his <b>arms</b>. That shows it.', { hint: 'What does he do?' }),
    P('The day ends well. ' + RF, '', ['They eat soup in the sukkah.', 'It rains hard and the boys get wet.', 'Eli folds his arms and will not eat.'], 0, 'At the end, <b>they eat soup in the sukkah</b>.', { hint: 'Look at the end.' })
  ],
  levels: ['Level 1: which reason fits?', 'Level 2: a reason from the story', 'Level 3: the best answer'],
  L1: [
    P('Dov is kind. ' + RF, '', ['He helps his little brother.', 'He has a red hat on his head.', 'He is tall for a boy his age.'], 0, 'Kind means he helps: <b>He helps his little brother.</b>'),
    P('The soup is good. ' + RF, '', ['It is hot and tasty.', 'It sits in a big pot on the stove.', 'It is time to eat lunch now.'], 0, '<b>It is hot and tasty.</b> That shows it is good.'),
    P('Hop is a funny bunny. ' + RF, '', ['He sits in a boot.', 'He is brown and has soft fur.', 'He has two long ears on his head.'], 0, 'A bunny in a boot is funny: <b>He sits in a boot.</b>'),
    P('The sukkah is nice. ' + RF, '', ['It has a red and green chain.', 'It is wet and dark inside.', 'It has a hole in the roof.'], 0, '<b>It has a red and green chain.</b> That makes it nice.'),
    P('Shmuli is brave. ' + RF, '', ['He stands on a high stool.', 'He has a blue kippah on his head.', 'He eats his soup with a big spoon.'], 0, '<b>He stands on a high stool.</b> That takes a brave boy.'),
    P('Abba is a good abba. ' + RF, '', ['He tells them what to do in the rain.', 'He has a big box in his hands.', 'He is in the house with Zeidy.'], 0, '<b>He tells them what to do in the rain.</b> He helps them do the right thing.')
  ],
  L2: [
    P('Shmuli works hard. ' + RS, CH[1], ['He hangs the chain in the sukkah.', 'He makes the soup.', 'He cleans the yard.'], 0, 'It says: <b>He hangs the chain in the sukkah.</b>'),
    P('Eli wants the sukkah. ' + RS, CH[3], ['He says he wants to eat in it.', 'He says he likes it when it rains hard.', 'He has a boot.'], 0, 'He says: <b>I want to eat in the sukkah!</b>'),
    P('Abba knows what to do. ' + RS, CH[4], ['He says we may eat inside in hard rain.', 'He has a pot.', 'He likes the house.'], 0, 'He says: <b>When it rains this hard, we may eat inside.</b>'),
    W(RT, 'Then the rain stops! The boys run out. The boys are glad. Who gives a reason from the story?', ['Binyamin', 'They run out when the rain stops.'], ['Naftali', 'Boys like rain.'], 0, 'It is in the story: <b>The boys run out.</b>', { c: ['Chaim', 'The sky is gray.'], pay: 'Binyamin got it!' }),
    P('The end is happy. ' + RS, CH[7], ['They all laugh.', 'A drop of rain lands.', 'It is lunch time.'], 0, 'It says: <b>They all laugh.</b>'),
    P('The boys love Sukkos. ' + RS, CH[6], ['They run out to the sukkah.', 'Zeidy has a long white beard.', 'The sky is gray.'], 0, 'It says: <b>The boys run out.</b> They love the sukkah.')
  ],
  L3: [
    P('Is Eli a good helper? ' + BA, '', ['Yes. He holds the end of the chain.', 'Yes. He has a nice new kippah on his head.', 'No. He is too little to help.'], 0, 'Yes, and the reason is in the story: <b>he holds the end of the chain</b>.'),
    P('Was it right to eat inside? ' + BA, '', ['Yes. Abba says we may in hard rain.', 'Yes. The house is big and warm and dry.', 'No. Soup is for the sukkah.'], 0, 'Yes: <b>Abba says we may eat inside in hard rain.</b>'),
    P('Does Eli love the sukkah? ' + BA, '', ['Yes. He wants to eat in it.', 'Yes. It is red.', 'No. He runs into the house.'], 0, 'Yes: <b>he wants to eat in it</b>, even in the rain.'),
    P('Does Eli want to eat in the house? ' + BA, '', ['No. He folds his arms and wants the sukkah.', 'Yes. He likes the house more.', 'Yes. He is hungry.'], 0, 'No: he <b>wants to eat in the sukkah</b>.'),
    P('Is Shmuli happy at the end? ' + BA, '', ['Yes. They all laugh in the sukkah.', 'Yes. He has a stool to stand on in the sukkah.', 'No. A drop of rain lands.'], 0, 'Yes: <b>they all laugh in the sukkah</b>.'),
    P('Must they eat in the rain? ' + BA, '', ['No. Abba says they may eat inside.', 'Yes. Abba is tall and strong.', 'Yes. Soup is for the sukkah.'], 0, 'No: <b>Abba says they may eat inside</b> in hard rain.')
  ],
  big: { label: 'My opinion card', pic: '/pics/g1-sukkah-p7.webp', alt: 'Abba, Shmuli, Eli and Zeidy eat soup in the sukkah with challah, chicken and salads on the table',
    lines: ['<b>Make an opinion card for Rain on Sukkos.</b>', 'Then pick where, were or wear.'],
    steps: [
      P('What do you think of Eli?', '', ['He is a good helper.', 'He is lazy and will not help.', 'He is mean.'], 0, 'He helps with the chain: <b>a good helper</b>.', { to: 'I think Eli is a good helper.' }),
      P('Why? Pick a reason from the story.', '', ['He holds the end of the chain.', 'He has red mittens on his two hands.', 'He likes to eat hot soup.'], 0, '<b>He holds the end of the chain.</b>', { to: 'He holds the end of the chain.' }),
      P('What do you think of Abba?', '', ['He knows what to do.', 'He does not care.', 'He is afraid of rain.'], 0, 'He says what to do in hard rain: <b>he knows what to do</b>.', { to: 'I think Abba knows what to do.' }),
      P('Why? Pick a reason from the story.', '', ['He says we may eat inside in hard rain.', 'He has a box.', 'He is tall.'], 0, '<b>He says we may eat inside in hard rain.</b>', { to: 'He knows what to do in hard rain.' }),
      P(WF, 'Eli will ___ his boots.', ['wear', 'where', 'were'], 0, 'You put on clothes: <b>wear</b>. Eli will wear his boots.'),
      P(WF, 'Abba asks ___ the chain is.', ['where', 'wear', 'were'], 0, 'It asks about a place: <b>where</b>. Abba asks where the chain is.')
    ] },
  oops: { who: 'Chaim', say: 'Chaim gave a reason. What went wrong?', wrote: 'Eli is a good helper. He has <b>red mittens</b>.',
    opts: ['That reason does not fit. Use one from the story.', 'Helper needs a capital.', 'Eli needs an s.'], right: 0,
    why: 'Mittens do not show he helps. <b>He holds the end of the chain.</b>', pay: 'It fits!',
    fix: B('He holds the end of the chain.', 'Fix the reason. Build it.', 'A reason from the story: <b>He holds the end of the chain.</b>', ['mittens'], { show: fixit('He has red mittens.') }) },
  mixed: [
    P('Who hangs the chain?', CH[1], ['Shmuli', 'Abba', 'Zeidy'], 0, 'It says: <b>Shmuli</b> hangs the chain.'),
    P(WF, 'The boys ___ wet.', ['were', 'wear', 'where'], 0, 'It tells what they were: <b>were</b>. The boys were wet.'),
    P('How does Eli feel at lunch?', CH[3], ['upset', 'glad', 'sleepy'], 0, 'He <b>folds his arms</b>: he is upset.'),
    P('Why can they go back out?', CH[6], ['The rain stops.', 'Abba is done.', 'Hop runs out.'], 0, 'It says: <b>Then the rain stops!</b>')
  ],
  check: [
    P('Eli is kind. What does he do for Dov?', NS.text, ['He gives Dov his hat.', 'He has a nice red hat on his head.', 'He goes home after school.'], 0, 'It says: <b>Eli takes off his red hat and kneels down.</b>', { also: [5] }),
    P('Dov has no hat. What happens to him?', NS.text, ['He is cold and wet.', 'He lost his bag at school.', 'He gets a new hat.'], 0, 'It says: <b>Dov has no hat, and he is cold and wet.</b>'),
    P('Dov is sad. What does he do that shows it?', NS.text, ['He folds his arms and looks down.', 'He sings a happy song in the rain.', 'He runs home to Abba.'], 0, 'It says: <b>He folds his arms and looks down.</b>'),
    P('Eli gives the hat. What does Dov do right then?', NS.text, ['He smiles a little.', 'He folds his arms and stamps his feet.', 'He runs away.'], 0, 'It says: <b>Dov smiles a little.</b>'),
    P('Eli can give away his hat. What does he say?', NS.text, ['I live close by.', 'I have a coat with a hood.', 'The rain will stop.'], 0, 'It says: <b>\u201cI live close by.\u201d</b>'),
    P('Eli does not care about the rain. Tap the sentence that shows it.', NS.text, ['He does not mind.', 'He has a hood.', 'He stays inside.'], 0, 'It says: <b>Eli runs home in the rain, but he does not mind.</b>'),
    P('Dov does the right thing. What does he do with the hat?', NS.text, ['He brings it back.', 'He keeps it.', 'He loses it.'], 0, 'It says: <b>The next day, Dov brings the hat back.</b>'),
    P('Dov has good manners. What does he say?', NS.text, ['Thank you, Eli.', 'Take my hat.', 'I live close by.'], 0, 'It says: <b>Thank you, Eli</b>.'),
    P('The story ends well. How does it end?', NS.text, ['They walk to school together.', 'They each have a red hat.', 'It rains again.'], 0, 'It says: <b>Now they walk to school together.</b>'),
    P('The day is bad for Dov. What is the weather?', NS.text, ['It rains hard.', 'It is sunny.', 'It snows.'], 0, 'It says: <b>It rains hard after school.</b>'),
    P('The sukkah is nice. ' + RS, CH[0], ['It has a red and green chain.', 'It has a blue door and a gold lock.', 'It is very big.'], 0, 'It says: a <b>red and green</b> chain.'),
    P('Abba knows what to do. ' + RS, CH[4], ['He says we may eat inside in hard rain.', 'He has a big pot of hot soup in his hands.', 'He likes to eat in the house more than in the sukkah.'], 0, 'He says: <b>When it rains this hard, we may eat inside.</b>')
  ],
  done: { say: 'I can say what I think, and why!', pic: '/pics/g1-sukkah-p8.webp', alt: 'Eli laughs with his hands out as a drop of rain splashes on his kippah in the sukkah while Abba, Shmuli and Zeidy laugh',
    made: 'My opinion card', home: 'Tell your family what you think of the story, and why.' }
});
