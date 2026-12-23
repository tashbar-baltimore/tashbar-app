/* v2/app/grammar/g4-26.js: Grammar Level 4, Lesson 26: Order of adjectives (GRAM.L04.25). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - Two adjectives before a noun go in this order: how many, what you think, size, age, color (two nice big old red boxes).
   - Level 4 uses two at a time: two old maps, a big red box, a nice blue cap, a small old key, three red stars.
   Every pair here is one people say only one way (a big old map, never an old big map); pairs that sound right
   both ways (a little old man / an old little man; a sad long story) are left out. "What you think" words
   are nice, good, fine, strange only. Numbers first always (two old maps).
   Left out on purpose: three or more adjectives in a row; shape, material and purpose (a round wooden table).
   Builds on: Level 4, Lesson 25: adjectives.
   Engine: gr-unit.js. Story: Book B4, The Map in Zeidy's Attic (the box, the map, the key). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var RO = 'Which one is in the right order?';
var TW = 'Tap the 2 words in the wrong order.';
var OB = 'Build it. Put the adjectives in order.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-26', code: 'GRAM.L04.25',
  skill: 'I can put two adjectives in order.',
  builds: 'Level 4, Lesson 25: adjectives',
  game: { game: 'switch-yard', skill: 'GRAM.L04.25' },
  alt: {},
  photos: [['/pics/core-c45-b4-cover.webp', 'In the attic, Yehuda points to the star on the old map as Zeidy thinks'], ['/pics/core-c45-b4-ch5-box.webp', 'After Havdalah, Zeidy gives the box back to Yehuda'], ['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map']],
  hook: { label: 'Which comes first?', title: 'Two adjectives: <em>which comes first?</em>',
    pic: '/pics/core-c45-b4-cover.webp', alt: 'In the attic, Yehuda points to the star on the old map as Zeidy thinks',
    pair: [{ text: 'a <b>big old</b> map' }, { text: 'an <b>old big</b> map' }], point: 'Only <b>a big old map</b> sounds right. Size comes before age.',
    lines: ['Yehuda found <b>a big old map</b>.', 'Not an old big map.', 'Today: the order of adjectives.'] },
  hookb: P(RO, '', ['a red big box', 'a big red box', 'a red small box'], 1, 'Size, then color: <b>a big red box</b>.', { pay: 'Big red box!' }),
  warm: [
    T('Zeidy has a warm, kind smile.', ['warm', 'kind'], 'Tap the 2 adjectives. They tell what kind of smile.', '<b>Warm</b> and <b>kind</b> tell about the smile.'),
    P('Which word is the adjective?', '<b>The attic was dusty.</b>', ['attic', 'was', 'dusty'], 2, '<b>Dusty</b> tells about the attic.')
  ],
  teach: [
    { label: 'the order', title: 'The order of <em>adjectives</em>', text: 'Two nice big old red boxes.',
      steps: [['<b>Two</b>: how many. It comes first.', [0], 'hA'], ['<b>Nice</b>: what you think. <b>Big</b>: size.', [1, 2], 'hB'], ['<b>Old</b>: age. <b>Red</b>: color, last.', [3, 4], 'hD']],
      end: 'How many, what you think, size, age, color.' },
    { label: 'size first', title: '<em>Size</em> before age and color.', text: 'Yehuda found a small old key.',
      steps: [['<b>Small</b> is size. <b>Old</b> is age.', [3, 4], 'hA'], ['Size first: a small old key.', [3], 'hB'], ['An old small key sounds wrong.', []]],
      end: 'Size comes before age and color.' },
    { label: 'number first', title: '<em>How many</em> always comes first.', text: 'Zeidy kept two old maps.',
      steps: [['<b>Two</b>: how many.', [2], 'hA'], ['<b>Old</b>: age. It comes after.', [3], 'hB'], ['Say the number first.', []]],
      end: 'A number always comes first.' }
  ],
  we: [
    P(RO, '', ['an old small key', 'an old tiny key', 'a small old key'], 2, 'Size, then age: <b>a small old key</b>.', { hint: 'Size comes before age.' }),
    T('Nosson found a gold tiny coin.', ['gold', 'tiny'], TW, 'Size, then color: <b>a tiny gold coin</b>.', { hint: 'Which is size? Which is color?' }),
    B('Zeidy has two old photos.', OB, 'How many first: <b>two old photos</b>.', [], { show: S('Zeidy has ___ ___ photos. (old, two)'), hint: 'The number comes first.' }),
    W('Who is right?', '<b>Yehuda wore a ___ cap.</b>', ['Tzvi Hirsch', 'blue nice'], ['Binyamin', 'nice blue'], 1, 'What you think, then color: <b>a nice blue cap</b>.', { c: ['Avrumi', 'blue new'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: pick the right order', 'Level 2: find the swap', 'Level 3: build it'],
  L1: [
    P(RO, '<b>Yehuda carried ___ box down the stairs.</b>', ['a big brown', 'a brown big', 'an old big'], 0, 'Size, then color: <b>a big brown box</b>.'),
    P(RO, '<b>Zeidy spread ___ maps on the table.</b>', ['old two', 'two old', 'big two'], 1, 'How many first: <b>two old maps</b>.'),
    P(RO, '<b>We walked past ___ shul.</b>', ['a gray tall', 'a new tall', 'a tall gray'], 2, 'Size, then color: <b>a tall gray shul</b>.'),
    P(RO, '<b>Avrumi wore ___ coat to shul.</b>', ['a nice new', 'a new nice', 'a black nice'], 0, 'What you think, then age: <b>a nice new coat</b>.'),
    P(RO, '<b>The map had ___ stars on it.</b>', ['red three', 'three red', 'big three'], 1, 'How many first: <b>three red stars</b>.'),
    P(RO, '<b>Tzvi Hirsch found ___ rope in the attic.</b>', ['an old long', 'a brown long', 'a long old'], 2, 'Size, then age: <b>a long old rope</b>.')
  ],
  L2: [
    T('Zeidy opened an old big trunk.', ['old', 'big'], TW, 'Size, then age: <b>a big old trunk</b>.'),
    P(RO, '<b>Zeidy met ___ friend at the door.</b>', ['a good old', 'an old good', 'a young kind'], 0, 'What you think, then age: <b>a good old friend</b>.'),
    T('We saw white two gulls.', ['white', 'two'], TW, 'How many first: <b>two white gulls</b>.'),
    P(RO, '<b>We saw ___ cat on the step.</b>', ['a black small', 'a small black', 'a young small'], 1, 'Size, then color: <b>a small black cat</b>.'),
    T('Avrumi drew a red strange star.', ['red', 'strange'], TW, 'What you think, then color: <b>a strange red star</b>.'),
    P(RO, '<b>Binyamin bought ___ pens.</b>', ['new four', 'blue four', 'four new'], 2, 'How many first: <b>four new pens</b>.')
  ],
  L3: [
    B('Yehuda held a big red box.', OB, 'Size, then color: <b>big red</b>.', [], { show: S('Yehuda held a ___ ___ box. (red, big)') }),
    B('Zeidy found three old coins.', OB, 'How many first: <b>three old</b>.', [], { show: S('Zeidy found ___ ___ coins. (old, three)') }),
    B('The boys climbed a tall old ladder.', OB, 'Size, then age: <b>tall old</b>.', [], { show: S('The boys climbed a ___ ___ ladder. (old, tall)') }),
    B('Dovid wore a nice blue coat.', OB, 'What you think, then color: <b>nice blue</b>.', [], { show: S('Dovid wore a ___ ___ coat. (blue, nice)') }),
    B('We read two long letters.', OB, 'How many first: <b>two long</b>.', [], { show: S('We read ___ ___ letters. (long, two)') }),
    B('The key had a small gold ring.', OB, 'Size, then color: <b>small gold</b>.', [], { show: S('The key had a ___ ___ ring. (gold, small)') })
  ],
  big: { label: 'Fix the attic list', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives the box back to Yehuda',
    lines: ['<b>Yehuda\'s list of what was in the box:</b>', 'an old small key, brown two letters, a red big star, a nice white candle'],
    steps: [
      T('an old small key, brown two letters, a red big star, a nice white candle', ['old', 'small', 'brown', 'two', 'red', 'big'], 'Tap the 6 words in the wrong order.', '<b>a small old key</b>, <b>two brown letters</b>, <b>a big red star</b>. <b>A nice white candle</b> is right.', { pay: 'All six!' }),
      B('A small old key', 'Fix it. Size first.', 'Size, then age: <b>a small old key</b>.', [], { from: 'an old small key', to: 'A small old key' }),
      B('Two brown letters', 'Fix it. How many first.', 'How many first: <b>two brown letters</b>.', [], { from: 'brown two letters', to: 'Two brown letters' }),
      B('A big red star', 'Fix it. Size first.', 'Size, then color: <b>a big red star</b>.', [], { from: 'a red big star', to: 'A big red star' }),
      B('A nice white candle', 'Build the line that was right.', 'What you think, then color: <b>a nice white candle</b>.', [], { to: 'A nice white candle' })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>We found a blue big box.</b>',
    opts: ['Size comes before color: a big blue box.', 'Color comes first: it was right.', 'It should be a box big blue.'], right: 0,
    why: 'Size, then color: <b>We found a big blue box.</b>', pay: 'Big blue!',
    fix: B('We found a big blue box.', 'Fix it. Build it.', 'Size, then color: <b>big blue</b>.', []) },
  mixed: [
    P('Which word is the adjective?', '<b>Zeidy told a funny story.</b>', ['told', 'funny', 'story'], 1, '<b>Funny</b> tells what kind of story.'),
    P('Which word fits?', '<b>The boys packed ___ bags.</b> (the boys own the bags)', ['there', 'their', 'they\'re'], 1, 'They own them: <b>their</b> bags.'),
    P('Which verb fits?', '<b>He ___ at the old map.</b>', ['look', 'looking', 'looks'], 2, '<b>He</b>: add -s. <b>He looks</b>.')
  ],
  check: [
    P(RO, '<b>The key was in ___ box.</b>', ['a green small', 'a small green', 'an old small'], 1, 'Size, then color: <b>a small green box</b>.'),
    T('Zeidy kept old three photos.', ['old', 'three'], TW, 'How many first: <b>three old photos</b>.'),
    B('Yehuda found a tiny gold key.', OB, 'Size, then color: <b>tiny gold</b>.', [], { show: S('Yehuda found a ___ ___ key. (gold, tiny)') }),
    P(RO, '<b>Zeidy wound ___ clock.</b>', ['a fine old', 'an old fine', 'a brown fine'], 0, 'What you think, then age: <b>a fine old clock</b>.'),
    W('Who is right?', '<b>We saw ___ ships on the map.</b>', ['Avrumi', 'big two'], ['Binyamin', 'old two'], 2, 'How many first: <b>two big ships</b>.', { c: ['Yehuda', 'two big'] }),
    P(RO, '<b>We set out ___ candles.</b>', ['white five', 'tall five', 'five white'], 2, 'How many first: <b>five white candles</b>.'),
    T('The boys read a new strange note.', ['new', 'strange'], TW, 'What you think, then age: <b>a strange new note</b>.'),
    P(RO, '<b>Reb Shimon hung up ___ coat.</b>', ['a long black', 'a black long', 'a new long'], 0, 'Size, then color: <b>a long black coat</b>.'),
    B('Dovid has two new books.', OB, 'How many first: <b>two new</b>.', [], { show: S('Dovid has ___ ___ books. (new, two)') }),
    P(RO, '<b>The map lay on ___ desk.</b>', ['an old huge', 'a huge old', 'a brown huge'], 1, 'Size, then age: <b>a huge old desk</b>.'),
    W('Who is right?', '<b>Zeidy has a ___ hat.</b>', ['Tzvi Hirsch', 'nice black'], ['Avrumi', 'black nice'], 0, 'What you think, then color: <b>a nice black hat</b>.', { c: ['Dovid', 'black new'] }),
    P(RO, '<b>The attic had ___ boxes.</b>', ['brown six', 'six brown', 'small six'], 1, 'How many first: <b>six brown boxes</b>.')
  ],
  done: { say: 'I can put two adjectives in order!', pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    made: 'Yehuda\'s list, fixed', home: 'Name three things at home with two adjectives each.' }
});
