/* v2/app/k-read/r21.js: Kindergarten reading, rung K-R21 (docs/v2-all/K1-MOVE.md 2.3). WRITTEN BY mk.js: edit the table there.
   I can find the letter for the start of umbrella. Builds on: K-R20: the letter for egg. Game half: none yet (K ABC unit to build); the lesson gives its own 18-question practice. Maker: kr-unit.js. */
KRU({
id: 'k-r21', rung: 'K-R21', kind: 'letter', scene: 'barn', skill: "I can find the letter for the start of umbrella.", builds: "K-R20: the letter for egg",
game: { game: 'k-abc', skill: 'WS.GK.R21' },
L: 'u', known: ["s","a","t","p","i","n","m","d","g","o","c","k","e"], words: ["sun","nut","mud","gum","cut","tug","dug","sum"],
today: "Today: a <em>new letter</em>.", todayPic: ['u', 'umbrella'],
warm: function () { return __KR.hearSort('e'); },
done: { say: "I know a new letter!", home: "Find an umbrella at home." }
});
