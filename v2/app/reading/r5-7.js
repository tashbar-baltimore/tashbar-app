/* v2/app/reading/r5-7.js: Reading Level 5, Lesson 7: The message, and how the story shows it (RDG.L05.07).
   Seat RD5-BUILD (WS1-CONNEC, session_01CJTs1fjDA4DPEqJgaU7aDy), built 2026-12-22 in the shape of RD-BUILD-5A's r5-1..r5-3.
   SOURCE: her Reaching Higher Parts 1-3 (canva.md section 4: the message at the end). Her text is not used. Story: "The Stone
   Arrow", a short telling of the library's B2 cast (Tzvi Hirsch and Avrumi off the trail on a camp hike, a night under a ledge,
   a white stone arrow at dawn, a search drone, a ranger and his dog), on core-c45-b2-ch6-wide (the stone arrow on the slab).
   Middah: menuchas hanefesh, staying calm in trouble and thinking before you act.
   Rules taught: the message is the lesson the story teaches us, not an event; what the characters do shows it; the end shows that
   it worked, and the last words often say it.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R5-7): today, a warm-up, Watch me then Together for each
   step (the message; what they do; how the end shows it), a short try of 6, the check (gr-unit.js C.short).
   SCENE: the slab with the stone arrow stays on every screen; the note fills with his right sentences (the maker's scene.work).
   Two-right test: "message or event" cards are either a lesson (no names, true for anyone) or a thing that happened; "shows it"
   cards are acts of calm thinking, "does not" cards are plain facts that teach nothing. Tap rule: a tap word is once in its block.
   Who's right?: Yehuda (we), Dovid (L3), Binyamin (check); wrong: Chaim, Eli, Avrumi, Shmuli, Naftali. Builds on: Level 5, Lesson 6. */
