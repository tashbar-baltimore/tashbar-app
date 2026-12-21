/* v2/app/k-read/r24.js: Kindergarten reading, rung K-R24 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of bee. Builds on: K-R23: the letter for horse. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r24', rung: 'K-R24', kind: 'letter', scene: 'ding', skill: "I can find the letter for the start of bee.", builds: "K-R23: the letter for horse",
game: { game: 'k-abc', skill: 'WS.GK.R24' },
L: 'b', known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h"],
today: "Today: a <em>new letter</em>.", todayPic: ['b', 'bee'],
warm: function () { return __KR.hearSort('h'); },
done: { say: "I know a new letter!", home: "Find 3 things that start like bee." }
});
