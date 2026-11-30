# Midbar Dash: the rebbe's proof sheet

_Made by `node tools/midbar-dash-proof.js` from `web/games/midbar-dash/data.js`. Do not edit by hand: fix the data file, then run the tool._

**REBBE: review after live.** Please check, in one sitting: every sound (Litvish havara), every hook, and that no two choices in a listening gate sound the same. Mark any pair that should never sit together; it goes into `TWINS_REBBE` in the data file.

How a gate picks its choices: a listening gate never shows two items with the same sound (the "Sound" column; items that share a sound are sound-twins) or a pair named below. A look-alike gate shows the letter beside its look-alikes. Early gates use clearly different choices; later gates use close ones.

## Sound-twins (never together in a listening gate)

Named by the HoS: ⁨ב⁩ / ⁨ו⁩ · ⁨ח⁩ / ⁨כ⁩ · ⁨ט⁩ / ⁨תּ⁩ · ⁨כּ⁩ / ⁨ק⁩ · ⁨ס⁩ / ⁨שׂ⁩ · ⁨ס⁩ / ⁨ת⁩ · ⁨שׂ⁩ / ⁨ת⁩ · ⁨א⁩ / ⁨ע⁩ · ⁨אַ⁩ / ⁨אֲ⁩ · ⁨אֶ⁩ / ⁨אֱ⁩ · ⁨אָ⁩ / ⁨אֳ⁩.

Kept apart to be safe until the rebbe decides: Sheva / Segol · Sheva / Chataf Segol (a Sheva at the start sounds close to Segol).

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
| ⁨אֶ⁩ ⁨אֻ⁩ | Segol is a triangle. Kubutz is three slanted dots. |
| ⁨אִ⁩ ⁨אֹ⁩ | Chirik’s dot is under. Cholam’s dot is on top. |
| ⁨סֻכָּה⁩ ⁨סֻכָה⁩ | A dot in the Kaf: sook-kaw. No dot: soo-chaw. |
| ⁨חַלָּה⁩ ⁨חָלָה⁩ | A dot in the Lamed: chal-law. No dot: chaw-law. |

## Aleph-Beis Oasis (W1)

### W1.1 · Aleph to Hei (`LK.KRI.L01.01.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨א⁩ | Aleph | quiet | Aleph is quiet. It makes no sound by itself. |  | ⁨ג⁩ ⁨ד⁩ ⁨ה⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.01.a |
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
| ⁨ך⁩ | Final Chaf | ch | Final Chaf stretches its back down below the line: ch. | ⁨ד⁩ ⁨ר⁩ | ⁨ד⁩ ⁨ר⁩ | src/VoicePro.html LIT; src/OneBiteDataKodesh.html LK.KRI.L01.03.a |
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
| ⁨אְ⁩ | Sheva | quick sound | Two dots, one on top of the other: Sheva. | ⁨אֵ⁩ | ⁨אַ⁩ ⁨אֵ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L02.01.a |
| ⁨בְּ⁩ | Beis Sheva | b’ | Beis with a Sheva at the start: a quick b. |  | ⁨שְׁ⁩ ⁨בַּ⁩ ⁨לְ⁩ ⁨נְ⁩ ⁨בֵּ⁩ ⁨דְ⁩ ⁨מְ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |
| ⁨מְ⁩ | Mem Sheva | m’ | Mem with a Sheva at the start: a quick m. |  | ⁨מַ⁩ ⁨שְׁ⁩ ⁨לְ⁩ ⁨בְּ⁩ ⁨נְ⁩ ⁨דְ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |
| ⁨לְ⁩ | Lamed Sheva | l’ | Lamed with a Sheva at the start: a quick l. |  | ⁨שְׁ⁩ ⁨לַ⁩ ⁨מְ⁩ ⁨נְ⁩ ⁨לֵ⁩ ⁨דְ⁩ ⁨בְּ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |
| ⁨שְׁ⁩ | Shin Sheva | sh’ | Shin with a Sheva at the start: a quick sh. |  | ⁨שַׁ⁩ ⁨לְ⁩ ⁨שֵׁ⁩ ⁨מְ⁩ ⁨בְּ⁩ ⁨נְ⁩ ⁨דְ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |
| ⁨נְ⁩ | Nun Sheva | n’ | Nun with a Sheva at the start: a quick n. |  | ⁨לְ⁩ ⁨גַ⁩ ⁨גֶ⁩ ⁨שְׁ⁩ ⁨מְ⁩ ⁨נֵ⁩ ⁨דְ⁩ ⁨בְּ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |
| ⁨דְ⁩ | Daled Sheva | d’ | Daled with a Sheva at the start: a quick d. |  | ⁨לְ⁩ ⁨רַ⁩ ⁨רֵ⁩ ⁨שְׁ⁩ ⁨מְ⁩ ⁨דֵ⁩ ⁨נְ⁩ ⁨בְּ⁩ | src/KriyahMore.html LK.KRI.L02.01.a (same letter and nekuda, or the same rule) |

### W2.6 · Cholam (`LK.KRI.L01.08.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨אֹ⁩ | Cholam | oh | One dot on top, at the left corner. Cholam says oh. | ⁨אִ⁩ | ⁨אֶ⁩ ⁨אֵ⁩ ⁨אַ⁩ ⁨אְ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L01.08.a |
| ⁨אֹ⁩ | Aleph Cholam | oh | Aleph is quiet. Cholam says oh. |  | ⁨דֹ⁩ ⁨אַ⁩ ⁨אֶ⁩ ⁨נֹ⁩ ⁨לֹ⁩ ⁨אֵ⁩ ⁨מוֹ⁩ ⁨בֹּ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |
| ⁨בֹּ⁩ | Beis Cholam | boh | Beis says b. Cholam says oh. Together: boh. |  | ⁨בַּ⁩ ⁨בֵּ⁩ ⁨דֹ⁩ ⁨לֹ⁩ ⁨נֹ⁩ ⁨בְּ⁩ ⁨מוֹ⁩ ⁨בֶּ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |
| ⁨לֹ⁩ | Lamed Cholam | loh | Lamed says l. Cholam says oh. Together: loh. |  | ⁨לַ⁩ ⁨לֵ⁩ ⁨דֹ⁩ ⁨בֹּ⁩ ⁨נֹ⁩ ⁨לְ⁩ ⁨מוֹ⁩ ⁨לֶ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |
| ⁨דֹ⁩ | Daled Cholam | doh | Daled says d. Cholam says oh. Together: doh. |  | ⁨רַ⁩ ⁨דֵ⁩ ⁨לֹ⁩ ⁨בֹּ⁩ ⁨נֹ⁩ ⁨דְ⁩ ⁨מוֹ⁩ ⁨רֵ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |
| ⁨נֹ⁩ | Nun Cholam | noh | Nun says n. Cholam says oh. Together: noh. |  | ⁨גַ⁩ ⁨נֵ⁩ ⁨לֹ⁩ ⁨בֹּ⁩ ⁨דֹ⁩ ⁨נְ⁩ ⁨מוֹ⁩ ⁨גֶ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |
| ⁨מוֹ⁩ | Mem Cholam | moh | Mem says m. Cholam says oh. Together: moh. |  | ⁨לֹ⁩ ⁨מַ⁩ ⁨מְ⁩ ⁨דֹ⁩ ⁨בֹּ⁩ ⁨מֶ⁩ ⁨נֹ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L01.08.a (same letter and nekuda, or the same rule) |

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
| ⁨אֻ⁩ | Kubutz | oo | Three slanted dots under the letter. Kubutz says oo. | ⁨אֶ⁩ | ⁨אֶ⁩ ⁨אַ⁩ ⁨אֵ⁩ ⁨אֹ⁩ ⁨אִ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L01.08.b |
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
| ⁨אֱ⁩ | Chataf Segol | eh | Segol with a Sheva beside it: a quick eh. |  | ⁨אֵ⁩ ⁨אִ⁩ ⁨אֻ⁩ ⁨וּ⁩ ⁨אֹ⁩ ⁨אֲ⁩ ⁨אֳ⁩ ⁨אַ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L02.04.a |
| ⁨אֳ⁩ | Chataf Kometz | aw | Kometz with a Sheva beside it: a quick aw. |  | ⁨אֵ⁩ ⁨אִ⁩ ⁨אֻ⁩ ⁨וּ⁩ ⁨אֹ⁩ ⁨אֲ⁩ ⁨אֶ⁩ ⁨אֱ⁩ ⁨אְ⁩ ⁨אַ⁩ | src/VoicePro.html VOW; src/KriyahMore.html LK.KRI.L02.04.a |
| ⁨אֲ⁩ | Aleph Chataf Patach | ah | Aleph is quiet. Chataf Patach says ah. |  | ⁨אֵ⁩ ⁨אֻ⁩ ⁨הֲ⁩ ⁨חֲ⁩ ⁨אֱ⁩ ⁨אֶ⁩ ⁨אֳ⁩ ⁨אֹ⁩ ⁨אִ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |
| ⁨הֲ⁩ | Hei Chataf Patach | hah | Hei says h. Chataf Patach says ah. Together: hah. |  | ⁨אֲ⁩ ⁨חֲ⁩ ⁨חֳ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |
| ⁨חֲ⁩ | Ches Chataf Patach | chah | Ches says ch. Chataf Patach says ah. Together: chah. |  | ⁨אֲ⁩ ⁨הֲ⁩ ⁨חֳ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |
| ⁨אֱ⁩ | Aleph Chataf Segol | eh | Aleph is quiet. Chataf Segol says eh. |  | ⁨אֻ⁩ ⁨אַ⁩ ⁨אִ⁩ ⁨אֲ⁩ ⁨אֵ⁩ ⁨אֳ⁩ ⁨אֹ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |
| ⁨אֳ⁩ | Aleph Chataf Kometz | aw | Aleph is quiet. Chataf Kometz says aw. |  | ⁨אַ⁩ ⁨אֵ⁩ ⁨אֲ⁩ ⁨אֻ⁩ ⁨אֹ⁩ ⁨אֱ⁩ ⁨חֳ⁩ ⁨אֶ⁩ ⁨אִ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |
| ⁨חֳ⁩ | Ches Chataf Kometz | chaw | Ches says ch. Chataf Kometz says aw. Together: chaw. |  | ⁨הֲ⁩ ⁨חֲ⁩ ⁨אֳ⁩ | src/KriyahMore.html LK.KRI.L02.04.a (same letter and nekuda, or the same rule) |


## Blending Bridge (W3)

### W3.1 · Closed beats (`LK.KRI.L02.02.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨בַּת⁩ | bas | bas | bas: no nekudah on the last letter. It closes the beat. |  | ⁨שֵׁם⁩ ⁨לֵב⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨סַל⁩ ⁨גַּן⁩ ⁨מִן⁩ ⁨גַּם⁩ ⁨גַּל⁩ ⁨יָד⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a |
| ⁨דָּג⁩ | dawg | dawg | dawg: no nekudah on the last letter. It closes the beat. |  | ⁨שֵׁם⁩ ⁨לֵב⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨סַל⁩ ⁨גַּן⁩ ⁨מִן⁩ ⁨גַּם⁩ ⁨גַּל⁩ ⁨יָד⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨יָד⁩ | yawd | yawd | yawd: no nekudah on the last letter. It closes the beat. |  | ⁨שֵׁם⁩ ⁨לֵב⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨סַל⁩ ⁨גַּן⁩ ⁨מִן⁩ ⁨גַּם⁩ ⁨גַּל⁩ ⁨דָּג⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a |
| ⁨שֵׁם⁩ | shaym | shaym | shaym: no nekudah on the last letter. It closes the beat. |  | ⁨יָד⁩ ⁨לֵב⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨סַל⁩ ⁨גַּן⁩ ⁨מִן⁩ ⁨גַּם⁩ ⁨גַּל⁩ ⁨דָּג⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨גַּן⁩ | gan | gan | gan: no nekudah on the last letter. It closes the beat. |  | ⁨יָד⁩ ⁨לֵב⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨סַל⁩ ⁨שֵׁם⁩ ⁨מִן⁩ ⁨גַּם⁩ ⁨גַּל⁩ ⁨דָּג⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a |
| ⁨גַּם⁩ | gam | gam | gam: no nekudah on the last letter. It closes the beat. |  | ⁨יָד⁩ ⁨לֵב⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨סַל⁩ ⁨שֵׁם⁩ ⁨מִן⁩ ⁨גַּן⁩ ⁨גַּל⁩ ⁨דָּג⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a |
| ⁨גַּל⁩ | gal | gal | gal: no nekudah on the last letter. It closes the beat. |  | ⁨יָד⁩ ⁨לֵב⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨סַל⁩ ⁨שֵׁם⁩ ⁨מִן⁩ ⁨גַּן⁩ ⁨גַּם⁩ ⁨דָּג⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a |
| ⁨לֵב⁩ | layv | layv | layv: no nekudah on the last letter. It closes the beat. |  | ⁨יָד⁩ ⁨גַּל⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨סַל⁩ ⁨שֵׁם⁩ ⁨מִן⁩ ⁨גַּן⁩ ⁨גַּם⁩ ⁨דָּג⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a |
| ⁨נֵר⁩ | nayr | nayr | nayr: no nekudah on the last letter. It closes the beat. |  | ⁨יָד⁩ ⁨גַּל⁩ ⁨לֵב⁩ ⁨עֵץ⁩ ⁨סַל⁩ ⁨שֵׁם⁩ ⁨מִן⁩ ⁨גַּן⁩ ⁨גַּם⁩ ⁨דָּג⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a |
| ⁨עֵץ⁩ | aytz | aytz | aytz: no nekudah on the last letter. It closes the beat. |  | ⁨יָד⁩ ⁨גַּל⁩ ⁨לֵב⁩ ⁨נֵר⁩ ⁨סַל⁩ ⁨שֵׁם⁩ ⁨מִן⁩ ⁨גַּן⁩ ⁨גַּם⁩ ⁨דָּג⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a |
| ⁨סַל⁩ | sal | sal | sal: no nekudah on the last letter. It closes the beat. |  | ⁨יָד⁩ ⁨גַּל⁩ ⁨לֵב⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨שֵׁם⁩ ⁨מִן⁩ ⁨גַּן⁩ ⁨גַּם⁩ ⁨דָּג⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨מִן⁩ | min | min | min: no nekudah on the last letter. It closes the beat. |  | ⁨יָד⁩ ⁨גַּל⁩ ⁨לֵב⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨גַּן⁩ ⁨גַּם⁩ ⁨דָּג⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.a |

