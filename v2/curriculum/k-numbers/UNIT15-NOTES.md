# Kindergarten Numbers, Graduation: notes

**What Esti asked for, in her words:** "immersive, 3D ... upgraded 2.0", and (2026-11-27) "it shouldn't be confusing ... a kid who's 5-6 years old can figure it out." Built to `v2/curriculum/K-CLARITY-RULES.md`.

**MAP.md, Graduation (1 week):** "A celebration review of the whole year. One short round from every unit, in skill order, then mixed. He finishes the year's chant, all the way to 100. A certificate screen with his name, which the boy sees, and a short spoken mazel tov. Nothing else."

## One calm world
All of Graduation is at the bakery with two muffin tins from Unit 13 (`teen13.js`): pink cupcakes in the left tin, blue in the right. Every kind of round from the year can be shown with them, so the boy never has to learn a new place at the end of the year. The rounds are in `grad.js` (one shared engine); each page only lists its rounds.

## Four stops
| Stop | How he plays |
|---|---|
| The year's chant (grad-chant) | We count cupcakes to ten ("a full ten") and on to twenty, then on by ones from twenty-one all the way to one hundred (five numbers to a line, the number shown big), then the call-and-answer chant by tens: "Ten, twenty, thirty, forty, fifty..." "sixty, seventy, eighty, ninety, one hundred!" (stand up and clap). His turns (after a "Watch me" demo): what comes after nineteen; sixteen is ten and how many. Always three stars: it is a celebration of joining in |
| Year parade 1 (grad-parade1) | One round from each of Units 1-7, in order, each named ("Unit three!"): a quick look (3 cupcakes shown, then hidden), what comes after 7 (on his hands), count 8 cupcakes, find the number 4, five and two more, one more than 6 (on his hands), which is more (6 pink or 4 blue; the cards wear the tins' colors) |
| Year parade 2 (grad-parade2) | Units 8-14: five is two and how many, nine is six and how many, seven and how many make ten, three plus one, nine take away four, fifteen is ten and how many, what comes after thirty-nine |
| Graduation (grad-mixed) | Six rounds from the whole year, mixed: two from Units 1-5, two from 6-10, two from 11-14 (new rounds each time he plays; stars come from those six), then the certificate: "Graduate!", his first name, "Counts to one hundred. Mazel tov!", and a short spoken mazel tov |

He answers on two hands (then checks) whenever the answer is ten or less, or by tapping a number card.

## Help when he slips
Every slip starts with "Let's look." and is true for that kind of round: we count again with him (the quick look shows the cupcakes again), count on from the bigger part or from five, take the cupcakes away and count what is left, or for what comes next / one more: we count the cupcakes, add one more, and say the new number; past ten we count on and say "After nine comes a new ten.", and on a second slip the right card glows. Then he tries again.

## His name on the certificate (a question for Esti)
2.0 has no sign-in yet, so the game does not know the boy's name. On the certificate, a small box says "For a grown-up: type his first name". The name is kept on that device only (localStorage) and is never sent anywhere. On a shared Chromebook, a small "For a grown-up: change the name" link under the certificate lets the teacher type the next boy's name. When 2.0 gets sign-in, the certificate should take the name from there instead.
