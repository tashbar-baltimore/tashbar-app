/* v2/app/g5-words/ws6.js: Grade 5 Word Study, Unit 6 (Variant vowel /ô/; diphthongs /oi/, /ou/). Code WS.G5.U06.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 6: her skill and all 20 words (joint foul coil hoist stout dawdle mouthful counter brought bawl fountain sprawls douse clause sprouts cautious turmoil scrawny foundation turquoise).
   New rule: /oi/ is oi in a word (coil), oy at the end. /ou/ is ou in a word (stout), ow at the end of a word or part (crowd and town are common too; foul and fountain use ou). /aw/ is aw (bawl), au (clause), ough (brought).
   Builds on: Grade 4 Units 19-20. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws6', skill: 'I can spell aw, oi and ou sounds.', builds: 'Level 4 Units 19-20: oi, ou, aw sounds', teams: 'ough|oi|oy|ou|aw|au|th|nt|st|qu|ui|ion',
scene: { pic: '/pics/ws6-sc-boiler.webp', alt: 'The boiler room: four blank gauges, a red valve and the custodian',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: each pile goes on its own pipe gauge (aw, oi, ou); he spells each word on the big boiler tank; a piece is added with each first-try right answer */
 places: [{ x: 52, y: 5, w: 11, h: 12, top: true }, { x: 63, y: 5, w: 11, h: 12, top: true }, { x: 74, y: 5, w: 11, h: 12, top: true }],
 at: { x: 22, y: 24, w: 30 },
 grows: { pieces: ['/pics/ws-w-coil.webp', '/pics/ws-w-fountain.webp'], size: 7, n: 8, path: [[4,96],[60,96],0] } },
say: { because: 'be · c · au · s · e (au says /aw/, s says /z/)', enough: 'e · n · ough (ough says /uf/)', laughter: 'l · augh · t · er (augh says /af/)', source: 's · our · c · e (our says /or/)', work: 'w · or · k (or says /er/ after w)', thirst: 'th · ir · s · t', squirm: 'squ · ir · m', renown: 're · n · ow · n', dawdle: 'daw · dle', mouthful: 'mouth + ful', counter: 'coun · ter', fountain: 'foun · tain', cautious: 'cau · tious (tious says /shus/)', turmoil: 'tur · moil', scrawny: 'scraw · ny', foundation: 'foun · da · tion', turquoise: 'tur · quoise (qu says /kw/, oi says /oi/, s says /z/)',
 brought: 'b · r · ough · t (ough says /aw/)', clause: 'c · l · au · s · e (s says /z/)', douse: 'd · ou · s · e', sprawls: 's · p · r · aw · l · s', sprouts: 's · p · r · ou · t · s' },
groups: [
 { blank: 'oi', bin: '/oi/ as in boy', tap: '/oi/, as in boy', words: ['joint', 'coil', 'hoist', 'turmoil', 'turquoise'] },
 { blank: 'ou', bin: '/ou/ as in out', tap: '/ou/, as in out', words: ['foul', 'stout', 'mouthful', 'counter', 'fountain', 'douse', 'sprouts', 'foundation'] },
 { blank: 'ough|aw|au', bin: '/aw/ as in saw', tap: '/aw/, as in saw', words: ['dawdle', 'brought', 'bawl', 'sprawls', 'clause', 'cautious', 'scrawny'] }
],
SENT: {
 joint: 'My knee ___ hurts when I run.', coil: 'Wind the rope into a ___.', hoist: 'The sailors ___ the flag up the pole.', turmoil: 'The busy street was in ___ after the storm.', turquoise: 'The sea was a bright ___ blue.',
 foul: 'The old milk had a ___ smell.', stout: 'The ___ old tree did not fall in the wind.', mouthful: 'Don’t talk with a ___ of food.', counter: 'Put the dishes on the kitchen ___.', fountain: 'Drink from the water ___ in the hall.', douse: 'Use water to ___ the campfire.', sprouts: 'A green shoot ___ from the seed.', foundation: 'Every house needs a strong ___.',
 dawdle: 'Don’t ___ on the way to school!', brought: 'Zeidy ___ us a gift.', bawl: 'The baby began to ___ loudly.', sprawls: 'The cat ___ across the whole couch.', clause: 'Each ___ of the rules was clear.', cautious: 'Be ___ when you cross the street.', scrawny: 'The ___ kitten needed food.'
},
CLUE: { hoist: 'to lift up', turmoil: 'great confusion', stout: 'strong and thick', douse: 'to pour water on', dawdle: 'to move too slowly', bawl: 'to cry loudly', cautious: 'careful', scrawny: 'very thin', clause: 'one part of a rule or a sentence' },
RHY: [ ['boil', ['coil', 'soil'], ['bowl', 'stout']], ['shout', ['stout', 'sprout'], ['shot', 'bawl']], ['ball', ['crawl', 'small'], ['bell', 'joint']], ['pause', ['clause', 'cause'], ['peace', 'coil']], ['caught', ['brought', 'taught'], ['cut', 'foul']] ],
warm: [ ['work', 'We work hard.'], ['thirst', 'Water ends your thirst.'] ],
review: [ ['squirm', 'Try not to squirm.'], ['renown', 'He was a rav of great renown.'] ],
heart: [ ['enough', 'We have enough.'], ['laughter', 'We heard laughter.'], ['because', 'I came because you called.'] ],
sortSay: 'Sort by the vowel sound.', sortHint: 'Say it. Boy, out or saw?',
hook: { label: 'The garden', title: 'Two sounds, two teams.', pic: '/pics/bean-sprout-pushing-up-from-soil.webp', alt: 'A young bean sprout pushing up out of dark soil',
 pair: [ { text: 'The rope is in a <b>coil</b>.', pic: '/pics/ws-w-coil.webp', alt: 'A rope wound into a neat coil' },
         { text: 'The cup sits on a <b>saucer</b>.', pic: '/pics/ws-w-saucer.webp', alt: 'A cup on a saucer' } ],
 point: 'Coil has oi, as in boy. Saucer has au, as in saw.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Zeidy ___ us a gift.</p>', opts: ['brought', 'brawt'], right: 0, n: 'brought',
 why: 'The letters ough can say /aw/: <b>brought</b>, thought, fought.', pay: 'It is ough, like thought!' },
