/* v2/app/k-read/r36.js: Kindergarten reading, rung K-R36 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read a short word. Builds on: K-R35: the middle sound. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r36', rung: 'K-R36', kind: 'cvc', scene: 'snack', skill: "I can read a short word.", builds: "K-R35: the middle sound",
game: { game: 'k-abc', skill: 'WS.GK.R36' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["cat","map","pin","pot","bug","sun","net","hen","web","fox","rug","van"],
today: "Today: <em>read</em> a word.", todayPic: ["sun","sun"],
warm: function () { return __KR.build(); },
done: { say: "I can read words!", home: "Read sun and cat to Abba." }
});
