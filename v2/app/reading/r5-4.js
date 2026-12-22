/* v2/app/reading/r5-4.js: Reading Level 5, Lesson 4: Compare two stories: the same and different (RDG.L05.04).
   Seat RD5-BUILD (WS1-CONNEC, session_01CJTs1fjDA4DPEqJgaU7aDy), built 2026-12-22 in the shape of RD-BUILD-5A's r5-1..r5-3.
   SOURCE: her Reaching Higher Parts 1-3 (canva.md section 4: a story in short chunks, questions that climb from recall to why,
   the message at the end). Her text is not used. He compares the story he read in Lesson 3 ("The Tenth Man", told again in one
   short block) with a new one, "The Last Challah", on the library's core-c45-p-bakery (Friday morning in a kosher bakery,
   Tzvi Hirsch and Abba). Middah: chesed for an old neighbour who lives alone; giving up something of your own.
   Rules taught: what is the same (both: the same kind of person, problem, help); what is different (but: the place, the problem,
   what he gives, the end); the events can differ while the lesson is the same, so compare the lesson last.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R5-4): today, a warm-up, Watch me then Together for each
   step (the same; different; the lesson), a short try of 6, the check (gr-unit.js C.short).
   SCENE: the bakery stays on every screen; the note fills with his right sentences (the maker's scene.work).
   Two-right test: every sort card is true of one bin only (both stories, or just one named story); pick decoys are true of only
   the other story, or of neither. Tap rule: a tap word is once in its block; story blocks have no quote marks.
   Who's right?: Yehuda (we), Dovid (L3), Binyamin (check); wrong: Chaim, Eli, Avrumi, Shmuli, Naftali. Builds on: Level 5, Lesson 3. */
