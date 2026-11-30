# Midbar Dash: the recording script (Worlds 1 and 2)

_Made by `node tools/midbar-dash-proof.js` from `web/games/midbar-dash/data.js`._

Rabbi Khaver records every Hebrew sound in the game: no computer voice ever says one (our havara is Litvish). The list was sent to him by email on 2026-11-30 in 4 parts (the email is the one he answers; this page is the same list, kept with the game).

**How:** one recording per part, on a phone, about 2 seconds of quiet between items. The builder cuts each recording at the quiet gaps, checks the count matches the part, listens to every clip, saves each as a small mono MP3 in `art/sounds/` (the file name below) with a catalog row, and asks again for any clip that is unclear. A world turns on for boys (`CLIPS_READY` in the data file and `TL_DASH_CLIPS` in `src/MidbarDash.html`) only when every clip it needs is in.

**If the emailed list differs from this page** (for example a different 13th nekuda name), the emailed list decides the order of the clips in each recording; map them to these file names by what is said.

## Part 1 · the letter names (32)

| # | File | Letter | Say |
|---|---|---|---|
| 1 | `md-name-alef.mp3` | ⁨א⁩ | Aleph |
| 2 | `md-name-beis.mp3` | ⁨בּ⁩ | Beis |
| 3 | `md-name-gimmel.mp3` | ⁨ג⁩ | Gimmel |
| 4 | `md-name-daled.mp3` | ⁨ד⁩ | Daled |
| 5 | `md-name-hei.mp3` | ⁨ה⁩ | Hei |
| 6 | `md-name-vav.mp3` | ⁨ו⁩ | Vav |
| 7 | `md-name-zayin.mp3` | ⁨ז⁩ | Zayin |
| 8 | `md-name-ches.mp3` | ⁨ח⁩ | Ches |
| 9 | `md-name-tes.mp3` | ⁨ט⁩ | Tes |
| 10 | `md-name-yud.mp3` | ⁨י⁩ | Yud |
| 11 | `md-name-kaf.mp3` | ⁨כּ⁩ | Kaf |
| 12 | `md-name-lamed.mp3` | ⁨ל⁩ | Lamed |
| 13 | `md-name-mem.mp3` | ⁨מ⁩ | Mem |
| 14 | `md-name-nun.mp3` | ⁨נ⁩ | Nun |
| 15 | `md-name-samech.mp3` | ⁨ס⁩ | Samech |
| 16 | `md-name-ayin.mp3` | ⁨ע⁩ | Ayin |
| 17 | `md-name-pei.mp3` | ⁨פּ⁩ | Pei |
| 18 | `md-name-tzadi.mp3` | ⁨צ⁩ | Tzadi |
| 19 | `md-name-kuf.mp3` | ⁨ק⁩ | Kuf |
| 20 | `md-name-reish.mp3` | ⁨ר⁩ | Reish |
| 21 | `md-name-shin.mp3` | ⁨שׁ⁩ | Shin |
| 22 | `md-name-tav.mp3` | ⁨תּ⁩ | Tav |
| 23 | `md-name-fchaf.mp3` | ⁨ך⁩ | Final Chaf |
| 24 | `md-name-fmem.mp3` | ⁨ם⁩ | Final Mem |
| 25 | `md-name-fnun.mp3` | ⁨ן⁩ | Final Nun |
| 26 | `md-name-ffei.mp3` | ⁨ף⁩ | Final Fei |
| 27 | `md-name-ftzadi.mp3` | ⁨ץ⁩ | Final Tzadi |
| 28 | `md-name-veis.mp3` | ⁨ב⁩ | Veis |
| 29 | `md-name-chaf.mp3` | ⁨כ⁩ | Chaf |
| 30 | `md-name-fei.mp3` | ⁨פ⁩ | Fei |
| 31 | `md-name-sav.mp3` | ⁨ת⁩ | Sav |
| 32 | `md-name-sin.mp3` | ⁨שׂ⁩ | Sin |

## Part 2 · the nekuda names and the vowel sounds

