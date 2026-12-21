/* v2/app/k-read/r32.js: Kindergarten reading, rung K-R32 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read words with x and qu. Builds on: K-R31: the letter for zebra. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r32', rung: 'K-R32', kind: 'blend', scene: 'barn', skill: "I can read words with x and qu.", builds: "K-R31: the letter for zebra",
game: { game: 'k-abc', skill: 'WS.GK.R32' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["box","fox","six","mix","fix","wax","quit","quiz"], tiles: ["b","f","s","m","w","i","o","a","x","q","u","t","z"],
today: "Today: <em>x</em> and <em>qu</em>.", todayPic: null,
warm: function () { return __KR.build(); },
done: { say: "I know every letter!", home: "Read box and fox to Abba." }
});
