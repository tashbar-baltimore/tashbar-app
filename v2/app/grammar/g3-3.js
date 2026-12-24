/* v2/app/grammar/g3-3.js: Grammar Level 3, Lesson 3: Capitals and end marks (proofread a line).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 3, Capitalization and Punctuation). Our own sentences (her rule).
   The rules taught: every sentence starts with a capital letter. The word I is always a capital. Names of people and pets start with a capital.
   A statement ends with a period; a question ends with a question mark (Lesson 2). Exclamation marks come in Lessons 4-5.
   Abba and Zeidy are always written right here (never a capital test), so no item turns on "Abba" as a name or a word.
   Builds on: Lesson 2 (statements and questions). Engine: gr-unit.js. Story: Shmuli's cake (g1-cake pages). Game half: The Case Files. Seat 3L2. */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who;
var EM = ['.', '?', '!'], MS = ['Who or what (the subject)', 'What happened (predicate)'], MS3 = ['Who or what (the subject)', 'What happened (predicate)', 'Nothing: it is whole'];
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var TC = 'Tap every word that needs a capital.', FC = 'Fix the capitals. Build it.', FX = 'Fix it. Build it.';
GRU({
  id: 'gr-g3-3', code: 'MECH.L03.01', game: { game: 'case', skill: 'MECH.L03.01' },
  notRight: {"I baked a cake with Abba today.": "the ask is to fix this sentence as it is written, not to move its words", "Hop jumped on it then.": "the ask is to fix this sentence as it is written, not to move its words"},   /* CHECK2 2026-12-23: orders tworight.js flags that the ask rules out */
  alt: { 'Eli and I ate it.': ['Abba and I ate it.', 'Zeidy and I ate it.', 'Eli and Abba ate it.', 'Abba and Eli ate it.', 'Eli and Zeidy ate it.', 'Zeidy and Eli ate it.', 'Abba and Zeidy ate it.', 'Zeidy and Abba ate it.'] },
  skill: 'I can fix the capitals and end marks in a sentence.',
  builds: 'Level 3, Lesson 2: statements and questions',
  photos: [['/pics/g1-cake-p1.webp', 'Shmuli and Abba pour flour and eggs into a big mixing bowl'], ['/pics/g1-cake-cover.webp', 'Shmuli proudly holds up a frosted cake beside Abba'], ['/pics/g1-cake-p8.webp', 'Zeidy holds up a piece of the flat cake while everyone laughs']],
  hook: { label: 'The bakery sign', title: 'Fix the <em>sign</em>',
    pic: '/pics/g1-cake-p1.webp', alt: 'Shmuli and Abba pour flour and eggs into a big mixing bowl',
    pair: [{ text: '<b>shmuli and i bake cakes</b>' }, { text: '<b>Shmuli and I bake cakes.</b>' }], point: 'A capital to start, a capital for names and I, and an end mark.',
    lines: ['The sign says: <b>shmuli and i bake cakes</b>', 'Three things are wrong!', 'Today: capitals and end marks.'] },
  hookb: P('Which sign is written right?', '', ['shmuli and i bake cakes', 'Shmuli and I bake cakes.', 'Shmuli and i bake cakes.'], 1, 'A capital to start, a capital for <b>I</b>, and a period: <b>Shmuli and I bake cakes.</b>', { pay: 'A good sign!' }),
  warm: [
    P('Which question matches?', sh('Abba is busy.'), ['Abba is busy?', 'Busy is Abba?', 'Is Abba busy?'], 2, 'Move <b>is</b> to the front: <b>Is Abba busy?</b>'),
    P('Which end mark does it need?', 'Abba says calmly: <b>Shmuli asked if the cake was <span style="white-space:nowrap">ready___</span></b>', EM, 0, 'It tells what Shmuli asked. It is a statement. It needs a period.')
  ],
  teach: [
    { label: 'the start', title: 'A sentence starts with a <em>capital</em>.', text: 'The cake is ready.',
      steps: [['Every sentence starts with a capital letter: <b>The</b>.', [0], 'hA'], ['It tells, so it ends with a period.', [4], 'hB']],
      end: 'Capital at the start. An end mark at the end.' },
    { label: 'I and names', title: 'Names and <em>I</em> get capitals too.', text: 'Eli and I fed Hop.',
      steps: [['Names of people and pets start with a capital: <b>Eli, Hop</b>.', [0, 4], 'hA'], ['The word <b>I</b> is always a capital.', [2], 'hB']],
      end: 'Names and I always get a capital, even in the middle.' },
    { label: 'check it', title: 'Check <em>three</em> things.', text: 'Can Shmuli and I help?',
      steps: [['1. The start: capital <b>C</b>.', [0], 'hA'], ['2. Names and I: <b>Shmuli, I</b>.', [1, 3], 'hA'], ['3. The end: it asks, so a question mark.', [5], 'hB']],
      end: 'The start, names and I, the end mark. Check all three.' }
  ],
  we: [
    T('shmuli and i fed hop.', ['shmuli', 'i', 'hop'], TC, 'The start and a name: <b>Shmuli</b>. The word <b>I</b>. A pet\'s name: <b>Hop</b>.', { hint: 'Look at the start, the names and I.' }),
    W('Is it written right? Who\'s right?', sh('Eli and i cleaned up.'), ['Chaim', 'Yes. It starts with a capital.'], ['Naftali', 'No. The word I needs a capital.'], 1, 'The start is right, but <b>I</b> is always a capital: <b>Eli and I cleaned up.</b>', { hint: 'Check all three things.', pay: 'Naftali is right!' }),
    B('Eli and I made a cake.', FC, 'A name and I: <b>Eli and I made a cake.</b>', ['eli', 'i'], { show: fixit('eli and i made a cake.'), hint: 'Pick the tiles with capitals.' }),
    P('Which line is written right?', '', ['did hop eat it?', 'Did Hop eat it?', 'Did hop eat it.'], 1, 'Capital start, capital name, and it asks: <b>Did Hop eat it?</b>', { hint: 'Check all three things.' })
  ],
  levels: ['Level 1: find the capitals', 'Level 2: which is right?', 'Level 3: fix the line'],
  L1: [
    T('yesterday hop hid in the flour.', ['yesterday', 'hop'], TC, 'The first word: <b>Yesterday</b>. A pet\'s name: <b>Hop</b>.'),
    T('then i called eli.', ['then', 'i', 'eli'], TC, 'The first word: <b>Then</b>. The word <b>I</b>. A name: <b>Eli</b>.'),
    T('Then shmuli and eli cracked eggs.', ['shmuli', 'eli'], TC, '<b>Then</b> is already right. The names need capitals: <b>Shmuli, Eli</b>.'),
    T('my cousin and i ate cake.', ['my', 'i'], TC, 'The first word: <b>My</b>. The word <b>I</b>. (cousin is not a name.)'),
    T('after that, eli washed up.', ['after', 'eli'], TC, 'The first word: <b>After</b>. A name: <b>Eli</b>.'),
    T('Now i think hop is sorry.', ['i', 'hop'], TC, '<b>Now</b> is already right. The word <b>I</b> and the name <b>Hop</b> need capitals.')
  ],
  L2: [
    P('Which line is written right?', '', ['Can eli help?', 'Can Eli help?', 'can Eli help?'], 1, 'Capital start, capital name, question mark: <b>Can Eli help?</b>'),
    P('Which line is written right?', '', ['Hop and I hid.', 'hop and I hid.', 'Hop and i hid.'], 0, 'A name and I both get capitals: <b>Hop and I hid.</b>'),
    P('Which line is written right?', '', ['Shmuli frosted the cake?', 'shmuli frosted the cake.', 'Shmuli frosted the cake.'], 2, 'It tells, so it ends with a period: <b>Shmuli frosted the cake.</b>'),
    P('Which end mark does it need?', 'Eli says calmly: <b>Is the cake <span style="white-space:nowrap">ready___</span></b>', EM, 1, 'It asks. It needs a question mark.'),
    P('Which end mark does it need?', 'Abba says calmly: <b>Eli and I washed the <span style="white-space:nowrap">bowls___</span></b>', EM, 0, 'It tells. It needs a period.'),
    P('Which end mark does it need?', 'Eli shouts: <b>Hooray, the cake is <span style="white-space:nowrap">ready___</span></b>', EM, 2, 'Hooray shows a strong feeling, and Eli shouts. It needs an exclamation mark.', { hint: 'Does it ask or tell? Is he calm, or does he shout?' }),
    W('Is it written right? Who\'s right?', sh('Where is Hop?'), ['Avi', 'Yes. Capital start, capital name, question mark.'], ['Naftali', 'No. It tells where Hop is, so it needs a period.'], 0, 'It asks where Hop is. All three things are right.', { c: ['Dovid', 'No. Hop does not need a capital.'] })
  ],
  L3: [
    B('Hop and I hid.', FC, 'A name and I get capitals: <b>Hop and I hid.</b>', ['hop', 'i'], { show: fixit('hop and i hid.') }),
    B('Can Eli come?', FX, 'A capital name, and it asks: <b>Can Eli come?</b>', ['eli', '.'], { show: fixit('can eli come.') }),
    B('Shmuli and I baked.', FX, 'Capitals for the name and I. It tells: a period.', ['shmuli', 'i'], { show: fixit('shmuli and i baked') }),
    B('Did Eli see Hop?', FX, 'Capitals for both names. It asks: <b>Did Eli see Hop?</b>', ['eli', 'hop'], { show: fixit('did eli see hop') }),
    B('I fed Hop a carrot.', FX, 'The word <b>I</b> and the name <b>Hop</b>: <b>I fed Hop a carrot.</b>', ['i', 'hop'], { show: fixit('i fed hop a carrot') }),
    B('Is Shmuli home?', FX, 'A capital name, and it asks: <b>Is Shmuli home?</b>', ['shmuli', '.'], { show: fixit('is shmuli home.') })
  ],
  big: { label: 'Fix Shmuli\'s cake story', pic: '/pics/g1-cake-cover.webp', alt: 'Shmuli proudly holds up a frosted cake beside Abba in the bakery',
    lines: ['<b>Shmuli\'s story for the class:</b>', 'today i baked a cake with Abba. then hop jumped on it. did Zeidy like it.'],
    steps: [
      T('today i baked a cake with Abba. then hop jumped on it. did Zeidy like it.', ['today', 'i', 'then', 'hop', 'did'], TC, 'Three starts: <b>Today, Then, Did</b>. The word <b>I</b>. A name: <b>Hop</b>.', { pay: 'You found all five!' }),
      B('Today I baked a cake with Abba.', 'Fix the first line. Build it.', 'Capital start and capital <b>I</b>: <b>Today I baked a cake with Abba.</b>', ['i'], { from: 'today i baked a cake with Abba.', to: 'Today I baked a cake with Abba.' }),
      B('Then Hop jumped on it.', 'Fix the next line. Build it.', 'Capital start and capital name: <b>Then Hop jumped on it.</b>', ['hop'], { from: 'then hop jumped on it.', to: 'Then Hop jumped on it.' }),
      B('Did Zeidy like it?', 'Fix the end mark too. Build it.', 'It asks, so a question mark: <b>Did Zeidy like it?</b>', ['.'], { from: 'did Zeidy like it.', to: 'Did Zeidy like it?' }),
      B('Eli and I ate it.', 'Add a last line. Pick who.', 'Any name works. Names and I get capitals: <b>Eli and I ate it.</b>', ['Abba', 'Zeidy', 'i'], { to: '*', show: '<p class="spsent">Last line: <b>___ and I ate it.</b> Pick who.</p>' })
    ] },
  oops: { who: 'Avi', say: 'Avi checked his line. What went wrong?', wrote: 'Avi wrote: <b>Then eli and I ate cake.</b>',
    opts: ['The name Eli needs a capital.', 'The word I should be a small letter.', 'Then should be small.'], right: 0,
    why: 'Names start with a capital: <b>Eli</b>. The word <b>I</b> is always a capital.', pay: 'Sharp eyes!',
    fix: B('Then Eli and I ate cake.', FX, 'A capital for the name: <b>Then Eli and I ate cake.</b>', ['eli']) },
  mixed: [
    P('Which question matches?', sh('Hop is sleepy.'), ['Hop is sleepy?', 'Is Hop sleepy?', 'Sleepy is Hop?'], 1, 'Move <b>is</b> to the front: <b>Is Hop sleepy?</b>'),
    P('What is missing?', sh('Hop licked the bowl clean.'), MS3, 2, 'Who? <b>Hop</b>. What happened? <b>Licked the bowl clean</b>. It is whole.'),
    W('Who joined them right?', '<p class="spsent">Abba smiled.<br>Zeidy smiled.</p>', ['Chaim', 'Abba and Zeidy smiled.'], ['Naftali', 'Abba smiled and Zeidy.'], 0, 'Join the subjects: <b>Abba and Zeidy smiled.</b>', { c: ['Avi', 'Abba smiled Zeidy smiled.'] })
  ],
  check: [
    T('then eli and i ate.', ['then', 'eli', 'i'], TC, 'The start: <b>Then</b>. A name: <b>Eli</b>. The word <b>I</b>.'),
    T('Now hop and shmuli play.', ['hop', 'shmuli'], TC, 'Two names: <b>Hop, Shmuli</b>.'),
    P('Which line is written right?', '', ['I like Hop.', 'i like Hop.', 'I like hop.'], 0, '<b>I</b> and the name <b>Hop</b> get capitals.'),
    P('Which line is written right?', '', ['Is shmuli here?', 'is Shmuli here?', 'Is Shmuli here?'], 2, 'Capital start and capital name: <b>Is Shmuli here?</b>'),
    P('Which end mark does it need?', 'Eli says calmly: <b>Where did the flour <span style="white-space:nowrap">go___</span></b>', EM, 1, 'It asks. It needs a question mark.'),
    P('Which end mark does it need?', 'Abba says calmly: <b>Shmuli and I swept the <span style="white-space:nowrap">floor___</span></b>', EM, 0, 'It tells. It needs a period.'),
    B('Eli and I sang.', FC, 'A name and I: <b>Eli and I sang.</b>', ['eli', 'i'], { show: fixit('eli and i sang.') }),
    B('Can Hop come in?', FX, 'A capital name, and it asks: <b>Can Hop come in?</b>', ['hop', '.'], { show: fixit('can hop come in.') }),
    W('Is it written right? Who\'s right?', sh('Did eli bring the eggs?'), ['Dovid', 'Yes. It ends with a question mark.'], ['Avi', 'No. The name Eli needs a capital.'], 1, 'The end is right, but the name needs a capital: <b>Did Eli bring the eggs?</b>', { c: ['Chaim', 'No. It needs a period at the end.'] }),
    T('yesterday i saw hop.', ['yesterday', 'i', 'hop'], TC, 'The start: <b>Yesterday</b>. The word <b>I</b>. A name: <b>Hop</b>.'),
    P('Which line is written right?', '', ['Hop and i ran.', 'Hop and I ran.', 'hop and I ran.'], 1, 'A name and I: <b>Hop and I ran.</b>'),
    B('I gave Eli a bun.', FX, 'The word <b>I</b>, the name <b>Eli</b>, and a period.', ['i', 'eli'], { show: fixit('i gave eli a bun') })
  ],
  done: { say: 'I can fix capitals and end marks!', pic: '/pics/g1-cake-p8.webp', alt: 'Zeidy holds up a piece of the flat cake while everyone laughs',
    made: 'Shmuli\'s story, fixed', home: 'Write one line about your day. Check the start, names and I, and the end mark.' }
});
