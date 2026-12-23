/* v2/app/grammar/g5-45.js: Grammar Level 5, Lesson 45: Punctuating poetry (MECH.L05.09). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 56. Our own poem lines (her rule).
   Story: Book B4, The Map in Zeidy's Attic: the boys write a poem for Zeidy about the map.
   The rules taught (one point a screen):
   - In our poems, each line starts with a capital, even when the sentence goes on.
   - End marks and commas go where the sentence ends or pauses, as in a story: a sentence that ends at a line gets its end mark there.
   - A title has a capital on the first word, the last word and the big words; small words (a, and, the, in, on, of, for) stay small.
   Break cases kept out: poets who skip capitals (every ask says "our poem"); titles whose only change is a long preposition (under,
   about: style books differ) or All Caps Every Word (a real style): never a choice; a line that could end with . or ! (excited lines):
   every end-mark pick offers only one mark that fits; two sentences joined by a comma across a line (a run-on) are never right.
   Two-right test: each line pick changes one thing per wrong choice (a capital, a mark); tworight.js run.
   Who's right?: Binyamin right in Together, Tzvi Hirsch in the big step, Yehuda in the check (plan grammar-3L4-G5C-PLAN.md).
   Builds on: Level 5, Lesson 36: quotation marks in dialogue. Engine: gr-unit.js. No word-tile builds (lines break inside a sentence). */
var T = GR.tap, P = GR.pick, W = GR.who;
var WRL = 'Which lines are written right?', TITLE = 'Which title is written right?', FIT = 'Which word fits?', FIXQ = 'Fix it. Which one is right?',
  END = 'Which mark ends the line?', CAP3 = 'It is a title. Tap the 3 words that need a capital.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (t) { return '<p class="spsent">Fix it: <b>' + t + '</b></p>'; };
