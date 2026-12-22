/* v2/app/g5-words/ws7.js: Grade 5 Word Study, Unit 7 (Plurals). Code WS.G5.U07.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 7: her skill and all 20 words (rattlers fangs countries liberties potatoes rodeos taxes reptiles surroundings beliefs difficulties batches abilities lashes identities losses possibilities notches zeroes eddies); review brought counter coil mangoes.
   New rule: most words add s. After s, x, ch, sh add es (taxes, batches). Consonant + y: change y to i, add es (countries). Consonant + o often adds es (potatoes, zeroes);
   vowel + o adds s (rodeos). Words ending in ief just add s (beliefs, chiefs). Builds on: Grade 4 Unit 14. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws7', skill: 'I can spell plurals: s, es and ies.', builds: 'Level 4 Unit 14: plurals with s, es and ies', teams: 'ie|ss|tch|sh|ea',
scene: { pic: '/pics/ws4-sc-zoo.webp', alt: 'A class trip to the zoo: a rebbe and boys on a path, blank signs by a tiger and a bison',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: each plural pile goes on its own sign; he spells each word on the sign by the tiger; a piece is added with each first-try right answer */
 places: [{ x: 10, y: 26, w: 18, h: 22 }, { x: 45, y: 24, w: 18, h: 22 }, { x: 88, y: 46, w: 18, h: 22 }],
 at: { x: 72, y: 27, w: 34 },
 grows: { pieces: ['/pics/ws-w-potatoes.webp', '/pics/ws-w-tiger.webp', '/pics/ws-w-bison.webp'], size: 7, n: 8, path: [[52,93],[92,93],0] } },
say: { rattlers: 'rattler + s', fangs: 'fang + s', rodeos: 'rodeo + s (a vowel before the o)', reptiles: 'reptile + s', surroundings: 'surrounding + s', beliefs: 'belief + s (keep the f)',
 potatoes: 'potato + es (a consonant before the o)', taxes: 'tax + es', batches: 'batch + es', lashes: 'lash + es', losses: 'loss + es', notches: 'notch + es', zeroes: 'zero + es (zeros is also used; learn zeroes here)',
 countries: 'country: y to i, + es', liberties: 'liberty: y to i, + es', difficulties: 'difficulty: y to i, + es', abilities: 'ability: y to i, + es', identities: 'identity: y to i, + es', possibilities: 'possibility: y to i, + es', eddies: 'eddy: y to i, + es',
 mangoes: 'mango + es', brought: 'b · r · ough · t (ough says /aw/)', counter: 'coun · ter', coil: 'c · oi · l', clause: 'c · l · au · s · e', sprouts: 'sprout + s' },
