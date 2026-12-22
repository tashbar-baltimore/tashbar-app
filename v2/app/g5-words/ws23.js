/* v2/app/g5-words/ws23.js: Grade 5 Word Study, Unit 23 (Prefixes pre-, dis-, mis-, in-). Code WS.G5.U23.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 23: her skill and all 20 words (prewash disable discolor mistaken preheats mistrust incorrect disconnect preview prejudge misjudge discomfort dismount misunderstand disobey dishonest injustice disapprove inexpensive indefinite); review presence stationary current misbehave.
   New rule: pre = before, dis = not or the opposite, mis = wrongly, in = not. Add the prefix to the whole word and change nothing: dis + approve = disapprove (one s), in + correct = incorrect.
   Sorted by prefix. Builds on: Unit 17. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws23', skill: 'I can spell words with pre, dis, mis and in.', builds: 'Unit 17: prefixes', teams: 'pre|dis|mis|in',
today: 'Spell words with pre, dis, mis, in.',
scene: { pic: '/pics/ws5-u23-kitchen.webp', alt: 'Tzvi carries challah through the kitchen on Friday while his Abba cooks; three blank cards are pinned on a cork board',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 16, y: 26, w: 22, h: 14 }, { x: 16, y: 64, w: 22, h: 14 }, { x: 58, y: 50, w: 20, h: 14 }, { x: 76, y: 74, w: 20, h: 14 }],
 at: { x: 52, y: 12, w: 62 },
 grows: { pieces: ['/pics/ws5-u23-plate.webp'], size: 6, n: 6, path: [[62,62], [92,86], 0] } },
say: { prewash: 'pre + wash', preheats: 'pre + heats', preview: 'pre + view (iew says “yoo”)', prejudge: 'pre + judge (dge)',
 disable: 'dis + able', discolor: 'dis + color', disconnect: 'dis + connect', discomfort: 'dis + comfort', dismount: 'dis + mount', disobey: 'dis + obey (ey says long a)', dishonest: 'dis + honest (silent h)', disapprove: 'dis + approve (one s, two p’s)',
 mistaken: 'mis + taken', mistrust: 'mis + trust', misjudge: 'mis + judge (dge)', misunderstand: 'mis + understand',
 incorrect: 'in + correct (two r’s)', injustice: 'in + justice', inexpensive: 'in + expensive', indefinite: 'in + definite',
 presence: 'pres · ence', stationary: 'sta · tion · ar · y', current: 'cur · rent', misbehave: 'mis + behave', misspell: 'mis + spell (so two s’s)' },
groups: [
 { blank: '^pre', bin: 'pre (before)', tap: 'pre at the start', tapSay: 'Tap words that start with pre.', words: ['prewash', 'preheats', 'preview', 'prejudge'] },
 { blank: '^dis', bin: 'dis (not, opposite)', tap: 'dis at the start', tapSay: 'Tap words that start with dis.', words: ['disable', 'discolor', 'disconnect', 'discomfort', 'dismount', 'disobey', 'dishonest', 'disapprove'] },
 { blank: '^mis', bin: 'mis (wrongly)', tap: 'mis at the start', tapSay: 'Tap words that start with mis.', words: ['mistaken', 'mistrust', 'misjudge', 'misunderstand'] },
 { blank: '^in', bin: 'in (not)', tap: 'in at the start', tapSay: 'Tap words that start with in.', words: ['incorrect', 'injustice', 'inexpensive', 'indefinite'] }
],
SENT: {
 prewash: 'Mommy will ___ the stained shirt.', preheats: 'Abba ___ the oven before baking.', preview: 'We saw a ___ of the new museum.', prejudge: 'Don’t ___ a new boy before you know him.',
 disable: 'Please ___ the alarm before you open the door.', discolor: 'Bleach can ___ your clothes.', disconnect: 'Please ___ the cord before you fix the lamp.', discomfort: 'The tight shoes caused ___.', dismount: 'Slow down before you ___ the bike.', disobey: 'Never ___ your parents.', dishonest: 'Cheating is ___.', disapprove: 'Rebbi will ___ of talking during davening.',
 mistaken: 'I was ___; the test is tomorrow.', mistrust: 'Don’t ___ a good friend.', misjudge: 'It is easy to ___ how deep the water is.', misunderstand: 'Speak clearly so they don’t ___.',
 incorrect: 'Fix the ___ answer.', injustice: 'Punishing the wrong boy is an ___.', inexpensive: 'The pen was cheap and ___.', indefinite: 'The trip is on hold for an ___ time.'
},
CLUE: { prejudge: 'to decide before you know', mistrust: 'to not trust', injustice: 'something that is not fair', indefinite: 'with no set end', dismount: 'to get off a horse or bike', discolor: 'to spoil the color' },
RHY: [ ['dismount', ['account', 'amount'], ['dismiss', 'preview']], ['mistrust', ['adjust', 'robust'], ['mister', 'prejudge']], ['disobey', ['okay', 'display'], ['disable', 'misjudge']], ['misjudge', ['nudge', 'fudge'], ['mismatch', 'discolor']] ],
warm: [ ['presence', 'We felt his presence.'], ['stationary', 'The gym bike is stationary.'] ],
review: [ ['current', 'The river current was strong.'], ['misbehave', 'Don’t misbehave in shul.'] ],
heart: [ ['misspell', 'Try not to misspell it.'] ],
sortSay: 'Sort by the prefix.', sortHint: 'Tap the speaker. Which prefix do you hear?',
hook: { label: 'The oven', title: 'A part at the front.', pic: '/pics/potato-kugel-in-oven.webp', alt: 'A potato kugel baking in the oven',
 pair: [ { text: 'Abba <b>preheats</b> the oven.' },
         { text: 'I <b>misspelled</b> a word.' } ],
 point: 'Pre means before. Mis means wrongly. Add the prefix and keep every letter: mis + spelled.' },
hookb: { kind: 'pick', say: 'How is it built?', show: '<p class="spsent">Rebbi will ___ of talking during davening.</p>', opts: ['dis + approve', 'diss + approve'], right: 0, n: 'dis',
 why: '<b>dis + approve</b>: one s, from dis.', pay: 'disapprove!' },
teach: [
 { label: 'mis', title: 'Watch me spell <em>misunderstand</em>.', parts: ['mis', 'understand'], notes: ['Prefix: <b>mis</b>. It means wrongly.', 'Whole word: <b>understand</b>.'], end: 'mis + understand: misunderstand.' },
 { label: 'pre', title: 'Now <em>preview</em>.', parts: ['pre', 'view'], notes: ['Prefix: <b>pre</b>. It means before.', 'Whole word: <b>view</b>.'], end: 'pre + view: preview.' },
 { label: 'in', title: 'Now <em>inexpensive</em>.', parts: ['in', 'expensive'], notes: ['Prefix: <b>in</b>. It often means not. Before p it is im: impossible.', 'Whole word: <b>expensive</b>.'], end: 'in + expensive: inexpensive.' }
],
who: { kind: 'who', say: 'How do you spell "incorrect"? Who’s right?', show: '<p class="spsent">Fix the ___ answer.</p>',
 opts: [ { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'incorrect' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'incorect' } ], right: 0, c: 'encorrect',
 why: 'in + correct: keep both r’s. <b>Incorrect</b>.', pay: 'Avi kept correct!', hint: 'Spell correct first.' },
we3: { w: 'dismount', hint: 'It is dis, then mount.' },
par: { who: 'Yehuda', pic: '/pics/potato-kugel-in-oven.webp', alt: 'Kugel in the oven',
 text: 'I was mistaiken about the time. Abba was upset, but he did not prejuge me. I did not mean to disobay. The rules were easy to misunderstan. My answer was incorect. Now I preveiw the schedule first.',
 fix: [['mistaiken', 'mistaken'], ['prejuge', 'prejudge'], ['disobay', 'disobey'], ['misunderstan', 'misunderstand'], ['incorect', 'incorrect'], ['preveiw', 'preview']] },
oops: { say: 'Avi spelled disapprove as dissapprove. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Rebbi will <b>dissapprove</b> of talking.', opts: ['dis + approve: just one s.', 'Disapprove has a long i.', 'Disapprove ends with oove.'], right: 0, n: 's',
 why: 'dis + approve: one s. <b>Disapprove</b>.', pay: 'One s!', w: 'disapprove' },
done: { say: 'I can add pre, dis, mis and in!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
