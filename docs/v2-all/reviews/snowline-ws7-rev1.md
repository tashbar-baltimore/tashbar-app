# Snowline as the game half of Word Study: fresh review 1 (seat WS7)

**Reviewer:** a fresh session that built none of Snowline or the Word Study lessons. 2026-12-21.
**Version:** `claude/v2-all` at **91e2d35d1** (the builder pushed while I worked: the G6 and G7 runs below were on 938a37df3; the bank for the 5 levels is the same in both, checked item by item).
**Checks:** `node docs/v2-all/program/game-mistakes.js snowline` -> `snowline: 149 levels, 7888 items: clean`.

## What I played
Built 2.0 into my scratch folder, Playwright, speech muted, screenshots at scale 1 (all looked at).
- **G6U8** (g6-words/ws8) at 1366, 22 gates, 1 miss made twice on purpose -> the send-back card; then a second run with two units marked 15 and 29 days ago -> "From 4 weeks ago" (G6U3, 2 gates) and "From 2 weeks ago" (G6U1, 2 gates), as written.
- **G7U12** (g7-words/ws12) at **390x844**, 23 gates, 1 miss twice -> send-back card; won with 3 stars, end card checked.
- **G4U1** (g4-words/ws1) at 1366, real speed: 10 right in a row vs 10 wrong in a row (wrong-on-purpose test).
- **G5U20** (g5-words/ws20) at 1366, 14 gates, 1 miss twice -> send-back card.
- **G2 WS7** (g2-words/ws7) at **390x844**, 45 gates of **random tapping** (the G6 test J4 left open).
- **Lesson -> game:** opened `/g6-words/ws8.html`, opened its game the lesson's way (`HALF.open(PV.half(), fin)`), made the same mistake twice, tapped **Back to the lesson**.
- Read every item of the 5 levels: **319 items** (all fit, sort and rhyme items of G6U8 and G7U12), against each lesson's `wsM.js`.

**Wrong-on-purpose (ingredient 6): passes.** 10 right: 80 s, trail 10 of 20, 10 in a row, tuck, a ramp, a painted rock to steer round, $2.00 preview. 10 wrong: 77 s for only 6 gates (each miss: a wipe-out, a one-line card, the gate back), trail 0 of 20, $0.00, quiet, and 3 send-back cards that stop the slope.
**Random tapping (G6): passes.** 45 random taps: about 1 in 3 right, 5 send-back cards, trail far from 17 of 20; a run cannot be passed this way (17 of 20 needed).

## Table A: the 11 ingredients
| # | Ingredient | Score | Why (one line) |
|---|---|---|---|
| 1 | Story with a goal | 4 | Mark the line to Pinewood Hollow for the sleds; payoff card "The Ridge is marked. The sleds climb on!" |
| 2 | Suspense | 4 | The supply sled to catch, the final stretch race, slope challenges ("Beat the sled in the final stretch"). |
| 3 | Movement | 4 | Skier carves, sled and horses alongside, snow, lanterns; guide on the slope. |
| 4 | Painted graphics | 4 | Painted pines, skier, guide, sled; obstacles now painted rocks half sunk in a drift (seen, G4 run) as well as mounds. |
| 5 | Feel | 4 | Instant commit, zoom and tricks on fast right gates, tuck at 5 in a row, ramp every 3rd. |
| 6 | A miss costs | 4 | Wrong-on-purpose passes (above). |
| 7 | Something new | 4 | Mid-run twist (crystal, whiteout, rush), new slopes with their own challenge. |
| 8 | Progress | 4 | Trail of 20, stars, money jar (preview), comeback units marked; end card with stars. |
| 9 | Sound | 4 | Not measured this time (speech muted); held from REV3 (recorded music and sounds). |
| 10 | Skill is the action | 4 | Every gate is a word study answer; G6/G7 sorts hide the part so he must use the rule. |
| 11 | **It teaches** | **3** | Send-back and comeback work in the game, but **Back to the lesson ends the lesson instead of teaching** (MUST 1), **G5U20 never asks ance or ence** (MUST 2), and the send-back example is often about another sound (MUST 3). |

## Table B: the 5 lesson -> level pairs
| Pair | Feel | Pair | Why |
|---|---|---|---|
| g2-words/ws7 -> WS7 | 4 | 4 | Same 10 words, same sentences; "Which word has long u?" needs the silent-e rule. Hard words for Grade 2: "A mule can **tote** a big load", "Heat can **fuse** two bits of tin". |
| g4-words/ws1 -> G4U1 | 4 | 4 | Same 20 words; sorts hide the vowel (b___nd, sh___lf); gym, build, wealth in. The tricky spellings (y, ui, ea) are heard, never chosen in a spelling. |
| g5-words/ws20 -> G5U20 | 4 | **2** | Same 20 words, but no gate asks ance or ence: 20 finds "Which word has ance at the end?" over whole words (seen by looks), reads have gates that differ at the start (attendance/appearance/dependence). The lesson's rule (ant -> ance, ent -> ence) is not the level's rule ("Look at the last four letters"). |
| g6-words/ws8 -> G6U8 | 4 | 5 | Same 16 words, same sentences; "___logical: Sort by the first part" needs the rule (il before l). |
| g7-words/ws12 -> G7U12 | 4 | 5 | Same 17 words; "deci___: Sort by the ending" needs shun/zhun/person. |

