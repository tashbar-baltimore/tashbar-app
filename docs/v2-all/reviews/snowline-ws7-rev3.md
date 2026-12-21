# Snowline as the game half of Word Study: fresh review 3 (seat WS7)

**Reviewer:** a fresh session that built none of Snowline, the Word Study lessons or reviews 1-2. 2026-12-21.
**Version:** `v2-all` at 980c41f6f (holds 1bbe19c8a "review 2 MUST 1 and 3b" and 9de89947a "review 2 MUST 2-4"). Repo snowline files and half.js copied into the scratch build before playing.

## What I did
- Loaded `ws-bank.js` in node: 149 levels (read 3419, fit 1891, sort 1540, rhyme 557, find 303, spell 77).
- Read by hand every fit in G5U19, G5U20, G5U24, G6U11, G6U14, G7U12, G8U4, G8U9, G8U10, plus WS21, G4U17, G5U9, G6U12 and 115 random fits from other levels (about 290 in all). Read all 77 spell items.
- Ran `SNOWHELP.missSay`, `remember` and `mistake` (help.js loaded in node) on every spell item, both wrong gates (154 lines).
- Bank checks: fits given away by "a/an _"; fits where the right word is the only one with its ending (per level); finds whose asked letters only the right gate has; read gates where the right word is much the longest.
- Played (Playwright, speech muted, scale 1, screenshots looked at): G5U20 `&from=lesson` at 390x844 (miss mode: 4 send-back cards), at 1366x768 (spell mode; and a mode that misses only spell gates on the ance/ence swap: miss card, 2 send-back cards with Learn it again). No page errors.
- Worked out how many of G5U20's own gates ask ance/ence: `pickRun` gives 14 own gates of 20 (6 review); the level has 19 spell of 53 items.

