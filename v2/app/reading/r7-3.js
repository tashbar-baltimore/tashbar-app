/* v2/app/reading/r7-3.js: Reading Level 7, Lesson 3: Read a play: who speaks and what it shows (RDG.L07.03). Built by seat
   RD-BUILD-78; rebuilt 2026-12-22 by seat Z-READ against the faults Meir found in r7-2 (MONDAY START HERE, section 3).
   SOURCE: her Expressions: Characters chapter shape (canva.md section 4). The play "The New Shelf" (taught) and the play
   "Before Shabbos" (the check) are our own. Middah: kavod for seforim, teaching a younger boy; telling the truth.
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: The Word Tower floor R7-3): warm-up, ONE walk through the play in its order
   (Watch me then Together: 1 the name tells who speaks, 2 brackets tell what he does, 3 what he says and does shows what he is
   like), a short try of 6, the check on a NEW play (CP), never the play he was taught on (gr-unit.js C.short).
   Z-READ fixes: no copy taps (was "What is ready? Tap 3 words", "What will Avi not do? Tap the word"); nothing asked that the
   play does not say (Avi's "this time" is read from his own words, not from another lesson's story; the warm-up carries its own
   text); "Who is NOT in the play?" (elimination) gone; every "he" asked about is pinned to a name; REV-RD78: "this time" in quotes.
   Rules taught: in a play the NAME before the line tells who speaks; the words in (brackets) are stage directions: what he
   does, never said aloud; what he says and does shows what he is like.
   Two-right test: each "who says it" item is pinned to one line of the play; the "said or done" sorts and finds were checked
   piece by piece against both bins. Who's right?: Yehuda (we), Avrumi (L3), Tzvi Hirsch (check); wrong: Naftali, Chaim, Dovid.
   Builds on: Level 7, Lesson 2 (how a character changes). */
