/* v2/app/reading/r5-6.js: Reading Level 5, Lesson 6: Summarize in 5 steps: which point is missing? (RDG.L05.06).
   Seat RD5-BUILD (WS1-CONNEC, session_01CJTs1fjDA4DPEqJgaU7aDy), built 2026-12-22 in the shape of RD-BUILD-5A's r5-1..r5-3.
   SOURCE: her Summarizing in 5 steps (canva.md section 4, reading routines). Her text is not used. The 5 steps: Somebody, Wanted,
   But, So, Then. Story: "The Wind Alarm", on the library's core-c45-p-gadget (Dovid shows his homemade wind alarm in the basement).
   Middah: thinking ahead to guard a mitzvah (the sukkah stays up all Yom Tov), and sharing what you made.
   Rules taught: Somebody is who it is about, Wanted is what he wants; But is the problem, So is what he does about it; Then is how
   it ends; a summary is those five, short, and leaves out small details. To find a missing point, check the five steps in order.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R5-6): today, a warm-up, Watch me then Together for each
   step (somebody and wanted; but and so; then, the whole summary), a short try of 6, the check (gr-unit.js C.short).
   SCENE: the basement stays on every screen; the note fills with his right sentences (the maker's scene.work).
   Two-right test: each "which point is missing?" summary leaves out exactly one of the five steps; the decoys name steps the
   summary already has. Sort cards are each one step of one summary. Tap rule: a tap word is once in its block.
   Who's right?: Yehuda (we), Dovid (L3), Binyamin (check); wrong: Chaim, Eli, Avrumi, Shmuli, Naftali. Builds on: Level 5, Lesson 5. */
