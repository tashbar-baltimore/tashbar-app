/* v2/app/g3-words/ws15.js: Level 3 Word Study, Unit 15 (Plurals: y to ies, or just s).
   SOURCE: our own Level 3 list (HoS 2026-12-20), docs/v2-all/khaver-core/sources/spelling-g3-ours.md; written in docs/v2-all/pieces/ws3-units/.
   Builds on: Level 3, Unit 14: plurals with -s and -es. Engine: ws-unit.js. Code: WS.G3.U15. */
WSU({
"id": "g3-ws15",
"skill": "I can make more than one for a word that ends in y.",
"builds": "Level 3, Unit 14: plurals with -s and -es",
"scene": {
"pic": "/pics/ws3-u15-fruitstand.webp",
"alt": "",
"grows": {
"pieces": [
"/pics/ws3-g-berries.webp",
"/pics/ws-w-peach.webp",
"/pics/ws-w-plum.webp",
"/pics/ws-w-lemon.webp",
"/pics/ws3-g-berries.webp",
"/pics/ws-w-apple.webp",
"/pics/ws-w-peach.webp",
"/pics/ws-w-plum.webp"
],
"size": 6,
"n": 8,
"at": [
[
26,
40
],
[
31,
40
],
[
38,
40
],
[
43,
40
],
[
50,
40
],
[
55,
40
],
[
61,
40
],
[
66,
40
]
],
"path": [
[
6,
12
],
[
94,
12
],
0
]
},
"at": {
"x": 50,
"y": 78,
"w": 44
},
"places": [
{
"x": 29.0,
"y": 64,
"w": 40.0,
"h": 30
},
{
"x": 71.0,
"y": 64,
"w": 40.0,
"h": 30
}
]
},
"groups": [
{
"bin": "y to ies",
"tap": "ies",
"tapSay": "Tap the words where y changed to ies.",
"blank": "ies$",
"words": [
"cities",
"pennies",
"stories",
"ponies",
"puppies",
"berries"
],
"reTry": "y goes, ies comes, like #."
},
{
"bin": "just add s",
"tap": "ys",
"tapSay": "Tap the words that kept the y.",
"blank": "ys$",
"words": [
"toys",
"days",
"donkeys",
"trays"
],
"reTry": "Keep the y, add s, like #."
}
],
"SENT": {
"cities": "New York and Boston are big ___.",
"pennies": "Five ___ make a nickel.",
"stories": "Zaidy tells good ___.",
"ponies": "Small horses are called ___.",
"puppies": "The ___ barked.",
"berries": "We picked ___.",
"toys": "Put away your ___.",
"days": "There are seven ___ in a week.",
"donkeys": "The ___ have long ears.",
"trays": "We carry food on ___."
},
"CLUE": {
"pennies": "more than one cent",
"ponies": "more than one small horse",
"cities": "more than one big town",
"donkeys": "more than one animal with long ears",
"days": "Sunday, Monday, and the rest"
},
"RHY": [
[
"cherries",
[
"berries",
"ferries"
],
[
"toys",
"days"
]
],
[
"boys",
[
"toys",
"joys"
],
[
"cities",
"trays"
]
],
[
"plays",
[
"days",
"trays"
],
[
"berries",
"stories"
]
]
],
"warm": [
[
"boxes",
"Stack the boxes."
],
[
"dishes",
"Dry the dishes."
]
],
"review": [
[
"benches",
"Sit on the benches."
],
[
"glasses",
"Fill the glasses."
]
],
"heart": [
[
"were",
"We were late."
],
[
"their",
"That is their house."
],
[
"busy",
"Ima is busy."
]
],
"sortSay": "Tap 🔊 to hear it. Did the y change?",
"sortHint": "Look at the letter before the y. Is it a vowel?",
"hook": {
"label": "Fruit",
"title": "Only one of each!",
"pic": "/pics/ws3-u15-fruitstand.webp",
"alt": "An empty fruit stand under an awning",
"pair": [
{
"text": "One berry, two <b>berries</b>."
},
{
"text": "One tray, two <b>trays</b>."
}
],
"point": "Not a vowel before y: <b>ies</b>. A vowel: just <b>s</b>."
},
"hookb": {
"kind": "pick",
"say": "Which one is spelled right?",
"show": "<p class=\"spsent\">I have five ___.</p>",
"opts": [
"pennys",
"pennies"
],
"right": 1,
"n": "pennies",
"why": "n comes before the y. Change y to i, add es: <b>pennies</b>.",
"pay": "Pennies has ies!"
},
"teach": [
{
"label": "ies",
"title": "<em>city</em> to <em>cities</em>.",
"parts": [
"cit",
"ies"
],
"notes": [
"city: take off the y. cit.",
"t is not a vowel. Put ies."
],
"end": "Not a vowel before y: ies."
},
{
"label": "s",
"title": "Now <em>toy</em> to <em>toys</em>.",
"parts": [
"toy",
"s"
],
"notes": [
"toy: o is a vowel. Keep the y.",
"Add s."
],
"end": "A vowel before y: just s."
},
{
"label": "ies2",
"title": "Now <em>pony</em> to <em>ponies</em>.",
"parts": [
"pon",
"ies"
],
"notes": [
"pony: take off the y. pon.",
"n is not a vowel. Put ies."
],
"end": "Ponies."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"donkeys\"? Who's right?",
"show": "<p class=\"spsent\">The ___ carry bags.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "donkies"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "donkeys"
}
],
"c": "donkeyes",
"right": 1,
"why": "e comes before the y: a vowel. Keep the y, add s.",
"pay": "Chaim kept the y!",
"hint": "What comes before the y?"
},
"we3": {
"w": "stories",
"hint": "story: r before y. ies."
},
"par": {
"who": "Naftali",
"pic": "/pics/ws3-u15-fruitstand.webp",
"alt": "The fruit stand",
"text": "We picked berrys for two dayes. I paid ten pennys. Zaidy told us storys. The pupies slept. The ponys ran in the field.",
"fix": [
[
"berrys",
"berries"
],
[
"dayes",
"days"
],
[
"pennys",
"pennies"
],
[
"storys",
"stories"
],
[
"pupies",
"puppies"
],
[
"ponys",
"ponies"
]
]
},
"oops": {
"say": "Dovid wrote traies. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Stack the <b>traies</b>.",
"opts": [
"a comes before y, so keep the y and add s.",
"It needs two r's.",
"It ends with es."
],
"right": 0,
"n": "s",
"why": "tray + s = <b>trays</b>.",
"pay": "Trays keeps the y!",
"w": "trays"
},
"done": {
"say": "I can make more than one with y!",
"pic": "/pics/ws3-u15-fruitstand.webp",
"alt": "The fruit stand, boxes full",
"home": "Ask Ima or Abba to say the 10 words. Spell each one."
},
"teams": "ies|ys|ey|ay|oy",
"say": {
"cities": "cit · ies",
"pennies": "pen · nies",
"stories": "stor · ies",
"ponies": "pon · ies",
"puppies": "pup · pies",
"berries": "ber · ries",
"donkeys": "don · keys"
},
"reteach": {
"way": "look only at the letter before y",
"teach": [
{
"label": "look",
"title": "Cover the y. Look left.",
"parts": [
"pupp",
"y"
],
"notes": [
"The letter before y is p.",
"p is not a vowel: y goes, ies comes."
],
"end": "puppies."
},
{
"label": "look2",
"title": "Now <em>day</em>.",
"parts": [
"da",
"y"
],
"notes": [
"The letter before y is a.",
"a is a vowel: keep y, add s."
],
"end": "days."
}
]
}
});
