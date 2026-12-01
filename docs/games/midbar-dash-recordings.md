# Midbar Dash: the recording script (Worlds 1 and 2)

_Made by `node tools/midbar-dash-proof.js` from `web/games/midbar-dash/data.js`._

Rabbi Khaver records every Hebrew sound in the game: no computer voice ever says one (our havara is Litvish). The list was sent to him by email on 2026-11-30 in 4 parts; on 2026-12-01 he got step-by-step recording instructions and all 6 parts as a printable PDF, numbered 1 to N inside each part (the email is the one he answers; this page is the same list, kept with the game).

**How:** one recording per part, on a phone, about 2 seconds of quiet between items. The builder runs `node tools/midbar-dash-clips.js` (it cuts each recording at the quiet gaps, checks the count matches the part, trims and evens out each clip), listens to every clip, saves each as a small mono MP3 in `art/sounds/` (the file name below) with a catalog row, and asks again for any clip that is unclear. A world turns on for boys (`CLIPS_READY` in the data file and `TL_DASH_CLIPS` in `src/MidbarDash.html`) only when every clip it needs is in.

**If the emailed list differs from this page** (for example a different 13th nekuda name), the emailed list decides the order of the clips in each recording; map them to these file names by what is said.

## Part 1 · the letter names (32)

| # | File | Letter | Say | Used in |
|---|---|---|---|---|
| 1 | `md-name-alef.mp3` | ⁨א⁩ | Aleph | Worlds 1–2 |
| 2 | `md-name-beis.mp3` | ⁨בּ⁩ | Beis | Worlds 1–2 |
| 3 | `md-name-gimmel.mp3` | ⁨ג⁩ | Gimmel | Worlds 1–2 |
| 4 | `md-name-daled.mp3` | ⁨ד⁩ | Daled | Worlds 1–2 |
| 5 | `md-name-hei.mp3` | ⁨ה⁩ | Hei | Worlds 1–2 |
| 6 | `md-name-vav.mp3` | ⁨ו⁩ | Vav | Worlds 1–2 |
| 7 | `md-name-zayin.mp3` | ⁨ז⁩ | Zayin | Worlds 1–2 |
| 8 | `md-name-ches.mp3` | ⁨ח⁩ | Ches | Worlds 1–2 |
| 9 | `md-name-tes.mp3` | ⁨ט⁩ | Tes | Worlds 1–2 |
| 10 | `md-name-yud.mp3` | ⁨י⁩ | Yud | Worlds 1–2 |
| 11 | `md-name-kaf.mp3` | ⁨כּ⁩ | Kaf | Worlds 1–2 |
| 12 | `md-name-lamed.mp3` | ⁨ל⁩ | Lamed | Worlds 1–2 |
| 13 | `md-name-mem.mp3` | ⁨מ⁩ | Mem | Worlds 1–2 |
| 14 | `md-name-nun.mp3` | ⁨נ⁩ | Nun | Worlds 1–2 |
| 15 | `md-name-samech.mp3` | ⁨ס⁩ | Samech | Worlds 1–2 |
| 16 | `md-name-ayin.mp3` | ⁨ע⁩ | Ayin | Worlds 1–2 |
| 17 | `md-name-pei.mp3` | ⁨פּ⁩ | Pei | Worlds 1–2 |
| 18 | `md-name-tzadi.mp3` | ⁨צ⁩ | Tzadi | Worlds 1–2 |
| 19 | `md-name-kuf.mp3` | ⁨ק⁩ | Kuf | Worlds 1–2 |
| 20 | `md-name-reish.mp3` | ⁨ר⁩ | Reish | Worlds 1–2 |
| 21 | `md-name-shin.mp3` | ⁨שׁ⁩ | Shin | Worlds 1–2 |
| 22 | `md-name-tav.mp3` | ⁨תּ⁩ | Tav | Worlds 1–2 |
| 23 | `md-name-fchaf.mp3` | ⁨ך⁩ | Final Chaf | Worlds 1–2 |
| 24 | `md-name-fmem.mp3` | ⁨ם⁩ | Final Mem | Worlds 1–2 |
| 25 | `md-name-fnun.mp3` | ⁨ן⁩ | Final Nun | Worlds 1–2 |
| 26 | `md-name-ffei.mp3` | ⁨ף⁩ | Final Fei | Worlds 1–2 |
| 27 | `md-name-ftzadi.mp3` | ⁨ץ⁩ | Final Tzadi | Worlds 1–2 |
| 28 | `md-name-veis.mp3` | ⁨ב⁩ | Veis | Worlds 1–2 |
| 29 | `md-name-chaf.mp3` | ⁨כ⁩ | Chaf | Worlds 1–2 |
| 30 | `md-name-fei.mp3` | ⁨פ⁩ | Fei | Worlds 1–2 |
| 31 | `md-name-sav.mp3` | ⁨ת⁩ | Sav | Worlds 1–2 |
| 32 | `md-name-sin.mp3` | ⁨שׂ⁩ | Sin | Worlds 1–2 |

