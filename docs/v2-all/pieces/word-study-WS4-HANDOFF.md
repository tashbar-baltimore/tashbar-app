# Word Study WS4 HANDOFF: Level 4 (28 units) to the bar (session_016N866ut7J4quBHRzngUeSC)

Lock `claude/claim-word-study-WS4`. Card: `pieces/word-study.md`. Files: `v2/app/g4-words/ws1.js` ... `ws28.js` (maker `../g2-words/ws-unit.js`, owned by WS1).

## Done (2026-12-20)
- Seat taken; STATUS section H line.
- **Level 4 world chosen and every unit's scene, act, grower and reteach designed** (table below).
- **Picture orders WS4-1 (17 scenes) and WS4-2 (21 growing pieces) written** in `docs/art-orders/WS4.md` and sent (see status lines there).
- **Plain-word lines fixed** (see "W1 fixes" below).

## The exact next step
1. Wait for WS1's maker upgrade (`ws-unit.js`: `C.scene`, acts, short try of 6, `C.reteach`). Do not copy it.
2. When it lands: build **U1 first** as the Level 4 sample (scene `core-c45-p-gadget` until `ws4-g-wrench` arrives), `node docs/v2-all/program/mistakes.js g4-words/ws1` 0 findings, play to Done at 1366x768 and 390x844 with misses, fresh review (every answer right, no score under 3, feel 4+, pair 4+ with its Snowline level), take it off `mistakes-baseline.json` in the same commit. Then U2-U28 in the table's order, five at a time.
3. When WS4-1/WS4-2 pictures arrive (issue #1489, Tashbar Art Inbox): check each against its line, `art/pics/ws4-*.webp` + catalog row, then set them in the units.

## The Level 4 world (decided and why)
- **World: Glen Avenue**, the street of the Glen Avenue Crew (the Grade 4-5 cast, `docs/core-growth/C45-map.md` section 5: Yehuda, Avrumi, Dovid, Binyamin, Tzvi Hirsch; Rabbi Feldman; each boy's Abba). The crew helps everyone on the avenue get their words right: the station, the harbor, the bakery, the key shop, the farm, the museum. Why: Level 4 is 10-year-olds; this cast is theirs, already drawn (`art/pics/core-c45-cast-*.webp`), and a real street gives each unit its own place where a spelled word matters (a sign, a label, a train car, a banner).
- **Style:** the Glen Avenue Crew pictures (bold clean ink lines, warm color), so scenes match the library pictures reused (`core-c45-p-gadget`, `-bakery`, `-sukkah`, `-snow`).
- **Each scene has blank surfaces** (signs, labels, car sides, banners) where the code lays the word tiles he builds; no words are in any picture.
- **17 new scenes for 28 units, 4 reused from the library;** six scenes serve two units each, never two units in a row, always with a different act and grower. Why: the world-kit rule (LESSON-STAGE.md section 2: art built once and reused), while no two units in a row look or feel the same.
- **Plain words:** "prefix", "suffix", "base word", "plural", "compound word", "syllable" (said "beat" until taught), "vowel team", "homophone" are what those units teach: each unit's I do teaches the word first on its scene, and its file gets `PLAIN-WORDS-TAUGHT:`. "Consonant" is never used untaught: say "a letter that is not a vowel" or show the letters.

## Scene, act, grower, reteach per unit (one line each)
Acts use the engine's kinds: `spell` (letter tiles into boxes), `sort`, `scene` (tap or drop on a spot of the picture), `wbuild` (pieces into a line). "Drop" = drag or tap the tile, then tap the spot.

| U | Rule | Scene | His act (on the scene, on the word itself) | Grows | Reteach (another way) |
|---|---|---|---|---|---|
| 1 | short vowels, tricky y, ui, ea | Dovid's basement workshop (`core-c45-p-gadget`) | Five drawers, each with a picture key (apple, egg, pin, pot, cup). He hears a word and drops its card in the drawer with the same middle sound: gym, build and wealth look like the wrong drawer. Then builds it from letter blocks. | a tool on the pegboard (`ws4-g-wrench`) | Stretch the word slowly, vowel lit, next to its key word: "g-y-m ... p-i-n: same sound." |
| 2 | long a six ways | Glen Avenue station, an open freight train (`ws4-s-station`) | Each car is marked with one spelling (a_e, ai, ay, eigh, ey, a). He hears the word and loads its crate into the car that spells it right, then spells it on the crate. | crates on the cars (`ws4-g-crate`) | Where it sits: ay at the end, ai in the middle, eigh in eight and weigh; three words per car, read aloud. |
| 3 | long e many ways | The harbor dock (`ws4-s-harbor`) | Crate labels on the dock are misspelled (cheep, hunny, conkrete). He fixes the wrong letters with ee, ea, e_e, ey tiles; the boat loads only a right label. | sailboats leave the dock (`ws4-g-sailboat`) | Word families on three boats: ee (sleep, speed), ea (peach, cheap), ey at the end (key, honey, money). |
| 4 | long i many ways | Hill in the park at dusk, the crew launching a model rocket (`ws4-s-rocket`) | He drops the right long-i piece (i_e, igh, y, i) into the gap on the rocket's fin; a right word sends it higher. | stars come out (`ws-cut-star`) | igh before t (bright, flight, sight), y at the end (shy, reply), i before ld or mb (child, wild, climb). |
| 5 | long o many ways | Avrumi's Abba's writing desk: quills, ink, rolled parchment, cubbies (`ws4-s-sofer`) | A neat writer gets every letter right: he files each word card into the cubby of its o spelling (o_e, oa, ow, o + ll/lt/ld/st), then writes it letter by letter. | scrolls fill the cubbies (`ws-w-scroll`) | Say it, then look where the o is: oa inside (load), ow at the end (flow), o before two letters (bolt, most). |
| 6 | prefixes un, in, re, sub | The key shop on the avenue: locks, keys, doors (`ws4-s-keyshop`) | A door is locked, a bag is packed: he snaps the prefix block onto the front of the word block (un + lock) to make what the picture needs; the base word never changes. Teaches "prefix" and "base word" with the block picture. | brass keys on the board (`ws4-g-key`) | Base word one color, prefix another: put it on, take it off (lock, unlock, relock). |
| 7 | th, wh, ng, ch, tch | Gold's bakery kitchen (`core-c45-p-bakery`) | The jar and tray labels are missing their two or three letters that make one sound (kit__en, rea__). He drops th, wh, ng, ch or tch into the gap. | challahs on the rack (`ws4-g-challah`) | tch right after a short vowel (kitchen, stretch, snatch); ch after a long sound or another letter (reach, choose). |
| 8 | three-letter blends | Hot backyard, hose and sprinkler (`ws4-s-backyard`) | He builds the word from the front: the three-letter start first (s, p, l), then the rest; a missing letter (spash) gets no splash. | sunflowers grow (`ws4-g-flower`) | Tap each letter of the start to hear all three sounds: s ... p ... l ... splash. |
| 9 | ar and or | The old stone fort at the harbor at dusk (`ws4-s-fort`) | Each banner on the wall is missing ar or or; he hears it (car or corn) and puts the right one in; the torch beside it lights. | torches light along the wall (`ws-w-torch`) | Key pictures car and corn side by side; say the word in each frame. |
| 10 | suffixes ness, ful, ly | The shul chesed room, packing baskets for sick neighbors (`ws4-s-chesed`) | The card on each basket needs a word: he snaps the ending block (ness, ful, ly) onto the back of the base word; ful has one l. Teaches "suffix". | baskets packed (`ws-w-basket`) | full on its own, ful as an ending: a spoon full, a spoonful. |
| 11 | er, ir, ur | A petting farm: turkey, birds on a fence, ferns, a pond (`ws4-s-farm`) | Three nests by the fence (her, bird, turn): he puts each word's egg in the nest whose family spells it, then fills the sign. | chicks hatch (`ws4-g-chick`) | Learn the three families by heart, one picture each: fern and her; bird and shirt; turn and nurse. |
| 12 | silent kn, wr, mb | The harbor dock again, ropes and knots (`ws4-s-harbor`) | The knot board's tags are missing the quiet letter (not for knot, rist for wrist). He adds the letter you see but never hear. | knots tied on the rope (`ws4-g-knot`) | Finger over the quiet letter: say it, see it: k before n, w before r, b after m. |
| 13 | soft c, soft g, dge | The river, a footbridge being built (`ws4-s-bridge`) | Each plank is a word missing its end or middle (bri___, hu__); he chooses dge, ge or c so the plank fits and goes on the bridge. | planks across the river (`ws4-g-plank`) | c and g go soft before e, i, y; dge right after a short vowel (bridge, judge), ge after a long one (huge, page). |
| 14 | plurals s, es, ies | The key shop's back room, stocking the shelves (`ws4-s-keyshop`) | One box to many: he drops the ending (s, es, ies) that turns the one-item label into the many-items label. Teaches "plural". | boxes on the shelves (`ws4-g-box`) | Clap it: boxes has an extra beat, so es; a letter then y (baby) turns to ies. |
| 15 | compound words | Camp at night by the railroad, a lookout tower (`ws4-s-camp`) | Two word logs make one fire: he joins the two words the picture shows (camp + fire, look + out). Teaches "compound word". | logs on the fire (`ws4-g-log`) | Two small pictures, one big word: snow + storm, each part drawn. |
| 16 | ed and ing: double, drop e | Lag BaOmer field day (`ws4-s-fieldday`) | At each race station he picks what the word needs (double the last letter, drop the e, just add) and the word goes on the finish banner. | medals (`ws-w-medal`) | hop and hope: hopping and hoping, side by side with what they mean. |
| 17 | change y to i | The chesed room again, packing mishloach manos (`ws4-s-chesed`) | He takes the y off, puts the i on, then the ending (happy, happi, happier); play keeps its y. | mishloach manos (`ws2-g-mishloach` when it arrives) | Look at the letter before y: a vowel, keep it (played); not a vowel, change it (cried). |
| 18 | oo in moon and book, ew | The sukkah (`core-c45-p-sukkah`) | Two pots on the sukkah table, moon and book: he hears the word and puts it in the pot of its sound, then spells the ew words (stew, grew). | sukkah decorations (`ws4-g-pomegranate`) | Say it in the frame "moon ... food" or "book ... good". |
| 19 | oi, oy, ou, ow | Field day crowd, the cheering line (`ws4-s-fieldday`) | Each banner word is missing oi, oy, ou or ow; he drops in the one that fits where it sits. | pennants up (`ws4-g-pennant`) | oy and ow at the end (toy, cow), oi and ou inside (coin, cloud). |
| 20 | aw, augh, ough, al | The ballfield (`ws4-s-ballfield`) | The sentence says what happened (he caught the ball); he spells the word into the scoreboard's slots, choosing aw, augh, ough or al. | baseballs (`ws4-g-baseball`) | Learn the families: caught, taught; fought, bought; small, talk. |
| 21 | closed syllables, split between two letters | Glen Avenue station again, a two-car train for each word (`ws4-s-station`) | He uncouples the word between its two cars (bas / ket, sum / mer), then spells each car. Teaches "syllable" as a beat. | cars on the track (`ws4-g-traincar`) | Clap the beats; find the two letters in the middle; cut between them. |
| 22 | open syllables | The science museum hall (`ws4-s-museum`) | Each exhibit word is cut two ways (ti / ger, tig / er); he picks the cut that says the word, then spells it. | exhibit lamps light (`ws4-g-planet`) | Say both ways out loud; the one that is a real word wins. |
| 23 | vowel teams in long words | The farm pond (`ws4-s-farm`) | He builds the long word beat by beat; the beat with two vowels together gets its team (a-float, in-crease). | lily pads with frogs (`ws4-g-lilypad`) | Two vowels walking: the first says its name (oa, ea, ai). |
| 24 | er, or, ar at the end | Glen Avenue storefronts (`ws4-s-mainstreet`) | Each shop's worker or thing needs its sign: he puts er, or or ar at the end (grocer, doctor, cellar). | shop signs hang (`ws4-g-shopsign`) | Most "a person who" words end in er; doctor and actor end in or; dollar, collar, cellar, polar: a small ar group. |
| 25 | words that end in le | Rainy playground with puddles (`ws4-s-rain`) | He splits the word so le takes the letter before it (pud / dle, ta / ble), then spells it: a short vowel needs two letters. | bubbles (`ws-w-bubble`) | Short sound, two letters before le (puddle); long sound, one (table). |
| 26 | quiet en, in, on | The snowy street (`core-c45-p-snow`) | He hears the quiet end and drops en, in or on onto the word on each snowy doorstep; frozen, shaken, golden come from a word he knows. | snowflakes (`ws4-g-snowflake`) | Find the word inside: froze, frozen; shake, shaken; then the in and on words learned by heart. |
| 27 | homophones | Glen Avenue storefronts again (`ws4-s-mainstreet`) | Each word card goes on the place it means: flour on the bakery sack, flower in the flower shop window, night on the dark sky. Teaches "homophone". | flower pots (`ws4-g-flowerpot`) | One picture per word, side by side: same sound, different picture, different spelling. |
| 28 | prefix and suffix together | Road trip on the interstate (`ws4-s-road`) | Each road sign word comes apart into blocks (un / kind / ly); he takes it apart, then builds a new word from the blocks. | road signs passed (`ws4-g-roadsign`) | Find the base word first and color it; what is in front, what is at the back. |

## W1 fixes (2026-12-20)
- U7 skill: "digraphs" → "two or three letters that make one sound".
- "consonant" lines in U1, U5, U16, U17, U21 → plain words; U7 done line "I spell th, wh, ng, ch, tch!" (8-word limit).
- U14 "a consonant" line → plain words. (U28 "blend" is only a rhyme choice, kept.) All 7 changed units play to Done at 1366 and 390 with misses, 0 fails.

## Open problems
- U17's grower waits for WS2's `ws2-g-mishloach`.
- The library cut-outs (`ws-cut-star`, `ws-w-*`) are watercolor, the Level 4 scenes are ink-and-color: if they clash on the scene, order them again in WS4 style.

## How to run the checks
- `node docs/v2-all/program/mistakes.js g4-words/ws<n>` (0 findings, S1 and W1).
- `G2ONLY=g4-words/ws<n> node v2/tests/g2-math-pv.js` (plays it to Done).
- `python3 docs/v2-all/program/audit.py`; `node v2/tests/snowline.js`; `node v2/tests/half.js`.
