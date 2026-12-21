/* v2/app/k-read/r25.js: Kindergarten reading, rung K-R25 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of fish. Builds on: K-R24: the letter for bee. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r25', rung: 'K-R25', kind: 'letter', scene: 'reads', skill: "I can find the letter for the start of fish.", builds: "K-R24: the letter for bee",
game: { game: 'k-abc', skill: 'WS.GK.R25' },
L: 'f', known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b"],
today: "Today: a <em>new letter</em>.", todayPic: ['f', 'fish'],
warm: function () { return __KR.hearSort('b'); },
done: { say: "I know a new letter!", home: "Find 2 things that start like fish." }
});
