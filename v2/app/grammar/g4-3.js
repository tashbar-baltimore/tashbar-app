/* v2/app/grammar/g4-3.js: Grammar Level 4, Lesson 3: Compound subjects and compound predicates (GRAM.L04.03). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against sentences that could break them):
   - A compound subject is two subjects joined by and that share one predicate (Avrumi and Tzvi Hirsch carried the stones).
   - A compound predicate is two verbs joined by and that share one subject (Scout sniffed the cap and ran up the hill).
   - Not every "and" makes a compound part: "packed a map and a compass" joins two things, with ONE verb. Count the subjects and the verbs.
   All items are in the past tense, so joining two subjects never changes the verb (no agreement trap before Lesson 13).
   Only two parts are joined (no lists, no series commas), and no item joins two whole sentences (that is Lesson 4).
   Every join that can go in either order lists the other order in alt.
   Builds on: Level 4, Lesson 2: subjects and predicates. Engine: gr-unit.js. Story: Lost on the Ridge Trail (B2), the morning they are found. */
var T = GR.tap, B = GR.build, P = GR.pick, W = GR.who, F = GR.find;
var CP = ['the subject', 'the predicate', 'nothing'];
var WHAT = 'What is compound here?';
GRU({
  id: 'gr-g4-3', code: 'GRAM.L04.03',
  skill: 'I can find and write compound subjects and predicates.',
  builds: 'Level 4, Lesson 2: subjects and predicates',
  game: { game: 'switch-yard', skill: 'GRAM.L04.03' },
  alt: {
    'Avrumi and Tzvi Hirsch waved.': ['Tzvi Hirsch and Avrumi waved.'],
    'Avrumi and Tzvi Hirsch shivered.': ['Tzvi Hirsch and Avrumi shivered.'],
    'The drone flew up and took a picture.': ['The drone took a picture and flew up.'],
    'Reb Akiva called and waited.': ['Reb Akiva waited and called.'],
    'Nosson and Dovid told the ranger.': ['Dovid and Nosson told the ranger.'],
    'Avrumi and Tzvi Hirsch stayed put.': ['Tzvi Hirsch and Avrumi stayed put.'],
    'They built an arrow and waved a poncho.': ['They waved a poncho and built an arrow.'],
    'Scout found them and licked Tzvi Hirsch.': ['Scout licked Tzvi Hirsch and found them.'],
    'The ranger and Reb Akiva smiled.': ['Reb Akiva and the ranger smiled.'],
    'Dovid and Nosson cheered.': ['Nosson and Dovid cheered.'],
    'Scout sat and waited.': ['Scout waited and sat.']
  },
  photos: [['/pics/core-c45-b2-ch6.webp', 'The boys build an arrow of white stones at dawn'], ['/pics/core-c45-b2-ch7.webp', 'A search drone flies over the stone arrow'], ['/pics/core-c45-b2-ch8.webp', 'Scout the search dog licks Tzvi Hirsch; the ranger arrives']],
  hook: { label: 'The stone arrow', title: 'Two boys, one big job',
    pic: '/pics/core-c45-b2-ch6.webp', alt: 'At dawn Avrumi and Tzvi Hirsch build a giant arrow of white stones on the bare rock',
    pair: [{ text: '<b>Avrumi and Tzvi Hirsch</b> built an arrow.' }, { text: 'They <b>carried and stacked</b> white stones.' }], point: 'Two subjects can share one verb. Two verbs can share one subject.',
    lines: ['<b>Avrumi and Tzvi Hirsch</b> built an arrow.', 'They <b>carried and stacked</b> white stones.', 'Two subjects. Two verbs.', 'Today: <b>compound</b> parts.'] },
  hookb: P('<b>Avrumi and Tzvi Hirsch built an arrow.</b> Who built it?', '', ['only Avrumi, with no help', 'Avrumi and Tzvi Hirsch', 'only Tzvi Hirsch'], 1, 'Both boys built it. The subject has two parts: <b>Avrumi and Tzvi Hirsch</b>.', { pay: 'Both of them!' }),
  warm: [
    P('What is the simple subject?', '<b>The white stones shone in the sun.</b>', ['white', 'stones', 'sun'], 1, 'What shone? The <b>stones</b>. White tells about them.'),
    P('What is the simple predicate?', '<b>Avrumi lifted a flat stone.</b>', ['lifted', 'Avrumi', 'stone'], 0, 'What did Avrumi do? He <b>lifted</b>. That is the verb.')
  ],
  teach: [
    { label: 'compound subject', title: 'Two subjects, <em>one</em> predicate.', text: 'Avrumi and Tzvi Hirsch carried the stones.',
      steps: [['Who carried? <b>Avrumi</b> and <b>Tzvi Hirsch</b>. Two subjects!', [0, 2, 3], 'hA'],
        ['They are joined by <b>and</b>. This is a <b>compound subject</b>.', [1], 'hD'],
        ['Both subjects share one predicate: <b>carried the stones</b>.', [4, 5, 6], 'hB']],
      end: 'Compound subject: two subjects, one predicate.' },
    { label: 'compound predicate', title: 'One subject, <em>two</em> verbs.', text: 'Scout sniffed the cap and ran up the hill.',
      steps: [['What did Scout do? He <b>sniffed</b> the cap. He <b>ran</b> up the hill. Two verbs!', [1, 5], 'hD'],
        ['They are joined by <b>and</b>. This is a <b>compound predicate</b>.', [4], 'hB'],
        ['Both verbs share one subject: <b>Scout</b>.', [0], 'hA']],
      end: 'Compound predicate: one subject, two verbs.' },
    { label: 'not every and', title: 'Careful: not every <em>and</em>.', text: 'Avrumi packed a map and a compass.',
      steps: [['Here <b>and</b> joins two things he packed: <b>a map</b> and <b>a compass</b>.', [2, 3, 4, 5, 6], 'hB'],
        ['There is only one verb: <b>packed</b>. So the predicate is not compound.', [1], 'hD'],
        ['To check, count the subjects. Then count the verbs.', []]],
      end: 'Two subjects? Compound subject. Two verbs? Compound predicate.' }
  ],
  we: [
    T('The ranger and his dog climbed the hill.', ['ranger', 'dog'], 'Tap the two simple subjects.', 'Who climbed? The <b>ranger</b> and his <b>dog</b>.', { hint: 'Who climbed? Tap the main words.' }),
    W('Which one has a compound predicate?', '', ['Avrumi', 'The boys ate and rested.'], ['Tzvi Hirsch', 'The boys ate bread and cheese.'], 0, '<b>Ate</b> and <b>rested</b> are two verbs. <b>Bread and cheese</b> are two things, with one verb.', { c: ['Yehuda', 'The boys and the dog ate.'], hint: 'Count the verbs.', pay: 'Two verbs!' }),
    P(WHAT, '<b>The drone rose and turned.</b>', CP, 1, '<b>Rose</b> and <b>turned</b> are two verbs for one subject: a compound <b>predicate</b>.', { hint: 'Count the verbs.' }),
    B('Avrumi and Tzvi Hirsch waved.', 'Join them into one sentence.', 'Both waved. Join the subjects with <b>and</b>.', ['?'], { show: '<p class="spsent">Avrumi waved. Tzvi Hirsch waved.</p>', hint: 'Who waved? Put both names first.' })
  ],
  levels: ['Level 1: find the two parts', 'Level 2: subject, predicate or nothing?', 'Level 3: join two sentences'],
  L1: [
    T('Thunder and lightning filled the sky.', ['Thunder', 'lightning'], 'Tap the two simple subjects.', 'What filled the sky? <b>Thunder</b> and <b>lightning</b>.'),
    T('Tzvi Hirsch slipped and fell.', ['slipped', 'fell'], 'Tap the two verbs.', 'What did he do? He <b>slipped</b> and <b>fell</b>.'),
    T('The boys shivered and waited.', ['shivered', 'waited'], 'Tap the two verbs.', 'What did the boys do? They <b>shivered</b> and <b>waited</b>.'),
    T('Rain and wind hit the ledge.', ['Rain', 'wind'], 'Tap the two simple subjects.', 'What hit the ledge? <b>Rain</b> and <b>wind</b>.'),
    T('Avrumi read the compass and drew a map.', ['read', 'drew'], 'Tap the two verbs.', 'What did Avrumi do? He <b>read</b> the compass and <b>drew</b> a map.'),
    T('A big map and a small compass lay on the rock.', ['map', 'compass'], 'Tap the two simple subjects.', 'What lay on the rock? A <b>map</b> and a <b>compass</b>.')
  ],
  L2: [
    P(WHAT, '<b>The deer stopped and listened.</b>', CP, 1, '<b>Stopped</b> and <b>listened</b>: two verbs, one subject. A compound <b>predicate</b>.'),
    P(WHAT, '<b>Avrumi and Tzvi Hirsch slept under the ledge.</b>', CP, 0, 'Two subjects, <b>Avrumi and Tzvi Hirsch</b>, share one verb. A compound <b>subject</b>.'),
    P(WHAT, '<b>Tzvi Hirsch lost his cap and his map.</b>', CP, 2, '<b>His cap and his map</b> are two things he lost. One subject, one verb: <b>nothing</b> is compound.'),
    P(WHAT, '<b>Dovid and Nosson ran to Reb Akiva.</b>', CP, 0, 'Two subjects, <b>Dovid and Nosson</b>, share one verb. A compound <b>subject</b>.'),
    P(WHAT, '<b>The boys ate crackers and apples.</b>', CP, 2, '<b>Crackers and apples</b> are two things they ate. One verb: <b>nothing</b> is compound.'),
    P(WHAT, '<b>Scout barked and wagged his tail.</b>', CP, 1, '<b>Barked</b> and <b>wagged</b>: two verbs, one subject. A compound <b>predicate</b>.')
  ],
  L3: [
    B('Avrumi and Tzvi Hirsch shivered.', 'Join them with and.', 'Both shivered. Join the subjects: <b>Avrumi and Tzvi Hirsch</b>.', ['?'], { show: '<p class="spsent">Avrumi shivered. Tzvi Hirsch shivered.</p>' }),
    B('The drone flew up and took a picture.', 'Join them with and.', 'One subject, the drone. Join the verbs: <b>flew up and took</b>.', ['?'], { show: '<p class="spsent">The drone flew up. The drone took a picture.</p>' }),
    B('Reb Akiva called and waited.', 'Join them with and.', 'One subject. Join the verbs: <b>called and waited</b>.', ['?'], { show: '<p class="spsent">Reb Akiva called. Reb Akiva waited.</p>' }),
    B('Nosson and Dovid told the ranger.', 'Join them with and.', 'Both told. Join the subjects: <b>Nosson and Dovid</b>.', ['?'], { show: '<p class="spsent">Nosson told the ranger. Dovid told the ranger.</p>' }),
    P('Which one joins them right?', '<b>Avrumi smiled. Tzvi Hirsch smiled.</b>', ['Avrumi smiled and Tzvi Hirsch.', 'Avrumi and Tzvi Hirsch smiled.', 'Smiled Avrumi and Tzvi Hirsch.'], 1, 'Both smiled. The subjects go first, then the verb: <b>Avrumi and Tzvi Hirsch smiled.</b>'),
    P('Which one joins them right?', '<b>Scout ran. Scout barked.</b>', ['Scout and Scout ran and barked.', 'Scout ran and Scout.', 'Scout ran and barked.'], 2, 'One subject, two verbs: <b>Scout ran and barked.</b>')
  ],
  big: { label: 'Write the ranger\'s report', pic: '/pics/core-c45-b2-ch8.webp', alt: 'Scout the search dog licks Tzvi Hirsch while Ranger Morales arrives with his radio',
    lines: ['<b>The ranger\'s notes:</b>', 'Avrumi stayed put. Tzvi Hirsch stayed put. They built an arrow. They waved a poncho. Scout found them. Scout licked Tzvi Hirsch.'],
    steps: [
      F('Tap the 2 with the same predicate.', ['Avrumi stayed put.', 'Tzvi Hirsch stayed put.', 'They built an arrow.', 'They waved a poncho.', 'Scout found them.', 'Scout licked Tzvi Hirsch.'], ['Avrumi stayed put.', 'Tzvi Hirsch stayed put.'], 'Both say <b>stayed put</b>. Two subjects can share it.', { pay: 'Same predicate!' }),
      B('Avrumi and Tzvi Hirsch stayed put.', 'Join them. Make a compound subject.', 'Two subjects share <b>stayed put</b>.', ['?'], { from: 'Avrumi stayed put. Tzvi Hirsch stayed put.', to: 'Avrumi and Tzvi Hirsch stayed put.' }),
      B('They built an arrow and waved a poncho.', 'Join them. Make a compound predicate.', 'One subject, <b>they</b>, with two verbs: <b>built</b> and <b>waved</b>.', ['?'], { from: 'They built an arrow. They waved a poncho.', to: 'They built an arrow and waved a poncho.' }),
      B('Scout found them and licked Tzvi Hirsch.', 'Join them. Make a compound predicate.', 'One subject, <b>Scout</b>, with two verbs: <b>found</b> and <b>licked</b>.', ['?'], { from: 'Scout found them. Scout licked Tzvi Hirsch.', to: 'Scout found them and licked Tzvi Hirsch.' }),
      B('The ranger and Reb Akiva smiled.', 'Add a line with a compound subject.', 'Two subjects share one verb, <b>smiled</b>. Either order is right.', ['?'], { to: '*', show: '<p class="spsent">Who smiled at the end? Name two.</p>' })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin answered this. What went wrong?', wrote: '<b>Tzvi Hirsch grabbed his whistle and his cap.</b> Binyamin said: a compound predicate.',
    opts: ['He is right. It has two verbs, so the predicate is compound.', 'It has a compound subject.', 'There is one verb, grabbed. Nothing is compound.'], right: 2,
    why: '<b>His whistle and his cap</b> are two things he grabbed. There is only one verb: <b>grabbed</b>.', pay: 'One verb!',
    fix: P(WHAT, '<b>Tzvi Hirsch grabbed his whistle and his cap.</b>', CP, 2, 'One subject, one verb, <b>grabbed</b>. <b>Nothing</b> is compound.') },
  mixed: [
    P('What is the simple subject?', '<b>The tired search team rested.</b>', ['tired', 'team', 'rested'], 1, 'Who rested? The <b>team</b>. Tired and search tell about it.'),
    P('What kind of sentence is it?', '<b>Stay close to me ___</b>', ['Question', 'Statement', 'Command'], 2, 'It tells someone to do something. It is a <b>command</b>.'),
    P('Which part is missing?', '<b>Climbed the steep hill.</b>', ['the subject', 'the predicate', 'nothing: it is whole'], 0, 'Who climbed? We do not know. It needs a <b>subject</b>.')
  ],
  check: [
    T('The poncho and the stones showed the way.', ['poncho', 'stones'], 'Tap the two simple subjects.', 'What showed the way? The <b>poncho</b> and the <b>stones</b>.'),
    T('The drone beeped and landed.', ['beeped', 'landed'], 'Tap the two verbs.', 'What did the drone do? It <b>beeped</b> and <b>landed</b>.'),
    P(WHAT, '<b>Reb Akiva and Rabbi Weiss waited at camp.</b>', CP, 0, 'Two subjects share one verb, <b>waited</b>. A compound <b>subject</b>.'),
    P(WHAT, '<b>The boys rested and talked.</b>', CP, 1, '<b>Rested</b> and <b>talked</b>: two verbs, one subject. A compound <b>predicate</b>.'),
    P(WHAT, '<b>Avrumi drew the trail and the stream.</b>', CP, 2, '<b>The trail and the stream</b> are two things he drew. One verb: <b>nothing</b> is compound.'),
    B('Dovid and Nosson cheered.', 'Join them with and.', 'Both cheered. Join the subjects: <b>Dovid and Nosson</b>.', ['?'], { show: '<p class="spsent">Dovid cheered. Nosson cheered.</p>' }),
    B('Scout sat and waited.', 'Join them with and.', 'One subject, two verbs: <b>sat and waited</b>.', ['?'], { show: '<p class="spsent">Scout sat. Scout waited.</p>' }),
    W('Which one has a compound subject?', '', ['Yehuda', 'Bread and jam tasted good.'], ['Binyamin', 'He ate bread and jam for lunch today.'], 0, '<b>Bread and jam</b> is who or what tasted good: two subjects. In the other, they are two things he ate.', { c: ['Avrumi', 'He ate and smiled.'] }),
    P('Which one joins them right?', '<b>Tzvi Hirsch laughed. Avrumi laughed.</b>', ['Tzvi Hirsch laughed and Avrumi.', 'Tzvi Hirsch and Avrumi laughed.', 'Laughed Tzvi Hirsch and Avrumi.'], 1, 'Both laughed. The subjects go first: <b>Tzvi Hirsch and Avrumi laughed.</b>'),
    P(WHAT, '<b>The wind howled and shook the trees.</b>', CP, 1, '<b>Howled</b> and <b>shook</b>: two verbs, one subject. A compound <b>predicate</b>.'),
    T('The counselor and the ranger made a plan.', ['counselor', 'ranger'], 'Tap the two simple subjects.', 'Who made a plan? The <b>counselor</b> and the <b>ranger</b>.'),
    P(WHAT, '<b>Two boys and a dog walked back to camp.</b>', CP, 0, '<b>Boys</b> and <b>dog</b> share one verb, walked. A compound <b>subject</b>.')
  ],
  done: { say: 'I can join subjects and verbs!', pic: '/pics/core-c45-b2-ch7.webp', alt: 'A search drone flies over the white stone arrow on the mountain',
    made: 'The ranger\'s report, joined', home: 'Join two sentences about your day with and.' }
});