### W3.2 · Two-beat words (`LK.KRI.L02.02.b`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨זָהָב⁩ | zaw-hawv | zaw-hawv | zaw-hawv: two beats. Read each beat, then slide them together. |  | ⁨יֶלֶד⁩ ⁨גַּן⁩ ⁨סֵפֶר⁩ ⁨דָּג⁩ ⁨גָּמָל⁩ ⁨דָּבָר⁩ ⁨נֵר⁩ ⁨חָלָב⁩ ⁨מִן⁩ ⁨עֵץ⁩ ⁨שֶׁמֶשׁ⁩ ⁨כֶּלֶב⁩ ⁨לֵב⁩ ⁨גַּל⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨יָד⁩ ⁨גַּם⁩ ⁨לֶחֶם⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.b; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨יֶלֶד⁩ | yeh-led | yeh-led | yeh-led: two beats. Read each beat, then slide them together. |  | ⁨זָהָב⁩ ⁨גַּן⁩ ⁨סֵפֶר⁩ ⁨דָּג⁩ ⁨גָּמָל⁩ ⁨דָּבָר⁩ ⁨נֵר⁩ ⁨חָלָב⁩ ⁨מִן⁩ ⁨עֵץ⁩ ⁨שֶׁמֶשׁ⁩ ⁨כֶּלֶב⁩ ⁨לֵב⁩ ⁨גַּל⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨יָד⁩ ⁨גַּם⁩ ⁨לֶחֶם⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.b; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨סֵפֶר⁩ | say-fer | say-fer | say-fer: two beats. Read each beat, then slide them together. |  | ⁨זָהָב⁩ ⁨גַּן⁩ ⁨יֶלֶד⁩ ⁨דָּג⁩ ⁨גָּמָל⁩ ⁨דָּבָר⁩ ⁨נֵר⁩ ⁨חָלָב⁩ ⁨מִן⁩ ⁨עֵץ⁩ ⁨שֶׁמֶשׁ⁩ ⁨כֶּלֶב⁩ ⁨לֵב⁩ ⁨גַּל⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨יָד⁩ ⁨גַּם⁩ ⁨לֶחֶם⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.b |
| ⁨לֶחֶם⁩ | leh-chem | leh-chem | leh-chem: two beats. Read each beat, then slide them together. |  | ⁨זָהָב⁩ ⁨גַּן⁩ ⁨יֶלֶד⁩ ⁨דָּג⁩ ⁨גָּמָל⁩ ⁨דָּבָר⁩ ⁨נֵר⁩ ⁨חָלָב⁩ ⁨מִן⁩ ⁨עֵץ⁩ ⁨שֶׁמֶשׁ⁩ ⁨כֶּלֶב⁩ ⁨לֵב⁩ ⁨גַּל⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨יָד⁩ ⁨גַּם⁩ ⁨סֵפֶר⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.b |
| ⁨גָּמָל⁩ | gaw-mawl | gaw-mawl | gaw-mawl: two beats. Read each beat, then slide them together. |  | ⁨זָהָב⁩ ⁨גַּן⁩ ⁨יֶלֶד⁩ ⁨דָּג⁩ ⁨לֶחֶם⁩ ⁨דָּבָר⁩ ⁨נֵר⁩ ⁨חָלָב⁩ ⁨מִן⁩ ⁨עֵץ⁩ ⁨שֶׁמֶשׁ⁩ ⁨כֶּלֶב⁩ ⁨לֵב⁩ ⁨גַּל⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨יָד⁩ ⁨גַּם⁩ ⁨סֵפֶר⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.b |
| ⁨חָלָב⁩ | chaw-lawv | chaw-lawv | chaw-lawv: two beats. Read each beat, then slide them together. |  | ⁨זָהָב⁩ ⁨גַּן⁩ ⁨יֶלֶד⁩ ⁨דָּג⁩ ⁨לֶחֶם⁩ ⁨דָּבָר⁩ ⁨נֵר⁩ ⁨גָּמָל⁩ ⁨מִן⁩ ⁨עֵץ⁩ ⁨שֶׁמֶשׁ⁩ ⁨כֶּלֶב⁩ ⁨לֵב⁩ ⁨גַּל⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨יָד⁩ ⁨גַּם⁩ ⁨סֵפֶר⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.b |
| ⁨כֶּלֶב⁩ | keh-lev | keh-lev | keh-lev: two beats. Read each beat, then slide them together. |  | ⁨זָהָב⁩ ⁨גַּן⁩ ⁨יֶלֶד⁩ ⁨דָּג⁩ ⁨לֶחֶם⁩ ⁨דָּבָר⁩ ⁨נֵר⁩ ⁨גָּמָל⁩ ⁨מִן⁩ ⁨עֵץ⁩ ⁨שֶׁמֶשׁ⁩ ⁨חָלָב⁩ ⁨לֵב⁩ ⁨גַּל⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨יָד⁩ ⁨גַּם⁩ ⁨סֵפֶר⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.b; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨שֶׁמֶשׁ⁩ | sheh-mesh | sheh-mesh | sheh-mesh: two beats. Read each beat, then slide them together. |  | ⁨זָהָב⁩ ⁨גַּן⁩ ⁨יֶלֶד⁩ ⁨דָּג⁩ ⁨לֶחֶם⁩ ⁨דָּבָר⁩ ⁨נֵר⁩ ⁨גָּמָל⁩ ⁨מִן⁩ ⁨עֵץ⁩ ⁨כֶּלֶב⁩ ⁨חָלָב⁩ ⁨לֵב⁩ ⁨גַּל⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨יָד⁩ ⁨גַּם⁩ ⁨סֵפֶר⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.b |
| ⁨דָּבָר⁩ | daw-vawr | daw-vawr | daw-vawr: two beats. Read each beat, then slide them together. |  | ⁨זָהָב⁩ ⁨גַּן⁩ ⁨יֶלֶד⁩ ⁨דָּג⁩ ⁨לֶחֶם⁩ ⁨שֶׁמֶשׁ⁩ ⁨נֵר⁩ ⁨גָּמָל⁩ ⁨מִן⁩ ⁨עֵץ⁩ ⁨כֶּלֶב⁩ ⁨חָלָב⁩ ⁨לֵב⁩ ⁨גַּל⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨יָד⁩ ⁨גַּם⁩ ⁨סֵפֶר⁩ | src/KriyahMore.html K2 LK.KRI.L02.02.b |

### W3.3 · The Vav has three jobs (`LK.KRI.L02.03.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨יוֹם⁩ | yohm | yohm | yohm: a Vav with a dot on top says oh. |  | ⁨נֵר⁩ ⁨חָלָב⁩ ⁨לֶחֶם⁩ ⁨כֶּלֶב⁩ ⁨גַּן⁩ ⁨זָהָב⁩ ⁨סַל⁩ ⁨טוֹב⁩ ⁨יֶלֶד⁩ ⁨דּוֹד⁩ ⁨מִן⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨קוֹל⁩ ⁨עֵץ⁩ ⁨דָּבָר⁩ ⁨גָּמָל⁩ ⁨סוּס⁩ ⁨שׁוּק⁩ ⁨יָד⁩ ⁨שֶׁמֶשׁ⁩ ⁨אוֹר⁩ ⁨הוּא⁩ ⁨שֵׁם⁩ ⁨גַּל⁩ ⁨דָּג⁩ ⁨שׁוֹפָר⁩ ⁨גַּם⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.a; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨סוּס⁩ | soos | soos | soos: a Vav with a dot in its middle says oo. |  | ⁨נֵר⁩ ⁨חָלָב⁩ ⁨לֶחֶם⁩ ⁨כֶּלֶב⁩ ⁨גַּן⁩ ⁨זָהָב⁩ ⁨סַל⁩ ⁨טוֹב⁩ ⁨יֶלֶד⁩ ⁨דּוֹד⁩ ⁨מִן⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨קוֹל⁩ ⁨עֵץ⁩ ⁨דָּבָר⁩ ⁨גָּמָל⁩ ⁨יוֹם⁩ ⁨שׁוּק⁩ ⁨יָד⁩ ⁨שֶׁמֶשׁ⁩ ⁨אוֹר⁩ ⁨הוּא⁩ ⁨שֵׁם⁩ ⁨גַּל⁩ ⁨דָּג⁩ ⁨שׁוֹפָר⁩ ⁨גַּם⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.a; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨טוֹב⁩ | tohv | tohv | tohv: a Vav with a dot on top says oh. |  | ⁨נֵר⁩ ⁨חָלָב⁩ ⁨לֶחֶם⁩ ⁨כֶּלֶב⁩ ⁨גַּן⁩ ⁨זָהָב⁩ ⁨סַל⁩ ⁨סוּס⁩ ⁨יֶלֶד⁩ ⁨דּוֹד⁩ ⁨מִן⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨קוֹל⁩ ⁨עֵץ⁩ ⁨דָּבָר⁩ ⁨גָּמָל⁩ ⁨יוֹם⁩ ⁨שׁוּק⁩ ⁨יָד⁩ ⁨שֶׁמֶשׁ⁩ ⁨אוֹר⁩ ⁨הוּא⁩ ⁨שֵׁם⁩ ⁨גַּל⁩ ⁨דָּג⁩ ⁨שׁוֹפָר⁩ ⁨גַּם⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.a |
| ⁨הוּא⁩ | hoo | hoo | hoo: a Vav with a dot in its middle says oo. |  | ⁨נֵר⁩ ⁨חָלָב⁩ ⁨לֶחֶם⁩ ⁨כֶּלֶב⁩ ⁨גַּן⁩ ⁨זָהָב⁩ ⁨סַל⁩ ⁨סוּס⁩ ⁨יֶלֶד⁩ ⁨דּוֹד⁩ ⁨מִן⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨קוֹל⁩ ⁨עֵץ⁩ ⁨דָּבָר⁩ ⁨גָּמָל⁩ ⁨יוֹם⁩ ⁨שׁוּק⁩ ⁨יָד⁩ ⁨שֶׁמֶשׁ⁩ ⁨אוֹר⁩ ⁨טוֹב⁩ ⁨שֵׁם⁩ ⁨גַּל⁩ ⁨דָּג⁩ ⁨שׁוֹפָר⁩ ⁨גַּם⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.a |
| ⁨אוֹר⁩ | ohr | ohr | ohr: a Vav with a dot on top says oh. |  | ⁨נֵר⁩ ⁨חָלָב⁩ ⁨לֶחֶם⁩ ⁨כֶּלֶב⁩ ⁨גַּן⁩ ⁨זָהָב⁩ ⁨סַל⁩ ⁨סוּס⁩ ⁨יֶלֶד⁩ ⁨דּוֹד⁩ ⁨מִן⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨קוֹל⁩ ⁨עֵץ⁩ ⁨דָּבָר⁩ ⁨גָּמָל⁩ ⁨יוֹם⁩ ⁨שׁוּק⁩ ⁨יָד⁩ ⁨שֶׁמֶשׁ⁩ ⁨הוּא⁩ ⁨טוֹב⁩ ⁨שֵׁם⁩ ⁨גַּל⁩ ⁨דָּג⁩ ⁨שׁוֹפָר⁩ ⁨גַּם⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.a |
| ⁨קוֹל⁩ | kohl | kohl | kohl: a Vav with a dot on top says oh. |  | ⁨נֵר⁩ ⁨חָלָב⁩ ⁨לֶחֶם⁩ ⁨כֶּלֶב⁩ ⁨גַּן⁩ ⁨זָהָב⁩ ⁨סַל⁩ ⁨סוּס⁩ ⁨יֶלֶד⁩ ⁨דּוֹד⁩ ⁨מִן⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨אוֹר⁩ ⁨עֵץ⁩ ⁨דָּבָר⁩ ⁨גָּמָל⁩ ⁨יוֹם⁩ ⁨שׁוּק⁩ ⁨יָד⁩ ⁨שֶׁמֶשׁ⁩ ⁨הוּא⁩ ⁨טוֹב⁩ ⁨שֵׁם⁩ ⁨גַּל⁩ ⁨דָּג⁩ ⁨שׁוֹפָר⁩ ⁨גַּם⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.a |
| ⁨שׁוּק⁩ | shook | shook | shook: a Vav with a dot in its middle says oo. |  | ⁨נֵר⁩ ⁨חָלָב⁩ ⁨לֶחֶם⁩ ⁨כֶּלֶב⁩ ⁨גַּן⁩ ⁨זָהָב⁩ ⁨סַל⁩ ⁨סוּס⁩ ⁨יֶלֶד⁩ ⁨דּוֹד⁩ ⁨מִן⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨אוֹר⁩ ⁨עֵץ⁩ ⁨דָּבָר⁩ ⁨גָּמָל⁩ ⁨יוֹם⁩ ⁨קוֹל⁩ ⁨יָד⁩ ⁨שֶׁמֶשׁ⁩ ⁨הוּא⁩ ⁨טוֹב⁩ ⁨שֵׁם⁩ ⁨גַּל⁩ ⁨דָּג⁩ ⁨שׁוֹפָר⁩ ⁨גַּם⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.a |
| ⁨דּוֹד⁩ | dohd | dohd | dohd: a Vav with a dot on top says oh. |  | ⁨נֵר⁩ ⁨חָלָב⁩ ⁨לֶחֶם⁩ ⁨כֶּלֶב⁩ ⁨גַּן⁩ ⁨זָהָב⁩ ⁨סַל⁩ ⁨סוּס⁩ ⁨יֶלֶד⁩ ⁨שׁוּק⁩ ⁨מִן⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨אוֹר⁩ ⁨עֵץ⁩ ⁨דָּבָר⁩ ⁨גָּמָל⁩ ⁨יוֹם⁩ ⁨קוֹל⁩ ⁨יָד⁩ ⁨שֶׁמֶשׁ⁩ ⁨הוּא⁩ ⁨טוֹב⁩ ⁨שֵׁם⁩ ⁨גַּל⁩ ⁨דָּג⁩ ⁨שׁוֹפָר⁩ ⁨גַּם⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.a |
| ⁨שׁוֹפָר⁩ | sho-fawr | sho-fawr | sho-fawr: a Vav with a dot on top says oh. |  | ⁨נֵר⁩ ⁨חָלָב⁩ ⁨לֶחֶם⁩ ⁨כֶּלֶב⁩ ⁨גַּן⁩ ⁨זָהָב⁩ ⁨סַל⁩ ⁨סוּס⁩ ⁨יֶלֶד⁩ ⁨שׁוּק⁩ ⁨מִן⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨אוֹר⁩ ⁨עֵץ⁩ ⁨דָּבָר⁩ ⁨גָּמָל⁩ ⁨יוֹם⁩ ⁨קוֹל⁩ ⁨יָד⁩ ⁨שֶׁמֶשׁ⁩ ⁨הוּא⁩ ⁨טוֹב⁩ ⁨שֵׁם⁩ ⁨גַּל⁩ ⁨דָּג⁩ ⁨דּוֹד⁩ ⁨גַּם⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.a |

