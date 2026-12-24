/* v2/app/grammar/g5-38.js: Grammar Level 5, Lesson 38: Pronoun-verb agreement (GRAM.L05.32). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 48. Our own sentences (her rule).
   Story: Book B2, lost on Ridge Trail: the boys tell the story at the shul Melava Malka and the newsletter writes it up.
   The rules taught (each checked against words that could break them):
   - He and it take a verb with -s in the present: he climbs, it rains.
   - I, we, they and you take the plain verb: I climb, we climb, they climb, you climb ("you" even for one boy).
   - Be: I am; he is, it is; we are, they are, you are. Was and were: I was, he was; we were, they were, you were.
   - Lesson 37's pronouns: everyone, nobody, each take -s (everyone claps); both, many, few take the plain verb (both clap).
   Break cases kept out: all, some, none, most; there is / there are (Level 6); two subjects joined by and or or (Level 6);
   she (words only, never needed); can, will, may and other helpers (no -s); past tense verbs other than was and were (one form).
   Two-right test: every blank shows its pronoun right before the verb; the three choices are -s, plain and -ing (or am/is/are);
   tworight.js run.
   Who's right?: Tzvi Hirsch right in Together, Avrumi in the big step, Binyamin in the check (plan in grammar-3L4-G5A-PLAN.md).
   Builds on: Level 5, Lesson 37: indefinite pronouns. Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which verb fits?', FIX = 'Fix it. Build it.', RIGHTW = 'Which one is written right?', WRONG = 'Which one is written wrong?';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-38', code: 'GRAM.L05.32', shufPicks: true,
  skill: 'I can match a pronoun and its verb.',
  builds: 'Level 5, Lesson 37: indefinite pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.32' },
  alt: { 'They are safe now.': ['Now they are safe.', 'They are now safe.'] },
  photos: [['/pics/core-c45-b2-ch10.webp', 'Tzvi Hirsch tells the story at the campfire while the ranger holds up the red cap'], ['/pics/core-c45-b2-ch3.webp', 'Two boys crouch on their packs in the rain, lightning far off']],
  hook: { label: 'Sounds right?', title: '<em>He climb</em> or <em>He climbs</em>?',
    pic: '/pics/core-c45-b2-ch3.webp', alt: 'Two boys crouch on their packs in the rain, lightning far off',
    pair: [{ text: 'He climb the rock.' }, { text: 'He <b>climbs</b> the rock.' }], point: 'The verb must match its pronoun.',
    lines: ['He climb the rock.', 'He <b>climbs</b> the rock.'] },
  hookb: P(FIT, S('They ___ the thunder.'), ['hear', 'hears', 'hearing'], 0, 'They takes the plain verb: <b>hear</b>.', { pay: 'They hear it!' }),
  warm: [
    T('Nobody saw the deer.', ['Nobody'], 'Tap the indefinite pronoun.', 'It names no one: <b>Nobody</b>.'),
    P('Which word fits?', S('The ranger found Tzvi Hirsch and ___.'), ['me', 'I', 'mine'], 0, 'Take Tzvi Hirsch out: found <b>me</b>.')
  ],
  teach: [
    { label: 'he and it', title: 'He and it: add -s', text: 'He climbs, and it rains.',
      steps: [['<b>He</b>: the verb gets <b>-s</b>.', [0, 1], 'hA'], ['<b>it</b>: the verb gets <b>-s</b> too.', [4, 5], 'hB']],
      end: 'He climbs. It rains. Everyone claps. Nobody sleeps.' },
    { label: 'I, we, they, you', title: 'I, we, they, you: the plain verb', text: 'We climb, and they rest.',
      steps: [['<b>We</b>: no -s.', [0, 1], 'hA'], ['<b>they</b>: no -s.', [4, 5], 'hB']],
      end: 'I climb. You climb, even one boy. Both climb.' },
    { label: 'am, is, are', title: 'Am, is, are', text: 'I am wet, he is wet, and we are wet.',
      steps: [['<b>I am</b>.', [0, 1], 'hA'], ['<b>he is</b>.', [4, 5], 'hB'], ['<b>we are</b>, they are, you are.', [9, 10], 'hA']],
      end: 'Past: I was, he was; we were, they were, you were.' }
  ],
  we: [
    P(FIT, S('He ___ up the slope.'), ['slides', 'slide', 'sliding'], 0, 'He: add -s. <b>slides</b>.', { hint: 'He: does the verb get -s?' }),
    So('Which verb goes with each word?', ['walks', 'walk'], [['he', 0], ['it', 0], ['everyone', 0], ['they', 1], ['we', 1], ['I', 1]], 'He, it, everyone: <b>walks</b>. They, we, I: <b>walk</b>.', { hint: 'He and it take -s.' }),
    P(FIT, S('We ___ cold and wet.'), ['are', 'is', 'am'], 0, 'We: <b>are</b>.', { hint: 'We is more than one.' }),
    W('Who is right?', 'You ___ a good friend, Avrumi.', ['Yehuda', 'is<br>Avrumi is one boy.'], ['Tzvi Hirsch', 'are<br>With you, always use are.'], 1, 'With you, use are, even for one boy: <b>You are</b>.', { c: ['Binyamin', 'am<br>It is about me.'], pay: 'Tzvi Hirsch got it!' })
  ],
  levels: ['Level 1: -s or no -s?', 'Level 2: am, is, are, was, were', 'Level 3: fix it'],
  L1: [
    P(FIT, S('It ___ all night.'), ['rains', 'rain', 'raining'], 0, 'It: add -s. <b>rains</b>.'),
    P(FIT, S('They ___ a big arrow.'), ['build', 'builds', 'building'], 0, 'They: the plain verb. <b>build</b>.'),
    P(FIT, S('I ___ the drone.'), ['see', 'sees', 'seeing'], 0, 'I: the plain verb. <b>see</b>.'),
    P(FIT, S('Everyone ___ for Scout.'), ['claps', 'clap', 'clapping'], 0, 'Everyone is one: <b>claps</b>.'),
    P(FIT, S('Both ___ the ranger.'), ['thank', 'thanks', 'thanking'], 0, 'Both is more than one: <b>thank</b>.'),
    T('He hike up the trail.', ['hike'], 'Tap the verb that does not match.', 'He: add -s. <b>He hikes</b>.')
  ],
  L2: [
    P(FIT, S('I ___ ready to go.'), ['am', 'is', 'are'], 0, 'I: <b>am</b>.'),
    P(FIT, S('It ___ getting dark.'), ['is', 'are', 'am'], 0, 'It: <b>is</b>.'),
    P(FIT, S('They ___ under the ledge last night.'), ['were', 'was', 'is'], 0, 'They, in the past: <b>were</b>.'),
    P(FIT, S('He ___ very brave yesterday.'), ['was', 'were', 'are'], 0, 'He, in the past: <b>was</b>.'),
    P(FIT, S('You ___ my best friend.'), ['are', 'is', 'am'], 0, 'With you, use are: <b>are</b>.'),
    P(FIT, S('Nobody ___ hurt.'), ['is', 'are', 'am'], 0, 'Nobody is one: <b>is</b>.')
  ],
  L3: [
    B('He climbs the rock.', FIX, 'He: add -s. <b>climbs</b>.', ['climb'], { show: S('He climb the rock.') }),
    B('They are safe now.', FIX, 'They: <b>are</b>.', ['is'], { show: S('They is safe now.') }),
    P(WRONG, '', ['We was lost.', 'We were lost.', 'He was lost.'], 0, 'We: <b>were</b>.'),
    B('Each gets a blanket.', FIX, 'Each is one: <b>gets</b>.', ['get'], { show: S('Each get a blanket.') }),
    P(RIGHTW, '', ['I am hungry.', 'I is hungry.', 'I are hungry.'], 0, 'I: <b>am</b>.')
  ],
  big: { label: 'Fix the Melava Malka write-up', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire while the ranger holds up the red cap',
    lines: ['<b>The newsletter write-up, first try:</b>', 'He tell the story well. They laughs at the end. Everyone clap for Scout. We is glad to be home.'],
    steps: [
      B('He tells the story well.', FIX, 'He: add -s. <b>tells</b>.', ['tell'], { from: 'He tell the story well.', to: 'He tells the story well.', pay: 'In the write-up!' }),
      P(FIT, '', ['laugh', 'laughs', 'laughing'], 0, 'They: the plain verb. <b>laugh</b>.', { from: 'They laughs at the end.', to: 'They laugh at the end.' }),
      B('Everyone claps for Scout.', FIX, 'Everyone is one: <b>claps</b>.', ['clap'], { from: 'Everyone clap for Scout.', to: 'Everyone claps for Scout.' }),
      P(FIT, '', ['are', 'is', 'am'], 0, 'We: <b>are</b>.', { from: 'We is glad to be home.', to: 'We are glad to be home.' }),
      W('Who is right?', 'Both ___ hot cocoa.', ['Yehuda', 'wants<br>Both is one word.'], ['Avrumi', 'want<br>Both means two.'], 1, 'Both is more than one: <b>Both want hot cocoa.</b>', { c: ['Tzvi Hirsch', 'wanting<br>It sounds nice.'] })
    ] },
  oops: { who: 'Avrumi', say: 'Avrumi wrote this. What went wrong?', wrote: 'Avrumi wrote: <b>I is ready for the hike.</b>',
    opts: ['I takes am: I am ready.', 'Hike needs a capital letter.', 'Nothing. It is right.'], right: 0,
    why: 'I: <b>I am ready for the hike.</b>', pay: 'I am!',
    fix: B('I am ready for the hike.', FIX, 'I: <b>am</b>.', ['is']) },
  mixed: [
    T('Someone found the red cap.', ['Someone'], 'Tap the indefinite pronoun.', 'It does not name who: <b>Someone</b>.'),
    P('Which word fits?', S('Dovid and ___ watched the screen.'), ['I', 'me', 'us'], 0, 'Take Dovid out: <b>I</b> watched.'),
    P('Which one is written right?', '', ['“We are lost,” said Avrumi.', '“We are lost.” said Avrumi.', '“We are lost”, said Avrumi.'], 0, 'His words first: a comma inside.'),
    P('Which plural is spelled right?', S('We packed two ___.'), ['flashlights', 'flashlightes', 'flashlighties'], 0, 'Most nouns add -s: <b>flashlights</b>.')
  ],
  check: [
    P(FIT, S('It ___ on the tent.'), ['drips', 'drip', 'dripping'], 0, 'It: add -s. <b>drips</b>.'),
    P(FIT, S('We ___ the white stones.'), ['carry', 'carries', 'carrying'], 0, 'We: the plain verb. <b>carry</b>.'),
    P(FIT, S('He ___ tired.'), ['is', 'are', 'am'], 0, 'He: <b>is</b>.'),
    P(FIT, S('They ___ at the trailhead yesterday.'), ['were', 'was', 'is'], 0, 'They, in the past: <b>were</b>.'),
    P(FIT, S('Many ___ the drone.'), ['watch', 'watches', 'watching'], 0, 'Many is more than one: <b>watch</b>.'),
    W('Who is right?', 'Nobody ___ the trail.', ['Avrumi', 'know<br>Nobody means no boys.'], ['Binyamin', 'knows<br>Nobody is one: not one person.'], 1, 'Nobody is one: <b>Nobody knows the trail.</b>', { c: ['Tzvi Hirsch', 'knowing<br>It is still going on.'] }),
    B('It is not here.', FIX, 'It: <b>is</b>.', ['are'], { show: S('It are not here.') }),
    P(WRONG, '', ['You is brave.', 'You are brave.', 'He is brave.'], 0, 'With you, use are: <b>You are brave.</b>'),
    T('They needs a map.', ['needs'], 'Tap the verb that does not match.', 'They: no -s. <b>They need a map.</b>'),
    P(FIT, S('I ___ glad we are home.'), ['am', 'is', 'are'], 0, 'I: <b>am</b>.')
  ],
  done: { say: 'I can match a pronoun and its verb!', pic: '/pics/core-c45-b2-ch10.webp', alt: 'Tzvi Hirsch tells the story at the campfire while the ranger holds up the red cap',
    made: 'The Melava Malka write-up', home: 'Tell Abba three things: start with I, he, and they.' }
});
