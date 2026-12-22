/* v2/app/k-read/r43.js: Kindergarten reading, rung K-R43 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can hear sh, ch and th. Builds on: K-R42: things and doing words. Game half: K ABC Unit 7, sh. Maker: kr-unit.js. */
KRU({
id: 'k-r43', rung: 'K-R43', kind: 'digraph', scene: 'tooth', skill: "I can hear sh, ch and th.", builds: "K-R42: things and doing words",
game: { game: 'k-abc', skill: 'WS.GK.R43' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["shell","shoe","chair","thumb","ship","cheese"],
today: "Today: <em>sh</em>, <em>ch</em>, <em>th</em>.", todayPic: ["sh","shell"],
warm: function () { return __KR.nameAct(); },
done: { say: "I know sh, ch and th!", home: "Find a shoe and a chair at home." }
});