### W3.4 · Quiet letters (`LK.KRI.L02.03.b`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨מָה⁩ | maw | maw | maw: the last letter has no nekudah. It is quiet. |  | ⁨שׁוּק⁩ ⁨שׁוֹפָר⁩ ⁨יָפֶה⁩ ⁨שָׂדֶה⁩ ⁨זֶה⁩ ⁨יֶלֶד⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨קָרָא⁩ ⁨דָּבָר⁩ ⁨קוֹל⁩ ⁨גַּם⁩ ⁨שֶׁמֶשׁ⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨הוּא⁩ ⁨זָהָב⁩ ⁨טוֹב⁩ ⁨תּוֹרָה⁩ ⁨סֵפֶר⁩ ⁨חָלָב⁩ ⁨דָּג⁩ ⁨יוֹם⁩ ⁨גַּן⁩ ⁨נֵר⁩ ⁨מִן⁩ ⁨גָּמָל⁩ ⁨כֶּלֶב⁩ ⁨לֹא⁩ ⁨עֵץ⁩ ⁨לֶחֶם⁩ ⁨לֵב⁩ ⁨יָד⁩ ⁨סוּס⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.b; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨לֹא⁩ | loh | loh | loh: the last letter has no nekudah. It is quiet. |  | ⁨שׁוּק⁩ ⁨שׁוֹפָר⁩ ⁨יָפֶה⁩ ⁨שָׂדֶה⁩ ⁨זֶה⁩ ⁨יֶלֶד⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨קָרָא⁩ ⁨דָּבָר⁩ ⁨קוֹל⁩ ⁨גַּם⁩ ⁨שֶׁמֶשׁ⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨הוּא⁩ ⁨זָהָב⁩ ⁨טוֹב⁩ ⁨תּוֹרָה⁩ ⁨סֵפֶר⁩ ⁨חָלָב⁩ ⁨דָּג⁩ ⁨יוֹם⁩ ⁨גַּן⁩ ⁨נֵר⁩ ⁨מִן⁩ ⁨גָּמָל⁩ ⁨כֶּלֶב⁩ ⁨מָה⁩ ⁨עֵץ⁩ ⁨לֶחֶם⁩ ⁨לֵב⁩ ⁨יָד⁩ ⁨סוּס⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.b; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨תּוֹרָה⁩ | toh-raw | toh-raw | toh-raw: the last letter has no nekudah. It is quiet. |  | ⁨שׁוּק⁩ ⁨שׁוֹפָר⁩ ⁨יָפֶה⁩ ⁨שָׂדֶה⁩ ⁨זֶה⁩ ⁨יֶלֶד⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨קָרָא⁩ ⁨דָּבָר⁩ ⁨קוֹל⁩ ⁨גַּם⁩ ⁨שֶׁמֶשׁ⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨הוּא⁩ ⁨זָהָב⁩ ⁨טוֹב⁩ ⁨לֹא⁩ ⁨סֵפֶר⁩ ⁨חָלָב⁩ ⁨דָּג⁩ ⁨יוֹם⁩ ⁨גַּן⁩ ⁨נֵר⁩ ⁨מִן⁩ ⁨גָּמָל⁩ ⁨כֶּלֶב⁩ ⁨מָה⁩ ⁨עֵץ⁩ ⁨לֶחֶם⁩ ⁨לֵב⁩ ⁨יָד⁩ ⁨סוּס⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.b |
| ⁨זֶה⁩ | zeh | zeh | zeh: the last letter has no nekudah. It is quiet. |  | ⁨שׁוּק⁩ ⁨שׁוֹפָר⁩ ⁨יָפֶה⁩ ⁨שָׂדֶה⁩ ⁨תּוֹרָה⁩ ⁨יֶלֶד⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨קָרָא⁩ ⁨דָּבָר⁩ ⁨קוֹל⁩ ⁨גַּם⁩ ⁨שֶׁמֶשׁ⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨הוּא⁩ ⁨זָהָב⁩ ⁨טוֹב⁩ ⁨לֹא⁩ ⁨סֵפֶר⁩ ⁨חָלָב⁩ ⁨דָּג⁩ ⁨יוֹם⁩ ⁨גַּן⁩ ⁨נֵר⁩ ⁨מִן⁩ ⁨גָּמָל⁩ ⁨כֶּלֶב⁩ ⁨מָה⁩ ⁨עֵץ⁩ ⁨לֶחֶם⁩ ⁨לֵב⁩ ⁨יָד⁩ ⁨סוּס⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.b |
| ⁨יָפֶה⁩ | yaw-feh | yaw-feh | yaw-feh: the last letter has no nekudah. It is quiet. |  | ⁨שׁוּק⁩ ⁨שׁוֹפָר⁩ ⁨זֶה⁩ ⁨שָׂדֶה⁩ ⁨תּוֹרָה⁩ ⁨יֶלֶד⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨קָרָא⁩ ⁨דָּבָר⁩ ⁨קוֹל⁩ ⁨גַּם⁩ ⁨שֶׁמֶשׁ⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨הוּא⁩ ⁨זָהָב⁩ ⁨טוֹב⁩ ⁨לֹא⁩ ⁨סֵפֶר⁩ ⁨חָלָב⁩ ⁨דָּג⁩ ⁨יוֹם⁩ ⁨גַּן⁩ ⁨נֵר⁩ ⁨מִן⁩ ⁨גָּמָל⁩ ⁨כֶּלֶב⁩ ⁨מָה⁩ ⁨עֵץ⁩ ⁨לֶחֶם⁩ ⁨לֵב⁩ ⁨יָד⁩ ⁨סוּס⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.b |
| ⁨בָּא⁩ | baw | baw | baw: the last letter has no nekudah. It is quiet. |  | ⁨שׁוּק⁩ ⁨שׁוֹפָר⁩ ⁨זֶה⁩ ⁨שָׂדֶה⁩ ⁨תּוֹרָה⁩ ⁨יֶלֶד⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨קָרָא⁩ ⁨דָּבָר⁩ ⁨קוֹל⁩ ⁨גַּם⁩ ⁨שֶׁמֶשׁ⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨הוּא⁩ ⁨זָהָב⁩ ⁨טוֹב⁩ ⁨לֹא⁩ ⁨סֵפֶר⁩ ⁨חָלָב⁩ ⁨דָּג⁩ ⁨יוֹם⁩ ⁨גַּן⁩ ⁨נֵר⁩ ⁨מִן⁩ ⁨גָּמָל⁩ ⁨כֶּלֶב⁩ ⁨מָה⁩ ⁨עֵץ⁩ ⁨לֶחֶם⁩ ⁨לֵב⁩ ⁨יָד⁩ ⁨סוּס⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.b |
| ⁨מֹשֶׁה⁩ | moh-sheh | moh-sheh | moh-sheh: the last letter has no nekudah. It is quiet. |  | ⁨שׁוּק⁩ ⁨שׁוֹפָר⁩ ⁨זֶה⁩ ⁨שָׂדֶה⁩ ⁨תּוֹרָה⁩ ⁨יֶלֶד⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨קָרָא⁩ ⁨דָּבָר⁩ ⁨קוֹל⁩ ⁨גַּם⁩ ⁨שֶׁמֶשׁ⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨הוּא⁩ ⁨זָהָב⁩ ⁨טוֹב⁩ ⁨לֹא⁩ ⁨סֵפֶר⁩ ⁨חָלָב⁩ ⁨דָּג⁩ ⁨יוֹם⁩ ⁨גַּן⁩ ⁨נֵר⁩ ⁨מִן⁩ ⁨גָּמָל⁩ ⁨כֶּלֶב⁩ ⁨מָה⁩ ⁨עֵץ⁩ ⁨לֶחֶם⁩ ⁨לֵב⁩ ⁨יָד⁩ ⁨סוּס⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.b; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨שָׂדֶה⁩ | saw-deh | saw-deh | saw-deh: the last letter has no nekudah. It is quiet. |  | ⁨שׁוּק⁩ ⁨שׁוֹפָר⁩ ⁨זֶה⁩ ⁨מֹשֶׁה⁩ ⁨תּוֹרָה⁩ ⁨יֶלֶד⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨קָרָא⁩ ⁨דָּבָר⁩ ⁨קוֹל⁩ ⁨גַּם⁩ ⁨שֶׁמֶשׁ⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨הוּא⁩ ⁨זָהָב⁩ ⁨טוֹב⁩ ⁨לֹא⁩ ⁨סֵפֶר⁩ ⁨חָלָב⁩ ⁨דָּג⁩ ⁨יוֹם⁩ ⁨גַּן⁩ ⁨נֵר⁩ ⁨מִן⁩ ⁨גָּמָל⁩ ⁨כֶּלֶב⁩ ⁨מָה⁩ ⁨עֵץ⁩ ⁨לֶחֶם⁩ ⁨לֵב⁩ ⁨יָד⁩ ⁨סוּס⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.b; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨קָרָא⁩ | kaw-raw | kaw-raw | kaw-raw: the last letter has no nekudah. It is quiet. |  | ⁨שׁוּק⁩ ⁨שׁוֹפָר⁩ ⁨זֶה⁩ ⁨מֹשֶׁה⁩ ⁨תּוֹרָה⁩ ⁨יֶלֶד⁩ ⁨שֵׁם⁩ ⁨סַל⁩ ⁨שָׂדֶה⁩ ⁨דָּבָר⁩ ⁨קוֹל⁩ ⁨גַּם⁩ ⁨שֶׁמֶשׁ⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨הוּא⁩ ⁨זָהָב⁩ ⁨טוֹב⁩ ⁨לֹא⁩ ⁨סֵפֶר⁩ ⁨חָלָב⁩ ⁨דָּג⁩ ⁨יוֹם⁩ ⁨גַּן⁩ ⁨נֵר⁩ ⁨מִן⁩ ⁨גָּמָל⁩ ⁨כֶּלֶב⁩ ⁨מָה⁩ ⁨עֵץ⁩ ⁨לֶחֶם⁩ ⁨לֵב⁩ ⁨יָד⁩ ⁨סוּס⁩ | src/KriyahMore.html K2 LK.KRI.L02.03.b |