var T = GR.tap, P = GR.pick, W = GR.who;
var MIX = function (c) { return c.length === 3 ? [c[2], c[0], c[1]] : c.length === 4 ? [c[2], c[0], c[3], c[1]] : c; };
var So = function (say, bins, cards, why, o) { return GR.sort(say, bins, MIX(cards), why, o); };
var RT = 'Who\'s right?', WF = 'Which word fits?', ME = ['message', 'event'], SH = ['shows it', 'does not'];
var PIC = '/pics/core-c45-b2-ch6-wide.webp', ALT = 'A giant arrow of white stones on a bare rock slab, an orange poncho on a big rock, fog in the valley';
var CH = [
  'The Stone Arrow: On a camp hike, Tzvi Hirsch slid down a slope after his red cap. Avrumi climbed down to him.',
  'Now the two boys were off the trail. Rain fell, and they could not find the way back.',
  'Tzvi Hirsch wanted to run and look for the trail. Avrumi said they should stay in one place.',
  'They spent the night under a rock ledge. They shared their food and took turns sleeping.',
  'At dawn, they set white stones in a giant arrow on the rock. It pointed to their ledge.',
  'A search drone saw the arrow. Soon a ranger and his dog found them. At the campfire, Tzvi Hirsch said: when you are lost, stop and think.'
];
GRU({
  id: 'rd-r5-7', code: 'RDG.L05.07', game: { game: 'word-tower', skill: 'RDG.L05.07' }, shufPicks: true, short: true,
  grower: { label: 'White stones', slots: 18 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can find the message of a story and show how the story teaches it.',
  builds: 'Reading Level 5, Lesson 6: summarize in 5 steps',
  hook: { label: 'The Stone Arrow', title: 'The message', pic: PIC, alt: ALT,
    lines: ['<b>Two boys, lost in the rain.</b>', 'What does their story teach us?', 'Today: find the message.'] },
  hookb: P('What did the boys make?', CH[4], ['an arrow of stones', 'a tent of sticks', 'a fire of logs'], 0, 'They made <b>an arrow of white stones</b>.', { pay: 'You read it!' }),
  warm: [
    P('Which point is missing?', 'Dovid wanted the sukkah up. But winds came. Then the bell rang.', ['So: he built an alarm.', 'But: winds came.', 'Then: the bell rang.'], 0, '<b>So</b> is missing: he built an alarm.'),
    T(CH[3], ['ledge'], 'Tap the word for a shelf of rock.', 'They slept under a rock <b>ledge</b>.')
  ],
  teach: [
    { label: 'the message', title: 'The message', text: 'The message is the lesson: when you are lost, stop and think.',
      steps: [['<b>Message</b>: what the story teaches.', [1], 'hD'], ['It is a <b>lesson</b> for us too.', [4], 'hA'], ['<b>When you are lost, stop and think.</b>', [5, 6, 7, 8, 9, 10, 11], 'hB']],
      end: 'The message is not what happens. It is what we learn.' },
    { label: 'what they do', title: 'What they do shows it', text: 'They stayed in one place, and they built an arrow.',
      steps: [['Look at what they <b>do</b>.', [0], 'hD'], ['<b>They stayed in one place.</b> They did not run.', [1, 2, 3, 4], 'hA'], ['<b>They built an arrow.</b> They thought.', [6, 7, 8, 9], 'hB']],
      end: 'What the people do shows the message.' },
    { label: 'how it ends', title: 'The end shows it worked', text: 'The drone saw the arrow, so a ranger found them.',
      steps: [['The end: <b>the drone saw the arrow</b>.', [0, 1, 2, 3, 4], 'hA'], ['<b>So</b>: because they thought.', [5], 'hD'], ['<b>A ranger found them.</b> Thinking worked.', [6, 7, 8, 9], 'hB']],
      end: 'The end shows the message worked. The last words often say it.' }
  ],
  we: [
    T(CH[5], ['stop', 'think'], 'What did Tzvi Hirsch learn? Tap 2.', 'When you are lost, <b>stop</b> and <b>think</b>.', { hint: 'Look at the last words.' }),
    T(CH[2], ['stay'], 'What did Avrumi say to do? Tap it.', 'He said to <b>stay</b> in one place.', { hint: 'Find what Avrumi said.' }),
    W(RT, 'What is the message?', ['Yehuda', 'When you are lost, stop and think.'], ['Chaim', 'A red cap can blow away.'], 0, 'Yehuda found the lesson: <b>when you are lost, stop and think</b>.', { c: ['Eli', 'Two boys went on a hike.'], hint: 'An event happens. A message teaches.' })
  ],
  levels: ['Level 1: the message', 'Level 2: what they do', 'Level 3: how the end shows it'],
  L1: [
    So('Message or event?', ME, [['Stop and think when you are lost.', 0], ['The boys slept under a ledge.', 1], ['Stay calm in trouble.', 0], ['A drone saw the arrow.', 1]], 'A message <b>teaches</b>. An event <b>happens</b>.'),
    P('Which is a message, not an event?', '', ['Stay calm and think.', 'Tzvi Hirsch lost his cap.', 'The rain fell all night.'], 0, 'It teaches: <b>stay calm and think</b>.'),
    P('What is the message of The Last Challah?', '', ['Help a neighbor in need.', 'Bakeries sell out of challah early on Fridays.', 'Reb Zalman lives on the corner.'], 0, 'It teaches: <b>help a neighbor in need</b>.'),
    T(CH[1], ['trail'], 'What were they off? Tap it.', 'They were off the <b>trail</b>.'),
    P('The message is...', '', ['what the story teaches us', 'the name of the story and the boy in it', 'the last event'], 0, 'The message: <b>what the story teaches us</b>.'),
    T(CH[0], ['cap'], 'What did he slide after? Tap it.', 'He slid after his red <b>cap</b>.')
  ],
  L2: [
    P('What did Avrumi want them to do?', CH[2], ['stay in one place', 'run and look for the trail', 'climb back up the slope'], 0, 'Avrumi said: <b>stay in one place</b>.'),
    T(CH[4], ['white', 'stones'], 'What did they build with? Tap 2.', 'They used <b>white stones</b>.'),
    So('Does it show the message?', SH, [['They stayed in one place.', 0], ['His cap was red.', 1], ['They built an arrow.', 0], ['It was a camp hike.', 1]], 'Staying put and the arrow <b>show it</b>. A red cap and a hike <b>do not</b>.'),
    P('Why did they build the arrow?', CH[4], ['so searchers could find them', 'to make a game to play while they waited', 'to keep the rain off'], 0, 'It pointed to their ledge, <b>so searchers could find them</b>.'),
    T(CH[3], ['shared'], 'What did they do with their food? Tap it.', 'They <b>shared</b> their food.'),
    P('Which act shows stop and think?', '', ['They built a stone arrow.', 'Tzvi Hirsch slid after his cap.', 'Rain fell all day long.'], 0, 'A plan: <b>they built a stone arrow</b>.'),
    T(CH[2], ['run', 'look'], 'What did Tzvi Hirsch want to do? Tap 2.', 'He wanted to <b>run</b> and <b>look</b>. Avrumi said to stay.'),
    P('Which act goes against the message?', '', ['They ran off in the dark.', 'They stayed under the ledge.', 'They built an arrow.'], 0, 'Running off is <b>not</b> stop and think.')
  ],
  L3: [
    T(CH[5], ['drone'], 'What saw the arrow? Tap it.', 'A search <b>drone</b> saw the arrow.'),
    W(RT, 'How does the end show the message?', ['Yehuda', 'They thought, so they were found.'], ['Eli', 'The ranger had a dog.'], 0, 'Yehuda is right: <b>they stopped and thought, so they were found</b>.', { c: ['Shmuli', 'It was night.'], pay: 'You found how the end shows it!' }),
    P('Where are the message words often said?', '', ['at the end', 'in the title only', 'in the first word'], 0, 'The last words often say it: <b>at the end</b>.'),
    So('Put it in order.', ['first', 'next', 'last'], [['They stopped and thought.', 0], ['They built an arrow.', 1], ['A ranger found them.', 2]], 'They <b>thought</b>, they <b>built</b>, they were <b>found</b>.'),
    P('What is the message of The Wind Alarm?', '', ['Think ahead to keep a mitzvah safe.', 'A bell can be very loud at night.', 'Sukkah walls are made of cloth and wood.'], 0, 'Dovid thought ahead: <b>think ahead to keep a mitzvah safe</b>.'),
    P('What did Tzvi Hirsch say at the campfire?', CH[5], ['when you are lost, stop and think', 'a search dog is the best friend to have', 'never go on a hike'], 0, 'He said: <b>when you are lost, stop and think</b>.')
  ],
  check: [
    T(CH[4], ['arrow'], 'What did they make? Tap it.', 'A giant <b>arrow</b> of stones.'),
    So('Message or event?', ME, [['Help a neighbor in need.', 0], ['The bell rang at night.', 1], ['Think ahead.', 0], ['Tzvi Hirsch cleared steps.', 1]], 'A message <b>teaches</b>. An event <b>happens</b>.'),
    T(CH[3], ['turns'], 'How did they sleep? Tap the word.', 'They took <b>turns</b>.'),
    P('What is the message of The Stone Arrow?', '', ['When you are lost, stop and think.', 'Two boys slept under a rock ledge.', 'A drone flew over the hills.'], 0, 'It teaches: <b>when you are lost, stop and think</b>.'),
    W(RT, 'What shows the message?', ['Binyamin', 'They stayed put and built an arrow.'], ['Naftali', 'His cap was red.'], 0, 'Binyamin looked at what they did: <b>they stayed put and built an arrow</b>.', { c: ['Chaim', 'The rain was cold.'] }),
    P('The message is...', '', ['a lesson we learn from the story', 'what happens first in the story', 'the name of the main boy'], 0, 'The message: <b>a lesson we learn from the story</b>.'),
    So('Does it show the message?', SH, [['They did not run off.', 0], ['The cap was red.', 1], ['They set stones in an arrow.', 0], ['It was a camp hike.', 1]], 'Calm acts <b>show it</b>. Plain facts <b>do not</b>.'),
    P('How did the boys get found?', CH[5], ['A drone saw the arrow.', 'They ran back to camp.', 'Tzvi Hirsch found his cap.'], 0, '<b>A drone saw the arrow.</b>'),
    P('A boy is lost in a big store. What should he do?', '', ['Stop, stay in one place, and think.', 'Run fast up and down every row.', 'Shout and run out the door.'], 0, 'The message helps here too: <b>stop, stay, and think</b>.'),
    P('How do you find the message?', '', ['Ask: what did they learn?', 'Count the people in it.', 'Read the first line only.'], 0, 'Ask: <b>what did they learn?</b>'),
    T(CH[1], ['Rain'], 'What fell? Tap it.', '<b>Rain</b> fell.'),
    P(WF, 'They stopped and thought, ___ they were found.', ['so', 'but', 'or'], 0, 'Because they thought: <b>so</b>.')
  ],
  done: { say: 'I can find the message!', pic: PIC, alt: ALT, made: 'My message chart', home: 'Tell a story you know. What does it teach? What act shows it?' }
});
