# Snowline as the game half of Word Study: fresh review 2 (seat WS7)

**Reviewer:** a fresh session that built none of Snowline, the Word Study lessons or review 1. 2026-12-21.
**Version:** `v2-all` at 291680b11 (holds 9a7a2f695 "review 1 fixes"). The scratch build's `ws-bank.js`, `world.js` and `half.js` were older than the repo, so I copied the repo files in before playing.

## What I did
- Read `teachAgain` (game.js 405-430), half.js's `{half:'reteach'}` listener (727-750) and `PV.reteachFor` (stage/pv.js 1651).
- Loaded `ws-bank.js` in node: 149 levels, 7888 items (read 3496, fit 1895, sort 1540, rhyme 557, find 322, spell 78). Ran checks over every item for: duplicate gates, finds whose asked letters are printed only on the right gate, fits whose right word is the only one with its ending, the right gate always the longest, homophone gates in read/spell. Read all 78 spell items by hand. Ran `SNOWHELP.missSay` and `remember` on every spell item, both wrong gates.
- Spot-checked about 160 items by hand (Levels 2, 4, 5, 6, 7, 8; fit, sort, rhyme, find, read).
- Played (Playwright, speech muted, scale 1, all screenshots looked at): G5U20 at 1366 (miss mode: 4 send-back cards; spell mode: spell gates); G4U9 at 390x844 (3 send-back cards, fit on the phone); **lesson to game**: opened `/g5-words/ws20.html`, `HALF.open(PV.half(), fin)`, missed on purpose twice (twice: a rhyme mistake, then a spelling mistake), tapped **Learn it again**.

## Review 1 MUSTs: are they fixed?
- **MUST 1 (send-back): fixed.** Learn it again posts `{half:'reteach', mistake, skill, line}`; half.js hides the game and calls `PV.reteachFor`; seen in play: `fin` was never called, `reteachFor` ran with `G5U20:spell:sound e for a`, the lesson showed "Learn it again", the game waited (hidden, run kept). The button shows only when `?from=lesson` and the gate is from the level being played (review gates from other units showed only Keep skiing, seen). With no answer in 1.5 s, or `none:true`, the button goes away. Nothing posts `'half-done'` from this card.
- **MUST 2 (done by looks): partly fixed.** 78 finds became spell gates (G5U20 now has 20). Still left: 18 find items outside Level 1 that you can answer by looks alone, and a new kind of give-away in the fits (MUST 3 below).
- **MUST 3 (send-back card): mostly fixed.** The general example is gone. Read and spell show the right word with the different letters marked (performance with the a marked: good). But the lines that come with the new spell gates teach the wrong thing (MUST 2 below). The rhyme card still says "Rhymes end the same from the vowel on: bag, wag." in Grade 5.

## Table A: the 11 ingredients
| # | Ingredient | Score | Why (one line) |
|---|---|---|---|
| 1 | Story with a goal | 4 | Unchanged: mark the line for the sleds; trail of 20 to the payoff. |
| 2 | Suspense | 4 | Supply-sled chase at the twist, final-stretch race. |
| 3 | Movement | 4 | Skier carves through the gates; snow, sled, tuck at 5 in a row (seen). |
| 4 | Painted graphics | 4 | Painted pines, skier and boards; the send-back card sits clean over the slope at 1366 and 390. |
| 5 | Feel | 4 | Commits as soon as he picks; quick right gates get a trick; nothing lags (no page errors in 4 runs). |
| 6 | A miss costs | 4 | The trail stays empty, the streak is lost, the gate comes back; a send-back stops the slope. |
| 7 | Something new | 4 | Mid-run twist, new slopes; spell gates add a new kind of gate. |
| 8 | Progress | 4 | Trail, stars, money jar (preview), comeback units. |
| 9 | Sound | 4 | Not measured (muted); held from earlier reviews. |
| 10 | Skill is the action | **3** | G5U20: 31 of 73 items are reads whose gates differ at the start (attendance/appearance), so only about 1 gate in 4 asks ance or ence. The fits can be done by the odd ending (MUST 3); 18 finds are still done by looks (MUST 3). |
| 11 | **It teaches** | **3** | The send-back loop works now, but the miss lines on the new spell gates teach a wrong rule ("It has a_e, not e_e" for distance, and for charge). WS21's Remember says ow before n under sound/mound (MUST 2). |

