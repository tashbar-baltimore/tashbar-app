/* v2/app/g2-words/ws28.js: Grade 2 Word Study, Unit 28 (Consonant + le).
   SOURCE: Mrs. Khaver's Grade 2 spelling book, Unit 28: her word list (lit little set settle rip ripple pad paddle middle bubble), review words (outside replace) and heart words.
   Changes: her heart word follow follows the rules (fol · low), so only listen (silent t) and something (some) are heart words.
   Builds on: Unit 27 (parts). New rule: a second beat /ul/ at the end is spelled consonant + le (tle, ple, dle, ble); after a short vowel and ONE consonant sound, that letter is often written twice (lit · tle, pad · dle); candle and handle already have two sounds (n, d), so nothing doubles (review WS-G2-D).
   The sort is by ear: every card is gapped after its first vowel (li?, pa?), so lit and little look the same; he hears one beat, or a second beat with le.
   The one-beat pile adds mid and but (Unit 1 words) so every card start (mi?, bu?) is in both piles: no card is sorted by looks.
   Engine: ws-unit.js. Code: WS.G2.U28. */
WSU({
"id": "g2-ws28",
"skill": "I can spell words that end in le, like little.",
"builds": "Unit 27: long words in parts",
"scene": {"pic": "/pics/ws-u28-paddle.webp", "alt": "Chaim paddles a canoe on a calm pond with Abba at the back", "places": [{"x": 16, "y": 25, "w": 28, "h": 20}, {"x": 16, "y": 75, "w": 28, "h": 20}], "at": {"x": 26, "y": 88, "w": 36}, "grows": {"pieces": ["/pics/ws-w-bubble.webp"], "size": 4, "n": 10, "at": [[70, 80, 0], [74, 86, 0], [78, 82, 0], [82, 88, 0], [86, 84, 0], [72, 92, 0], [80, 94, 0], [88, 92, 0], [76, 76, 0], [84, 78, 0]]}},
"today": "Words that end in le: little, bubble.",
"reteach": {"way": "the word grows one beat", "teach": [{"label": "little", "title": "<em>lit</em>, then <em>little</em>.", "parts": ["lit", "tle"], "notes": ["lit: short i.", "tle: a second t, then le."], "end": "<b>little</b>."}, {"label": "paddle", "title": "<em>pad</em>, then <em>paddle</em>.", "parts": ["pad", "dle"], "notes": ["pad: short a.", "dle: a second d, then le."], "end": "<b>paddle</b>."}]},
"say": {
"little": "lit · tle",
"settle": "set · tle",
"ripple": "rip · ple",
"paddle": "pad · dle",
"middle": "mid · dle",
"bubble": "bub · ble"
},
"tryActs": ["parts", "hear", "sort", "sent", "parts", "clue"],
"groups": [
{
"bin": "one beat",
"tap": "one beat",
"tapSay": "Tap the words with one beat.",
"blank": "(?<=[aeiou]).+$",
"words": [
"lit",
"set",
"rip",
"pad",
"mid",
"but"
]
},
{
"bin": "two beats: le",
"tap": "le",
"tapSay": "Tap the words that end in le.",
"blank": "(?<=[aeiou]).+$",
"words": [
"little",
"settle",
"ripple",
"paddle",
"middle",
"bubble"
]
}
],
"SENT": {
"lit": "Abba ___ the lamp.",
"little": "I have a ___ fish.",
"set": "Please ___ the table.",
"settle": "Let the dust ___.",
"rip": "Do not ___ the page.",
"ripple": "The rock made a ___ in the pond.",
"pad": "Write it on a ___.",
"mid": "It is ___night, and we are asleep.",
"but": "I ran, ___ I was late.",
"paddle": "Dip the ___ in the lake.",
"middle": "Stand in the ___ of the line.",
"bubble": "Blow a big ___."
},
"CLUE": {
"settle": "to come to rest",
"ripple": "a small wave",
"paddle": "a flat stick to move a canoe",
"middle": "not the end, not the start"
},
"RHY": [
[
"kit",
[
"lit",
"sit"
],
[
"set",
"rip"
]
],
[
"wet",
[
"set",
"net"
],
[
"pad",
"lit"
]
],
[
"dip",
[
"rip",
"ship"
],
[
"pad",
"set"
]
],
[
"sad",
[
"pad",
"glad"
],
[
"rip",
"lit"
]
],
[
"riddle",
[
"middle",
"fiddle"
],
[
"paddle",
"bubble"
]
]
],
"warm": [
[
"tadpole",
"A tadpole swims."
],
[
"sidewalk",
"Walk on the sidewalk."
]
],
"review": [
[
"outside",
"Let's play outside."
],
[
"replace",
"We must replace the tire."
]
],
"heart": [
[
"listen",
"Listen to Rebbe."
],
[
"something",
"I have something for you."
]
],
"sortSay": "Tap 🔊 to hear it. One beat or two?",
"sortHint": "Clap it. Do you hear le at the end?",
"hook": {
"label": "The lake",
"title": "Rip and ripple.",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"pair": [
{
"text": "Do not <b>rip</b> it."
},
{
"text": "See the <b>ripple</b>."
}
],
"point": "<b>Rip</b> has one beat. <b>Rip</b> · <b>ple</b> has two: ple."
},
"hookb": {
"kind": "pick",
"say": "Which word has two beats?",
"show": "<p class=\"spsent\">Clap it: <b>pad</b> · <b>dle</b>.</p>",
"opts": [
"paddle",
"pad"
],
"right": 0,
"n": "paddle",
"why": "<b>pad</b> · <b>dle</b>: two beats.",
"pay": "Paddle has two beats!"
},
"teach": [
{
"label": "le",
"title": "Watch me spell <em>little</em>.",
"parts": [
"lit",
"tle"
],
"notes": [
"You hear lit. It ends with t. Short i.",
"You hear tle. Write t, l, e. The e is quiet."
],
"end": "lit + tle = little."
},
{
"label": "two",
"title": "Now <em>paddle</em>.",
"parts": [
"pad",
"dle"
],
"notes": [
"You hear pad. It ends with d. Short a.",
"You hear dle. Write d, l, e."
],
"end": "Short a, then d, then le. So d comes twice: pad · dle."
},
{
"label": "bb",
"title": "Now <em>bubble</em>.",
"parts": [
"bub",
"ble"
],
"notes": [
"You hear bub. It ends with b. Short u.",
"You hear ble. Write b, l, e."
],
"end": "bub + ble = bubble."
}
],
"who": {
"kind": "who",
"say": "How do you spell \"middle\"? Who's right?",
"show": "<p class=\"spsent\">Stand in the ___ of the line.</p>",
"opts": [
{
"name": "Dovid",
"pic": "/pics/ws-pose-dovid-think.webp",
"say": "midle"
},
{
"name": "Avi",
"pic": "/pics/ws-pose-avi-think.webp",
"say": "middle"
}
],
"c": "middel",
"right": 1,
"why": "Short i: close it with d. Then dle: mid · dle.",
"pay": "Avi wrote dd and le!",
"hint": "Short i? Two d's."
},
"we3": {
"w": "settle",
"hint": "set · tle. Two t's."
},
"par": {
"who": "Avi",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park with a big tree and a bench",
"text": "We went to the lake with Abba. I had a padle. I made a riple in the lake. A litle fish swam by! It made a buble. We sat in the midle of the boat. We let the boat setle by the dock.",
"fix": [
[
"padle",
"paddle"
],
[
"riple",
"ripple"
],
[
"litle",
"little"
],
[
"buble",
"bubble"
],
[
"midle",
"middle"
],
[
"setle",
"settle"
]
]
},
"oops": {
"say": "Dovid wrote bubel. Why is it wrong?",
"pic": "/pics/ws-pose-dovid-write.webp",
"alt": "Dovid",
"wrote": "Blow a big <b>bubel</b>.",
"opts": [
"Bubble ends in le.",
"He left out a u.",
"Bubble needs one b."
],
"right": 0,
"n": "le",
"why": "<b>Bub</b> · <b>ble</b>: it ends in le.",
"pay": "Bubble ends in le!",
"w": "bubble"
},
"done": {
"say": "I can spell le words!",
"pic": "/pics/ws-bg-park.webp",
"alt": "A sunny park bench with balloons",
"home": "Ask Ima or Abba to quiz you on the 10 words. Spell each one."
},
"teams": "sh|th"
});
