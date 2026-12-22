/* v2/app/grammar/g4-30.js: Grammar Level 4, Lesson 30: Adverbs (GRAM.L04.29). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against words that could break them):
   - An adverb tells about a verb: how (slowly), when (today) or where (outside).
   - Many adverbs that tell how end in -ly: quick, quickly.
   Left out on purpose: -ly words that are adjectives (friendly, lovely, lonely, ugly); fast, hard and late (adjective
   or adverb by place); adverbs that tell about adjectives (very, too); good/well (said only as: after a verb, well).
   Every "tells how, when or where" item names the verb it tells about, and only one word in it answers the ask.
   Builds on: Level 4, Lesson 29: good, better, best.
   Engine: gr-unit.js. Story: Book B4, The Map in Zeidy's Attic (they searched carefully in the archive). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var HOW = 'Which word tells how?';
var FIT = 'Which word fits?';
var AB = 'Build it. Use the adverb.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"We will go to the archive tomorrow.":["Tomorrow we will go to the archive."],"Nosson spoke quietly in the archive.":["Nosson spoke in the archive quietly."],"Yesterday we found the key.":["We found the key yesterday."],"We read the old newspaper slowly.":["Slowly we read the old newspaper."],"We cheered quietly.":["Quietly we cheered."],"Then Dovid found the ship.":["Dovid found the ship then."],"We walked home slowly.":["Slowly we walked home."],"Tomorrow we will go to the shul.":["We will go to the shul tomorrow."]},
  id: 'gr-g4-30', code: 'GRAM.L04.29',
  skill: 'I can find adverbs: how, when, where.',
  builds: 'Level 4, Lesson 29: good, better, best',
  game: { game: 'switch-yard', skill: 'GRAM.L04.29' },
  alt: {},
  photos: [['/pics/core-c45-b4-ch4-archive.webp', 'The boys search the shelves of the city archive'], ['/pics/core-c45-b4-ch3-microfilm.webp', 'The boys read a 1904 newspaper on microfilm'], ['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map']],
  hook: { label: 'Adverbs', title: 'How did they <em>search</em>?',
    pic: '/pics/core-c45-b4-ch4-archive.webp', alt: 'The boys search the shelves of the city archive',
    pair: [{ text: 'They searched.' }, { text: 'They searched <b>carefully</b>.' }], point: '<b>Carefully</b> tells how they searched.',
    lines: ['They searched.', 'They searched <b>carefully</b>.', 'Today: words that tell how, when or where.'] },
  hookb: P(HOW, '<b>The neighbors searched carefully.</b>', ['neighbors', 'searched', 'carefully'], 2, '<b>Carefully</b> tells how they searched.', { pay: 'Carefully!' }),
  warm: [
    P('Which word is a verb?', '<b>Dovid opened the box.</b>', ['Dovid', 'opened', 'box'], 1, '<b>Opened</b> is what he did.'),
    P('Which word fits?', '<b>This clue is ___ than that one.</b>', ['best', 'gooder', 'better'], 2, 'Two clues: <b>better</b>.')
  ],
  teach: [
    { label: 'how', title: 'Adverbs tell <em>how</em>.', text: 'Yehuda read slowly.',
      steps: [['<b>Read</b> is the verb.', [1], 'hA'], ['<b>Slowly</b> tells how he read.', [2], 'hB'], ['Slow + -ly: <b>slowly</b>.', []]],
      end: 'How: slowly, quietly, carefully.' },
    { label: 'when', title: 'Adverbs tell <em>when</em>.', text: 'Zeidy came today.',
      steps: [['<b>Came</b> is the verb.', [1], 'hA'], ['<b>Today</b> tells when.', [2], 'hB'], ['When: today, soon, later.', []]],
      end: 'When: today, soon, later, then.' },
    { label: 'where', title: 'Adverbs tell <em>where</em>.', text: 'The boys waited outside.',
      steps: [['<b>Waited</b> is the verb.', [2], 'hA'], ['<b>Outside</b> tells where.', [3], 'hB'], ['Where: outside, upstairs, here.', []]],
      end: 'Where: outside, upstairs, here, there.' }
  ],
  we: [
    P(HOW, '<b>Nosson closed the door quietly.</b>', ['closed', 'door', 'quietly'], 2, '<b>Quietly</b> tells how he closed it.', { hint: 'Ask: how did he close it?' }),
    P('Which word tells when?', '<b>We will open the box soon.</b>', ['soon', 'open', 'box'], 0, '<b>Soon</b> tells when we will open it.', { hint: 'Ask: when?' }),
    So('Sort the adverbs.', ['How', 'When', 'Where'], [['slowly', 0], ['quietly', 0], ['today', 1], ['later', 1], ['outside', 2], ['upstairs', 2]], 'How: <b>slowly, quietly</b>. When: <b>today, later</b>. Where: <b>outside, upstairs</b>.'),
    W('Who is right?', '<b>Avrumi ran upstairs.</b> Which word tells where?', ['Tzvi Hirsch', 'ran'], ['Binyamin', 'Avrumi'], 2, '<b>Upstairs</b> tells where he ran.', { c: ['Dovid', 'upstairs'], pay: 'Dovid got it!' })
  ],
  levels: ['Level 1: tells how', 'Level 2: when and where', 'Level 3: build it'],
  L1: [
    P(HOW, '<b>Zeidy turned the page gently.</b>', ['gently', 'page', 'turned'], 0, '<b>Gently</b> tells how he turned it.'),
    T('Yehuda wrote neatly and spoke softly.', ['neatly', 'softly'], 'Tap the 2 words that tell how.', '<b>Neatly</b>: how he wrote. <b>Softly</b>: how he spoke.'),
    P(FIT, '<b>The old map tore, so Dovid held it ___.</b>', ['carefully', 'careful', 'care'], 0, 'How he held it: <b>carefully</b>.'),
    P(HOW, '<b>The students walked quickly to the shul.</b>', ['students', 'quickly', 'walked'], 1, '<b>Quickly</b> tells how they walked.'),
    P(FIT, '<b>Shh! Please read ___.</b>', ['quiet', 'quietly', 'quietness'], 1, 'How to read: <b>quietly</b>.'),
    T('Nosson smiled kindly and waved happily.', ['kindly', 'happily'], 'Tap the 2 words that tell how.', '<b>Kindly</b>: how he smiled. <b>Happily</b>: how he waved.')
  ],
  L2: [
    P('Which word tells when?', '<b>Abba will call us later.</b>', ['call', 'later', 'us'], 1, '<b>Later</b> tells when he will call.'),
    P('Which word tells where?', '<b>The brothers played outside.</b>', ['brothers', 'played', 'outside'], 2, '<b>Outside</b> tells where they played.'),
    T('Yesterday we searched upstairs.', ['Yesterday', 'upstairs'], 'Tap the 2 adverbs.', '<b>Yesterday</b>: when. <b>Upstairs</b>: where.'),
    P('Which word tells when?', '<b>The archive opens today.</b>', ['archive', 'opens', 'today'], 2, '<b>Today</b> tells when it opens.'),
    P('Which word tells where?', '<b>Please put the box here.</b>', ['here', 'put', 'box'], 0, '<b>Here</b> tells where to put it.'),
    So('How, when or where?', ['How', 'When', 'Where'], [['gently', 0], ['soon', 1], ['inside', 2], ['yesterday', 1], ['neatly', 0], ['there', 2]], 'How: <b>gently, neatly</b>. When: <b>soon, yesterday</b>. Where: <b>inside, there</b>.')
  ],
  L3: [
    B('Dovid read the letter slowly.', AB, 'How he read: <b>slowly</b>.', ['slow'], { show: S('Dovid read the letter ___. (slow + -ly)') }),
    B('We will go to the archive tomorrow.', AB, 'When: <b>tomorrow</b>.', ['gently'], { show: S('We will go to the archive ___. (when?)') }),
    B('The boys waited outside.', AB, 'Where: <b>outside</b>.', ['quick'], { show: S('The boys waited ___. (where?)') }),
    B('Zeidy smiled warmly.', AB, 'How he smiled: <b>warmly</b>.', ['warm'], { show: S('Zeidy smiled ___. (warm + -ly)') }),
    B('Nosson spoke quietly in the archive.', AB, 'How he spoke: <b>quietly</b>.', ['quiet'], { show: S('Nosson spoke ___ in the archive. (quiet + -ly)') }),
    B('Yesterday we found the key.', AB, 'When: <b>yesterday</b>. <b>Quickly</b> tells how, not when.', ['quickly'], { show: S('___ we found the key. (when?)') })
  ],
  big: { label: 'Finish the search notes', pic: '/pics/core-c45-b4-ch3-microfilm.webp', alt: 'The boys read a 1904 newspaper on microfilm',
    lines: ['<b>Tzvi\'s search notes:</b>', 'Today we went to the archive. We read the old newspaper slowly. Then Dovid found the ship. We cheered quietly.'],
    steps: [
      T('Today we went to the archive. We read the old newspaper slowly. Then Dovid found the ship. We cheered quietly.', ['Today', 'slowly', 'Then', 'quietly'], 'Tap the 4 adverbs.', 'When: <b>Today, Then</b>. How: <b>slowly, quietly</b>.', { pay: 'All four!' }),
      B('We read the old newspaper slowly.', 'Build the how line.', '<b>Slowly</b> tells how we read.', ['slow'], { to: 'We read the old newspaper slowly.' }),
      B('We cheered quietly.', 'Build it. How did we cheer?', '<b>Quietly</b> tells how.', ['quiet'], { to: 'We cheered quietly.' }),
      B('Then Dovid found the ship.', 'Build the when line.', '<b>Then</b> tells when.', ['There'], { to: 'Then Dovid found the ship.' }),
      B('We walked home slowly.', 'Add a line. Use an adverb.', '<b>Slowly</b> tells how.', ['slow'], { to: '*', alt: ['We walked home quietly.'], show: S('We walked home ___. (how?)') })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Dovid held the map careful.</b>',
    opts: ['It tells how he held it. Use carefully.', 'It should be more careful.', 'Nothing is wrong with it.'], right: 0,
    why: 'How he held it: <b>Dovid held the map carefully.</b>', pay: 'Carefully!',
    fix: B('Dovid held the map carefully.', 'Fix it. Build it.', 'How: <b>carefully</b>.', ['careful']) },
  mixed: [
    P('Which word fits?', '<b>Of all the clues, the map is the ___.</b>', ['better', 'best', 'goodest'], 1, 'Of all: <b>best</b>.'),
    P('Which word fits?', '<b>The key is ___ than the coin.</b>', ['small', 'smaller', 'smallest'], 1, 'Two things: <b>smaller</b>.'),
    P('Which one is in the right order?', '', ['a small old box', 'an old small box', 'a small box old'], 0, 'Size before age: <b>a small old box</b>.')
  ],
  check: [
    P(HOW, '<b>Tzvi wrapped the notebooks carefully.</b>', ['wrapped', 'carefully', 'notebooks'], 1, '<b>Carefully</b> tells how he wrapped them.'),
    P('Which word tells when?', '<b>We will eat soon.</b>', ['eat', 'will', 'soon'], 2, '<b>Soon</b> tells when we will eat.'),
    P('Which word tells where?', '<b>The raincoats are upstairs.</b>', ['upstairs', 'raincoats', 'are'], 0, '<b>Upstairs</b> tells where they are.'),
    T('Avrumi ran outside and shouted loudly.', ['outside', 'loudly'], 'Tap the 2 adverbs.', '<b>Outside</b>: where. <b>Loudly</b>: how.'),
    B('Zeidy spoke softly.', AB, 'How he spoke: <b>softly</b>.', ['soft'], { show: S('Zeidy spoke ___. (soft + -ly)') }),
    P(FIT, '<b>The baby is sleeping. Walk ___.</b>', ['quiet', 'quietly', 'quietness'], 1, 'How to walk: <b>quietly</b>.'),
    W('Who is right?', '<b>We read the map later.</b> Which word tells when?', ['Avrumi', 'later'], ['Yehuda', 'map'], 0, '<b>Later</b> tells when.', { c: ['Dovid', 'read'] }),
    So('How, when or where?', ['How', 'When', 'Where'], [['quickly', 0], ['today', 1], ['here', 2]], 'How: <b>quickly</b>. When: <b>today</b>. Where: <b>here</b>.'),
    B('Tomorrow we will go to the shul.', AB, 'When: <b>tomorrow</b>. <b>Slowly</b> tells how, not when.', ['slowly'], { show: S('___ we will go to the shul. (when?)') }),
    P(HOW, '<b>Binyamin answered politely.</b>', ['Binyamin', 'answered', 'politely'], 2, '<b>Politely</b> tells how he answered.'),
    T('Then the boys looked inside.', ['Then', 'inside'], 'Tap the 2 adverbs.', '<b>Then</b>: when. <b>Inside</b>: where.'),
    B('Dovid wrote the note neatly.', AB, 'How he wrote: <b>neatly</b>.', ['neat'], { show: S('Dovid wrote the note ___. (neat + -ly)') })
  ],
  done: { say: 'I can find adverbs: how, when, where!', pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    made: 'Tzvi\'s search notes, finished', home: 'Tell how, when and where you ate.' }
});
