/* v2/app/g5-words/ws17.js: Grade 5 Word Study, Unit 17 (Prefixes). Code WS.G5.U17.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 17: her skill and all 20 words (unusual underwater regain repaired unaware unfriendly unfinished unimportant refreeze replenish reunite rediscover rewrap disconnect discourage dishonest nonspecific misguide overwhelm submerge); review listen signal fable impatiently inaccurate.
   New rule: a prefix goes in front of a whole word and changes its meaning. Never drop or change a letter: dis + honest = dishonest, mis + spell = misspell.
   un, non, dis = not; re = again; mis = wrongly; under = below; over = too much; sub = under. Builds on: Grade 4 Unit 28. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws17', skill: 'I can add a prefix without changing the word.', builds: 'Level 4 Unit 28: prefixes and suffixes', teams: 'un|under|re|dis|non|mis|over|sub',
today: 'Put a part on the front.',
scene: { pic: '/pics/ws5-u17-lab.webp', alt: 'Dovid wires a robot made of cans while Yehuda reads the manual; three blank slots hang above the bench',
 /* the piles sit on the blank signs in the picture (one per group); he spells each word on the sign at `at`; a piece is added with each first-try right answer */
 places: [{ x: 12, y: 30, w: 18, h: 18 }, { x: 50, y: 32, w: 18, h: 18 }, { x: 68, y: 32, w: 18, h: 18 }],
 at: { x: 59, y: 14, w: 58 },
 grows: { pieces: ['/pics/ws5-u17-bolt.webp'], size: 6, n: 8, path: [[44,90], [96,90], 0] } },
say: { unusual: 'un + usual', underwater: 'under + water', unaware: 'un + aware', unfriendly: 'un + friendly', unfinished: 'un + finished', unimportant: 'un + important',
 regain: 're + gain', repaired: 'repair + ed (re is part of repair)', refreeze: 're + freeze', replenish: 're · plen · ish (re means again: fill it again)', reunite: 're + unite', rediscover: 're + discover', rewrap: 're + wrap (silent w)',
 disconnect: 'dis + connect', discourage: 'dis + courage', dishonest: 'dis + honest (silent h)', nonspecific: 'non + specific', misguide: 'mis + guide (silent u)', overwhelm: 'over · whelm (over means too much)', submerge: 'sub + merge',
 listen: 'lis · ten (silent t)', signal: 'sig · nal', fable: 'fa · ble', impatiently: 'im + patient + ly', inaccurate: 'in + accurate', misspell: 'mis + spell (so two s’s)', unnecessary: 'un + necessary (so two n’s)' },
groups: [
 { blank: '^(un|dis|non)', bin: 'not, or undo it', tap: 'a prefix that means not or undo', tapSay: 'Tap: the prefix means not, or undo.', words: ['unusual', 'unaware', 'unfriendly', 'unfinished', 'unimportant', 'dishonest', 'nonspecific', 'disconnect', 'discourage'] },
 { blank: '^re', bin: 'again', tap: 'a prefix that means again', tapSay: 'Tap words whose prefix means again.', words: ['regain', 'refreeze', 'replenish', 'reunite', 'rediscover', 'rewrap'] },
 { blank: '^(under|over|sub|mis)', bin: 'under, over or wrong', tap: 'a prefix that means under, over or wrong', tapSay: 'Tap: prefix means under, over or wrong.', words: ['underwater', 'submerge', 'overwhelm', 'misguide'] }
],
SENT: {
 unusual: 'Snow in May is ___.', underwater: 'Fish can breathe ___.', unaware: 'He was ___ that we were behind him.', unfriendly: 'The guard dog looked ___.', unfinished: 'He left his homework ___.', unimportant: 'Skip the ___ details.',
 regain: 'Rest will help you ___ your strength.', repaired: 'Abba ___ the broken chair.', refreeze: 'Do not ___ melted ice cream.', replenish: 'We must ___ the food in the pantry.', reunite: 'The brothers will ___ at the wedding.', rediscover: 'He was happy to ___ his old toys.', rewrap: 'Please ___ the gift neatly.',
 disconnect: 'Please ___ the cord before you fix the lamp.', discourage: 'Do not let one mistake ___ you.', dishonest: 'Cheating on a test is ___.', nonspecific: 'His answer was ___. It did not say which one.', misguide: 'A wrong map can ___ you.', overwhelm: 'A huge wave can ___ a small boat.', submerge: 'A submarine can ___ deep under the sea.'
},
CLUE: { replenish: 'to fill up again', nonspecific: 'not exact', misguide: 'to lead the wrong way', overwhelm: 'to be too much for someone', submerge: 'to go under water', unaware: 'not knowing' },
RHY: [ ['regain', ['remain', 'explain'], ['region', 'dishonest']], ['unaware', ['beware', 'repair'], ['unwell', 'submerge']], ['submerge', ['emerge', 'urge'], ['submit', 'rewrap']], ['reunite', ['ignite', 'polite'], ['reunion', 'misguide']], ['misguide', ['provide', 'decide'], ['mistake', 'refreeze']] ],
warm: [ ['listen', 'Please listen to Rebbi.'], ['fable', 'The fable ended with a lesson.'] ],
review: [ ['inaccurate', 'The old map was inaccurate.'], ['impatiently', 'He waited impatiently for the bus.'] ],
heart: [],
sortSay: 'Sort by what the prefix means.', sortHint: 'Un, dis and non mean not. Re means again.',
hook: { label: 'Under the sea', title: 'A part at the front.', pic: '/pics/kelp-forest-underwater.webp', alt: 'Tall brown kelp plants growing up through blue-green sea water, with sunlight above',
 pair: [ { text: 'Fish live <b>underwater</b>.' },
         { text: 'Abba will <b>unlock</b> the gate.' } ],
 point: 'Under and un are prefixes. Put one in front of the word, and keep every letter of the word.' },