| Also | Score | Why |
|---|---|---|
| Correctness | 4 | 319 items read: **0 wrong keys, 0 sure second right gates.** Two soft ones: G6U8 "The baby bird was still _ and could not fly yet." (inactive almost fits); G7U12 "The new rules caused _." (action almost fits). |
| Look | 4 | 1366 and 390 clean; send-back card fits the phone with both buttons; giant gate boards poke out behind the card at 1366 (fine). |
| Words | 3 | Card lines are plain; but the send-back example teaches another thing (MUST 3), and the G6 slope intro says "Into the pines! Listen to every sound." over a prefix unit. |

## MUST (each breaks a rule or keeps a score under 4)
1. **"Back to the lesson" on the send-back card finishes the lesson.** Snowline posts `{type:'half-teach'}`, which nothing in `games/half.js` or `stage/pv.js` listens for, then after 0.6 s posts `'half-done'`. half.js closes the game and runs the lesson's `fin`: Play is marked done and the lesson ends with stars. Seen: g6-words/ws8, after the tap `fin` ran, `PV.reteachFor` was never called, the game was gone. The shared send-back is already built: half.js listens for `{half:'reteach', mistake, skill, line}`, the lesson teaches (`PV.reteachFor`), then sends `{half:'resume'}` (or `{half:'resume', none:true}`).
   - Fix: on Back to the lesson post `{half:'reteach', mistake: mk, skill, line: rem}`; on `{half:'resume'}` unpause and ski on; on `none:true` stay on the card. Never `'half-done'` from this button. When the mistake is on a review gate from another unit (G6U6 "product" inside G6U8), the open lesson did not teach it: show only Keep skiing, or say which unit.
   - Test: in a lesson, same mistake twice + Back to the lesson -> the lesson shows "Learn it again", `fin` not called, the game resumes after.
2. **Some levels can be passed by looks; G5U20 never practises its skill.** 104 find items in 13 levels ask for a letter part that is printed in only one gate (G5U20 20, G5U24 20, G4U9 12, WS22 11, WS21 10, WS29 8, WS28 6, G1U8 5, WS19 4, G1U7 3...). For a choice unit (ance/ence, less/ness, ar/or, oi/oy) this is spotting, not the skill. Same class: the G5U19 review "boundary: Sort by the vowel team" shows the whole word with ou in it.
   - Fix: in a unit whose lesson group has `blank` (G5U20 has `ance$`/`ence$`), build sort items with the part hidden, as G6U8 and G7U12 do ("distan___": ance / ence; "absen___"), and make the level rule the lesson's own line ("If the word you know ends in ant, use ance..."). Read gates for these units should differ only in the part (attendance / attendence). Keep the visible-part finds only where finding the letters is the skill (Level 1-2 first teams).
   - Test: in G5U20, G5U24, G4U9, no item whose right gate is the only one with the asked letters.
3. **The send-back example teaches another thing.** "ship: sh, i, p." under sun/fun (Grade 2) and blot/flat (Grade 4); "re + ject: reject" under product/produce; "al · though: although" under boundary (ou); "Short u: cub." under a whale is huge (long u). The highlight under sun marks the u, though the mistake was s for f. At the one moment the game teaches, the example must be the same part.
   - Fix: the example only from the mistake's own key (the part, the pile, the swapped sound, or the word itself, e.g. "sun: s, u, n. It starts with s."), else none; highlight the letters that differ.

## SMALL
4. Slope intro lines are per slope, not per unit: G6U8 (prefixes) opens "Listen to every sound." A one-line unit goal ("Ski the gates: in, im, il or ir?") would tie the run to the lesson.
5. G2 WS7 words: "tote", "fuse two bits of tin" are grown-up for Grade 2 (lesson's own sentences: change them there too).
6. Send-back card on a 390 phone is 9 lines for a Grade 2 boy (pair, letters, Remember, 3 steps, example, 2 buttons). The pair, one Remember line and Keep skiing would do.
7. The two soft second-right fits (Correctness row): give "inactive" and "action" a gate that cannot fit.
8. A send-back fired by a fit item (grim for sum) shows "One vowel with a letter on each side is often short: flat." The rule of a meaning miss is the sentence, not the vowel.
9. "Rebbi" in G5U20 sentences and "rebbe" in G7U12: one spelling.

## Score: not done. 11 at 3 (MUST 1-3); Words 3 (MUST 3); G5U20 pair 2 (MUST 2). Everything else 4 or more.
