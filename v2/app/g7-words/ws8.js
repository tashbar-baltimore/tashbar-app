/* v2/app/g7-words/ws8.js: Level 7 Word Study, Unit 8 (the quiet vowel: find it in a word from the same family). Code WS.G7.U08.
   SOURCE: seat 1L3, in her Words Book 5 unit shape (docs/v2-all/pieces/words-678.md); builds on Unit 7 (vowels that change in a family).
   New rule: some vowels sound like "uh", so you cannot hear which letter it is: memory, grammar, president.
   A family word makes the vowel loud: memorial, grammatical, preside. Say that word to know the letter.
   The sort hides the quiet vowel; the 🔊 does not tell it, so he must think of the family word. Engine: ../g2-words/ws-unit.js. */
WSU({ perLevel: 5,
scene: { pic: '/pics/ws6-sc-headline.webp', alt: 'The newsroom: five blank headline strips on a cork board',
 places: [ { x: 51.5, y: 5, w: 9.5, h: 12, top: true }, { x: 62, y: 5, w: 9.5, h: 12, top: true }, { x: 72.5, y: 5, w: 9.5, h: 12, top: true } ],
 at: { x: 57, y: 45, w: 22 },
 grows: { pieces: ['/pics/ws6-cut-paper.webp'], size: 6, n: 12, path: [[8,93],[55,93],0] } },
cast: [ { name: 'Benny', pic: '/pics/ws6-cast-benny.webp' } ],
shufPicks: true,
guide: '/pics/guide-m68-gavriel-talk.webp',
todayPair: true,
id: 'g7-ws8', skill: 'I can spell a quiet vowel by its family word.', builds: 'Unit 7: vowels that change in a family', teams: 'tion|ar|ent|or',
say: { composition: 'composition: compose', opposite: 'opposite: oppose', harmony: 'harmony: harmonic', memory: 'memory: memorial',
 grammar: 'grammar: grammatical', similar: 'similar: similarity', popular: 'popular: popularity',
 president: 'president: preside', resident: 'resident: reside', inspiration: 'inspiration: inspire',
 thermos: 'therm + os', crumb: 'crumb: silent b (crumble)', competition: 'competition: compete', wisdom: 'wisdom: wise' },
groups: [
 { blank: '(?<=^(comp|opp|harm|mem))o', bin: 'o', tap: 'o (compose, memorial)', tapSay: 'Tap the words with a quiet o.', words: ['composition', 'opposite', 'harmony', 'memory'] },
 { blank: '(?<=^(gramm|simil|popul))a', bin: 'a', tap: 'a (grammatical)', tapSay: 'Tap the words with a quiet a.', words: ['grammar', 'similar', 'popular'] },
 { blank: '(?<=^(pres|res|insp))i', bin: 'i', tap: 'i (preside, inspire)', tapSay: 'Tap the words with a quiet i.', words: ['president', 'resident', 'inspiration'] }
],
SENT: {
 composition: 'He played a new ___ on the piano.', opposite: 'Hot is the ___ of cold.', harmony: 'The boys sang in ___.', memory: 'I have a good ___ of that trip.',
 grammar: 'Nouns and verbs are part of ___.', similar: 'The two brothers look ___.', popular: 'Soccer is a ___ game.',
 president: 'The ___ runs the country. He gave a speech.', resident: 'Every ___ of the street came out.', inspiration: 'Zeidy is my ___.'
},
CLUE: { opposite: 'as different as can be', harmony: 'voices that sound good together', similar: 'almost the same', resident: 'a person who lives in a place', inspiration: 'someone who makes you want to do good', composition: 'a piece of music someone wrote' },
RHY: [ ['pose', ['compose', 'oppose'], ['composition', 'opposite']], ['side', ['preside', 'reside'], ['president', 'resident']], ['tire', ['inspire', 'fire'], ['inspiration', 'tear']] ],
warm: [ ['competition', 'Our team won the competition.'], ['wisdom', 'Shlomo HaMelech had great wisdom.'] ],
review: [ ['thermos', 'Abba keeps hot tea in a thermos.'], ['crumb', 'A crumb fell off the challah.'] ],
heart: [ ['business', 'Abba runs a small business.'], ['aisle', 'Walk down the aisle.'] ],
sortSay: 'Sort by the quiet vowel.', sortHint: 'Say the family word: compose, grammatical, preside.',
hook: { label: 'The quiet vowel', title: 'Say a family word. Hear the quiet vowel.', pic: '/pics/ws6-sc-headline.webp', alt: 'The newsroom: five blank headline strips on a cork board',
 pair: [ { text: 'The boys sing together in <b>harmony</b>.', pic: '/pics/lang-mech7-choir-concert.webp', alt: 'A boys’ choir sings on a small stage' },
         { text: 'He tells about a <b>memory</b> from long ago.', pic: '/pics/boy-on-bicycle.webp', alt: 'An old black and white photo of a smiling boy in a cap sitting on a bicycle' } ] },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Nouns and verbs are part of ___.</p>', opts: ['grammer', 'grammar'], right: 1, n: 'a',
 why: 'Say grammatical: you hear the a. <b>grammar</b>.', pay: 'grammar!' },
teach: [
 { label: 'o', title: 'Watch me spell <em>memory</em>.', parts: ['mem', 'o', 'ry'], notes: ['The middle says uh.', 'Say <b>memorial</b>: you hear an <b>o</b>.', 'Then <b>ry</b>.'], end: 'memorial, memory: the o.' },
 { label: 'a', title: 'Now <em>similar</em>.', parts: ['simil', 'a', 'r'], notes: ['The end says ur.', 'Say <b>similarity</b>: you hear an <b>a</b>.', 'Then <b>r</b>.'], end: 'similarity, similar: the a.' },
 { label: 'i', title: 'Now <em>president</em>.', parts: ['pres', 'i', 'dent'], notes: ['The middle says uh.', 'Say <b>preside</b>: you hear an <b>i</b>.', 'Then <b>dent</b>.'], end: 'preside, president: the i.' }
],
who: { kind: 'who', say: 'Who spelled the missing word right?', show: '<p class="spsent">Soccer is a ___ game.</p>',
 opts: [ { name: 'Yoni', pic: '/pics/ws6-cast-yoni.webp', say: 'populer' }, { name: 'Akiva', pic: '/pics/ws6-cast-akiva.webp', say: 'popular' } ], right: 1, c: 'popuyler',
 why: 'Say popularity: you hear the a. <b>popular</b>.', pay: 'Akiva said popularity!', hint: 'Say popularity.' },
we3: { w: 'opposite', hint: 'Say oppose. Then spell opposite.' },
par: { who: 'Mendel', pic: '/pics/classical-guitar.webp', alt: 'A wooden guitar lying on its side',
 text: 'Our class wrote a song. It was a happy compasition. We sang in harmeny. One part was the oppasite of the other. The song was very populer. Our rebbe said it was an insperation. It is my best memery of the year.',
 fix: [['compasition', 'composition'], ['harmeny', 'harmony'], ['oppasite', 'opposite'], ['populer', 'popular'], ['insperation', 'inspiration'], ['memery', 'memory']] },
oops: { say: 'Gavriel spelled resident as resadent. Why is it wrong?', pic: '/pics/ws6-cast-gavriel.webp', alt: 'Gavriel',
 wrote: 'Every <b>resadent</b> of the street came out.', opts: ['Say reside: you hear an i. resident.', 'Say resadent fast: you hear an a.', 'Think of grammatical: it has an a.'], right: 0, n: 'i',
 why: 'reside, resident: the i. <b>resident</b>.', pay: 'Reside has an i!', w: 'resident' },
done: { say: 'I can find the quiet vowel!', pic: '/pics/ws6-sc-headline.webp', alt: 'The newsroom: five blank headline strips on a cork board', home: 'Say memory and memorial. Spell both.' }
});
