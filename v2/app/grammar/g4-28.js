/* v2/app/grammar/g4-28.js: Grammar Level 4, Lesson 28: Comparing with more and most (GRAM.L04.27). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - Long adjectives do not take -er or -est. Use more for two things, most for three or more:
     careful, more careful, most careful.
   - Never both: not "more bigger", not "most tallest".
   Only words that take more and most and nothing else are used: careful, helpful, useful, famous, dangerous,
   important, exciting, interesting, beautiful, colorful, comfortable. Words that take both (quiet, narrow, simple,
   gentle, clever) are left out. Every item says how many things are compared (than = two; of all = three or more).
   Left out on purpose: less and least; good and bad (Lesson 29); adverbs with more (more quickly: Lesson 30).
   Builds on: Level 4, Lesson 27: -er and -est.
   Engine: gr-unit.js. Story: Book B4, The Map in Zeidy's Attic (the most important clue). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which one fits?';
var TW = 'Tap the 2 words that are wrong.';
var CB = 'Build it. Compare them.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g4-28', code: 'GRAM.L04.27',
  skill: 'I can compare with more and most.',
  builds: 'Level 4, Lesson 27: -er and -est',
  game: { game: 'switch-yard', skill: 'GRAM.L04.27' },
  alt: {},
  photos: [['/pics/core-c45-b4-ch3-microfilm.webp', 'The boys read a 1904 newspaper on microfilm'], ['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map'], ['/pics/core-c45-b4-ch5-box.webp', 'After Havdalah, Zeidy gives the box back to Yehuda']],
  hook: { label: 'More and most', title: 'Long words use <em>more</em> and <em>most</em>',
    pic: '/pics/core-c45-b4-ch3-microfilm.webp', alt: 'The boys read a 1904 newspaper on microfilm',
    pair: [{ text: 'The paper is <b>more interesting</b> than the book.' }, { text: 'The map is the <b>most interesting</b> of all.' }], point: '<b>Interesting</b> is long. No -er: use <b>more</b>. No -est: use <b>most</b>.',
    lines: ['The paper is <b>more interesting</b> than the book.', 'The map is the <b>most interesting</b> of all.', 'Today: more and most.'] },
  hookb: P(FIT, '<b>Of all the clues, the map is the ___.</b>', ['importantest', 'more important', 'most important'], 2, 'Of all, and a long word: <b>most important</b>.', { pay: 'Most important!' }),
  warm: [
    P('Which word fits?', '<b>The box is ___ than the key.</b>', ['big', 'bigger', 'biggest'], 1, 'Two things: <b>bigger</b>.'),
    T('Cody is tallest than Dovid, and Yehuda is the taller of all.', ['tallest', 'taller'], TW, 'Two boys: <b>taller than</b>. Of all: <b>the tallest</b>.')
  ],
  teach: [
    { label: 'two: more', title: 'Two things: <em>more</em> + the word.', text: 'Nosson is more careful than Cody.',
      steps: [['Two boys: <b>Nosson</b> and <b>Cody</b>.', [0, 5], 'hA'], ['<b>Careful</b> is long. Use <b>more careful</b>.', [2, 3], 'hB'], ['Not carefuller.', []]],
      end: 'Two things: more + a long word.' },
    { label: 'three: most', title: 'Three or more: <em>most</em> + the word.', text: 'Zeidy is the most famous man in town.',
      steps: [['<b>In town</b>: more than two people.', [6, 7], 'hA'], ['<b>Famous</b> is long. Use <b>most famous</b>.', [3, 4], 'hB'], ['Not famousest.', []]],
      end: 'Three or more: most + a long word.' },
    { label: 'never both', title: 'Never use <em>both</em>.', text: 'The map is bigger than the photo.',
      steps: [['<b>Bigger</b> has -er already.', [3], 'hA'], ['So no <b>more</b> before it.', []], ['Not more bigger. Just bigger.', []], ['Short word, like big or dark? Add -er or -est. Long word, like careful? Use more or most.', []]],
      end: 'Use -er or more, never both.' }
  ],
  we: [
    P(FIT, '<b>The map is ___ than the photo.</b>', ['more useful', 'usefuller', 'most useful'], 0, 'Two things, a long word: <b>more useful</b>.', { hint: 'How many things? Is it long?' }),
    T('The box is more older than the key, and the map is the most biggest.', ['more', 'most'], TW, 'Never both: <b>older</b>, <b>the biggest</b>.', { hint: 'Look for both at once.' }),
    B('The trip was more exciting than the game.', CB, 'Two things: <b>more exciting</b>.', ['most', 'excitinger'], { show: S('The trip was ___ ___ than the game. (exciting)'), hint: 'Two things, a long word.' }),
    W('Who is right?', '<b>Of all the rooms, the attic was ___.</b>', ['Tzvi Hirsch', 'the more dangerous'], ['Dovid', 'the most dangerous'], 1, 'Of all, a long word: <b>the most dangerous</b>.', { c: ['Avrumi', 'the dangerousest'], pay: 'Dovid got it!' })   /* LOOK-34: each answer over 14 letters, so the cards stack in rows (pv.js .who.long): 'dangerousest' alone spilled out of its card at 1366 and 390 */
  ],
  levels: ['Level 1: more or most?', 'Level 2: -er, or more?', 'Level 3: build it'],
  L1: [
    P(FIT, '<b>Yehuda is ___ than Cody.</b>', ['most helpful', 'more helpful', 'helpfuller'], 1, 'Two boys: <b>more helpful</b>.'),
    P(FIT, '<b>This is the ___ map of all.</b>', ['most colorful', 'more colorful', 'colorfulest'], 0, 'Of all: <b>most colorful</b>.'),
    P(FIT, '<b>The sofa is ___ than the chair.</b>', ['comfortabler', 'most comfortable', 'more comfortable'], 2, 'Two things: <b>more comfortable</b>.'),
    P(FIT, '<b>Of the three shuls, this one is the ___.</b>', ['more beautiful', 'beautifulest', 'most beautiful'], 2, 'Of the three: <b>most beautiful</b>.'),
    P(FIT, '<b>The second clue was ___ than the first.</b>', ['more important', 'most important', 'importanter'], 0, 'Two clues: <b>more important</b>.'),
    P(FIT, '<b>That was the ___ day of the trip.</b>', ['more exciting', 'most exciting', 'excitingest'], 1, 'Of the trip, all the days: <b>most exciting</b>.')
  ],
  L2: [
    P(FIT, '<b>The attic is ___ than the hall.</b>', ['darker', 'more dark', 'more darker'], 0, 'Dark is short: <b>darker</b>.'),
    T('The map is the most oldest page, and the box is more heavier.', ['most', 'more'], TW, 'Never both: <b>the oldest</b>, <b>heavier</b>.'),
    P(FIT, '<b>The letter is ___ than the map.</b>', ['more interesting', 'interestinger', 'more interestinger'], 0, 'A long word: <b>more interesting</b>.'),
    P(FIT, '<b>This is the ___ key of all.</b>', ['most small', 'smallest', 'most smallest'], 1, 'Small is short: <b>smallest</b>.'),
    T('Nosson was more braver than Cody, and Dovid was the most fastest.', ['more', 'most'], TW, 'Never both: <b>braver</b>, <b>the fastest</b>.'),
    P(FIT, '<b>The river is ___ than the pond.</b>', ['more dangerous', 'dangerouser', 'most dangerous'], 0, 'Two things, a long word: <b>more dangerous</b>.')
  ],
  L3: [
    B('This clue is more useful than that one.', CB, 'Two clues: <b>more useful</b>.', ['most', 'usefuller'], { show: S('This clue is ___ ___ than that one. (useful)') }),
    B('Zeidy is the most helpful man of all.', CB, 'Of all: <b>most helpful</b>.', ['more'], { show: S('Zeidy is the ___ ___ man of all. (helpful)') }),
    B('The box is older than the key.', CB, 'Old is short: <b>older</b>.', ['more'], { show: S('The box is ___ than the key. (old)') }),
    B('That was the most exciting part of all.', CB, 'Of all: <b>most exciting</b>.', ['more'], { show: S('That was the ___ ___ part of all. (exciting)') }),
    B('The map is more colorful than the letter.', CB, 'Two things: <b>more colorful</b>.', ['most'], { show: S('The map is ___ ___ than the letter. (colorful)') }),
    B('Yehuda is the tallest of all.', CB, 'Tall is short: <b>tallest</b>.', ['most'], { show: S('Yehuda is the ___ of all. (tall)') })
  ],
  big: { label: 'Fix the clue chart', pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    lines: ['<b>Yehuda\'s clue chart:</b>', 'The map is the most importantest clue. The key is smaller than the photo. The newspaper is more older than the letter. The star is the beautifulest mark.'],
    steps: [
      T('The map is the most importantest clue. The key is smaller than the photo. The newspaper is more older than the letter. The star is the beautifulest mark.', ['importantest', 'more', 'beautifulest'], 'Tap the 3 words that are wrong.', '<b>Most important</b>: no -est. <b>Older</b>: no more. <b>Most beautiful</b>. <b>Smaller</b> is right.', { pay: 'All three!' }),
      B('The map is the most important clue.', 'Fix it. Most, no -est.', 'A long word: <b>most important</b>.', ['importantest'], { from: 'The map is the most importantest clue.', to: 'The map is the most important clue.' }),
      B('The newspaper is older than the letter.', 'Fix it. Old is short.', 'Never both: <b>older</b>.', ['more'], { from: 'The newspaper is more older than the letter.', to: 'The newspaper is older than the letter.' }),
      B('The star is the most beautiful mark.', 'Fix it. Beautiful is long.', 'A long word: <b>most beautiful</b>.', ['beautifulest'], { from: 'The star is the beautifulest mark.', to: 'The star is the most beautiful mark.' }),
      B('The key is smaller than the photo.', 'Build the line that was right.', 'Small is short: <b>smaller</b>.', ['more'], { to: 'The key is smaller than the photo.' })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>Zeidy is more wiser than Abba.</b>',
    opts: ['Wiser has -er already. Drop more.', 'It should be most wiser.', 'Nothing is wrong with it.'], right: 0,
    why: 'Never both: <b>Zeidy is wiser than Abba.</b>', pay: 'Just wiser!',
    fix: B('Zeidy is wiser than Abba.', 'Fix it. Build it.', 'Never both: <b>wiser</b>.', ['more']) },
  mixed: [
    P('Which word fits?', '<b>Of the three boxes, this one is the ___.</b>', ['old', 'older', 'oldest'], 2, 'Three boxes: <b>oldest</b>.'),
    P('Which one is in the right order?', '', ['a small old key', 'an old small key', 'an old tiny key'], 0, 'Size, then age: <b>a small old key</b>.'),
    P('Which word is the adjective?', '<b>The attic was dusty.</b>', ['attic', 'dusty', 'was'], 1, '<b>Dusty</b> tells about the attic.')
  ],
  check: [
    P(FIT, '<b>Dovid is ___ than Avrumi.</b>', ['most careful', 'carefuller', 'more careful'], 2, 'Two boys, a long word: <b>more careful</b>.'),
    T('The key was the most smallest clue, and the map was more bigger.', ['most', 'more'], TW, 'Never both: <b>smallest</b>, <b>bigger</b>.'),
    B('This is the most famous map of all.', CB, 'Of all: <b>most famous</b>.', ['more', 'famousest'], { show: S('This is the ___ ___ map of all. (famous)') }),
    P(FIT, '<b>The hall is ___ than the attic.</b>', ['more cold', 'colder', 'more colder'], 1, 'Cold is short: <b>colder</b>.'),
    W('Who is right?', '<b>The photo is ___ than the letter.</b>', ['Avrumi', 'most interesting'], ['Binyamin', 'interestinger'], 2, 'Two things, a long word: <b>more interesting</b>.', { c: ['Yehuda', 'more interesting'] }),
    P(FIT, '<b>Of all the boys, Nosson is the ___.</b>', ['more helpful', 'most helpful', 'helpfullest'], 1, 'Of all: <b>most helpful</b>.'),
    T('The cellar is more darker than the attic, and it is the most coldest room.', ['more', 'most'], TW, 'Never both: <b>darker</b>, <b>the coldest</b>.'),
    P(FIT, '<b>This chair is the ___ of the three.</b>', ['comfortablest', 'more comfortable', 'most comfortable'], 2, 'Of the three: <b>most comfortable</b>.'),
    B('The map is more useful than the photo.', CB, 'Two things: <b>more useful</b>.', ['most', 'usefuller'], { show: S('The map is ___ ___ than the photo. (useful)') }),
    P(FIT, '<b>The second trip was ___ than the first.</b>', ['most exciting', 'more exciting', 'excitinger'], 1, 'Two trips: <b>more exciting</b>.'),
    W('Who is right?', '<b>Yehuda is the ___ boy of all.</b>', ['Tzvi Hirsch', 'tallest'], ['Avrumi', 'most tallest'], 0, 'Tall is short: <b>tallest</b>. Never both.', { c: ['Dovid', 'most tall'] }),
    P(FIT, '<b>Of all the clues, the key is the ___.</b>', ['most useful', 'more useful', 'usefullest'], 0, 'Of all: <b>most useful</b>.')
  ],
  done: { say: 'I can compare with more and most!', pic: '/pics/core-c45-b4-ch5-box.webp', alt: 'After Havdalah, Zeidy gives the box back to Yehuda',
    made: 'Yehuda\'s clue chart, fixed', home: 'Say which chore is the most helpful at home.' }
});
