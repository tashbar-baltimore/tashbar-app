/* v2/app/grammar/g5-49.js: Grammar Level 5, Lesson 49: Clauses and phrases (GRAM.L05.40). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 60. Our own sentences (her rule).
   Story: Book B4, The Map in Zeidy's Attic: after Havdalah Zeidy gives the box back, and the boys write where everything was found.
   One step past Lesson 47 (a clause has a subject and a verb; some stand alone, some do not): here a clause meets a phrase.
   The rules taught (one point a screen):
   - A clause has a subject and a verb: Zeidy opened the box.
   - A phrase is a group of words with no subject and verb: in the dusty attic.
   - The same first word can start either one: after lunch is a phrase, after we ate is a clause.
   Break cases kept out: commands (Look at the map: the subject is hidden); -ing and to-phrases (looking at the map, to find the key);
   verb phrases (has been found); a "Which part is a phrase?" whose wrong choice is a verb with its object (read the note);
   tiles with a comma (a phrase moved to the front is listed in alt instead).
   Two-right test: every "Which one is a phrase/clause?" pick has one choice of that kind only; builds list the phrase-first order in alt;
   tworight.js run.
   Who's right?: Binyamin right in Together, Tzvi Hirsch in the big step, Yehuda in the check (plan grammar-3L4-G5C-PLAN.md).
   Builds on: Level 5, Lesson 47: independent and dependent clauses. Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var PH = 'Which one is a phrase?', CL = 'Which one is a clause?', TSV = 'Tap the subject and the verb.', TV = 'Tap the verb.',
  ADD = 'Add the phrase to the end. Build it.', CP = 'Clause or phrase?', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, PAIR = function (c, p) { return '<p class="spsent">Clause: <b>' + c + '</b><br>Phrase: <b>' + p + '</b></p>'; };
var BINS = ['Clause', 'Phrase'];
GRU({
  id: 'gr-g5-49', code: 'GRAM.L05.40', shufPicks: true,
  skill: 'I can tell a clause from a phrase.',
  builds: 'Level 5, Lesson 47: independent and dependent clauses',
  game: { game: 'switch-yard', skill: 'GRAM.L05.40' },
  alt: {
    'We found the map in the attic.': ['In the attic we found the map.'],
    'Zeidy hid the key under the box.': ['Under the box Zeidy hid the key.'],
    'The boys sat by the window.': ['By the window the boys sat.'],
    'We read the note after dinner.': ['After dinner we read the note.'],
    'Dovid put the map in a frame.': ['In a frame Dovid put the map.'],
    'Zeidy gave back the box after Havdalah.': ['After Havdalah Zeidy gave back the box.', 'Zeidy gave the box back after Havdalah.', 'After Havdalah Zeidy gave the box back.'],
    'The old ship sailed at dawn.': ['At dawn the old ship sailed.'],
    'We taped the key under the box.': ['Under the box we taped the key.'],
    'Shmuel waited by the harbor.': ['By the harbor Shmuel waited.'],
    'We hung the map on the wall.': ['On the wall we hung the map.']
  },
  photos: [['/pics/core-c45-b4-ch5-box.webp', 'After Havdalah, Zeidy gives back the box'], ['/pics/core-c45-b4-ch6-tape.webp', 'Taping the key back under the box in the attic']],
  hook: { label: 'Who did it?', title: 'Which one tells who did something?',
    pic: '/pics/core-c45-b4-ch6-tape.webp', alt: 'Taping the key back under the box in the attic',
    pair: [{ text: '<b>We taped the key.</b>' }, { text: 'under the old box' }], point: 'A clause has a subject and a verb. A phrase does not.',
    lines: ['We taped the key: we did it.', 'Under the old box: no one does anything.'] },
  hookb: P('Which one has a subject and a verb?', '', ['Yehuda found the key.', 'under the old wooden box', 'in the dark attic'], 0, '<b>Yehuda</b> is the subject. <b>found</b> is the verb.', { pay: 'Found it!' }),
  warm: [
    P('Which one is a dependent clause?', '', ['because the box was locked', 'The box was locked.', 'We opened the locked box.'], 0, 'It starts with because: it cannot stand alone.'),
    P('Which one has the commas right?', '', ['Zeidy, a sailor, smiled.', 'Zeidy, a sailor smiled.', 'Zeidy a, sailor, smiled.'], 0, 'Commas go around the appositive: <b>a sailor</b>.')
  ],
  teach: [
    { label: 'a clause', title: 'A <em>clause</em>', text: 'Zeidy opened the box.',
      steps: [['<b>Zeidy</b> is the subject: who did it.', [0], 'hA'], ['<b>opened</b> is the verb: what he did.', [1], 'hB']],
      end: 'A clause has a subject and a verb.' },
    { label: 'a phrase', title: 'A <em>phrase</em>', text: 'in the dusty attic',
      steps: [['Who does something here? No one.', [0, 1, 2, 3], 'hA']],
      end: 'A phrase is a group of words with no subject and verb.' },
    { label: 'same first word', title: 'Same first word, two kinds', text: 'After lunch, we read. After we ate, we read.',
      steps: [['<b>After lunch</b>: no verb. A phrase.', [0, 1], 'hA'], ['<b>After we ate</b>: we ate. A clause.', [6, 7, 8], 'hB']],
      end: 'Look for a subject and a verb. Then it is a clause.' }
  ],
  we: [
    T('Dovid found a key.', ['Dovid', 'found'], TSV, '<b>Dovid</b> found. It is a clause.', { hint: 'Who did it? What did he do?' }),
    P(PH, '', ['under the old bed', 'the box was under the bed', 'we looked under the bed'], 0, 'No subject and verb: <b>under the old bed</b>.', { hint: 'Which one has no one doing anything?' }),
    So(CP, BINS, [['we opened it', 0], ['in the attic', 1], ['Zeidy smiled', 0], ['with a key', 1]], 'Clause: a subject and a verb. Phrase: no subject and verb.', { hint: 'Find a subject and a verb.' }),
    W('Who is right?', 'Is <b>in the dark attic</b> a clause?', ['Binyamin', 'No. It is a phrase.<br>No one does anything.'], ['Avrumi', 'Yes. It is a clause.<br>It has four words.'], 0, 'No subject and verb: it is a <b>phrase</b>.', { c: ['Yehuda', 'Yes. It is a clause.<br>It tells a place.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: clause or phrase', 'Level 2: same first word', 'Level 3: build it'],
  L1: [
    T('The old ship sailed.', ['sailed'], TV, 'What did the ship do? <b>sailed</b>.'),
    P(CL, '', ['we climbed the stairs', 'up the long and dusty stairs', 'on the very top step'], 0, '<b>we climbed</b>: a subject and a verb.'),
    P(PH, '', ['near the window', 'Zeidy sat near the window', 'the light came in'], 0, 'No one does anything: <b>near the window</b>.'),
    So(CP, BINS, [['the map was torn', 0], ['on the shelf', 1], ['Shmuel laughed', 0], ['by the old harbor', 1]], 'Clause: a subject and a verb. Phrase: no subject and verb.'),
    T('Zeidy found the map in a box.', ['Zeidy', 'found'], TSV, '<b>Zeidy</b> found. It is a clause.'),
    P(CL, '', ['the key fit', 'a small brass key', 'with a rusty key'], 0, '<b>the key fit</b>: key is the subject, fit is the verb.')
  ],
  L2: [
    P(PH, '', ['after lunch', 'after we ate', 'after Zeidy came'], 0, 'No verb: <b>after lunch</b> is a phrase.'),
    P(CL, '', ['before it got dark', 'before dark', 'before dinner time'], 0, '<b>it got</b>: a subject and a verb.'),
    So(CP, BINS, [['after the trip', 1], ['after we left', 0], ['before Shabbos', 1], ['before we lit candles', 0]], 'A subject and a verb make it a clause.'),
    P('What is it?', S('in the morning'), ['a phrase: no subject and verb', 'a clause: it has a subject and a verb', 'a sentence: it can stand alone'], 0, 'No one does anything: a <b>phrase</b>.'),
    T('After the trip, we rested.', ['we', 'rested'], TSV, '<b>we rested</b>. The trip part is a phrase.'),
    P('Which part is a phrase?', S('We read the note after dinner.'), ['after dinner', 'We read the note', 'We read'], 0, 'No verb: <b>after dinner</b>.')
  ],
  L3: [
    B('We found the map in the attic.', ADD, 'Clause, then phrase: <b>in the attic</b>.', [], { show: PAIR('we found the map', 'in the attic') }),
    B('Zeidy hid the key under the box.', ADD, 'Clause, then phrase: <b>under the box</b>.', [], { show: PAIR('Zeidy hid the key', 'under the box') }),
    B('The boys sat by the window.', ADD, 'Clause, then phrase: <b>by the window</b>.', [], { show: PAIR('the boys sat', 'by the window') }),
    B('We read the note after dinner.', ADD, 'Clause, then phrase: <b>after dinner</b>.', [], { show: PAIR('we read the note', 'after dinner') })
  ],
  big: { label: 'Write where it was', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    lines: ['<b>After Havdalah, Zeidy gave back the box.</b>', 'The boys wrote where everything was. Join each clause and phrase.'],
    steps: [
      B('Dovid put the map in a frame.', ADD, 'Clause, then phrase: <b>in a frame</b>.', [], { from: 'Dovid put the map + in a frame', to: 'Dovid put the map in a frame.', pay: 'Card done!' }),
      B('Zeidy gave back the box after Havdalah.', ADD, 'Clause, then phrase: <b>after Havdalah</b>.', [], { from: 'Zeidy gave back the box + after Havdalah', to: 'Zeidy gave back the box after Havdalah.' }),
      B('We taped the key under the box.', ADD, 'Clause, then phrase: <b>under the box</b>.', [], { from: 'We taped the key + under the box', to: 'We taped the key under the box.' }),
      B('We hung the map on the wall.', ADD, 'Clause, then phrase: <b>on the wall</b>.', [], { from: 'We hung the map + on the wall', to: 'We hung the map on the wall.' }),
      W('Who is right?', 'Can <b>on the wall</b> be a sentence by itself?', ['Avrumi', 'Yes. It tells a place.<br>That is enough.'], ['Tzvi Hirsch', 'No. It is a phrase.<br>It needs a clause.'], 1, 'A phrase has no subject and verb. It needs a <b>clause</b>.', { c: ['Binyamin', 'Yes. Give it a capital<br>and a period.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>In the box. The note was.</b>',
    opts: ['In the box is a phrase, not a sentence.', 'The word box needs a capital letter here.', 'Nothing. It is right.'], right: 0,
    why: 'A phrase cannot stand alone. Join it: <b>The note was in the box.</b>', pay: 'Joined!',
    fix: B('The note was in the box.', FIX, 'Clause, then phrase: <b>in the box</b>.', []) },
  mixed: [
    P('Which one has the commas right?', '', ['Reb Shimon, a kind man, smiled.', 'Reb Shimon, a kind man smiled.', 'Reb Shimon a kind, man, smiled.'], 0, 'Commas go around <b>a kind man</b>.'),
    P('Which word fits?', S('___ going up to the attic.'), ['They\'re', 'Their', 'There'], 0, 'They are going: <b>They\'re</b>.'),
    P('Which one can stand alone?', '', ['The ship came in.', 'If the ship came in.', 'When the ship came in.'], 0, 'No joining word: <b>The ship came in.</b>'),
    P('Which word fits?', S('The box lost ___ lid.'), ['its', 'it\'s', 'it'], 0, 'Owned by the box: <b>its</b> lid.')
  ],
  check: [
    P(PH, '', ['across the street', 'we ran across the street', 'the street was busy'], 0, 'No subject and verb: <b>across the street</b>.'),
    P(CL, '', ['the ship sank', 'a ship at sea', 'under the deep sea'], 0, '<b>ship</b> is the subject, <b>sank</b> is the verb.'),
    T('Binyamin held the flashlight.', ['Binyamin', 'held'], TSV, '<b>Binyamin held</b>. It is a clause.'),
    So(CP, BINS, [['after the rain', 1], ['after it rained', 0], ['Zeidy laughed', 0]], 'A subject and a verb make it a clause.'),
    B('The old ship sailed at dawn.', ADD, 'Clause, then phrase: <b>at dawn</b>.', [], { show: PAIR('the old ship sailed', 'at dawn') }),
    W('Who is right?', 'Is <b>before we left</b> a clause or a phrase?', ['Avrumi', 'A phrase.<br>It starts with before.'], ['Yehuda', 'A clause.<br><b>we left</b>: a subject and a verb.'], 1, '<b>we</b> is the subject, <b>left</b> is the verb: a clause.', { c: ['Tzvi Hirsch', 'A phrase.<br>It is too short.'] }),
    P(PH, '', ['before Pesach', 'before we cleaned', 'before it was Pesach'], 0, 'No verb: <b>before Pesach</b>.'),
    T('After dinner, Zeidy told a story.', ['told'], TV, 'What did Zeidy do? <b>told</b>.'),
    P('Which part is a phrase?', S('The boys waited by the door.'), ['by the door', 'The boys waited', 'The boys'], 0, 'No verb: <b>by the door</b>.'),
    B('Shmuel waited by the harbor.', ADD, 'Clause, then phrase: <b>by the harbor</b>.', [], { show: PAIR('Shmuel waited', 'by the harbor') })
  ],
  done: { say: 'I can tell a clause from a phrase!', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives back the box',
    made: 'The where-it-was cards', home: 'At dinner, say one clause and one phrase. Can Abba tell which is which?' }
});
