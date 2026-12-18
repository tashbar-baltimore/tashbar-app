/* v2/app/grammar/g5-35.js: Grammar Level 5, Lesson 35: Subject and object pronouns (GRAM.L05.30). Seat 3L4.
   SOURCE: skill and order from her Grade 5 grammar book, lesson 45. Our own sentences (her rule).
   Story: Book B2, lost on Ridge Trail (the storm, the white stone arrow, Scout the search dog, Ranger Morales), as Tzvi Hirsch
   writes it up for the newsletter.
   The rules taught (each checked against words that could break them):
   - Subject pronouns do the action and come before the verb: I, he, we, they.
   - Object pronouns get the action and come after the verb, or after to, with, for, at: me, him, us, them.
   - Two together: take the other one out and listen ("Avrumi and I got lost": "I got lost"). Put the other person first.
   Break cases kept out: you and it (the same both ways) are never an answer; she and her (her is also an owner word); than I /
   than me; who and whom. "I and Avrumi" and "me and him" orders are listed as not right (put the other person first).
   Two-right test: every blank has one pronoun that fits (the third choice is an owner word or the wrong group); every build's
   other orders checked; tworight.js run.
   Who's right?: Avrumi right in Together, Binyamin in the big step, Yehuda in the check (plan in grammar-3L4-G5A-PLAN.md).
   Builds on: Level 5, Lesson 34: kinds of pronouns. Engine: gr-unit.js. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var FIT = 'Which word fits?', RIGHTW = 'Which one is written right?', WRONG = 'Which one is written wrong?',
  KIND = 'What kind of pronoun is it?', FIX = 'Fix it. Build it.';
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
GRU({
  id: 'gr-g5-35', code: 'GRAM.L05.30', shufPicks: true,
  skill: 'I can use subject and object pronouns.',
  builds: 'Level 5, Lesson 34: kinds of pronouns',
  game: { game: 'switch-yard', skill: 'GRAM.L05.30' },
  notRight: { 'I and Avrumi found the trail.': 'put the other person first: Avrumi and I', 'The ranger thanked me and him.': 'put the other person first: him and me',
    'I and he made a fire.': 'put the other person first: He and I', 'I and Avrumi got lost on Ridge Trail.': 'put the other person first: Avrumi and I',
    'I and Tzvi Hirsch found the cap.': 'put the other person first: Tzvi Hirsch and I', 'Abba gave the map to me and Dovid.': 'put the other person first: Dovid and me',
    'The ranger thanked him.': 'the ask is to fix the line: both boys stay', 'Abba gave the map to Dovid.': 'the ask is to fix the line: both boys stay' },
  photos: [['/pics/core-c45-b2-ch8.webp', 'Scout the search dog licks Tzvi Hirsch as Ranger Morales arrives'], ['/pics/core-c45-b2-ch6.webp', 'The boys build a giant arrow of white stones at dawn']],
  hook: { label: 'I or me?', title: '<em>Me and Avrumi</em> or <em>Avrumi and I</em>?',
    pic: '/pics/core-c45-b2-ch2.webp', alt: 'Tzvi Hirsch slides down a slope after his red cap in the rain',
    pair: [{ text: 'Me and Avrumi got lost.' }, { text: 'Avrumi and <b>I</b> got lost.' }], point: 'Take Avrumi out: "I got lost." So <b>I</b> is right.',
    lines: ['Me and Avrumi got lost.', 'Avrumi and <b>I</b> got lost.'] },
  hookb: P(FIT, S('Ranger Morales found ___.'), ['us', 'we', 'our'], 0, 'After the verb found: <b>us</b>.', { pay: 'Found us!' }),
  warm: [
    P('Which plural is spelled right?', S('Tzvi Hirsch packed two ___.'), ['knives', 'knifes', 'knivs'], 0, 'Knife changes f to v: <b>knives</b>.'),
    P(RIGHTW, '', ['We hiked Ridge Trail on Sunday.', 'We hiked ridge trail on Sunday.', 'We hiked Ridge Trail on sunday.'], 0, 'The name of a trail and a day get capitals.')
  ],
  teach: [
    { label: 'subject pronouns', title: 'Who did it?', text: 'He and I hiked up the trail.',
      steps: [['Who hiked? <b>He</b> and <b>I</b>: subject pronouns.', [0, 2], 'hA'], ['They come before the verb.', [3], 'hB']],
      end: 'Subject pronouns: I, he, we, they.' },
    { label: 'object pronouns', title: 'Who got it?', text: 'The ranger found him and me.',
      steps: [['The ranger did the finding.', [0, 1, 2], 'hB'], ['<b>him</b> and <b>me</b> got found: object pronouns.', [3, 5], 'hA']],
      end: 'Object pronouns: me, him, us, them. They also come after to, with and for.' },
    { label: 'the test', title: 'Take the other one out.', vs: 'Avrumi and me got wet.', text: 'Avrumi and I got wet.',
      steps: [['Take Avrumi out: <b>I got wet</b>. That sounds right.', [2, 3, 4], 'hA'], ['So keep <b>I</b>. Sentence 1 is wrong.', [2], 'hB']],
      end: 'Put the other person first: Avrumi and I, Avrumi and me.' }
  ],
  we: [
    P(FIT, S('Avrumi and ___ packed the bags.'), ['I', 'me', 'us'], 0, 'Take Avrumi out: <b>I</b> packed.', { hint: 'Take Avrumi out. What sounds right?' }),
    T('The ranger gave them a map.', ['them'], 'Tap the object pronoun.', 'They got the map: <b>them</b>.', { hint: 'Who got the map?' }),
    So('Subject or object?', ['subject: does it', 'object: gets it'], [['I', 0], ['we', 0], ['they', 0], ['me', 1], ['us', 1], ['them', 1]], 'Subject: <b>I, we, they</b>. Object: <b>me, us, them</b>.', { hint: 'Which ones come before the verb?' }),
    W('Who is right?', 'Ranger Morales helped Dovid and ___.', ['Avrumi', 'me<br>Take Dovid out: helped me.'], ['Yehuda', 'I<br>I sounds more polite.'], 0, 'Take Dovid out: helped <b>me</b>.', { c: ['Tzvi Hirsch', 'we<br>We is for two boys.'], pay: 'Avrumi got it!' })
  ],
  levels: ['Level 1: subject or object?', 'Level 2: two together', 'Level 3: build it'],
  L1: [
    P(FIT, S('___ heard thunder far away.'), ['We', 'Us', 'Our'], 0, 'Who heard? Before the verb: <b>We</b>.'),
    P(FIT, S('The storm scared ___.'), ['them', 'they', 'theirs'], 0, 'After the verb: <b>them</b>.'),
    T('He gave us a flashlight.', ['He'], 'Tap the subject pronoun.', 'Who gave it? <b>He</b>.'),
    P(KIND, S('The dog licked <b>him</b>.'), ['object', 'subject', 'a noun'], 0, 'He got licked: <b>object</b>.'),
    P(FIT, S('Dovid waved to ___.'), ['us', 'we', 'ours'], 0, 'After to: <b>us</b>.'),
    P(KIND, S('<b>They</b> built an arrow of stones.'), ['subject', 'object', 'a verb'], 0, 'They did it: <b>subject</b>.'),
    P(FIT, S('At dawn ___ built an arrow.'), ['we', 'us', 'them'], 0, 'Who built it? Before the verb: <b>we</b>.'),
    P(FIT, S('When it rained, ___ hid under the ledge.'), ['they', 'them', 'their'], 0, 'Who hid? Before the verb: <b>they</b>.')
  ],
  L2: [
    P(FIT, S('Tzvi Hirsch and ___ slid down the hill.'), ['I', 'me', 'us'], 0, 'Take Tzvi Hirsch out: <b>I</b> slid.'),
    P(FIT, S('The ranger found Tzvi Hirsch and ___.'), ['me', 'I', 'mine'], 0, 'Take Tzvi Hirsch out: found <b>me</b>.'),
    P(RIGHTW, '', ['Dovid and I watched the screen.', 'Me and Dovid watched the screen.', 'Dovid and me watched the screen.'], 0, 'Take Dovid out: <b>I</b> watched.'),
    P(RIGHTW, '', ['Scout ran to Avrumi and me.', 'Scout ran to Avrumi and I.', 'Scout ran to I and Avrumi.'], 0, 'Take Avrumi out: ran to <b>me</b>.'),
    P(WRONG, '', ['Him and Yehuda made a fire.', 'He and Yehuda made a fire.', 'Yehuda and he made a fire.'], 0, 'Take Yehuda out: <b>He</b> made a fire.'),
    P(FIT, S('Abba drove Binyamin and ___ home.'), ['him', 'he', 'his'], 0, 'Take Binyamin out: drove <b>him</b>.')
  ],
  L3: [
    B('Avrumi and I found the trail.', FIX, 'Take Avrumi out: <b>I</b> found it.', ['me'], { show: S('Me and Avrumi found the trail.') }),
    B('The ranger thanked him and me.', FIX, 'Take him out: thanked <b>me</b>.', ['I'], { show: S('The ranger thanked him and I.') }),
    B('Scout licked him.', 'Say Tzvi Hirsch with a pronoun. Build it.', 'After the verb: <b>him</b>.', ['he'], { show: S('Scout licked Tzvi Hirsch.') }),
    B('He and I made a fire.', FIX, 'Before the verb: <b>He</b> and <b>I</b>.', ['Him', 'me'], { show: S('Him and me made a fire.') })
  ],
  big: { label: 'Fix the trail report', pic: '/pics/core-c45-b2-ch8.webp', alt: 'Scout the search dog licks Tzvi Hirsch as Ranger Morales arrives',
    lines: ['<b>Tzvi Hirsch\'s report for the newsletter, first try:</b>', 'Me and Avrumi got lost on Ridge Trail. The rain soaked Avrumi and I. Us built an arrow of white stones. A drone saw we. Ranger Morales found him and me.'],
    steps: [
      B('Avrumi and I got lost on Ridge Trail.', FIX, 'Take Avrumi out: <b>I</b> got lost.', ['me'], { from: 'Me and Avrumi got lost on Ridge Trail.', to: 'Avrumi and I got lost on Ridge Trail.', pay: 'In the report!' }),
      P(FIT, '', ['me', 'I', 'myself'], 0, 'Take Avrumi out: soaked <b>me</b>.', { from: 'The rain soaked Avrumi and I.', to: 'The rain soaked Avrumi and me.' }),
      B('We built an arrow of white stones.', FIX, 'Before the verb: <b>We</b>.', ['Us'], { from: 'Us built an arrow of white stones.', to: 'We built an arrow of white stones.' }),
      P(FIT, '', ['us', 'we', 'ourselves'], 0, 'After the verb saw: <b>us</b>.', { from: 'A drone saw we.', to: 'A drone saw us.' }),
      W('Who is right?', '<b>Ranger Morales found him and me.</b> Is it right?', ['Tzvi Hirsch', 'No.<br>It should be he and I.'], ['Binyamin', 'Yes.<br>Both come after found.'], 1, 'After the verb: <b>him</b> and <b>me</b>. It is right.', { c: ['Yehuda', 'No.<br>It should be him and I.'] })
    ] },
  oops: { who: 'Yehuda', say: 'Yehuda wrote this. What went wrong?', wrote: 'Yehuda wrote: <b>Abba gave the map to Dovid and I.</b>',
    opts: ['Take Dovid out: gave the map to me.', 'Map needs a capital letter.', 'Nothing. It is right.'], right: 0,
    why: 'After to: <b>Abba gave the map to Dovid and me.</b>', pay: 'Sharp!',
    fix: B('Abba gave the map to Dovid and me.', FIX, 'Take Dovid out: to <b>me</b>.', ['I']) },
  mixed: [
    P('Which plural is spelled right?', S('We saw two ___ on the hill.'), ['foxes', 'foxs', 'foxies'], 0, 'Fox ends in x: <b>foxes</b>.'),
    P(RIGHTW, '', ['We met Ranger Morales.', 'We met ranger Morales.', 'We met Ranger morales.'], 0, 'A title and a name: two capitals.'),
    P('What is it?', S('<b>The rain stopped the sun came out.</b>'), ['a run-on', 'a fragment', 'a whole sentence'], 0, 'Two whole sentences, no stop: a <b>run-on</b>.'),
    P('Which noun is abstract?', S('<b>The boys felt fear in the storm.</b>'), ['fear', 'boys', 'storm'], 0, '<b>Fear</b> is a feeling.')
  ],
  check: [
    P(FIT, S('___ climbed the steep slope.'), ['He', 'Him', 'His'], 0, 'Before the verb: <b>He</b>.'),
    P(FIT, S('The thunder woke ___.'), ['us', 'we', 'I'], 0, 'After the verb: <b>us</b>.'),
    P(FIT, S('Yehuda and ___ rolled out the poncho.'), ['I', 'me', 'us'], 0, 'Take Yehuda out: <b>I</b> rolled.'),
    P(FIT, S('The ranger smiled at Dovid and ___.'), ['me', 'I', 'they'], 0, 'Take Dovid out: smiled at <b>me</b>.'),
    P(KIND, S('Scout found <b>them</b> at dawn.'), ['object', 'subject', 'an owner word'], 0, 'They got found: <b>object</b>.'),
    T('They followed him down the trail.', ['They'], 'Tap the subject pronoun.', 'Who followed? <b>They</b>.'),
    P(WRONG, '', ['Me and Binyamin lit the fire.', 'Binyamin and I lit the fire.', 'I lit the fire.'], 0, 'Take Binyamin out: <b>I</b> lit it.'),
    B('Tzvi Hirsch and I found the cap.', FIX, 'Take Tzvi Hirsch out: <b>I</b> found it.', ['me'], { show: S('Me and Tzvi Hirsch found the cap.') }),
    W('Who is right?', 'The ranger gave Avrumi and ___ a hat.', ['Binyamin', 'I<br>I sounds more polite.'], ['Yehuda', 'me<br>Take Avrumi out: gave me a hat.'], 1, 'Take Avrumi out: gave <b>me</b> a hat.', { c: ['Tzvi Hirsch', 'we<br>Two boys got hats.'] }),
    P(FIT, S('Dovid sat with ___ by the fire.'), ['them', 'they', 'themselves'], 0, 'After with: <b>them</b>.')
  ],
  done: { say: 'I can use subject and object pronouns!', pic: '/pics/core-c45-b2-ch6.webp', alt: 'The boys build a giant arrow of white stones at dawn',
    made: 'Tzvi Hirsch\'s trail report', home: 'Tell Abba about your day with a friend. Say "Dovid and I".' }
});