teach: [
 { label: 'oi', title: 'Watch me spell <em>turmoil</em>.', parts: ['t', 'ur', 'm', 'oi', 'l'], notes: ['/t/. Write <b>t</b>.', '/er/. Write <b>ur</b>.', '/m/. Write <b>m</b>.', '/oi/ inside a word. Here it is <b>oi</b>.', '/l/. Write <b>l</b>.'], end: 'tur · moil: turmoil. (Royal is a rare one with oy.)' },
 { label: 'ou', title: 'Now <em>fountain</em>.', parts: ['f', 'ou', 'n', 't', 'ai', 'n'], notes: ['/f/. Write <b>f</b>.', '/ou/ inside a word. Here it is <b>ou</b>.', '/n/. Write <b>n</b>.', '/t/. Write <b>t</b>.', 'A quiet sound. Here it is <b>ai</b>, like mountain.', '/n/. Write <b>n</b>.'], end: 'foun · tain, like mountain. (Town and crowd use ow.)' },
 { label: 'au', title: 'Now <em>cautious</em>.', we: { w: 'clause', hint: 'au, like cautious.' }, parts: ['c', 'au', 'tious'], notes: ['/k/. Write <b>c</b>.', '/aw/ inside a word. Here it is <b>au</b>.', '/shus/. Write <b>tious</b>.'], end: 'cau · tious: cautious. (Lawn and dawdle use aw.)' }
],
who: { kind: 'who', say: 'How do you spell "scrawny"? Who’s right?', show: '<p class="spsent">The ___ kitten needed food.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'scrawny' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'scrauny' } ], right: 0, c: 'scronny',
 why: '/aw/ before n is often <b>aw</b>: <b>scrawny</b>, like dawn.', pay: 'Dovid used aw!', hint: 'Think of dawn.' },
we3: { w: 'hoist', hint: 'Spell it: h, oi, s, t.' },
par: { who: 'Avi', pic: '/pics/bean-sprout-pushing-up-from-soil.webp', alt: 'A bean sprout in soil',
 text: 'I planted a bean by the fowntain. I was cawtious with the water. Soon a shoot sprowts up. Its roots coyl in the dirt. Zeidy brot me a pot. Then I took a mowthful of water.',
 fix: [['fowntain', 'fountain'], ['cawtious', 'cautious'], ['sprowts', 'sprouts'], ['coyl', 'coil'], ['brot', 'brought'], ['mowthful', 'mouthful']] },
oops: { say: 'Naftali spelled bawl as baul. Why is it wrong?', pic: '/pics/core-f-cast-naftali.webp', alt: 'Naftali',
 wrote: 'The baby began to <b>baul</b>.', opts: ['Bawl is spelled with aw, like crawl.', 'Bawl has ou.', 'Bawl ends with e.'], right: 0, n: 'aw',
 why: 'Like crawl and shawl: <b>bawl</b>.', pay: 'It is aw, like crawl!', w: 'bawl' },
done: { say: 'I can spell aw, oi and ou!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
