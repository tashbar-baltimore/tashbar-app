# Word Study Levels 6-8 (seat 1L3)

Seat row: `docs/v2-all/program/LANES.md`, 1L3. Folders: `v2/app/g6-words/`, `g7-words/`, `g8-words/` (only this seat writes there).

## What it is
Before 2026-12-18 each of Levels 6, 7 and 8 had one placeholder row in `program.json` ("to build in her style").
Her Words books stop at Level 5 (the strand map, `khaver-core/sources/canva.md` section 3: "Words Levels 1-5").
So Levels 6-8 go on in the **Level 5 Words Book unit shape**: one unit = one skill, about 16-20 words in 3-4 groups,
her screens (opening pair, warm-up, watch me, sort, Who's right?, rhyme, the ladder, the note to fix, What went wrong?,
mixed review, the spelling test), built with the same maker (`v2/app/g2-words/ws-unit.js`). Model: Level 5 Unit 26 (Latin roots).

## The skill list (decided 2026-12-18, session_01GJ5WbCAfRFnz2BixMvLqgp; in `program.json`)
Never repeats a Level 4-5 unit (Level 5 had un/dis/non/re, pre/dis/mis/in, ance/ence, less/ness, ion, uni/bi/tri/cent, able/ible, port/spect/tract/miss).
- **Level 6 (16): roots, prefixes, suffixes.** tele/phon/graph/scope; bio/geo/logy/meter; dict/scrib/script; rupt/struct; vis/vid/aud; ject/duct/duce; vert/vers/pend; in/im/il/ir (not); anti/inter/super/semi; con/com/col/cor; ous/ious/eous; ant/ent; ive/ative; ment/ity; drop the e or keep it; double the last letter or not.
- **Level 7 (14): roots, word families, often mixed-up words.** spir/flect/fract; ced/cede/ceed/cess; voc/voke/cap/cept; chron/auto/micro/photo; therm/hydr/path; a silent letter you can hear (sign, signal); the vowel changes (compete, competition); the quiet vowel found in a family word; affect/effect, accept/except; than/then, lose/loose, quiet/quite; advice/advise, breath/breathe; tion/sion/cian; ad becomes ac/af/al/an/ap/at; mono/poly/multi/kilo/milli.
- **Level 8 (12): academic words and the rules review.** ten/tain/ver; grad/gress/sequ/secu; phys/astr/cycl; words in directions (analyze, evaluate, evidence, summarize); (compare, contrast, cause, consequence); words from French (que, ette, ch = sh); words from Greek (ph, ch = k, y = i); silent letters in families (column, columnist); ary/ery/ory; ant/ance/ent/ence families; words people often misspell; the suffix rules review.

Why this order: roots first (Level 5 ended on Latin roots), then prefixes that change to match (in/im/il/ir; con/com), then suffixes, then the suffix rules; Level 7 moves from parts to families (how a related word shows the silent or quiet letter) and the mixed-up pairs; Level 8 is the words he meets in every test direction and a review of every rule.