### W3.5 · The dot in the middle (`LK.KRI.L02.05.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨שַׁבָּת⁩ | shab-bos | shab-bos | shab-bos: the dot in the middle closes one beat, opens the next. |  | ⁨מָה⁩ ⁨גַּם⁩ ⁨כֶּלֶב⁩ ⁨סוּס⁩ ⁨מִטָּה⁩ ⁨גַּל⁩ ⁨סֻכָה⁩ ⁨חָלָב⁩ ⁨קָרָא⁩ ⁨יֶלֶד⁩ ⁨טוֹב⁩ ⁨כִּסֵּא⁩ ⁨חָלָה⁩ ⁨עֵץ⁩ ⁨בָּא⁩ ⁨לֹא⁩ ⁨סַל⁩ ⁨שֶׁמֶשׁ⁩ ⁨סֻכָּה⁩ ⁨חַלָּה⁩ ⁨שָׂדֶה⁩ ⁨שׁוֹפָר⁩ ⁨דָּג⁩ ⁨דָּבָר⁩ ⁨זֶה⁩ ⁨גָּמָל⁩ ⁨שׁוּק⁩ ⁨מִן⁩ ⁨קוֹל⁩ ⁨סֵפֶר⁩ ⁨תּוֹרָה⁩ ⁨גַּן⁩ ⁨שֵׁם⁩ ⁨מֹשֶׁה⁩ ⁨נֵר⁩ ⁨יָפֶה⁩ | src/KriyahMore.html K2 LK.KRI.L02.05.a |
| ⁨אִמָּא⁩ | im-maw | im-maw | im-maw: the dot in the middle closes one beat, opens the next. |  | ⁨מָה⁩ ⁨גַּם⁩ ⁨כֶּלֶב⁩ ⁨סוּס⁩ ⁨מִטָּה⁩ ⁨גַּל⁩ ⁨סֻכָה⁩ ⁨חָלָב⁩ ⁨קָרָא⁩ ⁨יֶלֶד⁩ ⁨טוֹב⁩ ⁨כִּסֵּא⁩ ⁨חָלָה⁩ ⁨עֵץ⁩ ⁨בָּא⁩ ⁨לֹא⁩ ⁨סַל⁩ ⁨שֶׁמֶשׁ⁩ ⁨סֻכָּה⁩ ⁨חַלָּה⁩ ⁨שָׂדֶה⁩ ⁨שׁוֹפָר⁩ ⁨דָּג⁩ ⁨דָּבָר⁩ ⁨זֶה⁩ ⁨גָּמָל⁩ ⁨שׁוּק⁩ ⁨מִן⁩ ⁨קוֹל⁩ ⁨סֵפֶר⁩ ⁨תּוֹרָה⁩ ⁨גַּן⁩ ⁨שֵׁם⁩ ⁨מֹשֶׁה⁩ ⁨נֵר⁩ ⁨יָפֶה⁩ | src/KriyahMore.html K2 LK.KRI.L02.05.a; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨סֻכָּה⁩ | sook-kaw | sook-kaw | sook-kaw: the dot in the middle closes one beat, opens the next. | ⁨סֻכָה⁩ | ⁨סֻכָה⁩ ⁨מָה⁩ ⁨כֶּלֶב⁩ ⁨גַּל⁩ ⁨חָלָב⁩ ⁨קָרָא⁩ ⁨כִּסֵּא⁩ ⁨בָּא⁩ ⁨לֹא⁩ ⁨שֶׁמֶשׁ⁩ ⁨אִמָּא⁩ ⁨שָׂדֶה⁩ ⁨שׁוֹפָר⁩ ⁨דָּבָר⁩ ⁨מִן⁩ ⁨קוֹל⁩ ⁨סֵפֶר⁩ ⁨תּוֹרָה⁩ ⁨עֵץ⁩ ⁨מֹשֶׁה⁩ ⁨גַּם⁩ ⁨יָפֶה⁩ ⁨חָלָה⁩ ⁨חַלָּה⁩ ⁨סוּס⁩ ⁨גַּן⁩ | src/KriyahMore.html K2 LK.KRI.L02.05.a; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨חַלָּה⁩ | chal-law | chal-law | chal-law: the dot in the middle closes one beat, opens the next. | ⁨חָלָה⁩ | ⁨חָלָה⁩ ⁨מָה⁩ ⁨כֶּלֶב⁩ ⁨גַּל⁩ ⁨חָלָב⁩ ⁨קָרָא⁩ ⁨כִּסֵּא⁩ ⁨בָּא⁩ ⁨לֹא⁩ ⁨שֶׁמֶשׁ⁩ ⁨אִמָּא⁩ ⁨שָׂדֶה⁩ ⁨שׁוֹפָר⁩ ⁨דָּבָר⁩ ⁨מִן⁩ ⁨קוֹל⁩ ⁨סֵפֶר⁩ ⁨תּוֹרָה⁩ ⁨סֻכָה⁩ ⁨מֹשֶׁה⁩ ⁨גַּם⁩ ⁨יָפֶה⁩ ⁨סֻכָּה⁩ ⁨סוּס⁩ ⁨גַּן⁩ | src/KriyahMore.html K2 LK.KRI.L02.05.a |
| ⁨מִטָּה⁩ | mit-taw | mit-taw | mit-taw: the dot in the middle closes one beat, opens the next. |  | ⁨מָה⁩ ⁨גַּם⁩ ⁨כֶּלֶב⁩ ⁨סוּס⁩ ⁨חַלָּה⁩ ⁨גַּל⁩ ⁨סֻכָה⁩ ⁨חָלָב⁩ ⁨קָרָא⁩ ⁨יֶלֶד⁩ ⁨טוֹב⁩ ⁨כִּסֵּא⁩ ⁨חָלָה⁩ ⁨עֵץ⁩ ⁨בָּא⁩ ⁨לֹא⁩ ⁨סַל⁩ ⁨שֶׁמֶשׁ⁩ ⁨אִמָּא⁩ ⁨סֻכָּה⁩ ⁨שָׂדֶה⁩ ⁨שׁוֹפָר⁩ ⁨דָּג⁩ ⁨דָּבָר⁩ ⁨זֶה⁩ ⁨גָּמָל⁩ ⁨שׁוּק⁩ ⁨מִן⁩ ⁨קוֹל⁩ ⁨סֵפֶר⁩ ⁨תּוֹרָה⁩ ⁨גַּן⁩ ⁨שֵׁם⁩ ⁨מֹשֶׁה⁩ ⁨נֵר⁩ ⁨יָפֶה⁩ | src/KriyahMore.html K2 LK.KRI.L02.05.a |
| ⁨אַבָּא⁩ | ab-baw | ab-baw | ab-baw: the dot in the middle closes one beat, opens the next. |  | ⁨מָה⁩ ⁨גַּם⁩ ⁨כֶּלֶב⁩ ⁨סוּס⁩ ⁨חַלָּה⁩ ⁨גַּל⁩ ⁨סֻכָה⁩ ⁨חָלָב⁩ ⁨קָרָא⁩ ⁨יֶלֶד⁩ ⁨טוֹב⁩ ⁨כִּסֵּא⁩ ⁨חָלָה⁩ ⁨עֵץ⁩ ⁨בָּא⁩ ⁨לֹא⁩ ⁨סַל⁩ ⁨שֶׁמֶשׁ⁩ ⁨אִמָּא⁩ ⁨סֻכָּה⁩ ⁨שָׂדֶה⁩ ⁨שׁוֹפָר⁩ ⁨דָּג⁩ ⁨דָּבָר⁩ ⁨זֶה⁩ ⁨גָּמָל⁩ ⁨שׁוּק⁩ ⁨מִן⁩ ⁨קוֹל⁩ ⁨סֵפֶר⁩ ⁨תּוֹרָה⁩ ⁨גַּן⁩ ⁨שֵׁם⁩ ⁨מֹשֶׁה⁩ ⁨נֵר⁩ ⁨יָפֶה⁩ | src/KriyahMore.html K2 LK.KRI.L02.05.a |
| ⁨כִּסֵּא⁩ | kis-say | kis-say | kis-say: the dot in the middle closes one beat, opens the next. |  | ⁨מָה⁩ ⁨גַּם⁩ ⁨כֶּלֶב⁩ ⁨סוּס⁩ ⁨חַלָּה⁩ ⁨גַּל⁩ ⁨סֻכָה⁩ ⁨חָלָב⁩ ⁨קָרָא⁩ ⁨יֶלֶד⁩ ⁨טוֹב⁩ ⁨אַבָּא⁩ ⁨חָלָה⁩ ⁨עֵץ⁩ ⁨בָּא⁩ ⁨לֹא⁩ ⁨סַל⁩ ⁨שֶׁמֶשׁ⁩ ⁨אִמָּא⁩ ⁨סֻכָּה⁩ ⁨שָׂדֶה⁩ ⁨שׁוֹפָר⁩ ⁨דָּג⁩ ⁨דָּבָר⁩ ⁨זֶה⁩ ⁨גָּמָל⁩ ⁨שׁוּק⁩ ⁨מִן⁩ ⁨קוֹל⁩ ⁨סֵפֶר⁩ ⁨תּוֹרָה⁩ ⁨גַּן⁩ ⁨שֵׁם⁩ ⁨מֹשֶׁה⁩ ⁨נֵר⁩ ⁨יָפֶה⁩ | src/KriyahMore.html K2 LK.KRI.L02.05.a |
| ⁨סֻכָה⁩ | soo-chaw | soo-chaw | soo-chaw: no dot in the Kaf, so it says ch. | ⁨סֻכָּה⁩ | ⁨סֻכָּה⁩ ⁨מָה⁩ ⁨כֶּלֶב⁩ ⁨גַּל⁩ ⁨חָלָב⁩ ⁨קָרָא⁩ ⁨אַבָּא⁩ ⁨בָּא⁩ ⁨לֹא⁩ ⁨שֶׁמֶשׁ⁩ ⁨אִמָּא⁩ ⁨שָׂדֶה⁩ ⁨שׁוֹפָר⁩ ⁨דָּבָר⁩ ⁨מִן⁩ ⁨קוֹל⁩ ⁨סֵפֶר⁩ ⁨תּוֹרָה⁩ ⁨כִּסֵּא⁩ ⁨מֹשֶׁה⁩ ⁨גַּם⁩ ⁨יָפֶה⁩ ⁨חָלָה⁩ ⁨סוּס⁩ ⁨גַּן⁩ | src/KriyahMore.html K2 LK.KRI.L02.05.a |
| ⁨חָלָה⁩ | chaw-law | chaw-law | chaw-law: no dot in the Lamed. Two open beats. | ⁨חַלָּה⁩ | ⁨חַלָּה⁩ ⁨מָה⁩ ⁨כֶּלֶב⁩ ⁨גַּל⁩ ⁨חָלָב⁩ ⁨קָרָא⁩ ⁨אַבָּא⁩ ⁨בָּא⁩ ⁨לֹא⁩ ⁨שֶׁמֶשׁ⁩ ⁨אִמָּא⁩ ⁨שָׂדֶה⁩ ⁨שׁוֹפָר⁩ ⁨דָּבָר⁩ ⁨מִן⁩ ⁨קוֹל⁩ ⁨סֵפֶר⁩ ⁨תּוֹרָה⁩ ⁨כִּסֵּא⁩ ⁨מֹשֶׁה⁩ ⁨גַּם⁩ ⁨יָפֶה⁩ ⁨סֻכָה⁩ ⁨סֻכָּה⁩ ⁨סוּס⁩ ⁨גַּן⁩ | src/KriyahMore.html K2 LK.KRI.L02.05.a |