var T = GR.tap, P = GR.pick, W = GR.who;
/* sort cards never come in story or bin order (RD-BUILD's r1-4 rule) */
var MIX = function (c) { return c.length === 3 ? [c[2], c[0], c[1]] : c.length === 4 ? [c[2], c[0], c[3], c[1]] : c; };
var So = function (say, bins, cards, why, o) { return GR.sort(say, bins, MIX(cards), why, o); };
var RT = 'Who\'s right?', WF = 'Which word fits?', ST = ['Tenth Man', 'Last Challah'], B3 = ['Tenth Man', 'both', 'Last Challah'];
var PIC = '/pics/core-c45-p-bakery.webp', ALT = 'Friday morning in a kosher bakery: Tzvi Hirsch and Abba by shelves of challah';
var A = 'The Tenth Man: Snow buried the steps of old Reb Mendel, who lives alone. Tzvi Hirsch cleared them with a shovel. So Reb Mendel came to shul as the tenth man.';
var CH = [
  'The Last Challah: On Friday, Tzvi Hirsch helped Abba at the bakery. By noon, every shelf was empty.',
  'Old Reb Zalman lives alone on the corner. His hands shake, so he cannot bake.',
  'Every Friday he buys one challah here. Today he came late, and none were left.',
  'Tzvi Hirsch had one challah saved for his own family. He wrapped it and carried it to the corner.',
  'Reb Zalman smiled at his door. Now he had challah for Shabbos. At home, the family made Hamotzi on small rolls.'
];
GRU({
  id: 'rd-r5-4', code: 'RDG.L05.04', game: { game: 'word-tower', skill: 'RDG.L05.04' }, shufPicks: true, short: true,
  grower: { label: 'Challahs on the shelf', slots: 24 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can compare two stories: what is the same and what is different.',
  builds: 'Reading Level 5, Lesson 3: cause and effect across a story',
  hook: { label: 'Two Stories', title: 'Compare two stories', pic: PIC, alt: ALT,
    lines: ['<b>A shovel. A challah.</b>', 'Two stories. What is the same?', 'Today: compare them.'] },
  hookb: P('Who helps in both stories?', 'Tenth Man: Tzvi Hirsch clears the snow. Last Challah: Tzvi Hirsch brings a challah.', ['Tzvi Hirsch', 'Reb Mendel', 'Reb Zalman'], 0, 'The same boy helps in both: <b>Tzvi Hirsch</b>.', { pay: 'You found what is the same!' }),
  warm: [
    P('Why could Reb Mendel come to shul?', A, ['Tzvi Hirsch cleared his steps.', 'The sun went down.', 'The shul was short.'], 0, 'The cause: <b>Tzvi Hirsch cleared his steps</b>.'),
    T(CH[1], ['shake'], 'Why can he not bake? Tap the word.', 'His hands <b>shake</b>, so he cannot bake.')
  ],
  teach: [
    { label: 'the same', title: 'What is the same', text: 'In both stories, Tzvi Hirsch helps an old man.',
      steps: [['Clue word: <b>both</b>. It tells what is the same.', [1], 'hD'], ['The same boy: <b>Tzvi Hirsch</b>.', [3, 4], 'hA'], ['The same kind of help: <b>he helps an old man</b>.', [5, 6, 7, 8], 'hB']],
      end: 'Same: the same kind of person, problem or help.' },
    { label: 'different', title: 'What is different', text: 'In one story he shovels snow, but in the other he gives challah.',
      steps: [['Story 1: <b>he shovels snow</b>.', [3, 4, 5], 'hA'], ['Clue word: <b>but</b>. A difference comes next.', [6], 'hD'], ['Story 2: <b>he gives challah</b>.', [10, 11, 12], 'hB']],
      end: 'Different: the place, the problem, what he gives, the end.' },
    { label: 'the lesson', title: 'Compare the lesson', text: 'The events are different, but the lesson is the same: help a neighbor in need.',
      steps: [['What happens: <b>different</b>.', [1, 2, 3], 'hA'], ['The lesson: <b>the same</b>.', [6, 7, 8, 9], 'hB'], ['<b>Help a neighbor in need.</b>', [10, 11, 12, 13, 14], 'hD']],
      end: 'Compare what happens. Then compare the lesson.' }
  ],
  we: [
    T(A, ['alone'], 'Reb Zalman lives alone. Tap the word that is the same here.', 'Both old men live <b>alone</b>. That is the same.', { hint: 'Find the word about how he lives.' }),
    T('In one story it snows, but in the other it is Friday.', ['but'], 'Tap the clue word for a difference.', '<b>But</b> tells you a difference comes next.', { hint: 'Both, also or but?' }),
    W(RT, 'What lesson do both stories teach?', ['Yehuda', 'Help a neighbor who cannot do it alone.'], ['Chaim', 'Always keep a shovel.'], 0, 'Yehuda compared the lessons: <b>help a neighbor who cannot do it alone</b>.', { c: ['Eli', 'Bakeries sell out on Friday.'], hint: 'What did Tzvi Hirsch do in both stories?' })
  ],
  levels: ['Level 1: the same', 'Level 2: different', 'Level 3: the lesson'],
  L1: [
    So('In both stories, or only one?', ['both', 'only one'], [['Tzvi Hirsch helps.', 0], ['An old man needs help.', 0], ['Snow falls.', 1], ['A shelf is empty.', 1]], '<b>Both</b>: Tzvi Hirsch helps an old man. <b>Only one</b>: the snow, the empty shelf.'),
    P('What is the same in both stories?', '', ['An old man needs help.', 'Snow falls all night.', 'Every shelf is empty.'], 0, 'In both: <b>an old man needs help</b>.'),
    P('Which word tells what is the same?', '', ['both', 'but', 'unlike'], 0, '<b>Both</b> tells what is the same.'),
    T(CH[3], ['saved'], 'Tap the word that means kept for later.', 'He had one challah <b>saved</b> for his family.'),
    P('Who gives the help in both stories?', '', ['a boy', 'an old man', 'the rav'], 0, 'In both, <b>a boy</b>, Tzvi Hirsch, helps.'),
    T(CH[1], ['alone'], 'Reb Mendel lives alone too. Tap the word.', 'Both men live <b>alone</b>.')
  ],
  L2: [
    So('Which story is it in?', ST, [['snow on the steps', 0], ['an empty shelf', 1], ['a shovel', 0], ['a wrapped challah', 1]], 'Tenth Man: <b>snow, a shovel</b>. Last Challah: <b>an empty shelf, a wrapped challah</b>.'),
    T('Reb Mendel needed a path, but Reb Zalman needed bread.', ['but'], 'Tap the clue word.', '<b>But</b>: a difference. A path in one, bread in the other.'),
    P(WF, 'In one story it snows, ___ in the other it does not.', ['but', 'also', 'both'], 0, 'A difference: <b>but</b>.'),
    P('What is different in the two stories?', '', ['what he gives', 'who helps', 'that the man is old'], 0, 'Work in one, bread in the other: <b>what he gives</b>.'),
    T(CH[3], ['his', 'own', 'family'], 'Whose challah was it? Tap 3.', 'It was for <b>his own family</b>. He gave up something of his.'),
    P(WF, 'Both Reb Mendel ___ Reb Zalman are old.', ['and', 'but', 'or'], 0, 'Both ... <b>and</b>: the same for two people.'),
    P('How are the ends different?', '', ['One ends in shul. One ends with challah for Shabbos.', 'Both end in the snow.', 'Both end in the bakery.'], 0, 'Tenth Man: <b>a minyan in shul</b>. Last Challah: <b>challah for Shabbos</b>.'),
    T(CH[2], ['late'], 'Why was none left for him? Tap the word.', 'He came <b>late</b>.')
  ],
  L3: [
    So('Where does each go?', B3, [['a shovel', 0], ['an old man', 1], ['a challah', 2]], '<b>A shovel</b>: Tenth Man. <b>An old man</b>: both. <b>A challah</b>: Last Challah.'),
    W(RT, 'What is the same in the two stories?', ['Dovid', 'The lesson. What happens is different.'], ['Avrumi', 'Everything. They are the same story.'], 0, 'Dovid is right: the events are different, but <b>the lesson is the same</b>.', { c: ['Shmuli', 'Nothing at all.'], pay: 'You compared the lesson!' }),
    P('Both stories show that...', '', ['a small act can help a lot.', 'snow is cold.', 'bakeries are busy.'], 0, 'One shovel, one challah: <b>a small act can help a lot</b>.'),
    T(CH[4], ['small', 'rolls'], 'What did his family eat? Tap 2.', 'They made Hamotzi on <b>small rolls</b>. They gave the challah away.'),
    P('A new story: Dovi carries bags for an old neighbor. Which is the same as both stories?', '', ['He helps a man who cannot do it alone.', 'Snow falls.', 'The shelf is empty.'], 0, 'The same lesson: <b>he helps a man who cannot do it alone</b>.'),
    T(A, ['tenth', 'man'], 'What did the help make Reb Mendel? Tap 2.', 'He was the <b>tenth man</b> for the minyan.')
  ],
  check: [
    T(A, ['shovel'], 'What did he use in the Tenth Man? Tap it.', 'He cleared the steps with a <b>shovel</b>.'),
    So('In both stories, or only one?', ['both', 'only one'], [['an old man', 0], ['snow', 1], ['Tzvi Hirsch', 0], ['a challah', 1]], '<b>Both</b>: an old man, Tzvi Hirsch. <b>Only one</b>: snow, a challah.'),
    T('Both stories have a boy who helps.', ['Both'], 'Tap the word that tells same.', '<b>Both</b> tells what is the same.'),
    T('Story 1 ends in shul, but story 2 ends at a door.', ['but'], 'Tap the clue word for a difference.', '<b>But</b>: a difference comes next.'),
    P(WF, '___ old men live alone.', ['Both', 'But', 'Unlike'], 0, 'The same for two: <b>both</b>.'),
    So('Which story is it in?', ST, [['a minyan', 0], ['bread for Shabbos', 1], ['buried steps', 0], ['an empty shelf', 1]], 'Tenth Man: <b>a minyan, buried steps</b>. Last Challah: <b>bread, an empty shelf</b>.'),
    T(CH[2], ['none'], 'How many were left for him? Tap the word.', '<b>None</b> were left.'),
    W(RT, 'What lesson is the same?', ['Binyamin', 'Help someone who cannot do it alone.'], ['Naftali', 'Shovel early on a snow day.'], 0, 'Binyamin compared the lessons: <b>help someone who cannot do it alone</b>.', { c: ['Chaim', 'Bake on Friday.'] }),
    P('What is different in the two stories?', '', ['the problem', 'the boy who helps', 'that the man is old'], 0, 'Buried steps, an empty shelf: <b>the problem</b>.'),
    P('How do you compare two stories?', '', ['Find what is the same, then what is different.', 'Read only the first story.', 'Count the people.'], 0, '<b>Find what is the same, then what is different.</b>'),
    P('Which word tells a difference?', '', ['but', 'both', 'also'], 0, '<b>But</b> tells a difference.'),
    P('Why did Reb Zalman smile?', CH[4], ['He had challah for Shabbos.', 'His steps were clear.', 'He was the tenth man.'], 0, 'He smiled because <b>he had challah for Shabbos</b>.')
  ],
  done: { say: 'I can compare two stories!', pic: PIC, alt: ALT, made: 'My compare chart', home: 'Tell two stories you know. What is the same? What is different?' }
});
