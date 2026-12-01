# The 3D Skills Library: the game plan (2026-12-01)

> **The HoS, in his words (2026-12-01):** "I want to make crazy high end updated games that are of similar educational level than TorahGames.org ... obviously we need 2027 AI power and graphics ... a game plan on building a skills library using 3D high interest gaming to ensure the child gets the info by bypassing the normal limitations he may have. So it's a real special ed resource. First focusing on Kodesh skills, then general studies and other skills."
>
> Earlier (2026-11-30, Midbar Dash): "help kids who need special education, have a hard time sitting down, focusing, retention ... deeply educational. It has to build skills up. Comprehensive."

**The one line we check everything against:** *a library of high-end 3D games where every skill (Kodesh first) is taught and kept, so a boy who struggles to sit, focus or remember still learns it, and his rebbe can see that he did.*

Midbar Dash 3D is the first piece. Everything below grows from what it already proved.

---

## 1. What makes it a special-ed resource (not just a fun game)

Every game in the library follows these rules. They are the "bypass" the HoS asked for.

| A boy's limitation | What every game does about it |
|---|---|
| Can't sit still | He **moves** the whole time (runs, jumps, steers, builds); the learning is inside the movement, never a quiz screen in between. Runs are 3 to 5 minutes. |
| Can't focus | **One thing to read at a time**, big and clear. The exciting part (a waterfall leap, a boulder chase) opens **only** by reading right, so attention and learning are the same act. |
| Doesn't remember | A **memory engine** (already built for Kriah: strength 0-5 per item, spaced review, the Fix-It Tent, the Daily Gate) brings each item back just before he would forget it. A skill counts as known only after it has held over days. |
| Reading is hard | He **hears** the rebbe's recordings and **sees** pictures with every new item; "meet" cards before he is asked; "How to do it" after every miss. |
| Gives up after failing | **No losing.** A miss shows him how, then lets him try again; he is never sent back, never sees red X's or "game over". |
| Overwhelmed by speed or noise | **Calm run** (slower, two choices, press Go), **Reduce motion**, sound off; a rebbe can switch Calm run on for a boy. |
| Different starting points | **Placement** finds his level in two minutes; the game starts there. |
| Needs a reason to come back | **His own world** grows only from reading: his camp, his camel, trails of light, Zeidy's scroll, badges, friends he frees. No money, nothing bought with dollars, no comparing with other boys. |

**Accommodation profile (to build in phase 1):** one setting card per boy, set by his rebbe or the resource room: pace, number of choices, audio support always on, larger text, tap-only (no swipe), session length, which skills to focus on. Every game reads the same card.

## 2. How it is built: one engine, many games

Building each game from scratch would take years. Instead, three layers, each built once:

1. **The skill engine** (today: `learn.js`). Knows the skill map (what comes before what), every item, his strength on each, what to teach next, what to review, and writes every answer as evidence for the rebbe. Phase 1 turns it from "Kriah only" into a general engine that takes any **skill pack**.
2. **Skill packs.** Data only: the items, their pictures and recordings, the question kinds for them (hear it, look-alikes, name it, build it, meaning, put in order, sort it, match it), and "How to do it" for each. A Kodesh pack is written with a rebbe; a rebbe reviews it after it is live (school rule).
3. **Game shells.** The 3D worlds. Any skill pack can run in any shell that fits its question kinds. So a new shell makes every pack more fun, and a new pack instantly has every shell.

| Shell (3D) | What he does | Best for | Status |
|---|---|---|---|
| **Runner** (Midbar Dash 3D) | Runs through the right door, chest, slope, ledge | Telling look-alikes apart, sound-to-symbol, quick recall | Built |
| **Builder** (his camp) | Spends what he earned to build his world | Motivation between runs | Built |
| **Quest town** | Walks a 3D town, talks to characters, solves small jobs (bring the right item, open the right shop) | Meaning, vocabulary, Chumash words, halacha cases | Phase 2 |
| **Sequence / build-it** | Puts pieces in order to build a bridge, a train, a Mishkan model | Order (siddur, steps of a mitzvah, events of a parsha, math steps) | Phase 2 |
| **Rhythm** | Taps or chants on the beat | Fluency: reading a line smoothly, trop, times tables | Phase 3 |
| **Racer / sports** | Races or plays a sport where right answers give speed | Facts at speed (math facts, word meanings) | Phase 3 |
| **Sort station** | Sorts things on a moving belt or into bins | Categories (brachos on foods, kosher signs, parts of speech) | Phase 2 |