### W3.6 · First real words (`LK.KRI.L02.06.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨שָׁלוֹם⁩ | shaw-lohm | shaw-lohm | shaw-lohm: read it beat by beat, then say the whole word. |  | ⁨מִן⁩ ⁨שַׁבָּת⁩ ⁨קָרָא⁩ ⁨גַּם⁩ ⁨בָּרוּךְ⁩ ⁨שׁוּק⁩ ⁨לֹא⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨דָּבָר⁩ ⁨חֶסֶד⁩ ⁨חֲנֻכָּה⁩ ⁨יֶלֶד⁩ ⁨זָהָב⁩ ⁨מָה⁩ ⁨חָלָה⁩ ⁨סֻכָּה⁩ ⁨שֶׁמֶשׁ⁩ ⁨אַבָּא⁩ ⁨סֻכָה⁩ ⁨בָּא⁩ ⁨אֱמֶת⁩ ⁨סַל⁩ ⁨טוֹב⁩ ⁨יָד⁩ ⁨אוֹר⁩ ⁨אַבְרָהָם⁩ ⁨לֶחֶם⁩ ⁨מֹשֶׁה⁩ ⁨יוֹם⁩ ⁨תּוֹרָה⁩ ⁨חַלָּה⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨כִּסֵּא⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨קוֹל⁩ ⁨לֵב⁩ ⁨שׁוֹפָר⁩ | src/KriyahMore.html K2 LK.KRI.L02.06.a |
| ⁨אָמֵן⁩ | aw-mayn | aw-mayn | aw-mayn: read it beat by beat, then say the whole word. |  | ⁨מִן⁩ ⁨שַׁבָּת⁩ ⁨קָרָא⁩ ⁨גַּם⁩ ⁨בָּרוּךְ⁩ ⁨שׁוּק⁩ ⁨לֹא⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨דָּבָר⁩ ⁨חֶסֶד⁩ ⁨חֲנֻכָּה⁩ ⁨יֶלֶד⁩ ⁨זָהָב⁩ ⁨מָה⁩ ⁨חָלָה⁩ ⁨סֻכָּה⁩ ⁨שֶׁמֶשׁ⁩ ⁨אַבָּא⁩ ⁨סֻכָה⁩ ⁨בָּא⁩ ⁨אֱמֶת⁩ ⁨סַל⁩ ⁨טוֹב⁩ ⁨יָד⁩ ⁨אוֹר⁩ ⁨אַבְרָהָם⁩ ⁨לֶחֶם⁩ ⁨מֹשֶׁה⁩ ⁨יוֹם⁩ ⁨תּוֹרָה⁩ ⁨חַלָּה⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨כִּסֵּא⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨קוֹל⁩ ⁨לֵב⁩ ⁨שׁוֹפָר⁩ | src/KriyahMore.html K2 LK.KRI.L02.06.a |
| ⁨מִצְוָה⁩ | mitz-vaw | mitz-vaw | mitz-vaw: read it beat by beat, then say the whole word. |  | ⁨מִן⁩ ⁨שַׁבָּת⁩ ⁨קָרָא⁩ ⁨גַּם⁩ ⁨בָּרוּךְ⁩ ⁨שׁוּק⁩ ⁨לֹא⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨דָּבָר⁩ ⁨חֶסֶד⁩ ⁨חֲנֻכָּה⁩ ⁨יֶלֶד⁩ ⁨זָהָב⁩ ⁨מָה⁩ ⁨חָלָה⁩ ⁨סֻכָּה⁩ ⁨שֶׁמֶשׁ⁩ ⁨אַבָּא⁩ ⁨סֻכָה⁩ ⁨בָּא⁩ ⁨אֱמֶת⁩ ⁨סַל⁩ ⁨טוֹב⁩ ⁨יָד⁩ ⁨אוֹר⁩ ⁨אַבְרָהָם⁩ ⁨לֶחֶם⁩ ⁨מֹשֶׁה⁩ ⁨יוֹם⁩ ⁨תּוֹרָה⁩ ⁨חַלָּה⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨כִּסֵּא⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨קוֹל⁩ ⁨לֵב⁩ ⁨שׁוֹפָר⁩ | src/KriyahMore.html K2 LK.KRI.L02.06.a |
| ⁨אַבְרָהָם⁩ | av-raw-hawm | av-raw-hawm | av-raw-hawm: read it beat by beat, then say the whole word. |  | ⁨מִן⁩ ⁨שַׁבָּת⁩ ⁨קָרָא⁩ ⁨גַּם⁩ ⁨בָּרוּךְ⁩ ⁨שׁוּק⁩ ⁨לֹא⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨דָּבָר⁩ ⁨חֶסֶד⁩ ⁨חֲנֻכָּה⁩ ⁨יֶלֶד⁩ ⁨זָהָב⁩ ⁨מָה⁩ ⁨חָלָה⁩ ⁨סֻכָּה⁩ ⁨שֶׁמֶשׁ⁩ ⁨אַבָּא⁩ ⁨סֻכָה⁩ ⁨בָּא⁩ ⁨אֱמֶת⁩ ⁨סַל⁩ ⁨טוֹב⁩ ⁨יָד⁩ ⁨אוֹר⁩ ⁨מִצְוָה⁩ ⁨לֶחֶם⁩ ⁨מֹשֶׁה⁩ ⁨יוֹם⁩ ⁨תּוֹרָה⁩ ⁨חַלָּה⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨כִּסֵּא⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨קוֹל⁩ ⁨לֵב⁩ ⁨שׁוֹפָר⁩ | src/KriyahMore.html K2 LK.KRI.L02.06.a; pieces: src/OneBiteDataKodesh.html / KriyahMore.html tiles |
| ⁨אֱמֶת⁩ | eh-mes | eh-mes | eh-mes: read it beat by beat, then say the whole word. |  | ⁨מִן⁩ ⁨שַׁבָּת⁩ ⁨קָרָא⁩ ⁨גַּם⁩ ⁨בָּרוּךְ⁩ ⁨שׁוּק⁩ ⁨לֹא⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨דָּבָר⁩ ⁨חֶסֶד⁩ ⁨חֲנֻכָּה⁩ ⁨יֶלֶד⁩ ⁨זָהָב⁩ ⁨מָה⁩ ⁨חָלָה⁩ ⁨סֻכָּה⁩ ⁨שֶׁמֶשׁ⁩ ⁨אַבָּא⁩ ⁨סֻכָה⁩ ⁨בָּא⁩ ⁨אַבְרָהָם⁩ ⁨סַל⁩ ⁨טוֹב⁩ ⁨יָד⁩ ⁨אוֹר⁩ ⁨מִצְוָה⁩ ⁨לֶחֶם⁩ ⁨מֹשֶׁה⁩ ⁨יוֹם⁩ ⁨תּוֹרָה⁩ ⁨חַלָּה⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨כִּסֵּא⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨קוֹל⁩ ⁨לֵב⁩ ⁨שׁוֹפָר⁩ | src/KriyahMore.html K2 LK.KRI.L02.06.a |
| ⁨חֶסֶד⁩ | cheh-sed | cheh-sed | cheh-sed: read it beat by beat, then say the whole word. |  | ⁨מִן⁩ ⁨שַׁבָּת⁩ ⁨קָרָא⁩ ⁨גַּם⁩ ⁨בָּרוּךְ⁩ ⁨שׁוּק⁩ ⁨לֹא⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨דָּבָר⁩ ⁨אֱמֶת⁩ ⁨חֲנֻכָּה⁩ ⁨יֶלֶד⁩ ⁨זָהָב⁩ ⁨מָה⁩ ⁨חָלָה⁩ ⁨סֻכָּה⁩ ⁨שֶׁמֶשׁ⁩ ⁨אַבָּא⁩ ⁨סֻכָה⁩ ⁨בָּא⁩ ⁨אַבְרָהָם⁩ ⁨סַל⁩ ⁨טוֹב⁩ ⁨יָד⁩ ⁨אוֹר⁩ ⁨מִצְוָה⁩ ⁨לֶחֶם⁩ ⁨מֹשֶׁה⁩ ⁨יוֹם⁩ ⁨תּוֹרָה⁩ ⁨חַלָּה⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨כִּסֵּא⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨קוֹל⁩ ⁨לֵב⁩ ⁨שׁוֹפָר⁩ | src/KriyahMore.html K2 LK.KRI.L02.06.a |
| ⁨בָּרוּךְ⁩ | baw-rooch | baw-rooch | baw-rooch: read it beat by beat, then say the whole word. |  | ⁨מִן⁩ ⁨שַׁבָּת⁩ ⁨קָרָא⁩ ⁨גַּם⁩ ⁨חֶסֶד⁩ ⁨שׁוּק⁩ ⁨לֹא⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨דָּבָר⁩ ⁨אֱמֶת⁩ ⁨חֲנֻכָּה⁩ ⁨יֶלֶד⁩ ⁨זָהָב⁩ ⁨מָה⁩ ⁨חָלָה⁩ ⁨סֻכָּה⁩ ⁨שֶׁמֶשׁ⁩ ⁨אַבָּא⁩ ⁨סֻכָה⁩ ⁨בָּא⁩ ⁨אַבְרָהָם⁩ ⁨סַל⁩ ⁨טוֹב⁩ ⁨יָד⁩ ⁨אוֹר⁩ ⁨מִצְוָה⁩ ⁨לֶחֶם⁩ ⁨מֹשֶׁה⁩ ⁨יוֹם⁩ ⁨תּוֹרָה⁩ ⁨חַלָּה⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨כִּסֵּא⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨קוֹל⁩ ⁨לֵב⁩ ⁨שׁוֹפָר⁩ | src/KriyahMore.html K2 LK.KRI.L02.06.a |
| ⁨חֲנֻכָּה⁩ | cha-noo-kaw | cha-noo-kaw | cha-noo-kaw: read it beat by beat, then say the whole word. |  | ⁨מִן⁩ ⁨שַׁבָּת⁩ ⁨קָרָא⁩ ⁨גַּם⁩ ⁨חֶסֶד⁩ ⁨שׁוּק⁩ ⁨לֹא⁩ ⁨דּוֹד⁩ ⁨גַּל⁩ ⁨דָּבָר⁩ ⁨אֱמֶת⁩ ⁨בָּרוּךְ⁩ ⁨יֶלֶד⁩ ⁨זָהָב⁩ ⁨מָה⁩ ⁨חָלָה⁩ ⁨סֻכָּה⁩ ⁨שֶׁמֶשׁ⁩ ⁨אַבָּא⁩ ⁨סֻכָה⁩ ⁨בָּא⁩ ⁨אַבְרָהָם⁩ ⁨סַל⁩ ⁨טוֹב⁩ ⁨יָד⁩ ⁨אוֹר⁩ ⁨מִצְוָה⁩ ⁨לֶחֶם⁩ ⁨מֹשֶׁה⁩ ⁨יוֹם⁩ ⁨תּוֹרָה⁩ ⁨חַלָּה⁩ ⁨נֵר⁩ ⁨עֵץ⁩ ⁨כִּסֵּא⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨קוֹל⁩ ⁨לֵב⁩ ⁨שׁוֹפָר⁩ | src/KriyahMore.html K2 LK.KRI.L02.06.a |


## Tricky Dunes (W4)

### W4.1 · The sneaky Patach (`LK.KRI.L03.02.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨נֹחַ⁩ | (rule) | lesson's answer: **Ah sneaks in first** | At the very end: ah first, then the letter. |  | Read the normal way | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 1) |
| ⁨רוּחַ⁩ | (rule) | lesson's answer: **Ah sneaks in first** | At the very end: ah first, then the letter. |  | Read the normal way | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 1) |
| ⁨הַגָּבִיעַ⁩ | (rule) | lesson's answer: **Ah sneaks in first** | At the very end: ah first, then the letter. |  | Read the normal way | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 1) |
| ⁨וַיִּסַּע⁩ | (rule) | lesson's answer: **Read the normal way** | At the very end: ah first, then the letter. |  | Ah sneaks in first | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 1) |
| ⁨שָׁבַע⁩ | (rule) | lesson's answer: **Read the normal way** | At the very end: ah first, then the letter. |  | Ah sneaks in first | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 1) |
| ⁨בָרַח⁩ | (rule) | lesson's answer: **Read the normal way** | At the very end: ah first, then the letter. |  | Ah sneaks in first | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 1) |
| ⁨אִשָּׁבֵֽעַ⁩ | (rule) | lesson's answer: **Under the very last letter** | At the very end: ah first, then the letter. |  | Under an earlier letter | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 2) |
| ⁨וְנָסוֹעַ⁩ | (rule) | lesson's answer: **Under the very last letter** | At the very end: ah first, then the letter. |  | Under an earlier letter | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 2) |
| ⁨שֹׁמֵעַ⁩ | (rule) | lesson's answer: **Under the very last letter** | At the very end: ah first, then the letter. |  | Under an earlier letter | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 2) |
| ⁨וַיִּסַּע⁩ | (rule) | lesson's answer: **Under an earlier letter** | At the very end: ah first, then the letter. |  | Under the very last letter | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 2) |
| ⁨מַיִם⁩ | (rule) | lesson's answer: **Under an earlier letter** | At the very end: ah first, then the letter. |  | Under the very last letter | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 2) |
| ⁨שָׁבַע⁩ | (rule) | lesson's answer: **Under an earlier letter** | At the very end: ah first, then the letter. |  | Under the very last letter | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 2) |
| ⁨אִשָּׁבֵֽעַ⁩ | (rule) | lesson's answer: **Has a sneaky ah** | At the very end: ah first, then the letter. |  | No sneaky ah | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 3) |
| ⁨וַיֹּאמֶר⁩ | (rule) | lesson's answer: **No sneaky ah** | At the very end: ah first, then the letter. |  | Has a sneaky ah | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 3) |
| ⁨אַבְרָהָם⁩ | (rule) | lesson's answer: **No sneaky ah** | At the very end: ah first, then the letter. |  | Has a sneaky ah | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 3) |
| ⁨אָנֹכִי⁩ | (rule) | lesson's answer: **No sneaky ah** | At the very end: ah first, then the letter. |  | Has a sneaky ah | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, sort 3) |
| ⁨נֹחַ⁩ | No-ach | No-ach | No-ach: At the very end: ah first, then the letter. |  | ⁨בָּא⁩ ⁨לֶחֶם⁩ ⁨יָפֶה⁩ ⁨גַּל⁩ ⁨קָרָא⁩ ⁨מִצְוָה⁩ ⁨רוּחַ⁩ ⁨סֵפֶר⁩ ⁨שָׂדֶה⁩ ⁨שׁוּק⁩ ⁨תּוֹרָה⁩ ⁨עֵץ⁩ ⁨לֵב⁩ ⁨אַבָּא⁩ ⁨נֵר⁩ ⁨חֶסֶד⁩ ⁨דָּבָר⁩ ⁨סַל⁩ ⁨חָלָה⁩ ⁨כֶּלֶב⁩ ⁨יֶלֶד⁩ ⁨אַבְרָהָם⁩ ⁨כִּסֵּא⁩ ⁨חָלָב⁩ ⁨מֹשֶׁה⁩ ⁨גַּן⁩ ⁨שׁוֹפָר⁩ ⁨מִן⁩ ⁨סֻכָה⁩ ⁨אִמָּא⁩ ⁨זֶה⁩ ⁨סֻכָּה⁩ ⁨שֵׁם⁩ ⁨אָמֵן⁩ ⁨דּוֹד⁩ ⁨מִטָּה⁩ ⁨חַלָּה⁩ ⁨הוּא⁩ ⁨גָּמָל⁩ ⁨יָד⁩ ⁨בָרַח⁩ ⁨יוֹם⁩ | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, match) |
| ⁨רוּחַ⁩ | Roo-ach | Roo-ach | Roo-ach: At the very end: ah first, then the letter. |  | ⁨בָּא⁩ ⁨לֶחֶם⁩ ⁨יָפֶה⁩ ⁨גַּל⁩ ⁨קָרָא⁩ ⁨מִצְוָה⁩ ⁨נֹחַ⁩ ⁨סֵפֶר⁩ ⁨שָׂדֶה⁩ ⁨שׁוּק⁩ ⁨תּוֹרָה⁩ ⁨עֵץ⁩ ⁨לֵב⁩ ⁨אַבָּא⁩ ⁨נֵר⁩ ⁨חֶסֶד⁩ ⁨דָּבָר⁩ ⁨סַל⁩ ⁨חָלָה⁩ ⁨כֶּלֶב⁩ ⁨יֶלֶד⁩ ⁨אַבְרָהָם⁩ ⁨כִּסֵּא⁩ ⁨חָלָב⁩ ⁨מֹשֶׁה⁩ ⁨גַּן⁩ ⁨שׁוֹפָר⁩ ⁨מִן⁩ ⁨סֻכָה⁩ ⁨אִמָּא⁩ ⁨זֶה⁩ ⁨סֻכָּה⁩ ⁨שֵׁם⁩ ⁨אָמֵן⁩ ⁨דּוֹד⁩ ⁨מִטָּה⁩ ⁨חַלָּה⁩ ⁨הוּא⁩ ⁨גָּמָל⁩ ⁨יָד⁩ ⁨בָרַח⁩ ⁨יוֹם⁩ | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, match) |
| ⁨בָרַח⁩ | vaw-rach | vaw-rach | vaw-rach: At the very end: ah first, then the letter. |  | ⁨בָּא⁩ ⁨לֶחֶם⁩ ⁨יָפֶה⁩ ⁨גַּל⁩ ⁨קָרָא⁩ ⁨מִצְוָה⁩ ⁨נֹחַ⁩ ⁨סֵפֶר⁩ ⁨שָׂדֶה⁩ ⁨שׁוּק⁩ ⁨תּוֹרָה⁩ ⁨עֵץ⁩ ⁨לֵב⁩ ⁨אַבָּא⁩ ⁨נֵר⁩ ⁨חֶסֶד⁩ ⁨דָּבָר⁩ ⁨סַל⁩ ⁨חָלָה⁩ ⁨כֶּלֶב⁩ ⁨יֶלֶד⁩ ⁨אַבְרָהָם⁩ ⁨כִּסֵּא⁩ ⁨חָלָב⁩ ⁨מֹשֶׁה⁩ ⁨גַּן⁩ ⁨שׁוֹפָר⁩ ⁨מִן⁩ ⁨סֻכָה⁩ ⁨אִמָּא⁩ ⁨זֶה⁩ ⁨סֻכָּה⁩ ⁨שֵׁם⁩ ⁨אָמֵן⁩ ⁨דּוֹד⁩ ⁨מִטָּה⁩ ⁨חַלָּה⁩ ⁨הוּא⁩ ⁨גָּמָל⁩ ⁨יָד⁩ ⁨רוּחַ⁩ ⁨יוֹם⁩ | src/OneBiteDataKodesh.html line 228 (LK.KRI.L03.02.a, match) |

