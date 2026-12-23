/* v2/app/grammar/g2-23.js: Grammar Level 2, Lesson 23: I and me (GRAM.L02.22).
   SOURCE: skill and order from her grammar books (Grade 2 map row 22). Our own sentences (her rule).
   The rule taught: I is for the one who does it. Me comes after the action (helps me, looks at me).
   The test: take away the other name and listen (Abba and I made: I made; at Abba and me: at me).
   Checked against breaking words: "It is I / It was me", "than I / than me", "Me too" are never used;
   the polite order (Abba and I, not I and Abba) is NOT taught as a rule and "I and Abba" is never a wrong choice,
   because it is still right English; builds that can be made in that order list it in alt.
   Two-right test: no single-word blank offers I / me / we (Abba and we made is right English); the picks show whole
   sentences, and every wrong one is wrong English (me as the doer, I after the action, my for I).
   Builds on: Lesson 22, pronouns. Engine: gr-unit.js. Story: the flat cake (g1-cake). Shmuli tells it. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var IM = ['I', 'me'];
var RIGHT = 'Which one is right?';
GRU({
  id: 'gr-g2-23', code: 'GRAM.L02.22',
  skill: 'I can choose I or me.',
  builds: 'Lesson 22: pronouns',
  alt: { 'Abba and I made a cake.': ['I and Abba made a cake.'], 'Hop jumped at Abba and me.': ['Hop jumped at me and Abba.'],
    'Eli and I ate the cake.': ['I and Eli ate the cake.'], 'Abba looked at Eli and me.': ['Abba looked at me and Eli.'],
    'Abba and I mixed the eggs.': ['I and Abba mixed the eggs.'], 'Hop looked at Eli and me.': ['Hop looked at me and Eli.'],
    'Zeidy laughed with Abba and me.': ['Zeidy laughed with me and Abba.'], 'Abba and I looked at the flat cake.': ['I and Abba looked at the flat cake.'] },
  photos: [['/pics/g1-cake-p1.webp', 'Shmuli and Abba pour flour and eggs into a bowl'], ['/pics/g1-cake-p4.webp', 'Hop leaps toward the cake'], ['/pics/g1-cake-p8.webp', 'Zeidy, Shmuli and Abba laugh over the flat cake']],
  hook: { label: 'In the bakery', title: 'I, or me?',
    pic: '/pics/g1-cake-p1.webp', alt: 'Shmuli and Abba pour flour and eggs into a big mixing bowl in the bakery, with Hop peeking out of a flour sack',
    pair: [{ text: '<b>I</b> bake a cake.' }, { text: 'Abba helps <b>me</b>.' }], point: 'Use I for the one who does it. Use me after the action.',
    lines: ['<b>I bake a cake.</b>', '<b>Abba helps me.</b>', 'Today: I and me.'] },
  hookb: P(RIGHT, '', ['Me bake a cake.', 'I bake a cake.', 'I bakes a cake.'], 1, '<b>I</b> is for the one who does it: I bake.', { pay: 'I bake!' }),
  warm: [
    So('He, it or they? Sort.', ['he', 'it', 'they'], [['Abba', 0], ['the oven', 1], ['the eggs', 2], ['Zeidy', 0]], 'One man: <b>he</b>. One thing: <b>it</b>. More than one: <b>they</b>.'),
    F('Tap every pronoun.', ['I', 'cake', 'we', 'oven', 'they', 'Hop'], ['I', 'we', 'they'], 'Pronouns: <b>I, we, they</b>.')
  ],
  teach: [
    { label: 'I', title: '<em>I</em>: the one who does it.', text: 'I stir the batter.',
      steps: [['Who stirs? <b>I</b> do.', [0], 'hA'], ['The action: <b>stir</b>.', [1], 'hD']],
      end: 'Use I for the one who does it.' },
    { label: 'me', title: '<em>Me</em> comes after the action.', text: 'Abba helps me.',
      steps: [['The action: <b>helps</b>.', [1], 'hA'], ['Who gets the help? <b>Me</b>.', [2], 'hD']],
      end: 'Me comes after the action: helps me, looks at me.' },
    { label: 'the test', title: 'Take away the other name.', text: 'Abba and I made a cake.',
      steps: [['Take away <b>Abba and</b>.', [0, 1], 'hA'], ['<b>I made a cake.</b> Yes! Not me made.', [2, 3], 'hD']],
      end: 'Not sure? Take away the other name and listen.' },
    { label: 'the test again', title: 'The test works after the action.', text: 'Hop jumped at Abba and me.',
      steps: [['Take away <b>Abba and</b>.', [3, 4], 'hA'], ['<b>Hop jumped at me.</b> Yes! Not at I.', [5], 'hD']],
      end: 'After the action: Abba and me.' }
  ],
  we: [
    So('I or me? Sort.', IM, [['___ stir the batter.', 0], ['Abba helps ___.', 1], ['Hop looks at ___.', 1], ['Abba and ___ bake.', 0]], 'I is for the one who does it. Me comes after the action.', { hint: 'Who does the action?' }),
    P(RIGHT, '', ['Abba and me made a cake.', 'Me and Abba made a cake.', 'Abba and I made a cake.'], 2, 'Take away Abba: <b>I made</b> a cake.', { hint: 'Take away Abba. Then listen.' }),
    B('Abba gave me a spoon.', 'Build it. Pick I or me.', 'After the action: <b>me</b>.', ['I'], { show: S('Abba gave ___ a spoon.'), hint: 'Abba gave it to who?' }),
    W('Who\'s right?', 'Hop jumped at ___.', ['Avi', 'Hop jumped at I.'], ['Naftali', 'Hop jumped at me.'], 1, 'After the action: <b>me</b>.', { c: ['Dovid', 'Hop jumped at Shmuli and I.'], hint: 'Take away the other name.', pay: 'Naftali got it!' })
  ],
  levels: ['Level 1: I or me?', 'Level 2: take away the other name', 'Level 3: build it right'],
  L1: [
    F('Tap every one that is right.', ['I stir', 'Me stir', 'Abba helps me', 'Abba helps I', 'Hop sees me', 'Hop sees I'], ['I stir', 'Abba helps me', 'Hop sees me'], 'I stir. Abba helps <b>me</b>. Hop sees <b>me</b>.'),
    P(RIGHT, '', ['I put the cake on the table.', 'Me put the cake on the table.', 'Me puts the cake on the table.'], 0, '<b>I</b> is for the one who does it: I put.'),
    So('I or me? Sort.', IM, [['Abba smiles at ___.', 1], ['___ mix the eggs.', 0], ['___ see the oven.', 0], ['Zeidy hugs ___.', 1]], 'I: <b>I mix, I see</b>. Me: <b>smiles at me, hugs me</b>.'),
    P(RIGHT, '', ['Hop looked at I.', 'Hop looked at me.', 'Hop looked at my.'], 1, 'After the action: <b>me</b>.'),
    F('Tap every one that is right.', ['I laugh', 'Me laugh', 'Zeidy hugs me', 'Zeidy hugs I', 'I see Hop', 'Me see Hop'], ['I laugh', 'Zeidy hugs me', 'I see Hop'], '<b>I</b> laugh. Zeidy hugs <b>me</b>. <b>I</b> see Hop.'),
    T('Abba and I bake. Hop looks at me.', ['I', 'me'], 'Tap every pronoun.', '<b>I</b> is for the one who does it. <b>Me</b> comes after the action.')
  ],
  L2: [
    P(RIGHT, '', ['Me and Abba bake.', 'Abba and I bake.', 'Abba and me bake.'], 1, 'Take away Abba: <b>I</b> bake.'),
    W('Who\'s right?', 'Zeidy hugged Eli and ___.', ['Avi', 'Zeidy hugged Eli and I.'], ['Dovid', 'Zeidy hugged Eli and me.'], 1, 'Take away Eli: Zeidy hugged <b>me</b>.', { c: ['Naftali', 'Zeidy hugged Eli and my.'] }),
    P(RIGHT, '', ['Eli and me ate the cake.', 'Eli and I ate the cake.', 'Me and Eli ate the cake.'], 1, 'Take away Eli: <b>I</b> ate.'),
    F('Tap every one that fits.', ['Abba and I', 'Abba and me', 'Me and Abba', 'Eli and I', 'Me and Eli', 'Eli and me'], ['Abba and I', 'Eli and I'], 'They do the action: <b>Abba and I, Eli and I</b>.', { show: S('___ made a cake.') }),
    P(RIGHT, '', ['Abba smiled at Eli and I.', 'Abba smiled at Eli and me.', 'Abba smiled at both Eli and I.'], 1, 'Take away Eli: Abba smiled at <b>me</b>.'),
    F('Tap every one that fits.', ['Abba and me', 'Abba and I', 'Eli and me', 'I and Eli', 'Eli and I', 'me'], ['Abba and me', 'Eli and me', 'me'], 'After the action: <b>Abba and me, Eli and me, me</b>.', { show: S('Hop jumped at ___.') })
  ],
  L3: [
    B('Abba and I made a cake.', 'Build it. Pick I or me.', 'Take away Abba: <b>I</b> made.', ['me'], { show: S('Abba and ___ made a cake.') }),
    B('Hop jumped at Abba and me.', 'Build it. Pick I or me.', 'Take away Abba: at <b>me</b>.', ['I'], { show: S('Hop jumped at Abba and ___.') }),
    B('Zeidy gave me a big hug.', 'Build it. Pick I or me.', 'After the action: <b>me</b>.', ['I'], { show: S('Zeidy gave ___ a big hug.') }),
    B('Eli and I ate the cake.', 'Build it. Pick I or me.', 'Take away Eli: <b>I</b> ate.', ['me'], { show: S('Eli and ___ ate the cake.') }),
    B('Abba looked at Eli and me.', 'Build it. Pick I or me.', 'Take away Eli: at <b>me</b>.', ['I'], { show: S('Abba looked at Eli and ___.') }),
    B('I see Zeidy at the door.', 'Build it. Pick I or me.', '<b>I</b> is for the one who does it: I see.', ['Me'], { show: S('___ see Zeidy at the door.') })
  ],
  big: { label: 'Fix Shmuli\'s cake note', pic: '/pics/g1-cake-p6.webp', alt: 'Shmuli throws up his arms at the flat cake while Abba laughs behind his hand and Hop peeks out from under the tablecloth',
    lines: ['<b>Shmuli\'s cake note:</b>', 'Abba and me made a cake. Hop jumped at Abba and I. Me and Abba looked at the flat cake.'],
    steps: [
      T('Abba and me made a cake. Hop jumped at Abba and I. Me and Abba looked at the flat cake.', ['me', 'I', 'Me'], 'Three words are wrong. Tap them.', 'Fix: Abba and <b>I</b> made. At Abba and <b>me</b>. Abba and <b>I</b> looked.', { pay: 'You found all three!' }),
      B('Abba and I made a cake.', 'Fix it. Build it right.', 'Take away Abba: <b>I</b> made.', ['me'], { from: 'Abba and me made a cake.', to: 'Abba and I made a cake.' }),
      B('Hop jumped at Abba and me.', 'Fix it. Build it right.', 'Take away Abba: at <b>me</b>.', ['I'], { from: 'Hop jumped at Abba and I.', to: 'Hop jumped at Abba and me.' }),
      B('Abba and I looked at the flat cake.', 'Fix it. Build it right.', 'Take away Abba: <b>I</b> looked.', ['Me'], { from: 'Me and Abba looked at the flat cake.', to: 'Abba and I looked at the flat cake.' }),
      B('Zeidy laughed with Abba and me.', 'Write the end. Pick I or me.', 'Take away Abba: with <b>me</b>.', ['I'], { show: S('Zeidy laughed with Abba and ___.'), from: 'Zeidy laughed with Abba and ___.', to: 'Zeidy laughed with Abba and me.' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote: <b>Me and Eli ate the cake.</b>',
    opts: ['Nothing is wrong.', 'Take away Eli: I ate. So: Eli and I.', 'It needs me at the end: Eli ate the cake me.'], right: 1,
    why: 'Take away Eli: <b>I ate</b>, not me ate. Write <b>Eli and I</b>.', pay: 'Eli and I!',
    fix: B('Eli and I ate the cake.', 'Fix it. Build it right.', 'Take away Eli: <b>I</b> ate.', ['Me']) },
  mixed: [
    P('What can take the place of the bold?', S('<b>The eggs</b> are in the bowl.'), ['It', 'They', 'He'], 1, 'More than one: <b>they</b>.'),
    P('Which word means did not?', S('Hop did not stop.'), ['didn\'t', 'doesn\'t', 'don\'t'], 0, 'Did not: <b>didn\'t</b>.'),
    So('I or me? Sort.', IM, [['Zeidy smiles at ___.', 1], ['___ eat the cake.', 0], ['Abba and ___ laugh.', 0], ['Hop sits by ___.', 1]], 'I: <b>I eat, Abba and I laugh</b>. Me: <b>at me, by me</b>.'),
    P('Which verb fits?', S('Yesterday Abba ___ a cake.'), ['maked', 'made', 'makes'], 1, 'Make changes to <b>made</b>.')
  ],
  check: [
    P(RIGHT, '', ['Me mix the eggs.', 'I mixes the eggs.', 'I mix the eggs.'], 2, '<b>I</b> is for the one who does it: I mix.'),
    F('Tap every one that is right.', ['Abba helps me', 'Abba helps I', 'I stir', 'Me stir', 'Zeidy sees me', 'Zeidy sees I'], ['Abba helps me', 'I stir', 'Zeidy sees me'], 'I stir. Abba helps <b>me</b>. Zeidy sees <b>me</b>.'),
    B('Abba and I mixed the eggs.', 'Build it. Pick I or me.', 'Take away Abba: <b>I</b> mixed.', ['me'], { show: S('Abba and ___ mixed the eggs.') }),
    So('I or me? Sort.', IM, [['Abba waves at ___.', 1], ['___ eat the cake.', 0], ['Eli and ___ stir.', 0], ['Zeidy hugs Eli and ___.', 1]], 'I is for the one who does it. Me comes after the action.'),
    W('Who\'s right?', '___ ate the flat cake.', ['Avi', 'Me and Eli ate the flat cake.'], ['Chaim', 'Eli and I ate the flat cake.'], 1, 'Take away Eli: <b>I</b> ate.', { c: ['Dovid', 'Eli and me ate the flat cake.'] }),
    P(RIGHT, '', ['Zeidy smiled at Eli and me.', 'Zeidy smiled at Eli and I.', 'Zeidy smiled at both I and Eli.'], 0, 'Take away Eli: smiled at <b>me</b>.'),
    F('Tap every one that fits.', ['Eli and I', 'Eli and me', 'Abba and I', 'Me and Abba', 'Abba and me', 'Me and Eli'], ['Eli and I', 'Abba and I'], 'They do the action: <b>Eli and I, Abba and I</b>.', { show: S('___ ran to the oven.') }),
    B('Hop looked at Eli and me.', 'Build it. Pick I or me.', 'Take away Eli: at <b>me</b>.', ['I'], { show: S('Hop looked at Eli and ___.') }),
    P(RIGHT, '', ['Me see the flat cake.', 'I see the flat cake.', 'I sees the flat cake.'], 1, '<b>I</b> is for the one who does it: I see.'),
    T('Eli and I laugh. Zeidy smiles at me.', ['I', 'me'], 'Tap every pronoun.', '<b>I</b> is for the one who does it. <b>Me</b> comes after the action.'),
    P(RIGHT, '', ['Abba gave Eli and I a spoon.', 'Abba gave both Eli and I a spoon.', 'Abba gave Eli and me a spoon.'], 2, 'Take away Eli: gave <b>me</b> a spoon.'),
    W('Who\'s right?', 'Zeidy came to see ___.', ['Naftali', 'Zeidy came to see Abba and I.'], ['Avi', 'Zeidy came to see Abba and me.'], 1, 'Take away Abba: to see <b>me</b>.', { c: ['Dovid', 'Zeidy came to see I.'] })
  ],
  done: { say: 'I can choose I or me!', pic: '/pics/g1-cake-p8.webp', alt: 'Zeidy holds up a plate with a piece of the flat cake while he, Shmuli and Abba laugh',
    made: 'Shmuli\'s cake note you fixed', home: 'Tell what you and your family did. Take away the other name to check.' }
});
