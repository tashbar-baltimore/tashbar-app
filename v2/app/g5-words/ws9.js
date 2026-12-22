/* v2/app/g5-words/ws9.js: Grade 5 Word Study, Unit 9 (Contractions). Code WS.G5.U09.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 9: her skill and all 20 words (you’ve she’d that’s what’s doesn’t there’s you’re wasn’t we’ll we’ve we’re couldn’t I’ve didn’t they’re shouldn’t wouldn’t he’d don’t isn’t); review dripping applied won’t aren’t.
   New rule: a contraction joins two words and an apostrophe (’) takes the place of the missing letters: do + not = don’t (the o of not is gone).
   n’t = not; ’ve = have; ’ll = will; ’re = are; ’s = is; ’d = would or had. won’t is a special one (will not). Builds on: Grade 4 homophones (they’re, there). Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws9', skill: 'I can spell contractions.', builds: 'Level 4 Unit 27: homophones (they’re, there)', teams: 'n’t|’ve|’ll|’re|’s|’d|th|wh|sh|ou|ey|oe',
scene: { pic: '/pics/ws4-sc-purim-seudah.webp', alt: 'The Purim seudah: Abba and the boys in costumes at the table, four empty baskets in front',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: each contraction pile goes in its own basket; he packs each word into the baskets; a piece is added with each first-try right answer */
 places: [{ x: 16, y: 74, w: 22, h: 22 }, { x: 39, y: 74, w: 22, h: 22 }, { x: 61, y: 74, w: 22, h: 22 }],
 at: { x: 50, y: 62, w: 50 },
 grows: { pieces: ['/pics/ws-w-basket.webp'], size: 7, n: 8, path: [[76,66],[96,66],0] } },
say: { 'We’re': 'We + are = We’re', 'Don’t': 'Do + not = Don’t', 'It’s': 'It + is = It’s', 'I’ll': 'I + will = I’ll', 'They’re': 'They + are = They’re', there: 'th · ere (ere says /air/ here)', 'you’ve': 'you + have = you’ve', 'we’ve': 'we + have = we’ve', 'I’ve': 'I + have = I’ve', 'we’ll': 'we + will = we’ll',
 'doesn’t': 'does + not = doesn’t', 'wasn’t': 'was + not = wasn’t', 'couldn’t': 'could + not = couldn’t', 'didn’t': 'did + not = didn’t', 'shouldn’t': 'should + not = shouldn’t', 'wouldn’t': 'would + not = wouldn’t', 'don’t': 'do + not = don’t', 'isn’t': 'is + not = isn’t',
 'she’d': 'she + would = she’d', 'he’d': 'he + would = he’d', 'that’s': 'that + is = that’s', 'what’s': 'what + is = what’s', 'there’s': 'there + is = there’s', 'you’re': 'you + are = you’re', 'we’re': 'we + are = we’re', 'they’re': 'they + are = they’re',
 'won’t': 'will + not = won’t (a special one)', 'aren’t': 'are + not = aren’t', dripping: 'drip + p + ing', applied: 'apply: y to i, + ed', envied: 'envy: y to i, + ed', jogging: 'jog + g + ing' },
