/* v2/app/reading/r5-3.js: Reading Level 5, Lesson 3: Cause and effect across a story (RDG.L05.03).
   Seat RD-BUILD-5A (session_011zsETHq1c8ruE8eJ72u3hB). SOURCE: her Reaching Higher Parts 1-3 (canva.md section 4: a story in short
   chunks, questions that climb from recall to why, one word-study strand, the message at the end). Her text is not used.
   program.json names Our Sages stories 4 and 9 as sources; story 4 (the wine jug) is already Review Room T-0021 (Grade 7), so this
   lesson tells its own chain story, "The Tenth Man", on the library's core-c45-p-snow (a snowy street of rowhouses, Abba shovels the
   steps, a boy watches from the window). Middah: chesed for an older neighbour; a small act can make a minyan.
   Rules taught: a cause is what makes something happen, the effect is what happens; clue words (because, so, since) link them;
   across a story one effect becomes the next cause (a chain), so to answer "why?" he follows the chain back.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R5-3): today, a warm-up, Watch me then Together for each step
   (cause and effect; the clue words; the chain), a short try of 6, the check (gr-unit.js C.short).
   SCENE: the snowy street stays on every screen; the note fills with his right sentences (the maker's scene.work).
   Word-study strand (program.json note): define from context (buried, cleared, short).
   Two-right test: every "tap the cause" text has one cause and one effect; every chain sort card is said once in the story and
   pinned to one place in the chain; "what caused it?" decoys are true things from the story that come after it, or never happen.
   Tap rule: a tap word is once in its paragraph; story paragraphs he taps have no quote marks.
   Who's right?: Yehuda (we), Avrumi (L3), Binyamin (check); wrong: Chaim, Eli, Shmuli, Dovid, Naftali. Builds on: Level 5, Lesson 2. */
