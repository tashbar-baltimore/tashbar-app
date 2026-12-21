/* v2/app/k-read/r18.js: Kindergarten reading, rung K-R18 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of cat. Builds on: K-R17: the letter for octopus. Game half: K ABC Unit 4, c-hunt. Maker: kr-unit.js. */
KRU({
id: 'k-r18', rung: 'K-R18', kind: 'letter', scene: 'sukkah', skill: "I can find the letter for the start of cat.", builds: "K-R17: the letter for octopus",
game: { game: 'k-abc', skill: 'WS.GK.R18' },
L: 'c', known: ["s","a","t","p","i","n","m","d","g","o"],
today: "Today: a <em>new letter</em>.", todayPic: ['c', 'cat'],
warm: function () { return __KR.hearSort('o'); },
done: { say: "I know a new letter!", home: "Find 3 things that start like cat." }
});