GRU({
  id: 'gr-g5-45', code: 'MECH.L05.09', shufPicks: true,
  skill: 'I can punctuate a poem.',
  builds: 'Level 5, Lesson 36: quotation marks in dialogue',
  game: { game: 'case', skill: 'MECH.L05.09' },
  photos: [['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map'], ['/pics/core-c45-b4-ch6-tape.webp', 'Taping the key back under the box in the attic']],
  hook: { label: 'A poem', title: 'Capitals and marks in a poem',
    pic: '/pics/core-c45-b4-cover.webp', alt: 'Book B4 cover, The Map in Zeidy\'s Attic',
    pair: [{ text: 'up in the attic quiet and cold<br>we found a map wrinkled and old' }, { text: '<b>Up</b> in the <b>attic,</b> quiet and <b>cold,</b><br><b>We</b> found a <b>map,</b> wrinkled and <b>old.</b>' }],
    point: 'In our poems, each line starts with a capital. Marks go where the sentence pauses or ends.',
    lines: ['Up in the attic, quiet and cold,', 'We found a map, wrinkled and old.'] },
  hookb: P('Which line starts our poem right?', '', ['Up in the attic, quiet and cold,', 'up in the attic, quiet and cold,', 'up in the Attic, quiet and cold,'], 0, 'A line of our poem starts with a capital: <b>Up</b>.', { pay: 'You got it!' }),
  warm: [
    P(FIT, S('___ a map!'), ['It\'s', 'Its', 'Itis'], 0, 'It is a map: <b>It\'s</b>.'),
    P(FIT, S('The boys lost ___ way.'), ['their', 'there', 'they\'re'], 0, 'Who owns the way: <b>their</b>.')
  ],
  teach: [
    { label: 'capitals', title: 'A capital on every line', text: 'Up in the attic, quiet and cold,',
      steps: [['Each line of our poem starts with a capital: <b>Up</b>.', [0], 'hA']],
      end: 'The next line starts with a capital too, even when the sentence goes on: We found a map.' },
    { label: 'marks', title: 'Marks go where the sentence pauses', text: 'We found a map, wrinkled and old.',
      steps: [['A pause: a comma.', [4], 'hA'], ['The sentence ends here: a period.', [8], 'hB']],
      end: 'Marks in a poem work like marks in a story.' },
    { label: 'a title', title: 'Capitals in a title', text: 'Snow on the Attic Roof',
      steps: [['Capitals on the first word, the last word and the big words.', [0, 3, 4], 'hA'], ['Small words like on and the stay small.', [1, 2], 'hB']],
      end: 'Small words: a, and, the, in, on, of, for.' }
  ],
  we: [
    P(TITLE, '', ['The Map in the Attic', 'The map in the attic', 'the Map in the Attic'], 0, 'First, last and big words: <b>The Map in the Attic</b>.', { hint: 'Which words are big?' }),
    P(WRL, '', ['Down came the snow, soft and white,<br>And covered the roof all night.', 'Down came the snow, soft and white,<br>and covered the roof all night.', 'Down came the snow. Soft and white,<br>And covered the roof all night.'], 0, 'A capital on each line; a period only at the end.', { hint: 'Look at the start of each line.' }),
    T('snow on the attic roof', ['snow', 'attic', 'roof'], CAP3, 'First, last and big words: <b>Snow</b>, <b>Attic</b>, <b>Roof</b>.', { hint: 'On and the stay small.' }),
    W('Who is right?', 'Which line goes under <b>We climbed the stairs,</b>?', ['Avrumi', 'one step, then two.<br>The sentence goes on.'], ['Binyamin', 'One step, then two.<br>A new line gets a capital.'], 1, 'In our poems each line starts with a capital: <b>One</b>.', { c: ['Yehuda', 'One step then two<br>A poem needs no marks.'], pay: 'Binyamin got it!' })
  ],
  levels: ['Level 1: capitals', 'Level 2: marks', 'Level 3: fix the lines'],
  L1: [
    P(WRL, '', ['The wind blew hard.<br>The rafters creaked.', 'The wind blew hard.<br>the rafters creaked.', 'the wind blew hard.<br>The rafters creaked.'], 0, 'A capital on each line: <b>The</b>, <b>The</b>.'),
    P(TITLE, '', ['A Key and a Ship', 'A key and a ship', 'a Key and a Ship'], 0, 'First, last and big words: <b>A Key and a Ship</b>.'),
    T('a map in the attic', ['a', 'map', 'attic'], CAP3, 'The first word, the last word and the big word: <b>A</b>, <b>Map</b>, <b>Attic</b>.'),
    P(WRL, '', ['We climbed the stairs,<br>One step, then two.', 'We climbed the stairs,<br>one step, then two.', 'we climbed the stairs,<br>One step, then two.'], 0, 'A capital on each line: <b>We</b>, <b>One</b>.'),
    P(TITLE, '', ['Zeidy and the Ship', 'Zeidy and the ship', 'zeidy and the Ship'], 0, 'A name and the last word: <b>Zeidy and the Ship</b>.'),
    P(WRL, '', ['Snow fell on the roof.<br>The attic was still.', 'Snow fell on the roof.<br>the attic was still.', 'Snow fell on the roof<br>The attic was still.'], 0, 'A capital on each line, a period at each end.'),
    T('a lamp in the window', ['a', 'lamp', 'window'], CAP3, 'The first word, the big word and the last word: <b>A Lamp in the Window</b>. Small words like in and the stay small.', { mark: 'find', hint: 'First word, last word, and every big word.' }),
    T('zeidy and the old ship', ['zeidy', 'old', 'ship'], CAP3, 'A name, a big word and the last word: <b>Zeidy and the Old Ship</b>.', { mark: 'find', hint: 'First word, last word, and every big word.' })
  ],
  L2: [
    P(END, S('Where will the old map lead us___'), ['?', '.', ','], 0, 'It asks: <b>?</b>'),
    P(WRL, '', ['The map was old and torn.<br>Its edges were brown.', 'The map was old and torn<br>Its edges were brown.', 'The map was old, and torn.<br>Its edges were brown.'], 0, 'A period where the sentence ends; no comma before and torn.'),
    T('the map in zeidy\'s attic', ['the', 'map', 'zeidy\'s', 'attic'], 'It is a title. Tap the 4 words that need a capital.', '<b>The Map in Zeidy\'s Attic</b>.'),
    P('Which mark goes after cold?', S('Up in the attic, quiet and cold___<br>We found a map, wrinkled and old.'), [',', '?', '!'], 0, 'The sentence goes on to the next line: a comma.'),
    P(WRL, '', ['We ran to Zeidy.<br>“Look at this!” we said.', 'We ran to Zeidy.<br>“look at this!” we said.', 'We ran to Zeidy<br>“Look at this!” we said.'], 0, 'A period at the end; a capital inside the marks.'),
    P(TITLE, '', ['Up in the Attic', 'Up in the attic', 'up in the Attic'], 0, 'First, last and big words: <b>Up in the Attic</b>.'),
    P(END, S('The box was heavy and tall___<br>We could not lift it at all.'), ['.', ',', '?'], 0, 'The sentence ends at the end of the line: a period.', { hint: 'Does the sentence end here, or go on to the next line?' })
  ],
  L3: [
    P(FIXQ, fixit('The stairs creak<br>and dust flies up.'), ['The stairs creak<br>And dust flies up.', 'The stairs creak<br>and dust flies up.', 'the stairs creak<br>And dust flies up.'], 0, 'In our poems each line starts with a capital: <b>And</b>.'),
    P(FIXQ, fixit('a key in the box'), ['A Key in the Box', 'A key in the box', 'A Key In the box'], 0, 'A title: <b>A Key in the Box</b>.'),
    P(FIXQ, fixit('Zeidy smiled<br>He knew the map'), ['Zeidy smiled.<br>He knew the map.', 'Zeidy smiled<br>He knew the map.', 'Zeidy smiled,<br>He knew the map'], 0, 'Two sentences: a period at the end of each.'),
    P(FIXQ, fixit('what was inside<br>The old wooden box.'), ['What was inside<br>The old wooden box?', 'What was inside<br>The old wooden box.', 'what was inside<br>The old wooden box?'], 0, 'A capital on each line; it asks, so <b>?</b>'),
    T('a key by the door', ['a', 'key', 'door'], CAP3, 'The first word, the big word and the last word: <b>A Key by the Door</b>.', { mark: 'find', hint: 'First word, last word, and every big word.' }),
    P(END, S('We opened the lid, slow and wide___<br>And found an old map folded inside.'), [',', '?', '.'], 0, 'The sentence goes on to the next line: a comma.', { hint: 'Does the sentence end here, or go on to the next line?' }),
    P(END, S('Who drew this map so long ago___'), ['.', ',', '?'], 2, 'It asks: <b>?</b>', { hint: 'Is it telling or asking?' })
  ],
  big: { label: 'Fix the poem for Zeidy', pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    lines: ['<b>The boys wrote a poem for Zeidy.</b>', 'Fix the title and each pair of lines.'],
    steps: [
      P(TITLE, fixit('the map in the attic'), ['The Map in the Attic', 'The Map in the attic', 'The map in the Attic'], 0, 'First, last and big words: <b>The Map in the Attic</b>.', { from: 'the map in the attic', to: 'The Map in the Attic', pay: 'Titled!' }),
      P(WRL, fixit('up in the attic, quiet and cold,<br>we found a map, wrinkled and old.'), ['Up in the attic, quiet and cold,<br>We found a map, wrinkled and old.', 'Up in the attic, quiet and cold,<br>we found a map, wrinkled and old.', 'up in the attic, quiet and cold,<br>We found a map, wrinkled and old.'], 0, 'A capital on each line: <b>Up</b>, <b>We</b>.', { from: 'up in the attic, quiet and cold, / we found a map, wrinkled and old.', to: 'Up in the attic, quiet and cold, / We found a map, wrinkled and old.' }),
      P(WRL, fixit('Zeidy looked close<br>His eyes grew wide'), ['Zeidy looked close.<br>His eyes grew wide.', 'Zeidy looked close<br>His eyes grew wide.', 'Zeidy looked close,<br>His eyes grew wide'], 0, 'Two sentences: a period at the end of each.', { from: 'Zeidy looked close / His eyes grew wide', to: 'Zeidy looked close. / His eyes grew wide.' }),
      P(WRL, fixit('where did it lead<br>So long ago'), ['Where did it lead<br>So long ago?', 'Where did it lead<br>So long ago.', 'where did it lead<br>So long ago?'], 0, 'A capital on each line; it asks, so <b>?</b>', { from: 'where did it lead / So long ago', to: 'Where did it lead / So long ago?' }),
      W('Who is right?', 'Where does a comma go in a poem?', ['Yehuda', 'At the end of every line.<br>Every line needs a mark.'], ['Tzvi Hirsch', 'Where the sentence pauses.<br>Like in a story.'], 1, 'Marks in a poem work like marks in a story.', { c: ['Avrumi', 'Nowhere.<br>Poems have no commas.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this title. What went wrong?', wrote: 'Avrumi wrote the title: <b>The map in the attic</b>',
    opts: ['Map and Attic are big words: capitals.', 'In needs a capital.', 'Nothing. It is right.'], right: 0,
    why: 'First, last and big words: <b>The Map in the Attic</b>.', pay: 'Big words!',
    fix: P(FIXQ, fixit('The map in the attic'), ['The Map in the Attic', 'The Map In the Attic', 'The map In the attic'], 0, 'Small words stay small: <b>The Map in the Attic</b>.') },
  mixed: [
    P(FIT, S('___ hiding in the attic?'), ['Who\'s', 'Whose', 'Whos\''], 0, 'Who is hiding: <b>Who\'s</b>.'),
    P(FIT, S('Zeidy has ___ old maps.'), ['two', 'too', 'to'], 0, 'A number: <b>two</b>.'),
    P('Which one is right?', S('<b>One</b> sailor owned the map.'), ['the sailor\'s map', 'the sailors\' map', 'the sailors map'], 0, 'One owner: <b>sailor\'s</b>.'),
    P('Which owner word fits?', S('The map is ___ now.'), ['ours', 'our', 'we'], 0, 'No noun after it: <b>ours</b>.')
  ],
  check: [
    P(TITLE, '', ['The Ship and the Key', 'The ship and the key', 'the Ship and the Key'], 0, 'First, last and big words: <b>The Ship and the Key</b>.'),
    P(WRL, '', ['The night was cold.<br>The wind was loud.', 'The night was cold.<br>the wind was loud.', 'The night was cold<br>The wind was loud.'], 0, 'A capital on each line, a period at each end.'),
    T('a ship on the sea', ['a', 'ship', 'sea'], CAP3, 'The first word, the big word, the last word: <b>A Ship on the Sea</b>.'),
    P(END, S('We put the map back in its box___'), ['.', '?', ','], 0, 'The sentence ends: <b>.</b>'),
    P(WRL, '', ['“Come up,” said Zeidy.<br>“There is more to see.”', '“Come up,” said Zeidy.<br>“there is more to see.”', '“Come up” said Zeidy.<br>“There is more to see.”'], 0, 'A comma inside the marks; a capital on each line.'),
    W('Who is right?', 'Which line goes under <b>The box was locked,</b>?', ['Binyamin', 'so we found the key.<br>The sentence goes on.'], ['Yehuda', 'So we found the key.<br>A new line gets a capital.'], 1, 'In our poems each line starts with a capital: <b>So</b>.', { c: ['Avrumi', 'So we found the key<br>A poem needs no marks.'] }),
    P('Which mark goes after old?', S('The map was torn and old___<br>We held it close.'), ['.', ',', '?'], 0, 'Two sentences: a period after <b>old</b>.'),
    P(FIXQ, fixit('a key for zeidy'), ['A Key for Zeidy', 'A key for Zeidy', 'A Key for zeidy'], 0, 'A title: <b>A Key for Zeidy</b>.'),
    P(WRL, '', ['Zeidy smiled and said,<br>“This map was mine.”', 'Zeidy smiled and said,<br>“this map was mine.”', 'Zeidy smiled and said<br>“This map was mine.”'], 0, 'A comma before the marks, a capital inside.'),
    P('Which line comes next?', S('Up in the attic, quiet and cold,'), ['We found a map, wrinkled and old.', 'we found a map, wrinkled and old.', 'We found a map, wrinkled and old'], 0, 'A capital on the line, a period at the end.'),
    P(END, S('We lit the candle, small and bright___<br>And read the map by its light.'), ['?', ',', '.'], 1, 'The sentence goes on to the next line: a comma.'),
    T('a map of the bay', ['a', 'map', 'bay'], CAP3, 'The first word, the big word and the last word: <b>A Map of the Bay</b>.', { mark: 'find' })
  ],
  done: { say: 'I can punctuate a poem!', pic: '/pics/core-c45-b4-ch6-tape.webp', alt: 'Taping the key back under the box in the attic',
    made: 'The poem for Zeidy', home: 'Write two lines of a poem. Start each line with a capital.' }
});
