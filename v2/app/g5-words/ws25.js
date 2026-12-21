/* v2/app/g5-words/ws25.js: Grade 5 Word Study, Unit 25 (Suffix -ion). Code WS.G5.U25.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 25: her skill and all 20 words (impress impression elect election locate location confuse confusion correct correction discuss discussion concentrate concentration estimate estimation decorate decoration exhaust exhaustion); review hopeless fearless forgiveness conclude conclusion.
   New rule: ion turns an action into a thing. Base ends in t or ss: just add ion (election, discussion). Base ends in e: drop the e, add ion (location).
   After s, ion often says /zhun/ (confusion, conclusion). The sort hides the ending: he hears the word and thinks of the base word. Builds on: Unit 24. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws25', skill: 'I can add ion to a base word.', builds: 'Unit 24: less and ness', teams: 'ssion|tion|sion',
today: 'Add ion to the end of a word.',
scene: { pic: '/pics/ws5-u25-siyum.webp', alt: 'Rabbi Feldman and the boys carry chairs into a hall with three blank banners on the wall',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 32, y: 26, w: 22, h: 20 }, { x: 58, y: 26, w: 22, h: 20 }, { x: 85, y: 26, w: 22, h: 20 }],
 at: { x: 58, y: 15, w: 70 },
 grows: { pieces: ['/pics/ws5-u25-garland.webp'], size: 8, n: 8, path: [[22,3], [96,3], 0] } },
say: { impression: 'impress + ion (keep ss)', election: 'elect + ion', location: 'locate: drop e, + ion', confusion: 'confuse: drop e, + ion', correction: 'correct + ion', discussion: 'discuss + ion (keep ss)',
 concentration: 'concentrate: drop e, + ion', estimation: 'estimate: drop e, + ion', decoration: 'decorate: drop e, + ion', exhaustion: 'exhaust + ion (silent h)', conclusion: 'conclude: drop de, + sion',
 hopeless: 'hope + less', fearless: 'fear + less', forgiveness: 'forgive + ness' },
groups: [
 { blank: 'tion$', bin: 'tion', tap: 'tion at the end', tapSay: 'Tap the words that end in tion.', words: ['election', 'correction', 'location', 'concentration', 'estimation', 'decoration', 'exhaustion'] },
 { blank: 'ssion$', bin: 'ssion (keep ss)', tap: 'ssion at the end', tapSay: 'Tap the words that end in ssion.', words: ['impression', 'discussion'] },
 { blank: 'sion$', bin: 'sion (“zhun”)', tap: 'sion that says “zhun”', tapSay: 'Tap the words where the ending says “zhun”.', words: ['confusion', 'conclusion'] }
],
SENT: {
 election: 'Who won the ___ for class leader?', correction: 'Rebbi made one ___ on my test.', location: 'This is a good ___ for the sukkah.', concentration: 'Learning takes ___.', estimation: 'My ___ was close to the real answer.', decoration: 'We hung a new ___ in the sukkah.', exhaustion: 'After the long hike, we felt ___.',
 impression: 'The new boy made a good ___.', discussion: 'We had a long ___ about the trip.', confusion: 'There was ___ about the time.', conclusion: 'At the ___ of the story, they all came home.'
},
CLUE: { estimation: 'a careful guess', exhaustion: 'being very, very tired', concentration: 'thinking hard about one thing', impression: 'what you think of someone at first', conclusion: 'the end', election: 'a vote to pick a leader' },
RHY: [ ['nation', ['location', 'decoration'], ['lotion', 'election']], ['collection', ['election', 'correction'], ['location', 'question']], ['fusion', ['confusion', 'conclusion'], ['fashion', 'discussion']] ],
warm: [ ['hopeless', 'Don’t give up; it is not hopeless.'], ['fearless', 'The fearless boy jumped in first.'] ],
review: [ ['forgiveness', 'He asked for forgiveness.'], ['conclude', 'We conclude with a song.'] ],
heart: [ ['ocean', 'The ocean is deep.'], ['cushion', 'Sit on the soft cushion.'] ],
sortSay: 'Sort by how the ending is spelled.', sortHint: 'Tap 🔊. Think of the base word.',
hook: { label: 'The sukkah', title: 'Adding ion.', pic: '/pics/core-c45-p-sukkah.webp', alt: 'A father and son build a sukkah at night',
 pair: [ { text: 'They <b>decorate</b> the sukkah.' },
         { text: 'Each thing they hang is a <b>decoration</b>.' } ],
 point: 'Decorate ends in e. Drop the e, then add ion: decoration.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">We hung a new ___ in the sukkah.</p>', opts: ['decorateion', 'decoration'], right: 1, n: 'decoration',
 why: 'Decorate: drop the e, add ion. <b>Decoration</b>.', pay: 'decoration!' },
teach: [
 { label: 'just add', title: 'Watch me spell <em>election</em>.', parts: ['elect', 'ion'], notes: ['Base word: <b>elect</b>. It ends in t.', 'Just add <b>ion</b>.'], end: 'elect + ion: election.', we: { w: 'correction', hint: 'Correct + ion.' } },
 { label: 'drop e', title: 'Now <em>location</em>.', parts: ['locat', 'ion'], notes: ['Base word: <b>locate</b>. It ends in e.', 'Drop the e. Add <b>ion</b>.'], end: 'locate + ion: location.', we: { w: 'decoration', hint: 'Decorate: drop the e, add ion.' } },
 { label: 'sion', title: 'Now <em>confusion</em>.', parts: ['confus', 'ion'], notes: ['Base word: <b>confuse</b>. Drop the e.', 'Add <b>ion</b>. One s + ion says “zhun”. Double ss + ion says “shun”.'], end: 'confuse + ion: confusion.', we: { w: 'conclusion', hint: 'It ends with “zhun”: sion.' } }
],
who: { kind: 'who', say: 'How do you spell "discussion"? Who’s right?', show: '<p class="spsent">We had a long ___ about the trip.</p>',
 opts: [ { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'discution' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'discussion' } ], right: 1, c: 'discusion',
 why: 'discuss + ion: keep the ss. <b>Discussion</b>.', pay: 'Eli kept the base word!', hint: 'Spell discuss first.' },
we3: { w: 'concentration', hint: 'Concentrate: drop the e, add ion.' },
par: { who: 'Yehuda', pic: '/pics/core-c45-p-sukkah.webp', alt: 'A father and son build a sukkah at night',
 text: 'We built the sukkah in a good locaton. Abba led a discusion about each decorasion. I made an estimetion of the paper chains. Abba made one correcsion. Then we felt exaustion and went to sleep.',
 fix: [['locaton', 'location'], ['discusion', 'discussion'], ['decorasion', 'decoration'], ['estimetion', 'estimation'], ['correcsion', 'correction'], ['exaustion', 'exhaustion']] },
oops: { say: 'Avi spelled concentration as concentrateion. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Learning takes <b>concentrateion</b>.', opts: ['Concentrate: drop the e, then add ion.', 'Concentration has a double t.', 'Concentration ends in sion.'], right: 0, n: 'e',
 why: 'concentrate + ion: drop the e. <b>Concentration</b>.', pay: 'Drop the e!', w: 'concentration' },
done: { say: 'I can add ion!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
