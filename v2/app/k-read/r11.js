/* v2/app/k-read/r11.js: Kindergarten reading, rung K-R11 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of nest. Builds on: K-R10: the letter for igloo. Game half: K ABC Unit 3, n-meet. Maker: kr-unit.js. */
KRU({
id: 'k-r11', rung: 'K-R11', kind: 'letter', scene: 'ding', skill: "I can find the letter for the start of nest.", builds: "K-R10: the letter for igloo",
game: { game: 'k-abc', skill: 'WS.GK.R11' },
L: 'n', known: ["s","a","t","p","i"],
today: "Today: a <em>new letter</em>.", todayPic: ['n', 'nest'],
warm: function () { return __KR.hearSort('i'); },
done: { say: "I know a new letter!", home: "Find 2 things that start like nest." }
});
