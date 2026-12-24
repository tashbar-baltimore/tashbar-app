/* v2/app/g4-words/ws15.js: Grade 4 Word Study, Unit 15 (Compound words). Code WS.G4.U15.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 15: her skill and words (fishbowl campfire railroad bedroom yourself lookout overhead snowstorm blindfold overdo).
   Added (same pattern, until the full list is in): overnight, overcoat. Our own sentences.
   New rule: a compound word is two words joined. Spell each small word just as it is; drop nothing and add nothing (over + do = overdo).
   PLAIN-WORDS-TAUGHT: compound word (the hook shows camp + fire = campfire, with both pictures).
   Builds on: Unit 6 (prefixes: a part added to the start). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws15', skill: 'I can spell compound words.', builds: 'Unit 6: prefixes (a part added to a word)', teams: 'ow|ir|oa|oo|ou|ea|er|sh|ight|ind',
say: { fishbowl: 'fish + bowl', campfire: 'camp + fire', railroad: 'rail + road', bedroom: 'bed + room', yourself: 'your + self', lookout: 'look + out', overhead: 'over + head',
 snowstorm: 'snow + storm', blindfold: 'blind + fold', overdo: 'over + do', overnight: 'over + night', overcoat: 'over + coat' , thumbs: 'th · u · m · s (b is silent)', everyone: 'ev · er · y · one' },
groups: [
 { blank: '^over', bin: 'over + a word', tap: 'over', tapSay: 'Tap the words that start with over.', words: ['overcoat', 'overhead', 'overnight'],
   reSay: 'Look. Two words make one: over + a word.', reLit: '^over', reTry: 'Spell over, then the second word, like #.' },
 { blank: '^(camp|fish|blind|snow|bed|rail|look|up)', bin: 'another word first', tap: 'another first word', tapSay: 'Tap the words without over.', words: ['campfire', 'fishbowl', 'blindfold', 'snowstorm', 'bedroom', 'railroad', 'lookout', 'upstairs'],
   reSay: 'Look. Two words make one.', reLit: '^(camp|fish|blind|snow|bed|rail|look|up)', reTry: 'Spell both small words, like #.' }
],
SENT: {
 upstairs: 'He ran ___ to bed.',
 overhead: 'A plane flew ___.', overdo: 'Don’t ___ it, or you’ll get tired.', overnight: 'We stayed ___ at Bubby’s house.', overcoat: 'Wear your warm ___ in the snow.',
 campfire: 'We sang around the ___.', railroad: 'The train runs on the ___.', lookout: 'Eli stood on the ___ tower.', snowstorm: 'The ___ closed the roads.',
 fishbowl: 'Feed the fish in the ___.', bedroom: 'Clean up your ___.', yourself: 'Did you make it by ___?', blindfold: 'Put on the ___ for the game.'
},
CLUE: { overhead: 'up above your head', overdo: 'to do too much', lookout: 'a high place to watch from', blindfold: 'a cloth over your eyes', railroad: 'the tracks a train runs on', overnight: 'all through the night' },
RHY: [ ['goal', ['fishbowl', 'roll'], ['ball', 'bedroom']], ['red', ['overhead', 'bed'], ['road', 'lookout']], ['zoom', ['bedroom', 'broom'], ['zoo', 'campfire']], ['toad', ['railroad', 'load'], ['tide', 'overdo']], ['shout', ['lookout', 'about'], ['short', 'yourself']] ],
warm: [ ['babies', 'The babies slept.'], ['boxes', 'Stack the boxes.'] ],
review: [ ['bridge', 'Walk over the bridge.'], ['thumbs', 'He gave two thumbs up.'] ],
heart: [ ['something', 'I found something good.'], ['everyone', 'Everyone came to shul.'], ['answer', 'Raise your hand to answer.'] ],
/* THE SCENE (WS4): the Lag BaOmer campout (order WS4-1 #15). He writes each word on the big signboard at top right and sorts words
   onto the other three signboards; the pictures of the words he spelled gather by the fire. */
