# Midbar Dash: the rebbe's proof sheet

_Made by `node tools/midbar-dash-proof.js` from `web/games/midbar-dash/data.js`. Do not edit by hand: fix the data file, then run the tool._

**REBBE: review after live.** Please check, in one sitting: every sound (Litvish havara), every hook, and that no two choices in a listening gate sound the same. Mark any pair that should never sit together; it goes into `TWINS_REBBE` in the data file.

How a gate picks its choices: a listening gate never shows two items with the same sound (the "Sound" column; items that share a sound are sound-twins) or a pair named below. A look-alike gate shows the letter beside its look-alikes. Early gates use clearly different choices; later gates use close ones.

## Sound-twins (never together in a listening gate)

Named by the HoS: ⁨ב⁩ / ⁨ו⁩ · ⁨ח⁩ / ⁨כ⁩ · ⁨ט⁩ / ⁨תּ⁩ · ⁨כּ⁩ / ⁨ק⁩ · ⁨ס⁩ / ⁨שׂ⁩ · ⁨ס⁩ / ⁨ת⁩ · ⁨שׂ⁩ / ⁨ת⁩ · ⁨א⁩ / ⁨ע⁩ · ⁨אַ⁩ / ⁨אֲ⁩ · ⁨אֶ⁩ / ⁨אֱ⁩ · ⁨אָ⁩ / ⁨אֳ⁩.

Also: every pair of items in the tables below with the same sound. Marked by the rebbe: none yet.

## Look-alikes and the line he hears after a miss

| Look-alikes | Line (12 words or fewer) |
|---|---|
| ⁨בּ⁩ ⁨כּ⁩ | Beis has a corner at the bottom. Kaf is round. |
| ⁨ב⁩ ⁨כ⁩ | Veis has a corner at the bottom. Chaf is round. |
| ⁨ד⁩ ⁨ר⁩ ⁨ך⁩ | Daled pokes out sharp. Reish is round. Final Chaf drops down. |
| ⁨ה⁩ ⁨ח⁩ ⁨תּ⁩ | Hei has a gap. Ches is closed. Tav has a foot. |
| ⁨ו⁩ ⁨ז⁩ ⁨ן⁩ | Vav is a plain stick. Zayin wears a crown. Final Nun drops. |
| ⁨ס⁩ ⁨ם⁩ | Samech is round. Final Mem has square corners. |
| ⁨ע⁩ ⁨צ⁩ | Tzadi sits on a flat floor. Ayin’s floor slants down. |
| ⁨ג⁩ ⁨נ⁩ | Gimmel kicks a foot. Nun sits flat. |
| ⁨ט⁩ ⁨מ⁩ | Tes opens on top. Mem has a gap at the bottom. |
| ⁨בּ⁩ ⁨ב⁩ | Beis has a dot: b. No dot? Veis: v. |
| ⁨כּ⁩ ⁨כ⁩ | Kaf has a dot: k. No dot? Chaf: ch. |
| ⁨פּ⁩ ⁨פ⁩ | Pei has a dot: p. No dot? Fei: f. |
| ⁨תּ⁩ ⁨ת⁩ | Tav has a dot: t. No dot? Sav: s. |
| ⁨שׁ⁩ ⁨שׂ⁩ | Dot on the right: Shin. Dot on the left: Sin. |
| ⁨אָ⁩ ⁨אַ⁩ | Kometz has a little leg. Patach is flat. |
| ⁨אֵ⁩ ⁨אֶ⁩ | Count the dots: two is Tzeirei, three is Segol. |
| ⁨אֵ⁩ ⁨אְ⁩ | Side by side: Tzeirei. One on top of the other: Sheva. |
| ⁨אֶ⁩ ⁨אֻ⁩ | Segol is a triangle. Kubutz is a slanted line. |
| ⁨אִ⁩ ⁨אֹ⁩ | Chirik’s dot is under. Cholam’s dot is on top. |

## Aleph-Beis Oasis (W1)

### W1.1 · Aleph to Hei (`LK.KRI.L01.01.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨א⁩ | Aleph | quiet | Aleph is quiet. The nekudah does the talking. |  | ⁨ג⁩ ⁨ד⁩ ⁨ה⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.a |
| ⁨בּ⁩ | Beis | b | Beis has a dot inside and a corner: b. | ⁨כּ⁩ ⁨ב⁩ | ⁨ג⁩ ⁨ד⁩ ⁨ה⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.a |
| ⁨ג⁩ | Gimmel | g | Gimmel kicks a foot: g. | ⁨נ⁩ | ⁨בּ⁩ ⁨ד⁩ ⁨ה⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.a |
| ⁨ד⁩ | Daled | d | Daled has a roof and one leg: d. | ⁨ר⁩ ⁨ך⁩ | ⁨בּ⁩ ⁨ג⁩ ⁨ה⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.a |
| ⁨ה⁩ | Hei | h | Hei has a roof and two legs: h. | ⁨ח⁩ ⁨תּ⁩ | ⁨בּ⁩ ⁨ג⁩ ⁨ד⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.a |

### W1.2 · Vav to Yud (`LK.KRI.L01.01.b`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨ו⁩ | Vav | v | Vav is a plain stick: v. | ⁨ז⁩ ⁨ן⁩ | ⁨בּ⁩ ⁨ז⁩ ⁨ח⁩ ⁨ט⁩ ⁨ד⁩ ⁨ג⁩ ⁨י⁩ ⁨ה⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.b |
| ⁨ז⁩ | Zayin | z | Zayin wears a crown: z. | ⁨ו⁩ ⁨ן⁩ | ⁨בּ⁩ ⁨ו⁩ ⁨ח⁩ ⁨ט⁩ ⁨ד⁩ ⁨ג⁩ ⁨י⁩ ⁨ה⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.b |
| ⁨ח⁩ | Ches | ch | Ches: both legs touch the roof. It says ch. | ⁨ה⁩ ⁨תּ⁩ | ⁨בּ⁩ ⁨ה⁩ ⁨ז⁩ ⁨ו⁩ ⁨ד⁩ ⁨י⁩ ⁨ג⁩ ⁨ט⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.b |
| ⁨ט⁩ | Tes | t | Tes is a basket, open on top: t. | ⁨מ⁩ | ⁨ז⁩ ⁨בּ⁩ ⁨ד⁩ ⁨ח⁩ ⁨ו⁩ ⁨ג⁩ ⁨י⁩ ⁨ה⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.b |
| ⁨י⁩ | Yud | y | Yud is tiny and floats up high: y. |  | ⁨ז⁩ ⁨בּ⁩ ⁨ד⁩ ⁨ח⁩ ⁨ו⁩ ⁨ג⁩ ⁨ט⁩ ⁨ה⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.b |