## Part 2 · the nekuda names and the vowel sounds

| # | File | Nekuda | Say | Used in |
|---|---|---|---|---|
| 33 | `md-nek-kometz.mp3` | ⁨אָ⁩ | Kometz | Worlds 1–2 |
| 34 | `md-nek-patach.mp3` | ⁨אַ⁩ | Patach | Worlds 1–2 |
| 35 | `md-nek-tzeirei.mp3` | ⁨אֵ⁩ | Tzeirei | Worlds 1–2 |
| 36 | `md-nek-segol.mp3` | ⁨אֶ⁩ | Segol | Worlds 1–2 |
| 37 | `md-nek-sheva.mp3` | ⁨אְ⁩ | Sheva | Worlds 1–2 |
| 38 | `md-nek-cholam.mp3` | ⁨אֹ⁩ | Cholam | Worlds 1–2 |
| 39 | `md-nek-chirik.mp3` | ⁨אִ⁩ | Chirik | Worlds 1–2 |
| 40 | `md-nek-kubutz.mp3` | ⁨אֻ⁩ | Kubutz | Worlds 1–2 |
| 41 | `md-nek-shuruk.mp3` | ⁨וּ⁩ | Shuruk | Worlds 1–2 |
| 42 | `md-nek-chpatach.mp3` | ⁨אֲ⁩ | Chataf Patach | Worlds 1–2 |
| 43 | `md-nek-chsegol.mp3` | ⁨אֱ⁩ | Chataf Segol | Worlds 1–2 |
| 44 | `md-nek-chkometz.mp3` | ⁨אֳ⁩ | Chataf Kometz | Worlds 1–2 |
| 45 | `md-nek-dagesh.mp3` | ⁨בּ⁩ | Dagesh | later worlds |
| 46 | `md-vow-aw.mp3` | ⁨אָ⁩ | the sound alone: aw (as in "saw") | Worlds 1–2 |
| 47 | `md-vow-ah.mp3` | ⁨אַ⁩ | the sound alone: ah (as in "father") | Worlds 1–2 |
| 48 | `md-vow-ay.mp3` | ⁨אֵ⁩ | the sound alone: ay (as in "day") | Worlds 1–2 |
| 49 | `md-vow-eh.mp3` | ⁨אֶ⁩ | the sound alone: eh (as in "bed") | Worlds 1–2 |
| 50 | `md-vow-ee.mp3` | ⁨אִ⁩ | the sound alone: ee (as in "see") | Worlds 1–2 |
| 51 | `md-vow-oh.mp3` | ⁨אֹ⁩ | the sound alone: oh (as in "Torah") | Worlds 1–2 |
| 52 | `md-vow-oo.mp3` | ⁨אֻ⁩ | the sound alone: oo (as in "moon") | Worlds 1–2 |

## Part 3 · every sound with Kometz, Patach, Tzeirei, Segol (76)

