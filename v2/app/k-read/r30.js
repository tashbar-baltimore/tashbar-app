/* v2/app/k-read/r30.js: Kindergarten reading, rung K-R30 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of yarn. Builds on: K-R29: the letter for web. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r30', rung: 'K-R30', kind: 'letter', scene: 'pita', skill: "I can find the letter for the start of yarn.", builds: "K-R29: the letter for web",
game: { game: 'k-abc', skill: 'WS.GK.R30' },
L: 'y', known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w"], words: ["yes","yet","yum","yap","yam","yip"],
today: "Today: a <em>new letter</em>.", todayPic: ['y', 'yarn'],
warm: function () { return __KR.hearSort('w'); },
done: { say: "I know a new letter!", home: "Find some yarn at home." }
});
