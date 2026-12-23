/* v2/app/reading/r5-2.js: Reading Level 5, Lesson 2: Find the clue: the halacha that solves the mystery (RDG.L05.02).
   Seat RD-BUILD-5A (session_011zsETHq1c8ruE8eJ72u3hB). SOURCE: her Reaching Higher Parts 1-3 (canva.md section 4: a story in short
   chunks, questions that climb from recall to why, one word-study strand, the message at the end). Her text is not used; the story
   "The Note in the Desk" is our own, with the Glen Avenue Crew on the library's core-c45-u41-opener (the crew as detectives).
   The halacha: a person may not write on Shabbos (not even a short note). The mystery: Tzvi Hirsch's Gemara is gone, a note in ink
   is in its place; Avrumi came on Friday before sunset, Yehuda on Shabbos afternoon. The halacha rules out Shabbos, so the note was
   written on Friday: Avrumi. Transfer items use other plain halachos (wait after meat before milk; no writing or drawing on Shabbos).
   Kodesh: looked at by a rebbe after it is live.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R5-2): today, a warm-up, Watch me then Together for each step
   (list the clues; find the halacha that fits; use it to rule out and solve), a short try of 6, the check (gr-unit.js C.short).
   SCENE: the detectives' office stays on every screen; the note fills with his right sentences (the maker's scene.work).
   Word-study strand (program.json note): homophones not, knot (and note, from the story).
   Two-right test: "which halacha solves it?" offers three real halachos, only one of which touches the clues on screen; each
   'who could' card is pinned by its day; not/knot/note blanks are each right once and pinned by their sentence.
   Tap rule: a tap word is once in its paragraph; story paragraphs he taps have no quote marks.
   Who's right?: Binyamin (we), Naftali (L3), Chaim (check); wrong: Eli, Shmuli, Dovid. Builds on: Level 5, Lesson 1. */
