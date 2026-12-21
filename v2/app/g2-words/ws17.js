/* v2/app/g2-words/ws17.js: Grade 2 Word Study, Unit 17 (er, ir, ur, or).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 17: her word list (clerk herd first skirt stir churn hurt burst work worse), review words (know wrist) and heart words.
   Changes from the book: "skirt" is replaced by "shirt" (the same ir; a boys' word, and the storybook set has its picture); her heart word "found" is left out (ou says /ow/: it follows the rule, MISTAKES 2).
   Builds on: Level 1: ar and or. The sort hides the /er/ part of each card (he taps the speaker to hear it), so he sorts by remembering the spelling (MISTAKES 7c).
   Engine: ws-unit.js. Code: WS.G2.U17. */
WSU({
"id": "g2-ws17",
"skill": "I can spell the sound in her with er, ir, ur and or.",
"builds": "Level 1: words with ar and or (car, for)",
"scene": {"pic": "/pics/ws-u17-farm.webp", "alt": "Naftali, muddy and laughing, by a wooden fence with cows behind", "places": [{"x": 13, "y": 86, "w": 23, "h": 18}, {"x": 38, "y": 86, "w": 23, "h": 18}, {"x": 63, "y": 86, "w": 23, "h": 18}, {"x": 87, "y": 86, "w": 23, "h": 18}], "at": {"x": 20, "y": 12, "w": 34}, "grows": {"pieces": ["/pics/ws-w-hay.webp"], "size": 7, "n": 10, "at": [[8, 72, 0], [18, 74, 0], [8, 82, 0], [18, 85, 0], [28, 80, 0], [4, 92, 0], [14, 94, 0], [24, 92, 0], [34, 90, 0], [28, 70, 0]]}},
"today": "er, ir, ur, or: the sound in her.",
"reteach": {"way": "word families you know", "teach": [{"label": "herd", "title": "<em>her</em>, then <em>herd</em>.", "parts": ["h", "er", "d"], "notes": ["h.", "er, as in her.", "d."], "end": "<b>herd</b>."}, {"label": "stir", "title": "<em>sir</em>, then <em>stir</em>.", "parts": ["s", "t", "ir"], "notes": ["s.", "t.", "ir, as in sir."], "end": "<b>stir</b>."}]},
"tryActs": ["sort", "gap:1", "gap:2", "sent", "fix:0", "clue"],
"groups": [
{
"bin": "er",
"tap": "er",
"blank": "er",
"words": [
"clerk",
"herd"
]
},
{
"bin": "ir",
"tap": "ir",
"blank": "ir",
"words": [
"first",
"shirt",
"stir"
]
},
{
"bin": "ur",
"tap": "ur",
"blank": "ur",
"words": [
"churn",
"hurt",
"burst"
]
},
{
"bin": "or (after w)",
"tap": "or",
"blank": "or",
"words": [
"work",
"worse"
]
}
],
"SENT": {
"clerk": "The ___ at the shop gave me a bag.",
"herd": "A ___ of cows ran on the hill.",
"first": "Dovid was ___ in line.",
"shirt": "Avi has a clean white ___.",
"stir": "Abba will ___ the soup with a spoon.",
"churn": "We ___ the cream till it gets thick.",
"hurt": "I fell and ___ my leg.",
"burst": "The bag will ___ if you fill it up.",
"work": "We ___ hard in class.",
"worse": "The cold got ___ at night."
},
"CLUE": {
"churn": "to mix fast and hard",
"clerk": "a man who helps you at a shop",
"herd": "a lot of cows that stay as one",
"burst": "to pop and split",
"worse": "not as good"
},
"RHY": [
[
"bird",
[
"herd",
"third"
],
[
"hurt",
"first"
]
],
[
"dirt",
[
"hurt",
"shirt"
],
[
"herd",
"stir"
]
],
[
"her",
[
"stir",
"fur"
],
[
"first",
"clerk"
]
],
[
"burn",
[
"churn",
"turn"
],
[
"burst",
"work"
]
],
[
"nurse",
[
"worse",
"purse"
],
[
"first",
"burst"
]
],
[
"worst",
[
"first",
"burst"
],
[
"shirt",
"churn"
]
]
],
"warm": [
[
"comb",
"A comb has lots of teeth."
],
[
"sign",
"Stop at the red sign."
]
],
"review": [
[
"know",
"I know the way home."
],
[
"wrist",
"Avi has a watch on his wrist."
]
],
"heart": [
[
"from",
"This note is from Abba."
],
[
"today",
"Today is a fun day."
]
],
"sortSay": "Tap 🔊 to hear it. Sort by the er part.",
"sortHint": "Think of the word. Is it er, ir, ur or or?",
"hook": {
"label": "On the farm",
"title": "Shirt, herd: one sound.",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"pair": [
{
"text": "Get your <b>shirt</b>."
},
{
"text": "See the <b>herd</b> of cows."
}
],
"point": "<b>Shirt</b> has ir. <b>Herd</b> has er. Both say er."
},
"hookb": {
"kind": "pick",
"say": "Which word has ir?",
"show": "<p class=\"spsent\">er with <b>ir</b>, as in bird.</p>",
"opts": [
"first",
"hurt"
],
"right": 0,
"n": "first",
"why": "f · <b>ir</b> · s · t. The ir says er.",
"pay": "First has ir!"
},
"teach": [
{
"label": "ir",
"title": "Watch me spell <em>first</em>.",
"parts": [
"f",
"ir",
"s",
"t"
],
"notes": [
"Write <b>f</b>.",
"You hear er. This time it is <b>ir</b>.",
"Write <b>s</b>.",
"Write <b>t</b>."
],
"end": "The ir says er: first."
},
{
"label": "ur",
"title": "Now <em>churn</em>.",
"parts": [
"ch",
"ur",
"n"
],
"notes": [
"Write <b>ch</b>.",
"You hear er. This time it is <b>ur</b>.",
"Write <b>n</b>."
],
"end": "The ur says er: churn."
},
{
"label": "or after w",
"title": "Now <em>work</em>.",
"parts": [
"w",
"or",
"k"
],
"notes": [
"Write <b>w</b>.",
"er right after w? It is often <b>or</b>.",
"Write <b>k</b>."
],
"end": "After w, er is often or: work."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"herd\"? Who's right?",
"show": "<p class=\"spsent\">A ___ of cows ran on the hill.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "herd"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "hurd"
}
],
"c": "hird",
"right": 0,
"why": "Herd has <b>er</b>, like her: h · er · d.",
"pay": "Dovid wrote er!",
"hint": "It has the er of her."
},
"we3": {
"w": "hurt",
"hint": "It has ur, like fur."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"text": "Today I went to a farm. I was ferst to see the hird of cows. I had to werk hard to fill the pails. Then I had to ster the milk. I fell in the mud, but I was not hirt. I got mud on my shurt, but it was fun!",
"fix": [
[
"ferst",
"first"
],
[
"hird",
"herd"
],
[
"werk",
"work"
],
[
"ster",
"stir"
],
[
"hirt",
"hurt"
],
[
"shurt",
"shirt"
]
]
},
"oops": {
"say": "Dovid wrote wurk. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "We <b>wurk</b> hard in class.",
"opts": [
"After w, er is often or.",
"He left out the k.",
"Work needs an e at the end."
],
"right": 0,
"n": "or",
"why": "<b>Work</b> has w, then <b>or</b>.",
"pay": "Work has or!",
"w": "work"
},
"done": {
"say": "I can spell er, ir, ur and or!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "er|ir|ur|or"
});
