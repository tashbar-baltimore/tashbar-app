/* v2/app/g5-words/ws10.js: Grade 5 Word Study, Unit 10 (Closed syllables). Code WS.G5.U10.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 10: her skill and all 20 words (dentist jogger fifteen flatter submit mustang absent hollow empire blizzard culture goggles summon excite kennel valley fragment gallop vulture pigment); review won’t shouldn’t we’re clammy hammock.
   New rule: a closed syllable ends with a consonant, and its vowel is most often short. With two consonants between vowels, split between them: den · tist, jog · ger.
   If you hear one sound in the middle after a short vowel, it is often a double letter (hollow, summon). Builds on: Grade 4 Unit 21. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws10', skill: 'I can spell words with closed syllables.', builds: 'Level 4 Unit 21: closed syllables', teams: 'er|ow|ar|ey|ure|ire',
scene: { pic: '/pics/ws4-sc-snow-fort.webp', alt: 'A snow fort: two boys lean on a wall of six blank snow blocks',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: the two piles go on the two block rows; he spells each word block by block on the fort wall; a piece is added with each first-try right answer */
 places: [{ x: 30, y: 52, w: 20, h: 22 }, { x: 70.5, y: 52, w: 20, h: 22 }],
 at: { x: 50, y: 76, w: 56 },
 grows: { pieces: ['/pics/ws-w-goggles.webp', '/pics/ws-w-kennel.webp', '/pics/ws-w-valley.webp'], size: 7, n: 8, path: [[25,8],[60,8],0] } },
say: { jogger: 'jog · ger', flatter: 'flat · ter', hollow: 'hol · low', blizzard: 'bliz · zard', goggles: 'gog · gles', summon: 'sum · mon', kennel: 'ken · nel', valley: 'val · ley', gallop: 'gal · lop',
 dentist: 'den · tist', fifteen: 'fif · teen', submit: 'sub · mit', mustang: 'mus · tang', absent: 'ab · sent', empire: 'em · pire', culture: 'cul · ture', excite: 'ex · cite', fragment: 'frag · ment', vulture: 'vul · ture', pigment: 'pig · ment',
 'won’t': 'will + not = won’t (a special one)', 'shouldn’t': 'should + not = shouldn’t', 'we’re': 'we + are = we’re', clammy: 'clam · my', hammock: 'ham · mock', 'didn’t': 'did + not = didn’t', 'they’re': 'they + are = they’re' },
groups: [
 { blank: '([b-df-hj-np-tv-z])\\1', bin: 'double consonant', tap: 'a double middle consonant', tapSay: 'Tap words with a double middle consonant.', words: ['jogger', 'flatter', 'hollow', 'blizzard', 'goggles', 'summon', 'kennel', 'valley', 'gallop'] },
 { blank: '(?<=[aeiou])[^aeiou]{2}(?=[aeiou])', bin: 'two different consonants', tap: 'two different middle consonants', tapSay: 'Tap words with two different middle consonants.', words: ['dentist', 'fifteen', 'submit', 'mustang', 'absent', 'empire', 'culture', 'excite', 'fragment', 'vulture', 'pigment'] }
],
SENT: {
 jogger: 'A ___ ran past our house.', flatter: 'The pancake got ___ when I pressed it.', hollow: 'An owl lives in the ___ tree.', blizzard: 'The ___ closed the schools.', goggles: 'Wear ___ to protect your eyes.', summon: 'Ring the bell to ___ the boys.', kennel: 'The dog sleeps in a ___.', valley: 'A river runs through the ___.', gallop: 'Watch the horses ___ across the field.',
 dentist: 'The ___ checked my teeth.', fifteen: 'Ten plus five is ___.', submit: 'Please ___ your work on time.', mustang: 'A ___ is a wild horse.', absent: 'Two boys were ___ today.', empire: 'Rome was a huge ___.', culture: 'Every people has its own ___.', excite: 'The trip will ___ the boys.', fragment: 'I found a ___ of an old plate.', vulture: 'A ___ circled over the desert.', pigment: 'Paint gets its color from ___.'
},
CLUE: { summon: 'to call someone to come', mustang: 'a wild horse', empire: 'many lands under one ruler', fragment: 'a broken piece', pigment: 'what gives something its color', gallop: 'to run fast, like a horse', kennel: 'a house for a dog' },
RHY: [ ['hollow', ['follow', 'swallow'], ['hill', 'kennel']], ['valley', ['alley', 'rally'], ['bully', 'empire']], ['blizzard', ['wizard', 'lizard'], ['buzzard', 'dentist']], ['submit', ['commit', 'permit'], ['summon', 'absent']], ['excite', ['invite', 'ignite'], ['exit', 'culture']] ],
warm: [ ['shouldn’t', 'You shouldn’t run inside.'], ['we’re', 'We’re late!'] ],
review: [ ['clammy', 'My hands felt clammy.'], ['hammock', 'Zeidy rests in a hammock.'] ],
heart: [ ['won’t', 'I won’t forget.'], ['island', 'We sailed to an island.'], ['answer', 'I know the answer.'] ],
sortSay: 'Sort by the middle consonants.', sortHint: 'Clap it. Two same letters, or two different?',
hook: { label: 'The valley', title: 'Closed first parts.', pic: '/pics/emek-haelah-valley-view.webp', alt: 'Emek HaElah, the wide valley of fields and hills, seen from a hilltop',
 pair: [ { text: 'We hiked into the <b>valley</b>.', pic: '/pics/ws-w-valley.webp', alt: 'A green valley between two hills' },
         { text: 'The <b>napkin</b> is on the table.', pic: '/pics/ws-w-napkin.webp', alt: 'A folded cloth napkin' } ],
 point: 'Val · ley and nap · kin: the first part ends with a consonant. It is closed, so the vowel is short.' },
