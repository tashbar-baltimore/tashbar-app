/* Kriyah Kingdom: the letter-by-letter checker for the fixed item lists (ITEMS seat, PROMPT B6/B9).
   Independent of course.js's own reader: it spells each item back (letter, dot, nekudah) and works out how it is read
   (Ashkenazi), so a written sound that does not match shows up. Used by tools/draft-course-items.js and tests/check-items.js. */
'use strict';
const isLet = ch => ch >= 'א' && ch <= 'ת';
const NAMES = {'א':'Alef','ב':'Veis','ג':'Gimmel','ד':'Daled','ה':'Hei','ו':'Vov','ז':'Zayin','ח':'Ches','ט':'Tes','י':'Yud','כ':'Chaf','ך':'Chaf sofis','ל':'Lamed','מ':'Mem','ם':'Mem sofis','נ':'Nun','ן':'Nun sofis','ס':'Samech','ע':'Ayin','פ':'Fei','ף':'Fei sofis','צ':'Tzadik','ץ':'Tzadik sofis','ק':'Kuf','ר':'Reish','ש':'Shin','ת':'Sov'};
const DOTTED = {'ב':'Beis','כ':'Kaf','פ':'Pei','ת':'Tov'};
const MK = {'\u05B0':'Sheva','\u05B1':'Chataf Segol','\u05B2':'Chataf Pasach','\u05B3':'Chataf Kometz','\u05B4':'Chirik','\u05B5':'Tzeirei','\u05B6':'Segol','\u05B7':'Pasach','\u05B8':'Kometz','\u05B9':'Cholam','\u05BA':'Cholam','\u05BB':'Kubutz','\u05BC':'dot','\u05C1':'right dot','\u05C2':'left dot'};
const CONS = {'א':'','ב':'v','ג':'g','ד':'d','ה':'h','ו':'v','ז':'z','ח':'ch','ט':'t','י':'y','כ':'ch','ך':'ch','ל':'l','מ':'m','ם':'m','נ':'n','ן':'n','ס':'s','ע':'','פ':'f','ף':'f','צ':'tz','ץ':'tz','ק':'k','ר':'r','ש':'sh','ת':'s'};
const HARD = {'ב':'b','כ':'k','ך':'k','פ':'p','ף':'p','ת':'t'};
function clusters(w){ const out=[]; for(const ch of w.normalize('NFC')){ if(isLet(ch)) out.push({b:ch, m:''}); else if(out.length && ch>='\u0591' && ch<='\u05C7') out[out.length-1].m+=ch; } return out; }
/* spell(word): "Beis Kometz, Alef Kometz" */
function spell(text){ return text.split(/[\s\u05BE]+/).filter(Boolean).map(w=>clusters(w).map(c=>{ const dot=c.m.includes('\u05BC');
  let n = c.b==='ש' ? (c.m.includes('\u05C2')?'Sin':'Shin') : (dot && DOTTED[c.b]) ? DOTTED[c.b] : NAMES[c.b];
  if(c.b==='ו' && dot && !/[\u05B0-\u05BB]/.test(c.m)) return 'Shuruk (Vov with a dot inside)';
  if(c.b==='ו' && c.m.includes('\u05B9') && !/[\u05B0-\u05B8\u05BB]/.test(c.m)) return 'Cholam (Vov with a dot on top)';
  if(dot && !DOTTED[c.b]) n += ' with a dot';
  const ms=[...c.m].filter(x=>!['\u05BC','\u05C1','\u05C2'].includes(x)).map(x=>MK[x]).filter(Boolean); return ms.length ? n+' '+ms.join(' ') : n; }).join(', ')).join(' / '); }
/* sound(word, rules): how it is read, Ashkenazi, written the way the course writes sounds ("baw", "maw-shawl", "sh'ma").
   rules.katan: the word has a Kometz Katan (its first Kometz before a Sheva says o). */
