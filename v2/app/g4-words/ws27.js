/* v2/app/g4-words/ws27.js: Grade 4 Word Study, Unit 27 (Homophones). Code WS.G4.U27.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 27: her skill and words (root prince we've route patience).
   Added: the partner of each (prints, weave, patients), and flour/flower, knight/night, guest/guessed. Our own sentences.
   New rule: homophones sound the same (or almost the same) but have different spellings and meanings. Use the meaning to pick the spelling.
   route here is said like root (a way to go). The sort is by meaning: a person, an object, or an idea, action or time. Builds on: Unit 12 (silent letters). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws27', skill: 'I can spell words that sound the same.', builds: 'Unit 12: silent letters', teams: 'oo|ou|ow|ea|igh|kn|nce|nts|ve',
say: { wagon: 'wag · on', frozen: 'fro · zen', pebble: 'peb · ble', their: 'th · eir (a heart word)', there: 'th · ere (a heart word)', root: 'r · oo · t (part of a plant)', route: 'r · ou · t + silent e (a way to go)', prince: 'p · r · i · n · ce (a king’s son)', prints: 'p · r · i · n · t · s (marks you leave)',
 patience: 'pa · tience (waiting calmly)', patients: 'pa · tients (people a doctor helps)', knight: 'kn · igh · t (a soldier on a horse; k is silent)', night: 'n · igh · t (when it is dark)',
 flour: 'fl · our (for baking)', flower: 'fl · ow · er (it grows)', guest: 'g · ue · s · t (a visitor; u is silent)', guessed: 'guess + ed (made a guess)',
 weave: 'w · ea · v · e (to make cloth)', "we've": 'we + have = we’ve' },
cue: { route: 'a way to go', prints: 'marks left' },
groups: [
 { bin: 'names a person', tap: 'person', tapSay: 'Tap every word that names a person.', reSay: 'Look. This word names a person.', reTry: 'It names a person, like #.', words: ['prince', 'patients', 'knight', 'guest'] },
 { bin: 'an object', tap: 'object', tapSay: 'Tap every word for something you can touch.', reSay: 'Look. This word is a thing you can touch.', reTry: 'A thing you can touch, like #.', words: ['root', 'flour', 'flower'] }   /* not prints: he prints is a doing word too (review 15-28) */,
 { bin: 'not a person, not a thing to touch', tap: 'other', tapSay: 'Tap words that are not people or objects.', reSay: 'Look. Not a person. Not a thing to touch.', reTry: 'Not a person, not a thing. Like #.', words: ['patience', 'weave', 'guessed', 'night', 'route'] }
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
/* THE SCENE (WS4): the bakery counter (order WS4-1 #27). Each word goes to the place of what it means; he writes each word on the blackboard. */
scene: { pic: '/pics/ws4-sc-bakery-counter.webp', alt: 'Tzvi Hirsch behind the bakery counter; a customer in a black hat; a flour sack, flowers and a blank blackboard',
 places: [ { x: 20, y: 86, w: 26, h: 22 }, { x: 50, y: 86, w: 26, h: 22 }, { x: 80, y: 86, w: 26, h: 22 } ],
 at: { x: 60, y: 24, w: 32 },
 grows: { pieces: ['/pics/ws-w-flour.webp'], size: 7, n: 8, path: [[3,8],[22,8],0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
sortSay: 'Put each word in its place.', sortHint: 'Read the meaning. A person? A thing?',
hook: { label: 'The bakery counter', title: 'Two words. One sound.', pic: '/pics/ws4-sc-bakery-counter.webp', alt: 'Tzvi Hirsch behind the bakery counter; a customer in a black hat; a flour sack, flowers and a blank blackboard',
 pair: [ { text: 'Ima got <b>flour</b> for the challah.', pic: '/pics/bowl-of-flour.webp', alt: 'A bowl of flour' },
         { text: 'A <b>flower</b> grew by the window.', pic: '/pics/one-pink-rose-bloom.webp', alt: 'One pink flower' } ],
 point: 'Flour and flower sound the same. The meaning tells you the spelling.' },
hookb: { kind: 'pick', say: 'Which word fits?', show: '<p class="spsent">Ima uses ___ to bake challah.</p>', opts: ['flower', 'flour'], right: 1, n: 'flour',
 why: 'You bake with <b>flour</b>. A flower grows.', pay: 'Flour, for baking!' },
teach: [
 { label: 'root', title: 'Watch me spell <em>root</em>.', parts: ['r', 'oo', 't'], notes: ['/r/. Write <b>r</b>.', '/oo/. Here it is <b>oo</b>.', '/t/. Write <b>t</b>.'], end: 'Root: part of a plant. Route: a way to go.', we: { w: 'route', hint: 'A way to go: ou, then silent e.' } },
 { label: 'prince', title: 'Now <em>prince</em>.', parts: ['p', 'r', 'i', 'n', 'ce'], notes: ['/p/. Write <b>p</b>.', '/r/. Write <b>r</b>.', 'Short i. Write <b>i</b>.', '/n/. Write <b>n</b>.', '/s/ at the end. Write <b>ce</b>.'], end: 'Prince: a king’s son. Prints: marks.', we: { w: 'prints', hint: 'Marks left: t, s at the end.' } },
 { label: 'patience', title: 'Now <em>patience</em>.', parts: ['pa', 'tience'], notes: ['First part: <b>pa</b>. The a says its name.', '/shuns/. Here it is <b>tience</b>.'], end: 'Patience: waiting calmly. Patients: sick people.', we: { w: 'patients', hint: 'People a doctor helps: tients.' } }
],
who: { kind: 'who', say: 'Which word fits? Who’s right?', show: '<p class="spsent">The doctor helped many ___.</p>',
 opts: [ { name: 'Avrumi', pic: '/pics/core-c45-cast-avrumi.webp', say: 'patience' }, { name: 'Dovid', pic: '/pics/core-c45-cast-dovid.webp', say: 'patients' } ], right: 1, c: 'pacience',
 why: 'People a doctor helps are <b>patients</b>.', pay: 'Dovid used the meaning!', hint: 'People, or a way of waiting?' },
we3: { w: 'route', hint: 'Spell it: r, ou, t, then silent e.' },
par: { who: 'Tzvi Hirsch', pic: '/pics/bowl-of-flour.webp', alt: 'A bowl of flour',
 text: 'Last nite we had a gest for Shabbos. Ima baked challah with flower. I gessed the dessert. Our guest told a story about a prinse. We waited with pashence for the end.',
 fix: [['nite', 'night'], ['gest', 'guest'], ['flower', 'flour'], ['gessed', 'guessed'], ['prinse', 'prince'], ['pashence', 'patience']] },
oops: { say: 'Binyamin wrote: The bus takes a new root. Why is it wrong?', pic: '/pics/core-c45-cast-binyamin.webp', alt: 'Binyamin',
 wrote: 'The bus takes a new <b>root</b>.', opts: ['A way to go is route.', 'Root has two t’s.', 'Root is spelled rute.'], right: 0, n: 'route',
 why: 'A root is part of a plant. A way to go is a <b>route</b>.', pay: 'Meaning picks the spelling!', w: 'route' },
done: { say: 'I can spell words that sound the same!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
