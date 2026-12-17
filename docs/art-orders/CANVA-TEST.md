# Canva pictures compared with the ChatGPT image account (test, 2026-12-17)

The HoS asked: can 2.0 builders (and the Shabbos Island and Kriyah Kingdom projects) get pictures from Canva more easily than from ChatGPT, and is the quality different? The same order lines that ChatGPT already filled were sent word for word to Canva's picture maker, through the Canva connector.

| Order | ChatGPT (in `art/`) | Canva |
|---|---|---|
| `game-e5-reb-avraham` (GAME-E5-1 #1) | Stylized 3D cartoon, matches the cast look; tzitzis and kippah clear; **transparent background**; his square reads like the digit 7. | **Photo-realistic, not the 3D cartoon look ordered**, so he would not match the rest of the cast; kippah barely shows under the cap; square reads correctly; white background (needs cutting out). |
| `game-e4-boys` (GAME-E4-2 #5) | 3D cartoon, both kippahs and tzitzis clear, transparent background. | Same 3D cartoon look, clean and good; tzitzis clear; **the first boy's kippah does not show**; white background. |
| `lang-use-bus-chat` (QUEUE #1) | Warm painting, both kippahs, goats and barn, as ordered. | Seen only as a small preview: scene right, but one boy seems to have no kippah. |

**What the test found**
- **Speed:** Canva returns a picture in 1-2 minutes inside the session, with no email order and no wait for the Art Inbox. That is its big advantage.
- **Quality:** close to ChatGPT, but it follows the order less closely: it changed the drawing style once, and dropped a kippah in 2 of 3 pictures. ChatGPT was better on all three orders.
- **Getting the file out is awkward:**
  - Canva gives only a small preview of a generated picture. To get the full file it has to be put in a design and exported.
  - "Make a design" with the picture **added stock photos and words and dropped one picture**.
  - A plain PDF export shrinks pictures to 800 pixels; a PNG export at pro quality is full size.
  - Downloading needs the host `export-download.canva.com` allowed on the session's environment (allowed on this builder's environment 2026-12-17).
- **No transparent backgrounds** for cut-out figures. Canva has a background remover (not tested).
- Every Canva picture still goes through the same checks as any picture (`docs/HANDOFF-PICS.md`, art rules a-g) and needs a catalog row with Canva as its source.
- Each person needs Canva connected to their own Claude account (claude.ai, Connectors), then a new session.
- Shabbos Island and Kriyah Kingdom pictures are not in this repository, so they were not tested.

**Suggestion (for the HoS to decide):** keep the ChatGPT image account for cast characters and game figures, where the look must match exactly. Try Canva for quick one-off scenes, coloring pages and backgrounds, checking every kippah and tzitzis before use.