### W4.2 · A Hei with a dot (`LK.KRI.L03.03.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨לָהּ⁩ | (rule) | lesson's answer: **Breathe out h** | Dot inside: breathe out h. Empty: quiet. |  | Quiet Hei | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 1) |
| ⁨שְׁמָהּ⁩ | (rule) | lesson's answer: **Breathe out h** | Dot inside: breathe out h. Empty: quiet. |  | Quiet Hei | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 1) |
| ⁨כַּדָּהּ⁩ | (rule) | lesson's answer: **Breathe out h** | Dot inside: breathe out h. Empty: quiet. |  | Quiet Hei | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 1) |
| ⁨שָׂפָה⁩ | (rule) | lesson's answer: **Quiet Hei** | Dot inside: breathe out h. Empty: quiet. |  | Breathe out h | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 1) |
| ⁨דִּינָֽה⁩ | (rule) | lesson's answer: **Quiet Hei** | Dot inside: breathe out h. Empty: quiet. |  | Breathe out h | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 1) |
| ⁨אִשָּׁה⁩ | (rule) | lesson's answer: **Quiet Hei** | Dot inside: breathe out h. Empty: quiet. |  | Breathe out h | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 1) |
| ⁨בָֽהּ⁩ | (rule) | lesson's answer: **Breathe out h** | Dot inside: breathe out h. Empty: quiet. |  | Quiet Hei | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 2) |
| ⁨לִקְרָאתָהּ⁩ | (rule) | lesson's answer: **Breathe out h** | Dot inside: breathe out h. Empty: quiet. |  | Quiet Hei | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 2) |
| ⁨וּלְרׇחְבָּהּ⁩ | (rule) | lesson's answer: **Breathe out h** | Dot inside: breathe out h. Empty: quiet. |  | Quiet Hei | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 2) |
| ⁨עֲקָרָה⁩ | (rule) | lesson's answer: **Quiet Hei** | Dot inside: breathe out h. Empty: quiet. |  | Breathe out h | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 2) |
| ⁨קְטוּרָֽה⁩ | (rule) | lesson's answer: **Quiet Hei** | Dot inside: breathe out h. Empty: quiet. |  | Breathe out h | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 2) |
| ⁨חָרָֽנָה⁩ | (rule) | lesson's answer: **Quiet Hei** | Dot inside: breathe out h. Empty: quiet. |  | Breathe out h | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 2) |
| ⁨לָהּ⁩ | (rule) | lesson's answer: **Last Hei speaks** | Dot inside: breathe out h. Empty: quiet. |  | No speaking Hei | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 3) |
| ⁨וַתְּהִי⁩ | (rule) | lesson's answer: **No speaking Hei** | Dot inside: breathe out h. Empty: quiet. |  | Last Hei speaks | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 3) |
| ⁨שָׂרַי⁩ | (rule) | lesson's answer: **No speaking Hei** | Dot inside: breathe out h. Empty: quiet. |  | Last Hei speaks | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 3) |
| ⁨עֲקָרָה⁩ | (rule) | lesson's answer: **No speaking Hei** | Dot inside: breathe out h. Empty: quiet. |  | Last Hei speaks | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 3) |
| ⁨אֵין⁩ | (rule) | lesson's answer: **No speaking Hei** | Dot inside: breathe out h. Empty: quiet. |  | Last Hei speaks | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 3) |
| ⁨וָלָֽד⁩ | (rule) | lesson's answer: **No speaking Hei** | Dot inside: breathe out h. Empty: quiet. |  | Last Hei speaks | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, sort 3) |
| ⁨כַּדָּהּ⁩ | kad-dawh | kad-dawh | kad-dawh: Dot inside: breathe out h. Empty: quiet. |  | ⁨לֶחֶם⁩ ⁨יוֹם⁩ ⁨שָׁלוֹם⁩ ⁨אִמָּא⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨מִצְוָה⁩ ⁨מִטָּה⁩ ⁨שׁוֹפָר⁩ ⁨מָה⁩ ⁨זֶה⁩ ⁨שַׁבָּת⁩ ⁨אַבָּא⁩ ⁨בָרַח⁩ ⁨זָהָב⁩ ⁨נֹחַ⁩ ⁨חֶסֶד⁩ ⁨חֲנֻכָּה⁩ ⁨אוֹר⁩ ⁨יָפֶה⁩ ⁨בָּא⁩ ⁨נֵר⁩ ⁨גַּם⁩ ⁨טוֹב⁩ ⁨אֱמֶת⁩ ⁨קָרָא⁩ ⁨הוּא⁩ ⁨דָּג⁩ ⁨עֵץ⁩ ⁨יֶלֶד⁩ ⁨חָלָה⁩ ⁨שֶׁמֶשׁ⁩ ⁨דָּבָר⁩ ⁨לֹא⁩ ⁨דּוֹד⁩ ⁨שֵׁם⁩ ⁨חָלָב⁩ ⁨שָׂדֶה⁩ ⁨כִּסֵּא⁩ ⁨בָּרוּךְ⁩ ⁨סַל⁩ ⁨אָמֵן⁩ ⁨רוּחַ⁩ ⁨תּוֹרָה⁩ ⁨סֻכָּה⁩ ⁨גַּל⁩ ⁨מֹשֶׁה⁩ ⁨כֶּלֶב⁩ | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, match) |
| ⁨אִשָּׁה⁩ | ish-shaw | ish-shaw | ish-shaw: Dot inside: breathe out h. Empty: quiet. |  | ⁨לֶחֶם⁩ ⁨יוֹם⁩ ⁨שָׁלוֹם⁩ ⁨אִמָּא⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨מִצְוָה⁩ ⁨מִטָּה⁩ ⁨שׁוֹפָר⁩ ⁨מָה⁩ ⁨זֶה⁩ ⁨שַׁבָּת⁩ ⁨אַבָּא⁩ ⁨בָרַח⁩ ⁨זָהָב⁩ ⁨נֹחַ⁩ ⁨חֶסֶד⁩ ⁨חֲנֻכָּה⁩ ⁨אוֹר⁩ ⁨יָפֶה⁩ ⁨בָּא⁩ ⁨נֵר⁩ ⁨גַּם⁩ ⁨טוֹב⁩ ⁨אֱמֶת⁩ ⁨קָרָא⁩ ⁨הוּא⁩ ⁨דָּג⁩ ⁨עֵץ⁩ ⁨יֶלֶד⁩ ⁨חָלָה⁩ ⁨שֶׁמֶשׁ⁩ ⁨דָּבָר⁩ ⁨לֹא⁩ ⁨דּוֹד⁩ ⁨שֵׁם⁩ ⁨חָלָב⁩ ⁨שָׂדֶה⁩ ⁨כִּסֵּא⁩ ⁨בָּרוּךְ⁩ ⁨סַל⁩ ⁨אָמֵן⁩ ⁨רוּחַ⁩ ⁨תּוֹרָה⁩ ⁨סֻכָּה⁩ ⁨גַּל⁩ ⁨מֹשֶׁה⁩ ⁨כֶּלֶב⁩ | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, match) |
| ⁨אִמָּהּ⁩ | im-mawh | im-mawh | im-mawh: Dot inside: breathe out h. Empty: quiet. |  | ⁨לֶחֶם⁩ ⁨יוֹם⁩ ⁨שָׁלוֹם⁩ ⁨אִמָּא⁩ ⁨סֵפֶר⁩ ⁨לֵב⁩ ⁨מִצְוָה⁩ ⁨מִטָּה⁩ ⁨שׁוֹפָר⁩ ⁨מָה⁩ ⁨זֶה⁩ ⁨שַׁבָּת⁩ ⁨אַבָּא⁩ ⁨בָרַח⁩ ⁨זָהָב⁩ ⁨נֹחַ⁩ ⁨חֶסֶד⁩ ⁨חֲנֻכָּה⁩ ⁨אוֹר⁩ ⁨יָפֶה⁩ ⁨בָּא⁩ ⁨נֵר⁩ ⁨גַּם⁩ ⁨טוֹב⁩ ⁨אֱמֶת⁩ ⁨קָרָא⁩ ⁨הוּא⁩ ⁨דָּג⁩ ⁨עֵץ⁩ ⁨יֶלֶד⁩ ⁨חָלָה⁩ ⁨שֶׁמֶשׁ⁩ ⁨דָּבָר⁩ ⁨לֹא⁩ ⁨דּוֹד⁩ ⁨שֵׁם⁩ ⁨חָלָב⁩ ⁨שָׂדֶה⁩ ⁨כִּסֵּא⁩ ⁨בָּרוּךְ⁩ ⁨סַל⁩ ⁨אָמֵן⁩ ⁨רוּחַ⁩ ⁨תּוֹרָה⁩ ⁨סֻכָּה⁩ ⁨גַּל⁩ ⁨מֹשֶׁה⁩ ⁨כֶּלֶב⁩ | src/OneBiteDataKodesh.html line 255 (LK.KRI.L03.03.a, match) |

### W4.3 · Sheva in the middle (`LK.KRI.L03.04.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨מִבְּאֵר⁩ | (rule) | lesson's answer: **Sheva is read** | Shut, then open. A strong dot opens it too. |  | Sheva is quiet | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 1) |
| ⁨הַדְּבָרִים⁩ | (rule) | lesson's answer: **Sheva is read** | Shut, then open. A strong dot opens it too. |  | Sheva is quiet | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 1) |
| ⁨הַשְּׁלִישִׁי⁩ | (rule) | lesson's answer: **Sheva is read** | Shut, then open. A strong dot opens it too. |  | Sheva is quiet | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 1) |
| ⁨לִשְׁאֹב⁩ | (rule) | lesson's answer: **Sheva is quiet** | Shut, then open. A strong dot opens it too. |  | Sheva is read | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 1) |
| ⁨יִשְׂרָאֵל⁩ | (rule) | lesson's answer: **Sheva is quiet** | Shut, then open. A strong dot opens it too. |  | Sheva is read | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 1) |
| ⁨אַבְרָהָם⁩ | (rule) | lesson's answer: **Sheva is quiet** | Shut, then open. A strong dot opens it too. |  | Sheva is read | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 1) |
| ⁨הַגְּמַלִּים⁩ | (rule) | lesson's answer: **Read the Sheva** | Shut, then open. A strong dot opens it too. |  | Keep it quiet | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 2) |
| ⁨הַשְּׁפָחוֹת⁩ | (rule) | lesson's answer: **Read the Sheva** | Shut, then open. A strong dot opens it too. |  | Keep it quiet | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 2) |
| ⁨כַּדְּבָרִים⁩ | (rule) | lesson's answer: **Read the Sheva** | Shut, then open. A strong dot opens it too. |  | Keep it quiet | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 2) |
| ⁨וַתִּשְׁאַב⁩ | (rule) | lesson's answer: **Keep it quiet** | Shut, then open. A strong dot opens it too. |  | Read the Sheva | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 2) |
| ⁨אַבְרָם⁩ | (rule) | lesson's answer: **Keep it quiet** | Shut, then open. A strong dot opens it too. |  | Read the Sheva | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 2) |
| ⁨וַיִּשְׁתַּחוּ⁩ | (rule) | lesson's answer: **Keep it quiet** | Shut, then open. A strong dot opens it too. |  | Read the Sheva | src/OneBiteDataKodesh.html line 282 (LK.KRI.L03.04.a, sort 2) |

