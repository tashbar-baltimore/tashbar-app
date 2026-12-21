/* v2/app/g2-words/ws27.js: Grade 2 Word Study, Unit 27 (Silent e parts).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 27: her word list (state replace nine ninety side sidewalk face outside these tadpole), review words (letter magnet) and heart words.
   Changes: her heart words alone, beside and round follow the rules (a · lone, be · side, ou as in Unit 21), so none is taught as a heart word.
   Builds on: Unit 26 (parts). New rule: in a long word, spell one part at a time; a part with a silent e works just as it did in a short word (tad · pole, side · walk), and nine keeps its e in ninety.
   The sort is by ear: every card is gapped from the vowel of its silent-e part to the end (tadp?, s?), and he hears long a, long i, or long o / long e.
   ninety and replace are kept out of the sort and its taps (review WS-G2-D, MISTAKES 53): each has a second vowel sound (the y of ninety, the re of replace) that could send it to another pile. They are spelled (sentence, teach, the note).
   Engine: ws-unit.js. Code: WS.G2.U27. */
WSU({
"id": "g2-ws27",
"skill": "I can spell long words with a silent e part.",
"builds": "Unit 26: words like magnet and lady",
"scene": {"pic": "/pics/ws-u27-tadpole.webp", "alt": "Dovid crouches by a puddle and smiles at nine tadpoles", "places": [{"x": 17, "y": 85, "w": 29, "h": 20}, {"x": 50, "y": 85, "w": 29, "h": 20}, {"x": 83, "y": 85, "w": 29, "h": 20}], "at": {"x": 22, "y": 40, "w": 36}, "grows": {"pieces": ["/pics/ws2-g-tadpole.webp"], "size": 4, "n": 10, "at": [[25, 80, 0], [32, 84, 0], [40, 80, 0], [48, 84, 0], [30, 90, 0], [38, 92, 0], [46, 90, 0], [20, 86, 0], [54, 80, 0], [56, 88, 0]]}},
"today": "Long words have two parts. One part has a silent e.",
"reteach": {"way": "clap the parts, then spell each part", "teach": [{"label": "tadpole", "title": "Clap <em>tad-pole</em>.", "parts": ["tad", "pole"], "notes": ["tad.", "pole: o, then the silent e."], "end": "<b>tadpole</b>."}, {"label": "sidewalk", "title": "Clap <em>side-walk</em>.", "parts": ["side", "walk"], "notes": ["side: i, then the silent e.", "walk."], "end": "<b>sidewalk</b>."}]},
"say": {
"replace": "re · place",
"ninety": "nine · ty",
"sidewalk": "side · walk",
"outside": "out · side",
"tadpole": "tad · pole"
},
"tryActs": ["parts", "sort", "sent", "clue", "parts", "sortBig"],
"groups": [
{
"bin": "a + silent e (long a)",
"tap": "a and silent e",
"tapSay": "Tap words with long a and silent e.",
"blank": "a(?<k>[^aeiou]+)e",
"words": [
"state",
"face"
]
},
{
"bin": "i + silent e (long i)",
"tap": "i and silent e",
"blank": "i(?<k>[^aeiou]+)e",
"words": [
"nine",
"side",
"sidewalk",
"outside"
]
},
{
"bin": "o or e + silent e",
"tap": "o or e with silent e",
"tapSay": "Tap the words with o or e + silent e.",
"blank": "[oe](?<k>[^aeiou]+)e",
"words": [
"tadpole",
"these"
]
}
],
"SENT": {
"state": "Maryland is a ___.",
"replace": "We must ___ the old tire.",
"nine": "Seven, eight, ___, ten.",
"ninety": "Seventy, eighty, ___, one hundred.",
"side": "Sit by my ___.",
"sidewalk": "Ride your bike on the ___.",
"outside": "Let's play ___.",
"face": "Wash your ___.",
"these": "Are ___ your socks?",
"tadpole": "A ___ will grow into a frog."
},
"CLUE": {
"state": "a part of the land, like Maryland",
"tadpole": "a baby frog",
"replace": "take out the old one, put in a new one",
"ninety": "nine tens"
},
"RHY": [
[
"late",
[
"state",
"plate"
],
[
"face",
"these"
]
],
[
"race",
[
"face",
"place"
],
[
"state",
"side"
]
],
[
"line",
[
"nine",
"fine"
],
[
"side",
"these"
]
],
[
"ride",
[
"side",
"wide"
],
[
"nine",
"face"
]
]
],
"warm": [
[
"lady",
"A lady sat on the bench."
],
[
"open",
"Open the door."
]
],
"review": [
[
"letter",
"I got a letter."
],
[
"magnet",
"The magnet sticks."
]
],
"heart": [],
"sortSay": "Tap 🔊. Which letter goes with silent e?",
"sortHint": "Listen to the part the ? hides.",
"hook": {
"label": "The pond",
"title": "Tadpole and sidewalk.",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"pair": [
{
"text": "A <b>tadpole</b> swims."
},
{
"text": "Walk on the <b>sidewalk</b>."
}
],
"point": "Tad · <b>pole</b>: pole has silent e. <b>Side</b> · walk: side has silent e."
},
"hookb": {
"kind": "pick",
"say": "Which part has a silent e?",
"show": "<p class=\"spsent\">out · side</p>",
"opts": [
"side",
"out"
],
"right": 0,
"n": "side",
"why": "s · i · d · <b>e</b>: the e is quiet. The i says its name.",
"pay": "Side has silent e!"
},
"teach": [
{
"label": "parts",
"title": "Watch me spell <em>tadpole</em>.",
"parts": [
"tad",
"pole"
],
"notes": [
"You hear tad. It ends with d. Short a.",
"You hear pole. Silent e: o says its name."
],
"end": "Spell it one part at a time. These: silent e, so e says its name."
},
{
"label": "keep",
"title": "Now <em>ninety</em>.",
"parts": [
"nine",
"ty"
],
"notes": [
"You hear nine. Silent e: i says its name.",
"You hear ty. Here y says long e."
],
"end": "Keep the e of nine: ninety."
},
{
"label": "both",
"title": "Now <em>replace</em>.",
"parts": [
"re",
"place"
],
"notes": [
"You hear re. Write <b>re</b>.",
"place. Silent e: a says its name."
],
"end": "re + place = replace."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"sidewalk\"? Who's right?",
"show": "<p class=\"spsent\">Ride your bike on the ___.</p>",
"opts": [
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "sidwalk"
},
{
"name": "Chaim",
"pic": "/pics/ws-pose-chaim-think.webp",
"say": "sidewalk"
}
],
"c": "sydewalk",
"right": 1,
"why": "Side keeps its silent e: side · walk.",
"pay": "Chaim kept the e!",
"hint": "Find the silent e part."
},
"we3": {
"w": "outside",
"hint": "out · side. Side has silent e."
},
"par": {
"who": "Shmuli",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"text": "We went outsid to the pond. I sat on the sidewak. A tadpol swam up to my fase! I saw nien of them. \"Will thees be frogs?\" I said.",
"fix": [
[
"outsid",
"outside"
],
[
"sidewak",
"sidewalk"
],
[
"tadpol",
"tadpole"
],
[
"fase",
"face"
],
[
"nien",
"nine"
],
[
"thees",
"these"
]
]
},
"oops": {
"say": "Dovid wrote ninty. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Zeidy's clock is <b>ninty</b> years old.",
"opts": [
"Ninety keeps the e of nine.",
"He left out the y.",
"Ninety needs two n's inside."
],
"right": 0,
"n": "e",
"why": "<b>Nine</b> · <b>ty</b>: keep the e of nine.",
"pay": "Ninety keeps its e!",
"w": "ninety"
},
"done": {
"say": "I can spell parts with silent e!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "th|ou|alk"
});
