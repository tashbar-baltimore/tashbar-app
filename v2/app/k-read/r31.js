/* v2/app/k-read/r31.js: Kindergarten reading, rung K-R31 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of zebra. Builds on: K-R30: the letter for yarn. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r31', rung: 'K-R31', kind: 'letter', scene: 'tooth', skill: "I can find the letter for the start of zebra.", builds: "K-R30: the letter for yarn",
game: { game: 'k-abc', skill: 'WS.GK.R31' },
L: 'z', known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y"], words: ["zip","zap","zag"],
today: "Today: a <em>new letter</em>.", todayPic: ['z', 'zebra'],
warm: function () { return __KR.letterSort('y'); },
done: { say: "I know a new letter!", home: "Find something that starts like zebra." }
});
