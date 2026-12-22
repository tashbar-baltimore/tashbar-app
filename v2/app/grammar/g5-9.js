/* v2/app/grammar/g5-9.js: Grammar Level 5, Lesson 9: Sentence combining (GRAM.L05.07). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 11. Our own sentences (her rule).
   One step past Lessons 4 and 6 (joining subjects, verbs and whole sentences): here he turns choppy pairs into one
   smooth sentence, and the new way is moving a describing word into the other sentence.
   The rules taught (each checked against sentences that could break them):
   - Two short sentences about one thing can become one: keep every fact and say each once.
   - When the second sentence only adds a describing word (The box was small.), put that word right before the thing.
   - Same predicate: join the subjects. Same subject: join the verbs (review of Lesson 4).
   - When you move a word in, check a or an: an before a vowel sound (an old box), a before others (a small box).
   Break cases kept out: two describing words at once (the order of adjectives: never built); a "where" part that can
   go at the start or end (never built); pairs with different subjects and verbs (Lesson 6: only in the big step's
   Who's right?, with its comma); hour/unicorn a/an words.
   Two-right test: "best" is never asked; the ask is "Which one says it all, with no repeats?", and in every set one
   choice loses a fact, one repeats a word, and only one keeps every fact once. Every "How do you combine them?" pair
   fits exactly one of its three ways. Builds keep one describing word; the a/an decoy tile makes a wrong line only.
   Two subjects or two verbs in a build list the other order in alt when it reads right.
   Who's right?: Avrumi right in Together (after g5-8 Tzvi Hirsch), Binyamin in the big step and the check.
   Builds on: Level 5, Lesson 6: compound sentences. Engine: gr-unit.js.
   Story: Book B4, The Map in Zeidy's Attic (the photo, the map, the newspaper; the Crew writes it up for the shul newsletter). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var HB = ['Join the subjects', 'Join the verbs', 'Move the word in'];
var HW = 'How do you combine them?', HWO = ['Join the subjects with and.', 'Join the verbs with and.', 'Move the describing word in.'];
var SA = 'Which one says it all, with no repeats?', CB = 'Combine them. Say it all once.';
var CQ = 'Does it need a comma?', CQO = ['Yes: two whole sentences.', 'No: one subject, two verbs.', 'No: two subjects, one verb.'];
var JW = 'Which joining word fits the meaning?', JWO = ['and', 'but', 'or'];
var sp = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-9', code: 'GRAM.L05.07', shufPicks: true,
  skill: 'I can combine short sentences into one smooth sentence.',
  builds: 'Level 5, Lesson 6: compound sentences',
  game: { game: 'switch-yard', skill: 'GRAM.L05.07' },
  alt: { 'The boys read the newspaper and wrote down the date.': ['The boys wrote down the date and read the newspaper.'],
    'Binyamin wiped the lid and opened it.': ['Binyamin opened the lid and wiped it.'],
    'Zeidy smiled and hid the key again.': ['Zeidy hid the key again and smiled.'],
    'Avrumi and Yehuda carried the trunk.': ['Yehuda and Avrumi carried the trunk.'],
    'Yehuda and Nosson found the harbor.': ['Nosson and Yehuda found the harbor.'],
    'Tzvi Hirsch and Avrumi read the clue.': ['Avrumi and Tzvi Hirsch read the clue.'] },
  photos: [['/pics/core-c45-b4-ch1-photo.webp', 'Zeidy holds an old photograph on Chanukah night'], ['/pics/core-c45-b4-ch2-map.webp', 'Six boys and Zeidy study the old harbor map'], ['/pics/core-c45-b4-cover.webp', 'The Map in Zeidy\'s Attic']],
  hook: { label: 'Choppy or smooth?', title: 'Say it once.',
    pic: '/pics/core-c45-b4-ch1-photo.webp', alt: 'Zeidy holds an old photograph on Chanukah night',
    pair: [{ text: 'Zeidy held a photo. The photo was old.' }, { text: 'Zeidy held an <b>old</b> photo.' }], point: 'Move the describing word in, and say it once.',
    lines: ['Zeidy held a photo. The photo was old.', 'Zeidy held an <b>old</b> photo.'] },
  hookb: P(SA, '<b>Zeidy held a photo. The photo was old.</b>', ['Zeidy held a photo.', 'Zeidy held an old photo.', 'Zeidy held a photo, and the photo was old.'], 1, '<b>Zeidy held an old photo.</b> Every fact is there, and photo is said once.', { pay: 'Smooth!' }),
  warm: [
    P(CQ, '<b>The map was torn but the date was clear.</b>', CQO, 0, 'Both sides are whole: a comma before <b>but</b>.'),
    P('What is compound here?', '<b>Yehuda dusted the trunk and opened it.</b>', ['the subject', 'the predicate', 'nothing'], 1, 'One subject, two verbs: a compound <b>predicate</b>.')
  ],
  teach: [
    { label: 'choppy', title: 'Choppy sentences', text: 'Zeidy found a box. The box was small.',
      steps: [['Two short sentences tell about one <b>box</b>.', [3, 6], 'hA'],
        ['The second one adds one word: <b>small</b>.', [8], 'hB'],
        ['Saying <b>the box</b> twice sounds choppy.', [5, 6], 'hD']],
      end: 'Short sentences about one thing can become one.' },
    { label: 'move the word in', title: 'Move the describing word in.', text: 'Zeidy found a box. The box was small. Zeidy found a small box.',
      steps: [['Take the describing word: <b>small</b>.', [8], 'hB'],
        ['Put it right before <b>box</b>.', [13, 14], 'hA'],
        ['Now one sentence says it all.', [10, 11, 12, 13, 14], 'hD']],
      end: 'Put the describing word right before the thing it tells about.' },
    { label: 'a or an', title: 'Check a or an.', text: 'Zeidy found an old box. Zeidy found a small box.',
      steps: [['<b>Old</b> starts with a vowel sound, so use <b>an</b>.', [2, 3], 'hA'],
        ['<b>Small</b> does not, so use <b>a</b>.', [8, 9], 'hB'],
        ['The word right after it decides.', [3, 9], 'hD']],
      end: 'When you move a word in, check a or an.' },
    { label: 'join what repeats', title: 'Join the part that changes.', text: 'Avrumi read the note. Yehuda read the note. Avrumi and Yehuda read the note.',
      steps: [['The same predicate: <b>read the note</b>.', [1, 2, 3, 6, 7, 8], 'hB'],
        ['Join the two subjects with <b>and</b>.', [10, 11, 12], 'hA'],
        ['Say <b>read the note</b> once.', [13, 14, 15], 'hD']],
      end: 'Same predicate? Join the subjects. Same subject? Join the verbs.' }
  ],
  we: [
    W('Who is right?', 'Combine: <b>Zeidy lit a candle. The candle was tall.</b>', ['Yehuda', 'Zeidy lit a candle, the candle was tall.<br>A comma joins them.'], ['Avrumi', 'Zeidy lit a tall candle.<br>The describing word moves in.'], 1, 'Every fact is there, said once: <b>Zeidy lit a tall candle.</b>', { c: ['Tzvi Hirsch', 'Zeidy lit a candle.<br>Shorter is better.'], hint: 'Is every fact there, said once?', pay: 'Avrumi got it!' }),
    P(HW, '<b>Nosson found the map. Nosson read the map.</b>', HWO, 1, 'The same subject, Nosson: <b>Nosson found and read the map.</b>', { hint: 'Which part is the same in both?' }),
    P(SA, '<b>The trunk was heavy. The trunk was in the attic.</b>', ['The heavy trunk was in the attic.', 'The trunk was in the attic.', 'The trunk was heavy, and the trunk was in the attic.'], 0, '<b>The heavy trunk was in the attic.</b> Every fact, said once.', { hint: 'Which one keeps heavy, and says trunk once?' }),
    B('Zeidy found a small box.', CB, 'Put <b>small</b> before box: <b>Zeidy found a small box.</b>', ['big'], { show: sp('Zeidy found a box. The box was small.'), hint: 'Put small right before box.' })
  ],
  levels: ['Level 1: which way?', 'Level 2: say it all, once', 'Level 3: combine them'],
  L1: [
    P(HW, '<b>Yehuda laughed. Avrumi laughed.</b>', HWO, 0, 'The same predicate, laughed: <b>Yehuda and Avrumi laughed.</b>'),
    P(HW, '<b>Binyamin opened the trunk. Binyamin looked inside.</b>', HWO, 1, 'The same subject: <b>Binyamin opened the trunk and looked inside.</b>'),
    P(HW, '<b>Zeidy held a photo. The photo was faded.</b>', HWO, 2, 'The second one adds one word: <b>Zeidy held a faded photo.</b>'),
    P(HW, '<b>Tzvi Hirsch found a coin. The coin was shiny.</b>', HWO, 2, 'Move shiny in: <b>Tzvi Hirsch found a shiny coin.</b>'),
    P(HW, '<b>The map tore. The photo tore.</b>', HWO, 0, 'The same predicate, tore: <b>The map and the photo tore.</b>'),
    P(HW, '<b>Nosson climbed the ladder. Nosson opened the hatch.</b>', HWO, 1, 'The same subject: <b>Nosson climbed the ladder and opened the hatch.</b>'),
    So('Sort: how do you combine them?', HB, [['Dovid smiled. Nosson smiled.', 0], ['Avrumi swept the floor. Avrumi dusted the shelf.', 1], ['We saw a ship. The ship was old.', 2]], 'Same verb: <b>Dovid and Nosson smiled.</b> Same subject: <b>Avrumi swept the floor and dusted the shelf.</b> One more word: <b>We saw an old ship.</b>', { hint: 'What is the same in both? The doer, the action, or one new word?' }),
    So('Sort: how do you combine them?', HB, [['Zeidy found a box. The box was small.', 2], ['The lamp fell. The chair fell.', 0], ['Yehuda read the note. Yehuda laughed.', 1]], 'One more word: <b>Zeidy found a small box.</b> Same verb: <b>The lamp and the chair fell.</b> Same subject: <b>Yehuda read the note and laughed.</b>', { hint: 'What is the same in both? The doer, the action, or one new word?' }),
    So('Sort: how do you combine them?', HB, [['Binyamin climbed down. Binyamin waved.', 1], ['Tzvi held a rope. The rope was long.', 2], ['The boys waited. Zeidy waited.', 0]], 'Same subject: <b>Binyamin climbed down and waved.</b> One more word: <b>Tzvi held a long rope.</b> Same verb: <b>The boys and Zeidy waited.</b>', { hint: 'What is the same in both? The doer, the action, or one new word?' })
  ],
  L2: [
    P(SA, '<b>Zeidy found a key. The key was tiny.</b>', ['Zeidy found a key.', 'Zeidy found a tiny key.', 'Zeidy found a key, and the key was tiny.'], 1, '<b>Zeidy found a tiny key.</b> Every fact, said once.'),
    P(SA, '<b>Avrumi read the newspaper. Binyamin read the newspaper.</b>', ['Avrumi and Binyamin read the newspaper.', 'Avrumi read the newspaper, Binyamin read the newspaper.', 'Avrumi read the newspaper.'], 0, 'Join the subjects: <b>Avrumi and Binyamin read the newspaper.</b>'),
    P(SA, '<b>Yehuda wiped the box. Yehuda opened it.</b>', ['Yehuda wiped the box, Yehuda opened it.', 'Yehuda opened the box.', 'Yehuda wiped the box and opened it.'], 2, 'Join the verbs: <b>Yehuda wiped the box and opened it.</b>'),
    P(SA, '<b>The box had a lock. The lock was rusty.</b>', ['The box had a lock.', 'The box had a rusty lock.', 'The box had a lock, and the lock was rusty.'], 1, '<b>The box had a rusty lock.</b> Every fact, said once.'),
    P(SA, '<b>The boys climbed the stairs. The stairs were narrow.</b>', ['The boys climbed the narrow stairs.', 'The boys climbed, the stairs were narrow.', 'The boys climbed the stairs.'], 0, '<b>The boys climbed the narrow stairs.</b> Every fact, said once.'),
    P(SA, '<b>Nosson held the lamp. Tzvi Hirsch held the lamp.</b>', ['Nosson held the lamp, Tzvi Hirsch held it.', 'Nosson and Tzvi Hirsch held the lamp.', 'Tzvi Hirsch held the lamp.'], 1, 'Join the subjects: <b>Nosson and Tzvi Hirsch held the lamp.</b>'),
    B('Zeidy found a tiny key.', CB, 'Move tiny in: <b>Zeidy found a tiny key.</b> Every fact, said once.', ['key'], { show: sp('Zeidy found a key. The key was tiny.') }),
    B('Avrumi and Binyamin read the newspaper.', CB, 'Join the subjects: <b>Avrumi and Binyamin read the newspaper.</b>', ['reads'], { show: sp('Avrumi read the newspaper. Binyamin read the newspaper.'), alt: ['Binyamin and Avrumi read the newspaper.'] }),
    B('Yehuda wiped the box and opened it.', CB, 'Join the verbs: <b>Yehuda wiped the box and opened it.</b>', ['Yehuda'], { show: sp('Yehuda wiped the box. Yehuda opened it.') })
  ],
  L3: [
    B('Zeidy found an old photo.', CB, 'Old starts with a vowel sound: <b>an old photo</b>.', ['a'], { show: sp('Zeidy found a photo. The photo was old.') }),
    B('Avrumi and Yehuda carried the trunk.', CB, 'Join the subjects: <b>Avrumi and Yehuda carried the trunk.</b>', ['carries'], { show: sp('Avrumi carried the trunk. Yehuda carried the trunk.') }),
    B('Binyamin wiped the lid and opened it.', CB, 'Join the verbs: <b>wiped the lid and opened it</b>.', ['Binyamin'], { show: sp('Binyamin wiped the lid. Binyamin opened it.') }),
    B('The boys read the faded newspaper.', CB, 'Put <b>faded</b> before newspaper.', ['bright'], { show: sp('The boys read the newspaper. The newspaper was faded.') }),
    B('Nosson found a brass key.', CB, 'Brass does not start with a vowel sound: <b>a brass key</b>.', ['an'], { show: sp('Nosson found a key. The key was brass.') })
  ],
  big: { label: 'Write the newsletter story', pic: '/pics/core-c45-b4-ch2-map.webp', alt: 'Six boys and Zeidy study the old harbor map',
    lines: ['<b>The Crew\'s notes for the shul newsletter:</b>', 'Zeidy had a map. The map was old. Yehuda found the harbor. Nosson found the harbor. The boys read the newspaper. The boys wrote down the date. Zeidy smiled. Zeidy hid the key again.'],
    steps: [
      B('Zeidy had an old map.', CB, 'Move <b>old</b> in, and use <b>an</b>.', ['a'], { from: 'Zeidy had a map. The map was old.', to: 'Zeidy had an old map.', pay: 'Smooth!' }),
      B('Yehuda and Nosson found the harbor.', CB, 'Join the subjects.', ['finds'], { from: 'Yehuda found the harbor. Nosson found the harbor.', to: 'Yehuda and Nosson found the harbor.' }),
      B('The boys read the newspaper and wrote down the date.', CB, 'Join the verbs.', ['reads'], { from: 'The boys read the newspaper. The boys wrote down the date.', to: 'The boys read the newspaper and wrote down the date.' }),
      B('Zeidy smiled and hid the key again.', CB, 'Join the verbs.', ['Zeidy'], { from: 'Zeidy smiled. Zeidy hid the key again.', to: 'Zeidy smiled and hid the key again.' }),
      W('Who is right?', 'Combine: <b>The wind howled. The waves crashed.</b>', ['Avrumi', 'The wind and the waves howled.<br>Join the subjects.'], ['Binyamin', 'The wind howled, and the waves crashed.<br>Two different verbs: a comma and and.'], 1, 'The wind howled and the waves crashed: two different things happened. <b>The wind howled, and the waves crashed.</b>', { c: ['Yehuda', 'The wind howled and crashed.<br>Join the verbs.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>Zeidy found a old trunk.</b>',
    opts: ['A should be an. Old starts with a vowel sound.', 'Old should come after trunk.', 'Nothing. It is right.'], right: 0,
    why: '<b>Old</b> starts with a vowel sound, so it is <b>an old trunk</b>.', pay: 'An old!',
    fix: B('Zeidy found an old trunk.', 'Fix it. Build it.', 'Use <b>an</b> before old.', ['a']) },
  mixed: [
    P(CQ, '<b>Yehuda grabbed the lid and pulled it open.</b>', CQO, 1, 'One subject, two verbs: <b>no comma</b>.'),
    P(CQ, '<b>Nosson and Avrumi held the map.</b>', CQO, 2, 'Two subjects, one verb: <b>no comma</b>.'),
    P('What is it?', '<b>The trunk was heavy we pushed it.</b>', ['a run-on', 'one whole sentence', 'a fragment'], 0, 'Two whole sentences with no stop: a <b>run-on</b>.'),
    P(SA, '<b>Avrumi found a coin. The coin was old.</b>', ['Avrumi found an old coin.', 'Avrumi found a coin.', 'Avrumi found a coin, the coin was old.'], 0, '<b>Avrumi found an old coin.</b> Every fact, said once.'),
    P(JW, '<b>The attic was cold, ___ the boys stayed warm.</b> (the other way)', JWO, 1, 'Cold, and still warm: <b>but</b>.')
  ],
  check: [
    P(HW, '<b>Avrumi slipped. Binyamin slipped.</b>', HWO, 0, 'The same predicate: <b>Avrumi and Binyamin slipped.</b>'),
    P(HW, '<b>Yehuda dusted the shelf. Yehuda found a box.</b>', HWO, 1, 'The same subject: <b>Yehuda dusted the shelf and found a box.</b>'),
    P(HW, '<b>Nosson saw a ship. The ship was huge.</b>', HWO, 2, 'Move huge in: <b>Nosson saw a huge ship.</b>'),
    P(SA, '<b>Zeidy wore a hat. The hat was black.</b>', ['Zeidy wore a hat.', 'Zeidy wore a black hat.', 'Zeidy wore a hat, the hat was black.'], 1, '<b>Zeidy wore a black hat.</b>'),
    P(SA, '<b>The boys sang. Zeidy sang.</b>', ['The boys and Zeidy sang.', 'The boys sang, Zeidy sang.', 'Zeidy sang.'], 0, '<b>The boys and Zeidy sang.</b>'),
    P(SA, '<b>Binyamin found the switch. Binyamin turned it on.</b>', ['Binyamin turned it on.', 'Binyamin found the switch and turned it on.', 'Binyamin found the switch, Binyamin turned it on.'], 1, '<b>Binyamin found the switch and turned it on.</b>'),
    P('Which one is right?', '', ['Nosson held an old lamp.', 'Nosson held a old lamp.', 'Nosson held an lamp old.'], 0, 'Old starts with a vowel sound: <b>an old lamp</b>.'),
    B('Yehuda opened a heavy trunk.', CB, 'Heavy does not start with a vowel sound: <b>a heavy trunk</b>.', ['an'], { show: sp('Yehuda opened a trunk. The trunk was heavy.') }),
    B('Tzvi Hirsch and Avrumi read the clue.', CB, 'Join the subjects.', ['reads'], { show: sp('Tzvi Hirsch read the clue. Avrumi read the clue.') }),
    W('Who is right?', 'Combine: <b>The key was tiny. The key opened the trunk.</b>', ['Tzvi Hirsch', 'The key was tiny, the key opened the trunk.<br>A comma joins them.'], ['Binyamin', 'The tiny key opened the trunk.<br>Move tiny in. Say key once.'], 1, 'Every fact, said once: <b>The tiny key opened the trunk.</b>', { c: ['Avrumi', 'The key opened the trunk.<br>Shorter is better.'] }),
    So('Sort: how do you combine them?', HB, [['Yehuda found a coin. The coin was gold.', 2], ['Abba sang. Zeidy sang.', 0], ['Nosson sat down. Nosson read.', 1]], 'One more word: <b>Yehuda found a gold coin.</b> Same verb: <b>Abba and Zeidy sang.</b> Same subject: <b>Nosson sat down and read.</b>'),
    B('The boys climbed the narrow stairs.', CB, 'Move narrow in: <b>The boys climbed the narrow stairs.</b>', ['stairs'], { show: sp('The boys climbed the stairs. The stairs were narrow.') })
  ],
  done: { say: 'I can combine short sentences!', pic: '/pics/core-c45-b4-cover.webp', alt: 'The Map in Zeidy\'s Attic',
    made: 'The Crew\'s newsletter story', home: 'Say two short sentences about your room. Make them one.' }
});
