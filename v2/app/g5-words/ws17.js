/* v2/app/g5-words/ws17.js: Grade 5 Word Study, Unit 17 (Prefixes). Code WS.G5.U17.
   SOURCE: Mrs. Khaver's Words Book 5, Unit 17: her skill and all 20 words (unusual underwater regain repaired unaware unfriendly unfinished unimportant refreeze replenish reunite rediscover rewrap disconnect discourage dishonest nonspecific misguide overwhelm submerge); review listen signal fable impatiently inaccurate.
   New rule: a prefix goes in front of a whole word and changes its meaning. Never drop or change a letter: dis + honest = dishonest, mis + spell = misspell.
   un, non, dis = not; re = again; mis = wrongly; under = below; over = too much; sub = under. Builds on: Grade 4 Unit 28. Engine: ../g2-words/ws-unit.js. */
WSU({
id: 'g5-ws17', skill: 'I can add a prefix without changing the word.', teams: 'un|under|re|dis|non|mis|over|sub',
say: { unusual: 'un + usual', underwater: 'under + water', unaware: 'un + aware', unfriendly: 'un + friendly', unfinished: 'un + finished', unimportant: 'un + important',
 regain: 're + gain', repaired: 're + pair + ed', refreeze: 're + freeze', replenish: 're + plen + ish (to fill again)', reunite: 're + unite', rediscover: 're + discover', rewrap: 're + wrap (silent w)',
 disconnect: 'dis + connect', discourage: 'dis + courage', dishonest: 'dis + honest (silent h)', nonspecific: 'non + specific', misguide: 'mis + guide (silent u)', overwhelm: 'over + whelm', submerge: 'sub + merge',
 listen: 'lis · ten (silent t)', signal: 'sig · nal', fable: 'fa · ble', impatiently: 'im + patient + ly', inaccurate: 'in + accurate', misspell: 'mis + spell (so two s’s)', unnecessary: 'un + necessary (so two n’s)' },
groups: [
 { bin: 'un, under (not, below)', tap: 'un at the start', tapSay: 'Tap words that start with un.', words: ['unusual', 'underwater', 'unaware', 'unfriendly', 'unfinished', 'unimportant'] },
 { bin: 're (again)', tap: 're at the start', tapSay: 'Tap words that start with re.', words: ['regain', 'repaired', 'refreeze', 'replenish', 'reunite', 'rediscover', 'rewrap'] },
 { bin: 'dis, non, mis, over, sub', tap: 'dis, non, mis, over or sub', tapSay: 'Tap: starts with dis, non, mis, over, sub.', words: ['disconnect', 'discourage', 'dishonest', 'nonspecific', 'misguide', 'overwhelm', 'submerge'] }
],
SENT: {
 unusual: 'Snow in May is ___.', underwater: 'Fish can breathe ___.', unaware: 'He was ___ that we were behind him.', unfriendly: 'The guard dog looked ___.', unfinished: 'He left his homework ___.', unimportant: 'Skip the ___ details.',
 regain: 'Rest will help you ___ your strength.', repaired: 'Abba ___ the broken chair.', refreeze: 'Do not ___ melted ice cream.', replenish: 'We must ___ the food in the pantry.', reunite: 'The brothers will ___ at the wedding.', rediscover: 'He was happy to ___ his old toys.', rewrap: 'Please ___ the gift neatly.',
 disconnect: 'Please ___ the cord before you fix the lamp.', discourage: 'Do not let one mistake ___ you.', dishonest: 'Cheating on a test is ___.', nonspecific: 'His answer was vague and ___.', misguide: 'A wrong map can ___ you.', overwhelm: 'Too much homework can ___ a boy.', submerge: 'A submarine can ___ deep under the sea.'
},
CLUE: { replenish: 'to fill up again', nonspecific: 'not exact, vague', misguide: 'to lead the wrong way', overwhelm: 'to be too much for someone', submerge: 'to go under water', unaware: 'not knowing' },
RHY: [ ['regain', ['remain', 'explain'], ['region', 'dishonest']], ['unaware', ['beware', 'repair'], ['unwell', 'submerge']], ['submerge', ['emerge', 'urge'], ['submit', 'rewrap']], ['reunite', ['ignite', 'polite'], ['reunion', 'misguide']], ['misguide', ['provide', 'decide'], ['mistake', 'refreeze']] ],
warm: [ ['listen', 'Please listen to Rebbi.'], ['signal', 'The coach gave a signal.'] ],
review: [ ['fable', 'The fable ended with a lesson.'], ['impatiently', 'He waited impatiently for the bus.'] ],
heart: [ ['inaccurate', 'The old map was inaccurate.'], ['misspell', 'Try not to misspell your name.'], ['unnecessary', 'Running in the hall is unnecessary.'] ],
sortSay: 'Sort by the prefix.', sortHint: 'Cover the prefix. Is a word left?',
hook: { label: 'Under the sea', title: 'Fish live <em>underwater</em>.', pic: '/pics/kelp-forest-underwater.webp', alt: 'Tall brown kelp plants growing up through blue-green sea water, with sunlight above',
 lines: ['under + water = <b>underwater</b>.', 'A prefix goes in front of a whole word.', 'Keep every letter of both parts.'] },
hookb: { kind: 'pick', say: 'How is it built?', show: '<p class="spsent">Fish can breathe ___.</p>', opts: ['under + water', 'und + erwater'], right: 0, n: 'under',
 why: '<b>under + water</b>: a prefix + a whole word.', pay: 'under + water!' },
teach: [
 { label: 'un', title: 'Watch me spell <em>unimportant</em>.', parts: ['un', 'important'], notes: ['Prefix: <b>un</b>. It means not.', 'Whole word: <b>important</b>. Keep it all.'], end: 'un + important: unimportant.' },
 { label: 're', title: 'Now <em>reunite</em>.', parts: ['re', 'unite'], notes: ['Prefix: <b>re</b>. It means again.', 'Whole word: <b>unite</b>.'], end: 're + unite: reunite.' },
 { label: 'dis', title: 'Now <em>dishonest</em>.', parts: ['dis', 'honest'], notes: ['Prefix: <b>dis</b>. It means not.', 'Whole word: <b>honest</b>. Keep the silent h!'], end: 'dis + honest: dishonest.' }
],
who: { kind: 'who', say: 'How do you spell "refreeze"? Who’s right?', show: '<p class="spsent">Do not ___ melted ice cream.</p>',
 opts: [ { name: 'Shmuli', pic: '/pics/core-f-cast-shmuli.webp', say: 'refreeze' }, { name: 'Dovid', pic: '/pics/core-f-cast-dovid.webp', say: 'refreze' } ], right: 0,
 why: 're + freeze: keep the whole word. <b>refreeze</b>.', pay: 'Shmuli kept freeze!', hint: 'Spell freeze first.' },
we3: { w: 'disconnect', hint: 'dis, then connect.' },
par: { who: 'Yehuda', pic: '/pics/kelp-forest-underwater.webp', alt: 'Kelp under the sea',
 text: 'Abba repaird the old chair. I was unawear he was done. One leg was still unfinnished. He did not want to discurage me. So I helped him rewrapp the legs. It was not unimportent work.',
 fix: [['repaird', 'repaired'], ['unawear', 'unaware'], ['unfinnished', 'unfinished'], ['discurage', 'discourage'], ['rewrapp', 'rewrap'], ['unimportent', 'unimportant']] },
oops: { say: 'Avi spelled dishonest as disonest. Why is it wrong?', pic: '/pics/core-f-cast-avi.webp', alt: 'Avi',
 wrote: 'Cheating on a test is <b>disonest</b>.', opts: ['Keep the whole word: dis + honest.', 'dishonest has a long o.', 'dishonest ends with ist.'], right: 0, n: 'h',
 why: 'dis + honest: keep the silent h. <b>dishonest</b>.', pay: 'Keep the h!', w: 'dishonest' },
done: { say: 'I can add prefixes!', pic: '/pics/core-c45-p-spell.webp', alt: 'A spelling bee on a stage', home: 'ask someone to read you 10 of the words. Spell each one.' }
});
