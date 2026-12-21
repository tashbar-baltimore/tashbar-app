/* v2/app/k-read/r20.js: Kindergarten reading, rung K-R20 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of egg. Builds on: K-R19: the letter for kite. Game half: K ABC Unit 4, e-hunt. Maker: kr-unit.js. */
KRU({
id: 'k-r20', rung: 'K-R20', kind: 'letter', scene: 'tooth', skill: "I can find the letter for the start of egg.", builds: "K-R19: the letter for kite",
game: { game: 'k-abc', skill: 'WS.GK.R20' },
L: 'e', known: ["s","a","t","p","i","n","m","d","g","o","c","k"],
today: "Today: a <em>new letter</em>.", todayPic: ['e', 'egg'],
warm: function () { return __KR.hearSort('k'); },
done: { say: "I know a new letter!", home: "Find something that starts like egg." }
});
