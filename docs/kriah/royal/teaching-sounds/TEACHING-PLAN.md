# TEACHING VOICE: chapter 1 plan (SPEECH-ENGINES lane, 2026-12-25)

This plan is for teaching only: the model sound a boy hears. It is kept apart from the speech benchmark and the listener. No clip exists yet. No sound was generated, copied or recorded. Until a clip is approved, the grown-up beside him says every one of these, as the candidate does today.

## What chapter 1 needs
Chapter 1 is "Meet Alef and Beis". The list was read from the candidate at exact `fcde61d2f`: the ladder's chapter(0), pegs.js, and the quest.js line templates.
It is made by a script and checked by a script, not typed by hand:
- `kriah-site/tools/speech-bench/teaching/plan.js --public <candidate>/kriah-site/public --out chapter-1-assets.json`
- `--check` says "PLAN IS STALE" if the game changes a line.

| id | kind | exact words | where he hears it |
|---|---|---|---|
| c1-hook | line | Alef and Beis. Look at them! | the land card and the first meet screen |
| c1-meet-alef | line | Alef. Avatiach. Quiet! Say it 3 times! | the Alef meet card |
| c1-meet-beis | line | Beis. Balonim. b! Say it 3 times! | the Beis meet card |
| c1-listen-alef | line | Listen: Alef! | Watch me, Alef |
| c1-listen-beis | line | Listen: Beis! | Watch me, Beis |
| name-alef | name | Alef (letter א) | "hear it again" on the Alef card |
| name-beis | name | Beis (letter בּ) | "hear it again" on the Beis card |
| sound-beis | sound | b (letter בּ) | "hear the sound" on the Beis card |
| word-avatiach | word | Avatiach | the Alef poster picture |
| word-balonim | word | Balonim | the Beis poster picture |

Alef is quiet, so it has no sound clip; the line says "Quiet!".
The havara expert writes in the pointed text of the two picture words. The expert also decides how a lone "b" is said. Neither is guessed here.

## Who makes a clip, and what it needs before it plays
A clip plays only when `engines/clips.js` and `teach-audio.js` both accept it. Each clip needs all of these:
1. **A granted source.** Partners in Torah (Rabbi Friedman) is permission-requested, not granted: nothing is downloaded or used. MyRabbi is not a source. A school adult reader has not started.
2. **An adult reader** with written consent for teaching use. Never a child.
3. **The qualified havara expert's check** for the school's havara. One havara per clip.
4. **A teacher's approval:** role plus a board ref, per clip.
5. **The file's sha256,** a `file` name `kk-teach-<id>.mp3`, and `synthetic:false`. Anything made with TTS, cloning or a model is refused.

The file goes into the shared art library (`art/sounds/`, with a catalog row) in the pull request that first uses it, like every sound.
A recording made with the pilot kit is **never** a teaching clip, and a teaching clip is **never** scored: `run.py` refuses any file whose sha256 is in the teaching register.

## How it is wired (`teaching/teach-audio.js`, KKTeach)
- **`KKTeach.load(register, {base:'sfx/', havara})`** loads only approved clips from a granted source, for one havara.
- **`KKTeach.playLine(text, listener)`** and **`KKTeach.play('name:א', listener)`** return one of:
  - `'clip'`: an approved clip played;
  - `'grownup'`: no approved clip; the screen keeps "Say it to him" and nothing plays;
  - `'muted'`.
- **It never speaks for itself.** It has no speechSynthesis, never opens the microphone, and never sends audio anywhere.
- **Teaching and listening stay apart.** When a clip starts, any capture is cancelled first. The listener resumes only if it was on before. `busy()` is true while the clip plays, and voice.js already ignores sound while the General is busy.
- **Tests:** `node teaching/teach-audio.test.js` passes 23 checks. It uses a stand-in Audio, with no sound and no file. Today's register loads 0 clips, so all 10 chapter-1 needs return `'grownup'`.

## Proposed change for the game owner (lane A/B; this lane edits no game file)
In `say.js`:
- In `speak(t, heb)`, before the machine voice, add:
  `if(root.KKTeach){ const r = root.KKTeach.playLine(t, KKListen); if(r === 'clip') return 'rec'; }`
- `busy()` adds `|| (root.KKTeach && root.KKTeach.busy())`.
- `stop()` calls `root.KKTeach && root.KKTeach.stop()`.

`KKListen` adapts the game's voice.js:
`{listening(){ return !!(KriahVoice.rec) }, pause(){ KriahVoice.cancel() }, resume(){} }`
voice.js starts a fresh capture for each read, so nothing needs to be resumed.

On a letter card, a "hear it again" button calls `KKTeach.play('name:'+letter, KKListen)`. When the result is `'grownup'`, the button is hidden. A button that plays nothing is never shown.

## What waits on what
- **Any clip:** waits on a granted source (Partners in Torah permission, or a consenting school adult reader), the havara expert, and a teacher's approval.
- **Wiring it into the game:** waits on the A/B owner taking the proposal above. Until clips exist it changes nothing a boy hears.
- **Chapters 2 and 3** (Gimmel/Daled, Hei/Vov): run `plan.js --chapter 1` / `--chapter 2` when chapter 1 is under way.