### W1.3 · Kaf to Mem (`LK.KRI.L01.02.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨כּ⁩ | Kaf | k | Kaf is a round cup with a dot: k. | ⁨בּ⁩ ⁨כ⁩ | ⁨ח⁩ ⁨בּ⁩ ⁨ט⁩ ⁨י⁩ ⁨ה⁩ ⁨ג⁩ ⁨מ⁩ ⁨ל⁩ ⁨ז⁩ ⁨ד⁩ ⁨ו⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.a |
| ⁨ל⁩ | Lamed | l | Lamed is the tallest letter: l. |  | ⁨ד⁩ ⁨ח⁩ ⁨ט⁩ ⁨ג⁩ ⁨ו⁩ ⁨י⁩ ⁨כּ⁩ ⁨ה⁩ ⁨בּ⁩ ⁨מ⁩ ⁨ז⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.a |
| ⁨מ⁩ | Mem | m | Mem has a little gap at the bottom: m. | ⁨ט⁩ | ⁨ח⁩ ⁨ט⁩ ⁨ג⁩ ⁨י⁩ ⁨ה⁩ ⁨ל⁩ ⁨כּ⁩ ⁨ז⁩ ⁨ד⁩ ⁨בּ⁩ ⁨ו⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.a |

### W1.4 · Nun to Pei (`LK.KRI.L01.02.b`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨נ⁩ | Nun | n | Nun sits flat: n. | ⁨ג⁩ | ⁨ג⁩ ⁨ל⁩ ⁨מ⁩ ⁨ח⁩ ⁨ו⁩ ⁨ה⁩ ⁨פּ⁩ ⁨ז⁩ ⁨ס⁩ ⁨ע⁩ ⁨ט⁩ ⁨בּ⁩ ⁨ד⁩ ⁨כּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.b |
| ⁨ס⁩ | Samech | s | Samech is round and closed: s. | ⁨ם⁩ | ⁨ל⁩ ⁨ו⁩ ⁨ד⁩ ⁨מ⁩ ⁨ע⁩ ⁨ח⁩ ⁨ג⁩ ⁨פּ⁩ ⁨ה⁩ ⁨י⁩ ⁨ז⁩ ⁨נ⁩ ⁨ט⁩ ⁨בּ⁩ ⁨כּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.b |
| ⁨ע⁩ | Ayin | quiet | Ayin is quiet, like Aleph. | ⁨צ⁩ | ⁨ל⁩ ⁨ו⁩ ⁨ד⁩ ⁨מ⁩ ⁨ס⁩ ⁨ח⁩ ⁨ג⁩ ⁨פּ⁩ ⁨ה⁩ ⁨י⁩ ⁨ז⁩ ⁨נ⁩ ⁨ט⁩ ⁨בּ⁩ ⁨כּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.b |
| ⁨פּ⁩ | Pei | p | Pei has a dot in its mouth: p. | ⁨פ⁩ | ⁨ל⁩ ⁨ו⁩ ⁨ד⁩ ⁨מ⁩ ⁨ס⁩ ⁨ח⁩ ⁨ג⁩ ⁨ע⁩ ⁨ה⁩ ⁨י⁩ ⁨ז⁩ ⁨נ⁩ ⁨ט⁩ ⁨בּ⁩ ⁨כּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.b |

### W1.5 · Tzadi to Reish (`LK.KRI.L01.02.c`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨צ⁩ | Tzadi | tz | Tzadi has a little arm and a flat floor: tz. | ⁨ע⁩ | ⁨ח⁩ ⁨ע⁩ ⁨בּ⁩ ⁨ט⁩ ⁨ד⁩ ⁨כּ⁩ ⁨ל⁩ ⁨ס⁩ ⁨פּ⁩ ⁨מ⁩ ⁨ז⁩ ⁨ק⁩ ⁨י⁩ ⁨ר⁩ ⁨ו⁩ ⁨נ⁩ ⁨ה⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.c |
| ⁨ק⁩ | Kuf | k | Kuf’s leg dips below the line: k. |  | ⁨ל⁩ ⁨ח⁩ ⁨בּ⁩ ⁨ו⁩ ⁨פּ⁩ ⁨ט⁩ ⁨ר⁩ ⁨ד⁩ ⁨י⁩ ⁨ז⁩ ⁨נ⁩ ⁨ס⁩ ⁨מ⁩ ⁨ה⁩ ⁨צ⁩ ⁨ג⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.c |
| ⁨ר⁩ | Reish | r | Reish is round on top: r. | ⁨ד⁩ ⁨ך⁩ | ⁨ח⁩ ⁨ד⁩ ⁨בּ⁩ ⁨ט⁩ ⁨ק⁩ ⁨כּ⁩ ⁨ל⁩ ⁨ס⁩ ⁨פּ⁩ ⁨מ⁩ ⁨ז⁩ ⁨צ⁩ ⁨י⁩ ⁨ו⁩ ⁨נ⁩ ⁨ה⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.c |

### W1.6 · Shin and Tav (`LK.KRI.L01.02.d`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨שׁ⁩ | Shin | sh | Three heads, dot on the right: sh. | ⁨שׂ⁩ | ⁨ו⁩ ⁨ס⁩ ⁨צ⁩ ⁨ג⁩ ⁨פּ⁩ ⁨י⁩ ⁨תּ⁩ ⁨ד⁩ ⁨ז⁩ ⁨נ⁩ ⁨ה⁩ ⁨ק⁩ ⁨בּ⁩ ⁨ט⁩ ⁨מ⁩ ⁨ר⁩ ⁨ח⁩ ⁨כּ⁩ ⁨ע⁩ ⁨ל⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.d |
| ⁨תּ⁩ | Tav | t | Tav has a foot. Dot inside: t. | ⁨ה⁩ ⁨ח⁩ ⁨ת⁩ | ⁨ה⁩ ⁨ח⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.d |