| # | File | Nekuda | Say |
|---|---|---|---|
| 33 | `md-nek-kometz.mp3` | ⁨אָ⁩ | Kometz |
| 34 | `md-nek-patach.mp3` | ⁨אַ⁩ | Patach |
| 35 | `md-nek-tzeirei.mp3` | ⁨אֵ⁩ | Tzeirei |
| 36 | `md-nek-segol.mp3` | ⁨אֶ⁩ | Segol |
| 37 | `md-nek-sheva.mp3` | ⁨אְ⁩ | Sheva |
| 38 | `md-nek-cholam.mp3` | ⁨אֹ⁩ | Cholam |
| 39 | `md-nek-chirik.mp3` | ⁨אִ⁩ | Chirik |
| 40 | `md-nek-kubutz.mp3` | ⁨אֻ⁩ | Kubutz |
| 41 | `md-nek-shuruk.mp3` | ⁨וּ⁩ | Shuruk |
| 42 | `md-nek-chpatach.mp3` | ⁨אֲ⁩ | Chataf Patach |
| 43 | `md-nek-chsegol.mp3` | ⁨אֱ⁩ | Chataf Segol |
| 44 | `md-nek-chkometz.mp3` | ⁨אֳ⁩ | Chataf Kometz |
| 45 | `md-nek-dagesh.mp3` | ⁨בּ⁩ | Dagesh |
| 46 | `md-vow-aw.mp3` | ⁨אָ⁩ | the sound alone: aw (as in "saw") |
| 47 | `md-vow-ah.mp3` | ⁨אַ⁩ | the sound alone: ah (as in "father") |
| 48 | `md-vow-ay.mp3` | ⁨אֵ⁩ | the sound alone: ay (as in "day") |
| 49 | `md-vow-eh.mp3` | ⁨אֶ⁩ | the sound alone: eh (as in "bed") |
| 50 | `md-vow-ee.mp3` | ⁨אִ⁩ | the sound alone: ee (as in "see") |
| 51 | `md-vow-oy.mp3` | ⁨אֹ⁩ | the sound alone: oy (as in "boy") |
| 52 | `md-vow-oo.mp3` | ⁨אֻ⁩ | the sound alone: oo (as in "moon") |

## Part 3 · every sound with Kometz, Patach, Tzeirei, Segol (76)

