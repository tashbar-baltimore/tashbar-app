/* v2/app/grammar/g5-66.js: Grammar Level 5, Lesson 66: A phrase that tells which one (GRAM.L05.53). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past g5-21 (prepositional phrases) and g5-52 (adjectives): a phrase right after a noun tells which one or what kind, like an adjective.
   The rules taught (each checked against words that could break them):
   - A prepositional phrase right after a noun can tell which one or what kind (the boat with the red sail).
   - Find the noun it tells about: the noun just before it.
   Break cases kept out: phrases that could tell about the noun or the verb (saw the boy with the map); phrases after the verb (g5-67).
   Two-right test: every phrase sits right after a noun and right before the verb or the end, with no verb it could tell about. tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Yehuda in the check.
   Builds on: g5-21: prepositional phrases; g5-52: adjectives. Engine: gr-unit.js.
   Story: Book B5, the lighthouse: the boys name each boat in the harbor. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TP = 'Tap the phrase that tells which one.', TN = 'Which noun does it tell about?', BW = 'Add the phrase after the noun. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-66', code: 'GRAM.L05.53', shufPicks: true,
  skill: 'I can tell which one with a phrase.',
  builds: 'g5-21: prepositional phrases',
  game: { game: 'switch-yard', skill: 'GRAM.L05.53' },
  photos: [['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'Which boat?', title: 'Which one tells you more?',
    pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    pair: [{ text: 'The boat came in.' }, { text: 'The boat <b>with the red sail</b> came in.' }], point: 'with the red sail tells which boat.',
    lines: ['The boat came in.', 'The boat with the red sail came in.'] },
  hookb: P(TN, S('The bell on the tower rang.'), ['bell', 'tower', 'rang'], 0, '<b>on the tower</b> tells which <b>bell</b>.', { pay: 'Yes!' }),
  warm: [
    P('Which words are the prepositional phrase?', S('The gulls sat on the rocks.'), ['on the rocks', 'the gulls sat', 'sat on'], 0, '<b>on</b> starts it. <b>rocks</b> ends it.'),
    P('Which word is an adjective?', S('The old keeper waved.'), ['old', 'waved', 'keeper'], 0, '<b>old</b> tells which keeper.')
  ],
  teach: [
    { label: 'which one', title: 'A phrase after a noun', text: 'The boat with the red sail came in.',
      steps: [['The noun: <b>boat</b>.', [1], 'hA'],
        ['<b>with the red sail</b> tells which boat.', [2, 3, 4, 5], 'hB']],
      end: 'It works like an adjective.' },
    { label: 'what kind', title: 'What kind?', text: 'Cody wore a coat with big pockets.',
      steps: [['The noun: <b>coat</b>.', [3], 'hA'],
        ['<b>with big pockets</b> tells what kind.', [4, 5, 6], 'hB']],
      end: 'Look at the noun just before it.' }
  ],
  we: [
    T('The man in the blue cap is Reb Shimon.', ['in', 'the', 'blue', 'cap'], TP, '<b>in the blue cap</b> tells which man.', { hint: 'Which man?' }),
    P(TN, S('The lamp at the top shines far.'), ['lamp', 'top', 'shines'], 0, '<b>at the top</b> tells which <b>lamp</b>.', { hint: 'Look at the noun just before it.' }),
    W('Who is right?', S('The boy near the bell is Cody.'), ['Tzvi Hirsch', '<b>near the bell</b> tells which boy.<br>It comes right after boy.'], ['Yehuda', '<b>near the bell</b> tells about <b>is</b>.<br>It comes before the verb.'], 0, '<b>near the bell</b> tells which <b>boy</b>.', { c: ['Avrumi', '<b>near the bell</b> tells which <b>Cody</b>.<br>Cody is a noun too.'], hint: 'Look at the noun just before it.', pay: 'Tzvi Hirsch got it!' }),
    B('The boat with the red sail came in.', BW, '<b>with the red sail</b> goes right after boat.', ['sails', 'on'], { show: S('The boat came in. (with the red sail)'), hint: 'Right after boat.' })
  ],
  levels: ['Level 1: find the phrase', 'Level 2: find its noun', 'Level 3: use it'],
  L1: [
    T('The ladder to the lamp is steep.', ['to', 'the', 'lamp'], TP, '<b>to the lamp</b> tells which ladder.'),
    T('The rope on the dock was wet.', ['on', 'the', 'dock'], TP, '<b>on the dock</b> tells which rope.'),
    P('Which words tell which one?', S('The house by the water is old.'), ['by the water', 'the house', 'is old'], 0, '<b>by the water</b> tells which house.'),
    F('Tap every phrase that tells which one.', ['the boat with two masts', 'the keeper', 'the bell on the tower', 'a big wave', 'the man in the cap', 'the dock'], ['the boat with two masts', 'the bell on the tower', 'the man in the cap'], 'Each phrase comes right after its noun.')
  ],
  L2: [
    P(TN, S('The box under the stairs holds rope.'), ['box', 'stairs', 'rope'], 0, '<b>under the stairs</b> tells which <b>box</b>.'),
    T('The boat with two masts sailed away.', ['boat', 'with', 'two', 'masts'], 'Tap the noun and its phrase.', '<b>boat</b>, then <b>with two masts</b>.'),
    W('Who is right?', S('The door of the tower creaked.'), ['Tzvi Hirsch', '<b>of the tower</b> tells which door.'], ['Avrumi', '<b>of the tower</b> tells about <b>creaked</b>.'], 0, '<b>of the tower</b> tells which <b>door</b>.', { c: ['Yehuda', '<b>door</b> tells which tower.'] }),
    P(TN, S('A map of the harbor hung there.'), ['map', 'harbor', 'hung'], 0, '<b>of the harbor</b> tells which <b>map</b>.')
  ],
  L3: [
    B('The bell on the tower rang.', BW, '<b>on the tower</b> goes right after bell.', ['in', 'towers'], { show: S('The bell rang. (on the tower)') }),
    B('Cody wore a coat with big pockets.', BW, '<b>with big pockets</b> goes right after coat.', ['in', 'pocket'], { show: S('Cody wore a coat. (with big pockets)') }),
    So('Which one, or not?', ['tells which one', 'does not'], [['the boat with the red sail', 0], ['the big boat', 1], ['the keeper in the tower', 0], ['the old keeper', 1]], 'A phrase after the noun tells which one. An adjective before it is not a phrase.'),
    B('The light from the tower was bright.', BW, '<b>from the tower</b> goes right after light.', ['to', 'towers'], { show: S('The light was bright. (from the tower)') })
  ],
  big: { label: 'Name the boats', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    lines: ['<b>Cody\'s harbor list, first try:</b>', 'The boat came in. The man waved. The boat was gray.', '<b>Which ones?</b> with the red sail · in the blue cap · with two masts'],
    steps: [
      B('The boat with the red sail came in.', BW, '<b>with the red sail</b> tells which boat.', ['on', 'sails'], { from: 'The boat came in.', to: '*', pay: 'On the list!' }),
      B('The man in the blue cap waved.', BW, '<b>in the blue cap</b> tells which man.', ['on', 'caps'], { from: 'The man waved.', to: '*' }),
      B('The boat with two masts was gray.', BW, '<b>with two masts</b> tells which boat.', ['in', 'mast'], { from: 'The boat was gray.', to: '*' }),
      W('Who is right?', S('The keeper of the light smiled.'), ['Avrumi', '<b>of the light</b> tells which keeper.'], ['Yehuda', '<b>of the light</b> tells about <b>smiled</b>.'], 0, '<b>of the light</b> tells which <b>keeper</b>.', { c: ['Tzvi Hirsch', '<b>light</b> tells which keeper.<br>It is just one word.'] })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>In "The bell on the tower rang," on the tower tells about rang.</b>',
    opts: ['It tells which bell.', 'It tells about tower.', 'Nothing is wrong with what he wrote.'], right: 0,
    why: '<b>on the tower</b> comes right after <b>bell</b>. It tells which bell.', pay: 'You got it!',
    fix: P(TN, S('The bell on the tower rang.'), ['bell', 'tower', 'rang'], 0, '<b>on the tower</b> tells which <b>bell</b>.') },
  mixed: [
    P('Which one sentence is right?', S('The rope was long. It was on the dock.'), ['The rope on the dock was long.', 'On the rope dock was long.', 'The rope was long it was on the dock.'], 0, 'The phrase goes after rope.'),
    P('Which one is right?', '', ['Yes, the boat is back.', 'Yes the boat is back.', 'Yes: the boat is back.'], 0, '<b>Yes</b> opens it: a comma after.'),
    P('Which word fits?', S('The boat didn\'t hit ___. (one no-word only)'), ['anything', 'nothing', 'nobody'], 0, 'didn\'t is the no-word: <b>anything</b>.'),
    P('Which word is the adverb?', S('The fog came slowly.'), ['slowly', 'came', 'the fog'], 0, '<b>slowly</b> tells how it came.')
  ],
  check: [
    T('The boy with the flashlight is Cody.', ['with', 'the', 'flashlight'], TP, '<b>with the flashlight</b> tells which boy.'),
    P(TN, S('The stairs to the lamp creaked.'), ['stairs', 'lamp', 'creaked'], 0, '<b>to the lamp</b> tells which <b>stairs</b>.'),
    B('The keeper in the tower waved.', BW, '<b>in the tower</b> goes right after keeper.', ['on', 'towers'], { show: S('The keeper waved. (in the tower)') }),
    W('Who is right?', S('The cup of tea was hot.'), ['Yehuda', '<b>of tea</b> tells which cup.<br>It comes right after cup.'], ['Tzvi Hirsch', '<b>of tea</b> tells about <b>was</b>.<br>It is near the verb.'], 0, '<b>of tea</b> tells which <b>cup</b>.', { c: ['Avrumi', '<b>tea</b> tells what is hot.'] }),
    So('Which one, or not?', ['tells which one', 'does not'], [['the dock by the tower', 0], ['the long dock', 1], ['a map of the harbor', 0], ['an old map', 1]], 'A phrase after the noun tells which one.'),
    T('The light from the tower was bright.', ['from', 'the', 'tower'], TP, '<b>from the tower</b> tells which light.'),
    P('Which words tell which one?', S('The boat with the red sail is back.'), ['with the red sail', 'the boat', 'is back'], 0, '<b>with the red sail</b> tells which boat.'),
    B('The man in the blue cap waved.', BW, '<b>in the blue cap</b> goes right after man.', ['on', 'caps'], { show: S('The man waved. (in the blue cap)') }),
    P(TN, S('The house by the water is old.'), ['house', 'water', 'is'], 0, '<b>by the water</b> tells which <b>house</b>.'),
    F('Tap every phrase that tells which one.', ['the gull on the rail', 'a gray gull', 'the boy near the bell', 'the tall boy', 'a map of the bay', 'the map'], ['the gull on the rail', 'the boy near the bell', 'a map of the bay'], 'Each phrase comes right after its noun.'),
    T('The rope on the dock was wet.', ['rope', 'on', 'the', 'dock'], 'Tap the noun and its phrase.', '<b>rope</b>, then <b>on the dock</b>.'),
    P('Which words tell which one?', S('The box under the stairs holds rope.'), ['under the stairs', 'the box', 'holds rope'], 0, '<b>under the stairs</b> tells which box.')
  ],
  done: { say: 'I can tell which one with a phrase!', pic: '/pics/core-c45-b5-ch4.webp', alt: 'The Shabbos meal and zemiros in the lighthouse',
    made: 'Cody\'s harbor list', home: 'Say: the cup with the blue stripe. Which cup is it?' }
});
