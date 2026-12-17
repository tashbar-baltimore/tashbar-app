/* ONE-TIME DRAFT MAKER for public/course-items.js (ITEMS seat). It proposed the lists; every item was then read and
   checked by hand, and the lists were frozen. public/course-items.js is the source now: change items THERE, never by
   running this again (it would throw away the hand checks). Kept so the reasoning behind the picks can be seen. */
'use strict';
const C = require('../public/course.js'), T = require('./item-check.js');
const {SEQ, WORDS, NAME, need, can, knownBefore, knownAfter} = C;
/* more real words (each checked: letters, nekudos, sound, meaning) */
const EXTRA = [
 ['אָב','awv','a father'],['אָח','awch','a brother'],['גָּג','gawg','a roof'],['נָהָר','naw-hawr','a river'],['דָּבָר','daw-vawr','a thing'],['יָשָׁר','yaw-shawr','straight'],
 ['חָדָשׁ','chaw-dawsh','new'],['קָטָן','kaw-tawn','small'],['עָנָן','aw-nawn','a cloud'],['חָתָן','chaw-sawn','a chosson'],['זָקָן','zaw-kawn','an old man'],['אָבָק','aw-vawk','dust'],
 ['בָּצָק','baw-tzawk','dough'],['רָעָב','raw-awv','hungry'],['כָּנָף','kaw-nawf','a wing'],['קָהָל','kaw-hawl','a crowd'],['נָחָשׁ','naw-chawsh','a snake'],['עָשָׁן','aw-shawn','smoke'],
 ['גָּמָל','gaw-mawl','a camel'],['בָּקָר','baw-kawr','cattle'],['חָזָק','chaw-zawk','strong'],['רָחָב','raw-chawv','wide'],['שָׁמַיִם','shaw-ma-yim','the sky'],['מַיִם','ma-yim','water'],
 ['מִטָּה','mit-taw','a bed'],['סִדּוּר','sid-door','a siddur'],['כִּפָּה','kip-paw','a yarmulke'],['חַלּוֹן','chal-lon','a window'],['סֻלָּם','sool-lawm','a ladder'],['מַתָּנָה','mat-taw-naw','a present'],
 ['כַּדּוּר','kad-door','a ball'],['עֻגָּה','oog-gaw','a cake'],['כִּתָּה','kit-taw','a class'],
 ['קָרָא','kaw-raw','he read'],['יָצָא','yaw-tzaw','went out'],['מָצָא','maw-tzaw','found'],['שָׂפָה','saw-faw','a language'],['יָפָה','yaw-faw','pretty'],['רָאָה','raw-aw','he saw'],['עָשָׂה','aw-saw','he did'],['בָּנָה','baw-naw','he built'],['מַה','mah','what'],
 ['שִׁירָה','shee-raw','singing'],['עִיר','eer','a city'],['דִּירָה','dee-raw','an apartment'],['מִן','min','from'],['דָּוִד','Daw-vid','Dovid'],
 ['שְׁנַיִם','sh\'na-yim','two'],['דְּבַשׁ','d\'vash','honey'],['סְפָרִים','s\'faw-reem','sefarim'],['נְשָׁמָה','n\'shaw-maw','a neshamah'],
 ['מִשְׁנָה','mish-naw','Mishnah'],['מִנְחָה','min-chaw','Minchah'],['אַבְרָהָם','Av-raw-hawm','Avraham'],['יִצְחָק','Yitz-chawk','Yitzchak'],['מַלְכָּה','mal-kaw','a queen'],['מִזְרָח','miz-rawch','the east'],['תַּלְמִיד','tal-meed','a talmid'],['מִקְדָּשׁ','mik-dawsh','the Beis Hamikdash'],['מִנְיָן','min-yawn','a minyan'],
 ['לֵךְ','laych','go'],['הָלַךְ','haw-lach','he went'],['אֵיךְ','aych','how'],
 ['חֲלוֹם','cha-lom','a dream'],['אֲרִי','a-ree','a lion'],['חֲמוֹר','cha-mor','a donkey'],['עֲבוֹדָה','a-vo-daw','work'],['אֲרוֹן','a-ron','an aron'],['עֲנָנִים','a-naw-neem','clouds'],
 ['מֹחַ','mo-ach','a brain'],['לוּחַ','loo-ach','a board'],['יָרֵחַ','yaw-ray-ach','the moon'],['פָּתוּחַ','paw-soo-ach','open'],['נֹחַ','No-ach','Noach'],['מָשִׁיחַ','Maw-shee-ach','Moshiach'],['שָׁבוּעַ','shaw-voo-a','a week'],['כֹּחַ','ko-ach','strength'],
 ['אֹזֶן','o-zen','an ear'],['בֹּקֶר','bo-ker','morning'],['קֹדֶשׁ','ko-desh','holy'],['חֹדֶשׁ','cho-desh','a month'],['רֹאשׁ','rosh','a head'],['צֹאן','tzon','sheep'],['אֹכֶל','o-chel','food'],
 ['סוּס','soos','a horse'],['שׁוּם','shoom','garlic'],['צוּר','tzoor','a rock'],['רוּת','Roos','Rus'],
 ['חָדְשִׁי','chod-shee','every month'],
 ['קָרְבָּן','kor-bawn','a korban'],['אָזְנַיִם','oz-na-yim','ears'],['חָפְשִׁי','chof-shee','free']
].map(([w,say,mean])=>({show:w, say, mean, real:true}));
const KAT = new Set(['כָּל','חָכְמָה','קָרְבָּן','אָזְנַיִם','חָפְשִׁי','חָדְשִׁי']);
const ALLREAL = WORDS.filter(w=>w.show!=='נַהַר' && w.show!=='פִּי').concat(EXTRA.filter(x=>!WORDS.some(w=>w.show===x.show)));   // נַהַר: the word is נָהָר; פִּי sounds like an English word children laugh at
/* never: a holy name by chance, another religion, an unpleasant word (letters), or a sound that is rude in English, Hebrew or Yiddish */
const BADSK = /יה|^אל$|^אלה|^אלק|שד|ישו|צלב|כומר|מסגד|^מת$|מות|^דם$|^רע$|חרא|זונ|זין|^כוס$|תחת|פוץ|שמוק|קקי|חזיר|נבל|^גד$|^זב$|^נד|צרע|חטא|טמא|עונ|כרת|קבר|הרג|רצח|גנב|נאפ|זנה|פסל|^בעל$|עשתר|מניאק|^קומ$/;
const RUDE = /^(pee|pi|pis|pish|piss|poo|poop|pu|poots|pootz|putz|potz|pawtz|kak|kaw?k|kok|kaka|kaki|drek|shit|sheet|shis|shmuk|shmok|tuch|tooch|toosh|tush|koos|kus|kos|fak|fuk|fook|fawk|dik|deek|dick|bich|beech|bitch|kum|koom|coon|koon|gay|rayp|ded|dayd|kawkaw|hor|hore|shays|shais|shik|id-?yot|da-?fook|man-?yak|sex|seks|zib|zeen|zin|dam|dawm|damn|hel|as|aws|ass|azz|bum|but|butt|boob|tit|teet|gawd|god|nawtzee|natzee|nee?g|kayk|goy|geez|jeez|gees|yech|yuk|yak|ich|ick|kil|keel|dai|dye|gun|dum|stoo|fart|cha-?raw|zo-?naw|ta-?chas|tem-?bel|ma-?yak)$/;
const rude = say => { const w = say.toLowerCase().replace(/[^a-z' -]/g,''); return RUDE.test(w.replace(/[-' ]/g,'')) || w.split(/[-' ]+/).some(x=>RUDE.test(x)); };
const skel = s => s.replace(/[^א-ת ]/g,'').replace(/[ךםןףץ]/g,c=>({'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'})[c]);
const HOLY = /yaw-?vay|yah-?ve|ye-?ho|a-?do-?nai|e-?lo-?h|e-?lo-?k|sha-?dai|ay-?l$|^ayl/;
const clean = it => !skel(it.show).split(' ').some(x=>BADSK.test(x)) && !rude(it.say) && !it.say.toLowerCase().split(' ').some(x=>HOLY.test(x.replace(/'/g,'')));
/* building made-up items from course letter ids and nekudos, printed-page rules */
const MARK = {kometz:'\u05B8', pasach:'\u05B7', segol:'\u05B6', tzeirei:'\u05B5', chirik:'\u05B4', cholam:'\u05B9', kubutz:'\u05BB'};
const SOFF = {'כ':'ך','מ':'ם','נ':'ן','פ':'ף','צ':'ץ'};
const glyph = id => id; // course ids are written letters (with dot)
const SOFT = new Set(['ב','כ','פ','ת']), HARDL = new Set(['בּ','כּ','פּ','תּ']), FIN = new Set(['ך','ם','ן','ף','ץ']);
function startForm(id){ if(SOFT.has(id) || FIN.has(id)) return null; if(id==='ג'||id==='ד') return id+'\u05BC'; return id; }
function midForm(id){ if(HARDL.has(id) || FIN.has(id)) return null; return id; }
function endForm(id, K){ if(FIN.has(id)) return id==='ך' ? null : id; if(id==='כ') return null;   // a bare Chaf at the end: a question for the rebbe
  if(HARDL.has(id) || 'אהעוי'.includes(id)) return null; if(SOFF[id]) return K.has(SOFF[id]) ? SOFF[id] : null; return id; }
function beat(form, v){ if(v==='shuruk') return form+'וּ'; if(v==='cholamvav') return form+'וֹ'; return form+MARK[v]; }
const n = s => s.normalize('NFC');
/* lone beats and made-up words */
function sameAdj(say){ const b=say.split(/[- ]/); for(let i=1;i<b.length;i++) if(b[i]===b[i-1]) return true; return say.split(' ').some(w=>{ const xs=w.split('-').map(x=>x.replace(/[^aeiouw]+$/,'')); return xs.some((x,i)=>i>0 && x===xs[i-1]); }); }   // never the same beat twice, or two beats that sound alike (vaw-vawz, chaw-chawv)
const SILENT = new Set(['א','ע']);
function items(K){
  const lets = [...K].filter(x=>NAME[x]), vows = ['kometz','pasach','segol','tzeirei','chirik','cholam','kubutz'].filter(v=>K.has(v)).concat(K.has('shuruk')?['shuruk']:[], K.has('cholamvav')?['cholamvav']:[]);
  const out = [];
  const push = (show, kind) => { show=n(show); if(/[\u05B4\u05B5\u05B6]\u05D9[\u05B0-\u05BB]/.test(show.normalize('NFD').replace(/\u05BC/g,''))) return;   /* a voweled Yud right after ee/ay/eh looks like the helper Yud */
    if(/\u05B9\u05D5/.test(show.normalize('NFD').replace(/[\u05BC\u05C1\u05C2]/g,''))) return;   /* a Vov right after a Cholam looks like a Vov with a dot on top */
    const it={show, say:T.sound(show), kind}; if(!can(show,K) || !clean(it) || sameAdj(it.say)) return; out.push(it); };
  const vowOK = (v,id) => !((v==='shuruk'||v==='cholamvav'||v==='cholam'||v==='kubutz') && id==='ו');
  for(const a of lets){ const f=startForm(a); if(!f) continue;
    for(const v of vows){ if(!vowOK(v,a)) continue; push(beat(f,v),'beat');
      if(K.has('closed')) for(const z of lets){ const e=endForm(z,K); if(!e || v==='cholamvav' && false) continue; push(beat(f,v)+e,'made'); }
      for(const b of lets){ const g=midForm(b); if(!g || (SILENT.has(a)&&SILENT.has(b)) || v==='kubutz') continue;
        for(const w of vows){ if(!vowOK(w,b)) continue;
          if(!['pasach','segol','kubutz'].includes(w)) push(beat(f,v)+beat(g,w),'made');   // a made-up word ends open only on a long sound; Kubutz only in a closed beat
          if(K.has('closed')) for(const z of lets){ const e=endForm(z,K); if(!e) continue; push(beat(f,v)+beat(g,w)+e,'made'); } } } } }
  // the reading rules at work (made-up), each only once its rule is taught
  const longV = ['kometz','tzeirei','cholam'].filter(v=>K.has(v)), shortV = ['pasach','chirik','segol','kubutz'].filter(v=>K.has(v));
  const hardMid = id => ({'ב':'בּ','כ':'כּ','פ':'פּ','ת':'תּ'})[id] || (id==='ג'||id==='ד' ? id+'\u05BC' : (HARDL.has(id)?id:(FIN.has(id)?null:id)));
  for(const a of lets){ const f=startForm(a); if(!f) continue;
    if(K.has('quiet')) ['kometz','pasach'].filter(v=>K.has(v)).forEach(v=>{ push(beat(f,v)+'ה','rule:quiet'); if(v==='kometz'){ push(beat(f,v)+'א','rule:quiet');
      for(const b of lets){ const g=midForm(b); if(g && !SILENT.has(b)) push(beat(f,'kometz')+beat(g,v)+'ה','rule:quiet'); } } });
    if(K.has('yud') && K.has('chirik') && a!=='י'){ push(f+'\u05B4י','rule:yud'); for(const z of lets){ const e=endForm(z,K); if(e && e!=='י') push(f+'\u05B4י'+e,'rule:yud'); } }
    if(K.has('sheva') && !'אהעחוי'.includes(a)) for(const b of lets){ const g=midForm(b); if(!g || b===a) continue; longV.forEach(v=>{ push(f+'\u05B0'+beat(g,v),'rule:sheva'); for(const z of lets){ const e=endForm(z,K); if(e) push(f+'\u05B0'+beat(g,v)+e,'rule:sheva'); } }); }
    if(K.has('sheva2')) shortV.forEach(v=>{ for(const b of lets){ if('אהעוי'.includes(b) || FIN.has(b) || HARDL.has(b)) continue; for(const c2 of lets){ const h=hardMid(c2); if(!h || SILENT.has(c2) || c2==='ו') continue; longV.forEach(w=>push(beat(f,v)+b+'\u05B0'+beat(h,w),'rule:sheva2')); } } });
    if(K.has('kaf-sheva')) [...longV, ...shortV.filter(v=>v!=='kubutz')].forEach(v=>{ if(a==='כּ') return; for(const b of lets){ const g=midForm(b); if(g && !SILENT.has(b) && b!=='כ') push(beat(f,'kometz')+beat(g,v)+'ךְ','rule:kaf-sheva'); } });
    if(K.has('endpasach') && a!=='ו') ['tzeirei','cholam','shuruk'].filter(v=>K.has(v)).forEach(v=>['ח','ע'].forEach(g=>push(beat(f,v)+g+'\u05B7','rule:endpasach')));
  }
  if(K.has('chataf')) [['א','\u05B2'],['ע','\u05B2'],['ח','\u05B2'],['א','\u05B1']].forEach(([g,mk])=>{ for(const b of lets){ const m2=midForm(b); if(!m2 || SILENT.has(b) || (mk==='\u05B1' && b==='ה')) continue; longV.forEach(v=>push(g+mk+beat(m2,v),'rule:chataf')); } });
  return out;
}
module.exports = {EXTRA, ALLREAL, KAT, items, clean, rude};
if(require.main===module && /^\d+$/.test(process.argv[2]||'')){ const i=+process.argv[2], K=knownAfter(i); const xs=items(K).filter(x=>SEQ[i].n.some(t=>need(x.show).has(t))); console.log(SEQ[i].id, xs.length); console.log(xs.slice(0,80).map(x=>x.show+' '+x.say).join(' | ')); }

/* ---------- assembling every lesson's lists ---------- */
const {PHRASES, MORE, LANDS} = C;
function R(seed){ let s=0; for(const ch of String(seed)) s=(s*31+ch.charCodeAt(0))>>>0; return ()=>{ s=(s+0x6D2B79F5)>>>0; let t=s; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296; }; }
const shuf = (a, r) => { a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const shur = c => c.b==='ו' && c.m.includes('\u05BC') && !/[\u05B0-\u05BB]/.test(c.m);
const DOUBLE = w => { const cs=T.clusters(w); return cs.some((c,i)=>i>0 && c.m.includes('\u05BC') && !shur(c) && c.b!=='ה' && (/[\u05B1-\u05BB]/.test(cs[i-1].m) || shur(cs[i-1]))); };
function hasT(it, t){ if(t==='dagesh') return DOUBLE(it.show); if(t==='katan') return KAT.has(it.show); return need(it.show).has(t); }
function readable(it, K){ if(!can(it.show, K)) return false; if(DOUBLE(it.show) && !K.has('dagesh')) return false; if(KAT.has(it.show) && !K.has('katan')) return false; return true; }
const beats = s => s.split(/[- ]/).length;
const LOOKS = {'א':'ע','בּ':'כּ','ב':'כ','ג':'נ','ד':'ר','ה':'ח','ו':'ז','ז':'ו','ח':'ה','ט':'מ','י':'ו','כּ':'בּ','כ':'ב','ך':'ן','ל':'ך','מ':'ט','ם':'ס','נ':'ג','ן':'ו','ס':'ם','ע':'צ','פּ':'פ','פ':'פּ','ף':'ך','צ':'ע','ץ':'ן','ק':'ה','ר':'ד','שׁ':'שׂ','שׂ':'שׁ','תּ':'ת','ת':'תּ'};
const VNAME = {kometz:'Kometz',pasach:'Pasach',segol:'Segol',tzeirei:'Tzeirei',chirik:'Chirik',cholam:'Cholam',kubutz:'Kubutz'};
const VLOOK = {kometz:'pasach',pasach:'kometz',segol:'tzeirei',tzeirei:'segol',chirik:'tzeirei',cholam:'chirik',kubutz:'segol'};
function rows(beatsNew, beatsOld, r, want){ const out=[], seen=new Set(); const all=beatsNew.concat(beatsOld);
  for(let k=0;k<400 && out.length<want;k++){ const a=beatsNew[Math.floor(r()*beatsNew.length)], b=all[Math.floor(r()*all.length)], c=all[Math.floor(r()*all.length)]; if(!a||!b||!c) break;
    const xs = shuf([a,b,c], r); if(xs[0].say===xs[1].say || xs[1].say===xs[2].say || (all.length>3 && new Set(xs.map(x=>x.say)).size<3)) continue; const show=xs.map(x=>x.show).join('  '), key=xs.map(x=>x.show).join(' ');
    if(seen.has(key)) continue; seen.add(key); out.push({show, say:xs.map(x=>x.say).join(' '), kind:'row'}); }
  return out; }
function lessonLists(i){
  const s=SEQ[i], K=knownAfter(i), K0=knownBefore(i), r=R('items|'+s.id), N=s.n||[];
  const realAll = ALLREAL.filter(w=>readable(w,K)), realNew = realAll.filter(w=>N.some(t=>hasT(w,t))).sort((a,b)=>beats(a.say)-beats(b.say)||a.show.localeCompare(b.show));
  const made = items(K).filter(x=>readable(x,K) && !ALLREAL.some(w=>w.show===x.show));
  const madeNew = shuf(made.filter(x=>x.kind!=='beat' && N.some(t=>hasT(x,t)) && !/[\u05B0-\u05BB]\u05D5\u05B9/.test(x.show.normalize('NFD'))), r);
  const beatNew = made.filter(x=>x.kind==='beat' && N.some(t=>hasT(x,t))), beatOld = made.filter(x=>x.kind==='beat' && !N.some(t=>hasT(x,t)));
  // prefer made-up words whose letters are not all the same and that bring in older letters too
  const vary = x => { const cs=T.clusters(x.show), ls=cs.map(c=>c.b); return (new Set(ls).size===ls.length ? 0 : 2) + (cs.some((c,k)=>k>0 && SILENT.has(c.b)) ? 1 : 0) + (cs.length>3 ? 1 : 0); };
  madeNew.sort((a,b)=>vary(a)-vary(b));
  const letNew = N.filter(t=>NAME[t]), vowNew = N.filter(t=>VNAME[t]);
  const names = letNew.map(c=>({show:c, say:NAME[c], kind:'name'}));
  const picks = []; letNew.forEach(c=>{ const o=LOOKS[c]; if(o){ picks.push({show:c+'   '+o, say:NAME[c], ask:'Which one is '+NAME[c]+'?', answer:c, kind:'pick'}); picks.push({show:o+'   '+c, say:NAME[c], ask:'Which one is '+NAME[c]+'?', answer:c, kind:'pick'}); } });
  vowNew.forEach(v=>{ const o=VLOOK[v]; ['בּ','מ','שׁ','ל'].filter(x=>K.has(x)).slice(0,2).forEach((c,k)=>{ const a=n(c+MARK[v]), b=n(c+MARK[o]); const say=T.sound(a); picks.push({show:k?b+'   '+a:a+'   '+b, say, ask:'Which one says "'+say+'"?', answer:a, kind:'pick'}); }); });
  const rws = rows(beatNew.length?beatNew:madeNew.slice(0,6), beatOld, r, 12);
  const used = new Set(), take = (xs, k) => { const o=[]; for(const x of xs){ if(o.length>=k) break; if(!x || used.has(x.show+'|'+(x.ask||''))) continue; used.add(x.show+'|'+(x.ask||'')); o.push(x); } return o; };
  const wedo = take(beatNew.slice(0,2).concat(realNew.slice(0,1), madeNew.slice(0,2)), 3);
  const youdo = take(realNew.slice(0,4).concat(madeNew.slice(0,3), beatNew.slice(2)), 6).concat(take(names,1), take(picks,1));
  const fill = (xs, k, from) => xs.concat(take(from, k-xs.length));
  const yd = fill(youdo, 8, rws.concat(madeNew, realNew));
  const check = fill(take(realNew.slice(4,7).concat(madeNew.slice(3,6), beatNew), 4).concat(take(picks,1)), 6, realNew.concat(madeNew, rws, names, picks));
  const check2 = fill(take(realNew.slice(7,10).concat(madeNew.slice(6,9)), 4).concat(take(picks,1)), 6, realNew.concat(madeNew, rws, picks, names));
  return {id:s.id, wedo, youdo:yd, check, check2, counts:[realNew.length, madeNew.length, beatNew.length]};
}
module.exports.lessonLists = lessonLists;
if(require.main===module && process.argv[2]==='all'){ for(let i=0;i<SEQ.length;i++){ const s=SEQ[i]; if(!s.n) continue; const L=lessonLists(i);
  console.log('\n#'+i, L.id, 'real/made/beat', L.counts.join('/')); for(const k of ['wedo','youdo','check','check2']) console.log(' ',k+':', L[k].map(x=>(x.kind==='pick'?'['+x.show+' ?'+x.say+']':x.show+' ('+x.say+')')+(x.real?'*':'')).join(' · ')); } }

/* ---------- the whole file ---------- */
const H = (show, kind, extra) => Object.assign({show:n(show), say:T.sound(n(show)), kind}, extra||{});
const PK = (a, b, name) => ({show:n(a)+'   '+n(b), say:name, ask:'Which one is '+name+'?', answer:NAME[a]===name?a:b, kind:'pick'});
const PS = (a, b, ans) => { const say=T.sound(n(ans)); return {show:n(a)+'   '+n(b), say, ask:'Which one says "'+say+'"?', answer:n(ans), kind:'pick'}; };
const HAND = {   // lessons with too few letters for a generator: written by hand (Alef, Beis, Kometz; Veis; Gimmel)
 'n:kometz+א+בּ': {
   wedo:[H('אָ','beat'), H('בָּ','beat'), H('בָּאָ','made')],
   youdo:[H('בָּ  אָ','row'), H('אָ  בָּ','row'), H('בָּ  אָ  בָּ','row'), H('אָ  בָּ  אָ','row'), H('בָּאָ  בָּ','row'), {show:'א', say:'Alef', kind:'name'}, {show:'בּ', say:'Beis', kind:'name'}, PK('בּ','כּ','Beis')],
   check:[H('אָ  בָּאָ','row'), H('בָּ  בָּאָ','row'), PK('כּ','בּ','Beis'), PK('א','בּ','Alef'), PS('אָ','בָּ','בָּ'), PS('בָּ','אָ','אָ')],
   check2:[H('בָּאָ  אָ','row'), H('אָ  בָּאָ  בָּ','row'), PK('בּ','א','Beis'), PK('בּ','כּ','Beis'), PS('בָּ','אָ','בָּ'), H('בָּ  אָ  בָּאָ','row')] },
 'n:ב': {
   wedo:[H('בָּבָ','made'), H('אָבָ','made'), {show:'בּ   ב', say:'Beis, Veis', kind:'name'}],
   youdo:[H('בָּבָ','made'), H('אָבָ','made'), H('בָּאָבָ','made'), H('בָּבָאָ','made'), H('אָבָאָ','made'), {show:'ב', say:'Veis', kind:'name'}, PK('ב','בּ','Veis'), H('בָּ  אָבָ','row')],
   check:[H('אָבָ  בָּבָ','row'), H('בָּאָבָ  אָ','row'), PK('בּ','ב','Veis'), PK('ב','כ','Veis'), PS('בָּבָ','אָבָ','אָבָ'), {show:'ב', say:'Veis', kind:'name'}],
   check2:[H('בָּבָאָ  בָּ','row'), H('אָבָאָ  בָּבָ','row'), PK('כ','ב','Veis'), PK('ב','בּ','Beis'), PS('אָבָ','בָּבָ','בָּבָ'), H('בָּ  בָּבָ  אָבָ','row')] },
 'n:ך': {
   wedo:[H('גָּךָ','made'), H('הָךָ','made'), H('בָּאָךָ','made')],
   youdo:[H('זָךָ','made'), H('טָבָךָ','made'), H('יָדָךָ','made'), H('חָגָךָ','made'), H('דָּבָךָ','made'), {show:'ך', say:'Chaf at the end', kind:'name'}, PK('ך','ן','Chaf at the end'), H('כָּ  גָּךָ','row')],
   check:[H('אָזָךָ','made'), H('וָזָךָ','made'), H('בָּגָךָ','made'), H('כָּךָ  הָ','row'), PK('ד','ך','Chaf at the end'), {show:'ך', say:'Chaf at the end', kind:'name'}],
   check2:[H('הָבָךָ','made'), H('יָטָךָ','made'), H('גָּאָךָ','made'), H('טָ  זָךָ','row'), PK('ן','ך','Chaf at the end'), H('גָּבָךָ  כָּ','row')] },
 'n:katan': {   // the Kometz Katan is only in real words; rows put it beside a plain Kometz so he must tell them apart
   wedo:[H('כָּל','real',{mean:'all'}), H('חָכְמָה','real',{mean:'wisdom'}), H('כָּל  שָׁם','row')],
   youdo:[H('קָרְבָּן','real',{mean:'a korban'}), H('אָזְנַיִם','real',{mean:'ears'}), H('חָפְשִׁי','real',{mean:'free'}), H('כָּל  יוֹם','row'), H('כָּל  שָׁנָה','row'), H('חָכְמָה  טוֹבָה','row'), H('קָרְבָּן  חָדָשׁ','row'), H('שָׁלוֹם  כָּל','row')],
   check:[H('חָדְשִׁי','real',{mean:'every month'}), H('כָּל  דָּבָר','row'), H('קָרְבָּן  גָּדוֹל','row'), H('חָכְמָה  רַבָּה','row'), H('אָזְנַיִם  טוֹבוֹת','row'), H('כָּל  אִישׁ','row')],
   check2:[H('כָּל  מָקוֹם','row'), H('חָכְמָה  חֲדָשָׁה','row'), H('קָרְבָּן  שָׁלֵם','row'), H('חָפְשִׁי  לָלֶכֶת','row'), H('אָזְנַיִם  גְּדוֹלוֹת','row'), H('חָדְשִׁי  וְשָׁנָה','row')] },
 'n:ג': {
   wedo:[H('גָּ','beat'), H('גָּבָ','made'), H('בָּגָ','made')],
   youdo:[H('גָּאָ','made'), H('אָגָ','made'), H('גָּבָאָ','made'), H('בָּגָאָ','made'), H('גָּ  בָּ  אָ','row'), {show:'ג', say:'Gimmel', kind:'name'}, PK('ג','נ','Gimmel'), H('אָגָ  גָּבָ','row')],
   check:[H('אָבָגָ','made'), H('גָּבָ  בָּגָ','row'), H('בָּ  גָּ  אָבָ','row'), PK('נ','ג','Gimmel'), PS('גָּ','בָּ','גָּ'), {show:'ג', say:'Gimmel', kind:'name'}],
   check2:[H('גָּאָבָ','made'), H('אָגָ  בָּבָ','row'), H('גָּ  אָבָ  בָּגָ','row'), PK('ג','ו','Gimmel'), PS('בָּגָ','גָּבָ','גָּבָ'), H('גָּאָ  אָגָ','row')] }
};
function landLists(i){ const s=SEQ[i], K=knownAfter(i), first=SEQ.findIndex(x=>x.u===s.u), K0=knownBefore(first), r=R('items|'+s.id);
  const used=new Set(); for(let j=first;j<i;j++){ const L=OUT[SEQ[j].id]; if(L) ['youdo','check','check2','wedo'].forEach(k=>L[k].forEach(x=>used.add(x.show))); }
  const fresh = xs => xs.filter(x=>!used.has(x.show));
  const landNew = it => { const nd=need(it.show); return [...nd].some(t=>!K0.has(t)); };
  const real = shuf(ALLREAL.filter(w=>readable(w,K) && landNew(w)), r), made = shuf(items(K).filter(x=>x.kind!=='beat' && readable(x,K) && landNew(x) && !ALLREAL.some(w=>w.show===x.show)), r);
  const pool = fresh(real).concat(real.filter(x=>used.has(x.show)), fresh(made));
  const take=(k)=>pool.splice(0,k);
  return {id:s.id, wedo:[], youdo:take(10), check:take(6), check2:take(6)}; }
function phraseLists(i){ const s=SEQ[i], p=PHRASES[s.phrase], m=MORE[s.phrase];
  const each = q => { const ws=q.show.split(/\s+/), ss=q.say.split(/\s+/); return ws.map((w,j)=>({show:w, say:ss[j], kind:'part'})); };
  const P=each(p), M=each(m), part = x => { const ws=x.split(/\s+/), k=p.show.split(/\s+/).indexOf(ws[0]); return {show:x, say:P.slice(k,k+ws.length).map(w=>w.say).join(' '), kind:'part'}; };
  const line = q => ({show:q.show, say:q.say, mean:q.mean, kind:'line'});
  return {id:s.id, wedo:p.parts.map(part), youdo:P.concat([line(p)], M, [line(m)]), check:[line(p), line(m)].concat(P.slice(0,2), M.slice(0,2)), check2:[line(m), line(p)].concat(P.slice(-2), M.slice(-2))}; }
const OUT = {};
function build(){ for(let i=0;i<SEQ.length;i++){ const s=SEQ[i];
    if(HAND[s.id]) OUT[s.id]=Object.assign({id:s.id}, HAND[s.id]);
    else if(s.n){ const L=lessonLists(i); delete L.counts; OUT[s.id]=L; }
    else if(s.phrase!=null) OUT[s.id]=phraseLists(i);
    else if(s.check && s.u===8){ const ls=PHRASES.concat(MORE).map(q=>({show:q.show, say:q.say, mean:q.mean, kind:'line'})); OUT[s.id]={id:s.id, wedo:[], youdo:ls, check:[ls[0],ls[5],ls[2],ls[7]], check2:[ls[4],ls[1],ls[6],ls[3]]}; }
    else OUT[s.id]=landLists(i); }
  for(const L of Object.values(OUT)) ['wedo','youdo','check','check2'].forEach(k=>L[k]=L[k].map(x=>{ const o={show:x.show, say:x.say, kind:x.real?'real':x.kind}; if(x.mean) o.mean=x.mean; if(x.ask){ o.ask=x.ask; o.answer=x.answer; } if(/^rule:/.test(x.kind)) o.kind='made'; return o; }));
  return OUT; }
module.exports.build = build;
if(require.main===module && process.argv[2]==='write'){ const O=build(), fs=require('fs');
  const line = x => '  '+JSON.stringify(x);
  let js = `/* Kriyah Kingdom: THE FIXED ITEM LISTS (THE ONE SYSTEM, PROMPT B6 and B9; ITEMS seat).
   Every item a boy reads in a lesson comes from here: nothing is made up at random on the day. Each list was proposed by
   tools/draft-course-items.js once, then read and checked by hand, letter by letter and nekudah by nekudah (Ashkenazi),
   and frozen. CHANGE ITEMS HERE, by hand, and run node kriah-site/tests/check-items.js; never re-run the draft maker.
   Per lesson (key = the lesson's lasting id in course.js): wedo (with the guide), youdo (he reads, 8+), check (6+, none
   from his you-do), check2 (a second check, 6+, for when the lesson comes back).
   An item: show (what he sees), say (how it sounds, for the grown-up), kind:
     beat (one letter with its nekudah) | made (a made-up word, printed-page rules) | real (a real word; mean = its meaning)
     | row (beats or words in a row, read one by one) | name (say the letter's name) | part / line (siddur)
     | pick (the grown-up asks "ask"; he points to "answer"; the other one is its look-alike). */
(function(root){
"use strict";
const ITEMS = {\n`;
  for(const [id,L] of Object.entries(O)){ js += ` ${JSON.stringify(id)}: {\n`; for(const k of ['wedo','youdo','check','check2']) js += `  ${k}: [\n${L[k].map(x=>'  '+line(x)).join(',\n')}\n  ],\n`; js += ' },\n'; }
  js += `};
const API = {ITEMS, LESSONS: ITEMS, of: id => ITEMS[id] || null};   // LESSONS: the name SPINE's system.js reads
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.KriahItems = API;
})(typeof self !== 'undefined' ? self : this);
`;
  fs.writeFileSync(__dirname+'/../public/course-items.js', js); console.log('wrote', Object.keys(O).length, 'lessons'); }
