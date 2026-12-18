/* v2/app/grammar/g5-13.js: Grammar Level 5, Lesson 13: Concrete and abstract nouns (GRAM.L05.11). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 16. Our own sentences (her rule).
   One step past Lesson 12 (common and proper nouns): here he sorts nouns a second way, by whether he can sense the thing.
   The rules taught (each checked against words that could break them):
   - A concrete noun names something you can see, hear, touch, smell or taste (rope, thunder, sea, soup).
   - An abstract noun names an idea or a feeling you cannot sense (fear, courage, kindness, hope).
   - Endings like -ness, -ty, -ry, -ence often turn a describing word into an abstract noun (kind, kindness; honest,
     honesty; brave, bravery; patient, patience). "Often", never "always" (business, witness: never shown).
   Break cases kept out: words that are both (light, sound, time, music, help, sleep); feelings that are also verbs in
   the sentence (he hoped: only "hope" as a noun, after a/the/his/great); weather words that are felt (wind) are
   concrete and stay out of the abstract pile; storm stays concrete (seen and heard).
   Two-right test: every sort word fits one pile only, read against both rules; every tap names only abstract nouns,
   and the sentence has no other idea word; builds give one abstract noun tile and its describing word as the decoy,
   so the line with the decoy is wrong English.
   Who's right?: Avrumi right in Together, Tzvi Hirsch in the big step, Yehuda in the check (rotation plan in the
   3L3 HANDOFF).
   Builds on: Level 5, Lesson 12: common and proper nouns. Engine: gr-unit.js.
   Story: Book B5, the lighthouse on iron legs (the storm, Reb Shimon's kindness, the rescue, the thank-you to
   Captain Turner); weekday chapters only. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var CA = 'What is the bold word?', CAO = ['a concrete noun', 'an abstract noun', 'not a noun'];
var AB = 'Build it with the idea word.';
var sp = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-13', code: 'GRAM.L05.11', shufPicks: true,
  skill: 'I can tell a concrete noun from an abstract noun.',
  builds: 'Level 5, Lesson 12: common and proper nouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.11' },
  alt: { 'The boys showed bravery in the storm.': ['In the storm the boys showed bravery.'], 'We felt great joy at the dock.': ['At the dock we felt great joy.'] },   /* other right orders (GRAM-G5-C review, 3L4): a time or place phrase moved to the front or back; FIX4 */
  photos: [['/pics/core-c45-b5-ch2.webp', 'The workboat in steep waves; Reb Shimon on the radio'], ['/pics/core-c45-b5-ch9.webp', 'Captain Turner shakes hands with the boys; Cody beside him'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'Touch it or not?', title: 'Can you hold courage?',
    pic: '/pics/core-c45-b5-ch2.webp', alt: 'The workboat in steep waves; Reb Shimon on the radio',
    pair: [{ text: 'Nosson held the <b>rope</b>.' }, { text: 'Nosson held on to his <b>courage</b>.' }], point: 'You can touch a rope. You cannot touch courage.',
    lines: ['Nosson held the <b>rope</b>.', 'Nosson held on to his <b>courage</b>.'] },
  hookb: P(CA, 'Nosson held on to his <b>courage</b>.', CAO, 1, 'You cannot see or touch courage. It is an <b>abstract</b> noun.', { pay: 'Deep thinking!' }),
  warm: [
    P('What is the bold word?', 'We tied the boat to the <b>dock</b>.', ['a common noun', 'a proper noun', 'an abstract noun'], 0, 'Any dock: a <b>common</b> noun.'),
    P('Which noun is proper?', '<b>The gulls followed Cody home.</b>', ['gulls', 'Cody', 'home'], 1, '<b>Cody</b> is a name.')
  ],
  teach: [
    { label: 'two kinds', title: 'Touch it, or think it?', text: 'Nosson held the rope. He felt fear.',
      steps: [['You can see and touch the <b>rope</b>.', [3], 'hA'],
        ['You cannot touch <b>fear</b>. It is a feeling.', [7], 'hB'],
        ['Both are nouns.', [3, 7], 'hD']],
      end: 'Concrete: you can sense it. Abstract: an idea or feeling.' },
    { label: 'five senses', title: 'Any sense counts.', text: 'We heard thunder and smelled the sea.',
      steps: [['You hear <b>thunder</b>. It is concrete.', [2], 'hA'],
        ['You smell the <b>sea</b>. It is concrete.', [6], 'hA'],
        ['See, hear, touch, smell or taste: all count.', [1, 4], 'hD']],
      end: 'If you can sense it, it is concrete.' },
    { label: 'kind and kindness', title: 'From a describing word', text: 'Reb Shimon was kind. We thanked him for his kindness.',
      steps: [['<b>Kind</b> describes him.', [3], 'hB'],
        ['<b>Kindness</b> is the idea. It is a noun.', [10], 'hA'],
        ['Endings like <b>-ness</b> often make abstract nouns.', [10], 'hD']],
      end: 'Kind, kindness. Brave, bravery. Patient, patience.' },
    { label: 'ask the question', title: 'Ask: can I sense it?', text: 'Courage helped the boys climb the ladder.',
      steps: [['Can you touch <b>courage</b>? No. Abstract.', [0], 'hB'],
        ['Can you touch the <b>ladder</b>? Yes. Concrete.', [6], 'hA'],
        ['And the <b>boys</b>? Concrete too.', [3], 'hA']],
      end: 'Ask one question: can I see, hear, touch, smell or taste it?' }
  ],
  we: [
    W('Who is right?', 'Which one is an abstract noun?', ['Yehuda', 'Thunder<br>You cannot touch it.'], ['Avrumi', 'Hope<br>It is a feeling, not a thing.'], 1, 'You can hear thunder, so it is concrete. <b>Hope</b> is a feeling: abstract.', { c: ['Binyamin', 'Fog<br>It is hard to hold.'], hint: 'Can you sense it at all?', pay: 'Avrumi got it!' }),
    P(CA, 'The <b>bell</b> rang across the water.', CAO, 0, 'You can see and hear a bell: <b>concrete</b>.', { hint: 'Can you sense it?' }),
    So('Sort the nouns.', ['Concrete', 'Abstract'], [['lighthouse', 0], ['fear', 1], ['soup', 0], ['friendship', 1]], 'Concrete: <b>lighthouse, soup</b>. Abstract: <b>fear, friendship</b>.', { hint: 'Can you see, hear, touch, smell or taste it?' }),
    B('Reb Shimon showed great kindness.', AB, '<b>Kindness</b> is the noun. Kind only describes.', ['kind'], { show: sp('Reb Shimon showed great ___. (kind)'), hint: 'Which word is the noun?' })
  ],
  levels: ['Level 1: concrete or abstract?', 'Level 2: find the abstract noun', 'Level 3: build with the idea word'],
  L1: [
    P(CA, 'The <b>waves</b> splashed the deck.', CAO, 0, 'You can see and hear waves: <b>concrete</b>.'),
    P(CA, 'The boys felt great <b>joy</b>.', CAO, 1, 'Joy is a feeling: <b>abstract</b>.'),
    P(CA, 'The keeper was very <b>brave</b>.', CAO, 2, '<b>Brave</b> describes him. It is <b>not a noun</b>.'),
    P(CA, 'We smelled the hot <b>soup</b>.', CAO, 0, 'You can smell and taste soup: <b>concrete</b>.'),
    P(CA, 'Cody told the truth with <b>honesty</b>.', CAO, 1, 'Honesty is an idea: <b>abstract</b>.'),
    So('Sort the nouns.', ['Concrete', 'Abstract'], [['ladder', 0], ['courage', 1], ['thunder', 0], ['patience', 1], ['gull', 0], ['trust', 1]], 'Concrete: <b>ladder, thunder, gull</b>. Abstract: <b>courage, patience, trust</b>.')
  ],
  L2: [
    P('Which noun is abstract?', '<b>The boys waited with patience on the deck.</b>', ['boys', 'patience', 'deck'], 1, '<b>Patience</b> is an idea. You can see the boys and the deck.'),
    P('Which noun is abstract?', '<b>Our fear faded when the lamp came on.</b>', ['fear', 'lamp', 'when'], 0, '<b>Fear</b> is a feeling.'),
    P('Which noun is abstract?', '<b>The keeper felt hope when he saw the boat.</b>', ['keeper', 'hope', 'boat'], 1, '<b>Hope</b> is a feeling. You can see the keeper and the boat.'),
    T('The boys felt fear, but their courage grew.', ['fear', 'courage'], 'Tap every abstract noun.', 'Feelings and ideas: <b>fear</b> and <b>courage</b>. You can see the boys.'),
    T('Reb Shimon gave us soup and kindness.', ['kindness'], 'Tap the abstract noun.', '<b>Kindness</b> is an idea. You can taste the soup.'),
    So('Sort the nouns.', ['Concrete', 'Abstract'], [['radio', 0], ['hope', 1], ['logbook', 0], ['bravery', 1]], 'Concrete: <b>radio, logbook</b>. Abstract: <b>hope, bravery</b>.')
  ],
  L3: [
    B('The boys showed bravery in the storm.', AB, '<b>Bravery</b> is the noun.', ['brave'], { show: sp('The boys showed ___ in the storm. (brave)') }),
    B('We felt great joy at the dock.', AB, '<b>Joy</b> is the noun.', ['joyful'], { show: sp('We felt great ___ at the dock. (joyful)') }),
    B('Cody spoke with honesty.', AB, '<b>Honesty</b> is the noun.', ['honest'], { show: sp('Cody spoke with ___. (honest)') }),
    B('Reb Shimon waited with patience.', AB, '<b>Patience</b> is the noun.', ['patient'], { show: sp('Reb Shimon waited with ___. (patient)') })
  ],
  big: { label: 'Write the thank-you note', pic: '/pics/core-c45-b5-ch9.webp', alt: 'Captain Turner shakes hands with the boys; Cody beside him',
    lines: ['<b>The boys\' thank-you note to Captain Turner, first try:</b>', 'You were kind. You were brave. We were joyful. You were patient.'],
    steps: [
      B('Thank you for your kindness.', AB, 'From kind: <b>kindness</b>.', ['kind'], { from: 'You were kind.', to: 'Thank you for your kindness.', pay: 'Warm!' }),
      B('Your bravery kept us safe.', AB, 'From brave: <b>bravery</b>.', ['brave'], { from: 'You were brave.', to: 'Your bravery kept us safe.' }),
      B('We felt great joy at the dock.', AB, 'From joyful: <b>joy</b>.', ['joyful'], { from: 'We were joyful.', to: 'We felt great joy at the dock.' }),
      B('We will remember your patience.', AB, 'From patient: <b>patience</b>.', ['patient'], { from: 'You were patient.', to: 'We will remember your patience.' }),
      W('Who is right?', 'Which noun in the note is concrete?', ['Binyamin', 'Patience<br>Everyone can see it.'], ['Tzvi Hirsch', 'Dock<br>You can see and touch it.'], 1, 'You can see and touch a <b>dock</b>: concrete.', { c: ['Avrumi', 'Joy<br>You can see a smile.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda sorted these. What went wrong?', wrote: 'Yehuda wrote: <b>Abstract nouns: hope, thunder, courage</b>',
    opts: ['You can hear thunder. It is concrete.', 'Hope is concrete.', 'Nothing. It is right.'], right: 0,
    why: 'You cannot touch thunder, but you can <b>hear</b> it. Any sense makes it <b>concrete</b>.', pay: 'Sharp ears!',
    fix: B('We heard the thunder.', 'Build a sentence about it.', 'Thunder is something you hear.', ['hope']) },
  mixed: [
    P('What is the bold word?', 'We met <b>Captain Turner</b> at the dock.', ['a common noun', 'a proper noun', 'an abstract noun'], 1, 'A title with a name: <b>proper</b>.'),
    P('What is it?', '<b>Because the storm was strong.</b>', ['a run-on', 'a fragment', 'a whole sentence'], 1, 'Because the storm was strong, what? A <b>fragment</b>.'),
    P('Which word fits the meaning?', '<b>We will sail home ___ the wind drops.</b> (only maybe)', ['if', 'because', 'before'], 0, 'Only maybe: <b>if</b>.'),
    P('Which one says it all, with no repeats?', '<b>Cody had a rope. The rope was long.</b>', ['Cody had a rope.', 'Cody had a long rope.', 'Cody had a rope, the rope was long.'], 1, '<b>Cody had a long rope.</b>')
  ],
  check: [
    P(CA, 'The <b>fog</b> covered the bay.', CAO, 0, 'You can see fog: <b>concrete</b>.'),
    P(CA, 'The boys felt deep <b>trust</b>.', CAO, 1, 'Trust is a feeling: <b>abstract</b>.'),
    P(CA, 'The sea was very <b>rough</b>.', CAO, 2, '<b>Rough</b> describes the sea: <b>not a noun</b>.'),
    P('Which noun is abstract?', '<b>Nosson rang the bell with pride.</b>', ['Nosson', 'bell', 'pride'], 2, '<b>Pride</b> is a feeling.'),
    So('Sort the nouns.', ['Concrete', 'Abstract'], [['deck', 0], ['kindness', 1], ['thunder', 0], ['hope', 1]], 'Concrete: <b>deck, thunder</b>. Abstract: <b>kindness, hope</b>.'),
    T('Their friendship gave the boys courage.', ['friendship', 'courage'], 'Tap every abstract noun.', 'Ideas: <b>friendship</b> and <b>courage</b>.'),
    B('The captain thanked us for our honesty.', AB, '<b>Honesty</b> is the noun.', ['honest'], { show: sp('The captain thanked us for our ___. (honest)') }),
    B('Reb Shimon spoke with patience.', AB, '<b>Patience</b> is the noun.', ['patient'], { show: sp('Reb Shimon spoke with ___. (patient)') }),
    P('Which noun is concrete?', '<b>With courage, Cody climbed the ladder.</b>', ['courage', 'ladder', 'climbed'], 1, 'You can see and touch the <b>ladder</b>.'),
    W('Who is right?', 'Which one is a concrete noun?', ['Tzvi Hirsch', 'Bravery<br>You can see a brave boy.'], ['Yehuda', 'Smoke<br>You can see and smell it.'], 1, 'You can see and smell <b>smoke</b>: concrete. Bravery is an idea.', { c: ['Avrumi', 'Fear<br>It can be very big.'] })
  ],
  done: { say: 'I can tell concrete from abstract!', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    made: 'The boys\' thank-you note', home: 'Name one thing you can touch and one you cannot.' }
});
