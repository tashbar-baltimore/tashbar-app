/* v2/app/grammar/g4-4.js: Grammar Level 4, Lesson 4: Compound sentences and conjunctions (GRAM.L04.04). Seat 3L3.
   SOURCE: skill and order from her Grade 4 grammar book (Wonders order). Our own sentences (her rule).
   The rules taught (checked against sentences that could break them):
   - A compound sentence joins two sentences, each with its own subject and predicate, with a comma and a joining word (and, but, or).
   - and adds one more thing; but shows something different or surprising; or gives a choice.
   - The comma goes before the joining word. If there is only one subject (two verbs), it is a compound predicate: no comma (Lesson 3).
   Joining-word items offer only two words, chosen so the wrong one cannot fit (for a "but" item, "and" is never offered, since
   "and" can join almost anything). Every join that can go in either order lists the other order in alt. Yes/No items are half Yes, half No.
   Builds on: Level 4, Lesson 3: compound subjects and predicates. Engine: gr-unit.js. Story: Lost on the Ridge Trail (B2), back at camp. */
var B = GR.build, P = GR.pick, W = GR.who;
var YN = ['Yes', 'No'];
var ISC = 'What kind of sentence is it?';
var KC = ['A compound sentence', 'One sentence', 'A fragment'];
var JW = 'Which joining word fits?';
/* MISTAKES 32: a comma on screen would give the answer, so the sentence is shown with its commas left out; he decides by the subjects */
var YNP = function (show, right, why) { return P(ISC, '<b>' + show.replace(/,/g, '') + '</b><br><small>(commas left out)</small>', KC, right, why, { keep: true }); };
GRU({
  id: 'gr-g4-4', code: 'GRAM.L04.04',
  skill: 'I can join two sentences with a comma and and, but or or.',
  builds: 'Level 4, Lesson 3: compound subjects and predicates',
  game: { game: 'switch-yard', skill: 'GRAM.L04.04' },
  alt: {
    'The fog lifted, and the sun came out.': ['The sun came out, and the fog lifted.'],
    'Tzvi Hirsch blew the whistle, and Avrumi waved.': ['Avrumi waved, and Tzvi Hirsch blew the whistle.'],
    'The night was cold, but the boys stayed together.': ['The boys stayed together, but the night was cold.'],
    'We can wait here, or we can walk down.': ['We can walk down, or we can wait here.'],
    'The storm hit Ridge Trail, and two boys got lost.': ['Two boys got lost, and the storm hit Ridge Trail.'],
    'The drone flew at dawn, and Dovid saw the arrow.': ['Dovid saw the arrow, and the drone flew at dawn.'],
    'The dog found the cap, and the boys cheered.': ['The boys cheered, and the dog found the cap.'],
    'The dog barked, and the boys woke up.': ['The boys woke up, and the dog barked.'],
    'The sun rose, and the boys woke up.': ['The boys woke up, and the sun rose.']
  },
  photos: [['/pics/core-c45-b2-ch7.webp', 'A search drone flies over the stone arrow'], ['/pics/core-c45-b2-ch9.webp', 'Dovid watches the drone screen at the trailhead'], ['/pics/core-c45-b2-ch10.webp', 'The story told at the campfire']],
  hook: { label: 'The drone finds them', title: 'Two things happen at once',
    pic: '/pics/core-c45-b2-ch9.webp', alt: 'Dovid watches the drone screen at the trailhead with Reb Akiva',
    pair: [{ text: '<b>The drone flew over the hill.</b>' }, { text: '<b>Dovid saw the arrow.</b>' }], point: 'Two short sentences can join into one.',
    lines: ['<b>The drone flew over the hill.</b>', '<b>Dovid saw the arrow.</b>', 'Two short sentences.', 'Today: join them into <b>one</b>.'] },
  hookb: P('Which one joins the two sentences?', '<b>The drone flew over the hill. Dovid saw the arrow.</b>', ['The drone flew over the hill, and Dovid saw the arrow.', 'The drone flew over the hill and over the white stone arrow.', 'The drone flew over the hill Dovid saw the arrow.'], 0, 'Both sentences stay whole. A comma and <b>and</b> join them.', { pay: 'Joined!' }),
  warm: [
    P('What is compound here?', '<b>Scout sniffed and barked.</b>', ['the subject', 'the predicate', 'nothing'], 1, 'One subject, two verbs: <b>sniffed and barked</b>. A compound predicate.'),
    P('What is compound here?', '<b>Dovid and Nosson cheered.</b>', ['the subject', 'the predicate', 'nothing'], 0, 'Two subjects, one verb: <b>Dovid and Nosson</b>. A compound subject.')
  ],
  teach: [
    { label: 'two sentences in one', title: 'Two sentences, joined into <em>one</em>.', text: 'The rain stopped, and the stars came out.',
      steps: [['<b>The rain stopped</b> is a sentence. It has a subject and a predicate.', [0, 1, 2], 'hA'],
        ['<b>The stars came out</b> is a sentence too.', [5, 6, 7, 8], 'hB'],
        ['A comma and <b>and</b> join them. Now it is a <b>compound sentence</b>.', [3, 4], 'hD']],
      end: 'A compound sentence: two sentences, a comma, a joining word.' },
    { label: 'and, but, or', title: 'Pick the right <em>joining word</em>.', text: 'Avrumi was cold, but he did not complain.',
      steps: [['<b>But</b> shows something different or surprising. He was cold, yet he did not complain.', [4], 'hD'],
        ['<b>And</b> adds one more thing: <b>The rain stopped, and the stars came out.</b>', []],
        ['<b>Or</b> gives a choice: <b>We can wait, or we can walk.</b>', []]],
      end: 'And adds. But shows a difference. Or gives a choice.' },
    { label: 'Comma or no comma?', title: 'A comma only for <em>two sentences</em>.', text: 'Tzvi Hirsch slipped and fell. Tzvi Hirsch slipped, and Avrumi ran.',
      steps: [['Here <b>and</b> joins two verbs. One subject. No comma.', [2, 3, 4], 'hB'],
        ['Here <b>and</b> joins two whole sentences. Two subjects, two verbs.', [6, 7, 8, 11, 12], 'hA'],
        ['So it needs a comma before <b>and</b>.', [9], 'hD']],
      end: 'A subject on both sides of and? Then use a comma.' }
  ],
  we: [
    P(JW, '<b>The trail was steep, ___ the boys kept going.</b>', ['or', 'but', 'so'], 1, 'It was steep, yet they kept going. That is a surprise: <b>but</b>.', { hint: 'Is it a choice, or a surprise?' }),
    W('Which one is a compound sentence?', '', ['Avrumi', 'The boys sang songs and clapped their hands.'], ['Yehuda', 'The boys sang and the dog barked.'], 1, 'Two subjects (<b>boys, dog</b>): two sentences. It needs a comma: <b>sang, and</b>. The other has one subject and two verbs.', { c: ['Binyamin', 'The boys sang in the rain.'], hint: 'Is there a subject on both sides of and?', pay: 'Two sentences!' }),
    B('The fog lifted, and the sun came out.', 'Join them using <b>, and</b>', 'Two sentences: a comma, then <b>and</b>.', [], { show: '<p class="spsent">The fog lifted. The sun came out.</p>', hint: 'The comma goes right before and.' }),
    P('Which one has the comma right?', '', ['Avrumi held the light and, Tzvi Hirsch read the map.', 'Avrumi held the light, and Tzvi Hirsch read the map.', 'Avrumi, held the light and Tzvi Hirsch read the map.'], 1, 'The comma goes before the joining word: <b>light, and</b>.', { hint: 'The comma goes before and.' })
  ],
  levels: ['Level 1: pick the joining word', 'Level 2: compound sentence or not?', 'Level 3: join them with a comma'],
  L1: [
    P(JW, '<b>Stay under the ledge, ___ you will get wet.</b>', ['and', 'or', 'but'], 1, 'Two choices: stay under the ledge, or get wet. Use <b>or</b>.'),
    P(JW, '<b>Avrumi held the light, ___ Tzvi Hirsch read the map.</b>', ['or', 'and', 'if'], 1, 'He held the light, and one more thing happened. Use <b>and</b>.'),
    P(JW, '<b>The boys were hungry, ___ they had only one apple.</b>', ['but', 'or', 'so'], 0, 'Hungry, yet only one apple: something different. Use <b>but</b>.'),
    P(JW, '<b>Do you want the apple, ___ do you want a cracker?</b>', ['or', 'but', 'because'], 0, 'It asks him to choose. Use <b>or</b>.'),
    P(JW, '<b>The drone flew over, ___ Dovid saw the arrow.</b>', ['and', 'or', 'if'], 0, 'One more thing happened. Use <b>and</b>.'),
    P(JW, '<b>Is Scout tired, ___ is he still sniffing?</b>', ['but', 'or', 'because'], 1, 'It asks us to choose. Use <b>or</b>.')
  ],
  L2: [
    YNP('The boys shivered and waited.', 1, 'One subject, <b>boys</b>, with two verbs. It is a compound predicate, not a compound sentence.'),
    YNP('The boys shivered, but they stayed calm.', 0, 'Two sentences: <b>The boys shivered</b> and <b>they stayed calm</b>, joined by a comma and but.'),
    YNP('Scout ran up the hill, and the ranger followed.', 0, 'Two sentences: <b>Scout ran up the hill</b> and <b>the ranger followed</b>.'),
    YNP('Called the camp and waited by the ledge.', 2, 'Who called? It has no subject. It is a <b>fragment</b>, not a sentence.'),
    YNP('Rain fell all night, but the ledge kept them dry.', 0, 'Two sentences: <b>Rain fell all night</b> and <b>the ledge kept them dry</b>.'),
    YNP('Avrumi drew a map and a trail.', 1, 'One subject, one verb. <b>And</b> joins two things he drew.')
  ],
  L3: [
    B('Tzvi Hirsch blew the whistle, and Avrumi waved.', 'Join them using <b>, and</b>', 'Two sentences: a comma, then <b>and</b>.', [], { show: '<p class="spsent">Tzvi Hirsch blew the whistle. Avrumi waved.</p>' }),
    B('The night was cold, but the boys stayed together.', 'Join them using <b>, but</b>', 'Cold, yet they stayed together: a comma, then <b>but</b>.', [], { show: '<p class="spsent">The night was cold. The boys stayed together.</p>' }),
    B('We can wait here, or we can walk down.', 'Join them using <b>, or</b>', 'Two choices: a comma, then <b>or</b>.', [], { show: '<p class="spsent">We can wait here. We can walk down.</p>' }),
    P('Which one has the comma right?', '', ['The map tore, but the compass worked.', 'The map tore but, the compass worked.', 'The map, tore but the compass worked.'], 0, 'The comma goes before the joining word: <b>tore, but</b>.'),
    P('Which one needs a comma?', '', ['Avrumi sat down on the big rock and rested.', 'Avrumi sat down and Tzvi Hirsch rested.', 'Tzvi Hirsch and Avrumi sat on the big rock.'], 1, 'Two subjects, <b>Avrumi</b> and <b>Tzvi Hirsch</b>: two sentences. Put a comma before and.'),
    P('Which one needs a comma?', '', ['The ranger came and Scout came too.', 'The ranger came up the hill and smiled.', 'Scout and the ranger came up the hill.'], 0, 'Two subjects, <b>the ranger</b> and <b>Scout</b>: two sentences. Put a comma before and.')
  ],
  big: { label: 'Fix the camp newspaper', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire; the ranger holds up the red cap',
    lines: ['<b>The Pine Lake Ripple:</b>', 'The storm hit Ridge Trail. Two boys got lost. The boys were scared. They stayed calm. The drone flew at dawn. Dovid saw the arrow.'],
    steps: [
      B('The storm hit Ridge Trail, and two boys got lost.', 'Join the first two using <b>, and</b>', 'Two sentences: a comma, then <b>and</b>.', [], { from: 'The storm hit Ridge Trail. Two boys got lost.', to: 'The storm hit Ridge Trail, and two boys got lost.' }),
      P('Which joining word fits these two?', '<b>The boys were scared. They stayed calm.</b>', ['or', 'but', 'so'], 1, 'Scared, yet calm: something surprising. Use <b>but</b>.', { pay: 'But!' }),
      B('The boys were scared, but they stayed calm.', 'Join them using <b>, but</b>', 'Scared, yet calm: a comma, then <b>but</b>.', [], { from: 'The boys were scared. They stayed calm.', to: 'The boys were scared, but they stayed calm.' }),
      B('The drone flew at dawn, and Dovid saw the arrow.', 'Join the last two using <b>, and</b>', 'Two sentences: a comma, then <b>and</b>.', [], { from: 'The drone flew at dawn. Dovid saw the arrow.', to: 'The drone flew at dawn, and Dovid saw the arrow.' }),
      B('The dog found the cap, and the boys cheered.', 'Add a compound sentence for the end.', 'Two sentences joined by a comma and <b>and</b>. Either order is right.', [], { to: '*', show: '<p class="spsent">The dog found the cap. The boys cheered.</p>' })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>The dog barked and the boys woke up.</b>',
    opts: ['It needs a comma after the word dog, right before barked.', 'Two sentences are joined. It needs a comma before and.', 'Nothing is wrong.'], right: 1,
    why: '<b>The dog barked</b> and <b>the boys woke up</b> are two sentences. Put a comma before <b>and</b>.', pay: 'Comma!',
    fix: B('The dog barked, and the boys woke up.', 'Fix it. Build it.', 'A comma before <b>and</b> joins the two sentences.', []) },
  mixed: [
    P('What is compound here?', '<b>Avrumi hiked down the hill.</b>', ['the subject', 'the predicate', 'nothing'], 2, 'One subject (Avrumi) and one verb (hiked): <b>nothing</b> is compound.'),
    P('What is the simple predicate?', '<b>The ranger drove the boys to camp.</b>', ['ranger', 'drove', 'camp'], 1, 'What did the ranger do? He <b>drove</b>. That is the verb.'),
    P('Which end mark goes in the blank?', '<b>What a long night that was ___</b>', ['.', '?', '!'], 2, 'It does not ask. It shows strong feeling: <b>!</b>')
  ],
  check: [
    P(JW, '<b>The map was wet, ___ the compass still worked.</b>', ['but', 'or', 'so'], 0, 'Wet, yet it still worked: something different. Use <b>but</b>.'),
    P(JW, '<b>Should we wait, ___ should we walk?</b>', ['or', 'but', 'because'], 0, 'It asks us to choose. Use <b>or</b>.'),
    P(JW, '<b>Dovid saw the arrow, ___ he called the ranger.</b>', ['or', 'and', 'if'], 1, 'One more thing happened. Use <b>and</b>.'),
    YNP('The dog sniffed and barked.', 1, 'One subject, two verbs: a compound predicate, not a compound sentence.'),
    YNP('The dog sniffed, and the ranger listened.', 0, 'Two sentences: <b>The dog sniffed</b> and <b>the ranger listened</b>.'),
    B('The sun rose, and the boys woke up.', 'Join them using <b>, and</b>', 'Two sentences: a comma, then <b>and</b>.', [], { show: '<p class="spsent">The sun rose. The boys woke up.</p>' }),
    B('Avrumi was tired, but he smiled.', 'Join them using <b>, but</b>', 'Tired, yet he smiled: a comma, then <b>but</b>.', [], { show: '<p class="spsent">Avrumi was tired. He smiled.</p>' }),
    P('Which one has the comma right?', '', ['Scout ran, and the boys followed.', 'Scout ran and, the boys followed.', 'Scout, ran and the boys followed.'], 0, 'The comma goes before the joining word: <b>ran, and</b>.'),
    W('Which one is a compound sentence?', '', ['Yehuda', 'Reb Akiva called the camp and waited by the gate.'], ['Binyamin', 'Reb Akiva called and Rabbi Weiss waited.'], 1, 'Two subjects, two sentences: <b>Reb Akiva called</b> and <b>Rabbi Weiss waited</b>. It needs a comma before and.', { c: ['Avrumi', 'Reb Akiva and Rabbi Weiss waited.'] }),
    YNP('The boys packed up, and they hiked down.', 0, 'Two sentences: <b>The boys packed up</b> and <b>they hiked down</b>.'),
    YNP('Tzvi Hirsch hugged Scout and laughed.', 1, 'One subject, two verbs: a compound predicate.'),
    P('Which one has the comma right?', '', ['The rain stopped but, the wind blew.', 'The rain stopped, but the wind blew.', 'The rain, stopped but the wind blew.'], 1, 'The comma goes before the joining word: <b>stopped, but</b>.')
  ],
  done: { say: 'I can join two sentences!', pic: '/pics/core-c45-b2-cover.webp', alt: 'Two boys on a mountain rock at dawn, the orange poncho and the white stone arrow',
    made: 'The camp newspaper, fixed', home: 'Say two sentences about your day joined with but.' }
});