var So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var RT = 'Who\'s right?', SD = 'Said aloud, or what he does?';
var BINS = ['said aloud', 'what he does'];
var PIC = '/pics/core-math-ops0401-today.webp', ALT = 'Two boys point at chumashim standing in neat rows on a long bookshelf';
/* the play he is taught on: [name, stage direction, words he says] */
var PL = [
  ['REB SHIMON', 'pointing at the empty shelf', 'The new aron is ready. Who will carry the old Chumash?'],
  ['TZVI HIRSCH', 'with a big grin', 'Binyamin, of course. He has not let go of it all day.'],
  ['BINYAMIN', 'holding the Chumash close', 'I will be careful. It was my great-zeidy\'s.'],
  ['AVI', 'tugging at his sleeve', 'Can I help too? I will not toss it this time.'],
  ['BINYAMIN', 'kneeling down', 'Put your hand under mine. We will carry it together.'],
  ['REB SHIMON', 'smiling quietly', 'Now two boys know how to treat a sefer.']
];
/* a new play for the check */
var CP = [
  ['ABBA', 'looking at the clock', 'Shabbos starts in one hour. Is the table set?'],
  ['MOSHE', 'folding napkins fast', 'Working on it! I still need the challah cover.'],
  ['SHMULI', 'pulling it out from under the couch', 'Here it is.'],
  ['MOSHE', 'with a sigh', 'Shmuli, did you hide it again?'],
  ['SHMULI', 'eyes on the floor', 'Yes. I was playing with it. I am sorry.'],
  ['ABBA', 'putting a hand on his shoulder', 'Thank you for telling the truth. Now let us finish together.']
];
var PGOT = 0;   /* how many lines of the play page he has filled (CORE29-FIX-R73) */
var line = function (p) { return '<b>' + p[0] + ':</b> <i>(' + p[1] + ')</i> ' + p[2]; };
var L = function (i) { return line(PL[i]); }, C = function (i) { return line(CP[i]); };
/* the whole play on screen, so a card is sorted by where it sits in the play, not by how it looks (fresh review F2) */
var PS = function (pl) { return '<p class="spsent">' + pl.map(line).join('<br>') + '</p>'; };
var P2 = [['DOVI', 'at the door, with a wave', 'Good morning, Zeidy.'], ['ZEIDY', 'sitting down slowly', 'Waiting for you all day! Come sit by me.'], ['DOVI', 'smiling', 'May I have a turn?']];
var P3 = [['ARI', 'out of breath', 'Running late! The bus is here!'], ['YOSSI', 'looking under the bed', 'Where is my other shoe?']];
GRU({
  id: 'rd-r7-3', code: 'RDG.L07.03', game: { game: 'word-tower', skill: 'RDG.L07.03' }, shufPicks: true, short: true, sortSide: true,   /* FIX-SORT-FOLD: the piles go under the picture when the play would push Check below the fold */
  grower: { label: 'Play page', slots: 24 },
  scene: { pic: PIC, alt: ALT, clear: /^(teach\d|practice|check)/,
    /* CORE29-FIX-R73 2026-12-24 (LOOK-R73: nothing in the scene grew): a play page on the picture fills with "The New Shelf", one more line
       (the name and what he does, in brackets: today's point; the last three) with each right answer outside the check, so the play he reads builds up beside him */
    over: function (grew) { if (PV.inCheck || /^(check|done)/.test((window.__pv || {}).id || '')) return '';
      if (grew) PGOT = Math.min(PGOT + 1, PL.length); if (!PGOT) return '';
      return '<div class="pv-note" style="left:2%;right:auto"><img src="/pics/case-note-paper.webp" alt=""><ol>' + PL.slice(Math.max(0, PGOT - 3), PGOT).map(function (p, i, a) {
        return '<li' + (grew && i === a.length - 1 ? ' class="new"' : '') + '><b>' + p[0] + '</b> <i>(' + p[1] + ')</i></li>'; }).join('') + '</ol></div>'; } },   /* CORE58-FIX-R73: the warm-up's note ('A small boy fell in the push.') leaves when the teaching starts (FIX-R72's opt-in) */
  skill: 'I can read a play: who speaks, what he does, and what it shows.',
  builds: 'Level 7, Lesson 2: how a character changes',
  photos: [[PIC, ALT], ['/pics/brown-cardboard-box.webp', 'A stack of boxes with lids']],
  hook: { label: 'The New Shelf', title: 'Read a play', pic: PIC, alt: ALT,
    lines: ['<b>The New Shelf</b>, a play', 'The old Chumash goes on the new shelf.', 'Today: how to read a play.'] },
  hookb: P('Who says these words?', L(2), ['Binyamin', 'Reb Shimon', 'Avi'], 0, 'The name before the words: <b>BINYAMIN</b>.', { pay: 'You found who speaks!' }),
  warm: [
    P('How does Dovi change?', 'At first, Dovi pushed to be first in line. One day a small boy fell in the push. After that, Dovi let the small boys go first.', ['pushy, then kind', 'kind, then pushy', 'quiet, then very loud'], 0, 'He pushed, then he let the small boys go first: <b>pushy, then kind</b>.'),
    P('What changed Dovi?', 'At first, Dovi pushed to be first in line. One day a small boy fell in the push. After that, Dovi let the small boys go first.', ['A small boy fell in the push.', 'His rebbe gave him a prize for being good.', 'The line got shorter.'], 0, 'The change came right after <b>a small boy fell</b>.')
  ],
  /* one walk through the play, in its order: each step adds one thing to read */
  teach: [
    { label: 'who speaks', title: 'Step 1: the name tells who speaks', text: 'REB SHIMON: The new aron is ready.', marks: true,
      steps: [['The play opens. The name comes first: <b>REB SHIMON</b>.', [0, 1], 'hD'], ['Then his words. These are said aloud.', [3, 4, 5, 6, 7], 'hA']],
      end: 'Step 1: the name before the words tells who speaks.' },
    { label: 'what he does', title: 'Step 2: brackets tell what he does', text: 'AVI: (tugging at his sleeve) Can I help too?', marks: true,
      steps: [['Little Avi comes in. In brackets: <b>tugging at his sleeve</b>.', [2, 3, 4, 5, 6, 7], 'hB'], ['He does it. Nobody says it.', [3], 'hB'], ['His words come after the brackets.', [8, 9, 10, 11], 'hA']],
      end: 'Step 2: words in brackets tell what he does. Do not read them aloud.' },
    { label: 'what it shows', title: 'Step 3: what it shows', text: 'BINYAMIN: (kneeling down) We will carry it together.', marks: true,
      steps: [['What Binyamin does: he <b>kneels down</b> to little Avi.', [2, 3, 4, 5], 'hB'], ['What Binyamin says: <b>together</b>.', [10], 'hA'], ['Put them side by side: Binyamin is <b>kind and patient</b>.', [3, 10], 'hD']],
      end: 'Step 3: what he says and what he does show what he is like.' }
  ],
  we: [
    P('Who says these words?', L(1), ['Tzvi Hirsch', 'Binyamin', 'Reb Shimon'], 0, 'The name before the words: <b>TZVI HIRSCH</b>.', { hint: 'Step 1: look at the name before the words.' }),
    So(SD, BINS, [['I will be careful', 0], ['Holding the Chumash close', 1], ['Can I help too', 0], ['With a big grin', 1]], 'Said aloud: <b>the words</b>. What he does: <b>the words in brackets</b>.', { show: PS(PL), hint: 'Step 2: words in brackets are not said.' }),
    W(RT, L(3) + ' Avi says <b>"this time."</b> What does that show?', ['Yehuda', 'He was not careful with a sefer before.'], ['Naftali', 'He has never been in a shul.'], 0, 'Yehuda read his words: <b>not this time</b> means it happened before. Now he wants to do better.', { c: ['Chaim', 'He wants to carry it all alone.'], hint: 'Step 3: "this time" means another time was different.', pay: 'Yehuda read his words!' })
  ],
  levels: ['Level 1: names and brackets', 'Level 2: The New Shelf', 'Level 3: what it shows'],
  L1: [
    P('Who speaks?', '<b>SHLOIMY:</b> <i>(running in)</i> The bus is here!', ['Shloimy', 'The bus driver', 'His rebbe'], 0, 'The name before the words: <b>SHLOIMY</b>.'),
    P('What does Dovi say aloud?', '<b>DOVI:</b> <i>(looking under the bed)</i> Where is my other shoe?', ['Where is my other shoe?', 'Looking under the bed.', 'Dovi, where is my shoe?'], 0, 'He says only the words <b>after the brackets</b>.'),
    So(SD, BINS, [['Good morning, Zeidy', 0], ['At the door, with a wave', 1], ['Waiting for you all day', 0], ['Sitting down slowly', 1]], 'Said aloud: <b>good morning, waiting for you</b>. Done: <b>the wave, sitting down</b>.', { show: PS(P2) }),
    F('Tap what he does, in brackets.', ['Out of breath', 'Running late', 'Looking under the bed', 'Where is my other shoe'], ['Out of breath', 'Looking under the bed'], 'In brackets, done, not said: <b>out of breath, looking under the bed</b>. Running late is said aloud.', { show: PS(P3) })
  ],
  L2: [
    P('Tzvi Hirsch says he. Who is he?', L(1), ['Binyamin', 'Reb Shimon', 'Avi'], 0, 'Tzvi Hirsch names him first: <b>Binyamin</b>, of course. He is the one holding it.'),
    So(SD, BINS, [['Binyamin, of course', 0], ['With a big grin', 1], ['Kneeling down', 1], ['We will carry it together', 0]], 'Said aloud: <b>of course, together</b>. Done: <b>the grin, kneeling</b>.', { show: PS(PL) }),
    P('Why does Binyamin hold the Chumash close?', L(2), ['It was his great-zeidy\'s.', 'It is very heavy.', 'Reb Shimon told him to hold it.'], 0, 'He says it: <b>it was my great-zeidy\'s</b>. It matters to him.'),
    F('Tap every line Binyamin says.', ['I will be careful', 'Can I help too', 'Put your hand under mine', 'Binyamin, of course'], ['I will be careful', 'Put your hand under mine'], 'Binyamin says: <b>I will be careful</b> and <b>put your hand under mine</b>.', { show: PS(PL) })
  ],
  L3: [
    P('What does it show about Binyamin?', L(4), ['He is patient with a small boy.', 'He wants to carry it all by himself.', 'He is angry at Avi.'], 0, 'He kneels and says together: <b>patient</b>.'),
    P('How does Tzvi Hirsch feel about his friend?', L(1), ['happy for him', 'jealous of him', 'tired and cross'], 0, 'He has <i>(a big grin)</i> as he names Binyamin: <b>happy for him</b>.'),
    P('What does Reb Shimon\'s last line show?', L(5), ['He is glad Avi learned too.', 'He is cross with the boys for being slow.', 'He wants to go home now.'], 0, '<i>(smiling quietly)</i> Two boys know now: <b>he is glad</b>.'),
    W(RT, L(0) + ' Why does Reb Shimon point?', ['Avrumi', 'To show the shelf where the Chumash goes.'], ['Dovid', 'To tell Avi to go home.'], 0, 'Avrumi read the brackets and the words together: the shelf is empty, and the aron is ready for it.', { c: ['Naftali', 'Because he says the word pointing.'] })
  ],
  check: [
    So(SD, BINS, [['Looking at the clock', 1], ['Working on it', 0], ['With a sigh', 1], ['I was playing with it', 0]], 'Said: <b>working on it, I was playing</b>. Done: <b>looking at the clock, the sigh</b>.', { show: PS(CP) }),
    So(SD, BINS, [['Here it is', 0], ['Folding napkins fast', 1], ['Eyes on the floor', 1], ['Thank you for telling the truth', 0]], 'Said: <b>here it is, thank you</b>. Done: <b>folding, eyes on the floor</b>.', { show: PS(CP) }),
    F('Tap what he does, in brackets.', ['Putting a hand on his shoulder', 'Working on it', 'Pulling it out from under the couch', 'Now let us finish together'], ['Putting a hand on his shoulder', 'Pulling it out from under the couch'], 'Done, not said: <b>putting a hand, pulling it out</b>.', { show: PS(CP) }),
    F('Tap every line Shmuli says.', ['Here it is', 'I am sorry', 'Is the table set', 'Did you hide it again'], ['Here it is', 'I am sorry'], 'Shmuli says: <b>here it is</b> and <b>I am sorry</b>.', { show: PS(CP) }),
    F('Tap every line Moshe says.', ['Working on it', 'Did you hide it again', 'Here it is', 'Thank you for telling the truth'], ['Working on it', 'Did you hide it again'], 'Moshe says: <b>working on it</b> and <b>did you hide it again</b>.', { show: PS(CP) }),
    P('Who says this?', C(1), ['Moshe', 'Abba', 'Shmuli'], 0, 'The name before the words: <b>MOSHE</b>.'),
    P('What does Shmuli say aloud?', C(2), ['Here it is.', 'Pulling it out from under the couch.', 'Shmuli, here it is.'], 0, 'He says only the words <b>after the brackets</b>.'),
    P('Moshe says you. Who is that?', C(3), ['Shmuli', 'Abba', 'Moshe'], 0, 'Moshe says his name first: <b>Shmuli</b>, did you hide it again?'),
    P('What does it show about Shmuli?', C(4), ['He tells the truth about what he did.', 'He is proud of the game he played with it.', 'He wants to go to bed.'], 0, 'He looks down and says yes and I am sorry: <b>he tells the truth</b>.'),
    W(RT, C(0) + ' ' + C(1) + ' Why is Moshe folding fast?', ['Tzvi Hirsch', 'Shabbos starts in one hour.'], ['Avrumi', 'He wanted to go play.'], 0, 'Tzvi Hirsch read two lines together: Abba says <b>Shabbos starts in one hour</b>.', { c: ['Naftali', 'He does not like napkins.'] }),
    P('What does Abba\'s last line show?', C(5), ['He is glad Shmuli told the truth.', 'He is angry at Moshe for sighing at Shmuli.', 'He wants to eat now.'], 0, 'A hand on his shoulder and thank you: <b>he is glad Shmuli told the truth</b>.'),
    P('How do you know who speaks?', '', ['The name comes before his words.', 'The words in brackets say who it is.', 'The speaker with the longest line.'], 0, '<b>The name before the words</b> tells who speaks.')
  ],
  done: { say: 'I can read a play!', pic: '/pics/core-math-ops0401-today.webp', alt: 'Two boys point at chumashim standing in neat rows on a long bookshelf',
    made: 'My play page', home: 'Read a short play at home with someone. Do not read the brackets aloud. Act them!' }
});
