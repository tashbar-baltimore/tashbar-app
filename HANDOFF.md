ROW: SEAT ART AND SOUND · WORK BRANCH: claude/work-game-art-3 · GATE REACHED: n/a (a seat, not a game)

DONE
- Seat taken over 2026-12-03 05:55 UTC (lock claude/seat-game-art-and-sound, commit 145062f), session https://claude.ai/code/session_01RmCu9s8wPBb18hbGJneVR4.
- Order GAME-TEX-1 written (docs/art-orders/GAME-ART.md): 20 seamless painted textures, 4 skies, 2 far layers for Look A; emailed to the HoS's image account (see OPEN for the send result).
- tools/game-art/tile-check.js: seam score for a texture (pass < 1.5), --x-only for strips, --out for a 3 x 3 tiled picture.
- docs/games/ART-KIT.md: a Look A section (what is ordered, stand-ins, the flat models need textures, the arrival check).
- Inbox check 06:00 UTC: nothing from GAME-3D-1 (the 3D characters) yet; no "Tashbar Art Inbox" folder is visible to this account's Drive.

NEXT
1. Check the email inbox and the Drive folder "Tashbar Art Inbox" for GAME-TEX-1 and GAME-3D-1 replies. Each file: own empty folder (untrusted), check against its line, tile-check.js, convert to WebP <= 1,100 px / 200 KB (ffmpeg -i x.png -c:v libwebp -quality 85 art/pics/<id>.webp), original to art/originals/, node tools/art-catalog.js, fill the row, mark the order line DONE.
2. When the textures are in: textured versions of the world models in tools/game-art/models.js as new ids game-*-2 (UVs + the texture), never replacing the old files.

DECIDED
- Look A (HoS 2026-12-03). Every surface painted; ids game-tex-*, game-sky-*-1/-2, game-far-*-1/-2.
- Skies and far layers come as two halves (library limit 1,100 px wide); the kit joins -1 and -2 side by side (the G-KIT sample already does this).
- Textures are AI-painted by order (Art Bible section 2), not code noise; code stand-ins live in the kit only, never in art/.

OPEN
- GAME-TEX-1 emailed 06:05 UTC (thread 1a23a78f4db0fefe). Waiting for the files.

RUN
- node tools/game-art/tile-check.js art/pics/<file>.webp [--x-only] [--out /tmp/tiled.png]
- node tools/art-catalog.js   (after adding a library file)
