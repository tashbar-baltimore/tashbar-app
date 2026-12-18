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

## HANDOFF
- **Done:** seat claimed (0968190); the skill list in `program.json` + `mk.py`.
- **Exact next step:** Level 6 batch A = units 1-5 (`v2/app/g6-words/ws1..ws5`), each a WSU data file like `g5-words/ws26.js`; then the checks of PROMPT-V6 section 4 (`tworight.js`, `whocheck.js`, `focus.py`, play at 1366 and 390), a fresh-eye helper review, then a line in the review queue (WS-G6-A).
- **Who's right? rotation (MISTAKES 85, 98, 99):** batch A right boys in order: Chaim, Avi, Dovid, Naftali(=c speller elsewhere), Eli; each person keeps his picture.
- **Waits on:** nothing yet. Pictures: word pictures only where the library has one (PIC map in the maker, or `cfg.pics`).
- **Rules read at:** RULES/PROMPT-V6/MISTAKES at the hash of 0968190.