| Also | Score | Why |
|---|---|---|
| Correctness | **1** | G8U4 "To _ is to put things into groups." categorize / clarify / **classify**: two right gates. The rest of the ~160 items were right. Soft ones: G8U4 "To _ is to point it out." (indicate; identify almost fits); G6U8 baby bird (immature; incapable); G7U12 "The new rules caused _." (confusion; attention and action). |
| Look | 4 | Send-back card fits 1366 and 390 with both buttons; spell gate prompt clean; lesson "Learn it again" screen clean. |
| Words | **3** | "It has a_e, not e_e." (G5U20, 19 spell items; also shown on the lesson's Learn-it-again screen); "It has l in the middle, not n." (G5U24 needless); "After ha, it has rml, not rrml." No Grade 5 boy can follow these. |
| Feel | 4 | A real ski run; the send-back is quiet and short. |

## MUST (blocking)
1. **Two right gates (Correctness 1).** `v2/app/g8-words/ws4.js` (and so `ws-bank.js` G8U4): "To _ is to put things into groups." has categorize and classify. Fix: replace classify in that item with a word that cannot fit (justify). Also take identify out of "To _ is to point it out." and give the G6U8 baby-bird and G7U12 "rules caused" items a wrong gate that plainly cannot fit (rev1 SMALL 7, still open). Test: a bank check that a fit's wrong gates are never the key of another fit in the same level whose sentence gives the same meaning (or a short hand-made list of synonym pairs: classify/categorize, indicate/identify).
2. **The spell-gate miss lines teach the wrong rule.** `help.js` `readMiss`: the silent-e test `VE = /^([a-z]*?)([aeiou])([^aeiouy]{1,2})e$/` matches ance/ence and arge, so 20 of the 78 spell items say "It has a_e, not e_e." (G5U20 19, G4U9 charge "a_e, not o_e"). That line is also sent as `line` and is the first thing the lesson's Learn it again screen shows. G5U24 says "needless. It has l in the middle, not n."; the doubled-letter misses say "After ha, it has rml, not rrml." WS21's Remember "Before n or l, it is often ow." shows under sownd → **sound**, mound and pound (ou before n): the rule says the wrong answer is right. Fix: for `kind === 'spell'`, the line comes from the swap mk-ws made: "distance has **ance**, not ence." / "needless has **less** at the end, not ness." / "sound has **ou**, not ow."; the doubled one: "distance has one s." Never the silent-e line unless the level is a silent-e unit. WS21: Remember is the rule only where it is true for the word (ow at the end and in clown, howl, brown; ou in sound, mound, cloud), else no Remember line. Test: run missSay and remember on every spell item with both wrong gates. No "_e", no "in the middle, not" with a letter that is not the part, and no rule that names the wrong pile.
3. **Still passable by looks.**
   (a) 18 finds outside Level 1 where only the right gate has the asked letters: WS19 5 (eer: deer / dear / here), WS28 6 (le: little / but / lit; also the "one beat" finds: lit vs bubble / little, given away by length), WS22 3 (oy: toy / oil / coin), G4U9 3 (ar: spark / fort / torch), WS29 1. They stayed finds because the swap made a real word (spork, fart, warn) or no sort pile existed. Fix: make these spell gates with a different misspelling (sparck, forrt), or drop them. For WS28, the wrong gates are two-beat words without le (button, lemon).
   (b) **New: fits with an odd ending.** The wrong gates of a fit come from the other pile, so the right word is the only one with its ending: G5U20 19/19 (picks the one ance word among two ence words, or the other way round), G5U24 18/18, G5U19 21/22, G7U12 16/17, WS20 9/10, G8U10 11/14. "Pick the odd ending" passes every fit. Fix: in mk-ws.js give each fit one wrong gate from the answer's own pile (distance / importance / absence), so the ending never singles out the answer. Test: per level, no more than 40% of fits where the right gate's last 3-4 letters differ from both wrong gates and the wrong gates match each other.
4. **G5U20 practises its skill on only about 1 gate in 4** (Skill is the action 3). 31 reads are word reading (attendance / appearance / dependence), 20 are spellings, 19 are fits. Fix: in a level whose lesson has a choice part (ance/ence, less/ness, ar/or, oi/oy, ou/ow, ai/ay, eer/ear), at least half the level's own gates in a run are spell gates (or sorts with the part hidden), and its read gates differ only in the part where a non-word allows it. Test: in 5 G5U20 runs, at least 7 of its own gates ask ance or ence.

## SMALL
5. Learn it again is offered for any mistake on the lesson's level, including rhyme and fit mistakes (glance / glass); the lesson then teaches "ance at the end", which is not what he missed. Offer it only for spell, sort and find mistakes, or send the kind so the lesson can choose.
6. The lesson's Learn-it-again screen ("Look. ance at the end. appearance") does not teach the rule (ant → ance). That is the lesson side (F-LOOP / g5-words/ws20.js `reteachFor`), but the pair only teaches when it does.
7. The card shows "Remember: Ends in ant? Use ance ..." under performance, balance, substance, disturbance and appearance, which have no -ant word a boy knows. Add the lesson's line for these ("No ant word? Learn it by heart.") or leave out the Remember line.
8. Spell triples: the right spelling is always the "middle" one (each wrong gate differs from it in one place, and the two wrong gates differ from each other in two). Sometimes make the third gate wrong in both places (disstence), so this trick fails.
9. dependance and fulness are variant spellings in big dictionaries; use another misspelling.
10. Fit send-back: two different fit misses count as "the same mistake"; the card shows step 2 as Remember and step 1 below it (order backwards).
11. Rhyme send-back still uses "bag, wag" as its example in Grade 5 (rev1 MUST 3 asked for no off-topic example).
12. "Rebbi" (G5U20) and "rebbe" (G7U12): one spelling (rev1 SMALL 9, open).

## Score: not done. Correctness 1 (MUST 1); ingredient 10 at 3 (MUST 3, 4); ingredient 11 at 3 and Words 3 (MUST 2). Everything else is 4. Review 1's MUST 1 is fixed. Its MUST 2 and 3 are partly fixed.