### W1.7 · The final letters (`LK.KRI.L01.03.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨ך⁩ | Final Chaf | ch | Final Chaf stretches Chaf’s back down below the line. | ⁨ד⁩ ⁨ר⁩ | ⁨ד⁩ ⁨ר⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.03.a |
| ⁨ם⁩ | Final Mem | m | Final Mem is a closed square box. | ⁨ס⁩ | ⁨ן⁩ ⁨ס⁩ ⁨תּ⁩ ⁨ז⁩ ⁨ף⁩ ⁨ח⁩ ⁨ט⁩ ⁨ך⁩ ⁨פּ⁩ ⁨ק⁩ ⁨שׁ⁩ ⁨ד⁩ ⁨ל⁩ ⁨נ⁩ ⁨ג⁩ ⁨ו⁩ ⁨ר⁩ ⁨י⁩ ⁨ץ⁩ ⁨ע⁩ ⁨בּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.03.a |
| ⁨ן⁩ | Final Nun | n | Final Nun drops below the line. Vav stays up. | ⁨ו⁩ ⁨ז⁩ | ⁨ו⁩ ⁨ז⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.03.a |
| ⁨ף⁩ | Final Fei | f | Final Fei keeps its tongue and drops down. |  | ⁨ח⁩ ⁨ם⁩ ⁨תּ⁩ ⁨צ⁩ ⁨ז⁩ ⁨ס⁩ ⁨ן⁩ ⁨ט⁩ ⁨י⁩ ⁨נ⁩ ⁨ך⁩ ⁨פּ⁩ ⁨ק⁩ ⁨שׁ⁩ ⁨ר⁩ ⁨ד⁩ ⁨ו⁩ ⁨בּ⁩ ⁨מ⁩ ⁨ל⁩ ⁨כּ⁩ ⁨ץ⁩ ⁨ג⁩ ⁨ה⁩ ⁨ע⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.03.a |
| ⁨ץ⁩ | Final Tzadi | tz | Final Tzadi keeps its arm and drops down. |  | ⁨ח⁩ ⁨ם⁩ ⁨תּ⁩ ⁨ז⁩ ⁨ס⁩ ⁨ן⁩ ⁨ט⁩ ⁨י⁩ ⁨נ⁩ ⁨ך⁩ ⁨פּ⁩ ⁨ק⁩ ⁨שׁ⁩ ⁨ר⁩ ⁨ד⁩ ⁨ו⁩ ⁨בּ⁩ ⁨מ⁩ ⁨ל⁩ ⁨כּ⁩ ⁨ף⁩ ⁨ג⁩ ⁨ה⁩ ⁨ע⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.03.a |

### W1.8 · Look-alikes (`LK.KRI.L01.04.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨בּ⁩ | Beis | b | Beis has a dot inside and a corner: b. | ⁨כּ⁩ ⁨ב⁩ | ⁨ן⁩ ⁨כּ⁩ ⁨ך⁩ ⁨ח⁩ ⁨ף⁩ ⁨ט⁩ ⁨י⁩ ⁨ם⁩ ⁨צ⁩ ⁨ר⁩ ⁨תּ⁩ ⁨ה⁩ ⁨מ⁩ ⁨ס⁩ ⁨ד⁩ ⁨ז⁩ ⁨שׁ⁩ ⁨ץ⁩ ⁨פּ⁩ ⁨ג⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.a |
| ⁨כּ⁩ | Kaf | k | Kaf is a round cup with a dot: k. | ⁨בּ⁩ ⁨כ⁩ | ⁨ן⁩ ⁨בּ⁩ ⁨ך⁩ ⁨ז⁩ ⁨ף⁩ ⁨ח⁩ ⁨ט⁩ ⁨ם⁩ ⁨צ⁩ ⁨ר⁩ ⁨תּ⁩ ⁨ד⁩ ⁨מ⁩ ⁨ס⁩ ⁨ג⁩ ⁨ו⁩ ⁨שׁ⁩ ⁨י⁩ ⁨ץ⁩ ⁨פּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.a |
| ⁨ד⁩ | Daled | d | Daled has a roof and one leg: d. | ⁨ר⁩ ⁨ך⁩ | ⁨ר⁩ ⁨ך⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.a |
| ⁨ר⁩ | Reish | r | Reish is round on top: r. | ⁨ד⁩ ⁨ך⁩ | ⁨ד⁩ ⁨ך⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.c |
| ⁨ה⁩ | Hei | h | Hei has a roof and two legs: h. | ⁨ח⁩ ⁨תּ⁩ | ⁨ח⁩ ⁨תּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.a |
| ⁨ח⁩ | Ches | ch | Ches: both legs touch the roof. It says ch. | ⁨ה⁩ ⁨תּ⁩ | ⁨ה⁩ ⁨תּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.b |
| ⁨ו⁩ | Vav | v | Vav is a plain stick: v. | ⁨ז⁩ ⁨ן⁩ | ⁨ז⁩ ⁨ן⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.b |
| ⁨ז⁩ | Zayin | z | Zayin wears a crown: z. | ⁨ו⁩ ⁨ן⁩ | ⁨ו⁩ ⁨ן⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.b |
| ⁨ס⁩ | Samech | s | Samech is round and closed: s. | ⁨ם⁩ | ⁨ן⁩ ⁨ם⁩ ⁨ך⁩ ⁨ז⁩ ⁨ף⁩ ⁨ח⁩ ⁨ט⁩ ⁨נ⁩ ⁨צ⁩ ⁨ר⁩ ⁨תּ⁩ ⁨ד⁩ ⁨ץ⁩ ⁨ל⁩ ⁨ג⁩ ⁨ו⁩ ⁨שׁ⁩ ⁨י⁩ ⁨פּ⁩ ⁨בּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.b |
| ⁨ם⁩ | Final Mem | m | Final Mem is a closed square box. | ⁨ס⁩ | ⁨ן⁩ ⁨ס⁩ ⁨תּ⁩ ⁨ז⁩ ⁨ף⁩ ⁨ח⁩ ⁨ט⁩ ⁨ך⁩ ⁨פּ⁩ ⁨ק⁩ ⁨שׁ⁩ ⁨ד⁩ ⁨ל⁩ ⁨נ⁩ ⁨ג⁩ ⁨ו⁩ ⁨ר⁩ ⁨י⁩ ⁨ץ⁩ ⁨ע⁩ ⁨בּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.03.a |
| ⁨ג⁩ | Gimmel | g | Gimmel kicks a foot: g. | ⁨נ⁩ | ⁨ט⁩ ⁨נ⁩ ⁨ך⁩ ⁨ח⁩ ⁨ף⁩ ⁨י⁩ ⁨ם⁩ ⁨צ⁩ ⁨ר⁩ ⁨תּ⁩ ⁨ה⁩ ⁨מ⁩ ⁨ס⁩ ⁨ד⁩ ⁨ז⁩ ⁨שׁ⁩ ⁨כּ⁩ ⁨ץ⁩ ⁨פּ⁩ ⁨בּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.a |
| ⁨נ⁩ | Nun | n | Nun sits flat: n. | ⁨ג⁩ | ⁨ח⁩ ⁨ג⁩ ⁨ך⁩ ⁨ז⁩ ⁨ף⁩ ⁨ט⁩ ⁨ם⁩ ⁨צ⁩ ⁨ר⁩ ⁨תּ⁩ ⁨ד⁩ ⁨ל⁩ ⁨ס⁩ ⁨ע⁩ ⁨ו⁩ ⁨שׁ⁩ ⁨י⁩ ⁨ץ⁩ ⁨פּ⁩ ⁨בּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.b |
| ⁨ט⁩ | Tes | t | Tes is a basket, open on top: t. | ⁨מ⁩ | ⁨ן⁩ ⁨מ⁩ ⁨ך⁩ ⁨ז⁩ ⁨ף⁩ ⁨ח⁩ ⁨י⁩ ⁨ס⁩ ⁨צ⁩ ⁨ר⁩ ⁨ד⁩ ⁨נ⁩ ⁨ל⁩ ⁨ג⁩ ⁨ו⁩ ⁨שׁ⁩ ⁨כּ⁩ ⁨ץ⁩ ⁨פּ⁩ ⁨בּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.b |
| ⁨מ⁩ | Mem | m | Mem has a little gap at the bottom: m. | ⁨ט⁩ | ⁨ן⁩ ⁨ט⁩ ⁨ך⁩ ⁨ז⁩ ⁨ף⁩ ⁨ח⁩ ⁨י⁩ ⁨ס⁩ ⁨צ⁩ ⁨ר⁩ ⁨ד⁩ ⁨בּ⁩ ⁨נ⁩ ⁨ל⁩ ⁨ג⁩ ⁨ו⁩ ⁨ה⁩ ⁨שׁ⁩ ⁨ע⁩ ⁨ץ⁩ ⁨פּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.a |
| ⁨ע⁩ | Ayin | quiet | Ayin is quiet, like Aleph. | ⁨צ⁩ | ⁨ן⁩ ⁨צ⁩ ⁨ך⁩ ⁨ז⁩ ⁨ף⁩ ⁨ח⁩ ⁨ט⁩ ⁨ם⁩ ⁨ר⁩ ⁨שׁ⁩ ⁨תּ⁩ ⁨ד⁩ ⁨ל⁩ ⁨נ⁩ ⁨ג⁩ ⁨ו⁩ ⁨י⁩ ⁨פּ⁩ ⁨בּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.b |
| ⁨צ⁩ | Tzadi | tz | Tzadi has a little arm and a flat floor: tz. | ⁨ע⁩ | ⁨ן⁩ ⁨ע⁩ ⁨ך⁩ ⁨ז⁩ ⁨ף⁩ ⁨ח⁩ ⁨ט⁩ ⁨ם⁩ ⁨פּ⁩ ⁨ר⁩ ⁨תּ⁩ ⁨ד⁩ ⁨ל⁩ ⁨נ⁩ ⁨ג⁩ ⁨ו⁩ ⁨שׁ⁩ ⁨י⁩ ⁨ה⁩ ⁨בּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.02.c |

