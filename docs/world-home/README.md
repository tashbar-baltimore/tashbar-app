# The Academy: a new boys' home (PREVIEW ONLY, nothing live)

**Asked for (HoS, 2026-12-10):** "a circular, immersive 3D type situation that they could fly through all the different options ... see what's happening all on one page ... brings them into like a vortex of their world"; "very royal, rich, upscale, high-end, college level, but very fun and bright ... absolutely gorgeous and stunning and breathtaking"; "we don't necessarily need all these icons to have a home ... the academic stuff, a library stuff, money stuff, like a profile stuff"; **"don't make anything live yet. Don't remove anything yet ... I want to fully be able to preview it before it goes live."**

## What it is
- `src/ShWorld.html`, behind the switch `SH_WORLDHOME` (**default 'off'**). Off: the Great Terrace (`src/ShHome.html`) exactly as before; every shell test passes unchanged. Only the preview turns it on.
- ONE page: his name, clock and money, today's lesson with the ONE gold Start, and **four halls**:
  - **My Learning** (`map`): the Chumash & Timeline Lab, Block Builders (Workshop), Torah Tracks, the Chavrusa Arena and the Game Pavilion (with Kodesh Quest) inside it.
  - **My Library** (`library`): its own hall.
  - **My Money** (`bank`): the Store and the Canteen inside it.
  - **Me** (`profile`): Talk to my Rebbe, Music, Olam Haba, Trophy Hall inside it.
  The rooms move with `SHK.insideOf` only while the switch is on, and are put back exactly when it is off. `src/ShMoney.html` draws `inside('bank')` (empty while off).
- **3D (three.js from our own site):** a bright marble rotunda floating above the clouds, an inlaid navy-and-gold floor medallion, a gold-domed Temple of Today in the middle (tap: today's lesson), and four grand gold-framed arches, each a window into its painted hall (art library: `ycw-k-hall-1`, `ycw-k-library-1`, `ycw-k-vault-1`, `ycw-k-room-1`), with waving banners in the hall's color, cypress trees and gold sparkles. Drag / arrows / wheel fly round; tapping an arch dives the camera into the painting through a gold vortex and opens the hall.
- Every hall name is a real kit tile floating under its arch. No 3D: the same page with four painted hall cards.

## Status and next steps (HANDOFF)
- Done: the home (desktop 1366x768 and phone 390x844 looked at), the switch, the rooms per hall.
- 2026-12-10, HoS after the first preview ("It doesn't look amazing yet ... take the midbar dash type like 3D feel ... run through this door to do this"): the round rotunda was replaced by THE ROYAL ROAD: Ari (Midbar Dash's painted runner, `dash-run-ari`, `dash-moves-ari`, copied into the library from the Midbar Dash branch with their catalog rows) runs up a marble avenue to a gate of five painted doors (today in the middle, the four halls); a tap and he sprints through, the doors open, light, the hall opens. Phone: the run on top, Today and the four halls as big buttons under it.
- Picture orders for the royal look: `docs/world-home/PICTURE-ORDER-1.md` (sent to the HoS image account). When they arrive: add to `art/` with catalog rows, then swap them in (`HALLS[].pic`, the sky, the facades).
- Preview: a private, playable copy of the boys' app with a made-up boy and made-up server answers, the switch on (`tools/world-preview.js` builds it). Published 2026-12-10 as a private Claude page "The Academy preview" (owner only). Rebuild: `node tools/world-preview.js <out> <list of pictures>`, then publish the folder (parts files and pictures in a second call).
- Next: restyle the four hall pages (My Learning, My Library, My Money, Me) in the same royal look; then the HoS looks again.
- **Go-live only after the HoS says so** (then: switch default 'on', update `tests/lib/shell-home.js` for the four halls, then remove the old home in a later pull request, each after his yes).

## Check it
- Look as a made-up boy: the screens harness (`tests/lib/screens.js`) with `window.SH_WORLDHOME='on'` set before the boy loads.
- Shell checks with the switch off: shell-home, shell-money, shell-profile, shell-city, shell-work, shell-places, shell-kit all pass.