| # | File | Say this | How it should sound | Used in |
|---|---|---|---|---|
| 53 | `md-syl-b-aw.mp3` | ⁨בָּ⁩ | baw (Kometz) | Worlds 1–2 |
| 54 | `md-syl-v-aw.mp3` | ⁨בָ⁩ | vaw (Kometz) | later worlds |
| 55 | `md-syl-g-aw.mp3` | ⁨גָ⁩ | gaw (Kometz) | later worlds |
| 56 | `md-syl-d-aw.mp3` | ⁨דָ⁩ | daw (Kometz) | Worlds 1–2 |
| 57 | `md-syl-h-aw.mp3` | ⁨הָ⁩ | haw (Kometz) | later worlds |
| 58 | `md-syl-z-aw.mp3` | ⁨זָ⁩ | zaw (Kometz) | later worlds |
| 59 | `md-syl-ch-aw.mp3` | ⁨חָ⁩ | chaw (Kometz) | Worlds 1–2 |
| 60 | `md-syl-t-aw.mp3` | ⁨טָ⁩ | taw (Kometz) | later worlds |
| 61 | `md-syl-y-aw.mp3` | ⁨יָ⁩ | yaw (Kometz) | later worlds |
| 62 | `md-syl-k-aw.mp3` | ⁨כָּ⁩ | kaw (Kometz) | later worlds |
| 63 | `md-syl-l-aw.mp3` | ⁨לָ⁩ | law (Kometz) | Worlds 1–2 |
| 64 | `md-syl-m-aw.mp3` | ⁨מָ⁩ | maw (Kometz) | Worlds 1–2 |
| 65 | `md-syl-n-aw.mp3` | ⁨נָ⁩ | naw (Kometz) | Worlds 1–2 |
| 66 | `md-syl-s-aw.mp3` | ⁨סָ⁩ | saw (Kometz) | later worlds |
| 67 | `md-syl-p-aw.mp3` | ⁨פָּ⁩ | paw (Kometz) | later worlds |
| 68 | `md-syl-f-aw.mp3` | ⁨פָ⁩ | faw (Kometz) | later worlds |
| 69 | `md-syl-tz-aw.mp3` | ⁨צָ⁩ | tzaw (Kometz) | later worlds |
| 70 | `md-syl-r-aw.mp3` | ⁨רָ⁩ | raw (Kometz) | later worlds |
| 71 | `md-syl-sh-aw.mp3` | ⁨שָׁ⁩ | shaw (Kometz) | Worlds 1–2 |
| 72 | `md-syl-b-ah.mp3` | ⁨בַּ⁩ | bah (Patach) | Worlds 1–2 |
| 73 | `md-syl-v-ah.mp3` | ⁨בַ⁩ | vah (Patach) | later worlds |
| 74 | `md-syl-g-ah.mp3` | ⁨גַ⁩ | gah (Patach) | Worlds 1–2 |
| 75 | `md-syl-d-ah.mp3` | ⁨דַ⁩ | dah (Patach) | later worlds |
| 76 | `md-syl-h-ah.mp3` | ⁨הַ⁩ | hah (Patach) | Worlds 1–2 |
| 77 | `md-syl-z-ah.mp3` | ⁨זַ⁩ | zah (Patach) | later worlds |
| 78 | `md-syl-ch-ah.mp3` | ⁨חַ⁩ | chah (Patach) | Worlds 1–2 |
| 79 | `md-syl-t-ah.mp3` | ⁨טַ⁩ | tah (Patach) | later worlds |
| 80 | `md-syl-y-ah.mp3` | ⁨יַ⁩ | yah (Patach) | later worlds |
| 81 | `md-syl-k-ah.mp3` | ⁨כַּ⁩ | kah (Patach) | later worlds |
| 82 | `md-syl-l-ah.mp3` | ⁨לַ⁩ | lah (Patach) | Worlds 1–2 |
| 83 | `md-syl-m-ah.mp3` | ⁨מַ⁩ | mah (Patach) | Worlds 1–2 |
| 84 | `md-syl-n-ah.mp3` | ⁨נַ⁩ | nah (Patach) | later worlds |
| 85 | `md-syl-s-ah.mp3` | ⁨סַ⁩ | sah (Patach) | later worlds |
| 86 | `md-syl-p-ah.mp3` | ⁨פַּ⁩ | pah (Patach) | later worlds |
| 87 | `md-syl-f-ah.mp3` | ⁨פַ⁩ | fah (Patach) | later worlds |
| 88 | `md-syl-tz-ah.mp3` | ⁨צַ⁩ | tzah (Patach) | later worlds |
| 89 | `md-syl-r-ah.mp3` | ⁨רַ⁩ | rah (Patach) | Worlds 1–2 |
| 90 | `md-syl-sh-ah.mp3` | ⁨שַׁ⁩ | shah (Patach) | Worlds 1–2 |
| 91 | `md-syl-b-ay.mp3` | ⁨בֵּ⁩ | bay (Tzeirei) | Worlds 1–2 |
| 92 | `md-syl-v-ay.mp3` | ⁨בֵ⁩ | vay (Tzeirei) | later worlds |
| 93 | `md-syl-g-ay.mp3` | ⁨גֵ⁩ | gay (Tzeirei) | later worlds |
| 94 | `md-syl-d-ay.mp3` | ⁨דֵ⁩ | day (Tzeirei) | Worlds 1–2 |
| 95 | `md-syl-h-ay.mp3` | ⁨הֵ⁩ | hay (Tzeirei) | later worlds |
| 96 | `md-syl-z-ay.mp3` | ⁨זֵ⁩ | zay (Tzeirei) | later worlds |
| 97 | `md-syl-ch-ay.mp3` | ⁨חֵ⁩ | chay (Tzeirei) | later worlds |
| 98 | `md-syl-t-ay.mp3` | ⁨טֵ⁩ | tay (Tzeirei) | later worlds |
| 99 | `md-syl-y-ay.mp3` | ⁨יֵ⁩ | yay (Tzeirei) | later worlds |
| 100 | `md-syl-k-ay.mp3` | ⁨כֵּ⁩ | kay (Tzeirei) | later worlds |
| 101 | `md-syl-l-ay.mp3` | ⁨לֵ⁩ | lay (Tzeirei) | Worlds 1–2 |
| 102 | `md-syl-m-ay.mp3` | ⁨מֵ⁩ | may (Tzeirei) | later worlds |
| 103 | `md-syl-n-ay.mp3` | ⁨נֵ⁩ | nay (Tzeirei) | Worlds 1–2 |
| 104 | `md-syl-s-ay.mp3` | ⁨סֵ⁩ | say (Tzeirei) | later worlds |
| 105 | `md-syl-p-ay.mp3` | ⁨פֵּ⁩ | pay (Tzeirei) | later worlds |
| 106 | `md-syl-f-ay.mp3` | ⁨פֵ⁩ | fay (Tzeirei) | later worlds |
| 107 | `md-syl-tz-ay.mp3` | ⁨צֵ⁩ | tzay (Tzeirei) | later worlds |
| 108 | `md-syl-r-ay.mp3` | ⁨רֵ⁩ | ray (Tzeirei) | Worlds 1–2 |
| 109 | `md-syl-sh-ay.mp3` | ⁨שֵׁ⁩ | shay (Tzeirei) | Worlds 1–2 |
| 110 | `md-syl-b-eh.mp3` | ⁨בֶּ⁩ | beh (Segol) | Worlds 1–2 |
| 111 | `md-syl-v-eh.mp3` | ⁨בֶ⁩ | veh (Segol) | later worlds |
| 112 | `md-syl-g-eh.mp3` | ⁨גֶ⁩ | geh (Segol) | Worlds 1–2 |
| 113 | `md-syl-d-eh.mp3` | ⁨דֶ⁩ | deh (Segol) | later worlds |
| 114 | `md-syl-h-eh.mp3` | ⁨הֶ⁩ | heh (Segol) | later worlds |
| 115 | `md-syl-z-eh.mp3` | ⁨זֶ⁩ | zeh (Segol) | later worlds |
| 116 | `md-syl-ch-eh.mp3` | ⁨חֶ⁩ | cheh (Segol) | Worlds 1–2 |
| 117 | `md-syl-t-eh.mp3` | ⁨טֶ⁩ | teh (Segol) | later worlds |
| 118 | `md-syl-y-eh.mp3` | ⁨יֶ⁩ | yeh (Segol) | later worlds |
| 119 | `md-syl-k-eh.mp3` | ⁨כֶּ⁩ | keh (Segol) | later worlds |
| 120 | `md-syl-l-eh.mp3` | ⁨לֶ⁩ | leh (Segol) | Worlds 1–2 |
| 121 | `md-syl-m-eh.mp3` | ⁨מֶ⁩ | meh (Segol) | Worlds 1–2 |
| 122 | `md-syl-n-eh.mp3` | ⁨נֶ⁩ | neh (Segol) | later worlds |
| 123 | `md-syl-s-eh.mp3` | ⁨סֶ⁩ | seh (Segol) | later worlds |
| 124 | `md-syl-p-eh.mp3` | ⁨פֶּ⁩ | peh (Segol) | later worlds |
| 125 | `md-syl-f-eh.mp3` | ⁨פֶ⁩ | feh (Segol) | later worlds |
| 126 | `md-syl-tz-eh.mp3` | ⁨צֶ⁩ | tzeh (Segol) | later worlds |
| 127 | `md-syl-r-eh.mp3` | ⁨רֶ⁩ | reh (Segol) | later worlds |
| 128 | `md-syl-sh-eh.mp3` | ⁨שֶׁ⁩ | sheh (Segol) | later worlds |

