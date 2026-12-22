/* v2/app/grammar/g5-34.js: Grammar Level 5, Lesson 34: This, that, these, those, who, what and which (GRAM.L05.29). Seat G5-TAIL (plan grammar-3L3-G5D-PLAN.md, rows of seat GR-B split 2026-12-22).
   SOURCE: skill and order from her Grade 5 grammar book, lesson 44. Our own sentences (her rule).
   One step past g5-33 (a pronoun matches its noun): pronouns that point (this, that, these, those) and pronouns that ask
   (who, what, which).
   The rules taught (each checked against words that could break them):
   - This: one, near. That: one, far. These: many, near. Those: many, far. Each one stands alone for the thing (This is the box.).
   - Who asks about a person. What asks about a thing. Which asks him to pick one of a few.
   Break cases kept out: this or that before a noun (this box: it describes, an adjective); who or which inside a sentence
   (the boy who ...: Level 6); whom. Every pointing item says near or far, and one or many, in ( ) so only one answer fits.
   Two-right test: every build is a short sentence with the pronoun first; decoys are the other number or the other question word.
   tworight.js run.
   Who's right?: Yehuda right in Together, Binyamin in the big step, Tzvi Hirsch in the check.
   Builds on: g5-33: a pronoun matches its noun. Engine: gr-unit.js.
   Story: Book B1, the lost esrog: the boys write their questions for the Rav. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var FIT = 'Which word fits?', TE = 'Tap every pointing or asking pronoun.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-34', code: 'GRAM.L05.29', shufPicks: true,
  skill: 'I can use pointing and asking pronouns.',
  builds: 'g5-33: a pronoun matches its noun',
  game: { game: 'switch-yard', skill: 'GRAM.L05.29' },
  photos: [['/pics/core-c45-b1-ch8.webp', 'The boys crowd the doorway of the Rav\'s office with a notebook, a drawing and a tiny bag'], ['/pics/core-c45-b1-ch3-leaves.webp', 'Leaves on the stairs going up']],
  hook: { label: 'Near or far?', title: 'Which one points far away?',
    pic: '/pics/core-c45-b1-ch3-leaves.webp', alt: 'Leaves on the stairs going up',
    pair: [{ text: '<b>These</b> are my notes.' }, { text: '<b>Those</b> are the leaves up there.' }], point: 'These: near. Those: far.',
    lines: ['These are my notes.', 'Those are the leaves up there.'] },
  hookb: P(FIT, S('___ is in the silver box? (a thing)'), ['What', 'Who', 'Those'], 0, '<b>What</b> asks about a thing.', { pay: 'Yes!' }),
  warm: [
    P(FIT, S('The boys packed ___ notes.'), ['their', 'his', 'theirs'], 0, 'The boys are many: <b>their</b>.'),
    P(FIT, S('Nosson has ___ the clue. (see)'), ['seen', 'saw', 'seeing'], 0, 'After has: the third form, <b>seen</b>.')
  ],
  teach: [
    { label: 'this and that', title: 'One thing: near or far', text: 'This is the silver box.',
      steps: [['<b>This</b>: one thing, near.', [0], 'hA'],
        ['It stands for the box.', [3, 4], 'hB']],
      end: 'This: one, near. That: one, far.' },
    { label: 'these and those', title: 'Many things: near or far', text: 'Those are the leaves on the stairs.',
      steps: [['<b>Those</b>: many things, far.', [0], 'hA'],
        ['It stands for the leaves.', [3], 'hB']],
      end: 'These: many, near. Those: many, far.' },
    { label: 'who, what, which', title: 'Pronouns that ask', text: 'Who took the esrog?',
      steps: [['<b>Who</b> asks about a person.', [0], 'hA'],
        ['<b>What</b> is in the bag? <b>Which</b> is yours?', [0], 'hB']],
      end: 'Who: a person. What: a thing. Which: pick one.' }
  ],
  we: [
    P(FIT, S('___ is heavy. (one box, in his hands)'), ['This', 'These', 'Those'], 0, 'One thing, near: <b>This</b>.', { hint: 'One or many? Near or far?' }),
    So('This or these?', ['this', 'these'], [['___ is my notebook.', 0], ['___ are my notes.', 1], ['___ is the drawing.', 0], ['___ are the clues.', 1]], 'One: <b>this</b>. Many: <b>these</b>.'),
    W('Who is right?', S('___ are the stairs. (He points far away.)'), ['Yehuda', '<b>Those</b>.<br>Many, and far.'], ['Tzvi Hirsch', '<b>These</b>.<br>Many, so these.'], 0, 'Many and far: <b>Those</b>.', { c: ['Avrumi', '<b>That</b>.<br>Far, so that.'], hint: 'Stairs: one or many? Near or far?', pay: 'Yehuda got it!' }),
    B('Who took the esrog?', 'Ask about a person. Build it.', '<b>Who</b> asks about a person.', ['What', 'Which'], { show: S('___ took the esrog? (a person)'), hint: 'Which word asks about a person?' })
  ],
  levels: ['Level 1: this, that, these, those', 'Level 2: who, what, which', 'Level 3: point or ask'],
  L1: [
    P(FIT, S('___ is the bag. (one bag, far away)'), ['That', 'Those', 'These'], 0, 'One thing, far: <b>That</b>.'),
    So('These or those?', ['these', 'those'], [['___ are my pencils. (near)', 0], ['___ are the stairs. (far)', 1], ['___ are the clues. (near)', 0], ['___ are the boys. (far)', 1]], 'Many and near: <b>these</b>. Many and far: <b>those</b>.'),
    T('This is my drawing, and that is the box.', ['This', 'that'], TE, '<b>This</b> points near. <b>that</b> points far.'),
    B('These are the leaves.', 'Many and near. Build it.', 'Many and near: <b>These</b>.', ['This', 'Those'], { show: S('___ are the leaves. (many, near)') })
  ],
  L2: [
    P(FIT, S('___ found the clue? (a person)'), ['Who', 'What', 'Which'], 0, '<b>Who</b> asks about a person.'),
    So('Who or what?', ['who', 'what'], [['___ is in the box? (a thing)', 1], ['___ saw the Rav? (a person)', 0], ['___ fell behind the radiator? (a thing)', 1], ['___ helped us? (a person)', 0]], '<b>Who</b>: a person. <b>What</b>: a thing.'),
    B('What is in the bag?', 'Ask about a thing. Build it.', '<b>What</b> asks about a thing.', ['Who', 'Those'], { show: S('___ is in the bag? (a thing)') }),
    P(FIT, S('___ is yours, the red one or the blue one?'), ['Which', 'Who', 'Whatever'], 0, 'Pick one of two: <b>Which</b>.')
  ],
  L3: [
    T('Who drew that?', ['Who', 'that'], TE, '<b>Who</b> asks. <b>that</b> points.'),
    F('Which words point? Tap each one.', ['this', 'that', 'who', 'these', 'what'], ['this', 'that', 'these'], 'They point: <b>this, that, these</b>. Who and what ask.'),
    P(FIT, S('___ are the boys. (many, far)'), ['Those', 'These', 'That'], 0, 'Many and far: <b>Those</b>.'),
    B('Which is the real esrog?', 'Ask him to pick one. Build it.', '<b>Which</b> asks him to pick one.', ['Who', 'These'], { show: S('___ is the real esrog? (pick one of two)') })
  ],
  big: { label: 'Fix the questions for the Rav', pic: '/pics/core-c45-b1-ch8.webp', alt: 'The boys crowd the doorway of the Rav\'s office with a notebook, a drawing and a tiny bag',
    lines: ['<b>The boys\' questions, first try:</b>', 'Which took the esrog? Who is in the bag? Those is the drawing. This are the notes.'],
    steps: [
      B('Who took the esrog?', 'Fix the question word. Build it.', '<b>Who</b> asks about a person.', ['Which', 'What'], { from: 'Which took the esrog?', to: '*', pay: 'Ready for the Rav!' }),
      B('What is in the bag?', 'Fix the question word. Build it.', '<b>What</b> asks about a thing.', ['Who', 'Which'], { from: 'Who is in the bag?', to: '*' }),
      B('That is the drawing.', 'One drawing, far. Build it.', 'One thing, far: <b>That</b>.', ['Those', 'These'], { from: 'Those is the drawing.', to: '*', show: S('The note says: <b>Those is the drawing.</b> (one, far)') }),
      B('These are the notes.', 'Many notes, near. Build it.', 'Many things, near: <b>These</b>.', ['This', 'Those'], { from: 'This are the notes.', to: '*', show: S('The note says: <b>This are the notes.</b> (many, near)') }),
      W('Who is right?', S('___ is your pencil, this one or that one?'), ['Binyamin', '<b>Which</b>.<br>It asks to pick one.'], ['Avrumi', '<b>Who</b>.<br>It asks about a pencil.'], 0, 'Pick one of two: <b>Which</b>.', { c: ['Tzvi Hirsch', '<b>Those</b>.<br>It points far.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Those is my notebook.</b> (one, far)',
    opts: ['One thing: that, not those.', 'It needs a question mark.', 'Nothing is wrong. It is right.'], right: 0,
    why: 'One thing, far: <b>That is my notebook.</b>', pay: 'You got it!',
    fix: B('That is my notebook.', 'Fix the pronoun. Build it.', 'One thing, far: <b>That</b>.', ['Those', 'These'], { show: S('___ is my notebook. (one, far)') }) },
  mixed: [
    P(FIT, S('Avrumi lost ___ pencil.'), ['his', 'their', 'them'], 0, 'One boy: <b>his</b>.'),
    P(FIT, S('Yesterday we ___ the Rav. (see)'), ['saw', 'seen', 'seed'], 0, 'No helper: the past form, <b>saw</b>.'),
    P('How do you show the title?', S('a newspaper: The Glen Avenue News'), ['slanted letters', 'quotation marks', 'no marks'], 0, 'A newspaper is long: <b>slanted letters</b>.'),
    P('Which word is the linking verb?', S('The esrog seemed fine.'), ['seemed', 'fine', 'the esrog'], 0, 'The esrog was fine. <b>seemed</b> links.')
  ],
  check: [
    P(FIT, S('___ are my notes. (many, near)'), ['These', 'This', 'Those'], 0, 'Many things, near: <b>These</b>.'),
    So('That or those?', ['that', 'those'], [['___ is the shul. (one, far)', 0], ['___ are the trees. (many, far)', 1], ['___ is the gate. (one, far)', 0], ['___ are the cars. (many, far)', 1]], 'One and far: <b>that</b>. Many and far: <b>those</b>.'),
    B('Who drew the dot?', 'Ask about a person. Build it.', '<b>Who</b> asks about a person.', ['What', 'Which'], { show: S('___ drew the dot? (a person)') }),
    W('Who is right?', S('___ is on the cloth? (a thing)'), ['Tzvi Hirsch', '<b>What</b>.<br>It asks about a thing.'], ['Yehuda', '<b>Who</b>.<br>It asks about anything.'], 0, 'A thing: <b>What</b>.', { c: ['Binyamin', '<b>These</b>.<br>It points near.'] }),
    T('That is the Rav, and this is my note.', ['That', 'this'], TE, '<b>That</b> points far. <b>this</b> points near.'),
    So('Who or what?', ['who', 'what'], [['___ rang the bell? (a person)', 0], ['___ is under the desk? (a thing)', 1], ['___ opened the door? (a person)', 0], ['___ is in the drawer? (a thing)', 1]], '<b>Who</b>: a person. <b>What</b>: a thing.'),
    B('Those are the stairs.', 'Many and far. Build it.', 'Many and far: <b>Those</b>.', ['That', 'These'], { show: S('___ are the stairs. (many, far)') }),
    P(FIT, S('___ is your bag, the big one or the small one?'), ['Which', 'Who', 'That'], 0, 'Pick one of two: <b>Which</b>.'),
    F('Which words ask? Tap each one.', ['who', 'this', 'what', 'which', 'those'], ['who', 'what', 'which'], 'They ask: <b>who, what, which</b>. This and those point.'),
    T('What is this?', ['What', 'this'], TE, '<b>What</b> asks. <b>this</b> points.'),
    B('These are my clues.', 'Many and near. Build it.', 'Many and near: <b>These</b>.', ['This', 'Those'], { show: S('___ are my clues. (many, near)') }),
    P(FIT, S('___ helped Mr. Gomez? (a person)'), ['Who', 'What', 'These'], 0, '<b>Who</b> asks about a person.')
  ],
  done: { say: 'I can use pointing and asking pronouns!', pic: '/pics/core-c45-b1-ch9b.webp', alt: 'Rabbi Feldman and the boys lean in, delighted, around his desk beside the open silver esrog box',
    made: 'The questions for the Rav', home: 'Point at things at home. Say this, that, these and those.' }
});
