/* The places in her world, and how far she has come in each (0 = not started, 1 = all done).
   Progress is shown only as jewels that grow and sparkle on her crown, never as money or points.
   Until her sign-in is built (piece 2), progress is kept on this computer only. ?demo=1 shows a made-up girl's progress. */
/* M. Heinemann (owner), 2026-11-26: "right now i only want one to say Kodesh and one to say general studies ... kodesh should be in hebrew.
   make a picture of a torah for the kodesh one"; "add one that says timeline ... the girls have to do events in order ... It should be its own thing."
   lang: 'he' shows the name in Hebrew, right to left. lab: the part of the Chumash & Timeline Lab the place opens.
   color: each place wears a Keser house color (M. Heinemann 2026-11-26): קודש the Keser Torah maroon, General Studies the Keser Malchus royal blue,
   Timeline the Keser Kehuna green; purple and gold are the base everywhere. girl: a Keser girl in the school uniform stands on the stage beside each place (pictures sent by M. Heinemann, 2026-11-26). */
/* M. Heinemann 2026-11-30: "can you change Kodesh to say Chumash? And make another one that says Yedios Klalios." Both in Hebrew like the first (חומש, ידיעות כלליות);
   Yedios Klalios wears the Keser Malchus royal blue, Rivky stands beside it, and it says "coming soon" until its lessons are built (lab: null). */
/* M. Heinemann 2026-11-30: the cast in the Keser uniform (picture order 4) as framed portraits beside each place: Ayelet by קודש, Malka by Timeline. */
/* M. Heinemann 2026-11-27: "Take out the general studies completely. I only want the timeline lab and the Chumash lab." */
/* M. Heinemann 2026-11-30: "I want to add another thing called Gematria ... written in hebrew": גימטריא, Keser purple, Shira beside it; it opens her
   Gematria Lab (gematria/). Until its picture comes (picture order 7), its card is drawn here in code: gold letters with their values. */
export function gematriaCard() {
  try { const c = document.createElement('canvas'); c.width = 600; c.height = 780; const x = c.getContext('2d');
    const g = x.createRadialGradient(300, 330, 40, 300, 390, 520); g.addColorStop(0, '#6A3FA8'); g.addColorStop(0.55, '#3A1F6A'); g.addColorStop(1, '#1C0D38'); x.fillStyle = g; x.fillRect(0, 0, 600, 780);
    x.strokeStyle = '#D4AA50'; x.lineWidth = 10; x.strokeRect(22, 22, 556, 736); x.strokeStyle = 'rgba(246,227,176,.5)'; x.lineWidth = 2; x.strokeRect(40, 40, 520, 700);
    const L = [['א', 1], ['ב', 2], ['ג', 3], ['י', 10], ['כ', 20], ['ל', 30], ['ק', 100], ['ר', 200], ['ש', 300]];
    x.textAlign = 'center'; x.textBaseline = 'middle';
    L.forEach(([h, v], i) => { const cx = 450 - (i % 3) * 150, cy = 190 + Math.floor(i / 3) * 200;
      x.fillStyle = 'rgba(246,227,176,.10)'; x.beginPath(); x.arc(cx, cy, 70, 0, Math.PI * 2); x.fill(); x.strokeStyle = 'rgba(212,170,80,.7)'; x.lineWidth = 3; x.stroke();
      const t = x.createLinearGradient(cx - 40, cy - 60, cx + 40, cy + 30); t.addColorStop(0, '#FFF6D8'); t.addColorStop(0.5, '#F6E3B0'); t.addColorStop(1, '#C9973E');
      x.fillStyle = t; x.font = '700 92px "Frank Ruhl Libre","David","Times New Roman",serif'; x.fillText(h, cx, cy - 12);
      x.fillStyle = '#F6E3B0'; x.font = '700 30px system-ui,sans-serif'; x.fillText(String(v), cx, cy + 50); });
    return c.toDataURL('image/png'); } catch (e) { return '/pics/keser-logo-mark.webp'; }
}
/* M. Heinemann 2026-12-01: her Rashi Script Lab as its own place, רש״י, next to חומש: Keser gold, her picture (picture order 9: a carved
   shtender with an open scroll, a lamp and a quill); it opens her Rashi Lab (rashi/). No girl stands beside it (the four uniform pictures are in use). */
/* M. Heinemann 2026-12-10: "i would like to create a new lab for Dikduk": דקדוק, its own place, in a deep Keser burgundy; it opens her
   Dikduk Lab (dikduk/). Until its picture comes (picture order 12), its card is drawn here in code: one word in its four forms, the clue letters in gold. */