hookb: { kind: 'pick', say: 'How is it built?', show: '<p class="spsent">Fish can breathe ___.</p>', opts: ['under + water', 'und + erwater'], right: 0, n: 'under',
 why: '<b>under + water</b>: a prefix + a whole word.', pay: 'under + water!' },
teach: [
 { label: 'un', title: 'Watch me spell <em>unimportant</em>.', parts: ['un', 'important'], notes: ['Prefix: <b>un</b>. It means not.', 'Whole word: <b>important</b>. Keep it all.'], end: 'un + important: unimportant.' },
 { label: 're', title: 'Now <em>reunite</em>.', parts: ['re', 'unite'], notes: ['Prefix: <b>re</b>. It means again.', 'Whole word: <b>unite</b>.'], end: 're + unite: reunite.' },
 { label: 'dis', title: 'Now <em>dishonest</em>.', parts: ['dis', 'honest'], notes: ['Prefix: <b>dis</b>. It means not.', 'Whole word: <b>honest</b>. Keep the silent h!'], end: 'dis + honest: dishonest.' }
],
who: { kind: 'who', say: 'How do you spell "refreeze"? Who’s right?', show: '<p class="spsent">Do not ___ melted ice cream.</p>',
 opts: [ { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'refreze' }, { name: 'Avi', pic: '/pics/core-f-cast-avi.webp', say: 'refreeze' } ], right: 1, c: 'refreaze',
 why: 're + freeze: keep the whole word. <b>Refreeze</b>.', pay: 'Avi kept freeze!', hint: 'Spell freeze first.' },
we3: { w: 'disconnect', hint: 'It is dis, then connect.' },
par: { who: 'Yehuda', pic: '/pics/core-c45-cast-yehuda.webp', alt: 'Yehuda',
 text: 'Abba repaird the old chair. I was unawear he had started. The paint was still unfinnished. He did not want to discurage me. Then I helped him rewrapp a gift. It was not unimportent work.',
 fix: [['repaird', 'repaired'], ['unawear', 'unaware'], ['unfinnished', 'unfinished'], ['discurage', 'discourage'], ['rewrapp', 'rewrap'], ['unimportent', 'unimportant']] },
oops: { say: 'Avi spelled dishonest as disonest. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Cheating on a test is <b>disonest</b>.', opts: ['Keep the whole word: dis + honest.', 'Dishonest has a long o.', 'Dishonest ends with ist.'], right: 0, n: 'h',
 why: 'dis + honest: keep the silent h. <b>Dishonest</b>.', pay: 'Keep the h!', w: 'dishonest' },
done: { say: 'I can add prefixes!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'Ask someone to read you 10 of the words. Spell each one.' }
});
