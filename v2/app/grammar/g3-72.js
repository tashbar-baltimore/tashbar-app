/* v2/app/grammar/g3-72.js: Grammar Level 3, Lesson 72: Commas after introductory words (MECH.L03.16).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 96). Our own sentences.
   The rules taught: a word like Yes, No, Well or Oh at the start of a sentence takes a comma after it. An order word at the start
   (First, Next, Finally) takes a comma after it too. The same word inside or at the end of the sentence takes no comma
   (We mix it first. No one ate it.).
   Break-tested: only Yes, No, Well, Oh, First, Next, Finally (then, now and today take a comma or not, both ways, so they never
   come); No one, did well and last at the end are the "no comma" lines (No, one ate it is a real sentence, so No one is never a
   choice beside it); no names spoken to (Eli, come here: another rule); every build keeps its capital first word (low: false), so
   the order word cannot move to the end and lose its comma; a comma is its own tile and the decoy is an extra comma
   (as in Lesson 63).
   Two-right test: each written-right pick has one line with the comma right after the starting word; the wrong lines put it
   after a later word or leave it where no comma goes.
   Who's right?: Naftali (we), Avi (L2), Chaim (check).
   Builds on: Level 3, Lesson 63 (commas in a series and in dates). Story: Shmuli's cake (g1-cake). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var TC = 'Tap the word that needs a comma.', WR = 'Which one is written right?', BC = 'Build it with a comma.',
  RT = 'Which one is right? Who\'s right?', NEED = 'Which one needs a comma?';
var BINS = ['Needs a comma', 'No comma'];
GRU({
  id: 'gr-g3-72', code: 'MECH.L03.16', shufPicks: true, game: { game: 'case', skill: 'MECH.L03.16' },
  skill: 'I can put a comma after starting words.',
  builds: 'Level 3, Lesson 63: commas in a series',
  photos: [['/pics/g1-cake-p1.webp', 'Shmuli and Abba pour flour and eggs into a big mixing bowl in the bakery, with Hop peeking out of a flour sack'], ['/pics/g1-cake-p2.webp', 'Shmuli stirs the batter hard with a wooden spoon while Abba slides a cake pan into the brick oven'], ['/pics/g1-cake-p7.webp', 'Zeidy opens the bakery door with his arms wide and a big smile as Shmuli and Abba look on']],
  hook: { label: 'Shmuli\'s cake', title: '<em>Well</em>, the cake is flat.',
    pic: '/pics/g1-cake-p5.webp', alt: 'Shmuli and Hop stare in shock at the flat cake splattered on the table',
    pair: [{ text: 'Well the cake is flat.' }, { text: 'Well<b>,</b> the cake is flat.' }], point: 'Well starts it. A comma comes next.',
    lines: ['<b>Shmuli baked a cake for Zeidy.</b>', 'Then Hop jumped on it!', 'Today: commas after starting words.'] },
  hookb: P(WR, '', ['Well, the cake is flat.', 'Well the cake is flat.', 'Well the, cake is flat.'], 0, 'Well starts it: <b>Well, the cake is flat.</b>', { pay: 'Well,' }),
  warm: [
    P('Which is the prepositional phrase?', S('Hop jumped on the cake.'), ['Hop jumped', 'jumped on', 'on the cake'], 2, 'On starts it, cake ends it: <b>on the cake</b>.'),
    P('Which one is punctuated right?', '', ['We need flour, eggs, and sugar.', 'We need flour eggs and sugar.', 'We need, flour eggs, and sugar.'], 0, 'Commas between the three things: <b>flour, eggs, and sugar</b>.')
  ],
  teach: [
    { label: 'Yes, No, Well', title: 'A starting word gets a <em>comma</em>.', text: 'Yes, the cake is ready.',
      steps: [['<b>Yes</b> starts the sentence.', [0], 'hB'], ['A <b>comma</b> comes right after it.', [1], 'hD']],
      end: 'Yes, No, Well, Oh: a comma after.' },
    { label: 'order words', title: 'Order words get one <em>too</em>.', text: 'First, we mix the eggs.',
      steps: [['<b>First</b> tells the order.', [0], 'hB'], ['Then a <b>comma</b>.', [1], 'hD']],
      end: 'First, Next, Finally: a comma after.' },
    { label: 'only at the start', title: 'Not at the start? <em>No comma</em>.', text: 'We put it in first.',
      steps: [['<b>First</b> is at the end.', [4], 'hB'], ['It needs no comma.', [], 'hD']],
      end: 'The comma goes after a starting word.' }
  ],
  we: [
    T('Yes we can bake it again.', ['Yes'], TC, 'Yes starts it: <b>Yes,</b> we can.', { hint: 'Look at the first word.' }),
    W(RT, '', ['Naftali', 'Next, we add the eggs.<br>Next starts it.'], ['Chaim', 'Next we, add the eggs.<br>After we.'], 0, 'Next starts it: <b>Next, we add the eggs.</b>', { c: ['Dovid', 'Next we add the eggs.<br>No comma.'], hint: 'Which word starts it?', pay: 'Naftali got it!' }),
    So('Comma or no comma?', BINS, [['Yes we did.', 0], ['First we mix.', 0], ['We mix it first.', 1], ['No one ate it.', 1]], 'A starting word: <b>Yes, First,</b>. Not a starting word: first at the end, No one.', { hint: 'Is the word at the start, on its own?' }),
    B('First, we mix the flour.', BC, 'First starts it: <b>First, we mix the flour.</b>', [','], { low: false, show: S('First we mix the flour.'), hint: 'The comma goes right after First.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick it', 'Level 3: build it'],
  L1: [
    T('The cake did not rise. Well we can try again.', ['Well'], TC, 'Well starts it: <b>Well,</b>'),
    P('Which word needs a comma after it?', S('Oh the cake is flat.'), ['Oh', 'cake', 'flat'], 0, 'Oh starts it: <b>Oh,</b> the cake is flat.'),
    T('Finally we eat the cake.', ['Finally'], TC, 'Finally starts it: <b>Finally,</b>'),
    So('Comma or no comma?', BINS, [['No it fell.', 0], ['Well it is flat.', 0], ['Oh it is sweet.', 0], ['No one ate it.', 1], ['It is well made.', 1], ['We ate it first.', 1]], 'Starting words: <b>No, Well, Oh</b>. No comma: No one, well made, first at the end.'),
    T('We mix it first. Next Abba turns on the oven.', ['Next'], TC, 'Next starts it: <b>Next,</b>'),
    P(WR, '', ['Yes, Zeidy will come.', 'Yes Zeidy will come.', 'Yes Zeidy, will come.'], 0, 'Yes starts it: <b>Yes, Zeidy will come.</b>')
  ],
  L2: [
    P(WR, '', ['First, we mix the eggs.', 'First we, mix the eggs.', 'First we mix, the eggs.'], 0, 'First starts it: <b>First, we mix the eggs.</b>'),
    P(WR, '', ['We put the pan in first.', 'We put the pan in, first.', 'We, put the pan in first.'], 0, 'First is at the end: <b>no comma</b>.'),
    W(RT, '', ['Avi', 'Oh, the cake fell!<br>Oh starts it.'], ['Naftali', 'Oh the, cake fell!<br>After the.'], 0, 'Oh starts it: <b>Oh, the cake fell!</b>', { c: ['Chaim', 'Oh the cake, fell!<br>Before fell.'], pay: 'Avi got it!' }),
    P(NEED, '', ['Yes we baked it.', 'We baked it first.', 'No one baked it.'], 0, 'Yes starts it: <b>Yes, we baked it.</b>'),
    P(WR, '', ['Well, we can bake a new one.', 'Well we can, bake a new one.', 'Well we can bake, a new one.'], 0, 'Well starts it: <b>Well, we can bake a new one.</b>'),
    P(WR, '', ['Next, Abba lit the oven.', 'Next Abba, lit the oven.', 'Next Abba lit, the oven.'], 0, 'Next starts it: <b>Next, Abba lit the oven.</b>')
  ],
  L3: [
    B('Yes, I will help.', BC, 'Yes starts it: <b>Yes, I will help.</b>', [','], { low: false, show: S('Yes I will help.') }),
    B('Next, we add the eggs.', BC, 'Next starts it: <b>Next, we add the eggs.</b>', [','], { low: false, show: S('Next we add the eggs.') }),
    B('Oh, the cake fell!', BC, 'Oh starts it: <b>Oh, the cake fell!</b>', [','], { low: false, show: S('Oh the cake fell!') }),
    B('Finally, we ate the cake.', BC, 'Finally starts it: <b>Finally, we ate the cake.</b>', [','], { low: false, show: S('Finally we ate the cake.') })
  ],
  big: { label: 'The cake steps', pic: '/pics/g1-cake-p3.webp', alt: 'Shmuli rests his chin on his hands and imagines Zeidy smiling, as he looks at a tall frosted cake on a stand',
    lines: ['<b>Shmuli wrote the cake steps.</b>', 'Five commas are missing or wrong. Fix them.'],
    steps: [
      P(WR, S('<b>First we mix the flour.</b>'), ['First, we mix the flour.', 'First we, mix the flour.', 'First we mix the, flour.'], 0, 'First starts it: <b>First, we mix the flour.</b>', { from: 'First we mix the flour.', to: 'First, we mix the flour.', pay: 'Fixed!' }),
      P(WR, S('<b>Next, we, add the eggs.</b>'), ['Next, we add the eggs.', 'Next, we, add the eggs.', 'Next we, add the eggs.'], 0, 'One comma, after Next: <b>Next, we add the eggs.</b>', { from: 'Next, we, add the eggs.', to: 'Next, we add the eggs.' }),
      P(WR, S('<b>Finally we bake it.</b>'), ['Finally, we bake it.', 'Finally we, bake it.', 'Finally we bake, it.'], 0, 'Finally starts it: <b>Finally, we bake it.</b>', { from: 'Finally we bake it.', to: 'Finally, we bake it.' }),
      P(WR, S('<b>Oh Hop jumped on it!</b>'), ['Oh, Hop jumped on it!', 'Oh Hop, jumped on it!', 'Oh Hop jumped, on it!'], 0, 'Oh starts it: <b>Oh, Hop jumped on it!</b>', { from: 'Oh Hop jumped on it!', to: 'Oh, Hop jumped on it!' }),
      P(WR, S('<b>Well we will bake again.</b>'), ['Well, we will bake again.', 'Well we, will bake again.', 'Well we will, bake again.'], 0, 'Well starts it: <b>Well, we will bake again.</b>', { from: 'Well we will bake again.', to: 'Well, we will bake again.' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote a cake step. What went wrong?', wrote: 'First we<b>,</b> mix the flour.',
    opts: ['The comma goes right after First.', 'First needs a small letter.', 'Flour needs a capital.'], right: 0,
    why: 'First starts it: <b>First, we mix the flour.</b>', pay: 'First,',
    fix: B('First, Abba lit the oven.', BC, 'First starts it: <b>First, Abba lit the oven.</b>', [','], { low: false, show: S('First Abba lit the oven.') }) },
  mixed: [
    P('Which is the prepositional phrase?', S('Hop hid under the table.'), ['Hop hid', 'hid under', 'under the table'], 2, 'Under starts it, table ends it: <b>under the table</b>.'),
    P('Which word is the preposition?', S('The cake sat on a plate.'), ['sat', 'on', 'plate'], 1, 'On links the cake to the plate: <b>on</b>.'),
    P('Which word tells how?', S('Shmuli stirred the batter quickly.'), ['stirred', 'batter', 'quickly'], 2, 'How did he stir? <b>Quickly</b>.'),
    P('Which words fit?', S('It was the ___ cake of all.'), ['more delicious', 'most delicious', 'deliciousest'], 1, 'Of all: <b>most delicious</b>.')
  ],
  check: [
    T('Did Zeidy like the cake? Yes he loved it.', ['Yes'], TC, 'Yes starts it: <b>Yes,</b>'),
    P(WR, '', ['Next, we cool the cake.', 'Next we, cool the cake.', 'Next we cool, the cake.'], 0, 'Next starts it: <b>Next, we cool the cake.</b>'),
    B('Well, we can try again.', BC, 'Well starts it: <b>Well, we can try again.</b>', [','], { low: false, show: S('Well we can try again.') }),
    P(NEED, '', ['We ate it first.', 'Oh it is sweet.', 'No one saw Hop.'], 1, 'Oh starts it: <b>Oh, it is sweet.</b>'),
    W(RT, '', ['Naftali', 'Finally Zeidy, came.<br>After Zeidy.'], ['Chaim', 'Finally, Zeidy came.<br>Finally starts it.'], 1, 'Finally starts it: <b>Finally, Zeidy came.</b>', { c: ['Avi', 'Finally Zeidy came.<br>No comma.'] }),
    So('Comma or no comma?', BINS, [['Yes it is.', 0], ['Next we stir.', 0], ['Well it is good.', 0], ['We stir next.', 1], ['No one came.', 1], ['He did well.', 1]], 'Starting words: <b>Yes, Next, Well</b>. No comma: next at the end, No one, did well.'),
    T('Shmuli got the big bowl. First he cracked the eggs.', ['First'], TC, 'First starts it: <b>First,</b>'),
    P(WR, '', ['We add the sugar last.', 'We add the sugar, last.', 'We, add the sugar last.'], 0, 'Last is at the end: <b>no comma</b>.'),
    B('No, the cake is not ready.', BC, 'No starts it: <b>No, the cake is not ready.</b>', [','], { low: false, show: S('No the cake is not ready.') }),
    P(WR, '', ['Oh, Hop is in the flour!', 'Oh Hop, is in the flour!', 'Oh Hop is, in the flour!'], 0, 'Oh starts it: <b>Oh, Hop is in the flour!</b>'),
    T('We waited a long time. Finally Abba cut the cake.', ['Finally'], TC, 'Finally starts it: <b>Finally,</b>'),
    P(NEED, '', ['No one cut it.', 'Abba cut it first.', 'Next Abba cut it.'], 2, 'Next starts it: <b>Next, Abba cut it.</b>')
  ],
  done: { say: 'I can use commas after starting words!', pic: '/pics/g1-cake-p8.webp', alt: 'Zeidy holds up a plate with a piece of the flat cake while he, Shmuli and Abba laugh',
    made: 'The cake steps', home: 'At home, tell how to make a snack: First, Next, Finally.' }
});
