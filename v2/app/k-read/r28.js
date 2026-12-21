/* v2/app/k-read/r28.js: Kindergarten reading, rung K-R28 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of van. Builds on: K-R27: the letter for jar. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r28', rung: 'K-R28', kind: 'letter', scene: 'cake', skill: "I can find the letter for the start of van.", builds: "K-R27: the letter for jar",
game: { game: 'k-abc', skill: 'WS.GK.R28' },
L: 'v', known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j"], words: ["van","vet","vat"],
today: "Today: a <em>new letter</em>.", todayPic: ['v', 'van'],
warm: function () { return __KR.hearSort('j'); },
done: { say: "I know a new letter!", home: "Find something that starts like van." }
});
