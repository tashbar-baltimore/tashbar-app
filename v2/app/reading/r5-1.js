/* v2/app/reading/r5-1.js: Reading Level 5, Lesson 1: A mashal and its nimshal: match each part (RDG.L05.01).
   Seat RD-BUILD-5A (session_011zsETHq1c8ruE8eJ72u3hB). SOURCE: her Reaching Higher Parts 1-3 (canva.md section 4: a story in short
   chunks, questions that climb from recall to why, one word-study strand, the message at the end). Her text is not used.
   The mashal is Rebbi's answer to Antoninus (Sanhedrin 91a-b): a king's orchard, two guards, one who can not see and one who can
   not walk; together they take the figs; the king judges them together. Nimshal: the king is Hashem, the guard who can not see is
   the body, the guard who can not walk is the neshama. Told by Rabbi Feldman to the Glen Avenue Crew in our own words, on the
   library's core-c45-b1-ch5 (the rebbe by his desk, the boys listening). Kodesh: looked at by a rebbe after it is live.
   Steps up from Level 3, Lesson 8 (who is like who, one match): here a mashal has many parts, and he matches EACH part, then asks
   why they are alike (what the guard can and can not do = what the body and neshama can and can not do alone).
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R5-1): today, a warm-up, Watch me then Together for each
   step (the parts of the mashal; match each part; why they are alike), a short try of 6, the check (gr-unit.js C.short).
   SCENE: the classroom stays on every screen; the note fills with his right sentences (the maker's scene.work).
   Word-study strand (program.json note): homophones one, won.
   Two-right test: every "who is X like?" offers the one match the nimshal on screen gives and two things from the same story that
   are not that match; every sort card is said once in the nimshal; one/won blanks are pinned by their sentence.
   Tap rule: a tap word is once in its paragraph; story paragraphs he taps have no quote marks.
   Who's right?: Avrumi (we), Yehuda (L3), Tzvi Hirsch (check); wrong: Binyamin, Chaim, Naftali. Builds on: Level 3, Lesson 8. */