scene: { pic: '/pics/ws4-sc-campout.webp', alt: 'A campout at dusk: two boys roast marshmallows at a campfire, tents, a lookout tower and four blank signboards',
 places: [ { x: 15, y: 22, w: 26, h: 20 }, { x: 13, y: 53, w: 24, h: 20 } ],
 at: { x: 74, y: 22, w: 40 },   /* wide enough for 3 word parts (build) without leaving the picture */
 grows: { pieces: ['/pics/ws-w-campfire.webp', '/pics/ws-w-railroad.webp', '/pics/ws-w-snowstorm.webp', '/pics/ws-w-fishbowl.webp'], size: 7, n: 10, path: [[26, 91], [74, 91], 0] } },
guide: '/pics/core-c45-avrumi-guide.webp',
cast: [ { name: 'Avrumi', pic: '/pics/ws4-pose-avrumi-point.webp' }, { name: 'Tzvi Hirsch', pic: '/pics/ws4-pose-tzvi-worried.webp' } ],
build: true,   /* he builds each word from its two small words on the sign (review 15-28: a real act, not only over or not) */
sortSay: 'Does it start with over? Put it on its sign.', sortHint: 'Tap 🔊. Does it start with over?',
hook: { label: 'The campfire', title: 'Two words make one.', pic: '/pics/ws4-sc-campout.webp', alt: 'Two boys at a campfire at dusk',
 pair: [ { text: 'We sang at the <b>campfire</b>.', pic: '/pics/ws-w-campfire.webp', alt: 'A crackling campfire with logs' },
         { text: 'I left a <b>footprint</b> on the floor.', pic: '/pics/ws-w-footprint.webp', alt: 'A muddy boot print on a floor' } ],
 point: 'Camp + fire = campfire. Foot + print = footprint. Two small words make one new word.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Feed the fish in the ___.</p>', opts: ['fishbowl', 'fishbol'], right: 0, n: 'fishbowl',
 why: 'fish + bowl. Keep all of bowl: <b>fishbowl</b>.', pay: 'Both words whole!' },
teach: [
 { label: 'two words', title: 'Watch me spell <em>snowstorm</em>.', parts: ['snow', 'storm'], notes: ['First word: <b>snow</b>.', 'Second word: <b>storm</b>. Join them.'], end: 'snow + storm: snowstorm.' },
 { label: 'over', title: 'Now <em>overdo</em>.', parts: ['over', 'do'], notes: ['First word: <b>over</b>.', 'Second word: <b>do</b>. Just d, o. Add nothing.'], end: 'over + do: overdo.' },
 { label: 'self', title: 'Now <em>yourself</em>.', parts: ['your', 'self'], notes: ['First word: <b>your</b>. Keep the u!', 'Second word: <b>self</b>.'], end: 'your + self: yourself.', we: { w: 'blindfold', hint: 'Blind, then fold.' } }
],
who: { kind: 'who', say: 'How do you spell "railroad"? Who’s right?', show: '<p class="spsent">The train runs on the ___.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/ws4-pose-dovid-cheer.webp', say: 'railroad' }, { name: 'Yehuda', pic: '/pics/ws4-pose-yehuda-think.webp', say: 'railrode' } ], right: 0, c: 'raleroad',
 why: 'rail + road, a road for trains: <b>railroad</b>.', pay: 'Dovid kept road!', hint: 'What two small words make it?' },
we3: { w: 'campfire', hint: 'Camp, then fire.' },
par: { who: 'Tzvi Hirsch', pic: '/pics/ws4-sc-campout.webp', alt: 'The campout',
 text: 'At camp we sat by the campfyre. Stars shone overhed. I stayed overnite in the tent. We played a game with a blindfoled. Then I stood on the lookowt. My counselor asked, \u201cDid you make your bed by yourslef?\u201d',
 fix: [['campfyre', 'campfire'], ['overhed', 'overhead'], ['overnite', 'overnight'], ['blindfoled', 'blindfold'], ['lookowt', 'lookout'], ['yourslef', 'yourself']] },
oops: { say: 'Binyamin spelled bedroom as bedrom. Why is it wrong?', pic: '/pics/core-c45-cast-binyamin.webp', alt: 'Binyamin',
 wrote: 'Clean up your <b>bedrom</b>.', opts: ['bed + room: keep the whole word room.', 'Bedroom has two d’s.', 'Bedroom ends with e.'], right: 0, n: 'room',
 why: 'Spell both words whole: bed + room = <b>bedroom</b>.', pay: 'Both words whole!', w: 'bedroom' },
done: { say: 'I can spell compound words!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
