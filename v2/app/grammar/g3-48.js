/* v2/app/grammar/g3-48.js: Grammar Level 3, Lesson 48: Commas in complex sentences (MECH.L03.14).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 60). Our own sentences.
   The rules taught (one point a screen): (1) when the leaning part (because, when, if, after, before) comes first, a comma goes after
   it; (2) when the leaning part comes last, no comma; (3) moving the leaning part moves the comma rule with it.
   Break-tested: some books leave out the comma after a short first part; this lesson's rule is the book's (always a comma), and no
   item hangs on a part shorter than three words. A comma before because is sometimes seen (Eli smiled, because ...): it is never a
   wrong choice beside a because-last line, so the "no comma" wrong lines are all when, if, after or before last. Builds keep the
   leaning part where the ask puts it; the other order (no comma) is in notRight with the reason. No I, you, he, it, they (pronouns
   are Lesson 51).
   Two-right test: each pick has one right line; every tap target is in its line once.
   Who's right?: Avi (we), Dovid (L2), Chaim (check).
   Builds on: Level 3, Lesson 47: because, when, if. Engine: gr-unit.js. Story: Pickle the turtle (g2-turtle pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var RW = 'Which one is written right?', AFTER = 'Tap the word the comma goes after.', NEED = 'Does it need a comma?',
  BINS = ['Needs a comma', 'No comma'], FIRST = 'Put the leaning part first. Build it.', WHERE = 'Where does the comma go?';
var LAST = 'the ask puts the leaning part first, with its comma';
GRU({
  id: 'gr-g3-48', shufPicks: true, code: 'MECH.L03.14', game: { game: 'case', skill: 'MECH.L03.14' },
  alt: {},
  notRight: { 'The water splashed when Eli jumped in.': LAST, 'The boys looked everywhere because Pickle was gone.': LAST,
    'Eli held Pickle after the rain stopped.': LAST, 'Pickle swam away when the door opened.': LAST,
    'Pickle hid when Hop peeked in.': LAST },
  skill: 'I can put a comma in a complex sentence.',
  builds: 'Level 3, Lesson 47: because, when, if',
  photos: [['/pics/g2-turtle-c1p2.webp', 'A boy in red rain boots lands in a big puddle with a splash'], ['/pics/g2-turtle-c2p3.webp', 'A boy holds out a piece of apple. A little turtle takes a bite'], ['/pics/g2-turtle-c3p1.webp', 'A boy holds his head beside an empty tub of pebbles and water']],
  hook: { label: 'Pickle the Turtle', title: 'First or last? It <em>matters</em>.',
    pic: '/pics/g2-turtle-cover.webp', alt: 'After rain, two boys in boots crouch by a puddle where a small green turtle peeks out',
    pair: [{ text: 'Eli jumped when the rain stopped.' }, { text: 'When the rain stopped<b>,</b> Eli jumped.' }], point: 'The leaning part comes first in 2. A comma comes after it.',
    lines: ['<b>Eli jumps in a big puddle.</b>', 'Something wiggles in the water!', 'Today: commas in complex sentences.'] },
  hookb: P(RW, '', ['When the rain stopped, Eli jumped.', 'When the rain stopped Eli jumped.', 'When, the rain stopped Eli jumped.'], 0, 'The leaning part is first, so a comma: <b>When the rain stopped,</b>', { pay: 'A comma!' }),
  warm: [
    P('This part tells why. Which word fits?', S('<b>Eli smiled ___ the turtle was so small.</b>'), ['because', 'when', 'if'], 0, 'It tells why: <b>because</b>.'),
    P('Which part can stand alone?', S('If the turtle is hungry, Eli will feed Pickle.'), ['Eli will feed Pickle', 'If the turtle is hungry', 'If the turtle'], 0, '<b>Eli will feed Pickle</b> can stand alone.')
  ],
  teach: [
    { label: 'part first', title: 'Leaning part first? Add a <em>comma</em>.', text: 'When the rain stopped, Eli ran outside.',
      steps: [['The leaning part comes first.', [0, 1, 2, 3], 'hB'], ['A comma goes after it.', [4], 'hD'], ['Then the part that stands alone.', [5, 6, 7], 'hA']],
      end: 'When, because, if first: put a comma after that part.' },
    { label: 'part last', title: 'Leaning part last? <em>No comma</em>.', vs: 'When the rain stopped, Eli ran outside.', text: 'Eli ran outside when the rain stopped.',
      steps: [['The part that stands alone comes first.', [0, 1, 2], 'hA'], ['The leaning part comes last. No comma!', [3, 4, 5, 6], 'hB']],
      end: 'Same words, new order: the comma goes away.' },
    { label: 'move it', title: 'Move the part, move the <em>comma</em>.', vs: 'Pickle hid because Hop peeked in.', text: 'Because Hop peeked in, Pickle hid.',
      steps: [['Because Hop peeked in moved to the front.', [0, 1, 2, 3], 'hB'], ['Now a comma comes after it.', [4], 'hD']],
      end: 'Leaning part first: comma. Leaning part last: no comma.' }
  ],
  we: [
    T('After Eli found the turtle Abba smiled.', ['turtle'], AFTER, 'The leaning part ends at turtle: <b>After Eli found the turtle,</b> Abba smiled.', { hint: 'Where does the after part end?' }),
    P(RW, '', ['The boys laughed when Pickle took a big bite.', 'The boys laughed, when Pickle took a big bite.', 'The boys laughed when, Pickle took a big bite.'], 0, 'The leaning part is last: <b>no comma</b>.', { hint: 'Is the leaning part first or last?' }),
    W('Does it need a comma? Who\'s right?', S('If Pickle gets cold the boys will move the tub.'), ['Avi', 'Yes. The if part comes first: a comma after cold.'], ['Chaim', 'No. It is one sentence.'], 0, 'The if part is first: <b>If Pickle gets cold,</b> the boys will move the tub.', { c: ['Eli', 'Yes. A comma after Pickle.'], hint: 'Where is the if part?', pay: 'Avi is right!' }),
    So(NEED, BINS, [['When the rain stopped Eli ran out.', 0], ['Eli ran out when the rain stopped.', 1], ['If Pickle is hungry Eli will feed the turtle.', 0], ['Eli will feed the turtle if Pickle is hungry.', 1]], 'Leaning part first: a comma. Leaning part last: no comma.', { hint: 'Is the leaning part first?' })
  ],
  levels: ['Level 1: part first', 'Level 2: first or last', 'Level 3: build and fix'],
  L1: [
    T('When Eli jumped in the water splashed.', ['in'], AFTER, '<b>When Eli jumped in,</b> the water splashed.'),
    P(RW, '', ['Because the turtle was small, Eli held Pickle gently.', 'Because the turtle was small Eli held Pickle gently.', 'Because, the turtle was small Eli held Pickle gently.'], 0, 'The because part is first: a comma after <b>small</b>.'),
    P(WHERE, S('Before Shmuli fed the turtle Eli washed the apple.'), ['after turtle', 'after Before', 'after washed'], 0, '<b>Before Shmuli fed the turtle,</b> Eli washed the apple.'),
    T('If the tub is clean Pickle will be happy.', ['clean'], AFTER, '<b>If the tub is clean,</b> Pickle will be happy.'),
    P(RW, '', ['After Pickle ate the apple, the boys cheered.', 'After Pickle ate the apple the boys cheered.', 'After Pickle ate, the apple the boys cheered.'], 0, 'The after part is first: a comma after <b>apple</b>.'),
    T('When Hop peeked in the tub Pickle hid.', ['tub'], AFTER, '<b>When Hop peeked in the tub,</b> Pickle hid.')
  ],
  L2: [
    So(NEED, BINS, [['After the boys looked everywhere Eli found Pickle.', 0], ['Eli found Pickle after the boys looked everywhere.', 1], ['When the door opened Pickle walked out.', 0], ['Pickle walked out when the door opened.', 1]], 'Leaning part first: a comma. Leaning part last: no comma.'),
    P(RW, '', ['Eli cried when the tub was empty.', 'Eli cried, when the tub was empty.', 'Eli cried when, the tub was empty.'], 0, 'The when part is last: <b>no comma</b>.'),
    W('Which one is written right? Who\'s right?', '', ['Naftali', 'Pickle swam, after the boys let the turtle go.'], ['Dovid', 'After the boys let Pickle go, the turtle swam.'], 1, 'The after part is first: <b>a comma after go</b>.', { c: ['Shmuli', 'After the boys let Pickle go the turtle swam.'], pay: 'Dovid is right!' }),
    P(RW, '', ['If the boys look under the table, Dov may find Pickle.', 'If the boys look under the table Dov may find Pickle.', 'If the boys look, under the table Dov may find Pickle.'], 0, 'The if part is first: a comma after <b>table</b>.'),
    P(NEED, S('Abba smiled when Pickle swam in the pond.'), ['No. The when part is last.', 'Yes. A comma after smiled.', 'Yes. A comma after when.'], 0, 'The when part is last: <b>no comma</b>.'),
    P(NEED, S('Before the boys went home Pickle swam away.'), ['Yes. A comma after home.', 'No. The before part is last.', 'Yes. A comma after Pickle.'], 0, 'The before part is first: <b>Before the boys went home,</b>'),
    T('Before Pickle ate his lunch Eli filled the tub.', ['lunch'], AFTER, 'The leaning part ends at lunch: <b>Before Pickle ate his lunch,</b> Eli filled the tub.', { hint: 'Where does the before part end?' }),
    T('Because the water was cold Pickle hid in his shell.', ['cold'], AFTER, 'The leaning part ends at cold: <b>Because the water was cold,</b> Pickle hid in his shell.', { hint: 'Where does the because part end?' })
  ],
  L3: [
    B('When Eli jumped in, the water splashed.', FIRST, 'The when part first, then a comma.', [], { show: S('The water splashed when Eli jumped in.') }),
    P('Move the because part to the end. Which one is right?', S('Because Pickle was gone, the boys looked everywhere.'), ['The boys looked everywhere because Pickle was gone.', 'The boys looked everywhere, because, Pickle was gone.', 'The boys, looked everywhere because Pickle was gone.'], 0, 'The because part is last now: <b>no comma</b>.'),
    B('After the rain stopped, Eli held Pickle.', FIRST, 'The after part first, then a comma.', [], { show: S('Eli held Pickle after the rain stopped.') }),
    P('Fix it. Which one is right?', S('Pickle swam, when the boys let go.'), ['Pickle swam when the boys let go.', 'Pickle, swam when the boys let go.', 'Pickle swam when, the boys let go.'], 0, 'The when part is last: <b>no comma</b>.'),
    P('Fix it. Which one is right?', S('If Pickle is hungry Eli will bring an apple.'), ['If Pickle is hungry, Eli will bring an apple.', 'If Pickle, is hungry Eli will bring an apple.', 'If Pickle is hungry Eli, will bring an apple.'], 0, 'The if part is first: a comma after <b>hungry</b>.'),
    B('When the door opened, Pickle swam away.', FIRST, 'The when part first, then a comma.', [], { show: S('Pickle swam away when the door opened.') })
  ],
  big: { label: 'The turtle note', pic: '/pics/g2-turtle-c3p4.webp', alt: 'Abba and two boys watch from a rock as a little turtle swims in a pond',
    lines: ['<b>Write a note about Pickle for the class.</b>', 'Get every comma right.'],
    steps: [
      B('When Eli jumped in, the water splashed.', FIRST, 'The when part first, then a comma.', [], { from: 'The water splashed when Eli jumped in.', to: 'When Eli jumped in, the water splashed.' }),
      P(RW, '', ['The boys named the turtle Pickle because the turtle was green.', 'The boys named the turtle Pickle, because, the turtle was green.', 'The boys, named the turtle Pickle because the turtle was green.'], 0, 'The because part is last: <b>no comma</b>.', { to: 'The boys named the turtle Pickle because the turtle was green.' }),
      P(RW, '', ['After Pickle ate an apple, Pickle slept on a rock.', 'After Pickle ate an apple Pickle slept on a rock.', 'After Pickle, ate an apple Pickle slept on a rock.'], 0, 'The after part is first: a comma after <b>apple</b>.', { to: 'After Pickle ate an apple, Pickle slept on a rock.' }),
      B('When the door opened, Pickle swam away.', FIRST, 'The when part first, then a comma.', [], { from: 'Pickle swam away when the door opened.', to: 'When the door opened, Pickle swam away.' }),
      T('If the boys visit the pond Pickle may say hello.', ['pond'], AFTER, '<b>If the boys visit the pond,</b> Pickle may say hello.')
    ] },
  oops: { who: 'Shmuli', say: 'Shmuli wrote this. What went wrong?', wrote: 'Shmuli wrote <b>When Hop peeked in Pickle hid.</b>',
    opts: ['The when part is first, so a comma goes after in.', 'Hop needs no capital.', 'A comma goes after when.'], right: 0,
    why: 'Leaning part first: <b>When Hop peeked in, Pickle hid.</b>', pay: 'A comma!',
    fix: B('When Hop peeked in, Pickle hid.', FIRST, 'The when part first, then a comma.', [], { show: S('When Hop peeked in Pickle hid.') }) },
  mixed: [
    P('This part tells maybe. Which word fits?', S('<b>Eli will feed Pickle ___ the turtle is hungry.</b>'), ['if', 'but', 'or'], 0, 'It tells maybe: <b>if</b>.'),
    P('What kind of sentence is it?', S('Eli held the turtle, and Shmuli smiled.'), ['compound', 'complex', 'a fragment'], 0, 'And: <b>compound</b>.'),
    P(RW, '', ['“Look at the turtle!” shouted Eli.', '“Look at the turtle!,” shouted Eli.', '“Look at the turtle!” Shouted Eli.'], 0, 'A strong feeling keeps its !: <b>“Look at the turtle!” shouted Eli.</b>'),
    P('Which word is the helping verb?', S('Pickle is eating an apple.'), ['is', 'eating', 'apple'], 0, '<b>Is</b> helps the main verb, eating.')
  ],
  check: [
    P(RW, '', ['When Abba came out, Eli showed the turtle.', 'When Abba came out Eli showed the turtle.', 'When, Abba came out Eli showed the turtle.'], 0, 'The when part is first: a comma after <b>out</b>.'),
    T('Because Pickle liked water Eli made a little pool.', ['water'], AFTER, '<b>Because Pickle liked water,</b> Eli made a little pool.'),
    P(RW, '', ['Eli laughed when Pickle took a bite.', 'Eli laughed, when Pickle took a bite.', 'Eli laughed when, Pickle took a bite.'], 0, 'The when part is last: <b>no comma</b>.'),
    So(NEED, BINS, [['If the tub is empty Eli will cry.', 0], ['Eli will cry if the tub is empty.', 1], ['When the boys looked Pickle was gone.', 0]], 'Leaning part first: a comma. Leaning part last: no comma.'),
    W('Does it need a comma? Who\'s right?', S('Pickle hid in the shell when Hop peeked in.'), ['Chaim', 'No. The when part is last.'], ['Naftali', 'Yes. A comma after shell.'], 0, 'The when part is last: <b>no comma</b>.', { c: ['Avi', 'Yes. A comma after when.'] }),
    B('After the rain stopped, Eli held Pickle.', FIRST, 'The after part first, then a comma.', [], { show: S('Eli held Pickle after the rain stopped.') }),
    P(WHERE, S('Before the boys went inside Eli waved at the pond.'), ['after inside', 'after went', 'after waved'], 0, '<b>Before the boys went inside,</b> Eli waved.'),
    P('Fix it. Which one is right?', S('The boys looked under the table, after Pickle got out.'), ['The boys looked under the table after Pickle got out.', 'The boys looked, under the table after Pickle got out.', 'The boys looked under the table after, Pickle got out.'], 0, 'The after part is last: <b>no comma</b>.'),
    P(NEED, S('If Pickle swims fast the boys will clap.'), ['Yes. A comma after fast.', 'No. The if part is last.', 'Yes. A comma after swims.'], 0, 'The if part is first: <b>If Pickle swims fast,</b>'),
    T('When the sun came out Pickle sat on a rock.', ['out'], AFTER, '<b>When the sun came out,</b> Pickle sat on a rock.'),
    P('Move the when part to the front. Which one is right?', S('Pickle swam away when the door opened.'), ['When the door opened, Pickle swam away.', 'When the door opened Pickle swam away.', 'When, the door opened Pickle swam away.'], 0, 'The when part is first now: a comma after <b>opened</b>.'),
    P(RW, '', ['Abba smiled when Pickle swam in the pond.', 'Abba smiled, when Pickle swam in the pond.', 'Abba, smiled when Pickle swam in the pond.'], 0, 'The when part is last: <b>no comma</b>.')
  ],
  done: { say: 'I can put commas in complex sentences!', pic: '/pics/g2-turtle-c3p3.webp', alt: 'A boy kneels at a glass door and points at a little turtle looking out at a pond',
    made: 'The turtle note', home: 'Say a when sentence two ways. Where is the comma?' }
});
