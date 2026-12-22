/* v2/app/k-read/r38.js: Kindergarten reading, rung K-R38 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read 6 heart words. Builds on: K-R37: every sound in a word. Game half: K ABC Unit 7, heart. Maker: kr-unit.js. */
KRU({
id: 'k-r38', rung: 'K-R38', kind: 'heart', scene: 'ding', skill: "I can read 6 heart words.", builds: "K-R37: every sound in a word",
game: { game: 'k-abc', skill: 'WS.GK.R38' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["the","a","I","is","to","see"], tiles: ["t","h","e","a","i","s","o"],
sents: [["I","see","the","sun"],["I","see","a","duck"],["I","see","the","cat"],["It","is","a","van"],["I","see","a","fish"]],
today: "Today: <em>heart</em> words.", todayPic: ["the",null],
warm: function () { return __KR.count(['cat', 'sun', 'pin', 'hot', 'bed'], ['nest', 'tent', 'milk', 'jump', 'sand', 'flag', 'frog', 'stop', 'hand', 'pond']); },
done: { say: "I know 6 heart words!", home: "Find the word the in a book." }
});
