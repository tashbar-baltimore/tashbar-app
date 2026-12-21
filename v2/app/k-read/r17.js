/* v2/app/k-read/r17.js: Kindergarten reading, rung K-R17 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of octopus. Builds on: K-R16: the letter for goat. Game half: K ABC Unit 4, o-hunt. Maker: kr-unit.js. */
KRU({
id: 'k-r17', rung: 'K-R17', kind: 'letter', scene: 'cake', skill: "I can find the letter for the start of octopus.", builds: "K-R16: the letter for goat",
game: { game: 'k-abc', skill: 'WS.GK.R17' },
L: 'o', known: ["s","a","t","p","i","n","m","d","g"],
today: "Today: a <em>new letter</em>.", todayPic: ['o', 'octopus'],
warm: function () { return __KR.hearSort('g'); },
done: { say: "I know a new letter!", home: "Find something that starts like octopus." }
});
