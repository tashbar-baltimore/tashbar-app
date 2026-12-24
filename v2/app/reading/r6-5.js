/* v2/app/reading/r6-5.js: Reading Level 6, Lesson 5: A nonfiction connection to the story (RDG.L06.05). Seat RD2.
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4: after the story, a Nonfiction Connection). The
   nonfiction piece "Why Salt Melts Ice" is our own and connects to Lesson 4's story (Shmuli sprinkles salt on the steps).
   Facts checked: plain water freezes at 32 degrees Fahrenheit; salt mixes into the thin film of water on ice; salt water has a
   lower freezing point, so at 25 degrees salt water can stay liquid while plain water stays ice; on very cold days salt works
   slowly; road crews often pretreat roads with salt water (brine) before a storm so snow cannot stick; sand does not melt ice,
   it gives grip. No number is given for how cold salt stops working (it depends on the salt).
   Engine: ../grammar/gr-unit.js as it is.
   Rules taught: nonfiction gives true facts you can check; find what the story and the facts share; the facts can explain why
   something in the story worked. Word strand: the science words (layer, grip, dissolve, freezing point, pretreat).
   Two-right test: the freezing point asks never offer 0 (0 degrees Celsius is also freezing); "which stays liquid" asks name
   one water; sort bins story / facts / both: each card checked against both texts.
   Who's right?: Naftali (we; Yehuda, Binyamin wrong), Avrumi (L2), Chaim (check); oops Avi.
   Builds on: Level 6, Lesson 4 (show, don't tell: The Clear Steps). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var RT = 'Who\'s right?', WF = 'Which word fits?', FX = 'Which fact explains it?';
var STORY = 'From the story: Then he sprinkled salt on each step, so no one would slip.';
var NF = [
  'Why Salt Melts Ice. Plain water freezes at 32 degrees. That is its freezing point. Below it, water turns to ice. Above it, ice melts.',
  'On top of ice, there is often a thin layer of water. When you sprinkle salt on ice, the salt mixes into that water. Now it is salt water.',
  'Salt water has a lower freezing point than plain water. It must get much colder before it freezes. At 25 degrees, plain water stays ice, but salt water can stay liquid.',
  'As the ice melts, more salt mixes in, and more ice melts. But on very, very cold days, salt works slowly.',
  'Cities send out salt trucks. Often they pretreat the roads before a storm. They spray salt water, so the snow cannot stick.',
  'Some people spread sand instead. Sand does not melt ice. It gives shoes and tires something rough to grip.'
];
RDU({
  pages: NF, pics: ['/pics/g7-res-salt-truck.webp','/pics/g7-res-salt-truck.webp','/pics/g7-res-salt-truck.webp','/pics/frozen-outdoor-tap-icicles.webp','/pics/frozen-outdoor-tap-icicles.webp','/pics/frozen-outdoor-tap-icicles.webp'],
  id: 'rd-r6-5', code: 'RDG.L06.05', game: { game: 'word-tower', skill: 'RDG.L06.05' }, shufPicks: true, per: 5,
  grower: { label: 'Story shelf', slots: 40 },
  skill: 'I can use true facts to explain something in a story.',
  builds: 'Level 6, Lesson 4: show, don\'t tell (The Clear Steps)',
  photos: [['/pics/frozen-outdoor-tap-icicles.webp', 'An outdoor water tap and pipe on a brick wall, covered in ice']],
  hook: { label: 'Why Salt Melts Ice', title: 'The facts behind the story',
    pic: '/pics/g7-res-salt-truck.webp', alt: 'A salt truck on a snowy Baltimore street; a father and boy watch',
    lines: ['<b>Shmuli put salt on the steps. Why did it work?</b>', 'A true page will tell us.', 'Today: connect the facts to the story.'] },
  hookb: P('Why did Shmuli sprinkle salt?', STORY, ['so no one would slip', 'so the steps would shine', 'so the snow would fall'], 0, 'The story says: <b>so no one would slip</b>.', { pay: 'So no one would slip!' }),
  warm: [
    P('Which line shows, not tells?', '', ['He tiptoed away without a word.', 'He was a very humble and quiet boy that day.', 'He was good.'], 0, 'You <b>see</b> him tiptoe away.'),
    P('What does careful mean?', '<b>careful</b>', ['full of care', 'without care', 'care again'], 0, 'Ful means full of: <b>full of care</b>.')
  ],
  teach: [
    { label: 'true facts', title: 'Nonfiction is true', text: 'Plain water freezes at 32 degrees.',
      steps: [['A fact: <b>32 degrees</b>.', [4, 5], 'hA'], ['You can check it with a thermometer.', [0, 1, 2], 'hD']],
      end: 'Nonfiction gives true facts you can check.' },
    { label: 'the link', title: 'Find the link', text: 'He sprinkled salt on each step, so no one would slip.',
      steps: [['The story has <b>salt</b>.', [2], 'hA'], ['<b>slip</b>: the steps were icy. The facts are about ice.', [11], 'hD']],
      end: 'Find what the story and the facts share.' },
    { label: 'it explains', title: 'The facts explain it', text: 'Salt water must get colder before it freezes.',
      steps: [['<b>Salt water</b> is what the salt made.', [0, 1], 'hA'], ['It must get <b>colder</b>, so the ice on the steps melted.', [4], 'hD']],
      end: 'The facts explain why something in the story worked.' }
  ],
  we: [
    P('Which line is a fact you can check?', '', ['Plain water freezes at 32 degrees.', 'Shmuli tiptoed away from the house.', 'Reb Gedalya smiled at the steps.'], 0, 'A thermometer can check it: <b>32 degrees</b>.', { hint: 'Which one is true everywhere?' }),
    P('What is the freezing point?', NF[0], ['the temperature where water turns to ice', 'the spot on the lake where the ice is the thickest', 'the time when snow starts'], 0, 'Below it, <b>water turns to ice</b>.', { hint: 'Read the sentence after it.' }),
    T(NF[1], ['thin', 'layer'], 'Tap two words: how much water is there?', 'A <b>thin layer</b> of water.', { hint: 'Look in the first sentence.' }),
    W(RT, STORY + ' ' + NF[2] + ' How do the facts explain the salt?', ['Naftali', 'Salt water does not freeze at 32. So the ice on the steps melts.'], ['Yehuda', 'Salt makes the steps rough, like sand.'], 0, 'Naftali is right: salt water must get <b>much colder</b> to freeze.', { c: ['Binyamin', 'Salt stops the snow from falling.'], hint: 'What does salt water need to freeze?', pay: 'Naftali linked them!' })
  ],
  levels: ['Level 1: facts and links', 'Level 2: Why Salt Melts Ice', 'Level 3: science words'],
  L1: [
    P('Which one is nonfiction?', '', ['a page about how bees make honey', 'a story about a boy and his Zeidy', 'a make-believe tale of a talking fox'], 0, 'True facts: <b>how bees make honey</b>.'),
    P('Which line is a fact?', '', ['A week has seven days.', 'Binyamin wanted to win at chess.', 'Avrumi\'s knees shook on the stage.'], 0, 'True everywhere: <b>a week has seven days</b>.'),
    P(FX, 'Story: The challah dough rose high in the bowl.', ['Yeast makes gas that puffs up dough.', 'Challah tastes very good at the Shabbos table.', 'Bakers wake up very early.'], 0, 'Gas puffs it up: <b>yeast</b>.'),
    P(FX, 'Story: Eli\'s cup of water froze on the porch.', ['Water freezes at 32 degrees.', 'Cups can be made of glass or plastic.', 'Porches have steps.'], 0, 'It got colder than <b>32 degrees</b>.'),
    P('What does nonfiction give you?', '', ['true facts you can check', 'made-up people and places', 'only pictures to look at'], 0, 'Nonfiction gives <b>true facts</b>.'),
    P('Which fact goes with The Friday Before Dawn?', '', ['Dough gets smooth when you knead it.', 'Salt trucks spray the roads before snow.', 'A chess set has 32 pieces.'], 0, 'Tzvi Hirsch kneaded the dough <b>until it was smooth</b>.'),
    P('Why read a true page after a story?', '', ['To learn the real facts behind it.', 'To read the very same story again from the start.', 'To find out who wins.'], 0, 'It gives <b>the real facts</b> behind the story.')
  ],
  L2: [
    P('When does plain water freeze?', NF[0], ['at 32 degrees', 'at 45 degrees', 'at 100 degrees'], 0, 'It says: <b>32 degrees</b>.'),
    P('What does salt do on ice?', NF[1], ['It mixes into the thin layer of water.', 'It turns into sand and stays on top of the ice.', 'It makes the ice thicker.'], 0, 'It says: <b>the salt mixes into that water</b>.'),
    P('At 25 degrees, which can stay liquid?', NF[2], ['salt water', 'plain water', 'neither one'], 0, 'Plain water stays ice, but <b>salt water can stay liquid</b>.'),
    W(RT, NF[5] + ' How are salt and sand different?', ['Avrumi', 'Salt melts ice. Sand only gives a grip.'], ['Chaim', 'Sand melts ice faster than salt.'], 0, 'Avrumi is right: <b>sand does not melt ice</b>.', { c: ['Naftali', 'They are the same thing.'], pay: 'Avrumi found the difference!' }),
    P('What does pretreat mean?', NF[4], ['to treat the road before the storm', 'to treat it again and again after the storm is over', 'to not treat it at all'], 0, 'Pre means before: <b>before the storm</b>.'),
    T(NF[3], ['cold', 'days'], 'Tap two words: when salt works slowly.', 'On very, very <b>cold days</b>.', { hint: 'Look in the last sentence.' }),
    P('Why spray the road before a storm?', NF[4], ['so the snow cannot stick', 'so the trucks stay clean', 'so the road looks shiny and new in the morning'], 0, 'It says: <b>so the snow cannot stick</b>.')
  ],
  L3: [
    P('What does layer mean?', 'A thin layer of water sits on top of the ice.', ['one flat sheet on top of something', 'a big round hole cut into the middle of the ice', 'a tall pile of snow'], 0, 'Thin, on top: <b>one flat sheet</b>.'),
    P('What does grip mean?', 'Sand gives tires something rough to grip.', ['to hold on tight', 'to slide away fast', 'to melt'], 0, 'Rough, so they <b>hold on tight</b>.'),
    P('What is a freezing point?', '', ['the temperature where a liquid turns solid', 'the very coldest day of the whole long winter year', 'a sharp piece of ice'], 0, 'Water\'s freezing point is 32 degrees: <b>where it turns solid</b>.'),
    P('What does dissolve mean?', 'The salt dissolves in the water. Soon you cannot see it.', ['to mix in until you cannot see it', 'to sink down to the bottom of the cup and stay there', 'to float on top'], 0, 'You cannot see it: <b>it mixed in</b>.'),
    P(WF, '<b>Stir the salt until it ___ in the water.</b>', ['dissolves', 'freezes', 'grips'], 0, 'It mixes in: <b>dissolves</b>.'),
    So('Sort them.', ['from the story', 'from the facts', 'in both'], [['Reb Gedalya walked with a cane.', 0], ['Shmuli tiptoed away.', 0], ['Plain water freezes at 32 degrees.', 1], ['Sand does not melt ice.', 1], ['Snow falls.', 2], ['Someone spreads salt.', 2]], 'The story tells about Shmuli and Reb Gedalya. The facts tell what is true about salt, water and sand. <b>Snow and salt</b> are in both.')
  ],
  big: { label: 'My connection chart', pic: '/pics/g7-res-salt-truck.webp', alt: 'A salt truck on a snowy Baltimore street; a father and boy watch',
    lines: ['<b>Connect the story to the facts.</b>', 'What he did, the fact, and what happened.'],
    steps: [
      P('What did Shmuli do in the story?', '', ['He sprinkled salt on the steps.', 'He spread sand on the steps.', 'He poured hot water on the steps.'], 0, 'The story says: <b>he sprinkled salt</b>.', { to: 'Story: Shmuli sprinkled salt on the steps.' }),
      P(FX, '', ['Salt water freezes at a lower temperature.', 'Sand gives shoes and tires something rough to grip.', 'Trucks spray the roads.'], 0, 'Salt water must get <b>much colder</b> to freeze.', { to: 'Fact: salt water must get colder to freeze.' }),
      P('So what happened to the ice?', '', ['It melted, so no one would slip.', 'It got thicker and harder, so more boys would slip.', 'It turned into sand.'], 0, 'The ice <b>melted</b>.', { to: 'So: the ice melted, and no one slipped.' }),
      P('What if it were very, very cold?', '', ['The salt would work slowly.', 'The salt would turn into rock.', 'The steps would turn to sand.'], 0, 'It says: <b>salt works slowly</b> then.', { to: 'On very cold days, salt works slowly.' }),
      P('What could he add, just for grip?', '', ['sand', 'more water', 'snow'], 0, 'Sand <b>gives a grip</b>.', { to: 'For grip: sand.' }),
      So('Sort them.', ['from the story', 'from the facts', 'in both'], [['Abba took the second shovel.', 0], ['Reb Gedalya smiled.', 0], ['Salt trucks spray the roads.', 1], ['Sand gives tires a grip.', 1], ['There is salt.', 2], ['There is snow.', 2]], 'The story tells about Shmuli and Reb Gedalya. The facts tell what is true about salt, water and sand. <b>Salt and snow</b> are in both.')
    ] },
  oops: { who: 'Avi', say: 'Avi has an answer. What went wrong?', wrote: 'Avi says: <b>Salt melts ice because salt is hot.</b>',
    opts: ['Salt is not hot. Salt water just freezes at a lower temperature.', 'Ice needs a capital letter here.', 'Salt is spelled the wrong way.'], right: 0,
    why: 'Salt is not hot. <b>Salt water must get colder before it freezes</b>, so the ice melts.', pay: 'Check the facts!',
    fix: B('Salt water freezes at a lower temperature.', 'Fix it. Build it.', 'The fact: <b>salt water freezes at a lower temperature</b>.', ['hot'], { show: fixit('Salt melts ice because salt is hot.') }) },
  mixed: [
    P('Which line shows, not tells?', '', ['His fingers turned red, but he kept going.', 'He was a very hard worker all day long, from morning on.', 'He was brave.'], 0, 'You <b>see</b> red fingers and a boy who keeps going.'),
    P('Which kind of beginning is it?', 'Have you ever slipped on ice?', ['a question', 'an action', 'someone talking'], 0, 'It asks the reader: <b>a question</b>.'),
    P(FX, 'Story: The puddle froze in the night.', ['It got colder than 32 degrees.', 'Puddles are wet and muddy after the rain comes down.', 'The night is dark.'], 0, 'Below <b>32 degrees</b>, water turns to ice.'),
    P('What does helpless mean?', '<b>helpless</b>', ['without help', 'full of help', 'help again'], 0, 'Less means without: <b>without help</b>.')
  ],
  check: [
    P('What is nonfiction?', '', ['writing with true facts', 'a made-up story about a boy and the snow', 'a poem about snow'], 0, 'Nonfiction is <b>true</b>.'),
    P('When does plain water freeze?', NF[0], ['at 32 degrees', 'at 45 degrees', 'at 100 degrees'], 0, 'Its freezing point: <b>32 degrees</b>.'),
    P('What does salt mix into?', NF[1], ['the thin layer of water on the ice', 'the sand that the trucks spread on the road', 'the cold air'], 0, 'It says: <b>the salt mixes into that water</b>.'),
    W(RT, NF[3] + ' Does salt work fast on a very, very cold day?', ['Chaim', 'No. It says salt works slowly then.'], ['Avi', 'Yes. Salt always works fast.'], 0, 'Chaim points to it: <b>salt works slowly</b>.', { c: ['Dovid', 'No. Salt turns to ice when it is cold.'] }),
    P(FX, 'Story: Shmuli put salt on the steps, and the ice melted.', ['Salt water freezes at a lower temperature.', 'Sand on the steps gives shoes something to grip.', 'Shmuli woke up early.'], 0, 'Salt water must get <b>colder</b> to freeze.'),
    T(NF[5], ['does', 'not', 'melt'], 'Tap the three words: what sand cannot do.', 'Sand <b>does not melt</b> ice.'),
    P('Why spread sand?', NF[5], ['to give shoes and tires a grip', 'to melt all of the ice very, very fast', 'to make salt water'], 0, 'It says: <b>something rough to grip</b>.'),
    P('What does pretreat mean?', '<b>pretreat</b>', ['treat before', 'treat it again later', 'not treat'], 0, 'Pre means before: <b>treat before</b>.'),
    P('Which line is from the story?', '', ['Shmuli tiptoed away.', 'Salt water freezes at a lower temperature.', 'Sand does not melt ice.'], 0, 'Shmuli is in the story: <b>Shmuli tiptoed away</b>.'),
    P('What does dissolve mean?', '', ['to mix in until you cannot see it', 'to get hard and cold, like ice in winter', 'to turn into sand'], 0, 'It mixes in: <b>dissolve</b>.'),
    P('How do the facts help the story?', '', ['They explain why the salt worked.', 'They tell us who won the big chess game with Zeidy.', 'They change the ending.'], 0, 'They <b>explain why the salt worked</b>.'),
    P('Why do trucks spray before a storm?', NF[4], ['so the snow cannot stick', 'to wash the dirt off the road', 'to cool the road'], 0, 'It says: <b>so the snow cannot stick</b>.')
  ],
  done: { say: 'I can connect facts to a story!', pic: '/pics/frozen-outdoor-tap-icicles.webp', alt: 'An outdoor water tap and pipe on a brick wall, covered in ice',
    made: 'My connection chart', home: 'Next time it snows, look for salt or sand. Tell someone what each one does.' }
});
