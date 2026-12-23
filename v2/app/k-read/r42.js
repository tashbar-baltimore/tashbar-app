/* v2/app/k-read/r42.js: Kindergarten reading, rung K-R42 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can tell a thing from something we do. Builds on: K-R41: a sentence. Game half: K ABC Unit 7, things. Maker: kr-unit.js. */
KRU({
id: 'k-r42', rung: 'K-R42', kind: 'nameact', scene: 'pita', skill: "I can tell a thing from something we do.", builds: "K-R41: a sentence",
game: { game: 'k-abc', skill: 'WS.GK.R42' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["cat","hat","sun","van"],
today: "Today: <em>things</em>, and things we <em>do</em>.", todayPic: ["cat, jump","jumping"],
warm: function () { return __KR.sentOrder(); },
done: { say: "I know things and doing words!", home: "Name 3 things. Then do 3 things: jump, sit, hop." }
});
