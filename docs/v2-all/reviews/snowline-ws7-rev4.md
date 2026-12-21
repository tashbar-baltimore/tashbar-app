# Snowline as the game half of Word Study: fresh review 4 (seat WS7)

**Reviewer:** a fresh session that built none of Snowline, the Word Study lessons or reviews 1-3. 2026-12-21.
**Version:** `v2-all` at e91ce8491 (holds 103d38af2 "review 3 MUSTs"). `mk-ws.js` re-run: `ws-bank.js` unchanged (current). Repo snowline files and half.js copied into the scratch build.

## What I did
- Bank in node: 149 levels (read 3429, fit 1880, sort 1540, rhyme 557, find 297, spell 78).
- Read by hand every fit of G5U19, G5U20, G5U24, G6U11, G6U13, G6U14, G7U12, G8U3, G8U9, G8U10 (about 145) and 115 random fits from the other levels. Read all 78 spell items.
- Checks: a/an give-aways (0 left); odd ending per level; right spelling = the "middle" one (edit distance); finds and reads by length.
- `pickRun` read line by line (RUN 20, REVIEW 4): G5U20 and G5U24 (n=20, 24) get 6 review gates and 14 own gates, of which exactly 8 are spell gates in every run (19 and 18 spell items, so `nS = max(8, 7) = 8`). Also with 3 units due back (nRev stays 6).
- `spellMiss` (help.js) and `SNOWHELP.missSay` on all 156 (right, wrong) spell pairs.
- Played (Playwright, speech muted, scale 1): G5U20 390x844 miss mode, G5U20 `&from=lesson` 1366x768 miss mode, G5U24 390x844 spell mode. No page errors. Looked at the send-back cards and a spell gate.

## Review 3 MUSTs: are they fixed?
- **MUST 1 (two right gates): fixed.** piano/physician, hiker/rancher, laboratory/library and the soft ones are gone. One new one found (MUST 2 below).
- **MUST 2 (fulness): fixed.** No wrong spelling in the bank is a real word (fulness, stilness, harn, stear gone).
- **MUST 3 (run quota): fixed.** 8 of 14 own gates ask ance/ence (G5U20) or less/ness (G5U24) in every run, by the code, not by chance.
- **MUST 4 (looks): fixed.** WS28 finds are now le spelling gates; no fit where a/an leaves one gate.
- **MUST 5 (guard): fixed.** "guard"-type lines now say "charge has ar, not or."
- **But the SMALL 9 fix broke the miss lines.** The third spelling is now sometimes built on the swap, so it has TWO mistakes (disstence, harrmness). `spellMiss` only knows one difference, so it names a chunk that is not a part (MUST 1).

## Table A: the 11 ingredients
| # | Ingredient | Score | Why (one line) |
|---|---|---|---|
| 1 | Story with a goal | 4 | Mark the line for the sleds; trail of 20 to the payoff. |
| 2 | Suspense | 4 | Mid-run twist, the supply sled races him on the last stretch. |
| 3 | Movement | 4 | Skier carves and wipes out; snow, coin grab, "Grab!" (seen). |
| 4 | Painted graphics | 4 | Painted slope, pines, boards and Reb Nosson; cards clean at 1366 and 390. |
| 5 | Feel | 4 | Commits on the pick; no lag, no page errors in 3 runs. |
| 6 | A miss costs | 4 | Wipe-out, streak lost, gate comes back. |
| 7 | Something new | 4 | Twist, spell gates, new slopes. |
| 8 | Progress | 4 | Trail, stars, money jar (preview), comeback units. |
| 9 | Sound | 4 | Not measured (muted); held from earlier reviews. |
| 10 | Skill is the action | 4 | Quota holds (8 of 14 every run); a/an and WS28 give-aways gone. Left: absurd third gates (SMALL 3), G5U9 (SMALL 4). |
| 11 | It teaches | **3** | 16 of 156 spell miss lines are false: "distance has ta, not ste." (seen on the 1366 card, with "ta" lit in the word), then the ance/ence rule. |

