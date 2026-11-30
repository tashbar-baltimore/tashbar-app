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
export const PLACES = [
  { id: 'kodesh',   name: 'חומש', lang: 'he', label: 'Chumash', color: '#6E1428', hex: 0x8e1f35, note: 0, house: 'Keser Torah', girl: '/pics/keser-cast-ayelet-uniform.webp', portrait: true, art: '/pics/keser-place-chumash.webp', lab: 'hub', labName: 'Chumash Lab' },
  { id: 'yedios',   name: 'ידיעות כלליות', lang: 'he', label: 'Yedios Klalios', color: '#1E3F8F', hex: 0x2f5fd0, note: 4, house: 'Keser Malchus', girl: '/pics/keser-cast-rivky-uniform.webp', portrait: true, art: '/pics/keser-place-yomtov.webp', lab: null, labName: 'Coming soon' },
  { id: 'timeline', name: 'Timeline', color: '#155E3C', hex: 0x1f8f5c, note: 7, house: 'Keser Kehuna', girl: '/pics/keser-cast-malka-uniform.webp', portrait: true, art: '/pics/keser-place-timeline-path.webp', lab: 'tl', labName: 'Which came first?' },
];
export const DEMO = { kodesh: 0.85, yedios: 0, timeline: 0 };
export function readProgress(search, store) {
  let raw = {};
  if (/[?&]demo=1\b/.test(search || '')) raw = DEMO;
  else { try { raw = JSON.parse((store && store.getItem('keser.progress')) || '{}') || {}; } catch (e) { raw = {}; } }
  const out = {};
  for (const p of PLACES) { const v = Number(raw[p.id]); out[p.id] = isFinite(v) ? Math.max(0, Math.min(1, v)) : 0; }
  return out;
}
