/* v2/app/g5-words/ws18.js: Grade 5 Word Study, Unit 18 (Homographs). Code WS.G5.U18.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 18: her skill and all 20 words (contest content protest combat permits rebel present insert desert subject minute compact conduct contract refuse conflict research excuse entrance extract); review unusual rewrap dishonest effect affect.
   New rule: a homograph has one spelling but two meanings, often said two ways: PRES-ent (a gift), pre-SENT (to show). The thing (noun) is usually stressed first; the action (verb) second.
   The spelling never changes, so learn each word once. Sorted by which part is loud for the meaning on the card (review WS-G5-D: not by its letters). Builds on: Unit 17. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws18', skill: 'I can say and spell words with two meanings.', builds: 'Unit 17: prefixes', teams: 'con|com|pro|per|re|ex|en|in|ar|er|ur|ct|ch',
today: 'Say it right. The loud part tells the meaning.',
scene: { pic: '/pics/ws5-u18-stage.webp', alt: 'Tzvi stands on a school stage before a Chanukah play, a blank banner above him and a spotlight at the side',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 17, y: 40, w: 24, h: 16 }, { x: 84, y: 30, w: 26, h: 16 }],
 at: { x: 62, y: 12, w: 58 },
 grows: { pieces: ['/pics/ws5-u18-light.webp'], size: 6, n: 8, path: [[30,4], [94,4], 0] } },
say: { contest: 'con · test', content: 'con · tent', combat: 'com · bat', compact: 'com · pact', conduct: 'con · duct', contract: 'con · tract', conflict: 'con · flict',
 protest: 'pro · test', permits: 'per · mits', present: 'pres · ent (s says “z”)', rebel: 'reb · el', refuse: 're · fuse (One meaning is trash!)', research: 're · search',
 excuse: 'ex · cuse', extract: 'ex · tract', entrance: 'en · trance', insert: 'in · sert',
 desert: 'des · ert (one s: sand; dessert, two s’s, is the sweet)', subject: 'sub · ject', minute: 'min · ute (one meaning: tiny)',
 unusual: 'un + usual', rewrap: 're + wrap (silent w)', dishonest: 'dis + honest (silent h)', effect: 'ef · fect (the result: a noun)', affect: 'af · fect (to change something: a verb)', dessert: 'des · sert (two s’s: the sweet)' },
cue: { contest: 'a game', combat: 'fighting', conduct: 'how you act', contract: 'a deal', conflict: 'a fight', protest: 'a march', present: 'a gift', rebel: 'a fighter', entrance: 'a door', desert: 'sand', subject: 'a topic', minute: '60 seconds',
 content: 'happy', permits: 'lets', refuse: 'say no', extract: 'pull out', insert: 'put in', excuse: 'a reason' },
groups: [
 { bin: 'PRES-ent', tap: 'First part loud', tapSay: 'Tap words with the first part loud.', words: ['contest', 'combat', 'conduct', 'contract', 'conflict', 'protest', 'present', 'rebel', 'entrance', 'desert', 'subject', 'minute'] },
 { bin: 'pre-SENT', tap: 'Last part loud', tapSay: 'Tap words with the last part loud.', words: ['content', 'permits', 'refuse', 'extract', 'insert'] }
],
SENT: {
 contest: 'Yossi won the spelling ___.', content: 'He was ___ with a simple meal.', combat: 'Soldiers train hard for ___ in battle.', compact: 'The tent folds up small and ___.', conduct: 'Rebbi praised his good ___.', contract: 'Both sides signed the ___.', conflict: 'The two boys solved their ___ calmly.',
 protest: 'The workers marched in a ___ against the new law.', permits: 'Abba ___ us to stay up late on Purim.', present: 'Bubby gave me a ___.', rebel: 'The ___ would not obey the king.', refuse: 'Never ___ to help a friend.', research: 'He did ___ for his report.',
 excuse: 'What is your ___ for being late?', extract: 'The dentist had to ___ a tooth.', entrance: 'Meet me at the front ___.', insert: 'Please ___ the coin in the slot.',
 desert: 'Camels can cross the ___.', subject: 'Math is my favorite ___.', minute: 'Wait one ___, please.'
},
CLUE: { compact: 'small and packed tight', conduct: 'the way someone behaves', rebel: 'someone who fights against a ruler', extract: 'to pull out', permits: 'allows', conflict: 'a fight or disagreement' },
RHY: [ ['effect', ['select', 'neglect'], ['expand', 'extract']], ['dessert', ['alert', 'skirt'], ['dresser', 'protest']], ['confuse', ['amuse', 'accuse'], ['refund', 'extra']], ['tent', ['prevent', 'event'], ['contest', 'permits']] ],
warm: [ ['unusual', 'Snow in May is unusual.'], ['rewrap', 'Please rewrap the gift.'] ],
review: [ ['dishonest', 'Cheating is dishonest.'], ['effect', 'The medicine had a good effect.'] ],
heart: [ ['affect', 'Noise can affect your sleep.'], ['dessert', 'We had cake for dessert.'] ],
/* the word as it is said, its meaning, the meaning with the other part loud, a meaning of another word (lesson and Snowline both use these) */
loud: [
 ['DES-ert', 'a sandy place', 'to leave', 'a gift'],
 ['de-SERT', 'to leave', 'a sandy place', 'a deal'],
 ['MIN-ute', '60 seconds', 'very tiny', 'a door'],
 ['my-NUTE', 'very tiny', '60 seconds', 'to say no'],
 ['PRES-ent', 'a gift', 'to show', 'a topic'],
 ['pre-SENT', 'to show', 'a gift', 'to pull out'],
 ['CON-duct', 'how you act', 'to lead a band', 'a march'],
 ['con-DUCT', 'to lead a band', 'how you act', 'a sandy place'],
 ['CON-tract', 'a deal', 'to get smaller', 'how you act'],
 ['con-TRACT', 'to get smaller', 'a deal', 'to leave'],
 ['re-FUSE', 'to say no', 'trash', '60 seconds'],
 ['REF-use', 'trash', 'to say no', 'very tiny'],
 ['PRO-test', 'a march', 'to complain', 'a gift'],
 ['pro-TEST', 'to complain', 'a march', 'to lead a band'],
 ['REB-el', 'a fighter', 'to fight back', 'a door'],
 ['re-BEL', 'to fight back', 'a fighter', 'to show'],
 ['CON-tent', 'what is inside', 'happy', 'a deal'],
 ['con-TENT', 'happy', 'what is inside', 'trash'],
 ['CON-test', 'a game to win', 'to argue against', 'a topic'],
 ['con-TEST', 'to argue against', 'a game to win', 'very tiny'],
 ['EN-trance', 'a door', 'to amaze', 'a march'],
 ['en-TRANCE', 'to amaze', 'a door', '60 seconds'],
 ['EX-tract', 'a flavor, like vanilla', 'to pull out', 'a deal'],
 ['ex-TRACT', 'to pull out', 'a flavor, like vanilla', 'happy'],
 ['IN-sert', 'an extra page', 'to put in', 'a fighter'],
 ['in-SERT', 'to put in', 'an extra page', 'to complain'] ],
