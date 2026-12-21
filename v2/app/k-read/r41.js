/* v2/app/k-read/r41.js: Kindergarten reading, rung K-R41 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read and make a sentence. Builds on: K-R40: review. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r41', rung: 'K-R41', kind: 'sent', scene: 'sukkah', skill: "I can read and make a sentence.", builds: "K-R40: review",
game: { game: 'k-abc', skill: 'WS.GK.R41' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["I","see","cats","we","like","fish"],
today: "Today: a <em>sentence</em>.", todayPic: ["I see cats.","cats"],
warm: function () { return __KR.build(); },
done: { say: "I can read a sentence!", home: "Read I see cats. Then say your own sentence." }
});