/* wide: the 4:3 card for home (the four words two by two); otherwise the tall card for her world */
export function dikdukCard(wide) {
  try { const W = wide ? 800 : 600, Hh = wide ? 600 : 780, c = document.createElement('canvas'); c.width = W; c.height = Hh; const x = c.getContext('2d');
    const g = x.createRadialGradient(W / 2, Hh * 0.42, 40, W / 2, Hh / 2, W * 0.87); g.addColorStop(0, '#9A2E4C'); g.addColorStop(0.55, '#5A1530'); g.addColorStop(1, '#2A0A18'); x.fillStyle = g; x.fillRect(0, 0, W, Hh);
    x.strokeStyle = '#D4AA50'; x.lineWidth = 10; x.strokeRect(22, 22, W - 44, Hh - 44); x.strokeStyle = 'rgba(246,227,176,.5)'; x.lineWidth = 2; x.strokeRect(40, 40, W - 80, Hh - 80);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl';
    [['מֶלֶךְ', ''], ['מַלְכָּ', 'ה'], ['מְלָכִ', 'ים'], ['מְלָכ', 'וֹת']].forEach(([a, b], i) => {
      const cx = wide ? (i % 2 ? 220 : 580) : 300, cy = wide ? (i < 2 ? 200 : 400) : 160 + i * 150, bw = wide ? 320 : 440;
      x.fillStyle = 'rgba(246,227,176,.08)'; x.fillRect(cx - bw / 2, cy - 62, bw, 124);
      x.font = '700 ' + (wide ? 88 : 96) + 'px "Frank Ruhl Libre","David","Times New Roman",serif'; const wa = x.measureText(a).width, wb = b ? x.measureText(b).width : 0, left = cx - (wa + wb) / 2;
      x.textAlign = 'left'; x.direction = 'ltr';
      if (b) { const t = x.createLinearGradient(0, cy - 50, 0, cy + 40); t.addColorStop(0, '#FFF6D8'); t.addColorStop(0.5, '#F6E3B0'); t.addColorStop(1, '#C9973E'); x.fillStyle = t; x.fillText(b, left, cy); }
      x.fillStyle = '#FBF3F5'; x.fillText(a, left + wb, cy); x.textAlign = 'center'; });
    return c.toDataURL('image/png'); } catch (e) { return '/pics/keser-logo-mark.webp'; }
}
export const PLACES = [
  { id: 'kodesh',   name: 'חומש', lang: 'he', label: 'Chumash', color: '#6E1428', hex: 0x8e1f35, note: 0, house: 'Keser Torah', girl: '/pics/keser-cast-ayelet-uniform.webp', portrait: true, art: '/pics/keser-place-chumash.webp', lab: 'hub', labName: 'Chumash Lab' },
  { id: 'rashi',    name: 'רש״י', lang: 'he', label: 'Rashi', color: '#8A6420', hex: 0xd4aa50, note: 2, house: '', girl: null, art: '/pics/keser-place-rashi.webp', lab: 'rashi', labName: 'Rashi Lab' },
  { id: 'yedios',   name: 'ידיעות כלליות', lang: 'he', label: 'Yedios Klalios', color: '#1E3F8F', hex: 0x2f5fd0, note: 4, house: 'Keser Malchus', girl: '/pics/keser-cast-rivky-uniform.webp', portrait: true, art: '/pics/keser-place-yomtov.webp', lab: null, labName: 'Coming soon' },
  { id: 'dikduk',   name: 'דקדוק', lang: 'he', label: 'Dikduk', color: '#7A1F3D', hex: 0xa8324f, note: 5, house: '', girl: null, art: null, lab: 'dikduk', labName: 'Dikduk Lab' },
  { id: 'gematria', name: 'גימטריא', lang: 'he', label: 'Gematria', color: '#4B2A85', hex: 0x7a44aa, note: 9, house: '', girl: '/pics/keser-cast-shira-uniform.webp', portrait: true, art: '/pics/keser-place-gematria.webp', lab: 'gematria', labName: 'Gematria Lab' },
  { id: 'timeline', name: 'Timeline', color: '#155E3C', hex: 0x1f8f5c, note: 7, house: 'Keser Kehuna', girl: '/pics/keser-cast-malka-uniform.webp', portrait: true, art: '/pics/keser-place-timeline-path.webp', lab: 'tl', labName: 'Which came first?' },
];
export const DEMO = { kodesh: 0.85, rashi: 0, yedios: 0, timeline: 0, gematria: 0, dikduk: 0 };
PLACES.forEach(p => { if (p.id === 'gematria' && !p.art) p.art = gematriaCard(); if (p.id === 'dikduk' && !p.art) p.art = dikdukCard(); });
export function readProgress(search, store) {
  let raw = {};
  if (/[?&]demo=1\b/.test(search || '')) raw = DEMO;
  else { try { raw = JSON.parse((store && store.getItem('keser.progress')) || '{}') || {}; } catch (e) { raw = {}; } }
  const out = {};
  for (const p of PLACES) { const v = Number(raw[p.id]); out[p.id] = isFinite(v) ? Math.max(0, Math.min(1, v)) : 0; }
  return out;
}
