# Snowline as the game half of Word Study: fresh review 6 (seat WS7)

**Reviewer:** a fresh session that built none of Snowline, the Word Study lessons or reviews 1-5. 2026-12-21.
**Version:** `v2-all` at 88e677eae (holds 93cb48452 "review 5 MUSTs"). Repo snowline files and half.js copied into the scratch build.

## What I did
- Bank in node: `markDiff` (game.js) beside `remember`/`spellMiss` (help.js) for all 86 spell items x 2 picks (172), and for every read pick whose line has "has P, not Q" (1794 lines).
- `HP.mistake` keys grouped per level for every spell and read pick; the game.js miss handler read for fit/rhyme.
- Read all 16 G6U16 fits and 134 random fits from Levels 2-8 (seeded) with each wrong gate.
- Played (Playwright, muted, scale 1): WS21 390x844 miss (3 send-backs); G5U20 1366x768 miss twice (one run logging `R.mist` after every gate); G5U20 390 spell; WS21 1366 right. No page errors. Looked at 5 screenshots.

## Review 5 MUSTs: are they fixed?
- **MUST 1 (lit part = the line): fixed for spelling.** 172 of 172: 164 "X has P, not Q." lines light exactly P (grow[ow]l, import[ance], full[ness]); the 8 WS28 "little has tt." lines light one letter of the pair. Seen at 390 (gr[ow]l) and 1366 (import[ance]).
- **But the fix broke some read cards** (SMALL 1): `lastIndexOf(P)` lights the last P in the word, while read lines say "After X, it has P". 120 of 6836 read picks light the wrong letter: "After s, it has o, not t" lights some[o]ne; competiti[o]n, sand[a]l, separat[e], rhyt[h]m.
- **MUST 2 (G6U16): fixed.** gardening fit is out; no G6U16 fit has a second true answer (two soft ones, SMALL 6).
- **MUST 3 (same mistake): fixed.** Fit and rhyme misses never count (game.js line 386). Logged run G5U20: send-backs came only on glance twice, "e for a" twice (substence, importence), "re-" twice; the fit miss ("Potatoes have a lot of starch.") opened none.

## Table A: the 11 ingredients
| # | Ingredient | Score | Why (one line) |
|---|---|---|---|
| 1 | Story with a goal | 4 | Mark the line for the sleds; trail of 20 to the payoff. |
| 2 | Suspense | 4 | Mid-run twist and the race on the last stretch (held). |
| 3 | Movement | 4 | Carves, wipe-outs, Flip! over the rock (seen 1366). |
| 4 | Painted graphics | 4 | Painted slope, pines, rocks, boards, skier; cards clean at 1366 and 390. |
| 5 | Feel | 4 | Commits on the pick; zoom and tricks; no lag, no errors in 5 runs. |
| 6 | A miss costs | 4 | Wipe-out, streak lost, gate comes back. |
| 7 | Something new | 4 | Twist, rock steering, spell gates, new slopes. |
| 8 | Progress | 4 | Trail, stars, money jar (preview), comeback units. |
| 9 | Sound | 4 | Not measured (muted); held from earlier reviews. |
| 10 | Skill is the action | 4 | Every spell gate needs the taught part; medoid tell in G5U24 still open (SMALL 3). |
| 11 | It teaches | 4 | Line and lit part agree on every spelling card; the send-back comes only for a real repeat. Held from 5 by SMALL 1-2, 4. |

| Also | Score | Why |
|---|---|---|
| Correctness | 4 | 150 fits read, no hard second answer; all 86 spell items one right gate. Soft ones in SMALL 6. |
| Look | 4 | Send-back card inside the screen (390: Keep skiing bottom 541 of 844; 1366: 531 of 768). |
| Words | 4 | The "same mistake" header is now true every time. Lower-case starts and two vague lines remain (SMALL 5). |
| Feel | 4 | A real ski run; spelling gates come often; misses are quick. |

## MUST (blocking)
None.

## SMALL
1. **Regression from MUST 1, fix first:** `game.js` `markDiff`: when the line starts "After X, it has P", light at index X.length (if `lr.substr(X.length, P.length) === P`), else `lastIndexOf`. Test: every read pick with an "After" line lights at X.length (0 of 120 wrong).
2. The send-back fires only at exactly 2 (`R.mist[mk] === 2`): "e for a" reached 4 in one run with no second send-back. Send back again at 4 (or every 2nd).
3. Medoid tell G5U24 (needless / needness / needlis; fullless) and WS19 "two e's" rule matching cheres/jere (review 5 SMALL 4, 6, open).
4. Some keys miss real repeats or name a different part from the line: WS19 eer/ear keys on the word (jear then chears is the same slip, no send-back); read keys by pile while the line says something else (G4U27 guest/great keyed "-est", line "After g, it has ue, not r"; G8U12 happiness/hoping keyed "-ness").
5. Words (review 5 SMALL 5, 8, 12, open): "Substance. substance has ..." says the word twice and starts lower case; "ou and ow can say ...", "ance and ence sound the same." start lower case; "Say the word slowly." on ance/ence and ou/ow, which sound the same; "Picture the word you know." and "Ness means being." do not say what to do; the less/ness rule follows a "nis" pick.
6. Soft fits: G6U16 "It _ all day." (happened), "We _ the house for Shabbos." (planned); G5U23 "Speak clearly so they don't _." (disconnect); G8U2 "The chart shows our _ in reading." (regress); G5U25 "Learning takes _." (correction, open).
7. Learn it again still offered on a doubled-letter slip (WS28 "little has tt."): offer it only for ", not " lines (open).

## Score: done for this seat. Every ingredient 4; Correctness, Look, Words, Feel 4. All three review 5 MUSTs fixed; SMALL 1 is a regression the MUST 1 fix brought in, fix it next.
