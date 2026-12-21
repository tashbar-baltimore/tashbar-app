/* v2/app/k-read/r40.js: Kindergarten reading, rung K-R40 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read short words and heart words. Builds on: K-R39: and, my, we, go, like, you. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r40', rung: 'K-R40', kind: 'cvc', scene: 'cake', skill: "I can read short words and heart words.", builds: "K-R39: and, my, we, go, like, you",
game: { game: 'k-abc', skill: 'WS.GK.R40' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["cat","sun","pot","the","see","and","hen","web","like","fox"],
today: "Today: <em>review</em>.", todayPic: ["cat the",null],
warm: function () { return __KR.build(); },
done: { say: "I can read so many words!", home: "Read 5 words to Abba." }
});
