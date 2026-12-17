/* v2/app/grammar/g5-2.js: Grammar Level 5, Lesson 2: Commands and exclamations (GRAM.L05.02). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 2. Our own sentences (her rule).
   One step past Level 4 (Lesson 1): he finds the unsaid subject (you), picks the end mark by how it is said,
   and turns a statement into a command or an exclamation.
   The rules taught (each checked against sentences that could break it):
   - A command tells someone to do something. It often starts with an action word or please. Its subject is you, not said.
   - A calm command ends with a period. A strong command (shouted, in danger) can end with !. It is still a command.
   - An exclamation shows strong feeling and ends with !. Often it starts with What or How, but it does not ask.
   Two-right test: every end-mark pick says how it is said (calmly, shouts it); a What/How item that asks has its verb
   before the subject (How strong is the wind?), and one that shows feeling has it after (How strong the wind is);
   no "kind" item without an end mark offers both statement and exclamation (MISTAKES 50): kind sorts use the bins
   Command, Exclamation, Question, decided by word order; a polite "Can you ...?" request is never used (a period is
   sometimes used after one). Builds that can be made shorter from their own tiles list the short form in alt.
   Builds on: Level 5, Lesson 1: sentences and fragments. Engine: gr-unit.js. Story: Book B5, the lighthouse (Reb Shimon). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var KB = ['Command', 'Exclamation', 'Question'];
var EM = ['.', '?', '!'];
GRU({
  id: 'gr-g5-2', code: 'GRAM.L05.02',
  skill: 'I can write commands and exclamations and end them right.',
  builds: 'Level 5, Lesson 1: sentences and fragments',
  game: { game: 'switch-yard', skill: 'GRAM.L05.02' },
  alt: { 'What a big wave it is!': ['What a big wave!'], 'What a tall lighthouse it is!': ['What a tall lighthouse!'], 'Do not touch the lamp.': ['Do not touch the lamp!'], 'How windy it is up here!': ['It is windy up here!'], 'What a long climb that was!': ['That was a long climb!'] },
  photos: [['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio'], ['/pics/core-c45-b5-ch5.webp', 'Reb Shimon climbs to the lantern room'], ['/pics/core-c45-b5-ch6.webp', 'The boys spot a tiny green boat light']],
  hook: { label: 'Steep waves', title: 'An order, or a feeling?',
    pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon talks on the radio',
    pair: [{ text: '<b>Hold the rail.</b>' }, { text: '<b>What a big wave that was!</b>' }], point: 'One tells you to do something. One shows strong feeling.',
    lines: ['<b>Hold the rail.</b>', '<b>What a big wave that was!</b>', 'An order, or a feeling?'] },
  hookb: P('Reb Shimon says, <b>Hold the rail.</b> What is its job?', '', ['It shows strong feeling.', 'It tells you to do something.', 'It asks you something.'], 1, 'It tells you to do something. It is a <b>command</b>.', { pay: 'A command!' }),
  warm: [
    P('What is wrong with it?', '<b>Climbed to the lantern room.</b>', ['It has no subject: who?', 'It has no predicate.', 'It has both. Not whole.'], 0, 'Who climbed? It has <b>no subject</b>.'),
    P('What is wrong with it?', '<b>The old brass key on the shelf.</b>', ['It has no subject: who?', 'It has no predicate.', 'It has both. Not whole.'], 1, 'What did the key do? It has <b>no predicate</b>.')
  ],
  teach: [
    { label: 'commands', title: 'A command tells you what to do.', text: 'Please hand me the rope. Pull the rope.',
      steps: [['A <b>command</b> often starts with <b>please</b> or an action word.', [0, 1, 6], 'hA'],
        ['Who must do it? <b>You</b>. The subject is you, but it is not said.', [1, 2, 3, 4, 6, 7, 8], 'hB'],
        ['A calm command ends with a period.', [5, 9], 'hD']],
      end: 'A command tells you what to do. Its subject is you.' },
    { label: 'strong commands', title: 'Said strongly, it gets !', text: 'Hold on tight! Hold on tight.',
      steps: [['A wave is coming! Reb Shimon shouts: <b>Hold on tight!</b>', [0, 1, 2, 3], 'hB'],
        ['On a calm day he says it calmly, with a period.', [4, 5, 6, 7], 'hA'],
        ['Both are commands. How it is said picks the mark.', [0, 4], 'hD']],
      end: 'A calm command: a period. A strong command: !' },
    { label: 'exclamations', title: 'An exclamation shows strong feeling.', text: 'What a huge wave that was! How cold the spray is!',
      steps: [['An <b>exclamation</b> shows strong feeling. It ends with !', [6, 12], 'hB'],
        ['It often starts with <b>What</b> or <b>How</b>.', [0, 7], 'hA'],
        ['But it does not ask. <b>How cold is the spray?</b> asks. <b>How cold the spray is!</b> shows feeling.', [8, 9, 10, 11], 'hD']],
      end: 'An exclamation shows strong feeling. It ends with !' },
    { label: 'make a command', title: 'Turn it into a command.', text: 'You will close the hatch. Close the hatch.',
      steps: [['<b>You will close the hatch.</b> It tells what you will do.', [0, 1, 2, 3, 4], 'hA'],
        ['Take away <b>You will</b>. Start with the action word.', [0, 1], 'hB'],
        ['<b>Close the hatch.</b> Now it is a command.', [6, 7, 8, 9], 'hD']],
      end: 'Most commands start with the action word.' }
  ],
  we: [
    W('Who is right? Tzvi Hirsch shouts it. <b>Grab the rope ___</b>', '', ['Avrumi', '.<br>A command ends with a period.'], ['Binyamin', '!<br>A shouted command shows strong feeling.'], 1, 'He shouts it, so it shows strong feeling. It is still a command, and it ends with <b>!</b>', { c: ['Dovid', '?<br>He wants someone to grab it.'], hint: 'How does he say it?', pay: 'Binyamin got it!' }),
    So('Read each one. What kind is it?', KB, [['pass me the map', 0], ['how dark the bay is', 1], ['how dark is the bay', 2], ['please light the lamp', 0]], 'Order: <b>pass me the map</b>, <b>please light the lamp</b>. Feeling: <b>how dark the bay is</b>. Asks: <b>how dark is the bay</b>.', { hint: 'How dark IS the bay asks. How dark the bay IS shows feeling.' }),
    P('Who is the subject?', '<b>Pass the map to Dovid.</b>', ['Dovid', 'the map', 'you (not said)'], 2, 'Who must pass it? <b>You</b>. Dovid gets the map.', { hint: 'Who must do it?' }),
    B('Tie the rope.', 'Turn it into a command.', 'Take away <b>You will</b>. Start with the action word: <b>Tie the rope.</b>', ['You', 'will'], { show: '<p class="spsent">You will tie the rope.</p>', hint: 'Start with the action word.' })
  ],
  levels: ['Level 1: what kind is it?', 'Level 2: pick the end mark', 'Level 3: make it'],
  L1: [
    F('Tap every command.', ['Hand me the flashlight', 'The flashlight is on', 'Please shut the hatch', 'Did you shut it', 'Look at the green light'], ['Hand me the flashlight', 'Please shut the hatch', 'Look at the green light'], 'Commands tell you what to do: <b>Hand me ...</b>, <b>Please shut ...</b>, <b>Look at ...</b>'),
    P('What kind is it?', '<b>How tall this tower is</b>', KB, 1, 'It does not ask. It shows strong feeling. It is an <b>exclamation</b>.'),
    P('What kind is it?', '<b>How tall is this tower</b>', KB, 2, '<b>How tall is ...</b> asks something. It is a <b>question</b>.'),
    P('What kind is it?', '<b>Wipe your boots at the door</b>', KB, 0, 'It tells you what to do. It is a <b>command</b>.'),
    So('Read each one. What kind is it?', KB, [['what a bright light that is', 1], ['what is that light', 2], ['climb the stairs slowly', 0], ['what a long night', 1]], 'Feeling: <b>what a bright light</b>, <b>what a long night</b>. Asks: <b>what is that light</b>. Order: <b>climb the stairs</b>.'),
    P('Who is the subject?', '<b>Please bring the logbook to Reb Shimon.</b>', ['Reb Shimon', 'you (not said)', 'the logbook'], 1, 'Who must bring it? <b>You</b>. Reb Shimon gets it.')
  ],
  L2: [
    P('Reb Shimon says it calmly. Which end mark?', '<b>Put the cups on the shelf ___</b>', EM, 0, 'A calm command ends with a <b>period</b>.'),
    P('Avrumi shouts it. Which end mark?', '<b>Watch out for that wave ___</b>', EM, 2, 'A shouted command shows strong feeling: <b>!</b>'),
    P('Avrumi is amazed. Which end mark?', '<b>How bright the stars are tonight ___</b>', EM, 2, 'It does not ask. It shows feeling: <b>!</b>'),
    P('Which end mark goes in the blank?', '<b>How far away is that boat ___</b>', EM, 1, '<b>How far away is ...</b> asks something: <b>?</b>'),
    P('Yehuda is amazed. Which end mark?', '<b>What a loud fog horn that is ___</b>', EM, 2, 'It does not ask. It shows feeling: <b>!</b>'),
    P('Dovid says it calmly. Which end mark?', '<b>Please pass the soup ___</b>', EM, 0, 'A calm command ends with a <b>period</b>.')
  ],
  L3: [
    B('Close the window.', 'Turn it into a command.', 'Take away <b>You will</b>: <b>Close the window.</b>', ['You', 'will'], { show: '<p class="spsent">You will close the window.</p>' }),
    B('What a big wave it is!', 'Make it an exclamation with What a.', 'Start with <b>What a</b> and end with <b>!</b>', ['?', 'the'], { show: '<p class="spsent">The wave is very big.</p>' }),
    B('Sweep the floor.', 'Turn it into a command.', 'Take away <b>You will</b>: <b>Sweep the floor.</b>', ['You', 'will'], { show: '<p class="spsent">You will sweep the floor.</p>' }),
    B('What a tall lighthouse it is!', 'Make it an exclamation with What a.', 'Start with <b>What a</b> and end with <b>!</b>', ['?', 'the'], { show: '<p class="spsent">The lighthouse is very tall.</p>' }),
    P('Which one is a command?', '', ['You will stack the wood.', 'Stack the wood by the stove.', 'Who stacked the wood?'], 1, '<b>Stack the wood ...</b> starts with the action word. It tells you what to do.'),
    P('Which one is an exclamation?', '', ['How cold the water is!', 'How cold is the water?', 'The water is cold today.'], 0, '<b>How cold the water is!</b> shows feeling. <b>How cold is the water?</b> asks.')
  ],
  big: { label: 'Fix the lighthouse rules', pic: '/pics/core-c45-b5-ch5.webp', alt: 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch',
    lines: ['<b>Reb Shimon\'s rules, as Dovid copied them:</b>', 'Do not touch the lamp? You will wipe your boots. Keep the hatch shut. How windy it is up here? Hold the rail on the stairs.'],
    steps: [
      GR.find('Tap the 2 lines with wrong marks.', ['Do not touch the lamp?', 'You will wipe your boots.', 'Keep the hatch shut.', 'How windy it is up here?', 'Hold the rail on the stairs.'], ['Do not touch the lamp?', 'How windy it is up here?'], 'Wrong marks: <b>Do not touch the lamp?</b> is a command, not a question. <b>How windy it is up here?</b> shows feeling. It does not ask.', { pay: 'You found both!' }),
      B('Do not touch the lamp.', 'Fix it. Build it with the right mark.', 'It is a command, not a question: <b>Do not touch the lamp.</b>', ['?'], { from: 'Do not touch the lamp?', to: 'Do not touch the lamp.' }),
      B('How windy it is up here!', 'Fix it. Build it with the right mark.', 'It does not ask. It shows feeling: <b>How windy it is up here!</b>', ['?'], { from: 'How windy it is up here?', to: 'How windy it is up here!' }),
      B('Wipe your boots.', 'Turn this line into a command.', 'Take away <b>You will</b>: <b>Wipe your boots.</b>', ['You', 'will'], { from: 'You will wipe your boots.', to: 'Wipe your boots.' }),
      B('Please close the door.', 'Add one more rule. Build it.', 'It tells you what to do. It is a calm command with a period.', ['?', 'you'], { to: '*', show: '<p class="spsent">Add a rule about the door.</p>' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this. What went wrong?', wrote: 'Dovid wrote: <b>What a long climb that was?</b>',
    opts: ['It is right. What starts a question.', 'It does not ask. It shows feeling, so it needs !', 'It is a command. It needs a period.'], right: 1,
    why: '<b>What a long climb that was</b> does not ask. It shows feeling. It ends with <b>!</b>', pay: 'Right!',
    fix: B('What a long climb that was!', 'Fix it. Build it.', 'It shows feeling: <b>!</b>', ['?']) },
  mixed: [
    P('What is the simple predicate?', '<b>The boys slept on the floor.</b>', ['boys', 'slept', 'floor'], 1, 'What did the boys do? They <b>slept</b>. That is the verb.'),
    P('What does it have?', '<b>Yehuda and Dovid sang zemiros.</b>', ['a compound subject', 'a compound predicate', 'two whole sentences'], 0, 'Two people, one action: a <b>compound subject</b>.'),
    P('What is wrong with it?', '<b>When the boat came in.</b>', ['It has no subject: who?', 'It has no predicate.', 'It has both. Not whole.'], 2, 'It has a subject and a verb, but what happened when it came in? It is <b>not whole</b>.')
  ],
  check: [
    P('What kind is it?', '<b>How quiet the bay is</b>', KB, 1, 'It does not ask. It shows feeling. It is an <b>exclamation</b>.'),
    P('What kind is it?', '<b>Please shut the hatch</b>', KB, 0, 'It tells you what to do. It is a <b>command</b>.'),
    P('What kind is it?', '<b>How deep is the water</b>', KB, 2, '<b>How deep is ...</b> asks. It is a <b>question</b>.'),
    P('Who is the subject?', '<b>Give the flashlight to Avrumi.</b>', ['Avrumi', 'the flashlight', 'you (not said)'], 2, 'Who must give it? <b>You</b>. Avrumi gets it.'),
    P('Reb Shimon says it calmly. Which end mark?', '<b>Fold the blankets ___</b>', EM, 0, 'A calm command ends with a <b>period</b>.'),
    P('Binyamin shouts it. Which end mark?', '<b>Get away from the edge ___</b>', EM, 2, 'A shouted command shows strong feeling: <b>!</b>'),
    P('Dovid is amazed. Which end mark?', '<b>What a kind man Reb Shimon is ___</b>', EM, 2, 'It does not ask. It shows feeling: <b>!</b>'),
    P('Which end mark goes in the blank?', '<b>How long did the storm last ___</b>', EM, 1, '<b>How long did ...</b> asks: <b>?</b>'),
    B('Light the candles.', 'Turn it into a command.', 'Take away <b>You will</b>: <b>Light the candles.</b>', ['You', 'will'], { show: '<p class="spsent">You will light the candles.</p>' }),
    F('Tap every command.', ['Sit by the stove', 'The stove is warm', 'Please pour the tea', 'How warm the stove is', 'Wash the cups'], ['Sit by the stove', 'Please pour the tea', 'Wash the cups'], 'Commands tell you what to do: <b>Sit ...</b>, <b>Please pour ...</b>, <b>Wash ...</b>'),
    W('Who is right? Binyamin is amazed. <b>How fast that boat is ___</b>', '', ['Yehuda', '?<br>It starts with How.'], ['Tzvi Hirsch', '.<br>It tells about the boat.'], 2, 'It does not ask. It shows strong feeling, so it ends with <b>!</b>', { c: ['Avrumi', '!<br>It shows strong feeling.'] }),
    P('Which one is an exclamation?', '', ['What a long night it was!', 'What did you hear last night?', 'It was a long night.'], 0, '<b>What a long night it was!</b> shows feeling. It does not ask.')
  ],
  done: { say: 'I can write commands and exclamations!', pic: '/pics/core-c45-b5-ch6.webp', alt: 'The boys spot a tiny green boat light far out on the water',
    made: 'The lighthouse rules, fixed', home: 'Give someone at home a calm command. Then say an exclamation.' }
});