**Not only runners (HoS 2026-12-01: "I don't only want running games. I don't want AI to fall into the repetition problem").** Every new game is made with `docs/games/GAME-BUILDER-PROMPT.md` and must be a different kind of game from the ones in `docs/games/GAMES-REGISTER.md` (genre, verb, place, view, colors, music, big moment, reward). The register lists 16 free genres, each matched to the skills it teaches best.

**Pictures (HoS: "over the top"):** every game has its own style line at the level of AAA game key art and large picture orders from the HoS's image account (ChatGPT); real 3D models wait for the 3D account the HoS will open for a month or two, so each game keeps a ready list of the models it wants.

## 3. The library, in order (Kodesh first)

Each strand is a skill pack. A strand goes to the next only after real boys have proved the one before (section 5).

**Kodesh**
1. **Kriah** (letters, nekudos, blending, tricky look-alikes, siddur words): Midbar Dash 3D. Done except the rebbe's recordings.
2. **Siddur fluency** (Morning Express): saying real tefillos aloud, smoothly, with kavana (HoS 2026-12-01: "davening is all about saying the words"); the microphone listens, tapping only as a backup.
2b. **How to daven** (The Shining Shul, `docs/games/shining-shul-design.md`; its own game, HoS 2026-12-01): what to do at each part of davening (stand, bow, answer, be quiet) and how to act in shul.
3. **Brachos**: which bracha on which food, rishonah and acharonah (sort station + quest town shops).
4. **Chumash words**: the most common words, shorashim, prefixes and suffixes (ו, ה, ב, ל, ־תי, ־ו ...) (quest town + runner).
5. **Parsha**: the story in order, who, where (sequence + quest town), matching what the class learns each week.
6. **Rashi script**, then **Mishnah/Gemara words and Aramaic** (runner + quest).
7. **Yomim Tovim and everyday halacha** (quest town cases).

