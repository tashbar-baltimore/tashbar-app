/* v2/app/g5-words/ws8.js: Grade 5 Word Study, Unit 8 (Inflectional endings). Code WS.G5.U08.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 8: her skill and all 20 words (jogging dripping skimmed accepted amusing easing regretted forbidding referred injured deserved applied relied renewing complicated qualified threatening gnarled envied fascinated); review difficulties notches rodeos adoring.
   New rule: before ed or ing: (1) one short vowel + one consonant at the end of a stressed syllable: double it (jog → jogging, regret → regretted, refer → referred);
   if the last syllable is not stressed, don’t (threaten → threatening). (2) Silent e: drop it (amuse → amusing). (3) Consonant + y: y to i before ed (apply → applied).
   (4) Otherwise just add (accept → accepted). Builds on: Grade 4 Units 16-17. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws8', skill: 'I can add ed and ing to any word.', builds: 'Level 4 Units 16-17: ed, ing and y to i', teams: 'ing|ed',
scene: { pic: '/pics/ws4-sc-basement-lab.webp', alt: 'A basement workshop: a boy in goggles points at five blank panels on a pegboard',
 /* S1-FIX 2026-12-22: library scene (art rule a) while order WS5-1 never came: each ending rule has its own panel; he spells each word on the cutting mat; a piece is added with each first-try right answer */
 places: [{ x: 46.4, y: 38, w: 12, h: 22 }, { x: 59.6, y: 38, w: 12, h: 22 }, { x: 72.9, y: 38, w: 12, h: 22 }, { x: 86.2, y: 38, w: 12, h: 22 }],
 at: { x: 51, y: 87, w: 40 },
 grows: { pieces: ['/pics/ws-w-pipe.webp', '/pics/ws-w-nozzle.webp', '/pics/ws-w-screw.webp'], size: 7, n: 8, path: [[60,96],[96,96],0] } },
say: { opened: 'open + ed (stress on o, so no double)', visited: 'visit + ed (stress on vis, so no double)', traveled: 'travel + ed (stress on trav, so no double)', diaries: 'diary: y to i, + es', jogging: 'jog + g + ing', dripping: 'drip + p + ing', skimmed: 'skim + m + ed', regretted: 're · GRET + t + ed (stress on gret)', forbidding: 'for · BID + d + ing (stress on bid)', referred: 're · FER + r + ed (stress on fer)',
 amusing: 'amuse, drop the e, + ing', easing: 'ease, drop the e, + ing', injured: 'injure, drop the e, + ed', deserved: 'deserve, drop the e, + ed', complicated: 'complicate, drop the e, + ed', fascinated: 'fascinate, drop the e, + ed',
 applied: 'apply: y to i, + ed', relied: 'rely: y to i, + ed', qualified: 'qualify: y to i, + ed', envied: 'envy: y to i, + ed',
 accepted: 'accept + ed', renewing: 'renew + ing', threatening: 'THREAT · en + ing (stress on threat, so no double)', gnarled: 'gnarl + ed (g is silent)',
 adoring: 'adore, drop the e, + ing', difficulties: 'difficulty: y to i, + es', notches: 'notch + es', rodeos: 'rodeo + s', potatoes: 'potato + es', countries: 'country: y to i, + es' },
