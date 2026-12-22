/* v2/app/grammar/g3-23.js: Grammar Level 3, Lesson 23: Special nouns.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 28, Special Nouns). Our own sentences.
   The rules taught: some nouns name one thing but are always plural, because the thing has two parts (pants, pajamas, glasses, scissors).
   They go with these and are (were), never this and is (was). Some nouns are the same for one and for more than one (sheep, moose).
   The words around them tell you how many: a sheep is one, three sheep is more; "The sheep slept." does not tell you.
   Break-tested (two-right test): glasses is only asked where a drinking glass cannot fit (put on to read, on his nose). "A pair of" is never in a question
   (a pair of pants is). Deer and fish are left out (deers and fishes are also said). "Pajama" is only offered as a noun,
   never before another noun (a pajama top). No possessives (Lesson 31). Group words with is or are stay out (Level 4).
   Builds on: Level 3, Lesson 22 (spelling plural nouns) and Lesson 21 (sheep stays the same). Engine: gr-unit.js. Story: bedtime reading (g1-reads pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find, Sp = GR.spell;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var FIT = 'Which word fits?', ONE = 'One, or more than one?', OM = ['one', 'more than one', 'you cannot tell'], PL = function (w) { return 'Which is the plural of ' + w + '?'; };
var AP = 'Tap every noun that is always plural.', ST = 'Sort the nouns.', AL = 'Always plural', SM = 'Same for one and more';
GRU({
  id: 'gr-g3-23', code: 'GRAM.L03.18', game: { game: 'switch-yard', skill: 'GRAM.L03.18' },
  alt: {},
  skill: 'I can use nouns that are always plural or stay the same.',
  builds: 'Level 3, Lesson 22: spelling plural nouns',
  photos: [['/pics/g1-reads-p2.webp', 'Shmuli in glasses and pajamas smiles while Eli in pajamas tugs his sleeve'], ['/pics/g1-reads-p4.webp', 'Shmuli reads aloud in bed while Eli snuggles beside him, smiling'], ['/pics/g1-reads-p8b.webp', 'Hop sits on the bed while Eli reads him a little book and Shmuli smiles on his pillow']],
  hook: { label: 'Bedtime', title: 'His glasses <em>are</em> on.',
    pic: '/pics/g1-reads-cover.webp', alt: 'At night Shmuli in pajamas and glasses and Eli in pajamas sit in bed sharing a small picture book',
    pair: [{ text: 'Shmuli has one pair of <b>glasses</b>.' }, { text: 'His <b>glasses</b> are on his nose.' }], point: 'Glasses names one thing. It is still plural, so we say are.',
    lines: ['<b>One thing. But we say glasses, and are.</b>', 'Some nouns are special.', 'Today: nouns that are always plural, and nouns that stay the same.'] },
  hookb: P(FIT, sh('His pajamas ___ blue.'), ['is', 'are', 'was'], 1, 'Pajamas is always plural. We say <b>are</b>.', { pay: 'Are!' }),
  warm: [
    P(PL('wolf'), '', ['wolfs', 'wolves', 'wolfes'], 1, 'Wolf ends in f: <b>wolves</b>.'),
    P(PL('tooth'), '', ['teeth', 'tooths', 'teeths'], 0, 'Tooth changes inside: <b>teeth</b>.')
  ],
  teach: [
    { label: 'always plural', title: 'Some nouns are <em>always</em> plural.', text: 'Eli put on his pajamas.',
      steps: [['Pajamas names one thing. It still ends in s.', [4], 'hA'], ['It has two legs. So we never say pajama.', []]],
      end: 'Pajamas, pants, glasses, scissors: always plural.' },
    { label: 'these and are', title: 'Use <em>these</em> and <em>are</em>.', text: 'These scissors are sharp.',
      steps: [['Scissors is always plural.', [1], 'hA'], ['So we say these and are.', [0, 2], 'hB']],
      end: 'These glasses are new. My pants are wet.' },
    { label: 'the same', title: 'Some nouns stay the <em>same</em>.', text: 'Three sheep slept in the barn.',
      steps: [['Sheep is the same for one and for more.', [1], 'hA'], ['Three tells you there is more than one.', [0], 'hB']],
      end: 'One sheep, ten sheep. One moose, two moose.' }
  ],
  we: [
    P(FIT, sh('His glasses ___ on the shelf.'), ['is', 'was', 'are'], 2, 'Glasses is always plural: <b>are</b>.', { hint: 'Glasses is always plural.' }),
    W('Which is the plural of sheep? Who\'s right?', sh('Three ___ slept in the barn.'), ['Dovid', 'Sheeps. Just add s.'], ['Chaim', 'Sheep. It stays the same.'], 1, 'Sheep stays the same: <b>three sheep</b>.', { c: ['Naftali', 'Sheepes. Add es.'], hint: 'Some nouns stay the same.', pay: 'Chaim is right!' }),
    So(ST, [AL, SM, 'Just add s'], [['pants', 0], ['sheep', 1], ['bed', 2], ['scissors', 0], ['moose', 1], ['book', 2]], 'Pants and scissors are always plural. Sheep and moose stay the same. Bed and book add s.', { hint: 'Does it have two parts?' }),
    B('These pajamas are soft.', 'Build it.', 'Pajamas: <b>these</b> and <b>are</b>.', ['This', 'is'], { show: sh('___ pajamas ___ soft.'), hint: 'Pajamas is always plural.' })
  ],
  levels: ['Level 1: one or more?', 'Level 2: always plural', 'Level 3: write it'],
  L1: [
    P(ONE, sh('Three sheep ate grass.'), OM, 1, '<b>Three</b> tells you: more than one.'),
    P(ONE, sh('A sheep ran to Abba.'), OM, 0, '<b>A</b> tells you: one sheep.'),
    P(ONE, sh('The moose drank. Then it swam.'), OM, 0, '<b>It</b> tells you: one moose.'),
    P(ONE, sh('Two moose walked by the lake.'), OM, 1, '<b>Two</b> tells you: more than one.'),
    P(ONE, sh('The sheep slept.'), OM, 2, 'No word tells you. It could be one sheep or many.'),
    P(ONE, sh('Ten sheep ran. They were fast.'), OM, 1, '<b>Ten</b> and <b>they</b> tell you: more than one.')
  ],
  L2: [
    P(FIT, sh('My hat ___ wet yesterday.'), ['were', 'was', 'are'], 1, 'A hat is one thing, with no two parts: <b>was</b>.'),
    P(FIT, sh('___ scissors are sharp.'), ['This', 'A', 'These'], 2, 'Scissors is always plural: <b>these</b>.'),
    P(FIT, sh('Shmuli put on his ___ to read.'), ['glasses', 'glass', 'glasse'], 0, 'You read with <b>glasses</b>. It is always plural.'),
    F(AP, ['pants', 'cup', 'scissors', 'bed', 'pajamas', 'book'], ['pants', 'scissors', 'pajamas'], 'Pants, scissors and pajamas each have two parts. They are <b>always plural</b>.'),
    P(FIT, sh('His pants ___ muddy yesterday.'), ['was', 'is', 'were'], 2, 'Pants is always plural: <b>were</b>.'),
    W('Which word fits? Who\'s right?', sh('The glasses ___ on the table.'), ['Naftali', 'Is. Glasses is one thing.'], ['Chaim', 'Are. Glasses is always plural.'], 1, 'Glasses is always plural: <b>are</b>.', { c: ['Avi', 'Was. Use was with glasses.'] })
  ],
  L3: [
    Sp('scissors', 'Spell the word.', 'Abba cut the paper with ___.', '<b>Scissors</b> always ends in s.'),
    B('My glasses are on the shelf.', 'Build it.', 'Glasses: <b>are</b>.', ['is'], { show: sh('My glasses ___ on the shelf.') }),
    Sp('sheep', 'Spell the word for more than one.', 'Five ___ ate grass.', '<b>Sheep</b> stays the same.'),
    B('These pants are too long.', 'Build it.', 'Pants: <b>these</b> and <b>are</b>.', ['This', 'is'], { show: sh('___ pants ___ too long.') }),
    Sp('pajamas', 'Spell the word.', 'Eli put on his ___.', '<b>Pajamas</b> always ends in s.'),
    P('How many nouns are always plural?', sh('pants, sheep, scissors, cup, pajamas'), ['2 nouns', '3 nouns', '4 nouns'], 1, 'Pants, scissors and pajamas: three. Sheep can be one, so it is not always plural.')
  ],
  big: { label: 'The bedtime note', pic: '/pics/g1-reads-p4.webp', alt: 'Shmuli reads aloud in bed while Eli snuggles beside him, smiling',
    lines: ['<b>Eli wrote a note about bedtime.</b>', 'Four words are wrong. Fix them.'],
    steps: [
      T('My pajamas is blue. The glasses was on the shelf. This scissors cut paper. We saw two sheeps.', ['is', 'was', 'This', 'sheeps'], 'Tap the 4 wrong words.', '<b>Are, were, these, sheep</b>.', { pay: 'All four!' }),
      B('My pajamas are blue.', 'Fix it. Pajamas is always plural.', 'Pajamas: <b>are</b>.', ['is'], { from: 'My pajamas is blue.', to: 'My pajamas are blue.' }),
      B('The glasses were on the shelf.', 'Fix it. Glasses is always plural.', 'Glasses: <b>were</b>.', ['was'], { from: 'The glasses was on the shelf.', to: 'The glasses were on the shelf.' }),
      B('These scissors cut paper.', 'Fix it. Scissors is always plural.', 'Scissors: <b>these</b>.', ['This'], { from: 'This scissors cut paper.', to: 'These scissors cut paper.' }),
      B('We saw two sheep.', 'Fix it. Sheep stays the same.', '<b>Two sheep</b>.', ['sheeps'], { from: 'We saw two sheeps.', to: 'We saw two sheep.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote about his day. What went wrong?', wrote: 'My pants <b>is</b> wet.',
    opts: ['Pants is always plural. It needs are.', 'Pants needs a capital letter.', 'Wet needs an s.'], right: 0,
    why: 'Pants is always plural: <b>My pants are wet.</b>', pay: 'Are!',
    fix: B('My pants are wet.', 'Fix it. Build it.', 'Pants: <b>are</b>.', ['is'], { show: fixit('My pants is wet.') }) },
  mixed: [
    P(PL('half'), '', ['halves', 'halfs', 'halfes'], 0, 'Half ends in f: <b>halves</b>.'),
    P(PL('child'), '', ['childs', 'children', 'childrens'], 1, 'Child changes: <b>children</b>.'),
    P('Which end mark fits?', '<p class="spsent">Eli asks:<br><b>Can you read to me___</b></p>', ['.', '?', '!'], 1, 'It asks. A question mark.'),
    P('Which noun is abstract?', sh('The boys had fun in bed.'), ['boys', 'bed', 'fun'], 2, 'You cannot touch <b>fun</b>. It is a feeling.')
  ],
  check: [
    P(ONE, sh('Four sheep ate hay.'), OM, 1, '<b>Four</b> tells you: more than one.'),
    P(FIT, sh('This hat ___ new.'), ['is', 'are', 'were'], 0, 'A hat is one thing, with no two parts: <b>is</b>.'),
    Sp('pants', 'Spell the word.', 'Eli got mud on his ___.', '<b>Pants</b> always ends in s.'),
    W('Which is the plural of sheep? Who\'s right?', sh('Ten ___ ate grass.'), ['Dovid', 'Sheep. It stays the same.'], ['Avi', 'Sheeps. Just add s.'], 0, 'Sheep stays the same: <b>ten sheep</b>.', { c: ['Chaim', 'Shoop. It changes inside.'] }),
    F(AP, ['pants', 'hat', 'pajamas', 'sheep', 'scissors'], ['pants', 'pajamas', 'scissors'], 'Pants, pajamas and scissors are <b>always plural</b>. Sheep can be one.'),
    P(ONE, sh('A moose swam in the lake.'), OM, 0, '<b>A</b> tells you: one moose.'),
    B('My pajamas are soft.', 'Build it.', 'Pajamas: <b>are</b>.', ['is'], { show: sh('My pajamas ___ soft.') }),
    P(FIT, sh('___ cup is full.'), ['These', 'Those', 'This'], 2, 'A cup is one thing: <b>this</b>.'),
    P(ONE, sh('The sheep ate.'), OM, 2, 'No word tells you. It could be one or many.'),
    So(ST, [AL, SM], [['scissors', 0], ['sheep', 1], ['pants', 0], ['moose', 1]], 'Scissors and pants: always plural. Sheep and moose: the same.'),
    P(PL('moose'), '', ['mooses', 'moose', 'meese'], 1, 'Moose stays the same: <b>moose</b>.'),
    P(FIT, sh('The glasses ___ on his nose.'), ['was', 'were', 'is'], 1, 'Glasses is always plural: <b>were</b>.')
  ],
  done: { say: 'I know special nouns!', pic: '/pics/g1-reads-p7b.webp', alt: 'The two brothers hug and laugh in bed with the little book open on the blanket',
    made: 'The bedtime note', home: 'Find two things at home that are always plural.' }
});