var T = GR.tap, P = GR.pick, W = GR.who;
/* sort cards never come in story or bin order (RD-BUILD's r1-4 rule): 3 cards last, first, next; 4 and 6 cards mixed */
var MIX = function (c) { return c.length === 3 ? [c[2], c[0], c[1]] : c.length === 4 ? [c[2], c[0], c[3], c[1]] : c.length === 6 ? [c[2], c[0], c[4], c[1], c[5], c[3]] : c; };
var So = function (say, bins, cards, why, o) { return GR.sort(say, bins, MIX(cards), why, o); };
var RT = 'Who\'s right?', LIKE = 'Who is it like?';
var PIC = '/pics/core-c45-b1-ch5.webp', ALT = 'Rabbi Feldman stands by his desk, a hand on his chin, as the boys of the Glen Avenue Crew listen and take notes';
var CH = [
  'Rabbi Feldman told the class a mashal. It was the mashal Rebbi told the Roman king Antoninus.',
  'A king had an orchard full of the finest figs. He set two guards in it. One guard was blind. The other guard was lame.',
  'The lame guard spotted the ripe figs, but his legs were weak. The blind guard had strong legs, but he could not see.',
  'So the blind guard lifted the lame guard onto his shoulders. The lame guard pointed the way. Together they ate the figs.',
  'The king came back and found the figs gone. Each guard said it was not him. One said he can not see. The other said he can not walk.',
  'The king put the lame guard back on the blind guard. Then he judged them together, as one.',
  'Rabbi Feldman gave the nimshal. The king is Hashem. The blind guard is the body. The lame guard is the neshama.',
  'The body can not do a thing without the neshama. The neshama can not do a thing without the body. So Hashem judges them together.'
];
var BINS = ['the body', 'the neshama', 'Hashem'];
GRU({
  id: 'rd-r5-1', code: 'RDG.L05.01', game: { game: 'word-tower', skill: 'RDG.L05.01' }, shufPicks: true, short: true,
  grower: { label: 'Mashal map', slots: 18 },
  scene: { pic: PIC, alt: ALT },
  skill: 'I can match each part of a mashal to its nimshal.',
  builds: 'Reading Level 3, Lesson 8: a mashal: who is like who',
  hook: { label: 'Two Guards', title: 'A mashal and its nimshal', pic: PIC, alt: ALT,
    lines: ['<b>Two guards. One king.</b>', 'One could not see. One could not walk.', 'Today: match each part of a mashal.'] },
  hookb: P('Who set the two guards in the orchard?', CH[1], ['a king', 'a farmer', 'Rabbi Feldman'], 0, 'It says: <b>a king</b> had an orchard and set two guards.', { pay: 'You read it!' }),
  warm: [
    P('Which word fits?', 'The king had ___ orchard full of figs.', ['one', 'won', 'own'], 0, '<b>One</b> is a number. <b>Won</b> means came first in a game.'),
    P('Which word fits?', 'Our team ___ the game.', ['won', 'one', 'own'], 0, 'Came first: <b>won</b>. One is a number.'),
    T('A mashal is a little story that teaches a big lesson.', ['story'], 'A mashal is a little what? Tap it.', 'A mashal is a little <b>story</b> with a big lesson.')
  ],
  teach: [
    { label: 'the parts of the mashal', title: 'Find the parts of the mashal', text: 'A king set a blind guard and a lame guard in his orchard.',
      steps: [['Who is in it? <b>a king</b>.', [1], 'hA'], ['Two more: <b>a blind guard</b> and <b>a lame guard</b>.', [4, 5, 8, 9], 'hB'], ['Where? <b>his orchard</b>.', [11, 12], 'hD']],
      end: 'List the parts first: who is in it, and what each one does.' },
    { label: 'match each part', title: 'Match each part to the nimshal', text: 'The king is Hashem. The blind guard is the body.',
      steps: [['Mashal: <b>the king</b>. Nimshal: <b>Hashem</b>.', [1, 3], 'hA'], ['Mashal: <b>the blind guard</b>. Nimshal: <b>the body</b>.', [6, 7, 10], 'hB']],
      end: 'Every part of the mashal stands for one part of the nimshal.' },
    { label: 'why they are alike', title: 'Ask: why are they alike?', text: 'The blind guard can walk but can not see.',
      steps: [['What can he do? <b>walk</b>.', [4], 'hA'], ['What can he not do? <b>see</b>.', [8], 'hB'], ['The body is the same. It can walk, but it needs the neshama to know where to go.', [], 'hD']],
      end: 'They are alike in what each one can do, and can not do, alone.' }
  ],
  we: [
    T('A king had an orchard. He set two guards in it.', ['king', 'guards'], 'Who is in the mashal? Tap 2.', 'The parts: a <b>king</b> and two <b>guards</b>.', { hint: 'Who has the orchard? Who is in it?' }),
    P(LIKE, CH[6] + '<br><b>the lame guard</b>', ['the neshama', 'the body', 'Hashem'], 0, 'The nimshal says: the lame guard is <b>the neshama</b>.', { hint: 'Read the nimshal. Find: the lame guard is ...' }),
    W(RT, 'Why is the blind guard like the body?', ['Avrumi', 'The body can walk, but it needs the neshama to lead it.'], ['Binyamin', 'The body likes figs more than anything.'], 0, 'Avrumi asks why they are alike: each one <b>can walk but needs someone to lead it</b>.', { c: ['Chaim', 'The body is the strongest part of the king.'], hint: 'What can the blind guard do? What can he not do?', pay: 'Avrumi asked why!' })
  ],
  levels: ['Level 1: the parts of the mashal', 'Level 2: match each part', 'Level 3: why they are alike'],
  L1: [
    T(CH[2], ['spotted'], 'The lame guard ___ the ripe figs. Tap it.', 'The lame guard <b>spotted</b> the ripe figs.'),
    T(CH[2], ['strong'], 'How were the blind guard\'s legs? Tap it.', 'The blind guard had <b>strong</b> legs. He could walk.'),
    T(CH[3], ['shoulders'], 'Where did the lame guard ride? Tap it.', 'He rode on the blind guard\'s <b>shoulders</b>.'),
    T(CH[4], ['came', 'back'], 'What did the king do first? Tap 2 words.', 'The king <b>came back</b>.'),
    So('Sort them.', ['in the mashal', 'in the nimshal'], [['A king has an orchard.', 0], ['Two guards want the figs.', 0], ['Hashem judges.', 1], ['The body needs the neshama.', 1]], 'Mashal: <b>the king, the guards, the figs</b>. Nimshal: <b>Hashem, the body, the neshama</b>.'),
    P('Which is a part of this mashal?', '', ['a guard who could not walk', 'a fox by a river', 'a ship on the sea'], 0, 'This mashal has <b>a guard who could not walk</b>. The fox is a different mashal.')
  ],
  L2: [
    So('Match each part.', BINS, [['the blind guard', 0], ['the one who walks', 0], ['the lame guard', 1], ['the one who points the way', 1], ['the king', 2], ['the one who judges', 2]], 'The body: <b>the blind guard, who walks</b>. The neshama: <b>the lame guard, who points the way</b>. Hashem: <b>the king, who judges</b>.'),
    T(CH[6], ['Hashem'], 'The king is like who? Tap it.', 'The nimshal says: the king is <b>Hashem</b>.'),
    T(CH[6], ['body'], 'The blind guard is like what? Tap it.', 'The blind guard is <b>the body</b>.'),
    T(CH[6], ['neshama'], 'The lame guard is like what? Tap it.', 'The lame guard is <b>the neshama</b>.'),
    P(LIKE, CH[6] + '<br><b>the king</b>', ['Hashem', 'the neshama', 'the body'], 0, 'The nimshal says: the king is <b>Hashem</b>.'),
    P(LIKE, CH[6] + '<br><b>the blind guard</b>', ['the body', 'Hashem', 'the neshama'], 0, 'The nimshal says: the blind guard is <b>the body</b>.')
  ],
  L3: [
    T('The body has legs to walk, but it needs the neshama to choose the way.', ['choose', 'way'], 'What does the neshama do? Tap 2.', 'The neshama helps the body <b>choose</b> the <b>way</b>.'),
    T(CH[7], ['judges', 'together'], 'What does Hashem do? Tap 2 words.', 'Hashem <b>judges</b> them <b>together</b>.'),
    T(CH[5], ['one'], 'He judged them together, as ___. Tap it.', 'He judged them together, as <b>one</b>.'),
    So('Sort them.', ['the blind guard', 'the lame guard'], [['can walk', 0], ['can not see', 0], ['can see', 1], ['can not walk', 1]], 'The blind guard <b>can walk, can not see</b>. The lame guard <b>can see, can not walk</b>.'),
    W(RT, 'Why did the king put the lame guard back on the blind guard?', ['Yehuda', 'To show they did it together.'], ['Naftali', 'To give the lame guard a ride home.'], 0, 'Yehuda sees why: <b>together they took the figs</b>, so together they are judged.', { c: ['Binyamin', 'To punish only the blind guard.'], pay: 'Yehuda asked why!' }),
    P('Which word fits?', 'The neshama has no hands of its ___.', ['own', 'one', 'won'], 0, 'Its <b>own</b>: it belongs to it. One is a number; won means came first.'),
    P('Why are the guards like the body and the neshama?', '', ['Neither one can act alone.', 'Both of them are very tall.', 'Both of them work for a king.'], 0, 'Each guard needs the other guard, and the body needs the neshama: <b>neither one can act alone</b>.')
  ],
  check: [
    T(CH[1], ['blind', 'lame'], 'What was wrong with each guard? Tap 2.', 'One guard was <b>blind</b>. One was <b>lame</b>.'),
    T(CH[3], ['pointed', 'way'], 'How did the lame guard help? Tap 2.', 'The lame guard <b>pointed</b> the <b>way</b>.'),
    So('Match each part.', BINS, [['the blind guard', 0], ['the legs that carry', 0], ['the lame guard', 1], ['the rider who leads', 1], ['the king', 2], ['the judge', 2]], 'The body: <b>the blind guard, the legs</b>. The neshama: <b>the lame guard, the rider who leads</b>. Hashem: <b>the king, the judge</b>.'),
    T(CH[6], ['neshama'], 'The lame guard is like what? Tap it.', 'The lame guard is <b>the neshama</b>.'),
    T('The neshama knows the right way, but it has no hands or feet of its own.', ['hands', 'feet'], 'What does the neshama not have? Tap 2.', 'The neshama has no <b>hands</b> or <b>feet</b> of its own. It needs the body.'),
    So('Sort them.', ['in the mashal', 'in the nimshal'], [['The figs are ripe.', 0], ['A guard can not see.', 0], ['The neshama is judged.', 1], ['Hashem judges.', 1]], 'Mashal: <b>the figs, the guard</b>. Nimshal: <b>the neshama, Hashem</b>.'),
    T(CH[4], ['gone'], 'What happened to the figs? Tap it.', 'He found the figs <b>gone</b>.'),
    P('Which word fits?', 'Only ___ guard could see the figs.', ['one', 'won', 'own'], 0, 'A number: <b>one</b>. Won means came first.'),
    P(LIKE, CH[6] + '<br><b>the blind guard</b>', ['the body', 'the neshama', 'Hashem'], 0, 'The nimshal says: the blind guard is <b>the body</b>.'),
    W(RT, 'Why does Hashem judge the body and neshama together?', ['Tzvi Hirsch', 'They do every deed together.'], ['Chaim', 'The body is bigger.'], 0, 'Tzvi Hirsch matched it: the guards took the figs together, and <b>the body and neshama act together</b>.', { c: ['Naftali', 'The neshama can walk alone.'] }),
    P('What is a nimshal?', '', ['It tells who is like who.', 'It is the longest part of a story.', 'It is the name of the king.'], 0, 'The nimshal <b>tells who is like who</b>.'),
    P('How do you read a mashal?', '', ['Match each part, then ask why they are alike.', 'Read only the last line.', 'Count the people in it.'], 0, '<b>Match each part, then ask why they are alike.</b>')
  ],
  done: { say: 'I can match each part of a mashal!', pic: PIC, alt: ALT, made: 'My mashal map', home: 'Tell the mashal of the two guards. Who is like who?' }
});