## Part 4 · every sound with Chirik, Cholam, Kubutz, Sheva (76)

| # | File | Say this | How it should sound | Used in |
|---|---|---|---|---|
| 129 | `md-syl-b-ee.mp3` | ⁨בִּ⁩ | bee (Chirik) | Worlds 1–2 |
| 130 | `md-syl-v-ee.mp3` | ⁨בִ⁩ | vee (Chirik) | later worlds |
| 131 | `md-syl-g-ee.mp3` | ⁨גִ⁩ | gee (Chirik) | later worlds |
| 132 | `md-syl-d-ee.mp3` | ⁨דִ⁩ | dee (Chirik) | Worlds 1–2 |
| 133 | `md-syl-h-ee.mp3` | ⁨הִ⁩ | hee (Chirik) | later worlds |
| 134 | `md-syl-z-ee.mp3` | ⁨זִ⁩ | zee (Chirik) | later worlds |
| 135 | `md-syl-ch-ee.mp3` | ⁨חִ⁩ | chee (Chirik) | later worlds |
| 136 | `md-syl-t-ee.mp3` | ⁨טִ⁩ | tee (Chirik) | later worlds |
| 137 | `md-syl-y-ee.mp3` | ⁨יִ⁩ | yee (Chirik) | later worlds |
| 138 | `md-syl-k-ee.mp3` | ⁨כִּ⁩ | kee (Chirik) | later worlds |
| 139 | `md-syl-l-ee.mp3` | ⁨לִ⁩ | lee (Chirik) | Worlds 1–2 |
| 140 | `md-syl-m-ee.mp3` | ⁨מִ⁩ | mee (Chirik) | Worlds 1–2 |
| 141 | `md-syl-n-ee.mp3` | ⁨נִ⁩ | nee (Chirik) | later worlds |
| 142 | `md-syl-s-ee.mp3` | ⁨סִ⁩ | see (Chirik) | later worlds |
| 143 | `md-syl-p-ee.mp3` | ⁨פִּ⁩ | pee (Chirik) | later worlds |
| 144 | `md-syl-f-ee.mp3` | ⁨פִ⁩ | fee (Chirik) | later worlds |
| 145 | `md-syl-tz-ee.mp3` | ⁨צִ⁩ | tzee (Chirik) | later worlds |
| 146 | `md-syl-r-ee.mp3` | ⁨רִ⁩ | ree (Chirik) | Worlds 1–2 |
| 147 | `md-syl-sh-ee.mp3` | ⁨שִׁ⁩ | shee (Chirik) | later worlds |
| 148 | `md-syl-b-oh.mp3` | ⁨בֹּ⁩ | boh (Cholam) | Worlds 1–2 |
| 149 | `md-syl-v-oh.mp3` | ⁨בֹ⁩ | voh (Cholam) | later worlds |
| 150 | `md-syl-g-oh.mp3` | ⁨גֹ⁩ | goh (Cholam) | later worlds |
| 151 | `md-syl-d-oh.mp3` | ⁨דֹ⁩ | doh (Cholam) | Worlds 1–2 |
| 152 | `md-syl-h-oh.mp3` | ⁨הֹ⁩ | hoh (Cholam) | later worlds |
| 153 | `md-syl-z-oh.mp3` | ⁨זֹ⁩ | zoh (Cholam) | later worlds |
| 154 | `md-syl-ch-oh.mp3` | ⁨חֹ⁩ | choh (Cholam) | later worlds |
| 155 | `md-syl-t-oh.mp3` | ⁨טֹ⁩ | toh (Cholam) | later worlds |
| 156 | `md-syl-y-oh.mp3` | ⁨יֹ⁩ | yoh (Cholam) | later worlds |
| 157 | `md-syl-k-oh.mp3` | ⁨כֹּ⁩ | koh (Cholam) | later worlds |
| 158 | `md-syl-l-oh.mp3` | ⁨לֹ⁩ | loh (Cholam) | Worlds 1–2 |
| 159 | `md-syl-m-oh.mp3` | ⁨מֹ⁩ | moh (Cholam) | Worlds 1–2 |
| 160 | `md-syl-n-oh.mp3` | ⁨נֹ⁩ | noh (Cholam) | Worlds 1–2 |
| 161 | `md-syl-s-oh.mp3` | ⁨סֹ⁩ | soh (Cholam) | later worlds |
| 162 | `md-syl-p-oh.mp3` | ⁨פֹּ⁩ | poh (Cholam) | later worlds |
| 163 | `md-syl-f-oh.mp3` | ⁨פֹ⁩ | foh (Cholam) | later worlds |
| 164 | `md-syl-tz-oh.mp3` | ⁨צֹ⁩ | tzoh (Cholam) | later worlds |
| 165 | `md-syl-r-oh.mp3` | ⁨רֹ⁩ | roh (Cholam) | later worlds |
| 166 | `md-syl-sh-oh.mp3` | ⁨שֹׁ⁩ | shoh (Cholam) | later worlds |
| 167 | `md-syl-b-oo.mp3` | ⁨בֻּ⁩ | boo (Kubutz) | Worlds 1–2 |
| 168 | `md-syl-v-oo.mp3` | ⁨בֻ⁩ | voo (Kubutz) | later worlds |
| 169 | `md-syl-g-oo.mp3` | ⁨גֻ⁩ | goo (Kubutz) | later worlds |
| 170 | `md-syl-d-oo.mp3` | ⁨דֻ⁩ | doo (Kubutz) | Worlds 1–2 |
| 171 | `md-syl-h-oo.mp3` | ⁨הֻ⁩ | hoo (Kubutz) | later worlds |
| 172 | `md-syl-z-oo.mp3` | ⁨זֻ⁩ | zoo (Kubutz) | later worlds |
| 173 | `md-syl-ch-oo.mp3` | ⁨חֻ⁩ | choo (Kubutz) | later worlds |
| 174 | `md-syl-t-oo.mp3` | ⁨טֻ⁩ | too (Kubutz) | later worlds |
| 175 | `md-syl-y-oo.mp3` | ⁨יֻ⁩ | yoo (Kubutz) | later worlds |
| 176 | `md-syl-k-oo.mp3` | ⁨כֻּ⁩ | koo (Kubutz) | later worlds |
| 177 | `md-syl-l-oo.mp3` | ⁨לֻ⁩ | loo (Kubutz) | Worlds 1–2 |
| 178 | `md-syl-m-oo.mp3` | ⁨מֻ⁩ | moo (Kubutz) | Worlds 1–2 |
| 179 | `md-syl-n-oo.mp3` | ⁨נֻ⁩ | noo (Kubutz) | later worlds |
| 180 | `md-syl-s-oo.mp3` | ⁨סֻ⁩ | soo (Kubutz) | later worlds |
| 181 | `md-syl-p-oo.mp3` | ⁨פֻּ⁩ | poo (Kubutz) | later worlds |
| 182 | `md-syl-f-oo.mp3` | ⁨פֻ⁩ | foo (Kubutz) | later worlds |
| 183 | `md-syl-tz-oo.mp3` | ⁨צֻ⁩ | tzoo (Kubutz) | later worlds |
| 184 | `md-syl-r-oo.mp3` | ⁨רֻ⁩ | roo (Kubutz) | later worlds |
| 185 | `md-syl-sh-oo.mp3` | ⁨שֻׁ⁩ | shoo (Kubutz) | Worlds 1–2 |
| 186 | `md-syl-b-uh.mp3` | ⁨בְּ⁩ | b with a quick sound (Sheva at the start) | Worlds 1–2 |
| 187 | `md-syl-v-uh.mp3` | ⁨בְ⁩ | v with a quick sound (Sheva at the start) | later worlds |
| 188 | `md-syl-g-uh.mp3` | ⁨גְ⁩ | g with a quick sound (Sheva at the start) | later worlds |
| 189 | `md-syl-d-uh.mp3` | ⁨דְ⁩ | d with a quick sound (Sheva at the start) | Worlds 1–2 |
| 190 | `md-syl-h-uh.mp3` | ⁨הְ⁩ | h with a quick sound (Sheva at the start); a Hei or Ches never starts a word this way: say it the same, for later worlds | later worlds |
| 191 | `md-syl-z-uh.mp3` | ⁨זְ⁩ | z with a quick sound (Sheva at the start) | later worlds |
| 192 | `md-syl-ch-uh.mp3` | ⁨חְ⁩ | ch with a quick sound (Sheva at the start); a Hei or Ches never starts a word this way: say it the same, for later worlds | later worlds |
| 193 | `md-syl-t-uh.mp3` | ⁨טְ⁩ | t with a quick sound (Sheva at the start) | later worlds |
| 194 | `md-syl-y-uh.mp3` | ⁨יְ⁩ | y with a quick sound (Sheva at the start) | later worlds |
| 195 | `md-syl-k-uh.mp3` | ⁨כְּ⁩ | k with a quick sound (Sheva at the start) | later worlds |
| 196 | `md-syl-l-uh.mp3` | ⁨לְ⁩ | l with a quick sound (Sheva at the start) | Worlds 1–2 |
| 197 | `md-syl-m-uh.mp3` | ⁨מְ⁩ | m with a quick sound (Sheva at the start) | Worlds 1–2 |
| 198 | `md-syl-n-uh.mp3` | ⁨נְ⁩ | n with a quick sound (Sheva at the start) | Worlds 1–2 |
| 199 | `md-syl-s-uh.mp3` | ⁨סְ⁩ | s with a quick sound (Sheva at the start) | later worlds |
| 200 | `md-syl-p-uh.mp3` | ⁨פְּ⁩ | p with a quick sound (Sheva at the start) | later worlds |
| 201 | `md-syl-f-uh.mp3` | ⁨פְ⁩ | f with a quick sound (Sheva at the start) | later worlds |
| 202 | `md-syl-tz-uh.mp3` | ⁨צְ⁩ | tz with a quick sound (Sheva at the start) | later worlds |
| 203 | `md-syl-r-uh.mp3` | ⁨רְ⁩ | r with a quick sound (Sheva at the start) | later worlds |
| 204 | `md-syl-sh-uh.mp3` | ⁨שְׁ⁩ | sh with a quick sound (Sheva at the start) | Worlds 1–2 |