### W1.9 · Dot letters: Beis and Kaf (`LK.KRI.L01.05.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨ב⁩ | Veis | v | No dot inside? Veis says v. | ⁨כ⁩ ⁨בּ⁩ | ⁨בּ⁩ ⁨כ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.05.a |
| ⁨כ⁩ | Chaf | ch | No dot in the round cup? Chaf says ch. | ⁨ב⁩ ⁨כּ⁩ | ⁨כּ⁩ ⁨ב⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.05.a |

### W1.10 · Dot letters: Pei and Tav (`LK.KRI.L01.05.b`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨פ⁩ | Fei | f | No dot inside the mouth? Fei says f. | ⁨פּ⁩ | ⁨ן⁩ ⁨פּ⁩ ⁨שׁ⁩ ⁨כּ⁩ ⁨ץ⁩ ⁨כ⁩ ⁨תּ⁩ ⁨נ⁩ ⁨ג⁩ ⁨צ⁩ ⁨ך⁩ ⁨בּ⁩ ⁨ב⁩ ⁨ס⁩ ⁨ו⁩ ⁨ק⁩ ⁨ד⁩ ⁨ר⁩ ⁨מ⁩ ⁨ה⁩ ⁨ת⁩ ⁨ט⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.05.b |
| ⁨ת⁩ | Sav | s | Tav with no dot is Sav: s. | ⁨תּ⁩ | ⁨ן⁩ ⁨תּ⁩ ⁨שׁ⁩ ⁨כּ⁩ ⁨ץ⁩ ⁨כ⁩ ⁨ע⁩ ⁨נ⁩ ⁨ג⁩ ⁨צ⁩ ⁨ך⁩ ⁨בּ⁩ ⁨ב⁩ ⁨ק⁩ ⁨ו⁩ ⁨ד⁩ ⁨ר⁩ ⁨מ⁩ ⁨ה⁩ ⁨ף⁩ ⁨פּ⁩ ⁨פ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.05.b |

### W1.11 · Shin and Sin (`LK.KRI.L01.05.c`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨שׂ⁩ | Sin | s | Three heads, dot on the left: s. | ⁨שׁ⁩ | ⁨ף⁩ ⁨שׁ⁩ ⁨צ⁩ ⁨ם⁩ ⁨ע⁩ ⁨פּ⁩ ⁨ר⁩ ⁨ל⁩ ⁨ט⁩ ⁨כ⁩ ⁨ד⁩ ⁨נ⁩ ⁨מ⁩ ⁨י⁩ ⁨ז⁩ ⁨ך⁩ ⁨ץ⁩ ⁨ה⁩ ⁨ח⁩ ⁨ג⁩ ⁨ב⁩ ⁨כּ⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.05.c |


## Nekudos Canyon (W2)

