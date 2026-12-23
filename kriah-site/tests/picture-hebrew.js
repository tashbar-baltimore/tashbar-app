/* The Hebrew in every picture Kriyah Kingdom shows, by file name (art/pics/<name>.webp; a wide picture's slices -1, -2 ... share
   one row). Seat PICTURES-TRUE, 2026-12-18: every picture the site uses (tools/site-art.js) was looked at by eye, letter by letter.
   tests/check-items.js checks that every picture the site uses has a row here, and that a memory picture shows only Hebrew taught
   by the lesson that first shows it. A NEW PICTURE: look at it, then add its row (letters as written, nekudos by name).
   Never write a row you did not look at. */
module.exports = {
 hebrew: {   // pictures that show Hebrew: the school poster letters (their own letter) and the nekudah pictures (letter + nekudah)
  'abp-01-aleph': ['א'],
  'abp-02-beis': ['בּ'],
  'abp-02b-veis': ['ב'],
  'abp-03-gimmel': ['ג'],
  'abp-04-dalet': ['ד'],
  'abp-05-hei': ['ה'],
  'abp-06-vov': ['ו'],
  'abp-07-zayin': ['ז'],
  'abp-08-ches': ['ח'],
  'abp-09-tes': ['ט'],
  'abp-10-yud': ['י'],
  'abp-11-kaf': ['כּ'],
  'abp-11b-chaf': ['כ'],
  'abp-11c-chaf-sofit': ['ך'],
  'abp-12-lamed': ['ל'],
  'abp-13-mem': ['מ'],
  'abp-13b-mem-sofit': ['ם'],
  'abp-14-nun': ['נ'],
  'abp-14b-nun-sofit': ['ן'],
  'abp-15-samech': ['ס'],
  'abp-16-ayin': ['ע'],
  'abp-17-pei': ['פּ'],
  'abp-17a-fei': ['פ'],
  'abp-17b-fei-sofit': ['ף'],
  'abp-18-tzadi': ['צ'],
  'abp-18b-tzadi-sofit': ['ץ'],
  'abp-19-kuf': ['ק'],
  'abp-20-reish': ['ר'],
  'abp-21-shin': ['שׁ'],
  'abp-21b-sin': ['שׂ'],
  'abp-22-tav': ['תּ'],
  'abp-22b-sav': ['ת'],
  'abp-nek-chirik': ['מ', 'chirik'],
  'abp-nek-cholam': ['מ', 'cholam'],
  'abp-nek-kometz': ['מ', 'kometz'],
  'abp-nek-kometz-alef': ['א', 'kometz'],
  'abp-nek-kometz-on-alef': ['א', 'kometz'],   // KRIAH-NEK-2, 2026-12-20 (01RmCu9p): looked at: one Alef, a blue T under it, a boy beside
  'abp-nek-kubutz': ['מ', 'kubutz'],
  'abp-nek-pasach': ['מ', 'pasach'],
  'abp-nek-segol': ['מ', 'segol'],
  'abp-nek-sheva': ['מ', 'sheva'],
  'abp-nek-shuruk': ['ו', 'shuruk'],
  'abp-nek-tzeirei': ['מ', 'tzeirei'],
 },
 none: [
  'kkriyah-toytrain',
  'kkriyah-yaakov-think',
  'kkriyah-shoe',   // 2026-12-18 ONE-COURSE: looked at, a sneaker, no writing   // 2026-12-18 ONE-COURSE: looked at, Yaakov thinking, no writing   // 2026-12-18 ONE-COURSE: looked at, a toy train engine, no writing     // looked at: no letter, nekudah or word in any language (rooms, word pictures, the gate, the walk, the road)
  'kk-bridge-closed',
  'kk-bridge-open',
  'kk-courtyard',
  'kk-fortress-closed',
  'kk-fortress-open',
  'kk-garden-closed',
  'kk-garden-open',
  'kk-gate-closed',
  'kk-gate-open',
  'kk-guard-left',
  'kk-guard-leftb',
  'kk-guard-right',
  'kk-guard-rightb',
  'kk-kingdom-map-t1',   // HOS-1218-3: the painted kingdom map in six pieces (the opening tour), looked at whole: no writing
  'kk-kingdom-map-t2',
  'kk-kingdom-map-t3',
  'kk-kingdom-map-t4',
  'kk-kingdom-map-t5',
  'kk-kingdom-map-t6',
  'kk-room-bridge-glory',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Bridge of Beats: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-bridge-light-off',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Bridge of Beats: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-bridge-light-on',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Bridge of Beats: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-bridge-secret',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Bridge of Beats: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-bridge-stand',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Bridge of Beats: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-bridge-wait',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Bridge of Beats: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-chumash-glory',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Chumash Hall: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-chumash-light-off',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Chumash Hall: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-chumash-light-on',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Chumash Hall: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-chumash-secret',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Chumash Hall: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-chumash-stand',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Chumash Hall: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-chumash-wait',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Chumash Hall: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-fortress-glory',
  'kk-room-fortress-light-off',
  'kk-room-fortress-light-on',
  'kk-room-fortress-secret',
  'kk-room-fortress-stand',
  'kk-room-fortress-wait',
  'kk-room-fortress2-glory',
  'kk-room-fortress2-light-off',
  'kk-room-fortress2-light-on',
  'kk-room-fortress2-secret',
  'kk-room-fortress2-stand',
  'kk-room-fortress2-wait',
  'kk-room-garden-glory',   // 2026-12-18 02:52, ROOMS-1 Listening Garden
  'kk-room-garden-light-off',   // 2026-12-18 02:52, ROOMS-1 Listening Garden
  'kk-room-garden-light-on',   // 2026-12-18 02:52, ROOMS-1 Listening Garden
  'kk-room-garden-spots',   // 2026-12-18 02:52, ROOMS-1 Listening Garden
  'kk-room-garden-stand',   // 2026-12-18 02:52, ROOMS-1 Listening Garden
  'kk-room-garden-wait',   // 2026-12-18 02:52, ROOMS-1 Listening Garden
  'kk-room-letters3-glory',
  'kk-room-letters3-light-off',
  'kk-room-letters3-light-on',
  'kk-room-letters3-secret',
  'kk-room-letters3-stand',
  'kk-room-letters3-wait',
  'kk-room-mine-jewel',   // 2026-12-18 06:40 (01WBvMX1), his own room (a blue jewel): looked at, no writing
  'kk-room-mine-shield',   // 2026-12-18 06:40 (01WBvMX1), his own room (a plain silver shield): looked at, no writing
  'kk-room-mine-stand',   // 2026-12-18 06:40 (01WBvMX1), his own room (two small shelf brackets): looked at, no writing
  'kk-room-mine-trophy',   // 2026-12-18 06:40 (01WBvMX1), his own room (a gold cup): looked at, no writing
  'kk-room-secrets-glory',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Hall of Secrets: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-secrets-light-off',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Hall of Secrets: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-secrets-light-on',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Hall of Secrets: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-secrets-secret',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Hall of Secrets: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-secrets-stand',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Hall of Secrets: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-secrets-wait',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Hall of Secrets: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-siddur-glory',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Siddur Palace: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-siddur-light-off',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Siddur Palace: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-siddur-light-on',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Siddur Palace: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-siddur-secret',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Siddur Palace: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-siddur-stand',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Siddur Palace: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-siddur-wait',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Siddur Palace: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower-glory',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Nekudos Tower: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower-light-off',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Nekudos Tower: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower-light-on',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Nekudos Tower: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower-secret',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Nekudos Tower: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower-stand',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Nekudos Tower: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower-wait',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Nekudos Tower: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower2-glory',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Garden: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower2-light-off',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Garden: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower2-light-on',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Garden: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower2-secret',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Garden: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower2-stand',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Garden: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower2-wait',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Garden: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower3-glory',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Top: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower3-light-off',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Top: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower3-light-on',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Top: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower3-secret',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Top: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower3-stand',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Top: looked at, no writing (the Tower's scroll is a star map)
  'kk-room-tower3-wait',   // 2026-12-18 06:25 (018i8rBu), ROOMS-1 Tower Top: looked at, no writing (the Tower's scroll is a star map)
  'kk-secrets-closed',
  'kk-secrets-open',
  'kk-shields',
  'kk-siddur-closed',
  'kk-siddur-open',
  'kk-tower-closed',
  'kk-tower-open',
  'kk-walk-a-back',
  'kk-walk-a-front',
  'kk-walk-a-side',
  'kk-walk-a-talk',
  'kk-walk-b-back',
  'kk-walk-b-front',
  'kk-walk-b-side',
  'kk-walk-b-talk',
  'kk-walk-c-back',
  'kk-walk-c-front',
  'kk-walk-c-side',
  'kk-walk-c-talk',
  'kk-walk-d-back',
  'kk-walk-d-front',
  'kk-walk-d-side',
  'kk-walk-d-talk',
  'kk-walk-e-back',
  'kk-walk-e-front',
  'kk-walk-e-side',
  'kk-walk-e-talk',
  'kk-warmup-garden',
  'kk-word-abba',
  'kk-word-apple',
  'kk-word-basket',
  'kk-word-bimah',
  'kk-word-boy',
  'kk-word-bread',
  'kk-word-chair',
  'kk-word-challah',
  'kk-word-chanukah',
  'kk-word-child',
  'kk-word-clothes',
  'kk-word-cold',
  'kk-word-darkness',
  'kk-word-dew',
  'kk-word-dog',
  'kk-word-door',
  'kk-word-elephant',
  'kk-word-field',
  'kk-word-fire',
  'kk-word-fish',
  'kk-word-flies',
  'kk-word-foot',
  'kk-word-garden',
  'kk-word-gate',
  'kk-word-gold',
  'kk-word-hail',
  'kk-word-hand',
  'kk-word-happy',
  'kk-word-hook',
  'kk-word-hot',
  'kk-word-house',
  'kk-word-king',
  'kk-word-light',
  'kk-word-man',
  'kk-word-market',
  'kk-word-matzah',
  'kk-word-meat',
  'kk-word-midbar',
  'kk-word-milk',
  'kk-word-mon',
  'kk-word-mountain',
  'kk-word-nose',
  'kk-word-pesach',
  'kk-word-purim',
  'kk-word-rain',
  'kk-word-river',
  'kk-word-road',
  'kk-word-sea',
  'kk-word-sefer',
  'kk-word-shabbos',
  'kk-word-shofar',
  'kk-word-song',
  'kk-word-spoon',
  'kk-word-strawberry',
  'kk-word-sukkah',
  'kk-word-table',
  'kk-word-tefillah',
  'kk-word-tent',
  'kk-word-torah',
  'kk-word-tree',
  'kk-word-wind',
  'kk-word-zaidy',
  'kk-yanky-salute',   // SHIP 12-18: looked at, no Hebrew
  'kk-yanky-jump',     // SHIP 12-18: looked at, no Hebrew
  'kk-yanky-step',
  'kk2-arrival',
  'kk2-coin',
  'kk2-coin-edge',
  'kk2-court-back',
  'kk2-court-fore',
  'kk2-court-fountain',
  'kk2-court-sky',
  'kk2-gate-beyond',
  'kk2-gate-door-left',
  'kk2-gate-door-right',
  'kk2-gate-far',
  'kk2-gate-fore-left',
  'kk2-gate-fore-right',
  'kk2-gate-road',
  'kk2-gate-sky',
  'kk2-gate-wall',
  'kk2-general-arms',
  'kk2-general-arms-talk',
  'kk2-general-cheer',
  'kk2-general-forward',
  'kk2-general-kneel',
  'kk2-general-salute',
  'kk2-jewels',
  'kk2-plaque-blue',
  'kk2-plaque-gold',
  'kk2-scroll',
  'kk2-yanky-cheer',
  'kk2-yanky-crown',
  'kk2-yanky-proud',
  'kk2-yanky-wave',
  'world-lawn',
  'world-r-adult-stand',
  'world-r-adult-walk',
  'world-r-ari-stand',
  'world-r-ari-walk',
  'world-r-avenue',
  'world-r-balustrade',
  'world-r-cypress',
  'world-r-flowerbed',
  'world-r-hedge',
  'world-r-plaza',
  'world-r-topiary-cone',
  'world-r2-column',
  'world-r2-skyline',
  'ycb-ic-electives',
  'ycb-ic-worksheet',
  'ycw-c-sky',
  'ycw-ic-arena',   // 2026-12-18 06:28 (018i8rBu), HOS-1218-14 ring icons: looked at, no writing
  'ycw-ic-bank',   // 2026-12-18 06:28 (018i8rBu), HOS-1218-14 ring icons: looked at, no writing
  'ycw-ic-blocks',   // 2026-12-18 06:28 (018i8rBu), HOS-1218-14 ring icons: looked at, no writing
  'ycw-ic-detective',   // 2026-12-18 06:28 (018i8rBu), HOS-1218-14 ring icons: looked at, no writing
  'ycw-ic-games',   // 2026-12-18 06:28 (018i8rBu), HOS-1218-14 ring icons: looked at, no writing
  'ycw-ic-library',   // 2026-12-18 06:28 (018i8rBu), HOS-1218-14 ring icons: looked at, no writing
  'ycw-ic-music',   // 2026-12-18 06:28 (018i8rBu), HOS-1218-14 ring icons: looked at, no writing
  'ycw-ic-skills',   // 2026-12-18 06:28 (018i8rBu), HOS-1218-14 ring icons: looked at, no writing
  'ycw-ic-tracks',   // 2026-12-18 06:28 (018i8rBu), HOS-1218-14 ring icons: looked at, no writing
  'ycw-ic-trail',   // 2026-12-18 06:28 (018i8rBu), HOS-1218-14 ring icons: looked at, no writing
  'ycw-ic-trophy',   // 2026-12-18 06:28 (018i8rBu), HOS-1218-14 ring icons: looked at, no writing
  'ycw-k-chest',
  'ycw-k-clouds',
  'ycw-k-far',
  'ycw-k-gate-hall',
  'ycw-k-gate-royal-door-l',
  'ycw-k-gate-royal-door-r',
  'ycw-k-hall',
  'ycw-k-library',
  'ycw-k-summit',
  'ycw-k-trophies',
  'ycw-k-vault',
  'kk-icon-shield',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-teach-dag',   // 2026-12-20 (01RmCu9p), KRIAH-ROOMS-3 second pass: looked at against its order, no letter, number or writing
  'kk-teach-keser',   // 2026-12-20 (01RmCu9p), KRIAH-ROOMS-3 second pass: looked at against its order, no letter, number or writing
  'kk-teach-kiddush-cup',   // 2026-12-20 (01RmCu9p), KRIAH-ROOMS-3 second pass: looked at against its order, no letter, number or writing
  'kk-teach-shield-tower',   // 2026-12-20 (01RmCu9p), KRIAH-ROOMS-3 second pass: looked at against its order, no letter, number or writing
  'kk-teach-tapuach',   // 2026-12-20 (01RmCu9p), KRIAH-ROOMS-3 second pass: looked at against its order, no letter, number or writing
  'kk-teach-tzitzis',   // 2026-12-20 (01RmCu9p), KRIAH-ROOMS-3 second pass: looked at against its order, no letter, number or writing
  'kk-teach-ugah',   // 2026-12-20 (01RmCu9p), KRIAH-ROOMS-3 second pass: looked at against its order, no letter, number or writing
  'kk-land-bridge',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-land-chumash',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-land-fortress',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-land-fortress2',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-land-letters3',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-land-secrets',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-land-siddur',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-land-tower',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-land-tower2',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-land-tower3',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-avatiach',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-balonim',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-challah',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-chataf-plank',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-chirik-pearl',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-cholam-moon',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-gevinah',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-havdalah',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-kometz-table',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-kubutz-stones',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-lulav',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-matzah',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-ner',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-pasach-plank',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-perach',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-rimon',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-sefer',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-segol-nest',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-shabbos-candles',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-sheva-lanterns',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-shield-bridge',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-shield-fortress',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-shield-fortress2',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-shield-letters3',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-shield-secrets',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-shield-tower2',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-shield-tower3',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-shofar',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-sufganiyah',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-tallis',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-tzeirei-eggs',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-vered',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-yad',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-teach-zayis',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-3: looked at against its order, no letter, number or writing
  'kk-door-bridge-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-bridge-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-bridge-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-chumash-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-chumash-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-chumash-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-fortress-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-fortress-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-fortress-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-fortress2-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-fortress2-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-fortress2-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-garden-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-garden-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-garden-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-letters3-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-letters3-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-letters3-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-light',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-mine-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-mine-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-mine-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-secrets-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-secrets-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-secrets-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-siddur-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-siddur-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-siddur-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-tower-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-tower-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-tower-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-tower2-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-tower2-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-tower2-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-tower3-frame',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-tower3-left',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-door-tower3-right',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-icon-chest',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-icon-crown',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-icon-key',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-icon-lamp',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-icon-plate-gold',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-icon-plate',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-icon-scroll',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-scroll-open',   // 2026-12-23 (GATE, 01GJ5WbB): Dot's KR-SCROLL, looked at: blank parchment and two wooden rollers, no letter or writing (the card's Hebrew is real text on top)
  'kk-room-mine-glory',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
  'kk-room-mine-wait',   // 2026-12-20 (01RmCu9p), ROOMS-ART intake of KRIAH-ROOMS-1/2: looked at against its order, no letter, number or writing (blank plates and shields: code sets the letter)
 ]
};