var T = GR.tap, P = GR.pick, W = GR.who;
/* sort cards never come in story or bin order (RD-BUILD's r1-4 rule): 3 cards last, first, next; 4 and 6 cards mixed */
var MIX = function (c) { return c.length === 3 ? [c[2], c[0], c[1]] : c.length === 4 ? [c[2], c[0], c[3], c[1]] : c.length === 6 ? [c[2], c[0], c[4], c[1], c[5], c[3]] : c; };
var So = function (say, bins, cards, why, o) { return GR.sort(say, bins, MIX(cards), why, o); };
var RT = 'Who\'s right?', WF = 'Which word fits?';
var PIC = '/pics/core-c45-p-snow.webp', ALT = 'A snowy street of rowhouses at sunset: a father shovels the front steps while a boy watches from the window';
var CH = [
  'A big snow fell all night on Glen Avenue. By morning it was very deep, so the school stayed closed.',
  'From the window, Tzvi Hirsch watched Abba shovel their steps. Next door, the steps of old Reb Mendel were buried.',
  'Reb Mendel walks with a cane. Because his steps were buried, he could not get down to the street.',
  'So Tzvi Hirsch pulled on his boots and took the second shovel. He cleared every step up to Reb Mendel\'s door.',
  'That afternoon, the shul was one man short for Mincha. Nine men waited, and the sun was going down.',
  'Since his steps were clear, Reb Mendel walked to shul with his cane. He was the tenth man.',
  'Now there was a minyan. Yossi had a yahrzeit for his father, and he could say Kaddish. After Mincha, Yossi thanked Reb Mendel.'
];
var CHAIN = ['first', 'next', 'last'];
GRU({
  id: 'rd-r5-3', code: 'RDG.L05.03', game: { game: 'word-tower', skill: 'RDG.L05.03' }, shufPicks: true, short: true,
  grower: { label: 'Chain links', slots: 18 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can follow cause and effect across a story.',
  builds: 'Reading Level 5, Lesson 2: the halacha that solves the mystery',
  hook: { label: 'The Tenth Man', title: 'Cause and effect', pic: PIC, alt: ALT,
    lines: ['<b>A big snow. A buried step.</b>', 'One shovel made a minyan. How?', 'Today: follow the chain.'] },
  hookb: P('Why was the school closed?', CH[0], ['The snow was deep.', 'It was Shabbos.', 'The rebbe was sick.'], 0, 'It says: the snow was deep, <b>so</b> the school was closed.', { pay: 'You found the cause!' }),
  warm: [
    T('Reb Mendel\'s steps were buried under the snow. No one could see them.', ['buried'], 'Tap the word that means covered up.', 'Covered up: <b>buried</b>. No one could see them.'),
    P('Which halacha solves it?', 'A note was written. Avrumi came on Friday. Yehuda came on Shabbos.', ['A person may not write on Shabbos.', 'After meat, a person waits before milk.', 'A person washes before he eats bread.'], 0, 'A note and Shabbos: <b>no writing on Shabbos</b>.')
  ],
  teach: [
    { label: 'cause and effect', title: 'Cause and effect', text: 'The snow was deep, so the school was closed.',
      steps: [['Cause: what made it happen. <b>The snow was deep.</b>', [0, 1, 2, 3], 'hA'], ['Effect: what happened. <b>The school was closed.</b>', [6, 7, 8, 9], 'hB'], ['<b>So</b> joins them.', [5], 'hD']],
      end: 'The cause comes first. The effect is what it made happen.' },
    { label: 'the clue words', title: 'Clue words link them', text: 'Because his steps were buried, he could not get out.',
      steps: [['Clue word: <b>because</b>.', [0], 'hD'], ['Cause: <b>his steps were buried</b>.', [1, 2, 3, 4], 'hA'], ['Effect: <b>he could not get out</b>.', [6, 7, 8, 9, 10], 'hB']],
      end: 'Because, so, since: they link a cause to its effect.' },
    { label: 'the chain', title: 'One effect is the next cause', text: 'He cleared the steps, so Reb Mendel came, so there was a minyan.',
      steps: [['Cause: <b>he cleared the steps</b>.', [0, 1, 2, 3], 'hA'], ['Effect: <b>Reb Mendel came</b>. Now that is a cause too!', [6, 7, 8], 'hB'], ['Its effect: <b>there was a minyan</b>.', [11, 12, 13, 14], 'hD']],
      end: 'Across a story, effects become causes. Follow the chain.' }
  ],
  we: [
    T(CH[0], ['very', 'deep'], 'Why was school closed? It was ___. Tap 2.', 'The cause: the snow was <b>very deep</b>.', { hint: 'Look for so. The cause is before it.' }),
    T(CH[2], ['Because'], 'Tap the clue word.', '<b>Because</b> links the cause to the effect.', { hint: 'Because, so or since.' }),
    W(RT, 'Why was there a minyan?', ['Yehuda', 'Tzvi Hirsch cleared the steps, so Reb Mendel could come.'], ['Chaim', 'It was a snow day, so there was no school.'], 0, 'Yehuda followed the chain back: <b>the steps were clear, so Reb Mendel came</b> as the tenth man.', { c: ['Eli', 'The sun was going down.'], hint: 'Who was the tenth man? Why could he come?', pay: 'Yehuda followed the chain!' })
  ],
  levels: ['Level 1: cause and effect', 'Level 2: the clue words', 'Level 3: the chain'],
  L1: [
    T('It rained hard, so the game was put off.', ['It', 'rained', 'hard'], 'Tap the cause: 3 words.', 'The cause: <b>it rained hard</b>. The effect: the game was put off.'),
    T('The milk was left out, so it went sour.', ['The', 'milk', 'was', 'left', 'out'], 'Tap the cause: 5 words.', 'The cause: <b>the milk was left out</b>.'),
    T('Dovi studied each night, so he knew every answer.', ['Dovi', 'studied', 'each', 'night'], 'Tap the cause: 4 words.', 'The cause: <b>Dovi studied each night</b>.'),
    So('Cause or effect?', ['cause', 'effect'], [['The snow was deep.', 0], ['The school was closed.', 1], ['The bus was late.', 0], ['Eli missed Shacharis.', 1]], 'Causes: <b>deep snow, a late bus</b>. Effects: <b>no school, Eli missed Shacharis out</b>.'),
    T(CH[4], ['short'], 'Tap the word that means not enough.', 'One man <b>short</b>: they needed one more.'),
    P('What is an effect?', '', ['what happens', 'what makes it happen', 'the last word of a story'], 0, 'The effect is <b>what happens</b>. The cause makes it happen.')
  ],
  L2: [
    T(CH[5], ['Since'], 'Tap the clue word.', '<b>Since</b> links the cause to the effect.'),
    T(CH[5], ['steps', 'were', 'clear'], 'Why could he walk to shul? Tap 3.', 'The cause: his <b>steps were clear</b>.'),
    T('Because the bus was late, Eli missed Shacharis.', ['Because'], 'Tap the clue word.', '<b>Because</b> tells the cause: the bus was late.'),
    P(WF, 'The steps were clear, ___ Reb Mendel could walk.', ['so', 'but', 'or'], 0, 'Cause, then effect: <b>so</b>.'),
    P(WF, '___ the steps were clear, Reb Mendel could walk.', ['Since', 'Or', 'But'], 0, 'It tells the cause: <b>since</b>.'),
    T(CH[3], ['cleared'], 'What did he do to every step? Tap it.', 'He <b>cleared</b> every step.'),
    P(WF, 'Abba cleared our steps, ___ next door was still buried.', ['but', 'so', 'or'], 0, 'Two things that do not match: <b>but</b>.'),
    P(WF, 'Reb Mendel came, ___ there was a minyan.', ['so', 'but', 'or'], 0, 'Cause, then effect: <b>so</b>.')
  ],
  L3: [
    So('Put the chain in order.', CHAIN, [['Snow buried the steps.', 0], ['Tzvi Hirsch cleared them.', 1], ['Reb Mendel came to shul.', 2]], 'First <b>the snow</b>, then <b>the shovel</b>, then <b>Reb Mendel came</b>.'),
    So('Put the chain in order.', CHAIN, [['Reb Mendel came to shul.', 0], ['There was a minyan.', 1], ['Yossi said Kaddish.', 2]], 'Reb Mendel came, <b>so</b> there was a minyan, <b>so</b> Yossi could say Kaddish.'),
    T(CH[6], ['could', 'say', 'Kaddish'], 'What did the minyan let Yossi do? Tap 3.', 'Yossi <b>could say Kaddish</b>.'),
    W(RT, 'Which kind act let Yossi say Kaddish?', ['Avrumi', 'Tzvi Hirsch cleared Reb Mendel\'s steps.'], ['Dovid', 'The school was closed.'], 0, 'Avrumi followed the chain back: steps cleared, Reb Mendel came, a minyan, Kaddish. <b>The cleared steps</b> started it.', { c: ['Shmuli', 'Yossi thanked Reb Mendel.'], pay: 'Avrumi followed it back!' }),
    P('Which is an effect AND a cause in the story?', '', ['Reb Mendel came to shul.', 'A big snow fell.', 'Yossi thanked Reb Mendel.'], 0, 'He came (effect of the clear steps), and that made the minyan (cause): <b>Reb Mendel came to shul</b>.'),
    T(CH[4], ['Nine'], 'How many men were there? Tap it.', 'Only <b>nine</b> men were there. A minyan needs ten.')
  ],
  check: [
    T(CH[2], ['steps', 'were', 'buried'], 'Why could he not get out? Tap 3.', 'The cause: his <b>steps were buried</b>.'),
    T(CH[0], ['so'], 'Tap the clue word.', '<b>So</b>: the effect comes after it.'),
    So('Cause or effect?', ['cause', 'effect'], [['The milk was left out.', 0], ['The milk went sour.', 1], ['Tzvi Hirsch cleared the steps.', 0], ['Reb Mendel could walk.', 1]], 'Causes: <b>milk left out, the steps cleared</b>. Effects: <b>sour milk, he could walk</b>.'),
    T(CH[3], ['second', 'shovel'], 'What did he take? Tap 2.', 'He took the <b>second shovel</b>.'),
    So('Put the chain in order.', CHAIN, [['The steps were cleared.', 0], ['There were ten men.', 1], ['Yossi said Kaddish.', 2]], 'Steps cleared, <b>so</b> ten men, <b>so</b> Kaddish.'),
    T(CH[5], ['tenth', 'man'], 'Who was Reb Mendel? Tap 2.', 'He was the <b>tenth man</b>.'),
    P(WF, 'The snow was deep, ___ the school was closed.', ['so', 'but', 'or'], 0, 'Cause, then effect: <b>so</b>.'),
    T('Because Moshe forgot his coat, he was cold all day.', ['Moshe', 'forgot', 'his', 'coat'], 'Tap the cause: 4 words.', 'The cause: <b>Moshe forgot his coat</b>.'),
    W(RT, 'Why could Reb Mendel walk to shul?', ['Binyamin', 'His steps were clear.'], ['Naftali', 'The sun was going down.'], 0, 'Binyamin found it: <b>since his steps were clear</b>.', { c: ['Chaim', 'Nine men waited.'] }),
    P('Why did Yossi thank Reb Mendel?', CH[6], ['Reb Mendel made the minyan.', 'Reb Mendel cleared the steps.', 'Reb Mendel gave him a cane.'], 0, 'He was the tenth man: <b>he made the minyan</b>.'),
    P('How do you answer why, across a story?', '', ['Follow the chain of causes back.', 'Read only the first line.', 'Find the longest word.'], 0, '<b>Follow the chain of causes back.</b>'),
    P('What does a clue word like because do?', '', ['It links a cause to its effect.', 'It starts every story.', 'It names a person.'], 0, 'Because <b>links a cause to its effect</b>.')
  ],
  done: { say: 'I can follow cause and effect!', pic: PIC, alt: ALT, made: 'My cause chain', home: 'Tell the chain: snow, a shovel, a minyan. What caused each link?' }
});