### W2.1 · Kometz (`LK.KRI.L01.06.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨אָ⁩ | Kometz | aw | Kometz is a little T under the letter. It says aw. | ⁨אַ⁩ |  | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L01.06.a |
| ⁨אָ⁩ | Aleph Kometz | aw | Aleph is quiet. Kometz says aw. |  | ⁨דָ⁩ ⁨מָ⁩ ⁨לָ⁩ ⁨שָׁ⁩ ⁨נָ⁩ | src/KriyahMore.html LK.KRI.L01.06.a (same letter and nekuda, or the same rule) |
| ⁨בָּ⁩ | Beis Kometz | baw | Beis says b. Kometz says aw. Together: baw. |  | ⁨דָ⁩ ⁨מָ⁩ ⁨לָ⁩ ⁨שָׁ⁩ ⁨נָ⁩ | src/KriyahMore.html LK.KRI.L01.06.a (same letter and nekuda, or the same rule) |
| ⁨מָ⁩ | Mem Kometz | maw | Mem says m. Kometz says aw. Together: maw. |  | ⁨דָ⁩ ⁨בָּ⁩ ⁨לָ⁩ ⁨שָׁ⁩ ⁨נָ⁩ | src/KriyahMore.html LK.KRI.L01.06.a (same letter and nekuda, or the same rule) |
| ⁨לָ⁩ | Lamed Kometz | law | Lamed says l. Kometz says aw. Together: law. |  | ⁨דָ⁩ ⁨בָּ⁩ ⁨מָ⁩ ⁨שָׁ⁩ ⁨נָ⁩ | src/KriyahMore.html LK.KRI.L01.06.a (same letter and nekuda, or the same rule) |
| ⁨דָ⁩ | Daled Kometz | daw | Daled says d. Kometz says aw. Together: daw. |  | ⁨לָ⁩ ⁨בָּ⁩ ⁨מָ⁩ ⁨שָׁ⁩ ⁨נָ⁩ | src/KriyahMore.html LK.KRI.L01.06.a (same letter and nekuda, or the same rule) |
| ⁨שָׁ⁩ | Shin Kometz | shaw | Shin says sh. Kometz says aw. Together: shaw. |  | ⁨לָ⁩ ⁨בָּ⁩ ⁨מָ⁩ ⁨דָ⁩ ⁨נָ⁩ | src/KriyahMore.html LK.KRI.L01.06.a (same letter and nekuda, or the same rule) |
| ⁨נָ⁩ | Nun Kometz | naw | Nun says n. Kometz says aw. Together: naw. |  | ⁨לָ⁩ ⁨בָּ⁩ ⁨מָ⁩ ⁨דָ⁩ ⁨שָׁ⁩ | src/KriyahMore.html LK.KRI.L01.06.a (same letter and nekuda, or the same rule) |

### W2.2 · Patach (`LK.KRI.L01.06.b`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨אַ⁩ | Patach | ah | Patach is a flat line, with no leg. It says ah. | ⁨אָ⁩ | ⁨אָ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L01.06.b |
| ⁨אַ⁩ | Aleph Patach | ah | Aleph is quiet. Patach says ah. |  | ⁨מַ⁩ ⁨גַ⁩ ⁨לַ⁩ ⁨רַ⁩ ⁨בַּ⁩ ⁨שַׁ⁩ | src/KriyahMore.html LK.KRI.L01.06.b (same letter and nekuda, or the same rule) |
| ⁨בַּ⁩ | Beis Patach | bah | Beis says b. Patach says ah. Together: bah. |  | ⁨מַ⁩ ⁨גַ⁩ ⁨לַ⁩ ⁨רַ⁩ ⁨אַ⁩ ⁨שַׁ⁩ | src/KriyahMore.html LK.KRI.L01.06.b (same letter and nekuda, or the same rule) |
| ⁨מַ⁩ | Mem Patach | mah | Mem says m. Patach says ah. Together: mah. |  | ⁨בַּ⁩ ⁨גַ⁩ ⁨לַ⁩ ⁨רַ⁩ ⁨אַ⁩ ⁨שַׁ⁩ | src/KriyahMore.html LK.KRI.L01.06.b (same letter and nekuda, or the same rule) |
| ⁨לַ⁩ | Lamed Patach | lah | Lamed says l. Patach says ah. Together: lah. |  | ⁨בַּ⁩ ⁨גַ⁩ ⁨מַ⁩ ⁨רַ⁩ ⁨אַ⁩ ⁨שַׁ⁩ | src/KriyahMore.html LK.KRI.L01.06.b (same letter and nekuda, or the same rule) |
| ⁨גַ⁩ | Gimmel Patach | gah | Gimmel says g. Patach says ah. Together: gah. |  | ⁨בַּ⁩ ⁨לַ⁩ ⁨מַ⁩ ⁨רַ⁩ ⁨אַ⁩ ⁨שַׁ⁩ | src/KriyahMore.html LK.KRI.L01.06.b (same letter and nekuda, or the same rule) |
| ⁨רַ⁩ | Reish Patach | rah | Reish says r. Patach says ah. Together: rah. |  | ⁨בַּ⁩ ⁨לַ⁩ ⁨מַ⁩ ⁨גַ⁩ ⁨אַ⁩ ⁨שַׁ⁩ | src/KriyahMore.html LK.KRI.L01.06.b (same letter and nekuda, or the same rule) |
| ⁨שַׁ⁩ | Shin Patach | shah | Shin says sh. Patach says ah. Together: shah. |  | ⁨בַּ⁩ ⁨לַ⁩ ⁨מַ⁩ ⁨גַ⁩ ⁨אַ⁩ ⁨רַ⁩ | src/KriyahMore.html LK.KRI.L01.06.b (same letter and nekuda, or the same rule) |

