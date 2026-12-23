/* v2/app/k-read/r39.js: Kindergarten reading, rung K-R39 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can read 6 more heart words. Builds on: K-R38: the, a, I, is, to, see. Game half: K ABC Unit 7, heart2. Maker: kr-unit.js. */
KRU({
id: 'k-r39', rung: 'K-R39', kind: 'heart', scene: 'ship', skill: "I can read 6 more heart words.", builds: "K-R38: the, a, I, is, to, see",
game: { game: 'k-abc', skill: 'WS.GK.R39' },
known: ["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l","j","v","w","y","z"], words: ["and","my","we","go","like","you"], tiles: ["a","n","d","m","y","w","e","g","o","l","i","k","u"],
sents: [["We","like","the","sun"],["I","like","my","hat"],["We","go","see","ducks"],["You","and","I","like","cats"],["We","go","in","my","van"]],
today: "Today: more <em>heart</em> words.", todayPic: ["and",null],
warm: function () { return __KR.read(['the', 'is', 'to', 'see']); },
done: { say: "I know 12 heart words!", home: "Find the word and in a book." }
});
