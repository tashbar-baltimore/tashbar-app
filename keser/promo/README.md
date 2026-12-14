# Keser Girls 3.0 · the preview video

M. Heinemann 2026-12-11: "create a preview of the app that can show people what the app does that i can put on the website or on ... someone's whatsapp status".
Her choices: a short video (about 35 seconds) filmed from the real app as a made-up girl (Tova Madeup, on a stand-in database; nothing real), with the app's own chimes, and a music track she sends.

Made by these scripts (not part of the site; `build.js` never copies this folder):
1. Font for the words: `curl -s "<a Playfair Display 700 .ttf from fonts.gstatic.com>" -o keser/promo/pages/playfair.ttf` (SIL Open Font License).
2. `node keser/promo/film.js tall` and `node keser/promo/film.js wide`: films each scene (sign-in, her world, Chumash Lab, Rashi, Gematria, Timeline, her room and Gem Shop, House Points) into `keser/promo/raw/` (not saved in git).
3. `node keser/promo/caps.js tall|wide`: the gold words under each scene.
4. `node keser/promo/assemble.js tall|wide [music.mp3]`: joins the scenes with soft fades, mixes the chimes (and her music, under them), writes `keser-girls-preview-tall.mp4` (1080x1920, WhatsApp status) and `-wide.mp4` (1920x1080, website).

**Version 2 (her change, 2026-12-11):** "I want them to be able to see that you press on one, it brings you in, then you can go back. Then you can press on a different one ... Then focus a little bit on the gems, and also on the store, the room, and also on the house points."
So `film2.js` films ONE visit (a new segment at each page change, so every tap that opens a page is a straight cut): sign in, her world, into the Timeline and back, into Gematria (a gem) and back, into the Chumash Lab and back, her gems and House Points, the Gem Shop (she buys the Starry sky), her room, her crown, her trophies, the classroom board. `assemble2.js tall|wide [music]` joins it (words change as she goes; app parts 1.08x so the tall one stays under WhatsApp's minute). Run: `node keser/promo/film2.js tall` then `node keser/promo/assemble2.js tall`.

**Version 3 (her change, 2026-12-14):** "show more of the chumash lab". The visit now starts with the Chumash Lab (a look over its five labs, Shorashim, a group's four steps, spelling a shoresh, then back out), then the Timeline, then Gematria. The classroom-board shot at the end was taken out (House Points already shows in her world). The tall one plays the app parts 1.18x (`SPEED`) to stay under a minute; the wide one: `SPEED=1.08 node keser/promo/assemble2.js wide`.

**Version 4 (her change, 2026-12-14):** "make the timeline show the hebrew version". In the Timeline she taps עִבְרִית first, so the cards show the event names in Hebrew (her 2026-12-10 decision: everything else stays English), and she places שֵׁשֶׁת יְמֵי בְּרֵאשִׁית. To stay under a minute, the tall one leaves out the sign-in and plays the app parts 1.22x: `SPEED=1.22 SKIP=signin node keser/promo/assemble2.js tall`; wide: `SPEED=1.08 node keser/promo/assemble2.js wide`.

Status: version 4 sent to her 2026-12-14 (tall 59.8 s, wide 82.4 s). Waiting on: her music track and her changes. Waiting on: her music track, and what she wants changed.