const VOW = {'\u05B8':['aw','aw'],'\u05B7':['ah','a'],'\u05B6':['eh','e'],'\u05B5':['ay','ay'],'\u05B4':['ee','i'],'\u05B9':['o','o'],'\u05BA':['o','o'],'\u05BB':['oo','oo'],'\u05B2':['a','a'],'\u05B1':['e','e'],'\u05B3':['o','o']};
function vowelMark(m){ for(const ch of m) if(VOW[ch] || ch==='\u05B0') return ch; return null; }
function soundWord(w, katan){
  const cs = clusters(w), n = cs.length, U = [];   // units: {c: consonant sound, v: vowel mark or 'oo'/'o' (from a Vov), na: sheva na, close: closes the beat, dbl: doubled}
  let katanUsed = !katan;
  for(let i=0;i<n;i++){ const c=cs[i], dot=c.m.includes('\u05BC'), vm=vowelMark(c.m), last=i===n-1, prev=U[U.length-1];
    let cons = c.b==='ש' ? (c.m.includes('\u05C2')?'s':'sh') : (dot && HARD[c.b]) ? HARD[c.b] : CONS[c.b];
    // Vov as a vowel
    if(c.b==='ו' && dot && !vm){ if(prev && !prev.v) { prev.v='oo'; prev.vk='oo'; continue; } U.push({c:'', v:'oo', vk:'oo'}); continue; }
    if(c.b==='ו' && c.m.includes('\u05B9') && (!vm || vm==='\u05B9') && !/[\u05B0-\u05B8\u05BB]/.test(c.m)){ if(prev && !prev.v){ prev.v='o'; prev.vk='o'; continue; } }
    if(c.b==='ו' && c.m.includes('\u05B9') && i>0 && !cs[i-1].m.match(/[\u05B0-\u05BB]/) && !vm){ continue; }
    // a letter whose next is a cholam-Vov (שָׁלוֹם: the Lamed takes the o)
    if(!vm && !last && cs[i+1].b==='ו' && (cs[i+1].m.includes('\u05B9') || (cs[i+1].m.includes('\u05BC') && !vowelMark(cs[i+1].m))) && c.b!=='ו'){ const d0 = dot && i>0 && c.b!=='ה' && prev && prev.v && prev.v!=='\u05B0' && !prev.na; if(d0) prev.dblc=cons; U.push({c:cons, v:null, vk:null, dbl:d0}); continue; }
    // the helper Yud and quiet letters
    if(c.b==='י' && !vm && !dot && prev && ['\u05B4','\u05B5','\u05B6'].includes(prev.v)){ prev.yud=true; continue; }
    if(c.b==='י' && !vm && !dot && last && prev && prev.v==='\u05B7'){ prev.ai=true; continue; }
    if(c.b==='י' && !vm && !dot && !last && prev && prev.v==='\u05B8' && i+1===cs.length-1 && cs[i+1].b==='ו' && !cs[i+1].m) continue;   // ָיו at the end says awv (אֵלָיו: ay-lawv)
    if((c.b==='א' || (c.b==='ה' && !dot)) && !vm && i>0){ if(last || prev.v) { prev.quiet=(prev.quiet||'')+c.b; continue; } }
    // Pasach at the end under Ches, Ayin (or Hei with a dot)
    if(last && vm==='\u05B7' && (c.b==='ח' || c.b==='ע' || (c.b==='ה' && dot)) && i>0){ U.push({c:'', v:'\u05B7', vk:'endpasach', end:cons}); continue; }
    // doubling dot: a dotted letter (not Vov) right after a full vowel closes the beat before
    const dbl = dot && i>0 && (c.b!=='ו' || vm) && c.b!=='ה' && prev && prev.v && prev.v!=='\u05B0' && !prev.na;
    let v = vm, na=false;
    if(vm==='\u05B0'){ if(last || (c.b==='ך')) { v=null; }
      else if(i===0 || (prev && prev.close) || dbl || (i===1 && shur(cs[0])) || (!last && cs[i+1].b===c.b && !cs[i+1].m.includes('\u05BC')) || NAW.has(w.normalize('NFC'))) na=true;   /* after the opening וּ ("and") the Sheva is said: וּבְכָל oo-v'chol */
      else v=null; }
    U.push({c:cons, v: na?'\u05B0':v, na, dbl, close: vm==='\u05B0' && !na});
  }
  // beats: each unit with a vowel starts a beat; a unit with none closes the beat before it
  const beats=[]; let pre='';
  U.forEach((u,k)=>{
    if(u.na){ if(u.dbl && beats.length) beats[beats.length-1].coda += u.c; pre += u.c+"'"; return; }   // a doubled letter with a said Sheva closes the beat before too: דִּבְּרוּ dib-b'roo (SPINE 2026-12-18)
    if(u.v){ if(u.dbl && beats.length) beats[beats.length-1].coda += u.c; beats.push({on:pre+u.c, v:u.v, yud:u.yud, ai:u.ai, coda:'', end:u.end||''}); pre=''; if(u.end) beats[beats.length-1].coda += u.end; return; }
    if(beats.length) beats[beats.length-1].coda += u.c; else pre += u.c;
  });
  return beats.map((b,k)=>{ const lastB = k===beats.length-1, closed = !!b.coda && !b.end;
    let vs;
    if(b.v==='oo' || b.v==='o') vs=b.v;
    else { let mk=b.v; if(mk==='\u05B8' && !katanUsed && b.coda){ vs='o'; katanUsed=true; }
      else { const p=VOW[mk]; vs = closed ? p[1] : (lastB && !b.end ? p[0] : p[1]); if(mk==='\u05B4' && (b.yud)) vs='ee'; if(mk==='\u05B4' && !closed) vs='ee'; } }
    if(b.end) return b.on+'a'+b.end;
    if(b.ai) vs='ai';
    // a Pasach closed by a Yud (וַיְהִי, וַיֹּאמֶר, קַיָּם) says "ai", as in חַי "chai"; "ay" is the Tzeirei sound (בֵּ "bay") (REVIEW 2026-12-17)
    if(b.v==='\u05B7' && closed && /^y/.test(b.coda)) return b.on+'ai'+b.coda.slice(1);
    return b.on+vs+b.coda; }).join('-');
}
/* words joined by a maqaf (־) are read together: each is sounded by itself, joined with a dash (עַל־פְּנֵי al-p'nay) */
function sound(text, opt){ return text.split(/\s+/).filter(Boolean).map(w=>w.split('\u05BE').filter(Boolean).map(x=>soundWord(x, (opt&&opt.katan) || KATW.has(x.normalize('NFC')))).join('-')).join(' '); }
/* REBBE QUESTION (2026-12-17): a Sheva after a Kometz with no meteg mark. The live chumash step (CHUMASH seat, checked mark by
   mark) reads these two with the Sheva said ("haw-y'saw", "law-y'law"); the plain rule would close the beat ("hawy-saw"). One
   reading everywhere, as live, until the rebbe answers. הַלָּיְלָה (1:14, same word) added 12-18. */
