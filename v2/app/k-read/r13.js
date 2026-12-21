/* v2/app/k-read/r13.js: Kindergarten reading, rung K-R13 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of duck. Builds on: K-R12: the letter for moon. Game half: K ABC Unit 3, d-meet. Maker: kr-unit.js. */
KRU({
id: 'k-r13', rung: 'K-R13', kind: 'letter', scene: 'hop', skill: "I can find the letter for the start of duck.", builds: "K-R12: the letter for moon",
game: { game: 'k-abc', skill: 'WS.GK.R13' },
L: 'd', known: ["s","a","t","p","i","n","m"],
today: "Today: a <em>new letter</em>.", todayPic: ['d', 'duck'],
warm: function () { return __KR.hearSort('m'); },
done: { say: "I know a new letter!", home: "Find 3 things that start like duck." }
});
