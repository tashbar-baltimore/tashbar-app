/* v2/app/grammar/g3-61.js: Grammar Level 3, Lesson 61: Adjectives (GRAM.L03.47).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 80). Our own sentences.
   The rule taught: an adjective tells about a noun. It tells what kind (big, red, cold) or how many (two, five).
   The test: find the noun, then ask "what kind?" or "how many?". The word that answers is the adjective.
   Break-tested: a, an, the are adjectives in some books but are Lesson 62 (articles): no tap sentence asks for them and the ask
   always says "what kind" or "how many"; my, his, its (they tell whose) are never in a tap sentence; a noun before a noun
   (snow boots) is never a choice; number words are found only where the ask says "how many".
   Builds: the brackets give the meaning (What kind? Like a ball.), never the word (MISTAKES 76); the decoy is a word the meaning rules out.
   Sorts: every adjective card is never also a noun (cold and white can be: a cold, the white; not used).
   Two-right test: every tap sentence's find list holds every what-kind and how-many word in it; every pick blank is pinned by
   its sentence or by the word in brackets.
   Who's right?: Chaim (we), Binyamin (L2), Naftali (check).
   Builds on: Level 3, Lesson 15 (finding nouns). Story: Shmuli and Eli's snowman (g1-snow). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var TA = 'Tap every describing word: what kind, how many.', AB = 'Add the adjective. Build it.', WK = 'Which word tells what kind?', WN = 'Which noun does it tell about?', RT = 'Which word is the adjective? Who\'s right?';
var BINS = ['adjective', 'noun'];
GRU({
  id: 'gr-g3-61', code: 'GRAM.L03.47', shufPicks: true, game: { game: 'switch-yard', skill: 'GRAM.L03.47' },
  alt: {},
  skill: 'I can find adjectives.',
  builds: 'Level 3, Lesson 15: finding nouns',
  photos: [['/pics/g1-snow-p2.webp', 'Shmuli and Eli in sweaters, mittens and knitted hats leap into deep fresh snow while Hop peeks from a snowdrift'], ['/pics/g1-snow-p5.webp', 'Shmuli on tiptoe presses a round purple plum onto the snowman\'s face as a nose while Eli laughs'], ['/pics/g1-snow-p6.webp', 'Abba in the doorway holds out two warm coats as Shmuli and Eli run to him, shivering']],
  hook: { label: 'The snowman', title: 'Words that <em>tell about</em> a noun',
    pic: '/pics/g1-snow-p1.webp', alt: 'Snow falls outside a window while Shmuli and Eli press their hands to the glass, thrilled, and Hop peeks from behind the curtain',
    pair: [{ text: 'Eli made a snowman.' }, { text: 'Eli made a <b>big</b> snowman.' }], point: 'Big tells about the snowman.',
    lines: ['<b>Snow fell all night.</b>', 'Shmuli and Eli ran out.', 'Today: words that tell about a noun.'] },
  hookb: P('Which word tells about the snow?', S('The boys jumped in the ___ snow.'), ['deep', 'jumped', 'under'], 0, 'What kind of snow? <b>Deep</b> snow.', { pay: 'Deep!' }),
  warm: [
    P('Which word is a noun?', S('The snowman has a hat.'), ['has', 'hat', 'the'], 1, 'A thing: <b>hat</b>.'),
    P('Which word fits?', S('___ cold outside! (It is)'), ['Its', 'It\'s', 'Your'], 1, 'It is: <b>It\'s</b>.')
  ],
  teach: [
    { label: 'what kind', title: 'It tells <em>what kind</em>.', text: 'Eli has a red scarf.',
      steps: [['Find the noun: <b>scarf</b>.', [4], 'hA'], ['What kind of scarf? <b>Red</b>.', [3], 'hD']],
      end: 'Red is an adjective. It tells about scarf.' },
    { label: 'how many', title: 'It tells <em>how many</em>.', text: 'Shmuli rolled three snowballs.',
      steps: [['Find the noun: <b>snowballs</b>.', [3], 'hA'], ['How many snowballs? <b>Three</b>.', [2], 'hD']],
      end: 'Three is an adjective too.' },
    { label: 'after was', title: 'Before the noun, or after <em>was</em>.', text: 'The cold wind blew. The snow was soft.',
      steps: [['<b>Cold</b> wind: what kind of wind.', [1, 2], 'hA'], ['The snow was <b>soft</b>: what kind of snow.', [6, 8], 'hD']],
      end: 'Ask: what kind? How many? That word is an adjective.' }
  ],
  we: [
    P(WK, S('Hop has long ears.'), ['has', 'long', 'ears'], 1, 'What kind of ears? <b>Long</b> ears.', { hint: 'Ask: what kind of ears?' }),
    W(RT, S('Eli wore a warm coat.'), ['Avrumi', 'Coat. It is a thing.'], ['Naftali', 'Wore. Eli did it.'], 2, 'What kind of coat? <b>Warm</b>.', { c: ['Chaim', 'Warm. It tells what kind of coat.'], hint: 'Find the noun first.', pay: 'Chaim got it!' }),
    T('Shmuli made two big snowballs.', ['two', 'big'], TA, 'How many: <b>two</b>. What kind: <b>big</b>.', { hint: 'Ask: how many? What kind?' }),
    B('The snowman has a round head.', AB, 'What kind of head? <b>The snowman has a round head.</b>', ['ground'], { show: S('The snowman has a head. (What kind? Like a ball.)'), hint: 'The adjective goes before the noun.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick the word', 'Level 3: build it'],
  L1: [
    T('The white snow was deep.', ['white', 'deep'], TA, 'What kind of snow? <b>White</b> and <b>deep</b>.'),
    So('Sort the words.', BINS, [['tiny', 0], ['soft', 0], ['three', 0], ['hat', 1], ['nose', 1], ['scarf', 1]], 'Adjectives: <b>tiny, soft, three</b>. Nouns: <b>hat, nose, scarf</b>.'),
    T('Eli found five small stones.', ['five', 'small'], TA, 'How many: <b>five</b>. What kind: <b>small</b>.'),
    P(WN, S('Hop has a pink nose.'), ['Hop', 'pink', 'nose'], 2, 'Pink nose: <b>nose</b>.'),
    T('Abba held two warm coats.', ['two', 'warm'], TA, 'How many: <b>two</b>. What kind: <b>warm</b>.'),
    P(WN, S('The tall snowman had a hat.'), ['snowman', 'hat', 'had'], 0, 'Tall snowman: <b>snowman</b>.')
  ],
  L2: [
    P('Which adjective fits?', S('Shmuli put on his ___ mittens.'), ['warm', 'jumped', 'under'], 0, 'What kind of mittens? <b>Warm</b> mittens.'),
    P('Which word tells how many?', S('Eli rolled four snowballs.'), ['four', 'rolled', 'snowballs'], 0, 'How many snowballs? <b>Four</b>.'),
    W(RT, S('The snowman is fat.'), ['Avi', 'Snowman. It is the noun.'], ['Binyamin', 'Fat. It tells what kind.'], 1, 'What kind of snowman? <b>Fat</b>.', { c: ['Yehuda', 'Is. It comes before fat.'], pay: 'Binyamin got it!' }),
    P('Which adjective fits?', S('The ___ wind made them shiver.'), ['hot', 'cold', 'sunny'], 1, 'A wind that makes you shiver: <b>cold</b>.'),
    P(WK, S('Hop hid behind a big drift.'), ['hid', 'big', 'behind'], 1, 'What kind of drift? <b>Big</b>.'),
    P(WN, S('Shmuli has a purple plum.'), ['plum', 'Shmuli', 'has'], 0, 'Purple plum: <b>plum</b>.')
  ],
  L3: [
    B('Eli wore a blue hat.', AB, 'What kind of hat? <b>Eli wore a blue hat.</b>', ['blew'], { show: S('Eli wore a hat. (What color? Like the sky.)') }),
    B('The snowman has two black eyes.', AB, 'How many, then what kind: <b>The snowman has two black eyes.</b>', ['too'], { show: S('The snowman has eyes. (How many? A pair. What color? Like coal.)') }),
    B('Hop is a small bunny.', AB, 'What kind of bunny? <b>Hop is a small bunny.</b>', ['tall'], { show: S('Hop is a bunny. (What kind? Not big.)') }),
    B('Abba made hot cocoa.', AB, 'What kind of cocoa? <b>Abba made hot cocoa.</b>', ['cold'], { show: S('Abba made cocoa. (What kind? Not cold.)') }),
    B('The boys made a tall snowman.', AB, 'What kind of snowman? <b>The boys made a tall snowman.</b>', ['short'], { show: S('The boys made a snowman. (What kind? Not short.)') }),
    B('Eli found three round stones.', AB, 'How many, then what kind: <b>Eli found three round stones.</b>', ['tree'], { show: S('Eli found stones. (How many? One more than two. What kind? Like a ball.)') })
  ],
  big: { label: 'The snow note', pic: '/pics/g1-snow-p8.webp', alt: 'Hop the bunny perches on the snowman\'s face like a nose while Shmuli and Eli laugh and point',
    lines: ['<b>Eli wrote about the snow day.</b>', 'Read the clue. Add the adjective.'],
    steps: [
      B('We made a big snowman.', 'Add the adjective.', 'What kind of snowman? <b>We made a big snowman.</b>', ['bag'], { from: 'We made a snowman. (What kind? Not small.)', to: 'We made a big snowman.' }),
      B('It had a black hat.', 'Add the adjective.', 'What kind of hat? <b>It had a black hat.</b>', ['back'], { from: 'It had a hat. (What color? Like coal.)', to: 'It had a black hat.' }),
      B('Shmuli gave it a purple nose.', 'Add the adjective.', 'What kind of nose? <b>Shmuli gave it a purple nose.</b>', ['pink'], { from: 'Shmuli gave it a nose. (What color? Like a plum.)', to: 'Shmuli gave it a purple nose.' }),
      B('Hop ate the sweet plum.', 'Add the adjective.', 'What kind of plum? <b>Hop ate the sweet plum.</b>', ['sour'], { from: 'Hop ate the plum. (What kind? Like sugar.)', to: 'Hop ate the sweet plum.' }),
      B('It was a cold day.', 'Add the adjective.', 'What kind of day? <b>It was a cold day.</b>', ['hot'], { from: 'It was a day. (What kind? Not warm.)', to: 'It was a cold day.' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid found the adjective. What went wrong?', wrote: 'Hop has soft fur. Dovid tapped <b>fur</b>.',
    opts: ['Fur is the noun. Soft tells what kind.', 'Hop needs a capital.', 'Has is the adjective.'], right: 0,
    why: 'What kind of fur? <b>Soft</b> is the adjective.', pay: 'Soft!',
    fix: T('Hop has soft fur.', ['soft'], TA, 'What kind of fur? <b>Soft</b>.') },
  mixed: [
    P('Which word fits?', S('The snowman lost ___ nose.'), ['it\'s', 'its', 'it'], 1, 'Whose nose: <b>its</b>.'),
    P('Which contraction fits?', S('___ go out now. (We will)'), ['We\'ll', 'We\'re', 'We\'ve'], 0, 'We will: <b>We\'ll</b>.'),
    P('Which pronoun fits?', S('Abba hugged ___. (Shmuli and Eli)'), ['they', 'them', 'their'], 1, 'After hugged: <b>them</b>.'),
    P('Which word is a noun?', S('The snow was deep.'), ['snow', 'was', 'deep'], 0, 'A thing: <b>snow</b>.')
  ],
  check: [
    T('Hop has two long ears.', ['two', 'long'], TA, 'How many: <b>two</b>. What kind: <b>long</b>.'),
    P(WK, S('Eli held a wet mitten.'), ['held', 'wet', 'mitten'], 1, 'What kind of mitten? <b>Wet</b>.'),
    B('Shmuli wore a green hat.', AB, 'What kind of hat? <b>Shmuli wore a green hat.</b>', ['grin'], { show: S('Shmuli wore a hat. (What color? Like grass.)') }),
    P(WN, S('The fat snowman smiled.'), ['snowman', 'fat', 'smiled'], 0, 'Fat snowman: <b>snowman</b>.'),
    W(RT, S('Abba made hot soup.'), ['Naftali', 'Hot. It tells what kind of soup.'], ['Avi', 'Soup. It is a food.'], 0, 'What kind of soup? <b>Hot</b>.', { c: ['Chaim', 'Made. Abba did it.'] }),
    So('Sort the words.', BINS, [['fluffy', 0], ['six', 0], ['wet', 0], ['snow', 1], ['plum', 1], ['coat', 1]], 'Adjectives: <b>fluffy, six, wet</b>. Nouns: <b>snow, plum, coat</b>.'),
    P('Which word tells how many?', S('Shmuli saw two brown bunnies.'), ['two', 'brown', 'saw'], 0, 'How many bunnies? <b>Two</b>.'),
    T('The big snowman had a red scarf.', ['big', 'red'], TA, 'What kind of snowman? <b>Big</b>. What kind of scarf? <b>Red</b>.'),
    P('Which adjective fits?', S('The ___ sun melted the snow.'), ['warm', 'cold', 'icy'], 0, 'A sun that melts snow: <b>warm</b>.'),
    B('Eli rolled three snowballs.', AB, 'How many snowballs? <b>Eli rolled three snowballs.</b>', ['tree'], { show: S('Eli rolled snowballs. (How many? One more than two.)') }),
    T('Abba gave them dry socks.', ['dry'], TA, 'What kind of socks? <b>Dry</b>.'),
    P(WN, S('Hop ate a sweet plum.'), ['plum', 'Hop', 'ate'], 0, 'Sweet plum: <b>plum</b>.')
  ],
  done: { say: 'I can find adjectives!', pic: '/pics/g1-snow-cover.webp', alt: 'Shmuli and Eli stand proudly beside a snowman with a black hat, carrot nose and red scarf while Hop peeks from a snowdrift',
    made: 'The snow note', home: 'Say three adjectives about your coat.' }
});