groups: [
 { blank: '(?<=([a-z]))\\1(?=(?:ed|ing)$)', bin: 'double the last letter', tap: 'a doubled last letter', tapSay: 'Tap words where the last letter doubled.', words: ['jogging', 'dripping', 'skimmed', 'regretted', 'forbidding', 'referred'] },
 { blank: '(?=(?:ed|ing)$)', bin: 'drop the e', tap: 'a dropped e', tapSay: 'Tap words where the e was dropped.', words: ['amusing', 'easing', 'injured', 'deserved', 'complicated', 'fascinated'] },
 { blank: 'i(?=ed$)', bin: 'y to i', tap: 'y changed to i', tapSay: 'Tap words where y became i.', words: ['applied', 'relied', 'qualified', 'envied'] },
 { blank: '(?=(?:ed|ing)$)', bin: 'just add', tap: 'nothing changed', tapSay: 'Tap words where nothing changed.', words: ['accepted', 'renewing', 'threatening', 'gnarled'] }
],
SENT: {
 jogging: 'Abba goes ___ every morning.', dripping: 'Water was ___ from the tap.', skimmed: 'I ___ the page to find the answer.', regretted: 'He ___ saying the unkind words.', forbidding: 'The sign was ___ dogs in the park.', referred: 'The rebbi ___ us to the next pasuk.',
 amusing: 'The clown was so ___ that we laughed.', easing: 'The rain was ___ up at last.', injured: 'He ___ his ankle playing ball.', deserved: 'He ___ the prize for his hard work.', complicated: 'The rules were too ___ to follow.', fascinated: 'We were ___ by the stars.',
 applied: 'My brother ___ to a new yeshiva.', relied: 'We ___ on Zeidy’s map.', qualified: 'Our team ___ for the finals.', envied: 'He never ___ his friend’s new bike.',
 accepted: 'He ___ the gift with thanks.', renewing: 'We are ___ our library cards.', threatening: 'Dark clouds were ___ rain.', gnarled: 'The old tree had ___ branches.'
},
CLUE: { skimmed: 'read quickly', regretted: 'felt sorry about', forbidding: 'not allowing', referred: 'sent someone to look at', envied: 'wished you had what someone else has', gnarled: 'twisted and knotty', fascinated: 'very interested' },
RHY: [ ['logging', ['jogging', 'clogging'], ['lagging', 'easing']], ['slipping', ['dripping', 'tripping'], ['sleeping', 'renewing']], ['spied', ['applied', 'relied'], ['spade', 'gnarled']], ['pleasing', ['easing', 'teasing'], ['pressing', 'skimmed']], ['preferred', ['referred', 'stirred'], ['prepared', 'envied']] ],
warm: [ ['potatoes', 'We peeled potatoes.'], ['countries', 'Many countries came.'] ],
review: [ ['diaries', 'We write in our diaries.'], ['adoring', 'The adoring crowd cheered.'] ],
heart: [ ['answer', 'I know the answer.'], ['island', 'We sailed to an island.'], ['ocean', 'The ocean is deep.'] ],
sortSay: 'Sort by how the base word changed.', sortHint: 'Find the base word. What changed?',
hook: { label: 'The tap', title: 'Before you add ing.', pic: '/pics/dripping-tap.webp', alt: 'A tap with drops of water falling from it',
 pair: [ { text: 'Water was <b>dripping</b> from the tap.', pic: '/pics/ws-w-faucet.webp', alt: 'A kitchen faucet with water running' },
         { text: 'The kettle is <b>boiling</b>.', pic: '/pics/ws-w-kettle.webp', alt: 'A whistling kettle on a stove' } ],
 point: 'Drip has a short vowel and one last consonant: double the p. Boil has a team: just add ing.' },
hookb: { kind: 'pick', say: 'Which word is spelled right?', show: '<p class="spsent">Dark clouds were ___ rain.</p>', opts: ['threatenning', 'threatening'], right: 1, n: 'threatening',
 why: 'THREAT · en: the stress is on threat, not en. So don’t double: <b>threatening</b>.', pay: 'No stress, no double!' },
teach: [
 { label: 'stress', title: 'Watch me spell <em>regretted</em>.', parts: ['regret', 't', 'ed'], notes: ['Base word: <b>regret</b>. Say it: re · GRET. The stress is on gret.', 'Stressed, one short vowel, one consonant: double it. Add <b>t</b>.', 'Add <b>ed</b>.'], end: 'regret + t + ed: regretted.' },
 { label: 'drop e', title: 'Now <em>complicated</em>.', parts: ['complicat', 'ed'], notes: ['Base word: <b>complicate</b>. Drop the silent e.', 'Add <b>ed</b>.'], end: 'Complicate, drop the e: complicated.' },
 { label: 'y to i', title: 'Now <em>qualified</em>.', parts: ['qualif', 'i', 'ed'], notes: ['Base word: <b>qualify</b>. A consonant, f, before y.', 'Change y to <b>i</b>.', 'Add <b>ed</b>.'], end: 'Qualify → qualified.' }
],
who: { kind: 'who', say: 'How do you spell "referred"? Who’s right?', show: '<p class="spsent">The rebbi ___ us to the next pasuk.</p>',
 opts: [ { name: 'Naftali', pic: '/pics/core-f-cast-naftali.webp', say: 'refered' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'referred' } ], right: 1, c: 'referd',
 why: 're · FER: the stress is on fer. Double the r: <b>referred</b>.', pay: 'Eli doubled the r!', hint: 'Say it. Where is the stress?' },
we3: { w: 'accepted', hint: 'Accept, then ed.' },
par: { who: 'Yossi', pic: '/pics/dripping-tap.webp', alt: 'A dripping tap',
 text: 'This morning I went joging. The tap was driping when I came home. Abba aplyed a new washer. I was fasinated by how it worked. It was not complecated. The rain was easeing too.',
 fix: [['joging', 'jogging'], ['driping', 'dripping'], ['aplyed', 'applied'], ['fasinated', 'fascinated'], ['complecated', 'complicated'], ['easeing', 'easing']] },
oops: { say: 'Dovid spelled envied as envyed. Why is it wrong?', pic: '/pics/core-f-cast-dovid.webp', alt: 'Dovid',
 wrote: 'He never <b>envyed</b> his friend.', opts: ['Consonant + y: change y to i before ed.', 'Envied doubles the v.', 'Envied drops the e.'], right: 0, n: 'ied',
 why: 'Envy → env + i + ed: <b>envied</b>.', pay: 'y to i!', w: 'envied' },
done: { say: 'I can add ed and ing!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
