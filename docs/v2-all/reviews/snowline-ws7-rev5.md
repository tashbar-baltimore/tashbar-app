# Snowline as the game half of Word Study: fresh review 5 (seat WS7)

**Reviewer:** a fresh session that built none of Snowline, the Word Study lessons or reviews 1-4. 2026-12-21.
**Version:** `v2-all` at 325add9fd (holds 132dc6efc "review 4 MUSTs"). `mk-ws.js` re-run: `ws-bank.js` unchanged. Repo snowline files and half.js copied into the scratch build.

## What I did
- Bank in node: 149 levels (read 3418, fit 1878, sort 1540, rhyme 557, find 297, spell 86). Read all 86 spell items by hand.
- `spellMiss` (help.js) on all 172 (right, wrong) pairs, beside game.js `markDiff` (the lit letters on the send-back card); medoid check (edit distance).
- Read every G6U13 fit and 120 random fits from the other levels for a second right gate.
- Played (Playwright, muted, scale 1): G5U20 390x844 miss; G5U24 `&from=lesson` 1366x768 miss; G5U24 390x844 spell; WS21 (`?lv=WS21`) 1366 miss and 390 right. No page errors. Looked at 5 screenshots.

## Review 4 MUSTs: are they fixed?
- **MUST 1 (two-mistake spellings): fixed.** The third gate now differs only in the taught part (distance / distence / distince; sound / sownd / sawnd). All 172 lines name a taught part ("harmless has less, not lis."); no chunk lines left. No wrong spelling is a common English word.
- **MUST 2 (G6U13): fixed.** repetitive and positive fits are out. Left: "The team was _ and worked together." competitive is soft (SMALL).
- **But the lit letters do not match the line** (MUST 1 below), and the send-back card's rule talks about less/ness when his pick was lis.

## Table A: the 11 ingredients
| # | Ingredient | Score | Why (one line) |
|---|---|---|---|
| 1 | Story with a goal | 4 | Mark the line for the sleds; trail of 20 to the payoff. |
| 2 | Suspense | 4 | Mid-run twist and the race on the last stretch (held; not changed). |
| 3 | Movement | 4 | Carves, wipe-outs, Spin!/Flip!/Big air! tricks (seen at 390). |
| 4 | Painted graphics | 4 | Painted slope, pines, boards and skier; cards clean at 1366 and 390. |
| 5 | Feel | 4 | Commits on the pick; zoom and tricks; no lag, no errors in 5 runs. |
| 6 | A miss costs | 4 | Wipe-out, streak lost, gate comes back. |
| 7 | Something new | 4 | Twist, spell gates, new slopes. |
| 8 | Progress | 4 | Trail, stars, money jar (preview), comeback units. |
| 9 | Sound | 4 | Not measured (muted); held from earlier reviews. |
| 10 | Skill is the action | 4 | Every spell gate needs the taught part; right is the "middle" gate in 28 of 86 (was 54 of 78), all of G5U24 (SMALL 4). |
| 11 | It teaches | **3** | The line is true now, but the picture under it disagrees: "effortless has less, not lis." lights "es" (seen 1366); "crown has ow, not aw." lights "o" (seen 1366); every ance/ence card lights only "a" (seen 390). |

| Also | Score | Why |
|---|---|---|
| Correctness | **3** | G6U16 "Zeidy loves _ in the spring." gardening / beginning / **helping**: "Zeidy loves helping in the spring" is true. The other ~128 fits read right (soft ones in SMALL); all 86 spell items have one right gate. |
| Look | 4 | Send-back cards sit inside the screen at 1366 and 390 (Keep skiing at y 499/684). "Big air!" pops over the trail bar on the phone (SMALL 9). |
| Words | **3** | "The same mistake again." heads the card after two DIFFERENT fit misses (darkness for meaningless, cloud for howl, clerk for work: 3 of 3 miss runs): not true. Also sentences that start lower case ("ance and ence sound the same.", "ou and ow can say ..."). |
| Feel | 4 | A real ski run; spelling gates come often; misses are quick. |

## MUST (blocking)
1. **Lit letters must match the line (ingredient 11).** `game.js` `markDiff` lights the raw letter diff, `help.js` `spellMiss` names the whole taught part. Fix: when the line is "X has P, not Q.", light P in the word (the same `TP` search, `la.lastIndexOf(P)`); keep the raw diff only for "has one x" / "has xx". Test: for all 86 spell items x 2 picks, the `<mark>` text equals the P in the line (needl**ess** -> mark "less"; cr**ow**n -> "ow"; dist**ance** -> "ance").
2. **G6U16 second right gate (Correctness 3).** `v2/app/g6-words/ws16.js` fit "Zeidy loves ___ in the spring." (gardening): swap helping for a level word that cannot fit (limited, happened), or block it in `mk-ws.js` BLOCK. Test: read each G6U16 fit with each wrong gate; none makes a true sentence.
3. **"The same mistake again." only when it is the same mistake (Words 3; review 3 SMALL 7, review 4 SMALL 7, still open).** `game.js` miss handler (`HP.mistake`): a fit miss keys on the right word (or never counts toward the send-back), so two different sentences never open the send-back card. Test: miss two different fits in one run; no send-back card.

## SMALL
4. Medoid tell in G5U24 (19 items): needless / needness / needlis: the right one shares "l" with lis and "ess" with ness. Use a third that shares nothing with the right part (needlus / neednus pattern alternated) or alternate which suffix the third copies. Also fullless / stillless: three l's in a row give the item away by looks.
5. After a pick of the THIRD spelling (lis, nis, ince, aw, ur, er, ey, ae, oe, ere) the card adds the level rule about the two taught parts ("Less means without. Ness means being."; "ou and ow can say the same sound.") though he did not choose the other taught part. Add the rule only when his pick is the other taught part.
6. WS19 rule "Does it have two e's?" also matches the third gate (cheres, jere have two e's). Say "two e's side by side".
7. Learn it again still offered on a doubled-letter slip (WS28 "little has tt.") (review 4 SMALL 5, open): offer it only for ", not " lines.
8. `missSay` still says the word twice: "crown. crown has ow, not aw." (review 4 SMALL 9); spell send-back steps still "Say the word slowly. Look at each gate." on ance/ence, which sound the same (review 4 SMALL 8).
9. Phone: "Big air!" trick banner covers the trail bar for a moment (390).
10. Soft fits: G6U13 "The team was _ and worked together." (competitive); G1U9B "Put the cups on the _." (train); G6U16 "We _ Bubby and Zeidy on Sunday." (painted); G5U25 "Learning takes _." (correction); G1U2 "Ima has a _." (win, open); G5U9 n't fits (review 4 SMALL 4, open).
11. Rhyme card "crater and later end the same: er." names less than the rhyme part (ater), against its own rule line ("from the vowel on").
12. Plain words: "Ness means being." and "Picture the word you know." do not say what to do; e.g. "ness makes a thing word: sad, sadness." / "Think of how the word looks."

## Score: not done. Ingredient 11 at 3 (MUST 1), Correctness 3 (MUST 2), Words 3 (MUST 3). Both review 4 MUSTs are fixed; everything else 4.