groups: [
 { blank: 's$', bin: 'just s', tap: 'just s added', tapSay: 'Tap words where only s was added.', words: ['rattlers', 'fangs', 'rodeos', 'reptiles', 'surroundings', 'beliefs'] },
 { blank: 'es$', bin: 'just es', tap: 'just es added', tapSay: 'Tap words where only es was added.', words: ['potatoes', 'taxes', 'batches', 'lashes', 'losses', 'notches', 'heroes'] },
 { blank: 'ies$', bin: 'y to i, add es', tap: 'y changed to i', words: ['countries', 'liberties', 'difficulties', 'abilities', 'identities', 'possibilities', 'stories'] }
],
SENT: {
 stories: 'Zeidy tells us ___ at night.',
 heroes: 'The firemen were real ___.',
 rattlers: 'Rattlesnakes are also called ___.', fangs: 'The snake showed its sharp ___.', rodeos: 'Cowboys ride horses at ___.', reptiles: 'Snakes and lizards are ___.', surroundings: 'Look around at your new ___.', beliefs: 'We hold our ___ strongly.',
 potatoes: 'Ima peeled ___ for the kugel.', taxes: 'People pay ___ to the government.', batches: 'We baked three ___ of cookies.', lashes: 'Your eye ___ keep dust out.', losses: 'The team had two wins and three ___.', notches: 'He cut three ___ in the stick.', zeroes: 'One million has six ___.',
 countries: 'Many ___ have their own flag.', liberties: 'The Bill of Rights protects our ___.', difficulties: 'He worked hard through his ___.', abilities: 'Reading and drawing are two of his ___.', identities: 'The spies hid their real ___.', possibilities: 'There are many ___ for what to do on the trip.', eddies: 'Leaves spun in the ___ of the stream.'
},
CLUE: { eddies: 'small whirlpools in water', liberties: 'freedoms', identities: 'who people really are', rattlers: 'rattlesnakes', notches: 'small V-shaped cuts', surroundings: 'everything around you', possibilities: 'things that could happen' },
RHY: [ ['bangs', ['fangs', 'hangs'], ['bins', 'taxes']], ['fixes', ['mixes', 'sixes'], ['faxes', 'beliefs']], ['matches', ['batches', 'patches'], ['matters', 'stories']], ['bosses', ['losses', 'tosses'], ['bases', 'rodeos']] ],
warm: [ ['brought', 'Zeidy brought a gift.'], ['sprouts', 'A shoot sprouts.'] ],
review: [ ['counter', 'Put it on the counter.'], ['mangoes', 'We bought ripe mangoes.'] ],
heart: [ ['children', 'The children sang.'], ['feet', 'My feet are cold.'], ['geese', 'Geese flew south.'] ],
sortSay: 'Sort by how the plural is made.', sortHint: 'Think of just one. How does it end?',
hook: { label: 'Kugel', title: 'More than one.', pic: '/pics/potato-kugel-in-oven.webp', alt: 'A glass baking dish of potato kugel baking in the oven',
 pair: [ { text: 'We ate two <b>peaches</b>.' },
         { text: 'Ima cut two <b>lemons</b>.' } ],
 point: 'Peach ends in ch, so add es: peaches. Lemon just adds s: lemons.' },
hookb: { kind: 'pick', say: 'Which plural is spelled right?', show: '<p class="spsent">Cowboys ride horses at ___.</p>', opts: ['rodeoes', 'rodeos'], right: 1, n: 'rodeos',
 why: 'Rodeo has a vowel before the o, so just s: <b>rodeos</b>.', pay: 'Vowel + o: just s!' },
teach: [
 { label: 'o + es', title: 'Watch me spell <em>potatoes</em>.', parts: ['potato', 'es'], notes: ['One: <b>potato</b>. A consonant, t, before the o.', 'So here we add <b>es</b>.'], end: 'potato + es: potatoes. (Pianos and photos just add s.)' },
 { label: 'x + es', title: 'Now <em>taxes</em>.', parts: ['tax', 'es'], notes: ['One: <b>tax</b>. It ends in x.', 'After s, x, ch or sh, add <b>es</b>.'], end: 'tax + es: taxes.' },
 { label: 'ies', title: 'Now <em>possibilities</em>.', parts: ['possibilit', 'i', 'es'], notes: ['One: <b>possibility</b>. A consonant, t, before the y.', 'Change y to <b>i</b>.', 'Add <b>es</b>.'], end: 'Possibility → possibilities.' }
],
who: { kind: 'who', say: 'How do you spell "losses"? Who’s right?', show: '<p class="spsent">The team had two wins and three ___.</p>',
 opts: [ { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'losses' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'loss’s' } ], right: 0, c: 'losess',
 why: 'Loss ends in s, so add es: <b>losses</b>. No ’ in a plural!', pay: 'Chaim added es!', hint: 'Does a plural use ’?' },
we3: { w: 'taxes', hint: 'Tax ends in x, so add es.' },
par: { who: 'Mendy', pic: '/pics/potato-kugel-in-oven.webp', alt: 'Potato kugel in the oven',
 text: 'We peeled potatos for two bachs of kugel. Our trip had many possibilitys. We saw reptils with sharp fangz. Kids from many countrys came too.',
 fix: [['potatos', 'potatoes'], ['bachs', 'batches'], ['possibilitys', 'possibilities'], ['reptils', 'reptiles'], ['fangz', 'fangs'], ['countrys', 'countries']] },
oops: { say: 'Avi spelled notches as notchs. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'He cut three <b>notchs</b>.', opts: ['After ch, add es.', 'Notches changes y to i.', 'Notches has a silent e.'], right: 0, n: 'es',
 why: 'Notch ends in ch: add es. <b>Notches</b>.', pay: 'It ends in ch, so add es!', w: 'notches' },
done: { say: 'I can spell plurals!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