**General studies**
1. **English phonics and reading fluency** (the runner works as-is with an English pack).
2. **Math facts**, then **place value**, then **fractions** (racer, sequence, builder).
3. **Spelling and vocabulary** (runner, quest).
4. **Maps and timelines** for history and geography (quest town on a real map; the school's visual-support rules).

**Other skills**
- **Executive function**: planning a route, managing time in a run (built into shells).
- **Middos and social scenes**: what would you do (quest town characters), written with the HoS.
- **Life skills**: money and time (the Canteen already teaches money).

## 4. The 2027 power (AI and graphics)

| Power | What it gives the boy | Status / decision |
|---|---|---|
| Real-time 3D in the browser (three.js) | Console-like worlds on a school Chromebook, no install | In use. Needs a real Chromebook check. |
| AI pictures (the HoS's image account) | Painted characters, worlds, props, all in the shared `art/` library | In use (orders 1-8). The boys and Zeidy are these pictures today. |
| AI 3D models (Meshy) | Real 3D boys who turn, run toward us and wave | Parked to about 2026-12-08 (`docs/3d/MODEL-PROFILE.md`). Until then the AI pictures stand in. |
| **Speech recognition: he reads aloud, the game listens** | The biggest leap for Kriah and fluency: he *reads* instead of only tapping, and gets help on the exact sound he missed | **HoS decision**: boys' voices are sensitive; it must run without storing recordings. Test first with a few boys. |
| Adaptive engine | Every game adjusts to him from his own answers | In use (Kriah); phase 1 makes it general. |
| AI voice for English lines | Instructions read to him | In use (the app's voice). **Never** a computer voice for a Hebrew sound: those are the rebbe's recordings. |
| AI helper character (Zeidy) | Encouragement and hints | Scripted lines only, written and checked; no open chat for boys unless the HoS decides otherwise. |
| AI building help (Claude) | Fast building of new packs and shells | In use. Each pack still gets a rebbe's review. |

## 5. Proof: how we know it works

> **HoS (2026-12-01): "We don't pilot, we go live and pilot it live."** Every game goes live for all boys it is meant for as soon as it is ready; the measuring below happens live, from the evidence rows, and the next round fixes what the numbers show.

- Every answer is already saved as evidence (`KRI.DASH.*`); the rebbe's view shows each boy's strong and weak items.
- For each strand, measured live from the first 2 to 3 weeks: minutes played without being told, accuracy, and **retention** (a short check one week later, without the game).
- If the numbers show boys are not keeping it, the next round fixes that strand before more is added to it.

## 6. The phases

| Phase | When (aim) | What |
|---|---|---|
| **0. Midbar Dash 3D live** | December 2026 | Rebbe records World 1; real Chromebook check; it opens behind the Midbar Dash door (done, held until the recordings); pilot with a few boys. Round 4 (collect: camel, trails, Zeidy's scroll, badges) in progress. |
| **1. The engine** | January 2027 | General skill engine and skill-pack format; the accommodation profile card; Siddur fluency pack in the runner. |
| **2. New shells** | February to March 2027 | Quest town, sequence, sort station; Brachos and Chumash-words packs. Real 3D boys (Meshy) if the profile is approved. |
| **3. General studies** | Spring 2027 | English phonics pack (runner), math facts (racer); rhythm shell for fluency. |
| **4. The library** | 2027-28 | One door for the whole library in the app; a rebbe picks strands per boy; more packs each month. |

## 7. Decisions only the HoS can make

1. ~~After Kriah, which Kodesh strand first?~~ **Decided (HoS 2026-12-01: "let's do your order"): Siddur fluency, then Brachos.**
2. ~~Speech recognition~~ **Yes, the microphone is on (HoS 2026-12-01); parents need not be told.** Test plan: section 9.
3. ~~Recordings~~ **Rabbi Khaver records World 1 (the 32 letter names, Part 1) on 2026-12-01 night**; exact instructions emailed that day. World 2 needs Parts 2-4.
4. ~~Pilot boys~~ **No separate pilot: live for everyone, measured live.**
5. **Real 3D models** (Meshy, a paid tool): go ahead around 2026-12-08?
6. **Where the library lives in the app** (one door, per the One Door rules).

## 8. Rules every game keeps

School picture rules (boys and men only, modest, no text in pictures, cast look the same, every item in `art/` with a catalog row); never the Divine Name; Kodesh reviewed by a rebbe after it is live; no money; buttons only from the kit; no real student data in the repository; every English line short; Reduce motion respected; speed checked on a Chromebook; nothing copied from TorahGames.org or any other game (names, art, levels, look, sounds).

## 9. Testing speech recognition (he reads aloud, the game listens)

The game always knows what he *should* say, so it never has to understand open speech: it only asks "did he say this sound, or one of the two look-alikes?". That makes it much more reliable, and it can run **on the Chromebook itself**, so his voice never leaves the computer and nothing is stored.

1. **Lab check (no boys).** A small on-device speech model is tried against the rebbe's own recordings and a few staff voices, including typical mistakes (Beis for Veis, Shin for Sin). Ordinary speech services expect modern Israeli Hebrew and miss our Litvish havara, so this is the real question. Pass mark: it hears right and wrong correctly at least 9 times in 10.
2. **Live, kind and optional.** A "Say it!" microphone button on the meet cards and in the Fix-It Tent only. When it hears him right: a burst of light and praise. When it is not sure: "Let's hear the rebbe say it", never "wrong". It never changes his stars or his evidence until the numbers show it can be trusted.
3. **Then it counts.** Only once the live numbers are good does saying it out loud count as reading, and it can open the big moments in Siddur fluency (reading a line smoothly).

**Decided (HoS 2026-12-01): "yes turn on the mic, no need to tell parents."** The microphone is used only for this, only while he presses "Say it!", on the Chromebook itself; nothing is recorded or sent anywhere.
