/* v2/app/grammar/g5-1.js: Grammar Level 5, Lesson 1: Sentences and fragments (GRAM.L05.01). Seat 3L3.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 1. Our own sentences (her rule).
   One step past Level 4 (Lesson 1, the four kinds): here he names WHAT a fragment is missing and fixes it.
   The rules taught (each checked against sentences that could break it):
   - A sentence has a subject (who or what) and a predicate (what the subject does or is), and it is a whole thought.
   - A fragment is only a piece: it has no subject (Climbed the stairs.), or no predicate (The old fog bell.),
     or it has both but is not a whole thought, because it starts with a word like because or when (Because the fog came.).
   - A command IS a sentence: its subject, you, is not said (Ring the bell.). So a command is never a fragment decoy.
   Break cases kept out: "What a storm!" (a verbless exclamation, said in speech), answers to a question ("At noon."),
   a no-subject piece in the present tense (Climb the stairs. is a command): every no-subject fragment uses a past verb.
   Two-right test: the "What is wrong with it?" choices are 'It has no subject.', 'It has no predicate.' and
   'It has both, but it is not whole.', so a piece with no predicate is never also "has both". Every fix is a build with
   only the tiles of one sentence (no second order: no build starts with The when the comes again; one describing word).
   Builds on: Level 4, Lesson 1: the four kinds of sentences. Engine: gr-unit.js. Story: Book B5, the lighthouse (Reb Shimon). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var MB = ['No subject', 'No predicate', 'Both, not whole'];
var SF = ['A sentence', 'A fragment'];
var WR = 'What is wrong with it?';
var KM = ['It has no subject: who?', 'It has no predicate.', 'It has both. Not whole.'];
GRU({
  id: 'gr-g5-1', code: 'GRAM.L05.01',
  skill: 'I can find and fix a fragment.',
  builds: 'Level 4: the four kinds of sentences',
  game: { game: 'switch-yard', skill: 'GRAM.L05.01' },
  alt: { 'Our boat rocked all night.': ['All night our boat rocked.'], 'We rocked in the big waves.': ['In the big waves we rocked.'], 'We ate supper in the lighthouse.': ['In the lighthouse we ate supper.', 'We ate supper.', 'We ate in the lighthouse.', 'In the lighthouse we ate.', 'We ate.'] },
  photos: [['/pics/core-c45-b5-ch1.webp', 'The workboat and the lighthouse on iron legs'], ['/pics/core-c45-b5-ch11.webp', 'Two boys read the old logbook'], ['/pics/core-c45-b5-ch12.webp', 'A boy rings the fog bell at sunset']],
  hook: { label: 'The lighthouse log', title: 'Whole or only a piece?',
    pic: '/pics/core-c45-b5-ch11.webp', alt: 'Two boys read the old logbook at the lighthouse table',
    pair: [{ text: '<b>The fog came in at night.</b>' }, { text: '<b>The fog at night.</b>' }], point: 'One is a whole sentence. One is only a piece.',
    lines: ['<b>The fog came in at night.</b>', '<b>The fog at night.</b>', 'One is whole. One is a piece.'] },
  hookb: P('Which one is a whole sentence?', '', ['The thick fog out on the bay.', 'The fog came in at night.', 'Came in at night from the bay.'], 1, '<b>The fog came in at night.</b> It says what (the fog) and what it did (came in).', { pay: 'It is whole!' }),
  warm: [
    P('What kind of sentence is it?', '<b>Hold the rail tight.</b>', ['a question', 'a command', 'a statement'], 1, 'It tells someone to do something. It is a <b>command</b>.', { noGap: true }),
    P('Dovid shouts it. Which end mark?', '<b>Watch out for the rocks ___</b>', ['.', '?', '!'], 2, 'A shouted command shows strong feeling. It ends with <b>!</b>')
  ],
  teach: [
    { label: 'two parts', title: 'A sentence has two parts.', text: 'Reb Shimon climbed the stairs.',
      steps: [['The <b>subject</b> tells who or what.', [0, 1], 'hA'],
        ['The <b>predicate</b> tells what the subject does.', [2, 3, 4], 'hB'],
        ['It has both parts. It is a whole thought.', [0, 1, 2, 3, 4, 5], 'hD']],
      end: 'A sentence has a subject and a predicate.' },
    { label: 'a missing part', title: 'A fragment is missing a part.', text: 'Climbed the stairs. The old fog bell.',
      steps: [['<b>Climbed the stairs.</b> Who climbed? It has no subject.', [0, 1, 2], 'hB'],
        ['<b>The old fog bell.</b> What did it do? It has no predicate.', [4, 5, 6, 7], 'hA'],
        ['Each one is only a piece. It is a <b>fragment</b>.', [0, 1, 2, 3, 4, 5, 6, 7, 8], 'hD']],
      end: 'A fragment is only a piece of a sentence.' },
    { label: 'not whole', title: 'Some pieces have both parts.', text: 'Because the fog came. We stayed inside because the fog came.',
      steps: [['<b>Because the fog came.</b> It has a subject and a verb.', [0, 1, 2, 3], 'hA'],
        ['But it is not whole. What happened because of the fog? It is a fragment.', [0], 'hB'],
        ['Join it to the sentence next to it. Now it is whole.', [5, 6, 7, 8, 9, 10, 11, 12], 'hD']],
      end: 'Because or when at the start? Check that it is whole.' },
    { label: 'commands', title: 'A command is a sentence.', text: 'Ring the bell.',
      steps: [['Who must ring the bell? <b>You</b> must.', [0, 1, 2], 'hA'],
        ['The subject is <b>you</b>. It is not said, but it is there.', [0], 'hB'],
        ['So a command is a whole sentence, not a fragment.', [0, 1, 2, 3], 'hD']],
      end: 'A command is whole. Its subject, you, is not said.' }
  ],
  we: [
    W('Who is right? <b>When the green light blinked.</b>', '', ['Avrumi', 'A sentence<br>It has a subject and a verb.'], ['Yehuda', 'A fragment<br>It has both, but it is not whole.'], 1, 'It has a subject (light) and a verb (blinked). But what happened when it blinked? It is not whole. It is a <b>fragment</b>.', { c: ['Binyamin', 'A fragment<br>It has no subject.'], hint: 'Is there a subject? Is it a whole thought?', pay: 'Yehuda got it!' }),
    So('What is wrong with each piece?', ['No subject', 'No predicate', 'Not whole'], [['rocked in the waves all night', 0], ['the tiny green boat light', 1], ['because the radio was broken', 2], ['the boys from the workboat', 1]], 'No subject: <b>rocked in the waves</b>. No predicate: <b>the tiny green boat light</b>, <b>the boys from the workboat</b>. Not whole: <b>because the radio was broken</b>.', { hint: 'Ask: who or what? What did it do? Is it whole?' }),
    P(WR, '<b>Waited on the dock for Cody.</b>', KM, 0, 'Who waited? It has <b>no subject</b>.', { hint: 'Ask: who waited?' }),
    B('Avrumi ran down to the dock.', 'Fix it. Add who did it: Avrumi.', 'Now it says who (Avrumi) and what he did: <b>Avrumi ran down to the dock.</b>', ['because'], { show: '<p class="spsent">Ran down to the dock.</p>', hint: 'Who ran? Put him first.' })
  ],
  levels: ['Level 1: whole or a piece?', 'Level 2: what is wrong?', 'Level 3: fix it'],
  L1: [
    P('Which one is a whole sentence?', '', ['The loud fog horn.', 'Blew twice in the night.', 'The fog horn blew twice.'], 2, '<b>The fog horn blew twice.</b> It says what (the horn) and what it did (blew).'),
    F('Tap every whole sentence.', ['The waves were high', 'Up the narrow stairs', 'Reb Shimon lit the lamp', 'Because the radio broke', 'Dovid held the rail'], ['The waves were high', 'Reb Shimon lit the lamp', 'Dovid held the rail'], 'Whole: <b>The waves were high. Reb Shimon lit the lamp. Dovid held the rail.</b> The other two are pieces.'),
    P('Which one is a fragment?', '', ['Cody waved from the dock.', 'Waved from the dock.', 'We waved back.'], 1, 'Who waved? <b>Waved from the dock</b> has no subject.'),
    P('Which one is a whole sentence?', '', ['Close the heavy door.', 'The heavy door by the stairs.', 'When the heavy door shut.'], 0, '<b>Close the heavy door.</b> is a command. Its subject, you, is not said. It is whole.'),
    F('Tap every fragment.', ['After the storm', 'The storm ended', 'Look at the sky', 'The bright red sky', 'We ate supper'], ['After the storm', 'The bright red sky'], 'Pieces: <b>After the storm</b>, <b>The bright red sky</b>. <b>Look at the sky</b> is a command. It is whole.'),
    P('Which one is a whole sentence?', '', ['Because Yehuda was tired.', 'Yehuda was tired.', 'Tired after the long trip.'], 1, '<b>Yehuda was tired.</b> It has who and what, and it is whole.'),
    So('Sort: sentence or fragment?', SF, [['The lamp went out.', 0], ['Up the long stairs.', 1], ['Ring the bell.', 0], ['Because the fog came.', 1]], 'Sentences: <b>The lamp went out. Ring the bell.</b> (a command; you is the subject). Fragments: <b>Up the long stairs. Because the fog came.</b>', { hint: 'Who or what? What did it do? Is the thought whole?' })
  ],
  L2: [
    P(WR, '<b>Rocked all night in the storm.</b>', KM, 0, 'What rocked? It has <b>no subject</b>.'),
    P(WR, '<b>The tiny green boat light.</b>', KM, 1, 'What did the light do? It has <b>no predicate</b>.'),
    P(WR, '<b>When the bell rang.</b>', KM, 2, 'It has a subject (bell) and a verb (rang). But what happened? It is <b>not whole</b>.'),
    P(WR, '<b>The keeper of the lighthouse.</b>', KM, 1, 'What did the keeper do? It has <b>no predicate</b>.'),
    P(WR, '<b>Because the radio was broken.</b>', KM, 2, 'It has a subject and a verb, but it starts with because. What happened? It is <b>not whole</b>.'),
    P(WR, '<b>Carried the bags up the stairs.</b>', KM, 0, 'Who carried them? It has <b>no subject</b>.'),
    So('Sort: what is each one missing?', MB, [['Climbed up to the lamp.', 0], ['The heavy iron door.', 1], ['When the wind stopped.', 2]], 'No subject: <b>Climbed up to the lamp</b> (who?). No predicate: <b>The heavy iron door</b> (did what?). Not whole: <b>When the wind stopped</b> (then what?).', { hint: 'Ask: who? Did what? Then what happened?' }),
    So('Sort: what is each one missing?', MB, [['Because the boat was late.', 2], ['Looked out at the bay.', 0], ['A cold cup of tea.', 1]], 'Not whole: <b>Because the boat was late</b>. No subject: <b>Looked out at the bay</b>. No predicate: <b>A cold cup of tea</b>.', { hint: 'Ask: who? Did what? Then what happened?' }),
    So('Sort: what is each one missing?', MB, [['The keeper with the gray beard.', 1], ['If the storm comes back.', 2], ['Wrote in the logbook.', 0]], 'No predicate: <b>The keeper with the gray beard</b>. Not whole: <b>If the storm comes back</b>. No subject: <b>Wrote in the logbook</b>.', { hint: 'Ask: who? Did what? Then what happened?' })
  ],
  L3: [
    B('Our boat rocked all night.', 'Fix it. Add what: Our boat.', 'Now it says what rocked: <b>Our boat rocked all night.</b>', ['because'], { show: '<p class="spsent">Rocked all night.</p>' }),
    B('The green light blinked.', 'Fix it. Add what it did: blinked.', 'Now it says what the light did: <b>The green light blinked.</b>', ['when'], { show: '<p class="spsent">The green light.</p>' }),
    B('Yehuda waited for the fog to lift.', 'Fix it. Add who: Yehuda.', 'Now it says who waited: <b>Yehuda waited for the fog to lift.</b>', ['because'], { show: '<p class="spsent">Waited for the fog to lift.</p>' }),
    P('Which fix makes a whole sentence?', '<b>When the bell rang.</b>', ['When the bell rang very loudly.', 'When the bell rang, we woke.', 'When the big brass bell.'], 1, 'Now it says what happened: <b>we woke</b>.'),
    P('Which fix makes a whole sentence?', '<b>The boys from the workboat.</b>', ['The boys from the big old workboat.', 'Climbed up from the workboat.', 'The boys from the workboat ran.'], 2, 'Now it says what the boys did: <b>ran</b>.'),
    B('We stayed inside because it rained.', 'Join the two. Make one sentence.', 'Join the piece to the sentence: <b>We stayed inside because it rained.</b>', ['raining'], { show: '<p class="spsent">We stayed inside. Because it rained.</p>' })
  ],
  big: { label: 'Fix Yehuda\'s log', pic: '/pics/core-c45-b5-ch1.webp', alt: 'The workboat comes near the lighthouse on iron legs',
    lines: ['<b>Yehuda\'s log, Friday:</b>', 'We sailed out at noon. Rocked in the big waves. Reb Shimon waved a flag. Because the radio was broken. We carried the bags up. The iron stairs.'],
    steps: [
      GR.find('Tap the 3 fragments.', ['We sailed out at noon.', 'Rocked in the big waves.', 'Reb Shimon waved a flag.', 'Because the radio was broken.', 'We carried the bags up.', 'The iron stairs.'], ['Rocked in the big waves.', 'Because the radio was broken.', 'The iron stairs.'], 'Pieces: <b>Rocked in the big waves.</b> (no subject) <b>Because the radio was broken.</b> (not whole) <b>The iron stairs.</b> (no predicate)', { pay: 'You found all three!' }),
      B('We rocked in the big waves.', 'Fix it. Add who: We.', 'Now it says who rocked: <b>We rocked in the big waves.</b>', ['because'], { from: 'Rocked in the big waves.', to: 'We rocked in the big waves.' }),
      B('Reb Shimon waved a flag because the radio was broken.', 'Join the piece to the sentence before it.', 'Why did he wave a flag? <b>Because the radio was broken.</b> Now it is whole.', ['stairs'], { from: 'Because the radio was broken.', to: 'Reb Shimon waved a flag because the radio was broken.' }),
      B('We climbed the iron stairs.', 'Fix it. Add who did what: We climbed.', 'Now it has who (we) and what we did (climbed): <b>We climbed the iron stairs.</b>', ['because'], { from: 'The iron stairs.', to: 'We climbed the iron stairs.' }),
      B('We ate supper in the lighthouse.', 'Add one whole sentence about Friday night.', 'It has who (we), what we did (ate supper), and it is whole.', ['because', 'when'], { to: '*', show: '<p class="spsent">Tell what you did on Friday night.</p>' })
    ] },
  oops: { who: 'Binyamin', say: 'Binyamin wrote this. What went wrong?', wrote: 'Binyamin wrote: <b>The loud fog horn.</b>',
    opts: ['It has no subject.', 'It has no predicate. What did the horn do?', 'Nothing. It is a whole sentence.'], right: 1,
    why: 'It names the horn but says nothing it did. It has <b>no predicate</b>.', pay: 'Right!',
    fix: B('The loud fog horn blew.', 'Fix it. Add what it did: blew.', 'Now it says what the horn did: <b>The loud fog horn blew.</b>', ['when']) },
  mixed: [
    P('Reb Shimon says it calmly. Which end mark?', '<b>The lamp is lit ___</b>', ['?', '.', '!'], 1, 'It tells something, said calmly. It ends with a <b>period</b>.'),
    P('Which one is a compound sentence?', '', ['The wind and the cold rain came in.', 'The wind blew, and the waves rose.', 'The wind blew hard and howled.'], 1, 'Two whole sentences joined with a comma and <b>and</b>: <b>The wind blew, and the waves rose.</b>'),
    P('What is the simple subject?', '<b>The tall keeper climbed the lighthouse.</b>', ['tall', 'keeper', 'lighthouse'], 1, 'The main word that tells who: <b>keeper</b>.')
  ],
  check: [
    P('Which one is a whole sentence?', '', ['Up to the lantern room at the top.', 'We went up to the lantern room.', 'Because we went up the stairs.'], 1, '<b>We went up to the lantern room.</b> It has who and what, and it is whole.'),
    P('Which one is a fragment?', '', ['The small brass key.', 'Reb Shimon found the key.', 'Hand me the key.'], 0, 'What did the key do? <b>The small brass key</b> has no predicate.'),
    P('Which one is a whole sentence?', '', ['Close the window.', 'The window by the bed.', 'When the window shut.'], 0, '<b>Close the window.</b> is a command. Its subject, you, is not said.'),
    P(WR, '<b>Slept on the floor by the stove.</b>', KM, 0, 'Who slept? It has <b>no subject</b>.'),
    P(WR, '<b>The old logbook from 1904.</b>', KM, 1, 'What did the logbook do? It has <b>no predicate</b>.'),
    P(WR, '<b>When Captain Turner came.</b>', KM, 2, 'It has a subject and a verb, but what happened? It is <b>not whole</b>.'),
    F('Tap every whole sentence.', ['The sun came up', 'After a long night', 'Reb Shimon davened', 'Dovid woke the boys', 'The quiet bay'], ['The sun came up', 'Reb Shimon davened', 'Dovid woke the boys'], 'Whole: <b>The sun came up. Reb Shimon davened. Dovid woke the boys.</b>'),
    B('Tzvi Hirsch rang the fog bell.', 'Fix it. Add who: Tzvi Hirsch.', 'Now it says who rang it: <b>Tzvi Hirsch rang the fog bell.</b>', ['when'], { show: '<p class="spsent">Rang the fog bell.</p>' }),
    B('The old lamp glowed.', 'Fix it. Add what it did: glowed.', 'Now it says what the lamp did: <b>The old lamp glowed.</b>', ['because'], { show: '<p class="spsent">The old lamp.</p>' }),
    B('We cheered when the boat came.', 'Join the two. Make one sentence.', 'Join the piece to the sentence: <b>We cheered when the boat came.</b>', ['coming'], { show: '<p class="spsent">We cheered. When the boat came.</p>' }),
    W('Who is right? <b>Look out at the bay.</b>', '', ['Avrumi', 'A fragment<br>It has no subject.'], ['Dovid', 'A sentence<br>It is a command. You is the subject.'], 1, 'It tells someone to do something. Its subject, you, is not said. It is a whole <b>sentence</b>.', { c: ['Tzvi Hirsch', 'A fragment<br>It is not whole.'] }),
    P('Which fix makes a whole sentence?', '<b>Because the fog was thick.</b>', ['Because the fog over the bay was thick.', 'We waited because the fog was thick.', 'Because the thick gray fog on the bay.'], 1, 'Now it says what happened: <b>we waited</b>.'),
    So('Sort: what is each one missing?', MB, [['Swept the floor.', 0], ['The bright green light.', 1], ['When the tide came in.', 2]], 'No subject: <b>Swept the floor</b>. No predicate: <b>The bright green light</b>. Not whole: <b>When the tide came in</b>.')
  ],
  done: { say: 'I can tell a sentence from a fragment!', pic: '/pics/core-c45-b5-ch12.webp', alt: 'A boy rings the fog bell at sunset',
    made: 'Yehuda\'s log, fixed', home: 'At supper, say a fragment. Ask who can fix it.' }
});