## Part 5 · World 3 (Blending Bridge): the words (56)

Say each whole word clearly, the way its lesson says it.

| # | File | Say this word | How it should sound | Used in |
|---|---|---|---|---|
| 205 | `md-word-bas.mp3` | ⁨בַּת⁩ | bas | World 3 |
| 206 | `md-word-dawg.mp3` | ⁨דָּג⁩ | dawg | World 3 |
| 207 | `md-word-yawd.mp3` | ⁨יָד⁩ | yawd | World 3 |
| 208 | `md-word-shaym.mp3` | ⁨שֵׁם⁩ | shaym | World 3 |
| 209 | `md-word-gan.mp3` | ⁨גַּן⁩ | gan | World 3 |
| 210 | `md-word-gam.mp3` | ⁨גַּם⁩ | gam | World 3 |
| 211 | `md-word-gal.mp3` | ⁨גַּל⁩ | gal | World 3 |
| 212 | `md-word-layv.mp3` | ⁨לֵב⁩ | layv | World 3 |
| 213 | `md-word-nayr.mp3` | ⁨נֵר⁩ | nayr | World 3 |
| 214 | `md-word-aytz.mp3` | ⁨עֵץ⁩ | aytz | World 3 |
| 215 | `md-word-sal.mp3` | ⁨סַל⁩ | sal | World 3 |
| 216 | `md-word-min.mp3` | ⁨מִן⁩ | min | World 3 |
| 217 | `md-word-zawhawv.mp3` | ⁨זָהָב⁩ | zaw-hawv | World 3 |
| 218 | `md-word-yehled.mp3` | ⁨יֶלֶד⁩ | yeh-led | World 3 |
| 219 | `md-word-sayfer.mp3` | ⁨סֵפֶר⁩ | say-fer | World 3 |
| 220 | `md-word-lehchem.mp3` | ⁨לֶחֶם⁩ | leh-chem | World 3 |
| 221 | `md-word-gawmawl.mp3` | ⁨גָּמָל⁩ | gaw-mawl | World 3 |
| 222 | `md-word-chawlawv.mp3` | ⁨חָלָב⁩ | chaw-lawv | World 3 |
| 223 | `md-word-kehlev.mp3` | ⁨כֶּלֶב⁩ | keh-lev | World 3 |
| 224 | `md-word-shehmesh.mp3` | ⁨שֶׁמֶשׁ⁩ | sheh-mesh | World 3 |
| 225 | `md-word-dawvawr.mp3` | ⁨דָּבָר⁩ | daw-vawr | World 3 |
| 226 | `md-word-yohm.mp3` | ⁨יוֹם⁩ | yohm | World 3 |
| 227 | `md-word-soos.mp3` | ⁨סוּס⁩ | soos | World 3 |
| 228 | `md-word-tohv.mp3` | ⁨טוֹב⁩ | tohv | World 3 |
| 229 | `md-word-hoo.mp3` | ⁨הוּא⁩ | hoo | World 3 |
| 230 | `md-word-ohr.mp3` | ⁨אוֹר⁩ | ohr | World 3 |
| 231 | `md-word-kohl.mp3` | ⁨קוֹל⁩ | kohl | World 3 |
| 232 | `md-word-shook.mp3` | ⁨שׁוּק⁩ | shook | World 3 |
| 233 | `md-word-dohd.mp3` | ⁨דּוֹד⁩ | dohd | World 3 |
| 234 | `md-word-shofawr.mp3` | ⁨שׁוֹפָר⁩ | sho-fawr | World 3 |
| 235 | `md-word-maw.mp3` | ⁨מָה⁩ | maw | World 3 |
| 236 | `md-word-loh.mp3` | ⁨לֹא⁩ | loh | World 3 |
| 237 | `md-word-tohraw.mp3` | ⁨תּוֹרָה⁩ | toh-raw | World 3 |
| 238 | `md-word-zeh.mp3` | ⁨זֶה⁩ | zeh | World 3 |
| 239 | `md-word-yawfeh.mp3` | ⁨יָפֶה⁩ | yaw-feh | World 3 |
| 240 | `md-word-baw.mp3` | ⁨בָּא⁩ | baw | World 3 |
| 241 | `md-word-mohsheh.mp3` | ⁨מֹשֶׁה⁩ | moh-sheh | World 3 |
| 242 | `md-word-sawdeh.mp3` | ⁨שָׂדֶה⁩ | saw-deh | World 3 |
| 243 | `md-word-kawraw.mp3` | ⁨קָרָא⁩ | kaw-raw | World 3 |
| 244 | `md-word-shabbos.mp3` | ⁨שַׁבָּת⁩ | shab-bos | World 3 |
| 245 | `md-word-immaw.mp3` | ⁨אִמָּא⁩ | im-maw | World 3 |
| 246 | `md-word-sookkaw.mp3` | ⁨סֻכָּה⁩ | sook-kaw | World 3 |
| 247 | `md-word-challaw.mp3` | ⁨חַלָּה⁩ | chal-law | World 3 |
| 248 | `md-word-mittaw.mp3` | ⁨מִטָּה⁩ | mit-taw | World 3 |
| 249 | `md-word-abbaw.mp3` | ⁨אַבָּא⁩ | ab-baw | World 3 |
| 250 | `md-word-kissay.mp3` | ⁨כִּסֵּא⁩ | kis-say | World 3 |
| 251 | `md-word-soochaw.mp3` | ⁨סֻכָה⁩ | soo-chaw | World 3 |
| 252 | `md-word-chawlaw.mp3` | ⁨חָלָה⁩ | chaw-law | World 3 |
| 253 | `md-word-shawlohm.mp3` | ⁨שָׁלוֹם⁩ | shaw-lohm | World 3 |
| 254 | `md-word-awmayn.mp3` | ⁨אָמֵן⁩ | aw-mayn | World 3 |
| 255 | `md-word-mitzvaw.mp3` | ⁨מִצְוָה⁩ | mitz-vaw | World 3 |
| 256 | `md-word-avrawhawm.mp3` | ⁨אַבְרָהָם⁩ | av-raw-hawm | World 3 |
| 257 | `md-word-ehmes.mp3` | ⁨אֱמֶת⁩ | eh-mes | World 3 |
| 258 | `md-word-chehsed.mp3` | ⁨חֶסֶד⁩ | cheh-sed | World 3 |
| 259 | `md-word-bawrooch.mp3` | ⁨בָּרוּךְ⁩ | baw-rooch | World 3 |
| 260 | `md-word-chanookaw.mp3` | ⁨חֲנֻכָּה⁩ | cha-noo-kaw | World 3 |

