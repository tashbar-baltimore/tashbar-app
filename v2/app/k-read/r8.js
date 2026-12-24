/* v2/app/k-read/r8.js: Kindergarten reading, rung K-R8 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of pot. Builds on: K-R7: the letter for tent. Game half: K ABC Unit 2, p-meet. Maker: kr-unit.js. */
KRU({
id: 'k-r8', rung: 'K-R8', kind: 'letter', scene: 'pita', skill: "I can find the letter for the start of pot.", builds: "K-R7: the letter for tent",
game: { game: 'k-abc', skill: 'WS.GK.R08' },
L: 'p', known: ["s","a","t"],
today: "Today: a <em>new letter</em>.", todayPic: ['p', 'pot'],
warm: function () { return __KR.hearSort('t'); },
done: { say: "I know a new letter!", home: "Find 3 things that start like pot." }
});
