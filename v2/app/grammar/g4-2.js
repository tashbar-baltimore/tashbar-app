/* v2/app/grammar/g4-2.js: Grammar Level 4, Lesson 2: Complete and simple subjects and predicates (GRAM.L04.02). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (each checked against sentences that could break it):
   - The complete subject is all the words that tell who or what the sentence is about. The simple subject is its main word (a noun or a name; a name like Tzvi Hirsch counts as one).
   - The complete predicate is all the words that tell what the subject does. The simple predicate is the verb.
   - Find the verb first, then ask who or what did it. "Here the line goes just before the verb" is said only of the sentence on screen (not a rule: questions and "quickly ran" break it).
   Items avoid helping verbs (was running) and words before the verb (quickly ran), so every simple predicate has one right answer;
   build items keep one article each, so a swapped order is never also a right sentence.
   Builds on: Level 3, subjects and predicates (GRAM.L03.05, L03.08). Engine: gr-unit.js. Story: Lost on the Ridge Trail (B2), the night under the ledge. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var SP = ['Complete subject', 'Complete predicate'];
var MISS = ['the subject', 'the predicate', 'nothing: it is whole'];
GRU({
  id: 'gr-g4-2', code: 'GRAM.L04.02',
  skill: 'I can find the complete and simple subject and predicate.',
  builds: 'Level 3: subjects and predicates',
  game: { game: 'switch-yard', skill: 'GRAM.L04.02' },
  alt: { 'The stars came out.': ['The moon came out.'], 'Ranger Morales held up the red cap.': ['Ranger Morales held the red cap up.'] },
  photos: [['/pics/core-c45-b2-ch4.webp', 'Everything from the packs laid out on a poncho'], ['/pics/core-c45-b2-ch5.webp', 'Night under the rock ledge, stars above'], ['/pics/core-c45-b2-ch6.webp', 'The boys build an arrow of white stones at dawn']],
  hook: { label: 'What is in the packs?', title: 'What do they have?',
    pic: '/pics/core-c45-b2-ch4.webp', alt: 'Everything from the two packs is laid out on an orange poncho; a deer runs off',
    pair: [{ text: 'The <b>whistle</b> works.' }, { text: '<b>The old silver whistle</b> still works.' }], point: 'The subject can be one main word or a whole part. Both tell who or what.',
    lines: ['The boys empty their packs.', '<b>The old silver whistle</b> still works.', 'Every sentence has two parts.', 'Today: the <b>whole part</b> and its <b>main word</b>.'] },
  hookb: P('<b>The wet map tore in half.</b> What is it about?', '', ['tore in half', 'the wet map', 'in half'], 1, 'It is about <b>the wet map</b>. That is the subject.', { pay: 'The map!' }),
  warm: [
    P('Which part is the subject?', '<b>Avrumi found his compass.</b>', ['Avrumi', 'found his compass', 'his compass'], 0, 'Who is it about? <b>Avrumi</b>. That is the subject.'),
    P('Which part is the predicate?', '<b>The rain stopped at night.</b>', ['The rain', 'stopped at night', 'The rain stopped'], 1, 'What did the rain do? It <b>stopped at night</b>. That is the predicate.')
  ],
  teach: [
    { label: 'complete and simple subject', title: 'The subject and its <em>main word</em>.', text: 'The tall pine trees swayed in the wind.',
      steps: [['What swayed? <b>The tall pine trees</b>. All these words are the <b>complete subject</b>.', [0, 1, 2, 3], 'hA'],
        ['The main word is <b>trees</b>. It is the <b>simple subject</b>.', [3], 'hD'],
        ['The other words just tell more about the trees.', [0, 1, 2], 'hA']],
      end: 'Complete subject: all the words. Simple subject: the main word.' },
    { label: 'complete and simple predicate', title: 'The predicate and its <em>verb</em>.', text: 'Tzvi Hirsch packed his red cap.',
      steps: [['What did he do? <b>Packed his red cap</b>. That is the <b>complete predicate</b>.', [2, 3, 4, 5], 'hB'],
        ['The verb is <b>packed</b>. It is the <b>simple predicate</b>.', [2], 'hD'],
        ['The subject is a name: <b>Tzvi Hirsch</b>. A name counts as one main word.', [0, 1], 'hA']],
      end: 'Complete predicate: all of it. Simple predicate: the verb.' },
    { label: 'find the verb first', title: 'Find the <em>verb</em> first.', text: 'A small deer ran into the woods.',
      steps: [['Find the verb: <b>ran</b>. That is the simple predicate.', [3], 'hD'],
        ['Who ran? <b>A small deer</b>. That is the complete subject. Its main word is <b>deer</b>.', [0, 1, 2], 'hA'],
        ['Here the predicate is the verb and the words after it: <b>ran into the woods</b>.', [3, 4, 5, 6], 'hB']],
      end: 'Find the verb. Then ask: who or what did it?' }
  ],
  we: [
    T('The cold wet boys sat under the rock.', ['The', 'cold', 'wet', 'boys'], 'Tap every word in the complete subject.', 'Who sat? <b>The cold wet boys</b>.', { hint: 'Who sat under the rock?' }),
    W('What is the simple subject? <b>The cold wet boys sat under the rock.</b>', '', ['Avrumi', 'cold'], ['Tzvi Hirsch', 'boys'], 1, 'Who sat? The <b>boys</b>. Cold and wet just tell about them.', { c: ['Yehuda', 'wet'], hint: 'Which word names who sat?', pay: 'Boys!' }),
    P('What is the simple predicate?', '<b>Avrumi spread the poncho on the rock.</b>', ['spread', 'the poncho', 'on the rock'], 0, 'What did Avrumi do? He <b>spread</b> it. That is the verb.', { hint: 'Find the verb.' }),
    So('Sort: subject or predicate?', SP, [['the orange poncho', 0], ['kept them dry', 1], ['two wet boys', 0], ['looked at the stars', 1]], 'Who or what: <b>the orange poncho, two wet boys</b>. What they did: <b>kept them dry, looked at the stars</b>.', { hint: 'Does it name, or tell what happened?' })
  ],
  levels: ['Level 1: the complete parts', 'Level 2: the main words', 'Level 3: what is missing?'],
  L1: [
    T('The bright stars filled the sky.', ['The', 'bright', 'stars'], 'Tap every word in the complete subject.', 'What filled the sky? <b>The bright stars</b>.'),
    T('Avrumi drew a new map.', ['drew', 'a', 'new', 'map'], 'Tap every word in the complete predicate.', 'What did Avrumi do? He <b>drew a new map</b>.'),
    T('A cold wind blew all night.', ['blew', 'all', 'night'], 'Tap every word in the complete predicate.', 'What did the wind do? It <b>blew all night</b>.'),
    T('Two hungry boys shared one apple.', ['Two', 'hungry', 'boys'], 'Tap every word in the complete subject.', 'Who shared? <b>Two hungry boys</b>.'),
    So('Sort: subject or predicate?', SP, [['the big gray rock', 0], ['hid them from the rain', 1], ['a loud crack of thunder', 0], ['shook the ground', 1]], 'Who or what: <b>the big gray rock, a loud crack of thunder</b>. What happened: <b>hid them, shook the ground</b>.'),
    P('Which is the complete subject?', '<b>The old blue compass pointed north.</b>', ['compass', 'The old blue compass', 'pointed north'], 1, 'All the words that tell what pointed: <b>The old blue compass</b>.')
  ],
  L2: [
    P('What is the simple subject?', '<b>The heavy wet packs sat by the rock.</b>', ['heavy', 'packs', 'rock'], 1, 'What sat? The <b>packs</b>. Heavy and wet tell about them.'),
    P('What is the simple predicate?', '<b>Tzvi Hirsch counted the stars.</b>', ['Tzvi Hirsch', 'counted', 'stars'], 1, 'What did he do? He <b>counted</b>. That is the verb.'),
    P('What is the simple subject?', '<b>A tiny brown mouse ran past.</b>', ['tiny', 'brown', 'mouse'], 2, 'What ran past? A <b>mouse</b>. Tiny and brown tell about it.'),
    P('What is the simple predicate?', '<b>The boys whispered in the dark.</b>', ['whispered', 'boys', 'dark'], 0, 'What did the boys do? They <b>whispered</b>. That is the verb.'),
    W('What is the simple subject? <b>Avrumi\'s old map tore.</b>', '', ['Yehuda', 'map'], ['Binyamin', 'Avrumi\'s'], 0, 'What tore? The <b>map</b>. Avrumi\'s just tells whose map.', { c: ['Dovid', 'old'] }),
    P('What is the simple predicate?', '<b>The ranger\'s dog sniffed the cap.</b>', ['dog', 'cap', 'sniffed'], 2, 'What did the dog do? It <b>sniffed</b>. That is the verb.')
  ],
  L3: [
    P('Which part is missing?', '<b>Slept under the ledge.</b>', MISS, 0, 'Who slept? We do not know. It needs a <b>subject</b>.'),
    P('Which part is missing?', '<b>The wet and tired boys.</b>', MISS, 1, 'What did the boys do? We do not know. It needs a <b>predicate</b>.'),
    P('Which part is missing?', '<b>Under the big ledge.</b>', ['only the subject', 'only the predicate', 'both parts'], 2, 'It does not say who, and it does not say what happened. It needs <b>both parts</b>.'),
    B('The boys stacked the stones.', 'Add a subject. Build the sentence.', 'Who stacked? <b>The boys</b>. Now it is a sentence.', ['?'], { show: '<p class="spsent">Fragment: <b>stacked the stones.</b></p>' }),
    B('Reb Akiva\'s whistle woke the camp.', 'Add a subject. Build the sentence.', 'What woke the camp? <b>Reb Akiva\'s whistle</b>.', ['?'], { show: '<p class="spsent">Fragment: <b>woke the camp.</b></p>' }),
    B('Ranger Morales held up the red cap.', 'Add a predicate. Build the sentence.', 'What did he do? He <b>held up the red cap</b>.', ['?'], { show: '<p class="spsent">Fragment: <b>Ranger Morales.</b></p>' })
  ],
  big: { label: 'Fix Avrumi\'s night notes', pic: '/pics/core-c45-b2-ch5.webp', alt: 'Night under the rock ledge; the boys look up at the Big Dipper and a far light',
    lines: ['<b>Avrumi\'s night notes:</b>', 'Avrumi counted our food. Shared one apple. A deer ran past the rock. The tall pine trees. Slept under the ledge.'],
    steps: [
      F('Tap the 3 fragments.', ['Avrumi counted our food.', 'Shared one apple.', 'A deer ran past the rock.', 'The tall pine trees.', 'Slept under the ledge.'], ['Shared one apple.', 'The tall pine trees.', 'Slept under the ledge.'], 'Two have no subject (who shared? Who slept?). One has no predicate (what did the trees do?).', { pay: 'You found all three!' }),
      B('We shared one apple.', 'Fix it. Add the missing part.', 'Who shared? <b>We</b>. Now it has a subject.', ['?'], { from: 'Shared one apple.', to: 'We shared one apple.' }),
      B('The tall pine trees swayed.', 'Fix it. Add the missing part.', 'What did the trees do? They <b>swayed</b>. Now it has a predicate.', ['?'], { from: 'The tall pine trees.', to: 'The tall pine trees swayed.' }),
      B('The boys slept under the ledge.', 'Fix it. Add the missing part.', 'Who slept? <b>The boys</b>. Now it has a subject.', ['?'], { from: 'Slept under the ledge.', to: 'The boys slept under the ledge.' }),
      B('The stars came out.', 'Add a sentence about the night.', 'It has a subject (the stars or the moon) and a predicate (came out).', ['moon', '?'], { to: '*', show: '<p class="spsent">Use both parts: who or what, and what it did.</p>' })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda answered this. What went wrong?', wrote: 'The simple subject of <b>The big gray rock kept us dry.</b> Yehuda said: <b>gray</b>.',
    opts: ['Gray is right, because it is the first word that tells about the rock.', 'Gray tells about the rock. The main word is rock.', 'The simple subject is kept.'], right: 1,
    why: 'What kept us dry? The <b>rock</b>. Big and gray just tell about it.', pay: 'Rock!',
    fix: P('What is the simple subject?', '<b>The big gray rock kept us dry.</b>', ['gray', 'rock', 'dry'], 1, 'What kept us dry? The <b>rock</b>.') },
  mixed: [
    P('What kind of sentence is it?', '<b>How dark the night is ___</b>', ['Question', 'Command', 'Exclamation'], 2, 'It does not ask. It shows strong feeling. It is an <b>exclamation</b>.'),
    P('Sentence or fragment?', '<b>Next to the stream.</b>', ['a sentence', 'a question', 'a fragment'], 2, 'It does not say who did what. It is a <b>fragment</b>.'),
    P('Which end mark goes in the blank?', '<b>Can you see the Big Dipper ___</b>', ['.', '!', '?'], 2, 'It asks something: <b>?</b>')
  ],
  check: [
    T('The small campfire crackled.', ['The', 'small', 'campfire'], 'Tap every word in the complete subject.', 'What crackled? <b>The small campfire</b>.'),
    T('Scout sniffed the red cap.', ['sniffed', 'the', 'red', 'cap'], 'Tap every word in the complete predicate.', 'What did Scout do? He <b>sniffed the red cap</b>.'),
    P('What is the simple subject?', '<b>The search team walked up the hill.</b>', ['search', 'team', 'hill'], 1, 'Who walked? The <b>team</b>. Search tells what kind of team.'),
    P('What is the simple predicate?', '<b>Avrumi checked his compass.</b>', ['Avrumi', 'checked', 'compass'], 1, 'What did Avrumi do? He <b>checked</b>. That is the verb.'),
    P('What is the simple subject?', '<b>Two white stones fell.</b>', ['stones', 'white', 'fell'], 0, 'What fell? The <b>stones</b>.'),
    P('What is the simple predicate?', '<b>The noisy drone flew over the rock.</b>', ['drone', 'rock', 'flew'], 2, 'What did the drone do? It <b>flew</b>. That is the verb.'),
    So('Sort: subject or predicate?', SP, [['the camp director', 0], ['called the ranger', 1], ['a big black dog', 0], ['ran up the trail', 1]], 'Who or what: <b>the camp director, a big black dog</b>. What they did: <b>called the ranger, ran up the trail</b>.'),
    P('Which part is missing?', '<b>Walked back to camp.</b>', MISS, 0, 'Who walked? We do not know. It needs a <b>subject</b>.'),
    P('Which part is missing?', '<b>The happy boys and their counselor.</b>', MISS, 1, 'What did they do? We do not know. It needs a <b>predicate</b>.'),
    W('What is the simple subject? <b>Dovid\'s small drone took a picture.</b>', '', ['Avrumi', 'drone'], ['Yehuda', 'small'], 0, 'What took a picture? The <b>drone</b>. Small tells about it.', { c: ['Tzvi Hirsch', 'picture'] }),
    B('The boys drank cold water.', 'Add a subject. Build the sentence.', 'Who drank? <b>The boys</b>.', ['?'], { show: '<p class="spsent">Fragment: <b>drank cold water.</b></p>' }),
    T('Reb Akiva blew his whistle.', ['blew', 'his', 'whistle'], 'Tap every word in the complete predicate.', 'What did Reb Akiva do? He <b>blew his whistle</b>.')
  ],
  done: { say: 'I can find subjects and predicates!', pic: '/pics/core-c45-b2-ch6.webp', alt: 'At dawn the two boys build a giant arrow of white stones on the rock',
    made: 'Avrumi\'s night notes, fixed', home: 'Read one sentence from a book. Say its simple subject and its verb.' }
});
