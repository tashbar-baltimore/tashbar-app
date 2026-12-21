/* v2/app/k-read/r12.js: Kindergarten reading, rung K-R12 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of moon. Builds on: K-R11: the letter for nest. Game half: K ABC Unit 3, m-meet. Maker: kr-unit.js. */
KRU({
id: 'k-r12', rung: 'K-R12', kind: 'letter', scene: 'snack', skill: "I can find the letter for the start of moon.", builds: "K-R11: the letter for nest",
game: { game: 'k-abc', skill: 'WS.GK.R12' },
L: 'm', known: ["s","a","t","p","i","n"],
today: "Today: a <em>new letter</em>.", todayPic: ['m', 'moon'],
warm: function () { return __KR.hearSort('n'); },
done: { say: "I know a new letter!", home: "Find 3 things that start like moon." }
});