### W4.4 · Tricky dots (`LK.KRI.L03.05.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨מִצְוֺתַי⁩ | (rule) | lesson's answer: **Vav says vo** | Check the letter before! |  | Vav says only oh | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 1) |
| ⁨עֲוֺן⁩ | (rule) | lesson's answer: **Vav says vo** | Check the letter before! |  | Vav says only oh | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 1) |
| ⁨חֻקּוֹתַי⁩ | (rule) | lesson's answer: **Vav says only oh** | Check the letter before! |  | Vav says vo | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 1) |
| ⁨וְתוֹרֹתָֽי⁩ | (rule) | lesson's answer: **Vav says only oh** | Check the letter before! |  | Vav says vo | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 1) |
| ⁨הַגּוֹיִם⁩ | (rule) | lesson's answer: **Vav says only oh** | Check the letter before! |  | Vav says vo | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 1) |
| ⁨יוֹם⁩ | (rule) | lesson's answer: **Vav says only oh** | Check the letter before! |  | Vav says vo | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 1) |
| ⁨שָׁלוֹם⁩ | (rule) | lesson's answer: **Says only oh** | Check the letter before! |  | Says vo | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 2) |
| ⁨אוֹר⁩ | (rule) | lesson's answer: **Says only oh** | Check the letter before! |  | Says vo | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 2) |
| ⁨לוֹ⁩ | (rule) | lesson's answer: **Says only oh** | Check the letter before! |  | Says vo | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 2) |
| ⁨הַגּוֹיִם⁩ | (rule) | lesson's answer: **Says only oh** | Check the letter before! |  | Says vo | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 2) |
| ⁨מִצְוֺתַי⁩ | (rule) | lesson's answer: **Says vo** | Check the letter before! |  | Says only oh | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 2) |
| ⁨עֲוֺן⁩ | (rule) | lesson's answer: **Says vo** | Check the letter before! |  | Says only oh | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 2) |
| ⁨שְׁלֹשָׁה⁩ | (rule) | lesson's answer: **Hat for the letter before** | Check the letter before! |  | Hat for the Shin or Sin | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 3) |
| ⁨יֹשֵׁב⁩ | (rule) | lesson's answer: **Hat for the letter before** | Check the letter before! |  | Hat for the Shin or Sin | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 3) |
| ⁨שֹׁמֵעַ⁩ | (rule) | lesson's answer: **Hat for the Shin or Sin** | Check the letter before! |  | Hat for the letter before | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 3) |
| ⁨כִּבְשֹׂת⁩ | (rule) | lesson's answer: **Hat for the Shin or Sin** | Check the letter before! |  | Hat for the letter before | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, sort 3) |
| ⁨מִצְוֺתַי⁩ | mitz-vo-sai | mitz-vo-sai | mitz-vo-sai: Check the letter before! |  | ⁨תּוֹרָה⁩ ⁨סֻכָה⁩ ⁨סֻכָּה⁩ ⁨חָלָה⁩ ⁨שָׁלוֹם⁩ ⁨נֹחַ⁩ ⁨יֶלֶד⁩ ⁨שָׂדֶה⁩ ⁨חֶסֶד⁩ ⁨בָרַח⁩ ⁨בָּרוּךְ⁩ ⁨מָה⁩ ⁨אִשָּׁה⁩ ⁨שֶׁמֶשׁ⁩ ⁨כַּדָּהּ⁩ ⁨מִן⁩ ⁨שׁוֹפָר⁩ ⁨יוֹם⁩ ⁨דָּבָר⁩ ⁨רוּחַ⁩ ⁨עֲוֺן⁩ ⁨יָד⁩ ⁨יָפֶה⁩ ⁨נֵר⁩ ⁨אֱמֶת⁩ ⁨דָּג⁩ ⁨לֹא⁩ ⁨גַּל⁩ ⁨סַל⁩ ⁨זֶה⁩ ⁨קוֹל⁩ ⁨כֶּלֶב⁩ ⁨אַבָּא⁩ ⁨לֶחֶם⁩ ⁨אוֹר⁩ ⁨כִּסֵּא⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨מֹשֶׁה⁩ ⁨אָמֵן⁩ ⁨אִמָּהּ⁩ ⁨שַׁבָּת⁩ ⁨קָרָא⁩ ⁨בָּא⁩ ⁨מִטָּה⁩ ⁨דּוֹד⁩ ⁨זָהָב⁩ ⁨גַּם⁩ | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, match) |
| ⁨עֲוֺן⁩ | a-von | a-von | a-von: Check the letter before! |  | ⁨תּוֹרָה⁩ ⁨סֻכָה⁩ ⁨סֻכָּה⁩ ⁨חָלָה⁩ ⁨שָׁלוֹם⁩ ⁨נֹחַ⁩ ⁨יֶלֶד⁩ ⁨שָׂדֶה⁩ ⁨חֶסֶד⁩ ⁨בָרַח⁩ ⁨בָּרוּךְ⁩ ⁨מָה⁩ ⁨אִשָּׁה⁩ ⁨שֶׁמֶשׁ⁩ ⁨כַּדָּהּ⁩ ⁨מִן⁩ ⁨שׁוֹפָר⁩ ⁨יוֹם⁩ ⁨דָּבָר⁩ ⁨רוּחַ⁩ ⁨מִצְוֺתַי⁩ ⁨יָד⁩ ⁨יָפֶה⁩ ⁨נֵר⁩ ⁨אֱמֶת⁩ ⁨דָּג⁩ ⁨לֹא⁩ ⁨גַּל⁩ ⁨סַל⁩ ⁨זֶה⁩ ⁨קוֹל⁩ ⁨כֶּלֶב⁩ ⁨אַבָּא⁩ ⁨לֶחֶם⁩ ⁨אוֹר⁩ ⁨כִּסֵּא⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨מֹשֶׁה⁩ ⁨אָמֵן⁩ ⁨אִמָּהּ⁩ ⁨שַׁבָּת⁩ ⁨קָרָא⁩ ⁨בָּא⁩ ⁨מִטָּה⁩ ⁨דּוֹד⁩ ⁨זָהָב⁩ ⁨גַּם⁩ | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, match) |
| ⁨חֻקּוֹתַי⁩ | chuk-ko-sai | chuk-ko-sai | chuk-ko-sai: Check the letter before! |  | ⁨תּוֹרָה⁩ ⁨סֻכָה⁩ ⁨סֻכָּה⁩ ⁨חָלָה⁩ ⁨שָׁלוֹם⁩ ⁨נֹחַ⁩ ⁨יֶלֶד⁩ ⁨שָׂדֶה⁩ ⁨חֶסֶד⁩ ⁨בָרַח⁩ ⁨בָּרוּךְ⁩ ⁨מָה⁩ ⁨אִשָּׁה⁩ ⁨שֶׁמֶשׁ⁩ ⁨כַּדָּהּ⁩ ⁨מִן⁩ ⁨שׁוֹפָר⁩ ⁨יוֹם⁩ ⁨דָּבָר⁩ ⁨רוּחַ⁩ ⁨מִצְוֺתַי⁩ ⁨יָד⁩ ⁨יָפֶה⁩ ⁨נֵר⁩ ⁨אֱמֶת⁩ ⁨דָּג⁩ ⁨לֹא⁩ ⁨גַּל⁩ ⁨סַל⁩ ⁨זֶה⁩ ⁨קוֹל⁩ ⁨כֶּלֶב⁩ ⁨אַבָּא⁩ ⁨לֶחֶם⁩ ⁨אוֹר⁩ ⁨כִּסֵּא⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨מֹשֶׁה⁩ ⁨אָמֵן⁩ ⁨אִמָּהּ⁩ ⁨שַׁבָּת⁩ ⁨קָרָא⁩ ⁨בָּא⁩ ⁨מִטָּה⁩ ⁨דּוֹד⁩ ⁨זָהָב⁩ ⁨גַּם⁩ | src/OneBiteDataKodesh.html line 309 (LK.KRI.L03.05.a, match) |

### W4.5 · Check the end (`LK.KRI.L03.06.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨רוּחַ⁩ | (rule) | lesson's answer: **Ah first, then the letter** | Pieces first, check the end, then fast. |  | Breathe out an h · Keep the last letter quiet | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, sort 1) |
| ⁨שֹׁמֵעַ⁩ | (rule) | lesson's answer: **Ah first, then the letter** | Pieces first, check the end, then fast. |  | Breathe out an h · Keep the last letter quiet | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, sort 1) |
| ⁨כַּדָּהּ⁩ | (rule) | lesson's answer: **Breathe out an h** | Pieces first, check the end, then fast. |  | Ah first, then the letter · Keep the last letter quiet | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, sort 1) |
| ⁨אִמָּהּ⁩ | (rule) | lesson's answer: **Breathe out an h** | Pieces first, check the end, then fast. |  | Ah first, then the letter · Keep the last letter quiet | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, sort 1) |
| ⁨שָׁנָה⁩ | (rule) | lesson's answer: **Keep the last letter quiet** | Pieces first, check the end, then fast. |  | Ah first, then the letter · Breathe out an h | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, sort 1) |
| ⁨אִשָּׁה⁩ | (rule) | lesson's answer: **Keep the last letter quiet** | Pieces first, check the end, then fast. |  | Ah first, then the letter · Breathe out an h | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, sort 1) |
| ⁨לְאׇרְכָּהּ⁩ | (rule) | lesson's answer: **A trick at the end** | Pieces first, check the end, then fast. |  | No trick at the end | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, sort 2) |
| ⁨וּלְרׇחְבָּהּ⁩ | (rule) | lesson's answer: **A trick at the end** | Pieces first, check the end, then fast. |  | No trick at the end | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, sort 2) |
| ⁨קוּם⁩ | (rule) | lesson's answer: **No trick at the end** | Pieces first, check the end, then fast. |  | A trick at the end | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, sort 2) |
| ⁨בָּאָרֶץ⁩ | (rule) | lesson's answer: **No trick at the end** | Pieces first, check the end, then fast. |  | A trick at the end | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, sort 2) |
| ⁨אֶתְּנֶֽנָּה⁩ | (rule) | lesson's answer: **No trick at the end** | Pieces first, check the end, then fast. |  | A trick at the end | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, sort 2) |
| ⁨לִגְמַלֶּיךָ⁩ | lig-ma-le-chaw | lig-ma-le-chaw | lig-ma-le-chaw: Pieces first, check the end, then fast. |  | ⁨יָד⁩ ⁨מִטָּה⁩ ⁨זָהָב⁩ ⁨אוֹר⁩ ⁨מִכַּדֵּֽךְ⁩ ⁨דָּבָר⁩ ⁨חֲנֻכָּה⁩ ⁨אִשָּׁה⁩ ⁨כַּדָּהּ⁩ ⁨תּוֹרָה⁩ ⁨אַבְרָהָם⁩ ⁨קָרָא⁩ ⁨גַּם⁩ ⁨סֻכָּה⁩ ⁨סַל⁩ ⁨שֶׁמֶשׁ⁩ ⁨שׁוּק⁩ ⁨נֹחַ⁩ ⁨לֹא⁩ ⁨מָה⁩ ⁨עֲוֺן⁩ ⁨בָּא⁩ ⁨מִצְוֺתַי⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨קוֹל⁩ ⁨רוּחַ⁩ ⁨כֶּלֶב⁩ ⁨יֶלֶד⁩ ⁨בָרַח⁩ ⁨לֶחֶם⁩ ⁨חָלָה⁩ ⁨אִמָּהּ⁩ ⁨אַבָּא⁩ ⁨חַלָּה⁩ ⁨יוֹם⁩ ⁨שַׁבָּת⁩ ⁨אֱמֶת⁩ ⁨חֶסֶד⁩ ⁨אִמָּא⁩ ⁨הוּא⁩ ⁨חָלָב⁩ ⁨לֵב⁩ | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, match) |
| ⁨מִכַּדֵּֽךְ⁩ | mi-kad-daych | mi-kad-daych | mi-kad-daych: Pieces first, check the end, then fast. |  | ⁨יָד⁩ ⁨מִטָּה⁩ ⁨זָהָב⁩ ⁨אוֹר⁩ ⁨לִגְמַלֶּיךָ⁩ ⁨דָּבָר⁩ ⁨חֲנֻכָּה⁩ ⁨אִשָּׁה⁩ ⁨כַּדָּהּ⁩ ⁨תּוֹרָה⁩ ⁨אַבְרָהָם⁩ ⁨קָרָא⁩ ⁨גַּם⁩ ⁨סֻכָּה⁩ ⁨סַל⁩ ⁨שֶׁמֶשׁ⁩ ⁨שׁוּק⁩ ⁨נֹחַ⁩ ⁨לֹא⁩ ⁨מָה⁩ ⁨עֲוֺן⁩ ⁨בָּא⁩ ⁨מִצְוֺתַי⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨קוֹל⁩ ⁨רוּחַ⁩ ⁨כֶּלֶב⁩ ⁨יֶלֶד⁩ ⁨בָרַח⁩ ⁨לֶחֶם⁩ ⁨חָלָה⁩ ⁨אִמָּהּ⁩ ⁨אַבָּא⁩ ⁨חַלָּה⁩ ⁨יוֹם⁩ ⁨שַׁבָּת⁩ ⁨אֱמֶת⁩ ⁨חֶסֶד⁩ ⁨אִמָּא⁩ ⁨הוּא⁩ ⁨חָלָב⁩ ⁨לֵב⁩ | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, match) |
| ⁨וַיַּבְרֵךְ⁩ | va-yav-raych | va-yav-raych | va-yav-raych: Pieces first, check the end, then fast. |  | ⁨יָד⁩ ⁨מִטָּה⁩ ⁨זָהָב⁩ ⁨אוֹר⁩ ⁨לִגְמַלֶּיךָ⁩ ⁨דָּבָר⁩ ⁨חֲנֻכָּה⁩ ⁨אִשָּׁה⁩ ⁨כַּדָּהּ⁩ ⁨תּוֹרָה⁩ ⁨אַבְרָהָם⁩ ⁨קָרָא⁩ ⁨גַּם⁩ ⁨סֻכָּה⁩ ⁨סַל⁩ ⁨שֶׁמֶשׁ⁩ ⁨שׁוּק⁩ ⁨נֹחַ⁩ ⁨לֹא⁩ ⁨מָה⁩ ⁨עֲוֺן⁩ ⁨בָּא⁩ ⁨מִצְוֺתַי⁩ ⁨שֵׁם⁩ ⁨סֵפֶר⁩ ⁨קוֹל⁩ ⁨רוּחַ⁩ ⁨כֶּלֶב⁩ ⁨יֶלֶד⁩ ⁨בָרַח⁩ ⁨לֶחֶם⁩ ⁨חָלָה⁩ ⁨אִמָּהּ⁩ ⁨אַבָּא⁩ ⁨חַלָּה⁩ ⁨יוֹם⁩ ⁨שַׁבָּת⁩ ⁨אֱמֶת⁩ ⁨חֶסֶד⁩ ⁨אִמָּא⁩ ⁨הוּא⁩ ⁨חָלָב⁩ ⁨לֵב⁩ | src/OneBiteDataKodesh.html line 653 (LK.KRI.L03.06.a, match) |


## Siddur Springs (W5)