var T = GR.tap, P = GR.pick, W = GR.who;
var MIX = function (c) { return c.length === 3 ? [c[2], c[0], c[1]] : c.length === 4 ? [c[2], c[0], c[3], c[1]] : c.length === 5 ? [c[2], c[4], c[0], c[3], c[1]] : c; };
var So = function (say, bins, cards, why, o) { return GR.sort(say, bins, MIX(cards), why, o); };
var WF = 'Which word fits?', MS = 'Which point is missing?', FIVE = ['Somebody', 'Wanted', 'But', 'So', 'Then'];
var PIC = '/pics/core-c45-p-gadget.webp', ALT = 'Dovid shows his homemade wind alarm to his friends in the basement';
var CH = [
  'The Wind Alarm: Dovid\'s family built their sukkah in the yard. The walls were cloth on a light frame.',
  'Dovid wanted the sukkah to stay up for Yom Tov. He knew a strong wind could knock it down.',
  'But big winds often came at night, when everyone was asleep. No one would know in time.',
  'So Dovid built a wind alarm. When the wind blew hard, a spinning wheel hit a bell.',
  'The night before Yom Tov, the bell rang. Abba and Dovid ran out and tied the frame down with rope.',
  'Then the sukkah stood all Yom Tov. The neighbors asked Dovid to build alarms for them too.'
];
GRU({
  id: 'rd-r5-6', code: 'RDG.L05.06', game: { game: 'word-tower', skill: 'RDG.L05.06' }, shufPicks: true, short: true,
  grower: { label: 'Summary steps', slots: 24 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can summarize a story in 5 steps and find a missing point.',
  builds: 'Reading Level 5, Lesson 5: steps and compare',
  hook: { label: 'The Wind Alarm', title: 'Summarize in 5 steps', pic: PIC, alt: ALT,
    lines: ['<b>A whole story in five short steps.</b>', 'Somebody, Wanted, But, So, Then.', 'Today: find the missing step.'] },
  hookb: P('Who is this story about?', CH[1], ['Dovid', 'Abba', 'the neighbors'], 0, 'It is about <b>Dovid</b>. He is the Somebody.', { pay: 'You found step 1!' }),
  warm: [
    P('Which form is it?', 'First, bees make wax. Next, they chew it.', ['steps in order', 'same and different', 'a story with a problem'], 0, 'First, next: <b>steps in order</b>.'),
    T(CH[0], ['frame'], 'Tap the word for what holds the walls.', 'Cloth on a light <b>frame</b>.')
  ],
  teach: [
    { label: 'somebody, wanted', title: 'Somebody and Wanted', text: 'Dovid wanted his sukkah to stay up.',
      steps: [['<b>Somebody</b>: who is it about? <b>Dovid</b>.', [0], 'hA'], ['<b>Wanted</b>: what does he want?', [1], 'hD'], ['<b>His sukkah to stay up.</b>', [2, 3, 4, 5, 6], 'hB']],
      end: 'Steps 1 and 2: who, and what he wants.' },
    { label: 'but, so', title: 'But and So', text: 'But winds came at night, so he built an alarm.',
      steps: [['<b>But</b>: the problem comes next.', [0], 'hD'], ['The problem: <b>winds came at night</b>.', [1, 2, 3, 4], 'hA'], ['<b>So</b>: what he did. <b>He built an alarm.</b>', [5, 6, 7, 8, 9], 'hB']],
      end: 'Steps 3 and 4: the problem, and what he does about it.' },
    { label: 'then', title: 'Then: the end', text: 'Then the bell rang, and the sukkah stayed up.',
      steps: [['<b>Then</b>: how it ends.', [0], 'hD'], ['<b>The bell rang.</b>', [1, 2, 3], 'hA'], ['<b>The sukkah stayed up.</b>', [5, 6, 7, 8], 'hB']],
      end: 'Somebody, Wanted, But, So, Then: five short steps. Small details stay out.' }
  ],
  we: [
    T(CH[1], ['wanted'], 'Tap the word for step 2.', '<b>Wanted</b>: the sukkah to stay up.', { hint: 'Step 2 is what he wants.' }),
    T(CH[2], ['But'], 'Tap the word that starts the problem.', '<b>But</b>: the winds came at night.', { hint: 'Step 3 starts with But.' }),
    W(MS, 'Dovid wanted the sukkah up. But winds came at night. Then the sukkah stayed up.', ['Yehuda', 'So: he built an alarm.'], ['Chaim', 'Somebody: Dovid.'], 0, 'Yehuda checked the five steps: <b>So</b> is missing. He built an alarm.', { c: ['Eli', 'Then: the sukkah stayed up.'], hint: 'Somebody, Wanted, But, So, Then. Which one is not there?' })
  ],
  levels: ['Level 1: somebody and wanted', 'Level 2: but and so', 'Level 3: which point is missing?'],
  L1: [
    P('What did Dovid want?', CH[1], ['the sukkah to stay up', 'to sleep in the sukkah all night', 'a new bell'], 0, 'Wanted: <b>the sukkah to stay up</b>.'),
    T(CH[1], ['stay', 'up'], 'What should the sukkah do? Tap 2.', 'He wanted it to <b>stay up</b>.'),
    P('Which is the Wanted step?', '', ['Dovid wanted the sukkah to stay up.', 'The bell rang that night.', 'Dovid built an alarm.'], 0, 'Wanted: <b>the sukkah to stay up</b>.'),
    T('Reb Zalman wanted challah for Shabbos.', ['Reb', 'Zalman'], 'Tap the Somebody. Tap 2.', 'The Somebody: <b>Reb Zalman</b>.'),
    T(CH[0], ['cloth'], 'What were the walls made of? Tap it.', 'The walls were <b>cloth</b>.'),
    P('What is a summary?', '', ['the main points, in a few lines', 'every single word of the story, again', 'the title and the first line'], 0, 'A summary: <b>the main points, in a few lines</b>.')
  ],
  L2: [
    T(CH[2], ['night'], 'When did big winds come? Tap it.', 'They came at <b>night</b>.'),
    P('Which is the But step?', '', ['Winds came at night.', 'Dovid built a wind alarm.', 'The sukkah stood all Yom Tov.'], 0, 'The problem: <b>winds came at night</b>.'),
    T(CH[3], ['So'], 'Tap the word that starts step 4.', '<b>So</b>: what he did about it.'),
    P('Which is the So step?', '', ['He built a wind alarm.', 'He went to sleep early.', 'He took the sukkah down.'], 0, 'So: <b>he built a wind alarm</b>.'),
    So('But or So?', ['But', 'So'], [['Winds came at night.', 0], ['Dovid built an alarm.', 1], ['No one would know in time.', 0], ['He made a wheel hit a bell.', 1]], 'But: <b>the problem</b>. So: <b>what he did</b>.'),
    P(WF, 'Dovid wanted the sukkah up, ___ winds came.', ['but', 'so', 'or'], 0, 'The problem comes next: <b>but</b>.'),
    P(WF, 'Winds came at night, ___ Dovid built an alarm.', ['so', 'but', 'or'], 0, 'What he did about it: <b>so</b>.'),
    T(CH[4], ['rope'], 'What did they tie it with? Tap it.', 'They tied it down with <b>rope</b>.')
  ],
  L3: [
    W(MS, 'Dovid wanted the sukkah up. But winds came at night. So he built an alarm.', ['Yehuda', 'Then: the sukkah stayed up.'], ['Avrumi', 'But: winds came at night.'], 0, 'Yehuda checked all five: <b>Then</b> is missing. The sukkah stayed up.', { c: ['Shmuli', 'Wanted: the sukkah up.'], pay: 'You found the missing step!' }),
    P(MS, 'Tzvi Hirsch wanted to help. But no challah was left. Then Reb Zalman smiled.', ['So: he gave his own.', 'But: none were left.', 'Somebody: Reb Zalman.'], 0, 'What did he do? <b>So</b> is missing: he gave his own challah.'),
    So('Put each in its step.', FIVE, [['Dovid', 0], ['the sukkah to stay up', 1], ['winds at night', 2], ['he built an alarm', 3], ['the sukkah stayed up', 4]], '<b>Dovid</b> wanted <b>the sukkah up</b>, but <b>winds came</b>, so <b>he built an alarm</b>. Then <b>the sukkah stayed up</b>.'),
    P('Which summary is best?', '', ['Dovid wanted the sukkah up, but winds came. So he built an alarm, and it rang.', 'Dovid has a sukkah with cloth walls, a frame, a table and chairs, and a yard behind his house.', 'The bell rang.'], 0, 'The best one has <b>all five steps</b> and no small details.'),
    P(MS, 'Reb Mendel wanted to go to shul. So Tzvi Hirsch cleared his steps. Then he was the tenth man.', ['But: snow buried his steps.', 'So: the steps were cleared.', 'Then: a minyan.'], 0, 'The problem is missing: <b>But</b> snow buried his steps.'),
    T(CH[5], ['neighbors'], 'Who asked for alarms too? Tap the word.', 'The <b>neighbors</b> asked for alarms.')
  ],
  check: [
    T('Yossi wanted to say Kaddish.', ['wanted'], 'Tap the word for step 2.', '<b>Wanted</b>: to say Kaddish.'),
    T('So Yossi asked one more man to come.', ['So'], 'Tap the word that starts step 4.', '<b>So</b>: what he did about it.'),
    So('Put each in its step.', FIVE, [['Tzvi Hirsch', 0], ['to help Reb Zalman', 1], ['none were left', 2], ['he gave his own', 3], ['Reb Zalman smiled', 4]], '<b>Tzvi Hirsch</b> wanted <b>to help</b>, but <b>none were left</b>, so <b>he gave his own</b>. Then <b>Reb Zalman smiled</b>.'),
    P(MS, 'Dovid wanted the sukkah up. So he built an alarm. Then the sukkah stayed up.', ['But: winds came at night.', 'So: he built an alarm.', 'Then: the sukkah stayed up.'], 0, 'The problem is missing: <b>But</b> winds came at night.'),
    P(MS, 'Dovid had a sukkah. But winds came at night. So he built an alarm. Then it stayed up.', ['Wanted: the sukkah to stay up.', 'But: winds came.', 'Then: it rang.'], 0, 'What did he want? <b>Wanted</b> is missing: the sukkah to stay up.'),
    P(WF, 'The bell rang. ___ the sukkah stood all Yom Tov.', ['Then', 'Unlike', 'Because'], 0, 'How it ends: <b>then</b>.'),
    W(MS, 'Reb Zalman wanted challah. But none were left. Then he smiled.', ['Binyamin', 'So: Tzvi Hirsch gave his own.'], ['Naftali', 'But: none were left.'], 0, 'Binyamin checked all five: <b>So</b> is missing.', { c: ['Chaim', 'Somebody: Reb Zalman.'] }),
    P('Which word starts the problem step?', '', ['But', 'So', 'Then'], 0, 'The problem starts with <b>But</b>.'),
    P('What does a summary leave out?', '', ['small details, like cloth walls', 'who the story is about, the Somebody', 'the problem, the But step'], 0, 'A summary leaves out <b>small details</b>.'),
    P('What did they do when the bell rang?', CH[4], ['They tied the frame down.', 'They went back to sleep.', 'They took the walls off.'], 0, 'They <b>tied the frame down</b> with rope.'),
    T(CH[2], ['asleep'], 'Why would no one know? Tap the word.', 'Everyone was <b>asleep</b>.'),
    T(CH[5], ['Then'], 'Tap the word that starts the end.', '<b>Then</b>: the sukkah stood all Yom Tov.')
  ],
  done: { say: 'I can summarize in 5 steps!', pic: PIC, alt: ALT, made: 'My 5-step summary', home: 'Tell a story you know in 5 steps: Somebody, Wanted, But, So, Then.' }
});