const NAW = new Set(['הָיְתָה','לָיְלָה','הַלָּיְלָה'].map(w=>w.normalize('NFC')));
const KATW = new Set(['כָּל','חָכְמָה','קָרְבָּן','אָזְנַיִם','חָפְשִׁי','חָדְשִׁי'].map(w=>w.normalize('NFC')));
/* compare a written sound with the worked-out one (case, and "ah"/"a" and "eh"/"e" at the end of a beat, are alike) */
const norm = s => String(s).toLowerCase().replace(/’/g,"'").replace(/\b(ah)\b/g,'a').replace(/ah(?=-|\s|$)/g,'a').replace(/eh(?=-|\s|$)/g,'e').trim();
const same = (a,b) => norm(a)===norm(b);
/* what may never be on a child's screen in a made-up item (letters), and sounds that are rude in English, Hebrew or Yiddish */
const KAT = new Set(['כָּל','חָכְמָה','קָרְבָּן','אָזְנַיִם','חָפְשִׁי','חָדְשִׁי']);   // words with a Kometz Katan (taught in its lesson)
const BADSK = /^גט$|יה|^מבי?ש$|^אל$|^אלה|^אלק|שד|ישו|צלב|כומר|מסגד|^מת$|מות|^דם$|^רע$|חרא|זונ|זין|^כוס$|תחת|פוץ|שמוק|קקי|חזיר|נבל|^גד$|^זב$|^נד|צרע|חטא|טמא|עונ|כרת|קבר|הרג|רצח|גנב|נאפ|זנה|פסל|^בעל$|עשתר|מניאק|^קומ$/;
const RUDE = /^(pee|pi|pis|piz|pish|piss|poo|poos|pooz|pood|poog|poot|poop|fag|feg|fug|fat|shag|sod|pig|hog|hag|gawt|got|tzeegan|tzigan|nig|nigg|gays|gayz|booz|booze|boog|kik|shmeg|pu|poots|pootz|putz|potz|pawtz|kak|kaw?k|kok|kaka|kaki|drek|shit|sheet|shis|shmuk|shmok|tuch|tooch|toosh|tush|koos|kus|kos|fak|fuk|fook|fawk|dik|deek|dick|bich|beech|bitch|kum|koom|coon|koon|gay|rayp|ded|dayd|kawkaw|hor|hore|shays|shais|shik|id-?yot|da-?fook|man-?yak|sex|seks|zib|zeen|zin|dam|dawm|damn|hel|as|aws|ass|azz|bum|but|butt|boob|tit|teet|gawd|god|nawtzee|natzee|nee?g|kayk|goy|geez|jeez|gees|yech|yuk|yak|ich|ick|kil|keel|dai|dye|gun|dum|stoo|fart|cha-?raw|zo-?naw|ta-?chas|tem-?bel|ma-?yak)$/;
const HOLY = /yaw-?vay|yah-?ve|ye-?ho|a-?do-?nai|e-?lo-?h|e-?lo-?k|sha-?dai|ay-?l$|^ayl/;
const skel = s => s.replace(/[^א-ת ]/g,'').replace(/[ךםןףץ]/g,c=>({'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'})[c]);
const rude1 = w => RUDE.test(w.replace(/[-' ]/g,'')) || w.split(/[-' ]+/).some(x=>RUDE.test(x));
/* "aw" is said like the o in "hog", so each sound is also heard that way (הָג "hawg" = hog) */
const rude = say => { const w = String(say).toLowerCase().replace(/[^a-z' -]/g,''); return rude1(w) || rude1(w.replace(/aw/g,'o')); };
const clean = it => !skel(it.show).split(/\s+/).some(x=>BADSK.test(x)) && !rude(it.say) && !String(it.say).toLowerCase().split(' ').some(x=>HOLY.test(x.replace(/'/g,'')));
const NAME_DIVINE = /יהוה|יהו|אלהים|אלוה|אדני|שדי|צבאות/;   // never, in any item (the school writes ה׳ and אלקים)
const shur = c => c.b==='ו' && c.m.includes('\u05BC') && !/[\u05B0-\u05BB]/.test(c.m);
/* a dotted letter right after a full nekudah: it doubles (the doubling-dot lesson) */
const DOUBLE = w => { const cs=clusters(w); return cs.some((c,i)=>i>0 && c.m.includes('\u05BC') && !shur(c) && c.b!=='ה' && (/[\u05B1-\u05BB]/.test(cs[i-1].m) || shur(cs[i-1]))); };
module.exports = {clusters, spell, sound, same, norm, KAT, clean, rude, skel, NAME_DIVINE, DOUBLE};
