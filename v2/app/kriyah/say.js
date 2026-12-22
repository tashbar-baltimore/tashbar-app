/* Kriyah Kingdom: the General's voice (WORLD-PLAN section 8, HoS 2026-12-17: the child never has to read English).
   Every line the General says to the child is spoken aloud:
   - a recorded line (/pics/sounds/kk-say-<id>.mp3, listed in kriah-site/VOICE-LINES.md) when it exists;
   - until then the browser's own English voice, as a stand-in.
   Hebrew is never made by a machine: a line that names a letter or a nekudah, or holds Hebrew letters,
   waits for its recording (the grown-up beside him says it meanwhile), and his name is left out of the
   machine voice (it mispronounces names). Honours the site's Sound on/off (KriahGame.Sound.muted). */
(function(root){
"use strict";
// lines already recorded: id -> exact words (fill in as recordings arrive; site-art copies kk-say-* files)
const REC = {};
const HEB = /[\u0590-\u05FF]/;
// Hebrew and Yiddish words and nekudah sounds in English letters (a lesson's hook: "Mah Tovu", "Read like a real Yid in shul!",
// "Show me eh and ay!"; a picture word's meaning, which quest.js says aloud: "Chanukah", "challah"): a machine says them wrong, so such
// a line waits for its recording (PROOF 2026-12-17, tests/check-voice.js; REVIEW 2026-12-17, tests/play-noread.js). The app's own name
// is the one word simply left out ("Welcome to the Kingdom!").
const HEBW = /\b(nekudah|nekudos|siddur|chumash|modeh|ani|mah|tovu|torah|tziva|pasuk|pesukim|shul|yid|bereishis|talmid|hashem|shema|brachos|bracha|daven\w*|eh|ay|aw|ee|oo|Kriyah|Kriah|Shabbos|Pesach|Purim|Chanukah|Sukkos|Shavuos|Rosh|Kippur|sefer|sefarim|shofar|sukkah|challah|matzah|bimah|midbar|mon|tefillah|tefillin|tallis|tzitzis|menorah|kiddush|havdalah|mitzvah|mitzvos|Abba|Zaidy|Bubby|Ima|Moshe|Moshiach|Mishnah|Minchah|neshamah|tzaddik|chosson|yarmulke|shevet|mashal|rebbe|kodesh|Mikdash|Hamikdash|Yom|Tov)\b/i;
const NEK = ['Kometz','Pasach','Chirik','Segol','Tzeirei','Cholam','Kubutz','Shuruk','Sheva','Chataf','Dagesh','Nekudah','Nekudos','Alef-Beis','Aleph-Beis'];
let names = null, child = '', last = '', lastHeb = false, lbl = '', lblT = 0, voice = null, cur = null;
const muted = () => root.KriahGame && root.KriahGame.Sound && root.KriahGame.Sound.muted;
const syn = () => root.speechSynthesis && root.SpeechSynthesisUtterance ? root.speechSynthesis : null;
const norm = t => String(t||'').replace(/\s+/g,' ').trim();
const hebNames = () => { if(names) return names; const C = root.KriahCourse, ws = new Set(NEK);
  if(C && C.NAME) Object.values(C.NAME).forEach(n => String(n).split(/[\s,]+/).forEach(w => { if(/^[A-Z]/.test(w)) ws.add(w); }));
  ['Ches','Tes','Shin','Sin','Suf','Tuf','Reish','Ayin','Kuf','Tzadi','Fei','Pei','Nun','Mem','Lamed','Samech','Yud','Kaf','Chaf','Vov','Hei','Daled','Gimmel','Veis','Beis','Alef','Zayin'].forEach(w => ws.add(w));
  if(!C) return new RegExp('\\b('+[...ws].join('|')+')\\b');
  return names = new RegExp('\\b('+[...ws].join('|')+')\\b'); };
function pick(){ const s = syn(); if(!s) return null; const vs = s.getVoices().filter(v => /^en/i.test(v.lang)); if(!vs.length) return null;
  for(const re of [/UK English Male/i, /Daniel/i, /\bDavid\b/i, /\bGuy\b/i, /\bAlex\b/i, /\bMale\b/i, /en-US/i, /en-GB/i])
    { const v = vs.find(v => re.test(v.name) || re.test(v.lang)); if(v) return v; }
  return vs[0]; }
if(syn()) { try { voice = pick(); root.speechSynthesis.onvoiceschanged = () => { voice = pick(); }; } catch(e){} }
const idOf = t => Object.keys(REC).find(k => REC[k] === t);
// what the machine voice may say: nothing Hebrew, no letter or nekudah names, not his name
function machineOk(t){ t = String(t).replace(/\s*\bKriyah\b/g, '');
  // his name first (never said by the machine), then the checks: a boy named Moshe still hears "Well done!"; his name may be typed in English or in Hebrew (משה): edges that see any letter, not \b (which sees only a-z) (REVIEW 2026-12-17)
  let s = t; if(child){ const c = child.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'), A = '(?<![\\p{L}\\p{M}])', Z = '(?![\\p{L}\\p{M}])';
    s = s.replace(new RegExp(A+c+'\'s'+Z,'gu'), 'your').replace(new RegExp(A+c+' is'+Z,'gu'), 'you are').replace(/(^|[.!?]\s+)(you are|your)/g, (m, a, w) => a+w[0].toUpperCase()+w.slice(1));   // "Moshe is now a Knight!": "You are now a Knight!"; "Moshe's palace": "Your palace"
    s = s.replace(new RegExp(',?\\s*'+A+c+Z+',?','gu'), ' '); }
  if(HEB.test(s) || HEBW.test(s) || hebNames().test(s)) return null;
  s = norm(s.replace(/\s+([!?.,])/g,'$1').replace(/^[,!\s]+/,'')); return /[a-z]/i.test(s) ? s : null; }
const Say = {
  name(n){ child = norm(n); },
  stop(){ try { if(cur){ cur.pause(); cur = null; } const s = syn(); if(s) s.cancel(); } catch(e){} },
  /* speak a line to the child; returns 'rec', 'machine' or '' (not spoken: muted, Hebrew, or no voice here).
     why: '' (spoken), 'heb' (it waits for its recording: the grown-up says it), 'muted', 'novoice' */
  why: '',
  speak(t, heb){ t = norm(t); this.why = ''; if(!t) return ''; last = t; lastHeb = !!heb; this.stop(); if(muted()){ this.why = 'muted'; return ''; }
    const id = idOf(t); if(id){ try { cur = new Audio('/sounds/kk-say-'+id+'.mp3'); cur.play().catch(()=>{}); return 'rec'; } catch(e){} }
    const s = syn(), m = heb ? null : machineOk(t); if(!m){ this.why = 'heb'; return ''; } if(!s){ this.why = 'novoice'; return ''; }
    try { const u = new SpeechSynthesisUtterance(m); if(voice) u.voice = voice; u.lang = (voice && voice.lang) || 'en-US'; u.rate = .92; u.pitch = .95; s.speak(u); return 'machine'; } catch(e){ return ''; } },
  /* a place's name, said when he points at it (a door, a game): does not replace the General's last line.
     keep: the showing hand's whole instruction, which the ear then says again (he may have missed it) */
  label(t, keep){ t = norm(t); const now = Date.now(); if(keep){ last = norm(keep); lastHeb = false; } if(!t || (t === lbl && now - lblT < 1500)) return ''; lbl = t; lblT = now;
    if(muted()) return ''; const s = syn(), m = machineOk(t); if(!s || !m) return '';
    try { s.cancel(); const u = new SpeechSynthesisUtterance(m); if(voice) u.voice = voice; u.lang = (voice && voice.lang) || 'en-US'; u.rate = .95; s.speak(u); return 'machine'; } catch(e){ return ''; } },
  /* a game's direction, said by the showing hand (or not at all after his first rounds): the ear says it again (REVIEW 2026-12-17) */
  hold(t){ t = norm(t); if(t){ last = t; lastHeb = false; } return t; },
  /* is the General speaking right now (a recording or the machine voice)? voice.js does not count that as talk in a clip */
  busy(){ try { const s = syn(); return !!((s && s.speaking) || (cur && !cur.paused && !cur.ended)); } catch(e){ return false; } },
  again(){ return last ? this.speak(last, lastHeb) : ''; },
  last(){ return last; },
  machineOk };
root.KKSay = Say;
})(typeof self !== "undefined" ? self : this);