| # | File | Say this | How it should sound |
|---|---|---|---|
| 53 | `md-syl-b-aw.mp3` | ⁨בָּ⁩ | baw (Kometz) |
| 54 | `md-syl-v-aw.mp3` | ⁨בָ⁩ | vaw (Kometz) |
| 55 | `md-syl-g-aw.mp3` | ⁨גָ⁩ | gaw (Kometz) |
| 56 | `md-syl-d-aw.mp3` | ⁨דָ⁩ | daw (Kometz) |
| 57 | `md-syl-h-aw.mp3` | ⁨הָ⁩ | haw (Kometz) |
| 58 | `md-syl-z-aw.mp3` | ⁨זָ⁩ | zaw (Kometz) |
| 59 | `md-syl-ch-aw.mp3` | ⁨חָ⁩ | chaw (Kometz) |
| 60 | `md-syl-t-aw.mp3` | ⁨טָ⁩ | taw (Kometz) |
| 61 | `md-syl-y-aw.mp3` | ⁨יָ⁩ | yaw (Kometz) |
| 62 | `md-syl-k-aw.mp3` | ⁨כָּ⁩ | kaw (Kometz) |
| 63 | `md-syl-l-aw.mp3` | ⁨לָ⁩ | law (Kometz) |
| 64 | `md-syl-m-aw.mp3` | ⁨מָ⁩ | maw (Kometz) |
| 65 | `md-syl-n-aw.mp3` | ⁨נָ⁩ | naw (Kometz) |
| 66 | `md-syl-s-aw.mp3` | ⁨סָ⁩ | saw (Kometz) |
| 67 | `md-syl-p-aw.mp3` | ⁨פָּ⁩ | paw (Kometz) |
| 68 | `md-syl-f-aw.mp3` | ⁨פָ⁩ | faw (Kometz) |
| 69 | `md-syl-tz-aw.mp3` | ⁨צָ⁩ | tzaw (Kometz) |
| 70 | `md-syl-r-aw.mp3` | ⁨רָ⁩ | raw (Kometz) |
| 71 | `md-syl-sh-aw.mp3` | ⁨שָׁ⁩ | shaw (Kometz) |
| 72 | `md-syl-b-ah.mp3` | ⁨בַּ⁩ | bah (Patach) |
| 73 | `md-syl-v-ah.mp3` | ⁨בַ⁩ | vah (Patach) |
| 74 | `md-syl-g-ah.mp3` | ⁨גַ⁩ | gah (Patach) |
| 75 | `md-syl-d-ah.mp3` | ⁨דַ⁩ | dah (Patach) |
| 76 | `md-syl-h-ah.mp3` | ⁨הַ⁩ | hah (Patach) |
| 77 | `md-syl-z-ah.mp3` | ⁨זַ⁩ | zah (Patach) |
| 78 | `md-syl-ch-ah.mp3` | ⁨חַ⁩ | chah (Patach) |
| 79 | `md-syl-t-ah.mp3` | ⁨טַ⁩ | tah (Patach) |
| 80 | `md-syl-y-ah.mp3` | ⁨יַ⁩ | yah (Patach) |
| 81 | `md-syl-k-ah.mp3` | ⁨כַּ⁩ | kah (Patach) |
| 82 | `md-syl-l-ah.mp3` | ⁨לַ⁩ | lah (Patach) |
| 83 | `md-syl-m-ah.mp3` | ⁨מַ⁩ | mah (Patach) |
| 84 | `md-syl-n-ah.mp3` | ⁨נַ⁩ | nah (Patach) |
| 85 | `md-syl-s-ah.mp3` | ⁨סַ⁩ | sah (Patach) |
| 86 | `md-syl-p-ah.mp3` | ⁨פַּ⁩ | pah (Patach) |
| 87 | `md-syl-f-ah.mp3` | ⁨פַ⁩ | fah (Patach) |
| 88 | `md-syl-tz-ah.mp3` | ⁨צַ⁩ | tzah (Patach) |
| 89 | `md-syl-r-ah.mp3` | ⁨רַ⁩ | rah (Patach) |
| 90 | `md-syl-sh-ah.mp3` | ⁨שַׁ⁩ | shah (Patach) |
| 91 | `md-syl-b-ay.mp3` | ⁨בֵּ⁩ | bay (Tzeirei) |
| 92 | `md-syl-v-ay.mp3` | ⁨בֵ⁩ | vay (Tzeirei) |
| 93 | `md-syl-g-ay.mp3` | ⁨גֵ⁩ | gay (Tzeirei) |
| 94 | `md-syl-d-ay.mp3` | ⁨דֵ⁩ | day (Tzeirei) |
| 95 | `md-syl-h-ay.mp3` | ⁨הֵ⁩ | hay (Tzeirei) |
| 96 | `md-syl-z-ay.mp3` | ⁨זֵ⁩ | zay (Tzeirei) |
| 97 | `md-syl-ch-ay.mp3` | ⁨חֵ⁩ | chay (Tzeirei) |
| 98 | `md-syl-t-ay.mp3` | ⁨טֵ⁩ | tay (Tzeirei) |
| 99 | `md-syl-y-ay.mp3` | ⁨יֵ⁩ | yay (Tzeirei) |
| 100 | `md-syl-k-ay.mp3` | ⁨כֵּ⁩ | kay (Tzeirei) |
| 101 | `md-syl-l-ay.mp3` | ⁨לֵ⁩ | lay (Tzeirei) |
| 102 | `md-syl-m-ay.mp3` | ⁨מֵ⁩ | may (Tzeirei) |
| 103 | `md-syl-n-ay.mp3` | ⁨נֵ⁩ | nay (Tzeirei) |
| 104 | `md-syl-s-ay.mp3` | ⁨סֵ⁩ | say (Tzeirei) |
| 105 | `md-syl-p-ay.mp3` | ⁨פֵּ⁩ | pay (Tzeirei) |
| 106 | `md-syl-f-ay.mp3` | ⁨פֵ⁩ | fay (Tzeirei) |
| 107 | `md-syl-tz-ay.mp3` | ⁨צֵ⁩ | tzay (Tzeirei) |
| 108 | `md-syl-r-ay.mp3` | ⁨רֵ⁩ | ray (Tzeirei) |
| 109 | `md-syl-sh-ay.mp3` | ⁨שֵׁ⁩ | shay (Tzeirei) |
| 110 | `md-syl-b-eh.mp3` | ⁨בֶּ⁩ | beh (Segol) |
| 111 | `md-syl-v-eh.mp3` | ⁨בֶ⁩ | veh (Segol) |
| 112 | `md-syl-g-eh.mp3` | ⁨גֶ⁩ | geh (Segol) |
| 113 | `md-syl-d-eh.mp3` | ⁨דֶ⁩ | deh (Segol) |
| 114 | `md-syl-h-eh.mp3` | ⁨הֶ⁩ | heh (Segol) |
| 115 | `md-syl-z-eh.mp3` | ⁨זֶ⁩ | zeh (Segol) |
| 116 | `md-syl-ch-eh.mp3` | ⁨חֶ⁩ | cheh (Segol) |
| 117 | `md-syl-t-eh.mp3` | ⁨טֶ⁩ | teh (Segol) |
| 118 | `md-syl-y-eh.mp3` | ⁨יֶ⁩ | yeh (Segol) |
| 119 | `md-syl-k-eh.mp3` | ⁨כֶּ⁩ | keh (Segol) |
| 120 | `md-syl-l-eh.mp3` | ⁨לֶ⁩ | leh (Segol) |
| 121 | `md-syl-m-eh.mp3` | ⁨מֶ⁩ | meh (Segol) |
| 122 | `md-syl-n-eh.mp3` | ⁨נֶ⁩ | neh (Segol) |
| 123 | `md-syl-s-eh.mp3` | ⁨סֶ⁩ | seh (Segol) |
| 124 | `md-syl-p-eh.mp3` | ⁨פֶּ⁩ | peh (Segol) |
| 125 | `md-syl-f-eh.mp3` | ⁨פֶ⁩ | feh (Segol) |
| 126 | `md-syl-tz-eh.mp3` | ⁨צֶ⁩ | tzeh (Segol) |
| 127 | `md-syl-r-eh.mp3` | ⁨רֶ⁩ | reh (Segol) |
| 128 | `md-syl-sh-eh.mp3` | ⁨שֶׁ⁩ | sheh (Segol) |

