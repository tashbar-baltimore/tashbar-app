/* v2/app/grammar/g2-26.js: Grammar Level 2, Lesson 26: Adjectives, what kind and how many (GRAM.L02.25).
   SOURCE: skill and order from her grammar books (Grade 2 map row 25). Our own sentences (her rule).
   The rule taught: an adjective tells about a noun. It tells what kind (gray, ripe) or how many (two, three).
   It comes before its noun (a gray donkey), or after is (Pita is happy).
   Checked against breaking words: a noun that tells what kind (brick shed, fig tree, mud pie) is never a card, a tap word or a decoy;
   a, an, the (Lesson 27) and my, his (Lesson 24) are never in a tap sentence, so he is never asked to judge them;
   no word that is both (fast, last, light); no two what-kind words side by side in a build (gray small donkey), so one order is right.
   Two-right test: no open blank (Eli picked ___ figs takes three and ripe), so every pick names its kind (what kind / how many)
   and shows the whole sentence, or the wrong choices are other kinds of words that do not fit (jumped, Zeidy).
   Builds on: Lesson 7, nouns. Engine: gr-unit.js. Story: Where is Pita? (g1-pita2). Eli writes the note. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var KM = ['what kind', 'how many'];
var ADJ = 'Tap every adjective.';
var KIND = 'Which word tells what kind?';
var MANY = 'Which word tells how many?';
var RIGHT = 'Which one is right?';
GRU({
  id: 'gr-g2-26', code: 'GRAM.L02.25',
  skill: 'I can find adjectives that tell what kind and how many.',
  builds: 'Lesson 7: nouns',
  photos: [['/pics/g1-pita2-p2.webp', 'Shmuli and Eli look for Pita in the meadow'], ['/pics/g1-pita2-p4.webp', 'The boys look into the blue truck'], ['/pics/g1-pita2-p8.webp', 'Pita eats a fig while everyone laughs']],
  hook: { label: 'Where is Pita?', title: 'Which one tells you more?',
    pic: '/pics/g1-pita2-p8.webp', alt: 'Zeidy, Shmuli and Eli laugh and point at Pita the donkey, who is happily eating a fig, while Hop rides on Pita\'s back',
    pair: [{ text: 'Pita ate figs.' }, { text: 'Pita ate <b>two ripe</b> figs.' }], point: 'Two tells how many. Ripe tells what kind.',
    lines: ['<b>Pita ate figs.</b>', '<b>Pita ate two ripe figs.</b>', 'Today: adjectives.'] },
  hookb: P(KIND, S('Pita ate ripe figs.'), ['Pita', 'ate', 'ripe'], 2, '<b>Ripe</b> tells what kind of figs.', { pay: 'Ripe figs, yum!' }),
  warm: [
    P('Which word is a noun?', S('Zeidy looks in the pen.'), ['looks', 'in', 'pen'], 2, 'A pen is a thing: <b>pen</b> is a noun.'),
    P('Which word is a noun?', S('Eli picks a fig.'), ['picks', 'fig', 'a'], 1, 'A fig is a thing: <b>fig</b> is a noun.')
  ],
  teach: [
    { label: 'what kind', title: 'An adjective tells <em>what kind</em>.', text: 'Pita is a small gray donkey.',
      steps: [['<b>Donkey</b> is the noun.', [5], 'hA'], ['<b>Small</b> and <b>gray</b> tell what kind of donkey.', [3, 4], 'hB'], ['They come before the noun.', [3, 4, 5], 'hD']],
      end: 'Small and gray are adjectives.' },
    { label: 'how many', title: 'An adjective tells <em>how many</em>.', text: 'Eli picked three figs.',
      steps: [['<b>Figs</b> is the noun.', [3], 'hA'], ['<b>Three</b> tells how many figs.', [2], 'hB']],
      end: 'Three is an adjective, too.' },
    { label: 'after is', title: 'It can come <em>after is</em>.', text: 'The fig is ripe. Pita is happy.',
      steps: [['<b>Ripe</b> tells about the fig.', [3], 'hB'], ['<b>Happy</b> tells about Pita.', [7], 'hB']],
      end: 'Ripe and happy are adjectives.' }
  ],
  we: [
    T('Shmuli and Eli saw two blue trucks.', ['two', 'blue'], ADJ, '<b>Two</b> tells how many. <b>Blue</b> tells what kind.', { hint: 'What kind of trucks? How many?' }),
    P(KIND, S('Pita ran past tall trees.'), ['ran', 'tall', 'trees'], 1, 'What kind of trees? <b>Tall</b> trees.', { hint: 'Find the noun first: trees.' }),
    B('Pita ate two ripe figs.', 'Build it. The adjectives go before figs.', '<b>Two ripe figs</b>: how many, then what kind.', ['ran'], { hint: 'How many figs? What kind?' }),
    W('Who\'s right?', 'Which word tells how many? Zeidy has five brown hens.', ['Avi', 'Brown. It tells about the hens.'], ['Avrumi', 'Five. It tells how many hens.'], 1, 'How many hens? <b>Five</b>. Brown tells what kind. Hens is the noun.', { c: ['Dovid', 'Hens. It is what Zeidy has.'], hint: 'Ask: how many hens?', pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: find the adjective', 'Level 2: what kind or how many', 'Level 3: build it'],
  L1: [
    T('Pita ate two ripe figs.', ['two', 'ripe'], ADJ, '<b>Two</b> tells how many. <b>Ripe</b> tells what kind.'),
    P(KIND, S('Hop hid in tall grass.'), ['hid', 'tall', 'grass'], 1, 'What kind of grass? <b>Tall</b> grass.'),
    F(ADJ, ['ripe', 'ran', 'soft', 'Zeidy', 'three', 'sat'], ['ripe', 'soft', 'three'], '<b>Ripe, soft, three</b> can tell about a noun.'),
    P(MANY, S('Eli saw four ducks.'), ['saw', 'four', 'ducks'], 1, 'How many ducks? <b>Four</b>.'),
    T('Shmuli sat on soft dry hay.', ['soft', 'dry'], ADJ, 'What kind of hay? <b>Soft dry</b> hay.'),
    P('Which word is an adjective?', S('Hop is little.'), ['Hop', 'is', 'little'], 2, '<b>Little</b> tells about Hop.')
  ],
  L2: [
    So('What kind or how many? Sort.', KM, [['red', 0], ['two', 1], ['soft', 0], ['many', 1]], 'What kind: <b>red, soft</b>. How many: <b>two, many</b>.'),
    P('Which word fits?', S('Pita ate a ___ fig.'), ['ripe', 'jumped', 'Zeidy'], 0, 'What kind of fig? A <b>ripe</b> fig.'),
    W('Who\'s right?', 'Which word tells what kind? Hop sat on four soft sacks.', ['Yehuda', 'Soft. It tells what the sacks are like.'], ['Naftali', 'Four. It comes right before sacks.'], 0, 'What kind of sacks? <b>Soft</b>. Four tells how many. Sacks is the noun.', { c: ['Chaim', 'Sacks. It is what Hop sat on.'] }),
    P(RIGHT, '', ['Pita is a donkey gray.', 'Pita is a gray donkey.', 'Pita is gray a donkey.'], 1, 'The adjective goes before the noun: a <b>gray donkey</b>.'),
    So('What kind or how many? Sort.', KM, [['three', 1], ['wet', 0], ['some', 1], ['tall', 0]], 'What kind: <b>wet, tall</b>. How many: <b>three, some</b>.'),
    P(KIND, S('Three boys sat on soft hay.'), ['Three', 'soft', 'sat'], 1, 'What kind of hay? <b>Soft</b>. Three tells how many.')
  ],
  L3: [
    B('Pita ate two ripe figs.', 'Build it.', '<b>Two ripe figs</b>.', ['ran']),
    B('Hop hid in tall grass.', 'Build it.', 'What kind of grass? <b>Tall</b>.', ['tree']),
    B('We saw a blue truck.', 'Build it. Blue goes before truck.', 'A <b>blue truck</b>.', ['sat']),
    GR.spell('soft', 'Spell the adjective.', 'Hop sat on ___ hay.', 'What kind of hay? <b>Soft</b>.', { tiles: ['f', 's', 't', 'o', 'u', 'e'], boxes: 6 }),
    B('Zeidy has five brown hens.', 'Build it.', '<b>Five brown hens</b>: how many, then what kind.', ['sat']),
    GR.spell('three', 'Spell the word that tells how many.', 'Eli picked ___ figs.', 'How many figs? <b>Three</b>.', { tiles: ['r', 't', 'e', 'h', 'e', 'a'], boxes: 6 })
  ],
  big: { label: 'Fix Eli\'s Pita note', pic: '/pics/g1-pita2-p4.webp', alt: 'Shmuli and Eli look over the side of a blue truck at Hop sitting on a sack, with Pita the donkey peeking over the roof',
    lines: ['<b>Eli\'s Pita note:</b>', 'Pita is a donkey gray. We saw a truck blue. Hop hid in grass tall. Pita found figs three.'],
    steps: [
      T('Pita is a donkey gray. We saw a truck blue. Hop hid in grass tall. Pita found figs three.', ['gray', 'blue', 'tall', 'three'], 'Four adjectives are in the wrong place. Tap them.', 'Each adjective goes <b>before</b> its noun.', { mark: 'fix', pay: 'You found all four!' }),
      B('Pita is a gray donkey.', 'Fix it. Build it right.', 'A <b>gray donkey</b>.', ['sat'], { from: 'Pita is a donkey gray.', to: 'Pita is a gray donkey.' }),
      B('We saw a blue truck.', 'Fix it. Build it right.', 'A <b>blue truck</b>.', ['sat'], { from: 'We saw a truck blue.', to: 'We saw a blue truck.' }),
      B('Hop hid in tall grass.', 'Fix it. Build it right.', '<b>Tall grass</b>.', ['tree'], { from: 'Hop hid in grass tall.', to: 'Hop hid in tall grass.' }),
      B('Pita found three figs.', 'Fix it. Build it right.', '<b>Three figs</b>.', ['ran'], { from: 'Pita found figs three.', to: 'Pita found three figs.' })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote this. What went wrong?', wrote: 'Avi wrote: <b>We saw a truck blue.</b>',
    opts: ['Nothing is wrong.', 'Blue goes before truck: a blue truck.', 'Truck needs a capital letter: Truck.'], right: 1,
    why: 'An adjective goes before its noun: a <b>blue truck</b>.', pay: 'A blue truck, right!',
    fix: B('We saw a blue truck.', 'Fix it. Build it right.', 'A <b>blue truck</b>.', ['sat']) },
  mixed: [
    P(MANY, S('Zeidy has six hens.'), ['has', 'six', 'hens'], 1, 'How many hens? <b>Six</b>.'),
    P('Which short word means the same?', S('Pita is not in the pen.'), ['isn\'t', 'don\'t', 'can\'t'], 0, 'Is not: <b>isn\'t</b>.'),
    P('What can take the place of the bold?', S('<b>Shmuli and Eli</b> look in the shed.'), ['He', 'They', 'It'], 1, 'Two boys: <b>they</b>.'),
    P(RIGHT, '', ['Eli and me look for Pita.', 'Me and Eli look for Pita.', 'Eli and I look for Pita.'], 2, 'Take away Eli: <b>I</b> look.'),
    P('Which word fits?', S('Zeidy holds ___ mug. (It belongs to Zeidy.)'), ['their', 'his', 'our'], 1, 'One man owns it: <b>his</b>.')
  ],
  check: [
    T('Eli saw three gray ducks.', ['three', 'gray'], ADJ, '<b>Three</b> tells how many. <b>Gray</b> tells what kind.'),
    P(KIND, S('Eli found a red hat.'), ['found', 'red', 'hat'], 1, 'What kind of hat? <b>Red</b>.'),
    So('What kind or how many? Sort.', KM, [['brown', 0], ['five', 1], ['happy', 0], ['many', 1]], 'What kind: <b>brown, happy</b>. How many: <b>five, many</b>.'),
    B('We saw a blue truck.', 'Build it.', 'A <b>blue truck</b>.', ['sat']),
    P(MANY, S('Hop sat on two soft sacks.'), ['soft', 'two', 'sacks'], 1, 'How many sacks? <b>Two</b>.'),
    P(RIGHT, '', ['Hop hid in grass tall.', 'Hop hid in tall grass.', 'Hop hid tall in grass.'], 1, 'The adjective goes before its noun: <b>tall grass</b>.'),
    T('Shmuli found four wet hats.', ['four', 'wet'], ADJ, '<b>Four</b> tells how many. <b>Wet</b> tells what kind.'),
    P('Which word is an adjective?', S('The figs are sweet.'), ['figs', 'are', 'sweet'], 2, '<b>Sweet</b> tells about the figs.'),
    So('What kind or how many? Sort.', KM, [['two', 1], ['ripe', 0], ['some', 1], ['tall', 0]], 'What kind: <b>ripe, tall</b>. How many: <b>two, some</b>.'),
    B('Pita found three figs.', 'Build it.', '<b>Three figs</b>.', ['ran']),
    W('Who\'s right?', 'Which word tells what kind? Eli picked two red figs.', ['Avrumi', 'Two. It tells about the figs.'], ['Chaim', 'Picked. It tells what Eli did.'], 2, 'What kind of figs? <b>Red</b>. Two tells how many. Picked is the action.', { c: ['Binyamin', 'Red. It tells what the figs look like.'] }),
    GR.spell('ripe', 'Spell the adjective.', 'Pita ate a ___ fig.', 'What kind of fig? <b>Ripe</b>.', { tiles: ['p', 'r', 'e', 'i', 'a', 'o'], boxes: 6 })
  ],
  done: { say: 'I can find adjectives!', pic: '/pics/g1-pita2-p2.webp', alt: 'Shmuli and Eli stand in a sunny meadow with their hands out, asking where Pita is, while Pita trots up behind them and Hop hides in the grass',
    made: 'Eli\'s Pita note you fixed', home: 'Find two adjectives at home: what kind, how many.' }
});
