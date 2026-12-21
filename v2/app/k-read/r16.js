/* v2/app/k-read/r16.js: Kindergarten reading, rung K-R16 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of goat. Builds on: K-R15: review of 8 letters. Game half: K ABC Unit 4, g-hunt. Maker: kr-unit.js. */
KRU({
id: 'k-r16', rung: 'K-R16', kind: 'letter', scene: 'ship', skill: "I can find the letter for the start of goat.", builds: "K-R15: review of 8 letters",
game: { game: 'k-abc', skill: 'WS.GK.R16' },
L: 'g', known: ["s","a","t","p","i","n","m","d"], words: ["sat","pin","tap","man","dip","sad","map","tin"],
today: "Today: a <em>new letter</em>.", todayPic: ['g', 'goat'],
warm: function () { return __KR.build(); },
done: { say: "I know a new letter!", home: "Find 2 things that start like goat." }
});