groups: [
 { blank: 'n’t$', bin: 'not → n’t', tap: 'n’t', tapSay: 'Tap the words made with not.', words: ['doesn’t', 'wasn’t', 'couldn’t', 'didn’t', 'shouldn’t', 'wouldn’t', 'don’t', 'isn’t'] },
 { blank: '’[a-z]+$', bin: 'have, will → ’ve, ’ll', tap: '’ve or ’ll', tapSay: 'Tap the words made with have or will.', words: ['you’ve', 'we’ve', 'I’ve', 'we’ll'] },
 { blank: '’[a-z]+$', bin: 'is, are, would → ’s, ’re, ’d', tap: '’s, ’re or ’d', tapSay: 'Tap words made with is, are or would.', words: ['that’s', 'what’s', 'there’s', 'you’re', 'we’re', 'they’re', 'she’d', 'he’d'] }
],
SENT: {
 'doesn’t': 'He ___ like spicy food. (does not)', 'wasn’t': 'It ___ cold today. (was not)', 'couldn’t': 'I ___ find my hat. (could not)', 'didn’t': 'We ___ hear the bell. (did not)', 'shouldn’t': 'You ___ run in the hall. (should not)', 'wouldn’t': 'The door ___ open. (would not)', 'don’t': 'Please ___ forget your lunch. (do not)', 'isn’t': 'It ___ time to go yet. (is not)',
 'you’ve': '___ grown so tall! (you have)', 'we’ve': '___ finished the whole sefer! (we have)', 'I’ve': '___ read this book before. (I have)', 'we’ll': '___ go to shul together. (we will)',
 'that’s': '___ a great idea! (that is)', 'what’s': '___ your name? (what is)', 'there’s': '___ a bird on the roof. (there is)', 'you’re': '___ my best friend. (you are)', 'we’re': '___ late for Mincha! (we are)', 'they’re': '___ coming for Shabbos. (they are)', 'she’d': 'Bubby said ___ bake a cake. (she would)', 'he’d': 'Avi said ___ help us. (he would)'
},
CLUE: { 'shouldn’t': 'should not', 'they’re': 'they are', 'you’ve': 'you have', 'we’ll': 'we will', 'he’d': 'he would', 'what’s': 'what is' },
RHY: [ ['hair', ['they’re', 'where'], ['here', 'don’t']], ['peel', ['we’ll', 'feel'], ['pill', 'isn’t']], ['cats', ['that’s', 'hats'], ['cots', 'we’re']], ['cuts', ['what’s', 'nuts'], ['cats', 'you’ve']], ['seed', ['he’d', 'she’d'], ['said', 'didn’t']] ],
warm: [ ['dripping', 'The tap was dripping.'], ['applied', 'He applied to a yeshiva.'] ],
review: [ ['won’t', 'I won’t be late.'], ['aren’t', 'We aren’t ready yet.'] ],
heart: [ ['answer', 'I know the answer.'], ['ocean', 'The ocean is deep.'], ['there', 'Put it over there.'] ],
sortSay: 'Hear it. Which word lost letters? Put it in that basket.', sortHint: 'Say the two long words. Which one shrank?',
hook: { label: 'The crew', title: 'Two words made short.', pic: '/pics/core-c45-b1-ch9b.webp', alt: 'A rebbi and six boys lean in together around a table',
 pair: [ { text: '<b>Don’t</b> be late!' },
         { text: '<b>We’ll</b> meet after Mincha.' } ],
 point: 'Do not → don’t. We will → we’ll. The mark ’ stands for the letters left out.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">___ coming for Shabbos. (they are)</p>', opts: ['Their', 'They’re'], right: 1, n: 'they’re',
 why: 'they + are = <b>they’re</b>. The ’ takes the place of a.', pay: 'They’re = they are!' },
teach: [
 { label: 'n’t', title: 'Watch me spell <em>don’t</em>.', parts: ['do', 'n', '’', 't'], notes: ['First word: <b>do</b>.', 'From not, keep <b>n</b>.', 'The o of not is gone. Put <b>’</b> in its place.', 'Keep the <b>t</b>.'], end: 'do + not = don’t.' },
 { label: '’ve', title: 'Now <em>you’ve</em>.', parts: ['you', '’', 've'], notes: ['First word: <b>you</b>.', 'The h and a of have are gone. Put <b>’</b>.', 'Keep <b>ve</b>.'], end: 'you + have = you’ve.' },
 { label: '’re', title: 'Now <em>we’re</em>.', parts: ['we', '’', 're'], notes: ['First word: <b>we</b>.', 'The a of are is gone. Put <b>’</b>.', 'Keep <b>re</b>.'], end: 'we + are = we’re.' }
],
who: { kind: 'who', say: 'How do you spell "didn’t"? Who’s right?', show: '<p class="spsent">We ___ hear the bell. (did not)</p>',
 opts: [ { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'did’nt' }, { name: 'Chaim', pic: '/pics/core-f-cast-chaim.webp', say: 'didn’t' } ], right: 1, c: 'didnt',
 why: 'The ’ goes where the o of not was: <b>didn’t</b>.', pay: 'Chaim put it in the right place!', hint: 'Which letter is missing?' },
we3: { w: 'isn’t', hint: 'Spell it: is, n, ’, t.' },
par: { who: 'Dovid', pic: '/pics/core-c45-b1-ch9b.webp', alt: 'A rebbi and boys around a table',
 text: 'Our plan was simple. Were meeting after Mincha. Dont be late! Its a surprise for the rebbi. Ill bring the cake. You shouldnt tell anyone. Theyre going to be so happy.',
 fix: [['Were', 'We’re'], ['Dont', 'Don’t'], ['Its', 'It’s'], ['Ill', 'I’ll'], ['shouldnt', 'shouldn’t'], ['Theyre', 'They’re']] },
oops: { say: 'Eli wrote wasnt. Why is it wrong?', pic: '/pics/core-f-cast-eli.webp', alt: 'Eli',
 wrote: 'It <b>wasnt</b> cold today.', opts: ['A contraction needs ’ where letters are missing.', 'Wasn’t has two s’s.', 'Wasn’t ends with e.'], right: 0, n: '’',
 why: 'was + not: the o is gone, so write <b>wasn’t</b>.', pay: 'Don’t forget the ’!', w: 'wasn’t' },
done: { say: 'I can spell contractions!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