## Part 4 · every sound with Chirik, Cholam, Kubutz, Sheva (76)

| # | File | Say this | How it should sound |
|---|---|---|---|
| 129 | `md-syl-b-ee.mp3` | ⁨בִּ⁩ | bee (Chirik) |
| 130 | `md-syl-v-ee.mp3` | ⁨בִ⁩ | vee (Chirik) |
| 131 | `md-syl-g-ee.mp3` | ⁨גִ⁩ | gee (Chirik) |
| 132 | `md-syl-d-ee.mp3` | ⁨דִ⁩ | dee (Chirik) |
| 133 | `md-syl-h-ee.mp3` | ⁨הִ⁩ | hee (Chirik) |
| 134 | `md-syl-z-ee.mp3` | ⁨זִ⁩ | zee (Chirik) |
| 135 | `md-syl-ch-ee.mp3` | ⁨חִ⁩ | chee (Chirik) |
| 136 | `md-syl-t-ee.mp3` | ⁨טִ⁩ | tee (Chirik) |
| 137 | `md-syl-y-ee.mp3` | ⁨יִ⁩ | yee (Chirik) |
| 138 | `md-syl-k-ee.mp3` | ⁨כִּ⁩ | kee (Chirik) |
| 139 | `md-syl-l-ee.mp3` | ⁨לִ⁩ | lee (Chirik) |
| 140 | `md-syl-m-ee.mp3` | ⁨מִ⁩ | mee (Chirik) |
| 141 | `md-syl-n-ee.mp3` | ⁨נִ⁩ | nee (Chirik) |
| 142 | `md-syl-s-ee.mp3` | ⁨סִ⁩ | see (Chirik) |
| 143 | `md-syl-p-ee.mp3` | ⁨פִּ⁩ | pee (Chirik) |
| 144 | `md-syl-f-ee.mp3` | ⁨פִ⁩ | fee (Chirik) |
| 145 | `md-syl-tz-ee.mp3` | ⁨צִ⁩ | tzee (Chirik) |
| 146 | `md-syl-r-ee.mp3` | ⁨רִ⁩ | ree (Chirik) |
| 147 | `md-syl-sh-ee.mp3` | ⁨שִׁ⁩ | shee (Chirik) |
| 148 | `md-syl-b-oy.mp3` | ⁨בֹּ⁩ | boy (Cholam) |
| 149 | `md-syl-v-oy.mp3` | ⁨בֹ⁩ | voy (Cholam) |
| 150 | `md-syl-g-oy.mp3` | ⁨גֹ⁩ | goy (Cholam) |
| 151 | `md-syl-d-oy.mp3` | ⁨דֹ⁩ | doy (Cholam) |
| 152 | `md-syl-h-oy.mp3` | ⁨הֹ⁩ | hoy (Cholam) |
| 153 | `md-syl-z-oy.mp3` | ⁨זֹ⁩ | zoy (Cholam) |
| 154 | `md-syl-ch-oy.mp3` | ⁨חֹ⁩ | choy (Cholam) |
| 155 | `md-syl-t-oy.mp3` | ⁨טֹ⁩ | toy (Cholam) |
| 156 | `md-syl-y-oy.mp3` | ⁨יֹ⁩ | yoy (Cholam) |
| 157 | `md-syl-k-oy.mp3` | ⁨כֹּ⁩ | koy (Cholam) |
| 158 | `md-syl-l-oy.mp3` | ⁨לֹ⁩ | loy (Cholam) |
| 159 | `md-syl-m-oy.mp3` | ⁨מֹ⁩ | moy (Cholam) |
| 160 | `md-syl-n-oy.mp3` | ⁨נֹ⁩ | noy (Cholam) |
| 161 | `md-syl-s-oy.mp3` | ⁨סֹ⁩ | soy (Cholam) |
| 162 | `md-syl-p-oy.mp3` | ⁨פֹּ⁩ | poy (Cholam) |
| 163 | `md-syl-f-oy.mp3` | ⁨פֹ⁩ | foy (Cholam) |
| 164 | `md-syl-tz-oy.mp3` | ⁨צֹ⁩ | tzoy (Cholam) |
| 165 | `md-syl-r-oy.mp3` | ⁨רֹ⁩ | roy (Cholam) |
| 166 | `md-syl-sh-oy.mp3` | ⁨שֹׁ⁩ | shoy (Cholam) |
| 167 | `md-syl-b-oo.mp3` | ⁨בֻּ⁩ | boo (Kubutz) |
| 168 | `md-syl-v-oo.mp3` | ⁨בֻ⁩ | voo (Kubutz) |
| 169 | `md-syl-g-oo.mp3` | ⁨גֻ⁩ | goo (Kubutz) |
| 170 | `md-syl-d-oo.mp3` | ⁨דֻ⁩ | doo (Kubutz) |
| 171 | `md-syl-h-oo.mp3` | ⁨הֻ⁩ | hoo (Kubutz) |
| 172 | `md-syl-z-oo.mp3` | ⁨זֻ⁩ | zoo (Kubutz) |
| 173 | `md-syl-ch-oo.mp3` | ⁨חֻ⁩ | choo (Kubutz) |
| 174 | `md-syl-t-oo.mp3` | ⁨טֻ⁩ | too (Kubutz) |
| 175 | `md-syl-y-oo.mp3` | ⁨יֻ⁩ | yoo (Kubutz) |
| 176 | `md-syl-k-oo.mp3` | ⁨כֻּ⁩ | koo (Kubutz) |
| 177 | `md-syl-l-oo.mp3` | ⁨לֻ⁩ | loo (Kubutz) |
| 178 | `md-syl-m-oo.mp3` | ⁨מֻ⁩ | moo (Kubutz) |
| 179 | `md-syl-n-oo.mp3` | ⁨נֻ⁩ | noo (Kubutz) |
| 180 | `md-syl-s-oo.mp3` | ⁨סֻ⁩ | soo (Kubutz) |
| 181 | `md-syl-p-oo.mp3` | ⁨פֻּ⁩ | poo (Kubutz) |
| 182 | `md-syl-f-oo.mp3` | ⁨פֻ⁩ | foo (Kubutz) |
| 183 | `md-syl-tz-oo.mp3` | ⁨צֻ⁩ | tzoo (Kubutz) |
| 184 | `md-syl-r-oo.mp3` | ⁨רֻ⁩ | roo (Kubutz) |
| 185 | `md-syl-sh-oo.mp3` | ⁨שֻׁ⁩ | shoo (Kubutz) |
| 186 | `md-syl-b-uh.mp3` | ⁨בְּ⁩ | b with a quick sound (Sheva at the start) |
| 187 | `md-syl-v-uh.mp3` | ⁨בְ⁩ | v with a quick sound (Sheva at the start) |
| 188 | `md-syl-g-uh.mp3` | ⁨גְ⁩ | g with a quick sound (Sheva at the start) |
| 189 | `md-syl-d-uh.mp3` | ⁨דְ⁩ | d with a quick sound (Sheva at the start) |
| 190 | `md-syl-h-uh.mp3` | ⁨הְ⁩ | h with a quick sound (Sheva at the start) |
| 191 | `md-syl-z-uh.mp3` | ⁨זְ⁩ | z with a quick sound (Sheva at the start) |
| 192 | `md-syl-ch-uh.mp3` | ⁨חְ⁩ | ch with a quick sound (Sheva at the start) |
| 193 | `md-syl-t-uh.mp3` | ⁨טְ⁩ | t with a quick sound (Sheva at the start) |
| 194 | `md-syl-y-uh.mp3` | ⁨יְ⁩ | y with a quick sound (Sheva at the start) |
| 195 | `md-syl-k-uh.mp3` | ⁨כְּ⁩ | k with a quick sound (Sheva at the start) |
| 196 | `md-syl-l-uh.mp3` | ⁨לְ⁩ | l with a quick sound (Sheva at the start) |
| 197 | `md-syl-m-uh.mp3` | ⁨מְ⁩ | m with a quick sound (Sheva at the start) |
| 198 | `md-syl-n-uh.mp3` | ⁨נְ⁩ | n with a quick sound (Sheva at the start) |
| 199 | `md-syl-s-uh.mp3` | ⁨סְ⁩ | s with a quick sound (Sheva at the start) |
| 200 | `md-syl-p-uh.mp3` | ⁨פְּ⁩ | p with a quick sound (Sheva at the start) |
| 201 | `md-syl-f-uh.mp3` | ⁨פְ⁩ | f with a quick sound (Sheva at the start) |
| 202 | `md-syl-tz-uh.mp3` | ⁨צְ⁩ | tz with a quick sound (Sheva at the start) |
| 203 | `md-syl-r-uh.mp3` | ⁨רְ⁩ | r with a quick sound (Sheva at the start) |
| 204 | `md-syl-sh-uh.mp3` | ⁨שְׁ⁩ | sh with a quick sound (Sheva at the start) |

Total: 204 clips.

## Later parts (sent the same way when their world is built)

- Part 5: the Builder and Slide words (World 3)
- Part 6: the tefillah phrases (World 5)
- Part 7: the Chumash words (World 6)
