/* v2/app/g4-words/ws27.js: Grade 4 Word Study, Unit 27 (Homophones). Code WS.G4.U27.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 27: her skill and words (root prince we've route patience).
   Added: the partner of each (prints, weave, patients), and flour/flower, knight/night, guest/guessed. Our own sentences.
   New rule: homophones sound the same (or almost the same) but have different spellings and meanings. Use the meaning to pick the spelling.
   route here is said like root (a way to go). The sort is by meaning: a person, an object, or an idea, action or time. Builds on: Unit 12 (silent letters). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws27', skill: 'I can pick the right homophone.', builds: 'Unit 12: silent letters', teams: 'oo|ou|ow|ea|igh|kn|nce|nts|ve',
say: { wagon: 'wag · on', frozen: 'fro · zen', pebble: 'peb · ble', their: 'th · eir (a heart word)', there: 'th · ere (a heart word)', root: 'r · oo · t (part of a plant)', route: 'r · ou · t + silent e (a way to go)', prince: 'p · r · i · n · ce (a king’s son)', prints: 'p · r · i · n · t · s (marks you leave)',
 patience: 'pa · tience (waiting calmly)', patients: 'pa · tients (people a doctor helps)', knight: 'kn · igh · t (a soldier on a horse; k is silent)', night: 'n · igh · t (when it is dark)',
 flour: 'fl · our (for baking)', flower: 'fl · ow · er (it grows)', guest: 'g · ue · s · t (a visitor; u is silent)', guessed: 'guess + ed (made a guess)',
 weave: 'w · ea · v · e (to make cloth)', "we've": 'we + have = we’ve' },
cue: { route: 'a way to go', prints: 'marks left' },
groups: [
 { bin: 'names a person', tap: 'person', tapSay: 'Tap every word that names a person.', words: ['prince', 'patients', 'knight', 'guest'] },
 { bin: 'an object', tap: 'object', tapSay: 'Tap every word for something you can touch.', words: ['root', 'prints', 'flour', 'flower'] },
 { bin: 'not a person, not a thing to touch', tap: 'other', tapSay: 'Tap words that are not people or objects.', words: ['patience', 'weave', 'guessed', 'night', 'route'] }
],
SENT: {
 prince: 'The king’s son is a ___.', patients: 'The doctor helped many ___.', knight: 'The ___ rode a horse.', guest: 'We had a ___ for Shabbos.',
 root: 'The tree has a long ___.', route: 'The bus takes the same ___ every day.', prints: 'The dog left muddy ___ on the floor.', flour: 'Ima uses ___ to bake challah.', flower: 'A red ___ grew in the garden.', night: 'We say Shema at ___.',
 patience: 'Waiting in line takes ___.', weave: 'They ___ baskets from grass.', guessed: 'I ___ the right answer!'
},
CLUE: { route: 'a way to get somewhere', patience: 'waiting without getting upset', patients: 'people a doctor takes care of', prints: 'marks left behind', knight: 'a soldier on a horse long ago', flour: 'white powder for baking' },
RHY: [ ['boot', ['root', 'shoot'], ['boat', 'guest']], ['since', ['prince', 'wince'], ['sense', 'flour']], ['sour', ['flour', 'flower'], ['sore', 'knight']], ['light', ['knight', 'night'], ['late', 'weave']], ['best', ['guest', 'guessed'], ['beast', 'root']] ],
warm: [ ['wagon', 'Pull the wagon.'], ['frozen', 'The pond is frozen.'] ],
review: [ ['pebble', 'I found a pebble.'], ['doctor', 'The doctor checked me.'] ],
heart: [ ['once', 'I went there once.'], ['their', 'That is their house.'], ['there', 'Put it over there.'] ],
sortSay: 'Sort by what the word means.', sortHint: 'Read the meaning. A person? A thing?',
hook: { label: 'Same sound', title: 'Two words. One sound.', pic: '/pics/bowl-of-flour.webp', alt: 'A metal bowl full of flour',
 pair: [ { text: 'Ima got <b>flour</b> for the challah.', pic: '/pics/bowl-of-flour.webp', alt: 'A bowl of flour' },
         { text: 'A <b>flower</b> grew by the window.', pic: '/pics/one-pink-rose-bloom.webp', alt: 'One pink flower' } ],
 point: 'Flour and flower sound the same. The meaning tells you the spelling.' },
hookb: { kind: 'pick', say: 'Which word fits?', show: '<p class="spsent">Ima uses ___ to bake challah.</p>', opts: ['flower', 'flour'], right: 1, n: 'flour',
 why: 'You bake with <b>flour</b>. A flower grows.', pay: 'Flour, for baking!' },
teach: [
 { label: 'root', title: 'Watch me spell <em>root</em>.', parts: ['r', 'oo', 't'], notes: ['/r/. Write <b>r</b>.', '/oo/. Here it is <b>oo</b>.', '/t/. Write <b>t</b>.'], end: 'Root: part of a plant. Route: a way to go.' },
 { label: 'prince', title: 'Now <em>prince</em>.', parts: ['p', 'r', 'i', 'n', 'ce'], notes: ['/p/. Write <b>p</b>.', '/r/. Write <b>r</b>.', 'Short i. Write <b>i</b>.', '/n/. Write <b>n</b>.', '/s/ at the end. Write <b>ce</b>.'], end: 'Prince: a king’s son. Prints: marks.' },
 { label: 'patience', title: 'Now <em>patience</em>.', parts: ['pa', 'tience'], notes: ['First part: <b>pa</b>. The a says its name.', '/shuns/. Here it is <b>tience</b>.'], end: 'Patience: waiting calmly. Patients: sick people.' }
],
who: { kind: 'who', say: 'Which word fits? Who’s right?', show: '<p class="spsent">The doctor helped many ___.</p>',
 opts: [ { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'patience' }, { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'patients' } ], right: 1, c: 'pacience',
 why: 'People a doctor helps are <b>patients</b>.', pay: 'Dovid used the meaning!', hint: 'People, or a way of waiting?' },
we3: { w: 'route', hint: 'Spell it: r, ou, t, then silent e.' },
par: { who: 'Mendy', pic: '/pics/bowl-of-flour.webp', alt: 'A bowl of flour',
 text: 'Last nite we had a gest for Shabbos. Ima baked challah with flower. I gessed the dessert. Our guest told a story about a prinse. We waited with pashence for the end.',
 fix: [['nite', 'night'], ['gest', 'guest'], ['flower', 'flour'], ['gessed', 'guessed'], ['prinse', 'prince'], ['pashence', 'patience']] },
oops: { say: 'Eli wrote: The bus takes a new root. Why is it wrong?', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli',
 wrote: 'The bus takes a new <b>root</b>.', opts: ['A way to go is route.', 'Root has two t’s.', 'Root is spelled rute.'], right: 0, n: 'route',
 why: 'A root is part of a plant. A way to go is a <b>route</b>.', pay: 'Meaning picks the spelling!', w: 'route' },
done: { say: 'I can pick the right homophone!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
