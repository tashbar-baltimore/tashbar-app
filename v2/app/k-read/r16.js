/* v2/app/k-read/r16.js: Kindergarten reading, rung K-R16 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of goat. Builds on: K-R15: Review A. Game half: K ABC Unit 4, g-meet. Maker: kr-unit.js. */
KRU({
id: 'k-r16', rung: 'K-R16', kind: 'letter', scene: 'ship', skill: "I can find the letter for the start of goat.", builds: "K-R15: Review A",
game: { game: 'k-abc', skill: 'WS.GK.R16' },
L: 'g', known: ["s","a","t","p","i","n","m","d"],
today: "Today: a <em>new letter</em>.", todayPic: ['g', 'goat'],
warm: function () { return __KR.letter('d'); },
done: { say: "I know a new letter!", home: "Find 3 things that start like goat." }
});
