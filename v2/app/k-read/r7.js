/* v2/app/k-read/r7.js: Kindergarten reading, rung K-R7 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of tent. Builds on: K-R6: the letter for apple. Game half: K ABC Unit 2, t-meet. Maker: kr-unit.js. */
KRU({
id: 'k-r7', rung: 'K-R7', kind: 'letter', scene: 'snow', skill: "I can find the letter for the start of tent.", builds: "K-R6: the letter for apple",
game: { game: 'k-abc', skill: 'WS.GK.R07' },
L: 't', known: ["s","a"],
today: "Today: a <em>new letter</em>.", todayPic: ['t', 'tent'],
warm: function () { return __KR.hearSort('a'); },
done: { say: "I know a new letter!", home: "Find 3 things that start like tent." }
});
