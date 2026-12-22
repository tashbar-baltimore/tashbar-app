/* v2/app/grammar/g2-16.js: Grammar Level 2, Lesson 16: Past-tense verbs with -ed (GRAM.L02.15).
   SOURCE: skill and order from her grammar books (Grade 2 map row 15). Our own sentences (her rule).
   The rule taught: most verbs add -ed to tell what already happened (roll, rolled). You may hear /d/, /t/ or /id/; you always write -ed.
   Checked against breaking words: went, saw, ran, sat do not add -ed, so the rule says "most" and points to Lesson 20.
   Only verbs that simply add -ed are used (no doubling like hopped, no dropped e like baked, no y to i like cried).
   Time words that tell the past: yesterday, last night, last week (never "today": "Today I jumped" is past too).
   Builds on: Lesson 15, verbs for now. Engine: gr-unit.js. Story: Pita the donkey in the mud (g1-pita). */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var NP = ['Now', 'Already happened'];
GRU({
  /* CHECK2 (docs/v2-all/program/tworight.js, 2026-12-18): other right orders the tiles make */
  alt2: {"Yesterday Eli pulled the rope.":["Eli pulled the rope yesterday."],"Yesterday Pita rolled in the mud.":["Pita rolled in the mud yesterday."],"Yesterday the boys pulled the red rope.":["The boys pulled the red rope yesterday."],"Then Pita jumped out!":["Pita jumped out then!"],"Yesterday Pita jumped in the mud.":["Pita jumped in the mud yesterday."],"Yesterday Zeidy fixed the gate.":["Zeidy fixed the gate yesterday."]},
  id: 'gr-g2-16', code: 'GRAM.L02.15',
  skill: 'I can tell what already happened with -ed.',
  builds: 'Lesson 15: verbs for now',
  photos: [['/pics/g1-pita-p2.webp', 'Pita the donkey rolls over in the mud'], ['/pics/g1-pita-p4.webp', 'Shmuli and Eli pull hard on Pita\'s red rope'], ['/pics/g1-pita-p8.webp', 'Pita eats the fig while Shmuli, covered in mud, laughs with Eli and Zeidy']],
  hook: { label: 'In the mud', title: 'Now and before.',
    pic: '/pics/g1-pita-p2.webp', alt: 'Pita the donkey rolls over in the mud with a big grin while Hop peeks from a bucket',
    pair: [{ text: 'Now Pita <b>rolls</b>.' }, { text: 'Yesterday Pita <b>rolled</b>.' }], point: 'Most verbs add -ed to tell what already happened.',
    lines: ['<b>Now Pita rolls.</b>', '<b>Yesterday Pita rolled.</b>', 'Today: verbs for what already happened.'] },
  hookb: P('Which one already happened?', '', ['Pita rolls in the mud.', 'Pita rolled in the mud.', 'Pita will roll in the mud.'], 1, '<b>Rolled</b> ends in -ed: it already happened.', { pay: 'Rolled is past!' }),
  warm: [
    F('Tap every verb that fits.', ['rolls', 'roll', 'sits', 'sit', 'naps', 'nap'], ['rolls', 'sits', 'naps'], 'One donkey, now: the verb gets -s. <b>rolls, sits, naps</b>.', { show: S('Pita ___ in the mud. (now)') }),
    So('Does the verb get -s? Sort.', ['Verb gets -s', 'No -s'], [['Pita', 0], ['The boys', 1], ['Zeidy', 0], ['We', 1]], 'One: <b>Pita, Zeidy</b> get -s. <b>The boys, we</b>: no -s.')
  ],
  teach: [
    { label: 'already happened', title: 'Already happened? Add <em>-ed</em>.', text: 'Yesterday Pita rolled in the mud.',
      steps: [['When? <b>Yesterday</b>. It is over.', [0], 'hA'], ['What did Pita do? Pita <b>rolled</b>.', [2], 'hD'], ['Roll + <b>-ed</b> = <b>rolled</b>.', [2], 'hB']],
      end: 'It already happened: most verbs add -ed.' },
    { label: 'three sounds', title: 'You may hear <em>d, t</em> or <em>ed</em>. You always write -ed.', text: 'Eli pulled, Zeidy laughed, and Pita rested.',
      steps: [['<b>Pulled</b> ends with a d sound.', [1], 'hA'], ['<b>Laughed</b> ends with a t sound.', [4], 'hB'], ['<b>Rested</b> ends with an ed sound: rest-ed.', [8], 'hD'], ['All three are spelled <b>-ed</b>.', [1, 4, 8], 'hD']],
      end: 'You may hear d, t or ed. You always write -ed.' },
    { label: 'now or before', title: 'Now, or <em>before</em>?', text: 'Now Pita rests. Last night Pita rested.',
      steps: [['Now: <b>rests</b>.', [2], 'hA'], ['Last night: <b>rested</b>.', [7], 'hD'], ['The time words tell you: <b>now</b> or <b>last night</b>.', [0, 4, 5], 'hB']],
      end: 'Most verbs add -ed for the past. Some verbs change instead: that comes in Lesson 20.' }
  ],
  we: [
    F('Tap every verb that tells the past.', ['pulled', 'pulls', 'laughed', 'laugh', 'kicked', 'kicks'], ['pulled', 'laughed', 'kicked'], 'They end in -ed: <b>pulled, laughed, kicked</b>.', { hint: 'Look for -ed at the end.' }),
    B('Yesterday Eli pulled the rope.', 'Build it. Pick the right verb.', 'Yesterday is over: <b>pulled</b>.', ['pulls'], { show: S('Yesterday Eli ___ the rope.'), hint: 'When did it happen?' }),
    F('Tap every verb that fits.', ['splashed', 'splashes', 'kicked', 'kicks', 'rolled', 'rolls'], ['splashed', 'kicked', 'rolled'], 'Last night is over: <b>splashed, kicked, rolled</b>.', { show: S('Last night Pita ___ in the mud.'), hint: 'Is last night over?' }),
    W('Who\'s right?', 'Last night Pita ___ in the mud.', ['Avi', 'Pita rolls in the mud.'], ['Chaim', 'Pita rolled in the mud.'], 1, 'Last night is over: <b>rolled</b>.', { hint: 'When was it?', pay: 'Chaim used -ed!' })
  ],
  levels: ['Level 1: now or before?', 'Level 2: pick the verb', 'Level 3: build it right'],
  L1: [
    F('Tap every verb that tells the past.', ['jumped', 'jumps', 'looked', 'looks', 'yelled', 'yells'], ['jumped', 'looked', 'yelled'], 'They end in -ed: <b>jumped, looked, yelled</b>.'),
    F('Tap every verb that tells the past.', ['licks', 'licked', 'pushes', 'pushed', 'helped', 'helps'], ['licked', 'pushed', 'helped'], 'They end in -ed: <b>licked, pushed, helped</b>.'),
    So('Now or already happened? Sort.', NP, [['Eli pulls the rope', 0], ['Eli pulled the rope', 1], ['Pita rested', 1], ['Pita rests', 0]], 'Already happened: <b>pulled, rested</b>. Now: <b>pulls, rests</b>.'),
    So('Now or already happened? Sort.', NP, [['Zeidy laughed', 1], ['Zeidy laughs', 0], ['the boys yell', 0], ['the boys yelled', 1]], 'Already happened: <b>laughed, yelled</b>. Now: <b>laughs, yell</b>.'),
    F('Tap every time word for the past.', ['yesterday', 'tomorrow', 'last night', 'now', 'last week', 'next week'], ['yesterday', 'last night', 'last week'], 'These tell about before: <b>yesterday, last night, last week</b>.'),
    F('Tap every verb that tells the past.', ['splashed', 'kicks', 'rolled', 'sniffs', 'played', 'walks'], ['splashed', 'rolled', 'played'], 'They end in -ed: <b>splashed, rolled, played</b>.')
  ],
  L2: [
    F('Tap every verb that fits.', ['rolled', 'rolls', 'kicked', 'kicks', 'splashed', 'splash'], ['rolled', 'kicked', 'splashed'], 'Yesterday is over: <b>rolled, kicked, splashed</b>.', { show: S('Yesterday Pita ___ in the mud.') }),
    F('Tap every verb that fits.', ['yell', 'yelled', 'help', 'helped', 'plays', 'played'], ['yelled', 'helped', 'played'], 'Last night is over: <b>yelled, helped, played</b>.', { show: S('Last night the boys ___ at the barn.') }),
    F('Tap every verb that fits.', ['rests', 'rested', 'rolls', 'rolled', 'sits', 'sat'], ['rests', 'rolls', 'sits'], 'Now: one donkey, so -s. <b>rests, rolls, sits</b>.', { show: S('Now Pita ___ in the mud.') }),
    F('Tap every verb that fits.', ['painted', 'paints', 'cleaned', 'cleans', 'fixed', 'fixes'], ['painted', 'cleaned', 'fixed'], 'Last week is over: <b>painted, cleaned, fixed</b>.', { show: S('Last week Zeidy ___ the barn.') }),
    P('Which one already happened?', '', ['Eli kicks the ball.', 'Eli will kick the ball.', 'Eli kicked the ball.'], 2, '<b>Kicked</b> ends in -ed: it already happened.'),
    P('Which is spelled right?', 'Pita ___ out of the mud.', ['jumpt', 'jumped', 'jumpted'], 1, 'You may hear /t/, but you write -ed: <b>jumped</b>.')
  ],
  L3: [
    B('Yesterday Pita rolled in the mud.', 'Build it. Pick the right verb.', 'Yesterday is over: <b>rolled</b>.', ['rolls'], { show: S('Yesterday Pita ___ in the mud.') }),
    B('Last night Zeidy laughed.', 'Build it. Pick the right verb.', 'Last night is over: <b>laughed</b>.', ['laughs'], { show: S('Last night Zeidy ___.') }),
    B('Yesterday the boys pulled the red rope.', 'Build it. Pick the right verb.', 'Yesterday is over: <b>pulled</b>.', ['pull'], { show: S('Yesterday the boys ___ the red rope.') }),
    B('Last week Eli looked at Pita.', 'Build it. Pick the right verb.', 'Last week is over: <b>looked</b>.', ['looks'], { show: S('Last week Eli ___ at Pita.') }),
    GR.spell('kicked', 'Spell the past verb.', 'Pita ___ the bucket.', 'Kick + -ed: <b>kicked</b>. You hear /t/. You write -ed.'),
    GR.spell('rested', 'Spell the past verb.', 'Then Pita ___ in the sun.', 'Rest + -ed: <b>rested</b>.')
  ],
  big: { label: 'Fix Eli\'s farm story', pic: '/pics/g1-pita-p4.webp', alt: 'Shmuli and Eli pull hard on Pita\'s red rope while Pita sits still in the mud',
    lines: ['<b>Eli\'s farm story:</b>', 'Yesterday Pita roll in the mud. Zeidy pull the rope. Eli helpt too. Then Pita jump out!'],
    steps: [
      T('Yesterday Pita roll in the mud. Zeidy pull the rope. Eli helpt too. Then Pita jump out!', ['roll', 'pull', 'helpt', 'jump'], 'Four verbs are wrong. Tap them.', 'It already happened. Fix: <b>rolled, pulled, helped, jumped</b>.', { pay: 'You found all four!' }),
      B('Yesterday Pita rolled in the mud.', 'Fix it. Build it right.', 'Yesterday is over: <b>rolled</b>.', ['roll'], { from: 'Yesterday Pita roll in the mud.', to: 'Yesterday Pita rolled in the mud.' }),
      B('Zeidy pulled the rope.', 'Fix it. Build it right.', 'It already happened: <b>pulled</b>.', ['pull'], { from: 'Zeidy pull the rope.', to: 'Zeidy pulled the rope.' }),
      B('Eli helped too.', 'Fix it. Build it right.', 'You hear /t/. You write -ed: <b>helped</b>.', ['helpt'], { from: 'Eli helpt too.', to: 'Eli helped too.' }),
      B('Then Pita jumped out!', 'Fix it. Build it right.', 'It already happened: <b>jumped</b>.', ['jump'], { from: 'Then Pita jump out!', to: 'Then Pita jumped out!' })
    ] },
  oops: { who: 'Naftali', say: 'Naftali wrote this. What went wrong?', wrote: 'Naftali wrote: <b>Yesterday Pita jumpt in the mud.</b>',
    opts: ['Nothing is wrong.', 'You hear /t/, but you write -ed: jumped.', 'He needs -s at the end of the verb: jumps.'], right: 1,
    why: 'Yesterday is over. In <b>jumped</b> you hear /t/, but you write <b>-ed</b>.', pay: 'Jumped with -ed!',
    fix: B('Yesterday Pita jumped in the mud.', 'Fix it. Build it right.', 'Write -ed: <b>jumped</b>.', ['jumpt']) },
  mixed: [
    P('Which word is the action verb?', '<b>Eli pointed at Pita.</b>', ['Pita', 'pointed', 'Eli'], 1, 'What did Eli do? He <b>pointed</b>.'),
    P('Which word needs a mark?', '<b>Zeidys donkey is muddy.</b>', ['donkey', 'Zeidys', 'muddy'], 1, "The donkey belongs to Zeidy: <b>Zeidy's</b>."),
    F('Tap every verb that fits.', ['eats', 'eat', 'licks', 'lick', 'sniffs', 'sniff'], ['eats', 'licks', 'sniffs'], 'One donkey, now: -s. <b>eats, licks, sniffs</b>.', { show: S('Pita ___ the fig. (now)') })
  ],
  check: [
    F('Tap every verb that fits.', ['pushed', 'pushes', 'pulled', 'pulls', 'push', 'yelled'], ['pushed', 'pulled', 'yelled'], 'Yesterday is over: <b>pushed, pulled, yelled</b>.', { show: S('Yesterday the boys ___ and Pita sat.') }),
    So('Now or already happened? Sort.', NP, [['Pita licked the fig', 1], ['Pita licks the fig', 0], ['Eli looks', 0], ['Eli looked', 1]], 'Already happened: <b>licked, looked</b>. Now: <b>licks, looks</b>.'),
    B('Last night Pita rested in the barn.', 'Build it. Pick the right verb.', 'Last night is over: <b>rested</b>.', ['rests'], { show: S('Last night Pita ___ in the barn.') }),
    W('Who\'s right?', 'Last night the boys ___.', ['Dovid', 'The boys yell.'], ['Avi', 'The boys yelled.'], 1, 'Last night is over: <b>yelled</b>.', { c: ['Naftali', 'The boys yellt.'] }),
    F('Tap every time word for the past.', ['last night', 'next week', 'yesterday', 'tomorrow', 'now', 'last week'], ['last night', 'yesterday', 'last week'], 'These tell about before: <b>last night, yesterday, last week</b>.'),
    P('Which is spelled right?', 'Zeidy ___ at Pita.', ['laught', 'laughed', 'laughted'], 1, 'You hear /t/. You write -ed: <b>laughed</b>.'),
    F('Tap every verb that fits.', ['walks', 'walked', 'played', 'plays', 'jumped', 'jumps'], ['walked', 'played', 'jumped'], 'Last week is over: <b>walked, played, jumped</b>.', { show: S('Last week Eli ___ at the farm.') }),
    B('Yesterday Zeidy fixed the gate.', 'Build it. Pick the right verb.', 'Yesterday is over: <b>fixed</b>.', ['fixes'], { show: S('Yesterday Zeidy ___ the gate.') }),
    F('Tap every verb that fits.', ['kicks', 'kicked', 'rolls', 'rolled', 'sniffs', 'sniffed'], ['kicks', 'rolls', 'sniffs'], 'Now: one donkey, so -s. <b>kicks, rolls, sniffs</b>.', { show: S('Now Pita ___ in the mud.') }),
    GR.spell('pulled', 'Spell the past verb.', 'The boys ___ the rope.', 'Pull + -ed: <b>pulled</b>.'),
    So('Now or already happened? Sort.', NP, [['Zeidy yawned', 1], ['the boys kick', 0], ['Hop peeked', 1], ['Pita sniffs', 0]], 'Already happened: <b>yawned, peeked</b>. Now: <b>kick, sniffs</b>.'),
    W('Who\'s right?', 'Yesterday Eli ___ Zeidy.', ['Chaim', 'Eli helps Zeidy.'], ['Shmuli', 'Eli helped Zeidy.'], 1, 'Yesterday is over: <b>helped</b>.', { c: ['Avi', 'Eli helpt Zeidy.'] })
  ],
  done: { say: 'I can tell what already happened!', pic: '/pics/g1-pita-p8.webp', alt: 'Pita eats the fig while Shmuli, covered in mud, laughs with Eli and Zeidy and Hop sits on his shoulder',
    made: 'The farm story you fixed', home: 'Tell one thing you did yesterday: I played. I helped.' }
});