| Also | Score | Why |
|---|---|---|
| Correctness | **3** | G6U13 "The long song was very _." repetitive / cooperative / **creative**: a long song can truly be creative. Soft: G6U13 "Stay _ and try again." (active). The other ~258 fits read right; all 78 spell items have one right gate, no wrong spelling is a real word. |
| Look | 4 | Miss card, send-back card, Learn it again sit inside the card at 1366 and 390. Phone card: "has ance" but only "a" is lit (SMALL 6). |
| Words | **1** | Lines a boy cannot follow: "distance has ta, not ste.", "absence has se, not bsa.", "hopeless has el, not pen.", "forgiveness has given, not rgivel." (rule: one such line scores 1). |
| Feel | 4 | A real ski run; the spelling choice comes often now; misses are quick. |

## MUST (blocking)
1. **Miss lines on two-mistake spellings (Words 1, ingredient 11).** `help.js` `spellMiss` on these 16 (right, his pick) pairs: distance/disstence, brilliance/brilience, radiance/raddience, resistance/ressistence, attendance/atendence, absence/abbsance, persistence/perrsistance (G5U20); harmless/harrmness, hopeless/hoppeness, effortless/efortness, motionless/mottionness, darkness/darrkless, foolishness/foollishless, forgiveness/forrgiveless, fierceness/fierrceless (G5U24); explain/exxplayn (WS29). Fix (either): (a) in `mk-ws.js` `spellOf`, build the third gate with ONE change only (never v3 on the swap, the `v4` branch), and break the "middle" tell another way (SMALL 3); or (b) teach `spellMiss` two differences: "distance has one s, and ance, not ence." Test: every spellMiss line names only ar/or, ou/ow, oi/oy, ai/ay, eer/ear, le/el, ance/ence, less/ness, "one x" or "xx"; and the lit part of the word matches the line.
2. **G6U13 second right gate (Correctness 3).** `v2/app/g6-words/ws13.js` (then `mk-ws.js`): "The long song was very _." swap creative for a word that cannot fit (expensive, protective); "Stay _ and try again." swap active for expensive. Test: read each G6U13 fit with each wrong gate; none makes a true sentence.

## SMALL
3. Third gates still give the item away by looks: absurd doubles (chheers, cllear, sppear, iggnorance, subbstance, immportance) and a doubled LAST letter, which the handoff says is gone but is not (cloudd, shoutt, soill, oill, coinn, rainn, trainn, carpett, torcch). The right spelling is the "middle" one in 54 of 78 items (all of WS19, WS21, WS22, G4U9; 6 of 7 WS29).
4. G5U9: 11 of 20 n't fits still have he'd/she'd/we'll as both wrong gates, with "(does not)" after the sentence: pick the one with n't (review 3 SMALL 11, open). Also odd ending over 40% in G4U17 6/12, G8U4 5/10, WS21 4/9.
5. Learn it again (to the ance/ence teaching) is offered for "ignorance has one g." (seen): a doubled-letter slip, not the lesson's choice. Offer it only when the line is "has ance, not ence".
6. Phone card: "hesitance has ance, not ence." lights only "a" in the word; light the whole "ance".
7. Two different fit misses (dependence for appearance after another fit miss) still open "The same mistake again" (review 3 SMALL 7, open).
8. Spell send-back steps still "Say the word slowly. Look at each gate." on ance/ence, where both sound the same (review 3 SMALL 8, open).
9. `missSay` starts with the word then repeats it: "cheers. cheers has eer, not ear."
10. Soft fits: G5U20 "Rebbi spoke about the _ of davening." (absence), G5U24 "The well looked _." (motionless), G6U14 "His _ made him ask questions." (hardship), G1U2 "Ima has a _." (win).

## Score: not done. Words 1 and ingredient 11 at 3 (MUST 1: a new break from the SMALL 9 fix); Correctness 3 (MUST 2). All five review 3 MUSTs are fixed; everything else 4.
