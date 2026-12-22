/* v2/app/k-read/r9.js: Kindergarten reading, rung K-R9 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can put sounds together to read a word. Builds on: K-R5 to K-R8: four letters. Game half: K ABC Unit 2, slide. Maker: kr-unit.js. */
KRU({
id: 'k-r9', rung: 'K-R9', kind: 'blend', scene: 'sukkah', skill: "I can put sounds together to read a word.", builds: "K-R5 to K-R8: four letters",
game: { game: 'k-abc', skill: 'WS.GK.R09' },
known: ["s","a","t","p"], words: ["at","sat","pat","tap","sap"],
today: "Today: put the sounds <em>together</em>.", todayPic: null,
warm: function () { return __KR.hearSort('p'); },
done: { say: "I can put sounds together!", home: "Say sat slowly, then fast." }
});