var T = GR.tap, P = GR.pick, W = GR.who;
/* sort cards never come in story or bin order (RD-BUILD's r1-4 rule): 3 cards last, first, next; 4 and 6 cards mixed */
var MIX = function (c) { return c.length === 3 ? [c[2], c[0], c[1]] : c.length === 4 ? [c[2], c[0], c[3], c[1]] : c.length === 6 ? [c[2], c[0], c[4], c[1], c[5], c[3]] : c; };
var So = function (say, bins, cards, why, o) { return GR.sort(say, bins, MIX(cards), why, o); };
var RT = 'Who\'s right?', HL = 'Which halacha solves it?', WF = 'Which word fits?';
var PIC = '/pics/core-c45-u41-opener.webp', ALT = 'The Glen Avenue Crew as detectives: one boy reads with a magnifying glass, one takes notes, one pins a map to a board';
var CH = [
  'On Sunday morning, Tzvi Hirsch opened his desk. His Gemara was gone. In its place lay a folded note, tied with a knot of string.',
  'The note said that someone took the Gemara to learn, and would bring it back soon. It was written in blue ink. It had no name.',
  'Tzvi Hirsch last saw his Gemara on Friday at noon. After that, only Avrumi and Yehuda came into the room.',
  'Avrumi came on Friday at four, before Shabbos began. Yehuda came on Shabbos afternoon to learn quietly.',
  'Then Yehuda remembered a halacha. On Shabbos, a person may not write, even a short note.',
  'So the note was written on Friday, before sunset. Only Avrumi was in the room then.',
  'Avrumi smiled. Tzvi Hirsch\'s brother had said he could borrow it. He wanted to learn over Shabbos. The Gemara was safe on his table at home.'
];
GRU({
  id: 'rd-r5-2', code: 'RDG.L05.02', game: { game: 'word-tower', skill: 'RDG.L05.02' }, shufPicks: true, short: true,
  grower: { label: 'Case notes', slots: 18 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can find the halacha that solves the mystery.',
  builds: 'Reading Level 5, Lesson 1: a mashal and its nimshal',
  hook: { label: 'The Note in the Desk', title: 'The halacha clue', pic: PIC, alt: ALT,
    lines: ['<b>A Gemara is gone. A note is left.</b>', 'Who wrote it?', 'Today: a halacha can solve a mystery.'] },
  hookb: P('What was gone from the desk?', CH[0], ['his Gemara', 'his lunch', 'his pencil case'], 0, 'It says: <b>his Gemara</b> was gone.', { pay: 'Good detective!' }),
  warm: [
    P(WF, 'The note was tied with a ___ of string.', ['knot', 'not', 'note'], 0, 'A tie in a string: <b>knot</b>. Not means no.'),
    P(WF, 'Avrumi left a ___ in the desk.', ['note', 'knot', 'not'], 0, 'A short letter: <b>note</b>.'),
    T('The lame guard is the neshama. The blind guard is the body.', ['neshama'], 'Last lesson: what was the lame guard? Tap the word.', 'The nimshal: the lame guard is the <b>neshama</b>.')
  ],
  teach: [
    { label: 'list the clues', title: 'First, list the clues', text: 'Avrumi came on Friday. Yehuda came on Shabbos.',
      steps: [['Who came, and when? <b>Avrumi</b>, on <b>Friday</b>.', [0, 3], 'hA'], ['<b>Yehuda</b>, on <b>Shabbos</b>.', [5, 8], 'hB']],
      end: 'List the clues: who was there, and when.' },
    { label: 'find the halacha', title: 'Find the halacha that fits', text: 'On Shabbos, a person may not write.',
      steps: [['The clues are about <b>Shabbos</b>.', [1], 'hA'], ['The halacha that fits: a person <b>may not write</b>.', [5, 6, 7], 'hD']],
      end: 'Ask: which halacha is about these clues?' },
    { label: 'solve it', title: 'Use the halacha to solve it', text: 'The note was written before Shabbos, so Avrumi wrote it.',
      steps: [['The halacha tells when: <b>before Shabbos</b>.', [4, 5], 'hD'], ['Who was there then? <b>Avrumi</b>.', [8], 'hA']],
      end: 'The halacha rules some out. The one left solved it.' }
  ],
  we: [
    T(CH[3], ['Friday', 'four'], 'When did Avrumi come? Tap 2.', 'Avrumi came on <b>Friday</b> at <b>four</b>.', { hint: 'Find Avrumi. What day? What time?' }),
    P(HL, 'The note was written in ink. One boy came on Shabbos.', ['A person may not write on Shabbos.', 'A person washes his hands before bread.', 'A person says a bracha before he eats.'], 0, 'The clues are a note and Shabbos: <b>no writing on Shabbos</b>.', { hint: 'Which halacha is about writing?' }),
    W(RT, 'Who wrote the note?', ['Binyamin', 'Avrumi, because no one writes on Shabbos.'], ['Eli', 'Yehuda, because he came last.'], 0, 'Binyamin used the halacha: Yehuda came on Shabbos, so <b>Avrumi</b> wrote it on Friday.', { c: ['Shmuli', 'Tzvi Hirsch, because it was his desk.'], hint: 'Who was there before Shabbos?', pay: 'Binyamin solved it!' })
  ],
  levels: ['Level 1: list the clues', 'Level 2: the halacha that fits', 'Level 3: solve it'],
  L1: [
    T(CH[0], ['gone'], 'What happened to the Gemara? Tap it.', 'His Gemara was <b>gone</b>.'),
    T(CH[1], ['blue', 'ink'], 'How was the note written? Tap 2.', 'It was written in <b>blue ink</b>.'),
    T(CH[2], ['noon'], 'When did he last see it? Tap the time.', 'He last saw it on Friday at <b>noon</b>.'),
    T(CH[3], ['afternoon'], 'What time of day did Yehuda come? Tap it.', 'Yehuda came on Shabbos <b>afternoon</b>.'),
    So('Sort the clues.', ['Avrumi', 'Yehuda'], [['came on Friday at four', 0], ['came before Shabbos began', 0], ['came on Shabbos', 1], ['came to learn quietly', 1]], 'Avrumi: <b>Friday at four, before Shabbos</b>. Yehuda: <b>on Shabbos, to learn quietly</b>.'),
    P('Which is a clue in the mystery?', '', ['The note was written in ink.', 'The desk was made of wood.', 'Tzvi Hirsch likes to learn.'], 0, 'Ink matters, because writing is a clue: <b>the note was written in ink</b>.')
  ],
  L2: [
    T(CH[4], ['write'], 'What may a person not do on Shabbos? Tap it.', 'On Shabbos a person may not <b>write</b>.'),
    P(WF, 'On Shabbos, a person may ___ write.', ['not', 'knot', 'note'], 0, 'No: <b>not</b>. A knot is a tie in a string.'),
    P(HL, 'Who ate the ice cream? Chaim ate chicken ten minutes ago. Dov ate a bagel.', ['After meat, a person waits before milk.', 'A person may not write on Shabbos.', 'A person says a bracha before he eats.'], 0, 'The clues are meat and milk: <b>wait after meat before milk</b>. So Dov ate it.'),
    P(HL, 'A chalk picture is on the sidewalk. Dovi came Shabbos morning. Eli came on Sunday.', ['A person may not draw on Shabbos.', 'After meat, a person waits before milk.', 'A person washes his hands before bread.'], 0, 'The clues are a drawing and Shabbos: <b>no drawing on Shabbos</b>. So Eli drew it.'),
    T(CH[4], ['remembered'], 'What did Yehuda do? Tap it.', 'Yehuda <b>remembered</b> a halacha.'),
    P('Why does the ink matter?', '', ['Ink shows the note was written, and writing is not allowed on Shabbos.', 'Blue ink is easy to see on white paper.', 'Ink tells us how old the boy is.'], 0, 'The halacha is about writing, so <b>the ink</b> is the clue.')
  ],
  L3: [
    T(CH[5], ['Friday'], 'What day was the note written? Tap it.', 'It was written on <b>Friday</b>, before sunset.'),
    T(CH[5], ['Avrumi'], 'Who was there then? Tap the name.', 'Only <b>Avrumi</b> was in the room then.'),
    So('Could he have written it?', ['could write it', 'could not write it'], [['Avrumi on Friday at four', 0], ['a boy on Friday at three', 0], ['Yehuda on Shabbos afternoon', 1], ['a boy on Shabbos morning', 1]], 'Friday: <b>he could write</b>. Shabbos: <b>he could not write</b>.'),
    W(RT, 'Why could Yehuda not have written the note?', ['Naftali', 'He came on Shabbos, and no one writes on Shabbos.'], ['Dovid', 'He had no blue pen with him.'], 0, 'Naftali used the halacha: Yehuda came <b>on Shabbos</b>.', { c: ['Eli', 'He is a friend of Tzvi Hirsch.'], pay: 'Naftali used the halacha!' }),
    T(CH[6], ['learn'], 'He wanted to ___ over Shabbos. Tap it.', 'He wanted to <b>learn</b> over Shabbos.'),
    P('Who ate the ice cream?', 'Chaim ate chicken ten minutes ago. Dov ate a bagel. After meat, a person waits before milk.', ['Dov', 'Chaim', 'no one'], 0, 'Chaim must wait after meat. So <b>Dov</b> ate the ice cream.')
  ],
  check: [
    T(CH[0], ['folded', 'note'], 'What was in its place? Tap 2.', 'A <b>folded note</b> lay in its place.'),
    T(CH[2], ['Avrumi', 'Yehuda'], 'Who came in after noon? Tap 2.', 'Only <b>Avrumi</b> and <b>Yehuda</b> came in.'),
    So('Sort the clues.', ['Avrumi', 'Yehuda'], [['came on Friday', 0], ['came at four', 0], ['came on Shabbos', 1], ['remembered a halacha', 1]], 'Avrumi: <b>Friday, at four</b>. Yehuda: <b>Shabbos, remembered a halacha</b>.'),
    T(CH[4], ['write'], 'On Shabbos, what may he not do? Tap it.', 'A person may not <b>write</b> on Shabbos.'),
    P(WF, 'Eli tied a ___ in his shoelace.', ['knot', 'not', 'note'], 0, 'A tie: <b>knot</b>.'),
    So('Could he have written it?', ['could write it', 'could not write it'], [['a boy on Sunday', 0], ['Avrumi on Friday', 0], ['Yehuda on Shabbos', 1], ['a boy on Shabbos', 1]], 'Not Shabbos: <b>he could write</b>. Shabbos: <b>he could not write</b>.'),
    T(CH[6], ['table'], 'What was the Gemara on? Tap it.', 'It was safe on his <b>table</b> at home.'),
    P(HL, 'Who wrote the note on the door? Moshe came on Friday. Shaul came on Shabbos.', ['A person may not write on Shabbos.', 'After meat, a person waits before milk.', 'A person says a bracha before he eats.'], 0, 'A note and Shabbos: <b>no writing on Shabbos</b>. So Moshe wrote it on Friday.'),
    W(RT, 'Who wrote the note in the desk?', ['Chaim', 'Avrumi, before Shabbos.'], ['Dovid', 'Yehuda, on Shabbos.'], 0, 'Chaim used the halacha: no writing on Shabbos, so <b>Avrumi</b> wrote it on Friday.', { c: ['Shmuli', 'No one wrote it.'] }),
    P('Why did Avrumi take the Gemara?', CH[6], ['He wanted to learn over Shabbos.', 'He wanted to hide it from Tzvi Hirsch.', 'He wanted to see if anyone would notice.'], 0, 'It says: he wanted <b>to learn over Shabbos</b>.'),
    P('How do you solve a halacha mystery?', '', ['List the clues, find the halacha that fits, then rule out.', 'Pick the boy who came last.', 'Ask who owns the desk.'], 0, '<b>List the clues, find the halacha, then rule out.</b>'),
    P('What did the halacha tell the crew?', '', ['when the note was written', 'what color the ink was', 'where the desk was'], 0, 'No writing on Shabbos tells <b>when the note was written</b>: on Friday.')
  ],
  done: { say: 'I can find the halacha that solves it!', pic: PIC, alt: ALT, made: 'My case notes', home: 'Tell the mystery of the note in the desk. Which halacha solved it?' }
});
