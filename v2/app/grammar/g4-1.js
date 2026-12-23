/* v2/app/grammar/g4-1.js: Grammar Level 4, Lesson 1: The four kinds of sentences (GRAM.L04.01). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order: sentences first). Our own sentences (her rule).
   The rules taught (each checked against common sentences that could break it):
   - A statement tells something and ends with a period. "I wonder if ..." tells what he thinks: a statement, not a question.
   - A question asks and ends with a question mark. It OFTEN starts with is, can, do, who, what or how (not always: "You found it?").
   - A command tells someone to do something. The doer is you, but MOST commands do not say it. Most end with a period; a strong one can end with !.
   - An exclamation shows strong feeling and ends with !. It can start with What or How, like a question, but it does not ask.
   No choice shows the end mark when the kind is the question (MISTAKES 32): the words decide, not the mark.
   Items never have two right end marks: What/How exclamations offer only ? and !; calm commands say "calmly"; a sort card has no end mark, so he sorts by meaning, not by looks.
   Builds on: Level 3, commands and exclamations (GRAM.L03.03-04). Engine: gr-unit.js. Story: Lost on the Ridge Trail (Grades 4-5 storybook B2). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var KS = ['Statement', 'Question', 'Command', 'Exclamation'];
var KIND = 'What kind of sentence is it?';
GRU({
  id: 'gr-g4-1', code: 'GRAM.L04.01',
  skill: 'I can tell the four kinds of sentences and end each one right.',
  builds: 'Level 3: commands and exclamations',
  game: { game: 'switch-yard', skill: 'GRAM.L04.01' },
  alt: { 'Stay where you are.': ['Stay where you are!'] },
  photos: [['/pics/core-c45-b2-ch1.webp', 'Avrumi points at a tall cloud over Ridge Trail'], ['/pics/core-c45-b2-ch3.webp', 'Two boys crouch on their packs in the rain'], ['/pics/core-c45-b2-ch5.webp', 'Night under the rock ledge, stars above']],
  hook: { label: 'A storm on the trail', title: 'A storm is coming!',
    pic: '/pics/core-c45-b2-ch1.webp', alt: 'Boys on Ridge Trail; Avrumi points up at a tall cloud that is flat on top',
    pair: [{ text: 'Avrumi points up. <b>Look at that cloud.</b>' }, { text: 'Tzvi Hirsch asks, <b>Is it going to rain?</b>' }], point: 'Every sentence has a job. Today: the four kinds.',
    lines: ['Avrumi points up. <b>Look at that cloud.</b>', 'Tzvi Hirsch asks, <b>Is it going to rain?</b>', 'Every sentence has a job.', 'Today: the <b>four kinds</b>.'] },
  hookb: P('Tzvi Hirsch asks, <b>Is it going to rain?</b> What is its job?', '', ['It tells something.', 'It asks something.', 'It gives an order.'], 1, 'It asks something, so it is a <b>question</b>. It ends with <b>?</b>', { pay: 'It asks!' }),
  warm: [
    P(KIND, '<b>Hold the rope tight.</b>', ['a question', 'a command', 'an exclamation'], 1, 'It tells someone to do something. It is a <b>command</b>.'),
    P('Which end mark goes in the blank?', '<b>What a huge cloud that is ___</b>', ['.', '?', '!'], 2, 'It does not ask. It shows strong feeling. It ends with <b>!</b>')
  ],
  teach: [
    { label: 'tell and ask', title: 'Some sentences <em>tell</em>. Some <em>ask</em>.', text: 'The cloud is flat on top. Is a storm coming? I wonder if it will rain.',
      steps: [['A <b>statement</b> tells something. It ends with a period.', [0, 1, 2, 3, 4, 5, 6], 'hA'],
        ['A <b>question</b> asks something. It ends with a question mark. It often starts with is, can, do, who, what or how.', [7, 8, 9, 10, 11], 'hB'],
        ['<b>I wonder if ...</b> tells what he thinks. It does not ask. It is a statement, with a period.', [12, 13, 14, 15, 16, 17, 18], 'hA']],
      end: 'Tells: a period. Asks: a question mark.' },
    { label: 'give an order', title: 'Some sentences tell you <em>to do</em> something.', text: 'Stay on the trail. Please follow me.',
      steps: [['A <b>command</b> tells someone to do something.', [0, 1, 2, 3, 4], 'hA'],
        ['It often starts with an action word, or with <b>please</b>.', [0, 5], 'hD'],
        ['Who must do it? <b>You!</b> But most commands do not say <b>you</b>. Most end with a period.', [4, 8], 'hB']],
      end: 'A command tells someone to do something.' },
    { label: 'strong feeling', title: 'Some sentences show <em>strong feeling</em>.', text: 'What a loud crash that was! Get down low!',
      steps: [['An <b>exclamation</b> shows strong feeling. It ends with an exclamation mark.', [0, 1, 2, 3, 4, 5, 6], 'hB'],
        ['It can start with <b>What</b> or <b>How</b>, like a question. But it does not ask anything!', [0], 'hC'],
        ['A strong command can end with <b>!</b> too. <b>Get down low!</b> is still a command.', [7, 8, 9, 10], 'hA']],
      end: 'Four kinds: statement, question, command, exclamation.' }
  ],
  we: [
    So('Read each one. What is its job?', KS, [['we will wait under the rock', 0], ['where is the blue mark', 1], ['hold my hand', 2], ['how dark the sky is', 3]], 'Tells: <b>we will wait</b>. Asks: <b>where is</b>. Order: <b>hold my hand</b>. Feeling: <b>how dark the sky is</b>.', { hint: 'Does it tell, ask, order or show feeling?' }),
    W('What kind is it? <b>I wonder where the trail goes ___</b>', '', ['Avrumi', 'It is a question.'], ['Tzvi Hirsch', 'It is a statement.'], 1, 'It tells what he wonders. It does not ask. It is a <b>statement</b>.', { c: ['Dovid', 'It is a command.'], hint: 'Does it ask, or tell what he thinks?', pay: 'Tzvi Hirsch is right!' }),
    P('Avrumi says it calmly. Which end mark?', '<b>Put on your poncho ___</b>', ['?', '.', '!'], 1, 'A calm command ends with a <b>period</b>.', { hint: 'Is it an order or a question?' }),
    B('How fast the clouds move!', 'Avrumi is amazed. Build what he says.', 'It shows strong feeling. It does not ask. It ends with <b>!</b>', ['?'], { hint: 'Does it ask? Or show feeling?' })
  ],
  levels: ['Level 1: what is its job?', 'Level 2: pick the end mark', 'Level 3: change the kind'],
  L1: [
    P('Avrumi says it calmly. What kind is it?', '<b>The wind took my cap ___</b>', KS, 0, 'It tells what happened. It is a <b>statement</b>.'),
    P(KIND, '<b>Did you see where it went ___</b>', KS, 1, 'It asks something. It is a <b>question</b>.'),
    F('Tap every command.', ['Look behind that rock', 'The rock is huge', 'Stay on the trail', 'Did you look there'], ['Look behind that rock', 'Stay on the trail'], 'A command tells someone what to do: <b>Look behind that rock. Stay on the trail.</b>'),
    P(KIND, '<b>What a strong wind this is ___</b>', KS, 3, 'It shows strong feeling. It does not ask. It is an <b>exclamation</b>.'),
    B('How did the cap fly so far?', 'Build the question.', '<b>How did ...</b> asks something. It ends with <b>?</b>', ['!']),
    So('Read each one. What is its job?', KS, [['the trail is wet', 0], ['can you see the blue mark', 1], ['tie your boots', 2], ['what a mess this is', 3]], 'Tells: <b>the trail is wet</b>. Asks: <b>can you see</b>. Order: <b>tie your boots</b>. Feeling: <b>what a mess</b>.')
  ],
  L2: [
    P('Which end mark goes in the blank?', '<b>Where is Reb Akiva ___</b>', ['.', '?', '!'], 1, 'It asks something. It ends with a <b>question mark</b>.'),
    P('Which end mark goes in the blank?', '<b>How cold the rain is ___</b>', ['.', '!', '?'], 1, 'It does not ask. It shows strong feeling: <b>!</b>'),
    P('Which end mark goes in the blank?', '<b>I wonder if Reb Akiva can hear us ___</b>', ['?', '!', '.'], 2, 'It tells what Avrumi wonders. It does not ask. Use a <b>period</b>.'),
    P('Avrumi says it calmly. Which end mark?', '<b>Sit on your pack ___</b>', ['.', '?', '!'], 0, 'A calm command ends with a <b>period</b>.'),
    B('Can you blow the whistle?', 'Build the question.', 'It asks something. It ends with <b>?</b>', ['.']),
    B('What a long night this will be!', 'Build it. Pick the end mark.', 'It shows strong feeling. It does not ask. It ends with <b>!</b>', ['?'])
  ],
  L3: [
    B('Is the map wet?', 'Turn it into a question.', 'Move <b>is</b> to the front: <b>Is the map wet?</b>', ['.'], { show: '<p class="spsent">The map is wet.</p>' }),
    B('Can you see the trail?', 'Turn it into a question.', 'Move <b>can</b> to the front: <b>Can you see the trail?</b>', ['.'], { show: '<p class="spsent">You can see the trail.</p>' }),
    B('Stay with me.', 'Turn it into a command.', 'A command tells him what to do: <b>Stay with me.</b>', ['will', '?'], { show: '<p class="spsent">You will stay with me.</p>' }),
    B('How tall the rock is!', 'Turn it into an exclamation. Start with How.', 'It shows strong feeling and ends with <b>!</b>', ['?'], { show: '<p class="spsent">The rock is very tall.</p>' }),
    P(KIND, '<b>Tell me where you are ___</b>', ['Question', 'Statement', 'Command'], 2, 'It tells someone to do something. It does not ask. It is a <b>command</b>.'),
    P('Which one is a question?', '', ['How far we walked', 'How far did we walk', 'We walked so very far'], 1, '<b>How far did we walk?</b> asks something. <b>How far we walked!</b> shows feeling.')
  ],
  big: { label: 'Fix Tzvi Hirsch\'s notebook', pic: '/pics/core-c45-b2-ch5.webp', alt: 'Night under the rock ledge; the boys look up at the stars',
    lines: ['<b>Tzvi Hirsch\'s notebook:</b>', 'What a night it was? Were we scared. The wind howled all night. I wonder if anyone heard the whistle? Did the ranger come? Stay put and stay together.'],
    steps: [
      GR.find('Tap the 3 sentences with wrong end marks.', ['What a night it was?', 'Were we scared.', 'The wind howled all night.', 'I wonder if anyone heard the whistle?', 'Did the ranger come?', 'Stay put and stay together.'], ['What a night it was?', 'Were we scared.', 'I wonder if anyone heard the whistle?'], 'Wrong marks: <b>What a night it was!</b> <b>Were we scared?</b> <b>I wonder if anyone heard the whistle.</b> The other three are right.', { pay: 'You found all three!' }),
      B('What a night it was!', 'Fix it. Build it with the right end mark.', 'It shows strong feeling. It does not ask: <b>!</b>', ['?'], { from: 'What a night it was?', to: 'What a night it was!' }),
      B('Were we scared?', 'Fix it. Build it with the right end mark.', '<b>Were we ...</b> asks something: <b>?</b>', ['.'], { from: 'Were we scared.', to: 'Were we scared?' }),
      B('I wonder if anyone heard the whistle.', 'Fix it. Build it with the right end mark.', 'It tells what he wonders. It does not ask: a <b>period</b>.', ['?'], { from: 'I wonder if anyone heard the whistle?', to: 'I wonder if anyone heard the whistle.' }),
      B('Stay where you are.', 'Add a command for a lost hiker.', 'A command tells him what to do. A period or ! Both work.', ['?', '!'], { to: '*', show: '<p class="spsent">Tell a lost hiker what to do.</p>' })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>How did Scout find them!</b>',
    opts: ['It asks, so it needs a question mark.', 'It shows strong feeling, so the ! at the end is right.', 'It needs a period.'], right: 0,
    why: '<b>How did Scout find them</b> asks something. It needs <b>?</b>', pay: 'It asks!',
    fix: B('How did Scout find them?', 'Fix it. Build it.', 'It asks something: <b>?</b>', ['!']) },
  mixed: [
    P('Sentence or fragment?', '<b>Under the big rock.</b>', ['a sentence', 'a question', 'a fragment'], 2, 'It does not say who did what. It is a <b>fragment</b>.'),
    T('Reb Akiva blew his whistle three times.', ['Reb', 'Akiva'], 'Tap the subject: the naming part.', 'Who blew? <b>Reb Akiva</b>. That is the subject.'),
    P('One berry, two ___.', '', ['berrys', 'berries', 'berryes'], 1, 'Consonant + y: change y to i and add -es: <b>berries</b>.')
  ],
  check: [
    P(KIND, '<b>Watch out for the deer ___</b>', KS, 2, 'It tells someone to do something. It is a <b>command</b>.'),
    P(KIND, '<b>How far is the lookout ___</b>', KS, 1, '<b>How far is ...</b> asks something. It is a <b>question</b>.'),
    P(KIND, '<b>How bright the stars are ___</b>', KS, 3, 'It does not ask. It shows strong feeling. It is an <b>exclamation</b>.'),
    P(KIND, '<b>I wonder where Scout is ___</b>', KS, 0, 'It tells what he wonders. It is a <b>statement</b>.'),
    P('Which end mark goes in the blank?', '<b>Do you have the compass ___</b>', ['.', '!', '?'], 2, 'It asks something: <b>?</b>'),
    P('Which end mark goes in the blank?', '<b>What a smart dog Scout is ___</b>', ['.', '?', '!'], 2, 'It does not ask. It shows strong feeling: <b>!</b>'),
    B('Is the poncho dry?', 'Turn it into a question.', 'Move <b>is</b> to the front: <b>Is the poncho dry?</b>', ['.'], { show: '<p class="spsent">The poncho is dry.</p>' }),
    B('Hand me the flashlight.', 'Build the command.', 'It tells someone to do something. It ends with a <b>period</b>.', ['?']),
    So('Read each one. What is its job?', KS, [['the ranger has a radio', 0], ['who saw my cap', 1], ['blow the whistle three times', 2], ['what a brave dog', 3]], 'Tells: <b>the ranger has a radio</b>. Asks: <b>who saw</b>. Order: <b>blow the whistle</b>. Feeling: <b>what a brave dog</b>.'),
    So('Read each one. What is its job?', KS, [['how tired we are', 3], ['please pack the map', 2], ['how long is the trail', 1], ['the rain stopped at dawn', 0]], 'Feeling: <b>how tired we are</b>. Order: <b>please pack</b>. Asks: <b>how long is</b>. Tells: <b>the rain stopped</b>.'),
    W('What kind is it? <b>Tell me your name ___</b>', '', ['Avrumi', 'It is a question.'], ['Yehuda', 'It is a command.'], 1, 'It tells someone to do something. It does not ask. It is a <b>command</b>.', { c: ['Binyamin', 'It is a statement.'] }),   /* LOOK-34: over 14 letters, the cards stack in rows; 'A statement' spilled out of its card at 1366 */
    P('Which one is an exclamation?', '', ['How tired we are', 'How tired are we', 'We are tired now'], 0, '<b>How tired we are!</b> shows strong feeling. <b>How tired are we?</b> asks.')
  ],
  done: { say: 'I can tell the four kinds of sentences!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    made: 'Tzvi Hirsch\'s notebook, fixed', home: 'At supper, say one sentence of each kind.' }
});
