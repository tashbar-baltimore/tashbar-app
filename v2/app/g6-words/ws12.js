/* v2/app/g6-words/ws12.js: Level 6 Word Study, Unit 12 (endings ant, ent, ient). Code WS.G6.U12.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 11 (ous, ious and eous).
   New rule: ant and ent sound the same, so think of the family word: importance gives important, difference gives different.
   The shent sound at the end is spelled tient or cient (patient, ancient).
   The sort hides the ending: he hears dist? and picks ant, ent or ient. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
id: 'g6-ws12', skill: 'I can spell words with ant, ent and ient.', builds: 'Unit 11: ous, ious and eous', teams: 'ant|ent|ient|tient|cient',
say: { important: 'im + port + ant', distant: 'dis + tant', elegant: 'el + e + gant', pleasant: 'pleas + ant', vacant: 'va + cant', tolerant: 'tol + er + ant',
 different: 'dif + fer + ent', absent: 'ab + sent', excellent: 'ex + cel + lent', confident: 'con + fi + dent', urgent: 'ur + gent', present: 'pres + ent',
 patient: 'pa + tient (shent)', ancient: 'an + cient (shent)', convenient: 'con + ven + i + ent', ingredient: 'in + gre + di + ent', efficient: 'ef + fi + cient (shent)',
 collide: 'col + lide', compound: 'com + pound', curious: 'cur + i + ous', courageous: 'cour + age + ous' },
groups: [
 { blank: 'ant$', bin: 'ant', tap: 'ant', tapSay: 'Tap the words spelled with ant.', words: ['important', 'distant', 'elegant', 'pleasant', 'vacant', 'tolerant'] },
 { blank: 'ent$', bin: 'ent', tap: 'ent', tapSay: 'Tap the words spelled with ent.', words: ['different', 'absent', 'excellent', 'confident', 'urgent', 'present'] },
 { blank: 'ient$', bin: 'ient', tap: 'ient', tapSay: 'Tap the words spelled with ient.', words: ['patient', 'ancient', 'convenient', 'ingredient', 'efficient'] }
],
SENT: {
 important: 'It is ___ to wash before we eat bread.', distant: 'We saw a ___ ship far out at sea.', elegant: 'Zeidy wore an ___ new suit to the wedding.', pleasant: 'We had a ___ walk in the park.', vacant: 'The ___ lot has no house on it.', tolerant: 'A good friend is ___ of small mistakes.',
 different: 'Each snowflake is ___.', absent: 'Two boys were ___ from school today.', excellent: 'You did an ___ job!', confident: 'He felt ___ before the race.', urgent: 'The doctor got an ___ call.', present: 'Every boy was ___ for davening.',
 patient: 'Be ___ and wait your turn.', ancient: 'The pyramids are very ___.', convenient: 'The store is close and ___.', ingredient: 'Flour is the main ___ in bread.', efficient: 'A dishwasher is fast and ___.'
},
CLUE: { vacant: 'empty, with no one in it', ancient: 'very, very old', absent: 'not here', urgent: 'it must be done right now', ingredient: 'one thing that goes into a recipe', distant: 'far away' },
RHY: [ ['pleasant', ['present', 'peasant'], ['plant', 'patient']], ['patient', ['ancient', 'impatient'], ['pleasant', 'important']], ['distant', ['instant', 'assistant'], ['absent', 'elegant']] ],
warm: [ ['collide', 'Two carts can collide.'], ['compound', 'Sunflower is a compound word.'] ],
review: [ ['curious', 'The curious boy asked many questions.'], ['courageous', 'The courageous firefighter ran in.'] ],
heart: [ ['calendar', 'Mark the date on the calendar.'], ['knowledge', 'Learning Torah gives us knowledge.'] ],
sortSay: 'Sort by the ending.', sortHint: 'Tap 🔊. Think of the family word. Then pick ant, ent or ient.',
hook: { label: 'Endings', title: 'Ant, ent or ient?', pic: '/pics/core-map-explorer-sea-routes.webp', alt: 'A map of the ocean with sailing ships on dotted routes',
 pair: [ { text: 'Ships sailed to <b>distant</b> lands.', pic: '/pics/core-map-explorer-sea-routes.webp', alt: 'A map of the ocean with sailing ships on dotted routes' },
         { text: 'His friend waits. He is <b>patient</b>.', pic: '/pics/core-math-ops0403-today.webp', alt: 'A boy looks at a jar of marbles while his friend waits with a notebook' } ],
 point: 'Ant and ent sound the same. Think of the family word: distance, difference.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Each snowflake is ___.</p>', opts: ['differant', 'different'], right: 1, n: 'different',
 why: 'The family word is difference: <b>different</b>.', pay: 'different!' },
teach: [
 { label: 'ant', title: 'Watch me spell <em>important</em>.', parts: ['import', 'ant'], notes: ['The family word is import<b>ance</b>.', 'Ance goes with <b>ant</b>.'], end: 'import + ant: important.' },
 { label: 'ent', title: 'Now <em>different</em>.', parts: ['differ', 'ent'], notes: ['The family word is differ<b>ence</b>.', 'Ence goes with <b>ent</b>.'], end: 'differ + ent: different.' },
 { label: 'ient', title: 'Now <em>patient</em>.', parts: ['pa', 'tient'], notes: ['Say it: pay-shent.', 'Write shent as <b>tient</b>.'], end: 'pa + tient: patient.' }
],
who: { kind: 'who', say: 'How do you spell "excellent"? Who’s right?', show: '<p class="spsent">You did an ___ job!</p>',
 opts: [ { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'excellent' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'excellant' } ], right: 0, c: 'exelent',
 why: 'The family word is excellence: <b>excellent</b> ends in ent.', pay: 'Chaim thought of excellence!', hint: 'Think of excellence.' },
we3: { w: 'convenient', hint: 'It is con, then ven, then i, then ent.' },
par: { who: 'Shimon', pic: '/pics/core-map-explorer-sea-routes.webp', alt: 'A map of the ocean with sailing ships on dotted routes',
 text: 'Long ago, ships sailed to distent lands. The trip was very importent. The sailors had to be pashent for many weeks. Each day at sea was diffrent. The captain was confadent. He did an excelent job.',
 fix: [['distent', 'distant'], ['importent', 'important'], ['pashent', 'patient'], ['diffrent', 'different'], ['confadent', 'confident'], ['excelent', 'excellent']] },
oops: { say: 'Eli spelled ancient as anshent. Why is it wrong?', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli',
 wrote: 'The pyramids are very <b>anshent</b>.', opts: ['The shent sound is spelled cient here: ancient.', 'Ancient starts with e.', 'Ancient ends in ant.'], right: 0, n: 'ci',
 why: 'an + cient: <b>ancient</b>.', pay: 'Cient says shent!', w: 'ancient' },
done: { say: 'I can spell ant, ent and ient words!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Find something ancient or important at home. Spell both words.' }
});