trySort: true,   /* no part to fill: the Try sorts by the loud part instead of plain spelling (review 4) */
sortSay: 'Say it with its meaning. Which part is loud?', sortHint: 'Say it in its sentence. Clap the parts. Which clap is louder?',
hook: { label: 'The present', title: 'Same letters, two meanings.', pic: '/pics/g2m-gift-box-ribbon.webp', alt: 'A wrapped box tied with a ribbon',
 pair: [ { text: 'Bubby gave me a <b>present</b>.' },
         { text: 'I will <b>present</b> my project.' } ],
 point: 'Say PRES-ent for a gift. Say pre-SENT for to show. The sentence tells you which one.' },
hookb: { kind: 'pick', say: 'Which meaning fits here?', show: '<p class="spsent">Bubby gave me a present.</p>', opts: ['PRES-ent: a gift', 'pre-SENT: to show'], right: 0, n: 'present',
 why: 'A gift: <b>PRES-ent</b>. Same spelling either way.', pay: 'A gift!' },
teach: [
 { label: 'desert', title: 'Watch me spell <em>desert</em>.', parts: ['des', 'ert'], notes: ['DES-ert: a sandy place.', 'de-SERT means to leave. Same spelling, one s.'], end: 'des · ert: desert.', we: { sort: true, say: 'Your turn. Sort them.', hint: 'Say each one with its meaning. Which part is loud?' } },
 { label: 'minute', title: 'Now <em>minute</em>.', parts: ['min', 'ute'], notes: ['MIN-ute: sixty seconds.', 'my-NUTE means very tiny. Same spelling!'], end: 'min · ute: minute.', we: { loud: true, hint: 'Say it with the loud part. Which meaning goes with it?' } },
 { label: 'conduct', title: 'Now <em>conduct</em>.', parts: ['con', 'duct'], notes: ['CON-duct: how you behave.', 'con-DUCT means to lead a band. Same spelling.'], end: 'con · duct: conduct.', we: { loud: true, hint: 'Say it with the loud part. Which meaning goes with it?' } }
],
who: { kind: 'who', say: 'How do you spell "research"? Who’s right?', show: '<p class="spsent">He did ___ for his report.</p>',
 opts: [ { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'research' }, { name: 'Eli', pic: '/pics/core-f-cast-eli.webp', say: 'reserch' } ], right: 0, c: 'reaserch',
 why: 're + search: <b>research</b>.', pay: 'Shmuli found search!', hint: 'Spell search inside it.' },
we3: { w: 'entrance', hint: 'It is en, then trance.' },
par: { who: 'Yehuda', pic: '/pics/g2m-gift-box-ribbon.webp', alt: 'A wrapped present',
 text: 'I won the spelling contesst. Bubby gave me a presant. It was a book about the dessert. One minit later I began to read. I did reserch on camels. I was very contant.',
 fix: [['contesst', 'contest'], ['presant', 'present'], ['dessert', 'desert'], ['minit', 'minute'], ['reserch', 'research'], ['contant', 'content']] },
oops: { say: 'Avi wrote dessert for the sandy place. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Camels can cross the <b>dessert</b>.', opts: ['Dessert, with two s’s, is the sweet.', 'Desert has a long e.', 'Desert ends with irt.'], right: 0, n: 's',
 why: 'The sandy place has one s: <b>desert</b>.', pay: 'One s for sand!', w: 'desert' },
done: { say: 'I can spell words with two meanings!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