## HANDOFF (2026-12-18, session_01GJ5WbCAfRFnz2BixMvLqgp)
- **Done:** seat claimed (0968190); skill list in `program.json` (U4 renamed to rupt, struct and mot so every sort has 3 piles: a 2-pile sort is a 2-choice question, RULES 12); Level 6 units 1-5 built (`v2/app/g6-words/ws1-ws5`), in the play test list, `whocheck.js`, the review page `/all/`. Maker: `cfg.perLevel` (Levels 6-8 use 5, ladder 15).
- **Checks run:** play test 0 fails at 1366 and 390 with misses (all 5); `tworight.js` 0; `whocheck.js` Level 6 Chaim, Avi, Dovid, Naftali, Eli (no window); `focus.py` nothing for g6; audit: all rules but the independent review; count 462 -> 462; g5-words/ws26 and g2-words/ws5 still play after the maker change. Looked at every ws1 screen at 1366 and 390 (sorts hide the root and its ending, so cards like tele? must be heard).
- **Fresh helper read (not the review):** no wrong answers; fixed: ws4 oops line said 'tion' (now 'ion'), ws4 rupture clue could fit erupt, ws3 teach line about b to p, ws2 near-rhymes biome/geode.
- **WS-G6-A PASSED** (3L4, `reviews/g6-words-a-3l4.json`, all 4, 0 wrong); its 3 small notes fixed (ws5 tap 'spelled with vis/vid', Zeidy, biome 'bio + me'); audit: ws1-5 meet every rule; CHANGES lines written. Also reviewed for others while waiting: YARD-CS3-FIX2, GAME7-1, SW-9 (passed 06:56), MARKET-1 (needs work small, 07:00).
- **Waits on:** Snowline levels for Level 6 (Coming soon until then; game seat 1G).
- **06:48: WS-G6-B (units 6-10) built and asked for review** (play 0 fails both sizes, tworight 0, whocheck clean, a helper read fixed 3 two-right points: inpatient is a real word, immature/reject sentences fit two words). Review gate: while it waits, review others' batches.
- **14:48: WS-G6-C PASSED** (REV3, `reviews/ws-g6-c-rev3.json`, all 4, 0 wrong); notes fixed (ws14 Rebbi, ws14 rhyme ship/chip/trip); ws12/ws15 cards that read as another word are fine with their 🔊 (reviewer). Audit ws11-15 ok (493 of 512). Exact next step: build unit 16 (double the last letter or not: hop/hopping, begin/beginning, open/opening, visit/visited), then Level 7 units 1-5 as WS-G7-A.
- **Unit 16 built** (`ws16`: piles double it / loud first: add / like jump, rain: add; every card hides the last consonant(s) and the ending, so piles look alike); play 0 fails at 1366 and 390, tworight 0, whocheck Dovid. Exact next step: Level 7 units 1-4 (`v2/app/g7-words/`: spir/flect/fract; ced/cede/ceed/cess; voc/voke/cap/cept; chron/auto/micro/photo), then ask unit 16 + Level 7 units 1-4 together as WS-G67-A. Who's right for L7 1-4: Chaim, Eli, Avi, Naftali (after ws16 Dovid).
- **14:20: WS-G6-C (units 11-15) built** (`v2/app/g6-words/ws11-ws15`; program.json lessons, play test list, `/all/`); tworight 0; whocheck Dovid, Chaim, Eli, Avi, Naftali (the earlier planned order would put Chaim twice in 5: corrected). Helper read fixes done (rule-true lists; rhymes simpler); play test 0 fails at 1366 and 390; tworight 0; audit: only the review missing (485 of 509). 14:01: WS-G6-C asked for review. Exact next step: while it waits, review others' batches (review gate); when it comes back, fix every point, then CHANGES lines; then unit 16 (double the last letter or not) and Level 7.
- **13:45: WS-G6-B PASSED** (REV3, `reviews/ws-g6-b-rev3.json`, 0 wrong, two 3s); 4 notes fixed (ws7 blanks keep ?ical/?ion/?ulum, ws9 title 'Four prefixes, four meanings.' and 'Where roads cross.', ws10 hook card 2 'compare' matches the picture); play ws7/9/10 0 fails, tworight 0, audit ws6-10 ok (482 of 499). Exact next step: build WS-G6-C (units 11-15) from the word lists below.
- **07:02: WS-G6-B claimed by REV3** (session_018i8rBvUyK3ggNF77eCW9yY); no other review open.
- **Exact next step:** when WS-G6-B comes back, fix every point; then WS-G6-C, units 11-15 (ous/ious/eous; ant/ent; ive/ative; ment/ity; drop or keep the e). Who's right? right for 11-15: Chaim, Naftali, Dovid, Eli, Avi.
- **Old next step (done):** build WS-G6-B, units 6-10 (ject/duct/duce; vert/vers/pend; in/im/il/ir; anti/inter/super/semi; con/com/col/cor).
- **Who's right? for units 6-10:** right in order Dovid, Chaim, Eli, Avi, Naftali (no face twice in any 5 in a row).
- **Rules read at:** RULES/PROMPT-V6/MISTAKES as of b32e273.

## WS-G6-C word lists (prepared 07:05 while WS-G6-B waits; check each word against the rule and a second right pile before building)
Three piles in every sort (RULES 12). The blank hides the ending, so each card must be heard.
- **U11 ous / ious / eous:** ous famous, nervous, dangerous, enormous, generous, joyous; ious curious, furious, delicious, various, serious, previous; eous gorgeous, courageous, outrageous, advantageous, hideous, spontaneous. Point: soft g keeps its e (courage + ous).
- **U12 ant / ent / ient:** ant important, distant, elegant, pleasant, vacant, tolerant; ent different, absent, excellent, confident, independent, urgent; ient patient, ancient, efficient, convenient, ingredient, sufficient.
- **U13 ive / ative / itive:** ive active, massive, expensive, attractive, protective, effective; ative talkative, imaginative, informative, cooperative, decorative, representative; itive positive, sensitive, competitive, repetitive, definitive, additive. (Never 'creative' as a card: it fits ive and ative.)
- **U14 ment / ity / ship:** ment equipment, agreement, excitement, payment, movement, argument; ity ability, activity, reality, electricity, curiosity, generosity; ship friendship, leadership, hardship, ownership, membership, citizenship.
- **U15 drop the e / keep the e / keep it after soft c or g:** drop hoping, making, usable, writing, caring, closing; keep hopeful, careful, movement, useless, lovely, statement; soft keeps noticeable, manageable, changeable, peaceable, courageous, outrageous.
- Who's right? right in order (as built, by the 5-in-a-row rule): Dovid, Chaim, Eli, Avi, Naftali. Built with changes: U12 ent has present for independent (Unit 7 word); U13 itive drops definitive and additive (rare); U14 keeps the list; U15 uses different stems in each pile (making, careful, basement, safety) so no two cards look alike.
