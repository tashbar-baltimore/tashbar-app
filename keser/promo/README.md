# Keser Girls 3.0 · the preview video

M. Heinemann 2026-12-11: "create a preview of the app that can show people what the app does that i can put on the website or on ... someone's whatsapp status".
Her choices: a short video (about 35 seconds) filmed from the real app as a made-up girl (Tova Madeup, on a stand-in database; nothing real), with the app's own chimes, and a music track she sends.

Made by these scripts (not part of the site; `build.js` never copies this folder):
1. Font for the words: `curl -s "<a Playfair Display 700 .ttf from fonts.gstatic.com>" -o keser/promo/pages/playfair.ttf` (SIL Open Font License).
2. `node keser/promo/film.js tall` and `node keser/promo/film.js wide`: films each scene (sign-in, her world, Chumash Lab, Rashi, Gematria, Timeline, her room and Gem Shop, House Points) into `keser/promo/raw/` (not saved in git).
3. `node keser/promo/caps.js tall|wide`: the gold words under each scene.
4. `node keser/promo/assemble.js tall|wide [music.mp3]`: joins the scenes with soft fades, mixes the chimes (and her music, under them), writes `keser-girls-preview-tall.mp4` (1080x1920, WhatsApp status) and `-wide.mp4` (1920x1080, website).

Status: first cut sent to her 2026-12-11. Waiting on: her music track, and what she wants changed.
