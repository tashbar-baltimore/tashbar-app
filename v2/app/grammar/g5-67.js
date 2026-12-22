/* v2/app/grammar/g5-67.js: Grammar Level 5, Lesson 67: A phrase that tells where, when or how (GRAM.L05.54). Seat G5-TAIL (took rows 55-68 over 2026-12-22; plan grammar-3L4-G5D-PLAN.md).
   SOURCE: skill and order from her Grade 5 grammar book. Our own sentences (her rule).
   One step past g5-66 (a phrase that tells which one) and g5-58 (adverbs): a phrase can tell about the verb, like an adverb: where, when or how.
   The rules taught (each checked against words that could break them):
   - A phrase that tells about the verb answers where (under the ledge), when (at dawn) or how (with a rope).
   - It often comes after the verb or at the start.
   - Sort it from a which-one phrase: a which-one phrase sits right after a noun and tells which one.
   Break cases kept out: phrases that could tell about the noun or the verb (saw the boy with the map); a phrase right after an object noun.
   Two-right test: every verb phrase follows an intransitive verb or opens the sentence, so it can only tell about the verb. tworight.js run.
   Who's right?: Avrumi right in Together, Yehuda in the big step, Binyamin in the check.
   Builds on: g5-66: a phrase that tells which one; g5-58: adverbs. Engine: gr-unit.js.
   Story: Book B2, Ridge Trail: Tzvi Hirsch tells where, when and how it happened. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var TP = 'Tap the phrase that tells about the verb.', WH = 'Where, when or how?', WK = 'What does the phrase tell?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-67', code: 'GRAM.L05.54', shufPicks: true,
  skill: 'I can add where, when or how.',
  builds: 'g5-66: a phrase that tells which one',
  game: { game: 'switch-yard', skill: 'GRAM.L05.54' },
  alt: {
    'We waved from the ridge.': ['From the ridge we waved.'],
    'The cap rolled into the creek.': ['Into the creek the cap rolled.'],
    'We slept under the ledge.': ['Under the ledge we slept.'],
    'At dawn we built the arrow.': ['We built the arrow at dawn.'],
    'Tzvi Hirsch slid down the slope.': ['Down the slope Tzvi Hirsch slid.'],
    'Scout ran up the trail.': ['Up the trail Scout ran.'],
    'After the storm we waited.': ['We waited after the storm.']
  },
  photos: [['/pics/core-c45-b2-ch2.webp', 'Tzvi Hirsch slides down a slope after his red cap in the rain'], ['/pics/core-c45-b2-ch6.webp', 'Building a giant arrow of white stones at dawn']],
  hook: { label: 'Where did he slide?', title: 'Which one tells more?',
    pic: '/pics/core-c45-b2-ch2.webp', alt: 'Tzvi Hirsch slides down a slope after his red cap in the rain',
    pair: [{ text: 'Tzvi Hirsch slid.' }, { text: 'Tzvi Hirsch slid <b>down the slope</b>.' }], point: 'down the slope tells where he slid.',
    lines: ['Tzvi Hirsch slid.', 'Tzvi Hirsch slid down the slope.'] },
  hookb: P(WK, S('We slept under the ledge.'), ['where', 'when', 'how'], 0, '<b>under the ledge</b> tells where we slept.', { pay: 'Yes!' }),
  warm: [
    P('Which noun does the phrase tell about?', S('The cap with the red brim fell.'), ['cap', 'brim', 'fell'], 0, '<b>with the red brim</b> tells which <b>cap</b>.'),
    P('Which word is the adverb?', S('The rain fell hard.'), ['hard', 'fell', 'the rain'], 0, '<b>hard</b> tells how it fell.')
  ],
  teach: [
    { label: 'where', title: 'Where?', text: 'Tzvi Hirsch slid down the slope.',
      steps: [['The verb: <b>slid</b>.', [2], 'hA'],
        ['Where did he slide? <b>down the slope</b>.', [3, 4, 5], 'hB']],
      end: 'It tells about the verb.' },
    { label: 'when', title: 'When?', text: 'At dawn we built the arrow.',
      steps: [['The verb: <b>built</b>.', [3], 'hA'],
        ['When? <b>At dawn</b>.', [0, 1], 'hB']],
      end: 'It can come first.' },
    { label: 'how', title: 'How?', text: 'Avrumi climbed with a rope.',
      steps: [['The verb: <b>climbed</b>.', [1], 'hA'],
        ['How? <b>with a rope</b>.', [2, 3, 4], 'hB']],
      end: 'Where, when or how: it tells about the verb.' }
  ],
  we: [
    T('Scout ran up the trail.', ['up', 'the', 'trail'], TP, '<b>up the trail</b> tells where Scout ran.', { hint: 'Where did Scout run?' }),
    P(WK, S('After the storm we waited.'), ['when', 'where', 'how'], 0, '<b>After the storm</b> tells when.', { hint: 'Ask where, when or how.' }),
    W('Who is right?', S('The boys hiked with sticks.'), ['Avrumi', '<b>with sticks</b> tells how they hiked.<br>It tells about the verb.'], ['Yehuda', '<b>with sticks</b> tells which boys.<br>It is a which-one phrase.'], 0, '<b>with sticks</b> tells about <b>hiked</b>.', { c: ['Binyamin', '<b>sticks</b> is the verb.<br>It holds on.'], hint: 'Does it come right after a noun?', pay: 'Avrumi got it!' }),
    B('We slept under the ledge.', 'Add the phrase. Build it.', '<b>under the ledge</b> tells where we slept.', ['on', 'ledges'], { show: S('We slept. (under the ledge)') })
  ],
  levels: ['Level 1: find it', 'Level 2: where, when or how', 'Level 3: which one, or the verb?'],
  L1: [
    T('The drone flew over the ridge.', ['over', 'the', 'ridge'], TP, '<b>over the ridge</b> tells where it flew.'),
    T('At noon the ranger came.', ['At', 'noon'], TP, '<b>At noon</b> tells when he came.'),
    P('Which words tell about the verb?', S('Avrumi spoke in a whisper.'), ['in a whisper', 'Avrumi spoke', 'spoke in'], 0, '<b>in a whisper</b> tells how he spoke.'),
    T('We waited until morning.', ['until', 'morning'], TP, '<b>until morning</b> tells when.')
  ],
  L2: [
    So(WH, ['where', 'when', 'how'], [['under the ledge', 0], ['at dawn', 1], ['with a rope', 2], ['down the slope', 0], ['after the storm', 1], ['in a whisper', 2]], 'Where: under, down. When: at dawn, after. How: with, in a whisper.'),
    P(WK, S('Scout barked with joy.'), ['how', 'where', 'when'], 0, '<b>with joy</b> tells how he barked.'),
    B('At dawn we built the arrow.', 'Add the phrase. Build it.', '<b>At dawn</b> tells when.', ['On', 'dawns'], { show: S('We built the arrow. (at dawn)') }),
    P(WK, S('The cap rolled into the creek.'), ['where', 'when', 'how'], 0, '<b>into the creek</b> tells where it rolled.')
  ],
  L3: [
    So('Which one, or about the verb?', ['tells which one', 'tells about the verb'], [['The cap with the red brim fell.', 0], ['The cap fell into the creek.', 1], ['The boy near the rock waved.', 0], ['We waved from the ridge.', 1]], 'Right after a noun: which one. About the verb: where, when or how.'),
    W('Who is right?', S('The stones on the slab were white.'), ['Avrumi', '<b>on the slab</b> tells which stones.<br>It comes right after stones.'], ['Binyamin', '<b>on the slab</b> tells where.<br>It tells about were.'], 0, '<b>on the slab</b> tells which <b>stones</b>.', { c: ['Yehuda', '<b>slab</b> tells which white.'] }),
    B('Tzvi Hirsch slid down the slope.', 'Add the phrase. Build it.', '<b>down the slope</b> tells where he slid.', ['up', 'slopes'], { show: S('Tzvi Hirsch slid. (down the slope)') }),
    T('After the storm we waited.', ['After', 'the', 'storm'], TP, '<b>After the storm</b> tells when.')
  ],
  big: { label: 'Tell where, when and how', pic: '/pics/core-c45-b2-ch6.webp', alt: 'Building a giant arrow of white stones at dawn',
    lines: ['<b>Tzvi Hirsch\'s story, first try:</b>', 'We built the arrow. Scout ran. We waited.', '<b>Add:</b> at dawn · up the trail · after the storm'],
    steps: [
      B('At dawn we built the arrow.', 'Put in: at dawn. Build it.', '<b>At dawn</b> tells when.', ['On', 'dawns'], { from: 'We built the arrow.', to: '*', pay: 'In the story!' }),
      B('Scout ran up the trail.', 'Put in: up the trail. Build it.', '<b>up the trail</b> tells where.', ['down', 'trails'], { from: 'Scout ran.', to: '*' }),
      B('After the storm we waited.', 'Put in: after the storm. Build it.', '<b>After the storm</b> tells when.', ['Before', 'storms'], { from: 'We waited.', to: '*' }),
      W('Who is right?', S('The boys crossed with care.'), ['Yehuda', '<b>with care</b> tells how they crossed.<br>It tells about the verb.'], ['Binyamin', '<b>with care</b> tells which boys.<br>It is a which-one phrase.'], 0, '<b>with care</b> tells about <b>crossed</b>.', { c: ['Avrumi', '<b>care</b> is the verb.<br>It means to mind.'] })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote this. What went wrong?', wrote: 'Dovid wrote: <b>In "Scout ran up the trail," up the trail tells which Scout.</b>',
    opts: ['It tells where Scout ran.', 'It tells which trail.', 'Nothing is wrong with what he wrote.'], right: 0,
    why: '<b>up the trail</b> tells about <b>ran</b>: where.', pay: 'You got it!',
    fix: P(WK, S('Scout ran up the trail.'), ['where', 'when', 'how'], 0, '<b>up the trail</b> tells where.') },
  mixed: [
    P('Which noun does the phrase tell about?', S('The man in the cap waved.'), ['man', 'cap', 'waved'], 0, '<b>in the cap</b> tells which <b>man</b>.'),
    P('Which one is right?', '', ['First, we packed.', 'First we, packed.', 'First: we packed.'], 0, '<b>First</b> opens it: a comma after.'),
    P('Which one sentence is right?', S('The arrow was big. It was on the slab.'), ['The arrow on the slab was big.', 'On the arrow slab was big.', 'The arrow was big it was on the slab.'], 0, 'The phrase goes after arrow.'),
    P('Which word tells how much?', S('The slope was too steep.'), ['too', 'steep', 'the slope'], 0, '<b>too</b> tells how steep.')
  ],
  check: [
    T('The ranger came at noon.', ['at', 'noon'], TP, '<b>at noon</b> tells when.'),
    P(WK, S('Avrumi climbed with a rope.'), ['how', 'where', 'when'], 0, '<b>with a rope</b> tells how.'),
    B('We waved from the ridge.', 'Add the phrase. Build it.', '<b>from the ridge</b> tells where.', ['to', 'ridges'], { show: S('We waved. (from the ridge)') }),
    W('Who is right?', S('The drone flew over the ridge.'), ['Binyamin', '<b>over the ridge</b> tells where it flew.'], ['Avrumi', '<b>over the ridge</b> tells which drone.'], 0, '<b>over the ridge</b> tells about <b>flew</b>.', { c: ['Yehuda', '<b>ridge</b> tells how it flew.'] }),
    So(WH, ['where', 'when', 'how'], [['into the creek', 0], ['until morning', 1], ['with joy', 2], ['over the ridge', 0]], 'Where: into, over. When: until. How: with.'),
    T('At sunset the bell rang.', ['At', 'sunset'], TP, '<b>At sunset</b> tells when.'),
    So('Which one, or about the verb?', ['tells which one', 'tells about the verb'], [['The dog with the vest barked.', 0], ['The dog barked with joy.', 1], ['The cap in the creek was red.', 0], ['We slept under the ledge.', 1]], 'Right after a noun: which one. About the verb: where, when or how.'),
    P(WK, S('We waited until morning.'), ['when', 'where', 'how'], 0, '<b>until morning</b> tells when.'),
    B('The cap rolled into the creek.', 'Add the phrase. Build it.', '<b>into the creek</b> tells where.', ['onto', 'creeks'], { show: S('The cap rolled. (into the creek)') }),
    T('Scout barked with joy.', ['with', 'joy'], TP, '<b>with joy</b> tells how.'),
    P('Which words tell about the verb?', S('The boys hiked in the rain.'), ['in the rain', 'the boys', 'hiked in'], 0, '<b>in the rain</b> tells about hiked.'),
    P(WK, S('Tzvi Hirsch slid down the slope.'), ['where', 'when', 'how'], 0, '<b>down the slope</b> tells where.')
  ],
  done: { say: 'I can add where, when or how!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    made: 'Tzvi Hirsch\'s story', home: 'Say where you sleep. Use a phrase: in my room.' }
});