### W2.3 · Tzeirei (`LK.KRI.L01.07.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨אֵ⁩ | Tzeirei | ay | Two dots side by side, like eyes. Tzeirei says ay. | ⁨אֶ⁩ ⁨אְ⁩ | ⁨אָ⁩ ⁨אַ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L01.07.a |
| ⁨אֵ⁩ | Aleph Tzeirei | ay | Aleph is quiet. Tzeirei says ay. |  | ⁨אַ⁩ ⁨נֵ⁩ ⁨בֵּ⁩ ⁨לֵ⁩ ⁨דֵ⁩ ⁨רֵ⁩ ⁨שֵׁ⁩ | src/KriyahMore.html LK.KRI.L01.07.a (same letter and nekuda, or the same rule) |
| ⁨בֵּ⁩ | Beis Tzeirei | bay | Beis says b. Tzeirei says ay. Together: bay. |  | ⁨בַּ⁩ ⁨נֵ⁩ ⁨אֵ⁩ ⁨לֵ⁩ ⁨דֵ⁩ ⁨רֵ⁩ ⁨שֵׁ⁩ | src/KriyahMore.html LK.KRI.L01.07.a (same letter and nekuda, or the same rule) |
| ⁨דֵ⁩ | Daled Tzeirei | day | Daled says d. Tzeirei says ay. Together: day. |  | ⁨רַ⁩ ⁨נֵ⁩ ⁨אֵ⁩ ⁨לֵ⁩ ⁨בֵּ⁩ ⁨רֵ⁩ ⁨שֵׁ⁩ | src/KriyahMore.html LK.KRI.L01.07.a (same letter and nekuda, or the same rule) |
| ⁨לֵ⁩ | Lamed Tzeirei | lay | Lamed says l. Tzeirei says ay. Together: lay. |  | ⁨לַ⁩ ⁨נֵ⁩ ⁨אֵ⁩ ⁨דֵ⁩ ⁨בֵּ⁩ ⁨רֵ⁩ ⁨שֵׁ⁩ | src/KriyahMore.html LK.KRI.L01.07.a (same letter and nekuda, or the same rule) |
| ⁨נֵ⁩ | Nun Tzeirei | nay | Nun says n. Tzeirei says ay. Together: nay. |  | ⁨גַ⁩ ⁨לֵ⁩ ⁨אֵ⁩ ⁨דֵ⁩ ⁨בֵּ⁩ ⁨רֵ⁩ ⁨שֵׁ⁩ | src/KriyahMore.html LK.KRI.L01.07.a (same letter and nekuda, or the same rule) |
| ⁨רֵ⁩ | Reish Tzeirei | ray | Reish says r. Tzeirei says ay. Together: ray. |  | ⁨רַ⁩ ⁨לֵ⁩ ⁨אֵ⁩ ⁨דֵ⁩ ⁨בֵּ⁩ ⁨נֵ⁩ ⁨שֵׁ⁩ | src/KriyahMore.html LK.KRI.L01.07.a (same letter and nekuda, or the same rule) |
| ⁨שֵׁ⁩ | Shin Tzeirei | shay | Shin says sh. Tzeirei says ay. Together: shay. |  | ⁨שַׁ⁩ ⁨לֵ⁩ ⁨אֵ⁩ ⁨דֵ⁩ ⁨בֵּ⁩ ⁨נֵ⁩ ⁨רֵ⁩ | src/KriyahMore.html LK.KRI.L01.07.a (same letter and nekuda, or the same rule) |

### W2.4 · Segol (`LK.KRI.L01.07.b`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨אֶ⁩ | Segol | eh | Three dots like a little triangle. Segol says eh. | ⁨אֵ⁩ ⁨אֻ⁩ | ⁨אַ⁩ ⁨אֵ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L01.07.b |
| ⁨אֶ⁩ | Aleph Segol | eh | Aleph is quiet. Segol says eh. |  | ⁨אַ⁩ ⁨לֶ⁩ ⁨אֵ⁩ ⁨מֶ⁩ ⁨בֶּ⁩ ⁨גֶ⁩ ⁨חֶ⁩ | src/KriyahMore.html LK.KRI.L01.07.b (same letter and nekuda, or the same rule) |
| ⁨בֶּ⁩ | Beis Segol | beh | Beis says b. Segol says eh. Together: beh. |  | ⁨בַּ⁩ ⁨לֶ⁩ ⁨בֵּ⁩ ⁨מֶ⁩ ⁨אֶ⁩ ⁨גֶ⁩ ⁨חֶ⁩ | src/KriyahMore.html LK.KRI.L01.07.b (same letter and nekuda, or the same rule) |
| ⁨מֶ⁩ | Mem Segol | meh | Mem says m. Segol says eh. Together: meh. |  | ⁨אֶ⁩ ⁨לֶ⁩ ⁨בֶּ⁩ ⁨גֶ⁩ ⁨מַ⁩ ⁨חֶ⁩ | src/KriyahMore.html LK.KRI.L01.07.b (same letter and nekuda, or the same rule) |
| ⁨לֶ⁩ | Lamed Segol | leh | Lamed says l. Segol says eh. Together: leh. |  | ⁨לַ⁩ ⁨מֶ⁩ ⁨לֵ⁩ ⁨בֶּ⁩ ⁨אֶ⁩ ⁨גֶ⁩ ⁨חֶ⁩ | src/KriyahMore.html LK.KRI.L01.07.b (same letter and nekuda, or the same rule) |
| ⁨גֶ⁩ | Gimmel Segol | geh | Gimmel says g. Segol says eh. Together: geh. |  | ⁨גַ⁩ ⁨מֶ⁩ ⁨נֵ⁩ ⁨בֶּ⁩ ⁨אֶ⁩ ⁨לֶ⁩ ⁨חֶ⁩ | src/KriyahMore.html LK.KRI.L01.07.b (same letter and nekuda, or the same rule) |
| ⁨חֶ⁩ | Ches Segol | cheh | Ches says ch. Segol says eh. Together: cheh. |  | ⁨לֶ⁩ ⁨מֶ⁩ ⁨בֶּ⁩ ⁨גֶ⁩ | src/KriyahMore.html LK.KRI.L01.07.b (same letter and nekuda, or the same rule) |

### W2.5 · Sheva (`LK.KRI.L02.01.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨אְ⁩ | Sheva | quick sound | Two dots, one on top of the other: Sheva. | ⁨אֵ⁩ | ⁨אַ⁩ ⁨אֵ⁩ ⁨אֶ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L02.01.a |
| ⁨בְּ⁩ | Beis Sheva | b’ | Beis with a Sheva at the start: a quick b. |  | ⁨שְׁ⁩ ⁨בַּ⁩ ⁨בֶּ⁩ ⁨נְ⁩ ⁨לְ⁩ ⁨בֵּ⁩ ⁨דְ⁩ ⁨מְ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |
| ⁨מְ⁩ | Mem Sheva | m’ | Mem with a Sheva at the start: a quick m. |  | ⁨מַ⁩ ⁨שְׁ⁩ ⁨מֶ⁩ ⁨לְ⁩ ⁨בְּ⁩ ⁨נְ⁩ ⁨דְ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |
| ⁨לְ⁩ | Lamed Sheva | l’ | Lamed with a Sheva at the start: a quick l. |  | ⁨שְׁ⁩ ⁨לַ⁩ ⁨לֶ⁩ ⁨נְ⁩ ⁨מְ⁩ ⁨לֵ⁩ ⁨דְ⁩ ⁨בְּ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |
| ⁨שְׁ⁩ | Shin Sheva | sh’ | Shin with a Sheva at the start: a quick sh. |  | ⁨שַׁ⁩ ⁨לְ⁩ ⁨שֵׁ⁩ ⁨מְ⁩ ⁨בְּ⁩ ⁨נְ⁩ ⁨דְ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |
| ⁨נְ⁩ | Nun Sheva | n’ | Nun with a Sheva at the start: a quick n. |  | ⁨לְ⁩ ⁨גַ⁩ ⁨גֶ⁩ ⁨שְׁ⁩ ⁨מְ⁩ ⁨נֵ⁩ ⁨דְ⁩ ⁨בְּ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |
| ⁨דְ⁩ | Daled Sheva | d’ | Daled with a Sheva at the start: a quick d. |  | ⁨לְ⁩ ⁨רַ⁩ ⁨רֵ⁩ ⁨שְׁ⁩ ⁨מְ⁩ ⁨דֵ⁩ ⁨נְ⁩ ⁨בְּ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |

### W2.6 · Cholam (`LK.KRI.L01.08.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨אֹ⁩ | Cholam | oy | One dot on top, at the left corner. Cholam says oy. | ⁨אִ⁩ | ⁨אֶ⁩ ⁨אֵ⁩ ⁨אַ⁩ ⁨אְ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L01.08.a |
| ⁨אֹ⁩ | Aleph Cholam | oy | Aleph is quiet. Cholam says oy. |  | ⁨דֹ⁩ ⁨אַ⁩ ⁨אֶ⁩ ⁨נֹ⁩ ⁨לֹ⁩ ⁨אֵ⁩ ⁨מוֹ⁩ ⁨בֹּ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |
| ⁨בֹּ⁩ | Beis Cholam | boy | Beis says b. Cholam says oy. Together: boy. |  | ⁨בַּ⁩ ⁨בֵּ⁩ ⁨דֹ⁩ ⁨לֹ⁩ ⁨נֹ⁩ ⁨בְּ⁩ ⁨מוֹ⁩ ⁨בֶּ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |
| ⁨לֹ⁩ | Lamed Cholam | loy | Lamed says l. Cholam says oy. Together: loy. |  | ⁨לַ⁩ ⁨לֵ⁩ ⁨דֹ⁩ ⁨בֹּ⁩ ⁨נֹ⁩ ⁨לְ⁩ ⁨מוֹ⁩ ⁨לֶ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |
| ⁨דֹ⁩ | Daled Cholam | doy | Daled says d. Cholam says oy. Together: doy. |  | ⁨רַ⁩ ⁨דֵ⁩ ⁨לֹ⁩ ⁨בֹּ⁩ ⁨נֹ⁩ ⁨דְ⁩ ⁨מוֹ⁩ ⁨רֵ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |
| ⁨נֹ⁩ | Nun Cholam | noy | Nun says n. Cholam says oy. Together: noy. |  | ⁨גַ⁩ ⁨נֵ⁩ ⁨לֹ⁩ ⁨בֹּ⁩ ⁨דֹ⁩ ⁨נְ⁩ ⁨מוֹ⁩ ⁨גֶ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |
| ⁨מוֹ⁩ | Mem Cholam | moy | Mem says m. Cholam says oy. Together: moy. |  | ⁨לֹ⁩ ⁨מַ⁩ ⁨מְ⁩ ⁨דֹ⁩ ⁨בֹּ⁩ ⁨מֶ⁩ ⁨נֹ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |

### W2.7 · Chirik (`LK.KRI.L01.07.c`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨אִ⁩ | Chirik | ee | One dot under the letter. Chirik says ee. | ⁨אֹ⁩ | ⁨אֹ⁩ ⁨אֶ⁩ ⁨אְ⁩ ⁨אַ⁩ ⁨אֵ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L01.07.c |
| ⁨אִ⁩ | Aleph Chirik | ee | Aleph is quiet. Chirik says ee. |  | ⁨אַ⁩ ⁨אֵ⁩ ⁨לִ⁩ ⁨מִ⁩ ⁨דִ⁩ ⁨אֹ⁩ ⁨רִ⁩ ⁨אֶ⁩ ⁨בִּ⁩ | src/KriyahMore.html LK.KRI.L01.07.c (same letter and nekuda, or the same rule) |
| ⁨בִּ⁩ | Beis Chirik | bee | Beis says b. Chirik says ee. Together: bee. |  | ⁨בֵּ⁩ ⁨אִ⁩ ⁨מִ⁩ ⁨לִ⁩ ⁨דִ⁩ ⁨בֶּ⁩ ⁨רִ⁩ ⁨בְּ⁩ ⁨בֹּ⁩ ⁨בַּ⁩ | src/KriyahMore.html LK.KRI.L01.07.c (same letter and nekuda, or the same rule) |
| ⁨מִ⁩ | Mem Chirik | mee | Mem says m. Chirik says ee. Together: mee. |  | ⁨מַ⁩ ⁨מֶ⁩ ⁨לִ⁩ ⁨בִּ⁩ ⁨דִ⁩ ⁨מוֹ⁩ ⁨רִ⁩ ⁨מְ⁩ ⁨אִ⁩ | src/KriyahMore.html LK.KRI.L01.07.c (same letter and nekuda, or the same rule) |
| ⁨לִ⁩ | Lamed Chirik | lee | Lamed says l. Chirik says ee. Together: lee. |  | ⁨לֵ⁩ ⁨אִ⁩ ⁨בִּ⁩ ⁨מִ⁩ ⁨דִ⁩ ⁨לֶ⁩ ⁨רִ⁩ ⁨לְ⁩ ⁨לֹ⁩ ⁨לַ⁩ | src/KriyahMore.html LK.KRI.L01.07.c (same letter and nekuda, or the same rule) |
| ⁨דִ⁩ | Daled Chirik | dee | Daled says d. Chirik says ee. Together: dee. |  | ⁨דֵ⁩ ⁨אִ⁩ ⁨בִּ⁩ ⁨מִ⁩ ⁨לִ⁩ ⁨רֵ⁩ ⁨רִ⁩ ⁨דְ⁩ ⁨דֹ⁩ ⁨רַ⁩ | src/KriyahMore.html LK.KRI.L01.07.c (same letter and nekuda, or the same rule) |
| ⁨רִ⁩ | Reish Chirik | ree | Reish says r. Chirik says ee. Together: ree. |  | ⁨דֵ⁩ ⁨אִ⁩ ⁨בִּ⁩ ⁨מִ⁩ ⁨לִ⁩ ⁨רֵ⁩ ⁨דִ⁩ ⁨דְ⁩ ⁨דֹ⁩ ⁨רַ⁩ | src/KriyahMore.html LK.KRI.L01.07.c (same letter and nekuda, or the same rule) |

