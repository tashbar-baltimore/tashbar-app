/* v2/app/g2-words/ws29.js: Grade 2 Word Study, Unit 29 (Vowel team parts).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 29: her word list (way away root balloon play display reach enjoy explain meadow), review words (little middle) and heart words.
   Changes: her heart word complete follows the rules (com · plete), and river follows one too (v is never doubled, so riv · er keeps its short i), so the only heart word is enough. The sort adds rain, paint and train (Unit 11 words, ai inside) so the ai pile is as big as the ay pile.
   "root" is said two ways (with the sound in moon or in book), so it is spelled (sentence) but kept out of every sort, tap and rhyme by ear (MISTAKES 72).
   Builds on: Unit 28 (parts) and Unit 11 (ai, ay). New rule: a vowel team stays together in one part (bal · loon); long a at the end of a part is ay (dis · play); inside a part it is often ai (ex · plain), and a_e is the other way (Unit 27: face). The sort words are all ai, and the teach says "often" (review WS-G2-D, MISTAKES 1).
   The sort hides the team (displ?, expl?n): he sees only WHERE the long a is, and uses the rule.
   Engine: ws-unit.js. Code: WS.G2.U29. */
WSU({
"id": "g2-ws29",
"skill": "I can spell words like away and balloon.",
"builds": "Unit 28: words that end in le; Unit 11: ai and ay",
"scene": {"pic": "/pics/ws-u29-meadow.webp", "alt": "Naftali reaches for a floating blue balloon while friends fly a kite", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 30, "y": 42, "w": 28}, "grows": {"pieces": ["/pics/ws2-g-blossom.webp"], "size": 3, "n": 10, "at": [[6, 80, 0], [12, 86, 0], [18, 80, 0], [24, 88, 0], [30, 82, 0], [8, 92, 0], [16, 95, 0], [26, 94, 0], [36, 90, 0], [4, 72, 0]]}},
"today": "Long words like away, explain and balloon.",
"reteach": {"way": "clap the parts; the team stays in one part", "teach": [{"label": "away", "title": "Clap <em>a-way</em>.", "parts": ["a", "way"], "notes": ["a.", "way: ay at the end."], "end": "<b>away</b>."}, {"label": "explain", "title": "Clap <em>ex-plain</em>.", "parts": ["ex", "plain"], "notes": ["ex.", "plain: ai inside."], "end": "<b>explain</b>."}]},
"say": {
"away": "a · way",
"balloon": "bal · loon",
"display": "dis · play",
"enjoy": "en · joy",
"explain": "ex · plain",
"meadow": "mea · dow"
},
"tryActs": ["gap:1", "sort", "gap:0", "sent", "fix:0", "clue"],
"groups": [
{
"bin": "ay at the end",
"tap": "ay",
"tapSay": "Tap the words with ay at the end.",
"blank": "ay",
"words": [
"way",
"away",
"play",
"display"
]
},
{
"bin": "ai inside",
"tap": "ai",
"tapSay": "Tap the words with ai inside.",
"blank": "ai",
"words": [
"explain",
"rain",
"paint",
"train"
]
}
],
"SENT": {
"way": "Show me the ___ home.",
"away": "The bird flew ___.",
"root": "The tree has a long ___.",
"balloon": "He let go of the ___.",
"play": "Let's ___ ball.",
"display": "Put the art on ___.",
"reach": "I can ___ the top shelf.",
"enjoy": "I ___ my lunch.",
"explain": "Can you ___ the rule?",
"meadow": "Cows eat grass in the ___."
},
"CLUE": {
"display": "to show it for all to see",
"meadow": "a field of grass",
"explain": "to tell how or why",
"reach": "to stretch out and get it"
},
"RHY": [
[
"day",
[
"way",
"play"
],
[
"reach",
"rain"
]
],
[
"stay",
[
"away",
"display"
],
[
"explain",
"paint"
]
],
[
"teach",
[
"reach",
"beach"
],
[
"enjoy",
"way"
]
],
[
"boy",
[
"enjoy",
"toy"
],
[
"play",
"root"
]
],
[
"moon",
[
"balloon",
"soon"
],
[
"meadow",
"away"
]
]
],
"warm": [
[
"paddle",
"Dip the paddle in the lake."
],
[
"settle",
"Let the dust settle."
]
],
"review": [
[
"little",
"I have a little fish."
],
[
"middle",
"Stand in the middle."
]
],
"heart": [
[
"enough",
"Do you have enough?"
]
],
"sortSay": "Tap 🔊 to hear it. Where is the long a?",
"sortHint": "Long a at the end: ay here. Inside: ai here.",
"hook": {
"label": "The meadow",
"title": "Play and explain.",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"pair": [
{
"text": "We <b>play</b> ball."
},
{
"text": "Can you <b>explain</b> it?"
}
],
"point": "<b>Play</b> has ay at the end. Ex · <b>plain</b> has ai inside."
},
"hookb": {
"kind": "pick",
"say": "Which word ends with ay?",
"show": "<p class=\"spsent\">Long a at the end: most often <b>ay</b>.</p>",
"opts": [
"display",
"explain"
],
"right": 0,
"n": "display",
"why": "dis · <b>play</b>: ay at the end.",
"pay": "Display ends in ay!"
},
"teach": [
{
"label": "ay",
"title": "Watch me spell <em>away</em>.",
"parts": [
"a",
"way"
],
"notes": [
"You hear a. Write <b>a</b>.",
"You hear way. Long a at the end: <b>ay</b>."
],
"end": "Long a at the end? Most often ay: away."
},
{
"label": "ai",
"title": "Now <em>explain</em>.",
"parts": [
"ex",
"plain"
],
"notes": [
"You hear ex. Short e. Write <b>ex</b>.",
"plain. Long a inside: <b>ai</b>."
],
"end": "Inside, it is often ai: explain."
},
{
"label": "oo",
"title": "Now <em>balloon</em>.",
"parts": [
"bal",
"loon"
],
"notes": [
"You hear bal. Short a. Write <b>bal</b>.",
"You hear loon. The sound in moon: <b>oo</b>."
],
"end": "Keep oo together: bal · loon. Root has oo too. Reach has ea. In meadow, ea says short e, like head. Enjoy ends with oy.",
"we": {"w": "enjoy", "hint": "en, then joy. joy ends with oy."}
}
],
"who": {
"kind": "who",
"say": "How do you spell \"display\"? Who's right?",
"show": "<p class=\"spsent\">Put the art on ___.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "display"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "displai"
}
],
"c": "dysplay",
"right": 0,
"why": "Long a at the end: ay. dis · play.",
"pay": "Dovid wrote ay!",
"hint": "Where is the long a?"
},
"we3": {
"w": "explain",
"hint": "ex · plain. Long a inside: ai."
},
"par": {
"who": "Chaim",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"text": "We went to the medow to plai. I let go of my baloon. It flew awai! I ran to reech it. Abba said, \"I will explane. The wind took it.\"",
"fix": [
[
"medow",
"meadow"
],
[
"plai",
"play"
],
[
"baloon",
"balloon"
],
[
"awai",
"away"
],
[
"reech",
"reach"
],
[
"explane",
"explain"
]
]
},
"oops": {
"say": "Dovid wrote enjoi. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "I <b>enjoi</b> my lunch.",
"opts": [
"Enjoy ends in oy.",
"He left out the n.",
"Enjoy needs an e at the end."
],
"right": 0,
"n": "oy",
"why": "Oy at the end: en · <b>joy</b>.",
"pay": "Enjoy ends in oy!",
"w": "enjoy"
},
"done": {
"say": "I can spell words like away and balloon!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "ay|ai|oo|ea|ow|oy|ch|pl"
});