hookb: { kind: 'pick', say: 'Which way do you clap it?', show: '<p class="spsent">A river runs through the ___.</p>', opts: ['va · lley', 'val · ley'], right: 1, n: 'val',
 why: '<b>Val · ley</b>: split between the two l’s. The part val is closed.', pay: 'val · ley!' },
teach: [
 { label: 'double', title: 'Watch me spell <em>blizzard</em>.', parts: ['bliz', 'zard'], notes: ['First part: <b>bliz</b>. Short i, closed by z.', 'Next part: <b>zard</b>. It starts with z too.'], end: 'bliz · zard: two z’s.' },
 { label: 'different', title: 'Now <em>fragment</em>.', parts: ['frag', 'ment'], notes: ['First part: <b>frag</b>. Short a, closed by g.', 'Next part: <b>ment</b>.'], end: 'frag · ment: fragment.' },
 { label: 'x', title: 'Now <em>excite</em>.', parts: ['ex', 'cite'], notes: ['First part: <b>ex</b>. Short e, closed by x.', 'Next part: <b>cite</b>. The c says /s/ before i.'], end: 'ex · cite: excite.' }
],
who: { kind: 'who', say: 'How do you spell "kennel"? Who’s right?', show: '<p class="spsent">The dog sleeps in a ___.</p>',
 opts: [ { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'kennel' }, { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'kenel' } ], right: 0, c: 'kennle',
 why: 'ken · nel: here the n is doubled: <b>kennel</b>. Clap it to hear both parts.', pay: 'Naftali doubled the n!', hint: 'Clap it: ken-nel.' },
we3: { w: 'dentist', hint: 'Spell it: den, then tist.' },
par: { who: 'Yehuda', pic: '/pics/emek-haelah-valley-view.webp', alt: 'A wide valley of fields and hills',
 text: 'We hiked into the valy. I counted fiveteen sheep. A horse began to galop. I found a fragmint of clay. Then a vulcher flew overhead. Two boys were absint that day.',
 fix: [['valy', 'valley'], ['fiveteen', 'fifteen'], ['galop', 'gallop'], ['fragmint', 'fragment'], ['vulcher', 'vulture'], ['absint', 'absent']] },
oops: { say: 'Avi spelled summon as sumon. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Ring the bell to <b>sumon</b> the boys.', opts: ['sum · mon: summon has two m’s.', 'Summon ends with en.', 'Summon has a long u.'], right: 0, n: 'mm',
 why: 'sum · mon: two m’s. <b>Summon</b>.', pay: 'Double the m!', w: 'summon' },
done: { say: 'I can spell closed syllables!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
