# LOOK-WSA3 handoff (session_016N866v3ik5YqgWqd6mGXun, 2026-12-23)

| Field | Value |
|---|---|
| Seat | LOOK-WSA3 (MONDAY section 4) |
| Work branch | `claude/intelligent-tesla-8jm60o` |
| Ask | Third fresh look, teaching gate and `look.js add` for g4-words/ws20 and g5-words/ws5 (fixed again by POOL-LOOK-WSA's second look) |

## Found first
The second look's fixes (`claude/keen-gauss-dv5cq8` 3f987409a) were never merged into `claude/v2-all`; v2-all still served the old cards. Merged them (looks.json unioned, generated files regenerated).

## Results (emulated Chromium, local build; the board link is not reachable from this session; not a Chromebook)
- **g4-words/ws20: PASS, look recorded** at 229f776ec. Robot to Done at 1366 (3 stars) and 390 with misses (check 4 of 6, Look again with say-it-slowly models, set B 6 of 6), FAILS 0; every screen viewed. Cough's /awf/ is now said on the fought card before the Together cough.
- **g5-words/ws5: FIXED, needs a fresh look (not me).** The ear card and the or-after-w card share one word pile (word, work, learning, yearns) and named no Together word, so the engine drew at random: the run asked **word** right after the *ear* model (or-after-w not yet shown) and **learning** after the *word* model. Fix: `we: { w: 'yearns' }` on the ear card, `we: { w: 'work' }` on the or card. Replayed both sizes FAILS 0; rules audit meets.

## Same gap elsewhere (scan, not fixed here)
`ws-unit.js` (LEAN path) picks the Together word at random from the pile of the Watch me word when the card has no `we.w`. Where one pile holds two or more spellings (blank `a|b`), the coached try can land on a spelling taught later, never modeled, or not the one just shown. Scan script idea: for each teach card with no `we.w` in a pile whose blank has top-level `|`, list pile words that do not contain the card's own spelling. 76 cards flagged (about 30 are simple blanks: e.g. g2 ws15 few, g2 ws19 clear/here, g3 ws4 spy/tied, g4 ws18 stew, g4 ws19 destroy, g5 ws1-ws4, g5 ws6, g7 ws1 ws14, g8 ws12). Fix is per lesson (`we.w` on the card), not the shared engine (an engine change makes all 179 Word Study looks stale). Open as seat WS-WE-PICK.

## Next step
A session that fixed none of them: look at g5-words/ws5 (1366 and 390), then `look.js add`.
