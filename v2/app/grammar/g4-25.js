/* v2/app/grammar/g4-25.js: Grammar Level 4, Lesson 25: Adjectives (GRAM.L04.24). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - An adjective describes a noun. Most tell what kind (cold, old, tall); numbers tell how many (two, three).
   - It often comes right before the noun (a cold wind), or after is or was (The wave was huge).
   - Taps ask "Tap every word that tells about a noun", never "every adjective", so a, an, the are never in question.
   Left out on purpose: a, an, the (some books call them adjectives); this, that (which one); words that are nouns
   used to describe (fog bell, life vest, stone wall), -ing words before a noun (a blinking light), and every, some.
   No tap sentence holds one of these, so every tap has one set of right words.
   Builds on: Level 4, Lesson 17: linking verbs (The sea was calm).
   Engine: gr-unit.js. Story: Book B5, The Lighthouse (the storm and the rescue, told with describing words). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var DESC = 'Tap every word that tells about a noun.';
var WADJ = 'Which word is the adjective?';
var AB = 'Build it. Adjective before the noun.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-25', code: 'GRAM.L04.24',
  skill: 'I can find and use adjectives.',
  builds: 'Level 4, Lesson 17: linking verbs',
  game: { game: 'switch-yard', skill: 'GRAM.L04.24' },
  alt: {},
  photos: [['/pics/core-c45-b5-ch5.webp', 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch'], ['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio'], ['/pics/core-c45-b5-ch4.webp', 'The Shabbos meal and zemiros in the lighthouse']],
  hook: { label: 'Describing words', title: 'Words that <em>paint the picture</em>',
    pic: '/pics/core-c45-b5-ch5.webp', alt: 'Reb Shimon climbs to the lantern room with a flashlight; the boys watch',
    pair: [{ text: 'He climbed the stairs.' }, { text: 'He climbed the <b>steep</b>, <b>dark</b> stairs.' }], point: '<b>Steep</b> and <b>dark</b> tell about the stairs. They are <b>adjectives</b>.',
    lines: ['He climbed the stairs.', 'He climbed the <b>steep</b>, <b>dark</b> stairs.', 'Today: adjectives.'] },
  hookb: T('He climbed the steep, dark stairs.', ['steep', 'dark'], DESC, '<b>Steep</b> and <b>dark</b> tell about the stairs.', { pay: 'Steep and dark!' }),
  warm: [
    P('What does the verb do here?', '<b>The sea was calm.</b>', ['It links.', 'It helps an -ing verb.', 'It is an action.'], 0, '<b>Was</b> links the sea to calm.', { keep: true }),
    P('Which word fits?', '<b>The boys rowed ___ boat.</b> (the boys own the boat)', ['there', 'their', 'they\'re'], 1, 'They own it: <b>their</b> boat.')
  ],
  teach: [
    { label: 'what kind', title: 'Adjectives tell <em>what kind</em>.', text: 'A cold wind hit the old boat.',
      steps: [['<b>Cold</b> tells what kind of wind.', [1, 2], 'hA'], ['<b>Old</b> tells what kind of boat.', [5, 6], 'hB'], ['An adjective tells about a noun.', []]],
      end: 'An adjective describes a noun.' },
    { label: 'how many', title: 'Some tell <em>how many</em>.', text: 'Two boys saw three gulls.',
      steps: [['<b>Two</b> tells how many boys.', [0, 1], 'hA'], ['<b>Three</b> tells how many gulls.', [3, 4], 'hB'], ['A number before a noun is an adjective.', []]],
      end: 'Numbers tell how many.' },
    { label: 'after was', title: 'Some come <em>after is or was</em>.', text: 'The wave was huge.',
      steps: [['<b>Huge</b> tells about the <b>wave</b>.', [1, 3], 'hA'], ['<b>Was</b> links them, like Lesson 17.', [2], 'hB'], ['Look before the noun, and after is or was.', []]],
      end: 'Look before the noun, and after is or was.' }
  ],
  we: [
    P(WADJ, '<b>Cody pulled a heavy net.</b>', ['pulled', 'heavy', 'net'], 1, '<b>Heavy</b> tells what kind of net.', { hint: 'Which word tells about the net?' }),
    T('The tall boy found a red shell.', ['tall', 'red'], DESC, '<b>Tall</b> boy. <b>Red</b> shell.', { hint: 'Find the nouns first.' }),
    So('Sort the words.', ['What kind', 'How many', 'Not an adjective'], [['wet', 0], ['two', 1], ['ran', 2], ['tall', 0], ['five', 1], ['boat', 2]], 'What kind: <b>wet, tall</b>. How many: <b>two, five</b>. <b>Ran</b> is a verb; <b>boat</b> is a noun.'),
    W('Who is right?', '<b>The night was stormy.</b> Which word is the adjective?', ['Yehuda', 'night'], ['Tzvi Hirsch', 'stormy'], 1, '<b>Stormy</b> tells about the night. <b>Was</b> links them.', { c: ['Avrumi', 'was'], pay: 'Tzvi Hirsch got it!' })
  ],
  levels: ['Level 1: find the adjective', 'Level 2: before the noun, or after was', 'Level 3: build it'],
  L1: [
    P(WADJ, '<b>The boys ate warm soup.</b>', ['warm', 'ate', 'soup'], 0, '<b>Warm</b> tells what kind of soup.'),
    T('A big gull sat on a wet rock.', ['big', 'wet'], DESC, '<b>Big</b> gull. <b>Wet</b> rock.'),
    P(WADJ, '<b>Reb Shimon lit four candles.</b>', ['lit', 'candles', 'four'], 2, '<b>Four</b> tells how many candles.'),
    T('Three boys climbed the narrow stairs.', ['Three', 'narrow'], DESC, '<b>Three</b> boys. <b>Narrow</b> stairs.'),
    P(WADJ, '<b>We saw a small boat.</b>', ['saw', 'small', 'boat'], 1, '<b>Small</b> tells what kind of boat.'),
    T('The brave captain held a long rope.', ['brave', 'long'], DESC, '<b>Brave</b> captain. <b>Long</b> rope.')
  ],
  L2: [
    P(WADJ, '<b>The water was cold.</b>', ['water', 'was', 'cold'], 2, '<b>Cold</b> tells about the water. <b>Was</b> links them.'),
    T('The night was dark, and the boys were tired.', ['dark', 'tired'], DESC, '<b>Dark</b> tells about the night. <b>Tired</b> tells about the boys.'),
    P(WADJ, '<b>The lamp is bright.</b>', ['bright', 'lamp', 'is'], 0, '<b>Bright</b> tells about the lamp.'),
    T('The old keeper was kind and calm.', ['old', 'kind', 'calm'], DESC, '<b>Old</b> keeper. He was <b>kind</b> and <b>calm</b>.'),
    P(WADJ, '<b>The rocks were sharp.</b>', ['rocks', 'were', 'sharp'], 2, '<b>Sharp</b> tells about the rocks.'),
    T('Two gulls flew over the gray, rough sea.', ['Two', 'gray', 'rough'], DESC, '<b>Two</b> gulls. The <b>gray</b>, <b>rough</b> sea.')
  ],
  L3: [
    B('A cold wind blew.', AB, '<b>Cold</b> wind: the adjective comes first.', ['coldly'], { show: S('A ___ ___ blew. (wind, cold)') }),
    B('Cody found a tiny crab.', AB, '<b>Tiny</b> crab.', ['tinier'], { show: S('Cody found a ___ ___. (crab, tiny)') }),
    B('The boys saw two ships.', AB, '<b>Two</b> ships: how many.', ['second'], { show: S('The boys saw ___ ___. (ships, two)') }),
    B('We climbed a steep hill.', AB, '<b>Steep</b> hill.', ['steeply'], { show: S('We climbed a ___ ___. (hill, steep)') }),
    B('Reb Shimon has a kind smile.', AB, '<b>Kind</b> smile.', ['kindly'], { show: S('Reb Shimon has a ___ ___. (smile, kind)') }),
    B('The brave boys rowed home.', AB, '<b>Brave</b> boys.', ['bravely'], { show: S('The ___ ___ rowed home. (boys, brave)') })
  ],
  big: { label: 'Paint the rescue', pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    lines: ['<b>Nosson\'s story, before:</b>', 'The waves hit the boat. Reb Shimon held the radio. The boys were scared.'],
    steps: [
      B('The huge waves hit the small boat.', 'Build it. Add huge and small.', '<b>Huge</b> waves, <b>small</b> boat: before each noun.', ['hugely'], { from: 'The waves hit the boat.', to: 'The huge waves hit the small boat.', alt: ['The small waves hit the huge boat.'] }),
      B('Reb Shimon held the old radio.', 'Build it. Add old.', '<b>Old</b> radio.', ['older'], { from: 'Reb Shimon held the radio.', to: 'Reb Shimon held the old radio.' }),
      B('The boys were cold and scared.', 'Build it. Add cold after were.', 'After <b>were</b>: <b>cold</b> and scared.', ['coldly'], { from: 'The boys were scared.', to: 'The boys were cold and scared.', alt: ['The boys were scared and cold.'] }),
      T('The huge waves hit the small boat. Reb Shimon held the old radio. The boys were cold and scared.', ['huge', 'small', 'old', 'cold', 'scared'], 'Tap all 5 adjectives now.', '<b>Huge</b> waves, <b>small</b> boat, <b>old</b> radio. The boys were <b>cold</b> and <b>scared</b>.', { pay: 'All five!' }),
      B('The dark sky was gray.', 'Add an end with two adjectives.', '<b>Dark</b> sky, and it <b>was gray</b>.', ['darkly'], { to: '*', alt: ['The gray sky was dark.'], show: S('The ___ sky was ___. (dark, gray)') })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda tapped these. What went wrong?', wrote: 'Yehuda tapped the adjectives in <b>The tall boy ran fast.</b> He tapped: <b>tall, ran</b>.',
    opts: ['Ran is a verb. Only tall tells about a noun.', 'He should tap boy too.', 'Nothing is wrong with it.'], right: 0,
    why: '<b>Tall</b> tells about the boy. <b>Ran</b> is what he did: a verb. <b>Fast</b> tells how he ran, not about a noun.', pay: 'Just tall!',
    fix: T('The tall boy saw a green light.', ['tall', 'green'], DESC, '<b>Tall</b> boy. <b>Green</b> light.') },
  mixed: [
    P('Which word fits?', '<b>___ rowing home now.</b>', ['Their', 'There', 'They\'re'], 2, 'They are rowing: <b>They\'re</b>.'),
    P('Which word fits?', '<b>The gull flapped ___ wings.</b> (the gull has two wings)', ['it\'s', 'its', 'their'], 1, 'The gull owns them: <b>its</b> wings.'),
    P('Which verb fits?', '<b>They ___ zemiros.</b>', ['sings', 'sing', 'singing'], 1, '<b>They</b>: no -s. <b>They sing</b>.')
  ],
  check: [
    P(WADJ, '<b>Dovid wore a warm coat.</b>', ['wore', 'warm', 'coat'], 1, '<b>Warm</b> tells what kind of coat.'),
    T('The young boy found a shiny shell.', ['young', 'shiny'], DESC, '<b>Young</b> boy. <b>Shiny</b> shell.'),
    B('We saw a bright star.', AB, '<b>Bright</b> star.', ['brightly'], { show: S('We saw a ___ ___. (star, bright)') }),
    P(WADJ, '<b>The fog was thick.</b>', ['fog', 'thick', 'was'], 1, '<b>Thick</b> tells about the fog.'),
    W('Who is right?', '<b>Five gulls sat on the dock.</b> Which word is the adjective?', ['Avrumi', 'sat'], ['Binyamin', 'gulls'], 2, '<b>Five</b> tells how many gulls.', { c: ['Yehuda', 'Five'] }),
    T('The tired crew ate hot soup.', ['tired', 'hot'], DESC, '<b>Tired</b> crew. <b>Hot</b> soup.'),
    P(WADJ, '<b>The boat was fast.</b>', ['fast', 'boat', 'was'], 0, '<b>Fast</b> tells about the boat.'),
    B('The boys rowed a heavy boat.', AB, '<b>Heavy</b> boat.', ['heavily'], { show: S('The boys rowed a ___ ___. (boat, heavy)') }),
    T('Two men walked on the long, wet dock.', ['Two', 'long', 'wet'], DESC, '<b>Two</b> men. The <b>long</b>, <b>wet</b> dock.'),
    P(WADJ, '<b>Avrumi caught six crabs.</b>', ['caught', 'six', 'crabs'], 1, '<b>Six</b> tells how many crabs.'),
    W('Who is right?', '<b>The keeper was wise.</b> Which word is the adjective?', ['Tzvi Hirsch', 'wise'], ['Avrumi', 'keeper'], 0, '<b>Wise</b> tells about the keeper.', { c: ['Dovid', 'was'] }),
    P(WADJ, '<b>Cody tied a strong knot.</b>', ['tied', 'knot', 'strong'], 2, '<b>Strong</b> tells what kind of knot.')
  ],
  done: { say: 'I can find and use adjectives!', pic: '/pics/core-c45-b5-ch4.webp', alt: 'The Shabbos meal and zemiros in the lighthouse',
    made: 'The rescue story, painted', home: 'Tell about your supper with three adjectives.' }
});