## Review 2 MUSTs: are they fixed?
- **MUST 1 (two right gates): fixed for the named items** (classify/categorize, identify, G6U8 bird, G7U12 action). New ones found (below).
- **MUST 2 (spell miss lines): fixed, one line left.** All 154 spell lines now say what differs ("distance has ance, not ence.", "sound has ou, not ow.", "resistance has one s."); no "_e", no wrong-pile rule; the level rule shows only after a choice miss; WS21's Remember is now true. Left: "guard has **uar**, not **uor**." (G4U9).
- **MUST 3a (finds by looks): mostly fixed.** The eer, oy, ar, ay finds are gone. Still there: the 6 WS28 "one beat" finds (lit / bubble / little; set / middle / bubble ...): the one-beat word is always the short one, the two others are long le words. Review 2 asked for this exactly.
- **MUST 3b (odd ending on fits): fixed** where it was named (G5U20 0/19 now, G5U24, G5U19, G7U12, G8U10 all under 40%). Left over 40%: G5U9 11/20 (n't answers always beside he'd/she'd), G8U4 5/10, G4U17 6/12, WS21 4/9, G6U12 5/12.
- **MUST 4 (G5U20 practises its skill): partly fixed.** Reads are down to 12, spell up to 19 of 53. But a run has 14 own gates drawn at random, so on average 5.0 of them ask ance or ence (chance of 7 or more: 17%; G5U24: 5.4, 24%). The 19 fits ask what the word means, not how it ends. Review 2's test (7 of 14 in 5 runs) fails.

## Table A: the 11 ingredients
| # | Ingredient | Score | Why (one line) |
|---|---|---|---|
| 1 | Story with a goal | 4 | Unchanged: mark the line for the sleds; trail of 20 to the payoff. |
| 2 | Suspense | 4 | Supply-sled chase at the twist, final-stretch race. |
| 3 | Movement | 4 | Skier carves, wipes out into the mound on a miss (seen), snow, tuck. |
| 4 | Painted graphics | 4 | Painted pines, Reb Nosson, skier, boards; cards sit clean at 1366 and 390. |
| 5 | Feel | 4 | Commits on the pick; nothing lags; no page errors in 3 runs. |
| 6 | A miss costs | 4 | Wipe-out, streak lost, trail stays empty, gate comes back. |
| 7 | Something new | 4 | Mid-run twist, spell gates, new slopes. |
| 8 | Progress | 4 | Trail, stars, money jar (preview), comeback units. |
| 9 | Sound | 4 | Not measured (muted); held from earlier reviews. |
| 10 | Skill is the action | **3** | G5U20: about 5 of 14 own gates ask ance/ence (MUST 3); WS28 one-beat finds by length; 21 fits by "a/an" (MUST 4). |
| 11 | It teaches | 4 | Spell misses now say just what differs and the right word is marked; send-back works. Left: SMALL 6-8. |

| Also | Score | Why |
|---|---|---|
| Correctness | **2** | Wrong gates that make a true sentence: G7U12 "The _ played the piano." (musician; **physician**), G5U19 "A _ found the lost hiker." (searcher; **rancher**), G8U9 "The scientist works in a _." (laboratory; **library**). G5U24 spell: **fulness** is offered as the wrong spelling of fullness; it is a real (variant) spelling in big dictionaries (the handoff says it was taken out: only as the swap, not as the third gate). Soft: G5U20 "After a little _, he jumped" (persistence), G6U14 "The _ grew as the bus came." (activity), G6U11 "The _ firefighter" (furious), G7U12 "caused _" (attention), G5U19 "The towel soaked up the _" (mixture). The other ~280 fits read right. |
| Look | 4 | Miss card, send-back card and spell prompt are clean at 1366 and 390; buttons inside the card. |
| Words | **1** | One line a boy cannot follow: "guard has uar, not uor." (rule: one such line scores 1). Others are plain. Weak spots: "Absence. absence has ence, not ance." (the word twice); "assistance has ss." |
| Feel | 4 | A real ski run; misses are quick; the send-back is short. |

## MUST (blocking)
1. **Wrong gates that also fit (Correctness 2).** In `v2/app/g7-words/ws12.js`, `g5-words/ws19.js`, `g8-words/ws9.js` (then `mk-ws.js`): give "The _ played the piano." a wrong gate that is not a person (division, not physician), "A _ found the lost hiker." a non-person in place of rancher (treasure or nature), "The scientist works in a _." a non-place (bravery is there; replace library with history). Also take out the soft ones listed under Correctness (hesitance item: ambulance + absence; G6U14 excitement: drop activity; G6U11 courageous: drop furious; G7U12 confusion: drop attention; G5U19 moisture: drop mixture).
2. **fulness is still a wrong gate.** `mk-ws.js` `spellOf`: the block list is tested on `swap` only; the third gate `v3` (fullness -> fulness) slips through. Test `v3` against the same list (and add stilness). G5U24 `fullness / fullless / fulness` must change.
3. **G5U20 (and G5U24) still practise the choice on about 1 gate in 3** (ingredient 10). Fix: in `pickRun`, when the level has spell gates, draw at least 8 of the 14 own gates from them; or make the fits spelling gates too (the sentence with its gap, gates distance / distence / disstance), which asks the meaning and the ending at once. Test: 5 G5U20 runs, at least 7 own gates ask ance/ence each.
4. **Still passable by looks.** (a) WS28's 6 "one beat" finds: make the one-beat answer as long as the le words (stretch, splash, string), so length gives nothing away. (b) 21 fits where "a" or "an" before the gap leaves one gate (list from the bank check: G4U1 "Seven is an _ number", G5U24 "the house had an _", G6U11 "an _ animal", G8U9 "It was an _ day", G8U10 "an _ of tomatoes", G7U4, G8U3 x2, G8U6, G6U2, G6U13 x2, G5U23 x2, G5U27 x2, G4U6, G4U24, G5U2, WS18, G6U3). Fix: a wrong gate with the same first-letter kind (vowel/consonant), or reword to "the _". Test: no fit where only one gate matches the article.
5. **"guard has uar, not uor."** `help.js` `spellMiss`: the vowel-widening loop pulls in u. Fix: for an r-controlled swap say "guard has ar, not or." (stop at the vowel pair the swap changed). Test: no miss line whose named part is not a part a boy was taught (ar, or, ou, ow, oi, oy, ai, ay, eer, ear, ance, ence, less, ness, one x, xx).

## SMALL
6. Learn it again is still offered for read slips on the lesson's level: G5U20 force/fence sent him back to the ance/ence teaching with "fence has ence at the end." (fence is not an ence word). Offer it only for spell, sort and find mistakes (review 2 SMALL 5).
7. Two different fit misses (absence for radiance, then envied for relied) count as "the same mistake again"; and the card shows Remember above step 1 (review 2 SMALL 10, open).
8. Spell send-back steps "Say the word slowly. Look at each gate." do not help when ance and ence sound the same; say "Think of the ant or ent word." instead.
9. Spell triples: the right spelling is still always the "middle" one, and the doubled third gate is often absurd at the end (stormyy, torchh, dartt, cloudd), so it is out by looks and the item is a coin toss between two (review 2 SMALL 8).
10. The Remember on ance words with no ant word (balance, performance, substance, ambulance, disturbance, appearance) still says "Know a word with ant?" (review 2 SMALL 7, open).
11. G5U9: every n't fit has he'd/she'd/we'll as wrong gates; put another n't word (didn't for doesn't) as one wrong gate.
12. G5U24 keeps the read "preview / prequel / pretzel", which is not less/ness.
13. "Rebbi" and "rebbe" both still in the bank (review 1 SMALL 9, open). G5U3 "sailed to its doom" is a figure of speech.
14. Harn (horn), stear (steer) as wrong spellings are rare/old words; fine, but swap if easy.

## Score: not done. Correctness 2 (MUST 1, 2); Words 1 (MUST 5, one line); ingredient 10 at 3 (MUST 3, 4). Everything else 4. Review 2 MUST 1 and 3b fixed; MUST 2 fixed except one line; MUST 3a and 4 partly fixed.