### W2.8 · Kubutz and Shuruk (`LK.KRI.L01.08.b`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨אֻ⁩ | Kubutz | oo | Three slanted dots under the letter. Kubutz says oo. | ⁨אֶ⁩ | ⁨אֶ⁩ ⁨אַ⁩ ⁨אֵ⁩ ⁨אֹ⁩ ⁨אִ⁩ ⁨אְ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L01.08.b |
| ⁨וּ⁩ | Shuruk | oo | A Vav with a dot in its middle also says oo. |  | ⁨אַ⁩ ⁨אֹ⁩ ⁨אֵ⁩ ⁨אְ⁩ ⁨אֶ⁩ ⁨אִ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L01.08.b |
| ⁨אֻ⁩ | Aleph Kubutz | oo | Aleph is quiet. Kubutz says oo. |  | ⁨בֻּ⁩ ⁨אַ⁩ ⁨אֶ⁩ ⁨לֻ⁩ ⁨אִ⁩ ⁨אֵ⁩ ⁨דֻ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.b (same letter and nekuda, or the same rule) |
| ⁨בֻּ⁩ | Beis Kubutz | boo | Beis says b. Kubutz says oo. Together: boo. |  | ⁨בַּ⁩ ⁨בֵּ⁩ ⁨אֻ⁩ ⁨בִּ⁩ ⁨לֻ⁩ ⁨בְּ⁩ ⁨דֻ⁩ ⁨בֶּ⁩ ⁨בֹּ⁩ | src/KriyahMore.html LK.KRI.L01.08.b (same letter and nekuda, or the same rule) |
| ⁨לֻ⁩ | Lamed Kubutz | loo | Lamed says l. Kubutz says oo. Together: loo. |  | ⁨לַ⁩ ⁨לֵ⁩ ⁨אֻ⁩ ⁨לִ⁩ ⁨בֻּ⁩ ⁨לְ⁩ ⁨דֻ⁩ ⁨לֶ⁩ ⁨לֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.b (same letter and nekuda, or the same rule) |
| ⁨דֻ⁩ | Daled Kubutz | doo | Daled says d. Kubutz says oo. Together: doo. |  | ⁨דֵ⁩ ⁨דִ⁩ ⁨רִ⁩ ⁨אֻ⁩ ⁨בֻּ⁩ ⁨רֵ⁩ ⁨לֻ⁩ ⁨דְ⁩ ⁨דֹ⁩ ⁨רַ⁩ | src/KriyahMore.html LK.KRI.L01.08.b (same letter and nekuda, or the same rule) |
| ⁨מוּ⁩ | Mem Shuruk | moo | Mem says m. Shuruk says oo. Together: moo. |  | ⁨מֶ⁩ ⁨מוֹ⁩ ⁨מְ⁩ ⁨מִ⁩ ⁨מַ⁩ ⁨שׁוּ⁩ | src/KriyahMore.html LK.KRI.L01.08.b (same letter and nekuda, or the same rule) |
| ⁨שׁוּ⁩ | Shin Shuruk | shoo | Shin says sh. Shuruk says oo. Together: shoo. |  | ⁨שְׁ⁩ ⁨שֵׁ⁩ ⁨שַׁ⁩ ⁨מוּ⁩ | src/KriyahMore.html LK.KRI.L01.08.b (same letter and nekuda, or the same rule) |

### W2.9 · The Chatafim (`LK.KRI.L02.04.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨אֲ⁩ | Chataf Patach | ah | Patach with a Sheva beside it: a quick ah. |  | ⁨אֵ⁩ ⁨אִ⁩ ⁨אֻ⁩ ⁨וּ⁩ ⁨אֹ⁩ ⁨אֱ⁩ ⁨אֶ⁩ ⁨אֳ⁩ ⁨אְ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L02.04.a |
| ⁨אֱ⁩ | Chataf Segol | eh | Segol with a Sheva beside it: a quick eh. |  | ⁨אֵ⁩ ⁨אִ⁩ ⁨אֻ⁩ ⁨וּ⁩ ⁨אֹ⁩ ⁨אֲ⁩ ⁨אֳ⁩ ⁨אְ⁩ ⁨אַ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L02.04.a |
| ⁨אֳ⁩ | Chataf Kometz | aw | Kometz with a Sheva beside it: a quick aw. |  | ⁨אֵ⁩ ⁨אִ⁩ ⁨אֻ⁩ ⁨וּ⁩ ⁨אֹ⁩ ⁨אֲ⁩ ⁨אֶ⁩ ⁨אֱ⁩ ⁨אְ⁩ ⁨אַ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L02.04.a |
| ⁨אֲ⁩ | Aleph Chataf Patach | ah | Aleph is quiet. Chataf Patach says ah. |  | ⁨אֵ⁩ ⁨אֻ⁩ ⁨הֲ⁩ ⁨חֲ⁩ ⁨אֱ⁩ ⁨אֶ⁩ ⁨אֳ⁩ ⁨אֹ⁩ ⁨אִ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |
| ⁨הֲ⁩ | Hei Chataf Patach | hah | Hei says h. Chataf Patach says ah. Together: hah. |  | ⁨אֲ⁩ ⁨חֲ⁩ ⁨חֳ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |
| ⁨חֲ⁩ | Ches Chataf Patach | chah | Ches says ch. Chataf Patach says ah. Together: chah. |  | ⁨אֲ⁩ ⁨הֲ⁩ ⁨חֳ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |
| ⁨אֱ⁩ | Aleph Chataf Segol | eh | Aleph is quiet. Chataf Segol says eh. |  | ⁨אֻ⁩ ⁨אַ⁩ ⁨אִ⁩ ⁨אֲ⁩ ⁨אֵ⁩ ⁨אֳ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |
| ⁨אֳ⁩ | Aleph Chataf Kometz | aw | Aleph is quiet. Chataf Kometz says aw. |  | ⁨אַ⁩ ⁨אֵ⁩ ⁨אֲ⁩ ⁨אֻ⁩ ⁨אֹ⁩ ⁨אֱ⁩ ⁨חֳ⁩ ⁨אֶ⁩ ⁨אִ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |
| ⁨חֳ⁩ | Ches Chataf Kometz | chaw | Ches says ch. Chataf Kometz says aw. Together: chaw. |  | ⁨הֲ⁩ ⁨חֲ⁩ ⁨אֳ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |

## Not in Worlds 1 and 2

No beat splits and no word meanings yet: those come with World 3 (Blending Bridge) and later, only from the rebbe-checked data in `src/K1LettersUI.html` and `src/Chumash.js`.

## Open questions for the rebbe

- **Cholam:** the game follows the app's havara table (`src/VoicePro.html` `VOW`: Cholam says "oy"). Some older lessons in `src/KriyahMore.html` write Cholam as "oh". The recordings will be in your own voice; please tell us which spelling to show.
- **Ayin and Tzadi:** the line "Tzadi sits on a flat floor. Ayin’s floor slants down." is new wording. Please confirm or give a better one.