### W5.1 · Birchos Hashachar (`LK.KRI.L03.07.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨בָּרוּךְ אַתָּה⁩ | (rule) | lesson's answer: **Same start: in every bracha** | The new end, right after Melech ha-olam. |  | New end: only in its bracha | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, sort 1) |
| ⁨מַלְבִּישׁ עֲרֻמִּים⁩ | (rule) | lesson's answer: **New end: only in its bracha** | The new end, right after Melech ha-olam. |  | Same start: in every bracha | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, sort 1) |
| ⁨מֶֽלֶךְ הָעוֹלָם⁩ | (rule) | lesson's answer: **Same start: in every bracha** | The new end, right after Melech ha-olam. |  | New end: only in its bracha | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, sort 1) |
| ⁨מַתִּיר אֲסוּרִים⁩ | (rule) | lesson's answer: **New end: only in its bracha** | The new end, right after Melech ha-olam. |  | Same start: in every bracha | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, sort 1) |
| ⁨זוֹקֵף כְּפוּפִים⁩ | (rule) | lesson's answer: **New end: only in its bracha** | The new end, right after Melech ha-olam. |  | Same start: in every bracha | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, sort 1) |
| ⁨פּוֹקֵֽחַ עִוְרִים⁩ | (rule) | lesson's answer: **Has a sneaky ah** | The new end, right after Melech ha-olam. |  | No sneaky ah | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, sort 2) |
| ⁨מַתִּיר אֲסוּרִים⁩ | (rule) | lesson's answer: **No sneaky ah** | The new end, right after Melech ha-olam. |  | Has a sneaky ah | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, sort 2) |
| ⁨הַנּוֹתֵן לַיָּעֵף כֹּֽחַ⁩ | (rule) | lesson's answer: **Has a sneaky ah** | The new end, right after Melech ha-olam. |  | No sneaky ah | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, sort 2) |
| ⁨מַלְבִּישׁ עֲרֻמִּים⁩ | (rule) | lesson's answer: **No sneaky ah** | The new end, right after Melech ha-olam. |  | Has a sneaky ah | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, sort 2) |
| ⁨זוֹקֵף כְּפוּפִים⁩ | (rule) | lesson's answer: **No sneaky ah** | The new end, right after Melech ha-olam. |  | Has a sneaky ah | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, sort 2) |
| ⁨רוֹקַע הָאָֽרֶץ עַל הַמָּֽיִם⁩ | (rule) | lesson's answer: **No sneaky ah** | The new end, right after Melech ha-olam. |  | Has a sneaky ah | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, sort 2) |
| ⁨הַנּוֹתֵן⁩ | (phrase) | means: **Who gives** | It means: Who gives. |  |  | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, match) |
| ⁨לַיָּעֵף⁩ | (phrase) | means: **to the weary** | It means: to the weary. |  |  | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, match) |
| ⁨כֹּֽחַ⁩ | (phrase) | means: **strength** | It means: strength. |  |  | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, match) |
| ⁨זוֹקֵף כְּפוּפִים⁩ | (phrase) | means: **Who straightens the bent** | It means: Who straightens the bent. |  |  | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, match) |
| ⁨הַנּוֹתֵן לַיָּעֵף כֹּֽחַ⁩ | (phrase) | means: **Who gives strength to the weary** | It means: Who gives strength to the weary. |  |  | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, match) |
| ⁨הַמַּעֲבִיר שֵׁנָה מֵעֵינָי⁩ | (phrase) | means: **Who removes sleep from my eyes** | It means: Who removes sleep from my eyes. |  |  | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, match) |
| ⁨פּוֹקֵֽחַ עִוְרִים⁩ → ⁨מַלְבִּישׁ עֲרֻמִּים⁩ → ⁨מַתִּיר אֲסוּרִים⁩ → ⁨זוֹקֵף כְּפוּפִים⁩ | (in order) | Challenge: put the first four new ends in siddur order. | The new end, right after Melech ha-olam. |  |  | src/OneBiteDataKodesh.html line 680 (LK.KRI.L03.07.a, tiles in order) |

### W5.2 · Shema (`LK.KRI.L03.08.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨לְאוֹת עַל־יָדֶֽךָ⁩ | (rule) | lesson's answer: **On the hand** | Read the key word: it tells the meaning. |  | Between the eyes · On the door | src/OneBiteDataKodesh.html line 734 (LK.KRI.L03.08.a, sort 1) |
| ⁨בֵּין עֵינֶֽיךָ⁩ | (rule) | lesson's answer: **Between the eyes** | Read the key word: it tells the meaning. |  | On the hand · On the door | src/OneBiteDataKodesh.html line 734 (LK.KRI.L03.08.a, sort 1) |
| ⁨עַל־מְזֻזוֹת בֵּיתֶֽךָ⁩ | (rule) | lesson's answer: **On the door** | Read the key word: it tells the meaning. |  | On the hand · Between the eyes | src/OneBiteDataKodesh.html line 734 (LK.KRI.L03.08.a, sort 1) |
| ⁨וּקְשַׁרְתָּם לְאוֹת עַל־יָדֶֽךָ⁩ | (rule) | lesson's answer: **On the hand** | Read the key word: it tells the meaning. |  | Between the eyes · On the door | src/OneBiteDataKodesh.html line 734 (LK.KRI.L03.08.a, sort 1) |
| ⁨שִׁירָה⁩ | (phrase) | means: **song** | It means: song. |  |  | src/OneBiteDataKodesh.html line 734 (LK.KRI.L03.08.a, match) |
| ⁨חֲדָשָׁה⁩ | (phrase) | means: **new** | It means: new. |  |  | src/OneBiteDataKodesh.html line 734 (LK.KRI.L03.08.a, match) |
| ⁨הַיָּם⁩ | (phrase) | means: **the sea** | It means: the sea. |  |  | src/OneBiteDataKodesh.html line 734 (LK.KRI.L03.08.a, match) |
| ⁨וְשִׁנַּנְתָּם לְבָנֶֽיךָ⁩ | (phrase) | means: **teach your children** | It means: teach your children. |  |  | src/OneBiteDataKodesh.html line 734 (LK.KRI.L03.08.a, match) |
| ⁨עַל־מְזֻזוֹת בֵּיתֶֽךָ⁩ | (phrase) | means: **doorposts of your house** | It means: doorposts of your house. |  |  | src/OneBiteDataKodesh.html line 734 (LK.KRI.L03.08.a, match) |
| ⁨לְאוֹת עַל־יָדֶֽךָ⁩ | (phrase) | means: **a sign on your hand** | It means: a sign on your hand. |  |  | src/OneBiteDataKodesh.html line 734 (LK.KRI.L03.08.a, match) |
| ⁨בְּכָל־לְבָבְךָ⁩ → ⁨וּבְכָל־נַפְשְׁךָ⁩ → ⁨וּבְכָל־מְאֹדֶֽךָ⁩ | (in order) | Put the three pieces with all in order. Start on the right. | Read the key word: it tells the meaning. |  |  | src/OneBiteDataKodesh.html line 734 (LK.KRI.L03.08.a, tiles in order) |

### W5.3 · Shemoneh Esrei (`LK.KRI.L03.09.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨מָגֵן אַבְרָהָם⁩ | (rule) | lesson's answer: **Praise** | Praise first, asks in the middle, thanks at the end. |  | Ask · Thank | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, sort 1) |
| ⁨מְחַיֵּה הַמֵּתִים⁩ | (rule) | lesson's answer: **Praise** | Praise first, asks in the middle, thanks at the end. |  | Ask · Thank | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, sort 1) |
| ⁨חוֹנֵן הַדָּֽעַת⁩ | (rule) | lesson's answer: **Ask** | Praise first, asks in the middle, thanks at the end. |  | Praise · Thank | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, sort 1) |
| ⁨הָרוֹצֶה בִּתְשׁוּבָה⁩ | (rule) | lesson's answer: **Ask** | Praise first, asks in the middle, thanks at the end. |  | Praise · Thank | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, sort 1) |
| ⁨מוֹדִים אֲנַחְנוּ לָךְ⁩ | (rule) | lesson's answer: **Thank** | Praise first, asks in the middle, thanks at the end. |  | Praise · Ask | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, sort 1) |
| ⁨מָגֵן אַבְרָהָם⁩ | (rule) | lesson's answer: **First bracha: our Avos** | Praise first, asks in the middle, thanks at the end. |  | Last bracha: peace | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, sort 2) |
| ⁨שִׂים שָׁלוֹם טוֹבָה וּבְרָכָה⁩ | (rule) | lesson's answer: **Last bracha: peace** | Praise first, asks in the middle, thanks at the end. |  | First bracha: our Avos | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, sort 2) |
| ⁨וְזוֹכֵר חַסְדֵי אָבוֹת⁩ | (rule) | lesson's answer: **First bracha: our Avos** | Praise first, asks in the middle, thanks at the end. |  | Last bracha: peace | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, sort 2) |
| ⁨מָגֵן⁩ | (phrase) | means: **shield** | It means: shield. |  |  | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, match) |
| ⁨שָׁלוֹם⁩ | (phrase) | means: **peace** | It means: peace. |  |  | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, match) |
| ⁨מוֹדִים⁩ | (phrase) | means: **we thank** | It means: we thank. |  |  | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, match) |
| ⁨הֲשִׁיבֵֽנוּ⁩ | (phrase) | means: **bring us back** | It means: bring us back. |  |  | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, match) |
| ⁨אָבִֽינוּ⁩ | (phrase) | means: **our Father** | It means: our Father. |  |  | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, match) |
| ⁨לְתוֹרָתֶֽךָ⁩ | (phrase) | means: **to Your Torah** | It means: to Your Torah. |  |  | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, match) |
| ⁨תְּקַע⁩ | (phrase) | means: **blow** | It means: blow. |  |  | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, match) |
| ⁨בְּשׁוֹפָר⁩ | (phrase) | means: **with a shofar** | It means: with a shofar. |  |  | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, match) |
| ⁨גָּדוֹל⁩ | (phrase) | means: **great** | It means: great. |  |  | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, match) |
| ⁨מָגֵן אַבְרָהָם⁩ → ⁨מְחַיֵּה הַמֵּתִים⁩ → ⁨הָרוֹצֶה בִּתְשׁוּבָה⁩ → ⁨גּוֹאֵל יִשְׂרָאֵל⁩ → ⁨מוֹדִים אֲנַחְנוּ לָךְ⁩ | (in order) | Challenge: put these in Shemoneh Esrei order. | Praise first, asks in the middle, thanks at the end. |  |  | src/OneBiteDataKodesh.html line 761 (LK.KRI.L03.09.a, tiles in order) |

### W5.4 · Word trains (`LK.KRI.L03.10.a`)

| Item | Name | Sound (Litvish) | Hook (12 words or fewer) | Look-alikes | Close choices it may sit beside | Checked against |
|---|---|---|---|---|---|---|
| ⁨סוֹמֵךְ נוֹפְלִים⁩ | (rule) | lesson's answer: **Real train: one idea** | A train ends where its idea ends. |  | Broken train: cut apart | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, sort 1) |
| ⁨נוֹפְלִים וְרוֹפֵא⁩ | (rule) | lesson's answer: **Broken train: cut apart** | A train ends where its idea ends. |  | Real train: one idea | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, sort 1) |
| ⁨וְרוֹפֵא חוֹלִים⁩ | (rule) | lesson's answer: **Real train: one idea** | A train ends where its idea ends. |  | Broken train: cut apart | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, sort 1) |
| ⁨חוֹלִים וּמַתִּיר⁩ | (rule) | lesson's answer: **Broken train: cut apart** | A train ends where its idea ends. |  | Real train: one idea | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, sort 1) |
| ⁨מְכַלְכֵּל חַיִּים בְּחֶֽסֶד⁩ | (rule) | lesson's answer: **Real train: one idea** | A train ends where its idea ends. |  | Broken train: cut apart | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, sort 1) |
| ⁨וְהָאֵר עֵינֵֽינוּ בְּתוֹרָתֶֽךָ⁩ | (rule) | lesson's answer: **Real train: one idea** | A train ends where its idea ends. |  | Broken train: cut apart | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, sort 2) |
| ⁨בְּתוֹרָתֶֽךָ וְדַבֵּק⁩ | (rule) | lesson's answer: **Broken train: cut apart** | A train ends where its idea ends. |  | Real train: one idea | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, sort 2) |
| ⁨וְדַבֵּק לִבֵּֽנוּ בְּמִצְוֹתֶֽיךָ⁩ | (rule) | lesson's answer: **Real train: one idea** | A train ends where its idea ends. |  | Broken train: cut apart | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, sort 2) |
| ⁨לִבֵּֽנוּ בְּמִצְוֹתֶֽיךָ וְיַחֵד⁩ | (rule) | lesson's answer: **Broken train: cut apart** | A train ends where its idea ends. |  | Real train: one idea | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, sort 2) |
| ⁨מְכַלְכֵּל חַיִּים בְּחֶֽסֶד⁩ | (phrase) | means: **feeds the living** | It means: feeds the living. |  |  | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, match) |
| ⁨סוֹמֵךְ נוֹפְלִים⁩ | (phrase) | means: **holds up the falling** | It means: holds up the falling. |  |  | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, match) |
| ⁨וְרוֹפֵא חוֹלִים⁩ | (phrase) | means: **heals the sick** | It means: heals the sick. |  |  | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, match) |
| ⁨כׇּל־יְמֵי־שֵׁת⁩ | (phrase) | means: **keep going, no stop** | It means: keep going, no stop. |  |  | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, match) |
| ⁨וְהָאֵר עֵינֵֽינוּ בְּתוֹרָתֶֽךָ⁩ | (phrase) | means: **light up our eyes** | It means: light up our eyes. |  |  | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, match) |
| ⁨וְדַבֵּק לִבֵּֽנוּ בְּמִצְוֹתֶֽיךָ⁩ | (phrase) | means: **attach our hearts** | It means: attach our hearts. |  |  | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, match) |
| ⁨שִׂים שָׁלוֹם⁩ → ⁨טוֹבָה וּבְרָכָה⁩ → ⁨חֵן וָחֶֽסֶד וְרַחֲמִים⁩ | (in order) | Build the start of the Sim Shalom line from its trains. | A train ends where its idea ends. |  |  | src/OneBiteDataKodesh.html line 707 (LK.KRI.L03.10.a, tiles in order) |

## Not in Worlds 1 and 2

No beat splits and no word meanings yet: those come with World 3 (Blending Bridge) and later, only from the rebbe-checked data in `src/K1LettersUI.html` and `src/Chumash.js`.

## Open questions for the rebbe

- **Cholam:** the HoS decided "oh" (2026-11-30), the same as the lessons in `src/KriyahMore.html`.
- **Ayin and Tzadi:** the line "Tzadi sits on a flat floor. Ayin’s floor slants down." is new wording. Please confirm or give a better one.
