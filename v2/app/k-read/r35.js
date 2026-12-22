/* v2/app/k-read/r35.js: Kindergarten reading, rung K-R35 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can hear the middle sound of a word. Builds on: K-R34: big and small letters. Game half: K ABC Unit 7, mid. Maker: kr-unit.js. */
KRU({
id: 'k-r35', rung: 'K-R35', kind: 'vowels', scene: 'hop', skill: "I can hear the middle sound of a word.", builds: "K-R34: big and small letters",
game: { game: 'k-abc', skill: 'WS.GK.R35' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["cat","pin","pot","bug","net","map","sun","hen"],
today: "Today: the <em>middle</em> sound.", todayPic: ["a e i o u",null],
warm: function () { return __KR.capSort(); },
done: { say: "I can hear the middle sound!", home: "Say cat and pot slowly. Say the middle sound of each." }
});