## Part 6 · World 4 (Tricky Dunes): the words (12)

Say each whole word clearly, the way its lesson says it.

| # | File | Say this word | How it should sound | Used in |
|---|---|---|---|---|
| 261 | `md-word-noach.mp3` | ⁨נֹחַ⁩ | No-ach | World 4 |
| 262 | `md-word-rooach.mp3` | ⁨רוּחַ⁩ | Roo-ach | World 4 |
| 263 | `md-word-vawrach.mp3` | ⁨בָרַח⁩ | vaw-rach | World 4 |
| 264 | `md-word-kaddawh.mp3` | ⁨כַּדָּהּ⁩ | kad-dawh | World 4 |
| 265 | `md-word-ishshaw.mp3` | ⁨אִשָּׁה⁩ | ish-shaw | World 4 |
| 266 | `md-word-immawh.mp3` | ⁨אִמָּהּ⁩ | im-mawh | World 4 |
| 267 | `md-word-mitzvosai.mp3` | ⁨מִצְוֺתַי⁩ | mitz-vo-sai | World 4 |
| 268 | `md-word-avon.mp3` | ⁨עֲוֺן⁩ | a-von | World 4 |
| 269 | `md-word-chukkosai.mp3` | ⁨חֻקּוֹתַי⁩ | chuk-ko-sai | World 4 |
| 270 | `md-word-ligmalechaw.mp3` | ⁨לִגְמַלֶּיךָ⁩ | lig-ma-le-chaw | World 4 |
| 271 | `md-word-mikaddaych.mp3` | ⁨מִכַּדֵּֽךְ⁩ | mi-kad-daych | World 4 |
| 272 | `md-word-vayavraych.mp3` | ⁨וַיַּבְרֵךְ⁩ | va-yav-raych | World 4 |

Total: 272 clips.

## Later parts (sent the same way when their world is built)

- Part 6: the tefillah phrases (World 5)
- Part 7: the Chumash words (World 6)
