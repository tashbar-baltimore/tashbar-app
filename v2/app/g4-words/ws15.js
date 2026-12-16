/* v2/app/g4-words/ws15.js: Grade 4 Word Study, Unit 15 (Compound words). Code WS.G4.U15.
   SOURCE: Mrs. Khaver's Grade 4 spelling book, Unit 15: her skill and words (fishbowl campfire railroad bedroom yourself lookout overhead snowstorm blindfold overdo).
   Added (same pattern, until the full list is in): overnight, overcoat. Our own sentences.
   New rule: a compound word is two words joined. Spell each small word just as it is; drop nothing and add nothing (over + do = overdo).
   Builds on: Unit 6 (prefixes: a part added to the start). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g4-ws15', skill: 'I can spell compound words.', teams: 'ow|ir|oa|oo|ou|ea|er|sh|ight|ind',
say: { fishbowl: 'fish + bowl', campfire: 'camp + fire', railroad: 'rail + road', bedroom: 'bed + room', yourself: 'your + self', lookout: 'look + out', overhead: 'over + head',
 snowstorm: 'snow + storm', blindfold: 'blind + fold', overdo: 'over + do', overnight: 'over + night', overcoat: 'over + coat' },
groups: [
 { bin: 'over + a word', tap: 'over at the start', words: ['overhead', 'overdo', 'overnight', 'overcoat'] },
 { bin: 'outside words', tap: 'an outside word', words: ['campfire', 'railroad', 'lookout', 'snowstorm'] },
 { bin: 'inside words', tap: 'an inside word', words: ['fishbowl', 'bedroom', 'yourself', 'blindfold'] }
],
SENT: {
 overhead: 'A plane flew ___.', overdo: 'Don’t ___ it, or you’ll get tired.', overnight: 'We stayed ___ at Bubby’s house.', overcoat: 'Wear your warm ___ in the snow.',
 campfire: 'We sang around the ___.', railroad: 'The train runs on the ___.', lookout: 'Eli stood on the ___ tower.', snowstorm: 'The ___ closed the roads.',
 fishbowl: 'Feed the fish in the ___.', bedroom: 'Clean up your ___.', yourself: 'Did you make it by ___?', blindfold: 'Put on the ___ for the game.'
},
CLUE: { overhead: 'up above your head', overdo: 'to do too much', lookout: 'a high place to watch from', blindfold: 'a cloth over your eyes', railroad: 'the tracks a train runs on', overnight: 'all through the night' },
RHY: [ ['goal', ['fishbowl', 'roll'], ['ball', 'bedroom']], ['red', ['overhead', 'bed'], ['road', 'lookout']], ['zoom', ['bedroom', 'broom'], ['zoo', 'campfire']], ['toad', ['railroad', 'load'], ['tide', 'overdo']], ['shout', ['lookout', 'about'], ['short', 'yourself']] ],
warm: [ ['babies', 'The babies slept.'], ['boxes', 'Stack the boxes.'] ],
review: [ ['bridge', 'Walk over the bridge.'], ['thumbs', 'He gave two thumbs up.'] ],
heart: [ ['something', 'I found something good.'], ['everyone', 'Everyone came to shul.'], ['without', 'Don’t go without me.'] ],
sortSay: 'Sort the compound words.', sortHint: 'over at the start? Outside? Inside?',
hook: { label: 'The campfire', title: 'The boys sang at the <em>campfire</em>.', pic: '/pics/read-flu-campfire-niggun.webp', alt: 'Camp boys singing a quiet niggun around a campfire at night by a lake',
 lines: ['Stars shone <b>overhead</b>.', 'camp + fire = campfire. over + head = overhead.', 'Two small words make one big word.'] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Feed the fish in the ___.</p>', opts: ['fishbowl', 'fishbol'], right: 0, n: 'fishbowl',
 why: 'fish + bowl. Keep all of bowl: <b>fishbowl</b>.', pay: 'Both words whole!' },
teach: [
 { label: 'two words', title: 'Watch me spell <em>snowstorm</em>.', parts: ['snow', 'storm'], notes: ['First word: <b>snow</b>.', 'Second word: <b>storm</b>. Join them.'], end: 'snow + storm: snowstorm.' },
 { label: 'over', title: 'Now <em>overdo</em>.', parts: ['over', 'do'], notes: ['First word: <b>over</b>.', 'Second word: <b>do</b>. Just d, o. Add nothing.'], end: 'over + do: overdo.' },
 { label: 'self', title: 'Now <em>yourself</em>.', parts: ['your', 'self'], notes: ['First word: <b>your</b>. Keep the u!', 'Second word: <b>self</b>.'], end: 'your + self: yourself.' }
],
who: { kind: 'who', say: 'How do you spell "railroad"? Who’s right?', show: '<p class="spsent">The train runs on the ___.</p>',
 opts: [ { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'railroad' }, { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'railrode' } ], right: 0,
 why: 'rail + road, a road for trains: <b>railroad</b>.', pay: 'Naftali kept road!', hint: 'What two small words make it?' },
we3: { w: 'campfire', hint: 'camp, then fire.' },
par: { who: 'Yossi', pic: '/pics/read-flu-campfire-niggun.webp', alt: 'Boys singing around a campfire',
 text: 'At camp we sat by the campfyre. Stars shone overhed. I stayed overnite in the cabin. We played a game with a blindfoled. Then I stood on the lookowt. My counselor asked, \u201cDid you make your bed by yourslef?\u201d',
 fix: [['campfyre', 'campfire'], ['overhed', 'overhead'], ['overnite', 'overnight'], ['blindfoled', 'blindfold'], ['lookowt', 'lookout'], ['yourslef', 'yourself']] },
oops: { say: 'Avi spelled bedroom as bedrom. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Clean up your <b>bedrom</b>.', opts: ['bed + room: keep the whole word room.', 'bedroom has two d’s.', 'bedroom ends with e.'], right: 0, n: 'room',
 why: 'Spell both words whole: bed + room = <b>bedroom</b>.', pay: 'Both words whole!', w: 'bedroom' },
done: { say: 'I can spell compound words!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'ask someone to read you 10 of the words. Spell each one.' }
});
