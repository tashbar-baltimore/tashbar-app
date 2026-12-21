/* Kriah brain: the ladder, the bank and the hole finder. Shared by the site (browser) and the tests (Node).
   Source of truth until the page and the site merge: docs/kriah/index.html (lines "DATA" to "SAVING"); this copy is the site's.
   Every number here is a starting point, to be tuned from real boys' answers. */
(function(root){
/* ================= DATA (Ashkenazi reading, as taught in cheder: Kometz "aw", Tzeirei "ay", Cholam "o", ת without a dot is Suf "s") ================= */
const LET = [['א','Alef','(quiet)',''],['בּ','Beis','b','b'],['ב','Veis','v','v'],['ג','Gimmel','g','g'],['ד','Daled','d','d'],['ה','Hei','h','h'],['ו','Vov','v','v'],['ז','Zayin','z','z'],['ח','Ches','ch','ch'],['ט','Tes','t','t'],['י','Yud','y','y'],['כּ','Kaf','k','k'],['כ','Chaf','ch','ch'],['ל','Lamed','l','l'],['מ','Mem','m','m'],['נ','Nun','n','n'],['ס','Samech','s','s'],['ע','Ayin','(quiet)',''],['פּ','Pei','p','p'],['פ','Fei','f','f'],['צ','Tzadik','tz','tz'],['ק','Kuf','k','k'],['ר','Reish','r','r'],['שׁ','Shin','sh','sh'],['שׂ','Sin','s','s'],['תּ','Tuf','t','t'],['ת','Suf','s','s'],['ך','Chaf sofis','ch','ch'],['ם','Mem sofis','m','m'],['ן','Nun sofis','n','n'],['ף','Fei sofis','f','f'],['ץ','Tzadik sofis','tz','tz']];
const L = Object.fromEntries(LET.map(([c,n,s,v])=>[c,{c,n,s,v}]));
const NEK = [['kometz','ָ','Kometz','aw'],['pasach','ַ','Pasach','ah'],['segol','ֶ','Segol','eh'],['tzeirei','ֵ','Tzeirei','ay'],['chirik','ִ','Chirik','ee'],['cholam','ֹ','Cholam','o'],['kubutz','ֻ','Kubutz','oo'],['shuruk','וּ','Shuruk','oo'],['sheva','ְ','Sheva',"'"]];
const N = Object.fromEntries(NEK.map(([k,m,n,s])=>[k,{k,m,n,s}]));
const TW = [ // look-alike (or sound-alike) letters, with what to look for
 ['בּ','כּ','Beis has a corner. Kaf is round.'],['ב','כ','Veis has a corner. Chaf is round.'],
 ['ד','ר','Daled has a corner. Reish is round.'],['ה','ח','Hei has a hole. Ches is closed.'],['ח','ת','Suf has a foot. Ches does not.'],['ה','ת','Hei has a gap. Suf has a foot.'],
 ['ו','ז','Zayin has a hat. Vov does not.'],['ו','ן','Nun at the end goes down low.'],['ו','י','Yud is short and stays up top.'],['ג','נ','Gimmel has a foot. Nun does not.'],
 ['ט','מ','Tes opens at the top. Mem opens at the bottom.'],['ס','ם','Samech is round. Mem at the end is a box.'],['ע','צ','Tzadik has a straight back. Ayin does not.'],['ד','ך','Chaf at the end goes down low.'],['כ','פ','Fei has a tongue inside. Chaf is empty.'],
 ['בּ','ב','Dot: b. No dot: v.'],['כּ','כ','Dot: k. No dot: ch.'],['פּ','פ','Dot: p. No dot: f.'],['תּ','ת','Dot: t. No dot: s.'],['שׁ','שׂ','Dot on the right: sh. Dot on the left: s.']];
const NTW = [['kometz','pasach','Kometz is a T: aw. Pasach is a line: ah.'],['segol','tzeirei','Segol: three dots, eh. Tzeirei: two dots, ay.'],['chirik','tzeirei','Chirik: one dot, ee. Tzeirei: two dots, ay.'],['cholam','shuruk','Dot on top: o. Dot inside the Vov: oo.'],['kubutz','segol','Kubutz slants down: oo. Segol is a triangle: eh.']];
const key = (a,b)=>[a,b].sort().join('|');
const twinsOf = c => TW.filter(t=>t[0]===c||t[1]===c).map(t=>({o:t[0]===c?t[1]:t[0],cue:t[2]}));
const ntwinsOf = k => NTW.filter(t=>t[0]===k||t[1]===k).map(t=>({o:t[0]===k?t[1]:t[0],cue:t[2]}));
const REAL = [ // real siddur words: [word, how it sounds]
 ['בָּרוּךְ','baw-rooch'],['אַתָּה','a-taw'],['מֶלֶךְ','me-lech'],['הָעוֹלָם','haw-o-lawm'],['אֲשֶׁר','a-sher'],['שָׁלוֹם','shaw-lom'],['תּוֹרָה','to-raw'],['מִצְוָה','mitz-vaw'],['יִשְׂרָאֵל','yis-raw-ayl'],['שַׁבָּת','shab-baws'],
 ['אֶחָד','e-chawd'],['אָמֵן','aw-mayn'],['חַיִּים','chai-yeem'],['לֶחֶם','le-chem'],['פְּרִי','p\'ree'],['הַגָּפֶן','ha-gaw-fen'],['מוֹדֶה','mo-deh'],['אֲנִי','a-nee'],['קָדוֹשׁ','kaw-dosh'],['טוֹב','tov'],['בְּרָכָה','b\'raw-chaw'],['נְשָׁמָה','n\'shaw-maw']];
const EAR = [ // no page: the adult says it, he answers
 ['Say: "b ... aw". Ask: what beat is that?','baw','blend'],['Say: "m ... ee". Ask: what beat is that?','mee','blend'],['Say: "sh ... o". Ask: what beat is that?','sho','blend'],['Say: "d ... aw ... g". Ask: what word is that?','dawg','blend'],
 ['Ask: say "maw" without the m.','aw','split'],['Ask: say "shee" without the sh.','ee','split'],['Ask: say "lawm" without the m at the end.','law','split'],['Ask: change the b in "baw" to an m.','maw','swap'],
 ['Ask: how many beats in "Shabbos"? (He claps.)','2','clap'],['Ask: how many beats in "Moshiach"? (He claps.)','3','clap']];
const STEPS = [ // the ladder; t = seconds that count as fast (includes your tap)
 {id:'ear',name:'Hearing sounds (no page)',t:5},{id:'let',name:'Letters',t:2},{id:'nek',name:'Nekudos',t:2},{id:'beat',name:'Letter + nekudah (one beat)',t:2.5},
 {id:'two',name:'Two beats',t:3.5},{id:'closed',name:'Closed beats (letter at the end)',t:3.5},{id:'sheva',name:'Sheva at the start',t:4},{id:'long',name:'Long words',t:5},{id:'siddur',name:'Siddur words',t:3.5},
 // the reading rules, one at a time
 {id:'sheva2',name:'Quiet Sheva in the middle',t:5,rule:'A Sheva right after a short sound (Pasach, Segol, Chirik, Kubutz) is quiet: מַלְ "mal". It is said before the same letter (הַלְלוּ "ha-l\'loo") and on a dotted letter (דִּבְּרוּ "dib-b\'roo").',tip:'Cover the word after the quiet Sheva. He reads the first beat with its closing letter, then you uncover the rest.'},
 {id:'vav',name:'The three jobs of Vav',t:5,rule:'Vav has three jobs. A dot on top (וֹ) says "o". A dot in the middle (וּ) says "oo". With its own nekudah it is the letter Vov: "v". When the letter before it already has a nekudah or a Sheva, וֹ says "vo" (מִצְוֹת says "mitz-vos"), and a Vav with a dot and its own nekudah is a doubled "v" (וְצִוָּנוּ says "v\'tziv-vaw-noo").',tip:'Point to each Vav first and ask: "Which job?" Then he reads the word.'},
 {id:'yud',name:'Yud after Chirik or Tzeirei',t:5,rule:'A Yud with no nekudah of its own, after Chirik or Tzeirei, is quiet. It only helps: בִּי says "bee", בֵּי says "bay".',tip:'Find the helper Yud first and put a finger over it. He reads the word, then you lift your finger.'},
 {id:'quiet',name:'Quiet letters at the end',t:5,rule:'An א or ה at the end of a word, with no nekudah and no dot, is quiet: בָּה says "baw". A ה with a dot inside (הּ) says "h": לָהּ says "lawh".',tip:'Before he reads, ask: "Is the last letter quiet?"'},
 {id:'chataf',name:'Chataf',t:5,rule:'A Chataf is two dots with a nekudah beside them. Say that nekudah, quick: אֲ says a short "a", אֱ a short "e". A Chataf Kometz (אֳ) says a short "o": צָהֳרַיִם says "tzo-ho-ra-yim".',tip:'Clap once quickly for the Chataf beat and slowly for the others.'},
 {id:'dagesh',name:'A dot that works twice',t:5,rule:'A dot inside a letter in the middle of a word, right after a nekudah, makes it work twice. It closes one beat and starts the next: מַלָּם says "mal-lawm". After a Sheva the dot only changes the sound (מִשְׁכָּן says "mish-kawn"), and a dot in a Vav is a Shuruk.',tip:'Draw a line through the doubled letter on paper: he reads it at the end of one beat and at the start of the next.'},
 {id:'endpasach',name:'Pasach at the end',t:5,rule:'A Pasach under the last ח or ע is said before the letter: רוּחַ says "roo-ach".',tip:'Point to the Pasach and say: "First the ah, then the ch."'},
 {id:'katan',name:'Kometz Katan',t:5,rule:'In some words the Kometz is short and says "o": כָּל says "kol". These words are learned one by one.',tip:'Keep these words on a card and read them every day until they are quick.'},
 // smooth reading
 {id:'phrase',name:'Siddur phrases',t:7,rule:'Read the words together in one breath, the way we say them, not word ... by ... word.',tip:'Read the phrase to him once smoothly; he reads it after you; then alone.'},
 {id:'line',name:'Whole siddur lines',t:16,rule:'Read the whole line smoothly, with a finger under the words, right to left.',tip:'Read the line three times in a row. Each time should be smoother.'},
 // chumash: the top of the ladder (Bereishis, the first parsha)
 {id:'cword',name:'Chumash words',t:6,rule:'Chumash words are longer. Read them beat by beat, right to left, then say the whole word. A Vav with a Pasach at the start, then a letter with a dot: say that letter twice. וַיֹּאמֶר says "vai-yo-mer". וַתֹּאמֶר says "vat-to-mer".',tip:'Cover the word. Uncover one beat at a time; he reads each one. Then he reads the whole word.'},
 {id:'pasuk',name:'Whole pesukim',t:20,rule:'Read the whole pasuk smoothly, with a finger under the words. Words joined by a little line (־) are read together. A ב, כ, פ or ת with no dot is soft, even at the start of a word: וַיְהִי־בֹקֶר says "vai-hee vo-ker", תֹהוּ says "so-hoo".',tip:'Read the pasuk to him once, smoothly. He reads it with you. Then he reads it alone, three times, each time smoother.'},
 // meaning: it opens once he reads siddur words well, and runs alongside the reading rules
 {id:'m1',name:'Meaning: common siddur words',t:5,mean:1,rule:'Every word we say means something. He reads the word, then says what it means.',tip:'Five words at a time. Say each word with its meaning, then quiz him in mixed order.'},
 {id:'m2',name:'Meaning: letters on the front',t:6,mean:1,rule:'A little letter on the front adds a word: וְ and, הַ the, בְּ in or with, לְ to, מִ from, שֶׁ that. Cover the front letter, read the word, then add its meaning.',tip:'Cover the front letter with your finger: "What does the word mean? Now what does the front add?"'},
 {id:'m3',name:'Meaning: endings',t:6,mean:1,rule:'The ending tells whose it is: ־נוּ our or us, ־ךָ your, ־וֹ his, ־י my.',tip:'Cover the ending first: "What is the word?" Then: "Whose is it?"'},
 {id:'m4',name:'Meaning: the shoresh (root)',t:9,mean:1,rule:'Most words grow from 3 root letters, the shoresh. Find the 3 and the meaning comes from them: מַלְכוּתוֹ comes from מ-ל-ך, king.',tip:'Write the word on paper; he circles the 3 root letters and says what they are about.'}];
const STEP = Object.fromEntries(STEPS.map(s=>[s.id,s]));

/* ================= THE BANK (made-up words are built from rules, so he cannot know them by heart) ================= */
const OPEN = ['kometz','pasach','segol','tzeirei','chirik','cholam','kubutz'];
const ONSET = ['בּ','ד','כּ','פּ','תּ','ל','מ','נ','ס','ק','ר','שׁ','ז','ט','צ','ג','שׂ'];
const MID = ['ב','ד','כ','פ','ת','ל','מ','נ','ס','ק','ר','שׁ','ז','ט','צ','ג'];
const MIDH = ['ל','מ','נ','ס','ק','ר','שׁ','ז','ט','צ']; // after a closing Sheva (no בגדכפת)
const SOF = {'כ':'ך','מ':'ם','נ':'ן','פ':'ף','צ':'ץ'};
const CLOSE = ['ב','ד','כ','פ','ת','ל','מ','נ','ס','ק','ר','שׁ','ז','ט','צ','ג'];
const pick = a => a[Math.floor(Math.random()*a.length)];
const syl = (c,v) => ({show:c+(v==='shuruk'?'וּ':N[v].m), say:L[c].v+N[v].s, parts:[c], neks:[v]});
const closer = () => { const c=pick(CLOSE); return {show:SOF[c]||c, say:L[c].v, parts:[c], neks:[], closer:true}; };
const SHORT = {ah:'a',eh:'e',ee:'i'}; // a closed beat sounds short: shach, mesh, mis
const join = xs => (xs.forEach((x,i)=>{ const nx=xs[i+1]; if(nx&&nx.closer) x.say=x.say.replace(/(ah|eh|ee)$/,m=>SHORT[m]); }), {show:xs.map(x=>x.show).join(''), say:xs.map(x=>x.say).join('-').replace(/-(?=[^-]*$)/, m=>xs[xs.length-1].neks.length?'-':''), parts:xs.flatMap(x=>x.parts), neks:xs.flatMap(x=>x.neks)});
const piece = (show,say,parts,neks) => ({show,say,parts:parts||[],neks:neks||[]});
const short = v => SHORT[N[v].s] || N[v].s;
const glue = (xs, say) => ({show:xs.map(x=>x.show).join(''), say, parts:xs.flatMap(x=>x.parts), neks:xs.flatMap(x=>x.neks)});
const RULE = {
 sheva2:()=>{ const a=pick(ONSET), v=pick(['pasach','segol','chirik']), b=pick(MIDH), c=pick(MIDH.filter(x=>x!==b)), w=pick(OPEN), d=pick(CLOSE); // never the same letter twice around the Sheva (that Sheva is said)
   return glue([syl(a,v),piece(b+'ְ','',[b],['sheva']),syl(c,w),piece(SOF[d]||d,'',[d])], L[a].v+short(v)+L[b].v+'-'+L[c].v+short(w)+L[d].v); },
 vav:()=>{ const a=pick(ONSET), j=pick(['o','oo','v']), v=pick(j==='v'?OPEN.filter(x=>x!=='cholam'):OPEN), b=pick(MID), d=pick(CLOSE); // a Cholam right before a Vov looks like וֹ
   const mid = j==='o'?piece(b+'וֹ',L[b].v+'o',[b],['cholam']) : j==='oo'?piece(b+'וּ',L[b].v+'oo',[b],['shuruk']) : (()=>{ const w=pick(['kometz','pasach','segol','tzeirei','chirik']); return piece('ו'+N[w].m,'v'+short(w),['ו'],[w]); })();
   return glue([syl(a,v),mid,piece(SOF[d]||d,'',[d])], L[a].v+N[v].s+'-'+mid.say+L[d].v); },
 yud:()=>{ const a=pick(ONSET), y=pick(['chirik','tzeirei']), b=pick(MID), w=pick(OPEN), d=pick(CLOSE);
   return glue([piece(a+N[y].m+'י',L[a].v+N[y].s,[a],[y]),syl(b,w),piece(SOF[d]||d,'',[d])], L[a].v+N[y].s+'-'+L[b].v+short(w)+L[d].v); },
 quiet:()=>{ const a=pick(ONSET), v=pick(OPEN), b=pick(MID), e=pick([['ָה','aw'],['ֶה','eh'],['ֵא','ay'],['ָא','aw']]);
   return glue([syl(a,v),piece(b+e[0],L[b].v+e[1],[b],[])], L[a].v+N[v].s+'-'+L[b].v+e[1]); },
 chataf:()=>{ const c=pick([['אֲ','a'],['הֲ','ha'],['חֲ','cha'],['עֲ','a'],['אֱ','e']]), b=pick(MID), w=pick(OPEN), d=pick(CLOSE);
   return glue([piece(c[0],c[1],[],[]),syl(b,w),piece(SOF[d]||d,'',[d])], c[1]+'-'+L[b].v+short(w)+L[d].v); },
 dagesh:()=>{ const a=pick(ONSET), v=pick(['pasach','chirik','kubutz']), b=pick(['ל','מ','נ','ס','ק','ז','ט','צ']), w=pick(OPEN), d=pick(CLOSE);
   return glue([syl(a,v),piece(b+'ּ'+N[w].m,'',[b],[w]),piece(SOF[d]||d,'',[d])], L[a].v+short(v)+L[b].v+'-'+L[b].v+short(w)+L[d].v); },
 endpasach:()=>{ const a=pick(ONSET), v=pick(OPEN), b=pick(MID), m=pick([['וּ','oo'],['ִי','ee'],['וֹ','o']]), e=pick([['חַ','ach'],['עַ','a']]);
   return glue([syl(a,v),piece(b+m[0],L[b].v+m[1],[b],[]),piece(e[0],e[1],[],['pasach'])], L[a].v+N[v].s+'-'+L[b].v+m[1]+'-'+e[1]); },
};
const KATAN = [['כָּל','kol'],['חָכְמָה','choch-maw'],['קָדְשְׁךָ',"kod-sh'chaw"],['צָהֳרַיִם','tzo-ho-ra-yim'],['בָּרְכִי','bor-chee'],['מָרְדְּכַי',"mor-d'chai"]];
const PHRASE = [['מוֹדֶה אֲנִי','mo-deh a-nee'],['מֶלֶךְ חַי וְקַיָּם',"me-lech chai v'ka-yawm"],['בָּרוּךְ אַתָּה','baw-rooch a-taw'],['מֶלֶךְ הָעוֹלָם','me-lech haw-o-lawm'],
 ['אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו',"a-sher kid-d'shaw-noo b'mitz-vo-sawv"],['שְׁמַע יִשְׂרָאֵל',"sh'ma yis-raw-ayl"],['בְּכָל לְבָבְךָ',"b'chol l'vaw-v'chaw"],['תּוֹרָה צִוָּה לָנוּ מֹשֶׁה','to-raw tzi-vaw law-noo mo-sheh'],
 ['הַמּוֹצִיא לֶחֶם מִן הָאָרֶץ','ha-mo-tzee le-chem min haw-aw-retz'],['בּוֹרֵא פְּרִי הַגָּפֶן',"bo-ray p'ree ha-gaw-fen"],['שֶׁהַכֹּל נִהְיָה בִּדְבָרוֹ','she-ha-kol nih-yaw bid-vaw-ro'],['בָּרוּךְ שֵׁם כְּבוֹד','baw-rooch shaym k\'vod']];
const LINES = [['מוֹדֶה אֲנִי לְפָנֶיךָ מֶלֶךְ חַי וְקַיָּם','Modeh Ani, first half'],['שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי בְּחֶמְלָה רַבָּה אֱמוּנָתֶךָ','Modeh Ani, second half'],
 ['שְׁמַע יִשְׂרָאֵל ה׳ אֱלֹקֵינוּ ה׳ אֶחָד','Shema, first line'],['בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד','Baruch Shem'],
 ['וְאָהַבְתָּ אֵת ה׳ אֱלֹקֶיךָ בְּכָל לְבָבְךָ וּבְכָל נַפְשְׁךָ וּבְכָל מְאֹדֶךָ',"V'ahavta, first line"],['תּוֹרָה צִוָּה לָנוּ מֹשֶׁה מוֹרָשָׁה קְהִלַּת יַעֲקֹב','Torah Tziva']];
const CWORD = [ // chumash words, Bereishis 1:1-19 (Ashkenazi; checked mark by mark; the Name is never written)
 ['בְּרֵאשִׁית',"b'ray-shees"],['בָּרָא','baw-raw'],['הַשָּׁמַיִם','ha-shaw-ma-yim'],['וְהָאָרֶץ',"v'haw-aw-retz"],['וְחֹשֶׁךְ',"v'cho-shech"],['פְּנֵי',"p'nay"],
 ['וְרוּחַ',"v'roo-ach"],['מְרַחֶפֶת',"m'ra-che-fes"],['הַמָּיִם','ha-maw-yim'],['וַיֹּאמֶר','vai-yo-mer'],['יְהִי',"y'hee"],['וַיְהִי','vai-hee'],
 ['וַיַּרְא','vai-yar'],['הָאוֹר','haw-or'],['וַיַּבְדֵּל','vai-yav-dayl'],['וּבֵין','oo-vayn'],['וַיִּקְרָא','vai-yik-raw'],['עֶרֶב','e-rev'],
 // Bereishis 1:6-8 (the second day)
 ['רָקִיעַ','raw-kee-a'],['בְּתוֹךְ',"b'soch"],['וִיהִי','vee-hee'],['מַבְדִּיל','mav-deel'],['וַיַּעַשׂ','vai-ya-as'],['מִתַּחַת','mi-ta-chas'],['מֵעַל','may-al'],['שֵׁנִי','shay-nee'],
 // Bereishis 1:9-10 and 1:13 (the third day)
 ['יִקָּווּ','yi-kaw-voo'],['מָקוֹם','maw-kom'],['וְתֵרָאֶה',"v'say-raw-eh"],['הַיַּבָּשָׁה','ha-ya-baw-shaw'],['וּלְמִקְוֵה',"oo-l'mik-vay"],['יַמִּים','ya-meem'],['שְׁלִישִׁי',"sh'lee-shee"],
 // Bereishis 1:11-12 (plants) and 1:14-19 (the fourth day)
 ['דֶּשֶׁא','de-sheh'],['עֵשֶׂב','ay-sev'],['זֶרַע','ze-ra'],['פְּרִי',"p'ree"],['עֹשֶׂה','o-seh'],['לְמִינוֹ',"l'mee-no"],['וַתּוֹצֵא','vat-to-tzay'],
 ['מְאֹרֹת',"m'o-ros"],['לְהַבְדִּיל',"l'hav-deel"],['לְהָאִיר',"l'haw-eer"],['הַכּוֹכָבִים','hak-ko-chaw-veem'],['אֹתָם','o-sawm'],['רְבִיעִי',"r'vee-ee"]];
const PASUK = [ // Bereishis 1:1-19 (1:11-12, 1:14-19 added 12-18: checked mark by mark against a second text, the Leningrad Codex; it has פְּרִי with its dot after עֹשֶׂה; rebbe: ITEMS-SPELLED), as printed (pausal forms kept); אֱלֹקִים, never the Name
 ['בְּרֵאשִׁית בָּרָא אֱלֹקִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ',"Bereishis 1:1: b'ray-shees baw-raw e-lo-keem ays ha-shaw-ma-yim v'ays haw-aw-retz"],
 ['וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹקִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם',"Bereishis 1:2: v'haw-aw-retz haw-y'saw so-hoo vaw-vo-hoo v'cho-shech al-p'nay s'hom v'roo-ach e-lo-keem m'ra-che-fes al-p'nay ha-maw-yim"],
 ['וַיֹּאמֶר אֱלֹקִים יְהִי אוֹר וַיְהִי־אוֹר',"Bereishis 1:3: vai-yo-mer e-lo-keem y'hee or vai-hee-or"],
 ['וַיַּרְא אֱלֹקִים אֶת־הָאוֹר כִּי־טוֹב וַיַּבְדֵּל אֱלֹקִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ',"Bereishis 1:4: vai-yar e-lo-keem es-haw-or kee-tov vai-yav-dayl e-lo-keem bayn haw-or oo-vayn ha-cho-shech"],
 ['וַיִּקְרָא אֱלֹקִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד',"Bereishis 1:5: vai-yik-raw e-lo-keem law-or yom v'la-cho-shech kaw-raw law-y'law vai-hee-e-rev vai-hee-vo-ker yom e-chawd"],
 ['וַיֹּאמֶר אֱלֹקִים יְהִי רָקִיעַ בְּתוֹךְ הַמָּיִם וִיהִי מַבְדִּיל בֵּין מַיִם לָמָיִם',"Bereishis 1:6: vai-yo-mer e-lo-keem y'hee raw-kee-a b'soch ha-maw-yim vee-hee mav-deel bayn ma-yim law-maw-yim"],
 ['וַיַּעַשׂ אֱלֹקִים אֶת־הָרָקִיעַ וַיַּבְדֵּל בֵּין הַמַּיִם אֲשֶׁר מִתַּחַת לָרָקִיעַ וּבֵין הַמַּיִם אֲשֶׁר מֵעַל לָרָקִיעַ וַיְהִי־כֵן',"Bereishis 1:7: vai-ya-as e-lo-keem es-haw-raw-kee-a vai-yav-dayl bayn ha-ma-yim a-sher mi-ta-chas law-raw-kee-a oo-vayn ha-ma-yim a-sher may-al law-raw-kee-a vai-hee-chayn"],
 ['וַיִּקְרָא אֱלֹקִים לָרָקִיעַ שָׁמָיִם וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שֵׁנִי',"Bereishis 1:8: vai-yik-raw e-lo-keem law-raw-kee-a shaw-maw-yim vai-hee-e-rev vai-hee-vo-ker yom shay-nee"],
 ['וַיֹּאמֶר אֱלֹקִים יִקָּווּ הַמַּיִם מִתַּחַת הַשָּׁמַיִם אֶל־מָקוֹם אֶחָד וְתֵרָאֶה הַיַּבָּשָׁה וַיְהִי־כֵן',"Bereishis 1:9: vai-yo-mer e-lo-keem yi-kaw-voo ha-ma-yim mi-ta-chas ha-shaw-ma-yim el-maw-kom e-chawd v'say-raw-eh ha-ya-baw-shaw vai-hee-chayn"],
 ['וַיִּקְרָא אֱלֹקִים לַיַּבָּשָׁה אֶרֶץ וּלְמִקְוֵה הַמַּיִם קָרָא יַמִּים וַיַּרְא אֱלֹקִים כִּי־טוֹב',"Bereishis 1:10: vai-yik-raw e-lo-keem la-ya-baw-shaw e-retz oo-l'mik-vay ha-ma-yim kaw-raw ya-meem vai-yar e-lo-keem kee-tov"],
 ['וַיֹּאמֶר אֱלֹקִים תַּדְשֵׁא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע עֵץ פְּרִי עֹשֶׂה פְּרִי לְמִינוֹ אֲשֶׁר זַרְעוֹ־בוֹ עַל־הָאָרֶץ וַיְהִי־כֵן',"Bereishis 1:11: vai-yo-mer e-lo-keem tad-shay haw-aw-retz de-sheh ay-sev maz-ree-a ze-ra aytz p'ree o-seh p'ree l'mee-no a-sher zar-o-vo al-haw-aw-retz vai-hee-chayn"],
 ['וַתּוֹצֵא הָאָרֶץ דֶּשֶׁא עֵשֶׂב מַזְרִיעַ זֶרַע לְמִינֵהוּ וְעֵץ עֹשֶׂה־פְּרִי אֲשֶׁר זַרְעוֹ־בוֹ לְמִינֵהוּ וַיַּרְא אֱלֹקִים כִּי־טוֹב',"Bereishis 1:12: vat-to-tzay haw-aw-retz de-sheh ay-sev maz-ree-a ze-ra l'mee-nay-hoo v'aytz o-seh-p'ree a-sher zar-o-vo l'mee-nay-hoo vai-yar e-lo-keem kee-tov"],
 ['וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם שְׁלִישִׁי',"Bereishis 1:13: vai-hee-e-rev vai-hee-vo-ker yom sh'lee-shee"],
 ['וַיֹּאמֶר אֱלֹקִים יְהִי מְאֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהַבְדִּיל בֵּין הַיּוֹם וּבֵין הַלָּיְלָה וְהָיוּ לְאֹתֹת וּלְמוֹעֲדִים וּלְיָמִים וְשָׁנִים',"Bereishis 1:14: vai-yo-mer e-lo-keem y'hee m'o-ros bir-kee-a hash-shaw-ma-yim l'hav-deel bayn hai-yom oo-vayn hal-law-y'law v'haw-yoo l'o-sos oo-l'mo-a-deem oo-l'yaw-meem v'shaw-neem"],
 ['וְהָיוּ לִמְאוֹרֹת בִּרְקִיעַ הַשָּׁמַיִם לְהָאִיר עַל־הָאָרֶץ וַיְהִי־כֵן',"Bereishis 1:15: v'haw-yoo lim-o-ros bir-kee-a hash-shaw-ma-yim l'haw-eer al-haw-aw-retz vai-hee-chayn"],
 ['וַיַּעַשׂ אֱלֹקִים אֶת־שְׁנֵי הַמְּאֹרֹת הַגְּדֹלִים אֶת־הַמָּאוֹר הַגָּדֹל לְמֶמְשֶׁלֶת הַיּוֹם וְאֶת־הַמָּאוֹר הַקָּטֹן לְמֶמְשֶׁלֶת הַלַּיְלָה וְאֵת הַכּוֹכָבִים',"Bereishis 1:16: vai-ya-as e-lo-keem es-sh'nay ham-m'o-ros hag-g'do-leem es-ham-maw-or hag-gaw-dol l'mem-she-les hai-yom v'es-ham-maw-or hak-kaw-ton l'mem-she-les hal-lai-law v'ays hak-ko-chaw-veem"],
 ['וַיִּתֵּן אֹתָם אֱלֹקִים בִּרְקִיעַ הַשָּׁמָיִם לְהָאִיר עַל־הָאָרֶץ',"Bereishis 1:17: vai-yit-tayn o-sawm e-lo-keem bir-kee-a hash-shaw-maw-yim l'haw-eer al-haw-aw-retz"],
 ['וְלִמְשֹׁל בַּיּוֹם וּבַלַּיְלָה וּלֲהַבְדִּיל בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ וַיַּרְא אֱלֹקִים כִּי־טוֹב',"Bereishis 1:18: v'lim-shol bai-yom oo-val-lai-law oo-la-hav-deel bayn haw-or oo-vayn ha-cho-shech vai-yar e-lo-keem kee-tov"],
 ['וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם רְבִיעִי',"Bereishis 1:19: vai-hee-e-rev vai-hee-vo-ker yom r'vee-ee"]];
const MEAN1 = [['בָּרוּךְ','blessed'],['אַתָּה','You'],['מֶלֶךְ','king'],['עוֹלָם','world'],['אֲשֶׁר','who, that'],['שָׁלוֹם','peace'],['תּוֹרָה','Torah, teaching'],['מִצְוָה','commandment, mitzvah'],
 ['לֵב','heart'],['יוֹם','day'],['לַיְלָה','night'],['בֹּקֶר','morning'],['לֶחֶם','bread'],['פְּרִי','fruit'],['עֵץ','tree'],['אֶרֶץ','land, earth'],['שָׁמַיִם','heaven, sky'],['מַיִם','water'],
 ['אוֹר','light'],['טוֹב','good'],['גָּדוֹל','great, big'],['קָדוֹשׁ','holy'],['אֶחָד','one'],['כָּל','all, every'],['עַם','nation, people'],['אָב','father'],['בֵּן','son'],['יָד','hand'],
 ['חַיִּים','life'],['אֱמֶת','truth'],['חֶסֶד','kindness'],['רַחֲמִים','mercy'],['בְּרָכָה','blessing'],['נְשָׁמָה','soul'],['שֵׁם','name'],['עַל','on, about'],['עִם','with'],['לֹא','no, not'],
 ['כִּי','because, that'],['אֲנִי','I'],['אֲנַחְנוּ','we'],['הוּא','he'],['עוֹשֶׂה','makes, does'],['נוֹתֵן','gives'],['קוֹל','voice'],['גְּאֻלָּה','redemption']];
const MEAN2 = [['וְשָׁלוֹם','and peace (וְ = and)'],['הַמֶּלֶךְ','the king (הַ = the)'],['הָעוֹלָם','the world (הָ = the)'],['הַתּוֹרָה','the Torah (הַ = the)'],['לְעוֹלָם','forever, to the world (לְ = to)'],
 ['בְּשָׁלוֹם','in peace (בְּ = in, with)'],['בְּכָל','with all (בְּ = with)'],['מִצִּיּוֹן','from Tzion (מִ = from)'],['שֶׁהַכֹּל','that everything (שֶׁ = that, הַ = the)'],['וּבְכָל','and with all (וּ = and, בְ = with)'],['וְהָאָרֶץ','and the land (וְ = and, הָ = the)'],['בַּבֹּקֶר','in the morning (בַּ = in the)']];
const MEAN3 = [['מַלְכֵּנוּ','our King (־נוּ = our)'],['אָבִינוּ','our Father (־נוּ = our)'],['אֱלֹקֵינוּ','our G-d (־נוּ = our)'],['קִדְּשָׁנוּ','He made us holy (־נוּ = us)'],['וְצִוָּנוּ','and He commanded us (־נוּ = us)'],
 ['לְפָנֶיךָ','before You (־ךָ = you)'],['תּוֹרָתְךָ','your Torah (־ךָ = your)'],['שְׁמוֹ','His name (־וֹ = his)'],['מַלְכוּתוֹ','His kingship (־וֹ = his)'],['נִשְׁמָתִי','my soul (־י = my)'],['לִבִּי','my heart (־י = my)']];
const MEAN4 = [['מַלְכוּתוֹ','מ-ל-ך: king, ruling'],['מְבָרֵךְ','ב-ר-ך: blessing'],['קְדֻשָּׁה','ק-ד-ש: holy'],['שׁוֹמֵעַ','ש-מ-ע: hearing'],['אוֹהֵב','א-ה-ב: love'],
 ['זוֹכֵר','ז-כ-ר: remembering'],['עוֹשֶׂה','ע-ש-ה: making, doing'],['נוֹתֵן','נ-ת-ן: giving'],['כּוֹתֵב','כ-ת-ב: writing'],['לוֹמֵד','ל-מ-ד: learning']];
const MAKE = {
 two:()=>join([syl(pick(ONSET),pick(OPEN)),syl(pick(MID),pick(OPEN))]),
 closed:()=>join([syl(pick(ONSET),pick(OPEN)),closer()]),
 sheva:()=>join([syl(pick(ONSET),'sheva'),syl(pick(MID),pick(OPEN)),closer()]),
 long:()=>join([syl(pick(ONSET),pick(OPEN)),syl(pick(MID),pick(OPEN)),syl(pick(MID),pick(OPEN)),closer()]),
};
/* The made-up practice words, drawn once (2026-12-15) and fixed: see docs/kriah/REVIEW-SHEET.html */
const FIXED = {"two":[{"show":"סָתֹ","say":"saw-so","parts":["ס","ת"],"neks":["kometz","cholam"]},{"show":"שֶׂסָ","say":"seh-saw","parts":["שׂ","ס"],"neks":["segol","kometz"]},{"show":"רֻדֵ","say":"roo-day","parts":["ר","ד"],"neks":["kubutz","tzeirei"]},{"show":"רִתִ","say":"ree-see","parts":["ר","ת"],"neks":["chirik","chirik"]},{"show":"לֻמֻ","say":"loo-moo","parts":["ל","מ"],"neks":["kubutz","kubutz"]},{"show":"מַסֶ","say":"mah-seh","parts":["מ","ס"],"neks":["pasach","segol"]},{"show":"שֵׁפַ","say":"shay-fah","parts":["שׁ","פ"],"neks":["tzeirei","pasach"]},{"show":"כָּמֻ","say":"kaw-moo","parts":["כּ","מ"],"neks":["kometz","kubutz"]},{"show":"לֻכָ","say":"loo-chaw","parts":["ל","כ"],"neks":["kubutz","kometz"]},{"show":"שֻׁסֵ","say":"shoo-say","parts":["שׁ","ס"],"neks":["kubutz","tzeirei"]},{"show":"גִּסֶ","say":"gee-seh","parts":["ג","ס"],"neks":["chirik","segol"]},{"show":"בֶּשֶׁ","say":"beh-sheh","parts":["בּ","שׁ"],"neks":["segol","segol"]},{"show":"נֵגֹ","say":"nay-go","parts":["נ","ג"],"neks":["tzeirei","cholam"]},{"show":"סַגָ","say":"sah-gaw","parts":["ס","ג"],"neks":["pasach","kometz"]},{"show":"טַגֹ","say":"tah-go","parts":["ט","ג"],"neks":["pasach","cholam"]},{"show":"כֵּצִ","say":"kay-tzee","parts":["כּ","צ"],"neks":["tzeirei","chirik"]},{"show":"כֶּזֹ","say":"keh-zo","parts":["כּ","ז"],"neks":["segol","cholam"]},{"show":"סֶבָ","say":"seh-vaw","parts":["ס","ב"],"neks":["segol","kometz"]}],"closed":[{"show":"רָד","say":"rawd","parts":["ר","ד"],"neks":["kometz"]},{"show":"נֶף","say":"nef","parts":["נ","פ"],"neks":["segol"]},{"show":"כֶּץ","say":"ketz","parts":["כּ","צ"],"neks":["segol"]},{"show":"רֵז","say":"rayz","parts":["ר","ז"],"neks":["tzeirei"]},{"show":"דָּק","say":"dawk","parts":["ד","ק"],"neks":["kometz"]},{"show":"סָט","say":"sawt","parts":["ס","ט"],"neks":["kometz"]},{"show":"תֹּשׁ","say":"tosh","parts":["תּ","שׁ"],"neks":["cholam"]},{"show":"סַשׁ","say":"sash","parts":["ס","שׁ"],"neks":["pasach"]},{"show":"דֹּץ","say":"dotz","parts":["ד","צ"],"neks":["cholam"]},{"show":"לֵר","say":"layr","parts":["ל","ר"],"neks":["tzeirei"]},{"show":"זִז","say":"ziz","parts":["ז","ז"],"neks":["chirik"]},{"show":"טֵק","say":"tayk","parts":["ט","ק"],"neks":["tzeirei"]},{"show":"טִס","say":"tis","parts":["ט","ס"],"neks":["chirik"]},{"show":"לֻל","say":"lool","parts":["ל","ל"],"neks":["kubutz"]},{"show":"דָּס","say":"daws","parts":["ד","ס"],"neks":["kometz"]},{"show":"מֹן","say":"mon","parts":["מ","נ"],"neks":["cholam"]},{"show":"זַם","say":"zam","parts":["ז","מ"],"neks":["pasach"]},{"show":"בֻּס","say":"boos","parts":["בּ","ס"],"neks":["kubutz"]}],"sheva":[{"show":"סְצֵשׁ","say":"s'-tzaysh","parts":["ס","צ","שׁ"],"neks":["sheva","tzeirei"]},{"show":"צְמִט","say":"tz'-mit","parts":["צ","מ","ט"],"neks":["sheva","chirik"]},{"show":"פְּזֶד","say":"p'-zed","parts":["פּ","ז","ד"],"neks":["sheva","segol"]},{"show":"פְּזֵד","say":"p'-zayd","parts":["פּ","ז","ד"],"neks":["sheva","tzeirei"]},{"show":"שְׂנֶשׁ","say":"s'-nesh","parts":["שׂ","נ","שׁ"],"neks":["sheva","segol"]},{"show":"לְבֶך","say":"l'-vech","parts":["ל","ב","כ"],"neks":["sheva","segol"]},{"show":"זְשֶׁם","say":"z'-shem","parts":["ז","שׁ","מ"],"neks":["sheva","segol"]},{"show":"גְּלִק","say":"g'-lik","parts":["ג","ל","ק"],"neks":["sheva","chirik"]},{"show":"טְזֵק","say":"t'-zayk","parts":["ט","ז","ק"],"neks":["sheva","tzeirei"]},{"show":"רְטִק","say":"r'-tik","parts":["ר","ט","ק"],"neks":["sheva","chirik"]},{"show":"מְגֻב","say":"m'-goov","parts":["מ","ג","ב"],"neks":["sheva","kubutz"]},{"show":"תְּסָן","say":"t'-sawn","parts":["תּ","ס","נ"],"neks":["sheva","kometz"]},{"show":"שְׁגֶז","say":"sh'-gez","parts":["שׁ","ג","ז"],"neks":["sheva","segol"]},{"show":"סְסֵף","say":"s'-sayf","parts":["ס","ס","פ"],"neks":["sheva","tzeirei"]},{"show":"נְמֶב","say":"n'-mev","parts":["נ","מ","ב"],"neks":["sheva","segol"]},{"show":"צְרַק","say":"tz'-rak","parts":["צ","ר","ק"],"neks":["sheva","pasach"]},{"show":"שְׁזֶג","say":"sh'-zeg","parts":["שׁ","ז","ג"],"neks":["sheva","segol"]},{"show":"פְּרֻס","say":"p'-roos","parts":["פּ","ר","ס"],"neks":["sheva","kubutz"]}],"long":[{"show":"שַׁקַטֻט","say":"shah-kah-toot","parts":["שׁ","ק","ט","ט"],"neks":["pasach","pasach","kubutz"]},{"show":"מַמִטַל","say":"mah-mee-tal","parts":["מ","מ","ט","ל"],"neks":["pasach","chirik","pasach"]},{"show":"קֹמִבֹל","say":"ko-mee-vol","parts":["ק","מ","ב","ל"],"neks":["cholam","chirik","cholam"]},{"show":"רֶשֻׁמָט","say":"reh-shoo-mawt","parts":["ר","שׁ","מ","ט"],"neks":["segol","kubutz","kometz"]},{"show":"זֻגֹתֵק","say":"zoo-go-sayk","parts":["ז","ג","ת","ק"],"neks":["kubutz","cholam","tzeirei"]},{"show":"זָגִגֶז","say":"zaw-gee-gez","parts":["ז","ג","ג","ז"],"neks":["kometz","chirik","segol"]},{"show":"לֹזֹקַת","say":"lo-zo-kas","parts":["ל","ז","ק","ת"],"neks":["cholam","cholam","pasach"]},{"show":"צֹרֻדַץ","say":"tzo-roo-datz","parts":["צ","ר","ד","צ"],"neks":["cholam","kubutz","pasach"]},{"show":"נֵגֶמִם","say":"nay-geh-mim","parts":["נ","ג","מ","מ"],"neks":["tzeirei","segol","chirik"]},{"show":"גֹּכֶדַב","say":"go-cheh-dav","parts":["ג","כ","ד","ב"],"neks":["cholam","segol","pasach"]},{"show":"רֶנֻמֵת","say":"reh-noo-mays","parts":["ר","נ","מ","ת"],"neks":["segol","kubutz","tzeirei"]},{"show":"בֵּטָבֹז","say":"bay-taw-voz","parts":["בּ","ט","ב","ז"],"neks":["tzeirei","kometz","cholam"]},{"show":"שֶׂצִשֵׁב","say":"seh-tzee-shayv","parts":["שׂ","צ","שׁ","ב"],"neks":["segol","chirik","tzeirei"]},{"show":"תֵּסִכָט","say":"tay-see-chawt","parts":["תּ","ס","כ","ט"],"neks":["tzeirei","chirik","kometz"]},{"show":"גֻּגֻתָך","say":"goo-goo-sawch","parts":["ג","ג","ת","כ"],"neks":["kubutz","kubutz","kometz"]},{"show":"שִׁנָנֶם","say":"shee-naw-nem","parts":["שׁ","נ","נ","מ"],"neks":["chirik","kometz","segol"]},{"show":"שֹׂקֵתִד","say":"so-kay-sid","parts":["שׂ","ק","ת","ד"],"neks":["cholam","tzeirei","chirik"]},{"show":"רֹקַגֹץ","say":"ro-kah-gotz","parts":["ר","ק","ג","צ"],"neks":["cholam","pasach","cholam"]}],"sheva2":[{"show":"קִזְמֵף","say":"kiz-mayf","parts":["ק","ז","מ","פ"],"neks":["chirik","sheva","tzeirei"]},{"show":"פַּמְשִׁם","say":"pam-shim","parts":["פּ","מ","שׁ","מ"],"neks":["pasach","sheva","chirik"]},{"show":"טַטְקֻב","say":"tat-koov","parts":["ט","ט","ק","ב"],"neks":["pasach","sheva","kubutz"]},{"show":"סֶטְזֵם","say":"set-zaym","parts":["ס","ט","ז","מ"],"neks":["segol","sheva","tzeirei"]},{"show":"פֶּזְרֵז","say":"pez-rayz","parts":["פּ","ז","ר","ז"],"neks":["segol","sheva","tzeirei"]},{"show":"קֶלְמִד","say":"kel-mid","parts":["ק","ל","מ","ד"],"neks":["segol","sheva","chirik"]},{"show":"זִסְטָז","say":"zis-tawz","parts":["ז","ס","ט","ז"],"neks":["chirik","sheva","kometz"]},{"show":"בַּקְלִם","say":"bak-lim","parts":["בּ","ק","ל","מ"],"neks":["pasach","sheva","chirik"]},{"show":"נִמְזֻס","say":"nim-zoos","parts":["נ","מ","ז","ס"],"neks":["chirik","sheva","kubutz"]},{"show":"רַרְצִק","say":"rar-tzik","parts":["ר","ר","צ","ק"],"neks":["pasach","sheva","chirik"]},{"show":"גַּנְזֻג","say":"gan-zoog","parts":["ג","נ","ז","ג"],"neks":["pasach","sheva","kubutz"]},{"show":"כַּשְׁצֵם","say":"kash-tzaym","parts":["כּ","שׁ","צ","מ"],"neks":["pasach","sheva","tzeirei"]}],"vav":[{"show":"צֵוֵר","say":"tzay-vayr","parts":["צ","ו","ר"],"neks":["tzeirei","tzeirei"]},{"show":"צָזוֹד","say":"tzaw-zod","parts":["צ","ז","ד"],"neks":["kometz","cholam"]},{"show":"נֹצוּץ","say":"no-tzootz","parts":["נ","צ","צ"],"neks":["cholam","shuruk"]},{"show":"נִשׁוֹג","say":"nee-shog","parts":["נ","שׁ","ג"],"neks":["chirik","cholam"]},{"show":"נֻקוֹל","say":"noo-kol","parts":["נ","ק","ל"],"neks":["kubutz","cholam"]},{"show":"טָטוֹר","say":"taw-tor","parts":["ט","ט","ר"],"neks":["kometz","cholam"]},{"show":"דָּוִב","say":"daw-viv","parts":["ד","ו","ב"],"neks":["kometz","chirik"]},{"show":"טֻפוֹן","say":"too-fon","parts":["ט","פ","נ"],"neks":["kubutz","cholam"]},{"show":"זֶוָס","say":"zeh-vaws","parts":["ז","ו","ס"],"neks":["segol","kometz"]},{"show":"שֵׁשׁוֹן","say":"shay-shon","parts":["שׁ","שׁ","נ"],"neks":["tzeirei","cholam"]},{"show":"תֵּוָם","say":"tay-vawm","parts":["תּ","ו","מ"],"neks":["tzeirei","kometz"]},{"show":"רָוִשׁ","say":"raw-vish","parts":["ר","ו","שׁ"],"neks":["kometz","chirik"]}],"yud":[{"show":"קִישֵׁק","say":"kee-shayk","parts":["ק","שׁ","ק"],"neks":["chirik","tzeirei"]},{"show":"קִיטָג","say":"kee-tawg","parts":["ק","ט","ג"],"neks":["chirik","kometz"]},{"show":"גִּיתִד","say":"gee-sid","parts":["ג","ת","ד"],"neks":["chirik","chirik"]},{"show":"תִּינִט","say":"tee-nit","parts":["תּ","נ","ט"],"neks":["chirik","chirik"]},{"show":"טֵידֻך","say":"tay-dooch","parts":["ט","ד","כ"],"neks":["tzeirei","kubutz"]},{"show":"רִישַׁז","say":"ree-shaz","parts":["ר","שׁ","ז"],"neks":["chirik","pasach"]},{"show":"דִּישֹׁץ","say":"dee-shotz","parts":["ד","שׁ","צ"],"neks":["chirik","cholam"]},{"show":"מֵירֶך","say":"may-rech","parts":["מ","ר","כ"],"neks":["tzeirei","segol"]},{"show":"טֵיזֶז","say":"tay-zez","parts":["ט","ז","ז"],"neks":["tzeirei","segol"]},{"show":"בֵּיזֵם","say":"bay-zaym","parts":["בּ","ז","מ"],"neks":["tzeirei","tzeirei"]},{"show":"דֵּילַס","say":"day-las","parts":["ד","ל","ס"],"neks":["tzeirei","pasach"]},{"show":"גִּיזֵס","say":"gee-zays","parts":["ג","ז","ס"],"neks":["chirik","tzeirei"]}],"quiet":[{"show":"דֹּמָא","say":"do-maw","parts":["ד","מ"],"neks":["cholam"]},{"show":"לֵבֵא","say":"lay-vay","parts":["ל","ב"],"neks":["tzeirei"]},{"show":"לֹרָא","say":"lo-raw","parts":["ל","ר"],"neks":["cholam"]},{"show":"תֹּבֵא","say":"to-vay","parts":["תּ","ב"],"neks":["cholam"]},{"show":"כֹּדָה","say":"ko-daw","parts":["כּ","ד"],"neks":["cholam"]},{"show":"דֻּרָא","say":"doo-raw","parts":["ד","ר"],"neks":["kubutz"]},{"show":"שֹׁבָא","say":"sho-vaw","parts":["שׁ","ב"],"neks":["cholam"]},{"show":"גֻּפֶה","say":"goo-feh","parts":["ג","פ"],"neks":["kubutz"]},{"show":"נֻסָא","say":"noo-saw","parts":["נ","ס"],"neks":["kubutz"]},{"show":"כֶּצֶה","say":"keh-tzeh","parts":["כּ","צ"],"neks":["segol"]},{"show":"סֻגָא","say":"soo-gaw","parts":["ס","ג"],"neks":["kubutz"]},{"show":"סִתָה","say":"see-saw","parts":["ס","ת"],"neks":["chirik"]}],"chataf":[{"show":"אֱקֹג","say":"e-kog","parts":["ק","ג"],"neks":["cholam"]},{"show":"אֱקַס","say":"e-kas","parts":["ק","ס"],"neks":["pasach"]},{"show":"אֲדֻר","say":"a-door","parts":["ד","ר"],"neks":["kubutz"]},{"show":"עֲזִד","say":"a-zid","parts":["ז","ד"],"neks":["chirik"]},{"show":"אֲמֻם","say":"a-moom","parts":["מ","מ"],"neks":["kubutz"]},{"show":"אֱרֻך","say":"e-rooch","parts":["ר","כ"],"neks":["kubutz"]},{"show":"חֲפֶם","say":"cha-fem","parts":["פ","מ"],"neks":["segol"]},{"show":"חֲרֻק","say":"cha-rook","parts":["ר","ק"],"neks":["kubutz"]},{"show":"עֲבֹץ","say":"a-votz","parts":["ב","צ"],"neks":["cholam"]},{"show":"עֲרָט","say":"a-rawt","parts":["ר","ט"],"neks":["kometz"]},{"show":"אֱשֻׁף","say":"e-shoof","parts":["שׁ","פ"],"neks":["kubutz"]},{"show":"אֱתֹס","say":"e-sos","parts":["ת","ס"],"neks":["cholam"]}],"dagesh":[{"show":"רֻנָּז","say":"roon-nawz","parts":["ר","נ","ז"],"neks":["kubutz","kometz"]},{"show":"שַׂלֵּס","say":"sal-lays","parts":["שׂ","ל","ס"],"neks":["pasach","tzeirei"]},{"show":"צִטָּז","say":"tzit-tawz","parts":["צ","ט","ז"],"neks":["chirik","kometz"]},{"show":"גַּזָּם","say":"gaz-zawm","parts":["ג","ז","מ"],"neks":["pasach","kometz"]},{"show":"כִּטֹּשׁ","say":"kit-tosh","parts":["כּ","ט","שׁ"],"neks":["chirik","cholam"]},{"show":"רִצֵּשׁ","say":"ritz-tzaysh","parts":["ר","צ","שׁ"],"neks":["chirik","tzeirei"]},{"show":"גַּסֻּת","say":"gas-soos","parts":["ג","ס","ת"],"neks":["pasach","kubutz"]},{"show":"טִקַּשׁ","say":"tik-kash","parts":["ט","ק","שׁ"],"neks":["chirik","pasach"]},{"show":"גִּנִּך","say":"gin-nich","parts":["ג","נ","כ"],"neks":["chirik","chirik"]},{"show":"מַסֶּט","say":"mas-set","parts":["מ","ס","ט"],"neks":["pasach","segol"]},{"show":"פִּקַּד","say":"pik-kad","parts":["פּ","ק","ד"],"neks":["chirik","pasach"]},{"show":"רֻסַּם","say":"roos-sam","parts":["ר","ס","מ"],"neks":["kubutz","pasach"]}],"endpasach":[{"show":"תֶּצִיעַ","say":"teh-tzee-a","parts":["תּ","צ"],"neks":["segol","pasach"]},{"show":"נַלוֹחַ","say":"nah-lo-ach","parts":["נ","ל"],"neks":["pasach","pasach"]},{"show":"קַדִיעַ","say":"kah-dee-a","parts":["ק","ד"],"neks":["pasach","pasach"]},{"show":"זִבוֹעַ","say":"zee-vo-a","parts":["ז","ב"],"neks":["chirik","pasach"]},{"show":"נִקִיחַ","say":"nee-kee-ach","parts":["נ","ק"],"neks":["chirik","pasach"]},{"show":"כִּדוּחַ","say":"kee-doo-ach","parts":["כּ","ד"],"neks":["chirik","pasach"]},{"show":"כַּלוֹחַ","say":"kah-lo-ach","parts":["כּ","ל"],"neks":["pasach","pasach"]},{"show":"דַּסִיעַ","say":"dah-see-a","parts":["ד","ס"],"neks":["pasach","pasach"]},{"show":"דֵּבוּחַ","say":"day-voo-ach","parts":["ד","ב"],"neks":["tzeirei","pasach"]},{"show":"גִּטוּחַ","say":"gee-too-ach","parts":["ג","ט"],"neks":["chirik","pasach"]},{"show":"גֹּזוֹחַ","say":"go-zo-ach","parts":["ג","ז"],"neks":["cholam","pasach"]},{"show":"תֵּכִיעַ","say":"tay-chee-a","parts":["תּ","כ"],"neks":["tzeirei","pasach"]}]};
function buildBank(saved){
 const B = [];
 LET.forEach(([c,n,s])=>B.push({id:'L:'+c,step:'let',show:c,say:n+' — '+s,parts:[c],neks:[]}));
 NEK.filter(x=>x[0]!=='sheva').forEach(([k])=>{const x=syl('מ',k);B.push({id:'N:'+k,step:'nek',show:x.show,say:N[k].n+' — '+x.say,parts:[],neks:[k]});});
 const beatL = LET.filter(([c])=>!SOF[Object.keys(SOF).find(k=>SOF[k]===c)] && !Object.values(SOF).includes(c)).map(x=>x[0]);
 beatL.forEach(c=>OPEN.concat(['shuruk']).filter(k=>!(c==='ו'&&k==='cholam')).forEach(k=>{const x=syl(c,k); /* וֹ alone reads "o", not "vo" */B.push({id:'B:'+x.show,step:'beat',show:x.show,say:x.say.replace(/^'/,''),parts:[c],neks:[k]});}));
 EAR.forEach(([p,a,kind],i)=>B.push({id:'E:'+i,step:'ear',ear:p,say:a,kind,parts:[],neks:[]}));
 REAL.forEach(([w,s])=>B.push({id:'R:'+w,step:'siddur',show:w,say:s,real:true,parts:[],neks:[]}));
 const made = FIXED;   // one fixed list for every boy: reviewed by a rebbe, recorded once, comparable across boys
 Object.keys(MAKE).forEach(s=>{ if(!made[s]){const seen=new Set();made[s]=[];while(made[s].length<18){const w=MAKE[s]();if(!seen.has(w.show)){seen.add(w.show);made[s].push(w);}}}
   made[s].forEach(w=>B.push({id:'W:'+s+':'+w.show,step:s,show:w.show,say:w.say,parts:w.parts,neks:w.neks,real:false})); });
 Object.keys(RULE).forEach(s=>{ if(!made[s]){const seen=new Set();made[s]=[];while(made[s].length<12){const w=RULE[s]();if(!seen.has(w.show)){seen.add(w.show);made[s].push(w);}}}
   made[s].forEach(w=>B.push({id:'W:'+s+':'+w.show,step:s,show:w.show,say:w.say,parts:w.parts,neks:w.neks,real:false})); });
 KATAN.forEach(([w,x])=>B.push({id:'K:'+w,step:'katan',show:w,say:x,parts:[],neks:[]}));
 PHRASE.forEach(([w,x])=>B.push({id:'P:'+w,step:'phrase',show:w,say:x,parts:[],neks:[]}));
 CWORD.forEach(([w,x])=>B.push({id:'C:'+w,step:'cword',show:w,say:x,parts:[],neks:[]}));
 PASUK.forEach(([w,x])=>B.push({id:'PS:'+w,step:'pasuk',show:w,say:x,parts:[],neks:[],t:2+1.6*w.split(/[ ־]/).length}));
 LINES.forEach(([w,x])=>B.push({id:'LN:'+w,step:'line',show:w,say:x,parts:[],neks:[],t:2+1.6*w.split(' ').length}));
 [['m1',MEAN1],['m2',MEAN2],['m3',MEAN3],['m4',MEAN4]].forEach(([s,xs])=>xs.forEach(([w,x])=>B.push({id:s+':'+w,step:s,show:w,say:x,parts:[],neks:[]})));
 return B;
}

/* ================= THE BRAIN: every answer is a lesson and a check ================= */
const BOX = [0,1,2,4,7,14,30];
const HOLES = {
 EAR:{t:'Hearing sounds',means:'The gap is in hearing sounds, not in seeing letters. Even with no page, putting sounds together or pulling them apart is hard for him.',fix:'A few minutes a day of no-page sound games come first. Letters and words go better once his ear can do this.',tonight:'Say "b ... aw" and have him say the beat. Then "say baw without the b". Five of each, playfully.'},
 PART:{t:'One piece is missing',means:'He cannot read these beats because one letter or nekudah inside them is not solid yet. Blending is not the problem.',fix:'Practice that one piece alone until it is right and quick, then go back to beats.',tonight:'Point to it in the siddur 5 times on one page; he says its sound each time.'},
 TWIN:{t:'Look-alikes',means:'He knows both, but they are filed in the same drawer in his mind, so one keeps coming out for the other.',fix:'Teach them apart: say what to look for, practice the one he knows better alone, then the other alone. Only when both are solid, a short drill with just the two mixed.',tonight:'Say the "what to look for" line together. Then a row of 10 with only these two.'},
 BLEND:{t:'Putting the beat together',means:'He knows the letters and the nekudos, but he says the pieces instead of one beat ("b ... aw" instead of "baw").',fix:'Slide sound into sound, never by names: hold the first sound and slide into the nekudah: "mmm-aw, maw". Start with sounds you can hold: m, l, sh, s, n.',tonight:'Three beats. Slide your finger under each one as he stretches it and then says it fast.'},
 ORDER:{t:'Right to left',means:'He has the right sounds in the wrong order. Starting on the right is not automatic yet.',fix:'Finger under the first letter on the right before every word, sliding left as he reads.',tonight:'Before each word: "Finger on the start." Ten words.'},
 MEMORY:{t:'Remembering, not reading',means:'He reads words he knows by heart much better than new words. He is recognizing familiar words, not yet reading them.',fix:'Practice made-up words he cannot know by heart, one beat at a time.',tonight:'Cover a word with a card. Slide it off one beat at a time; he reads each beat before you show the next.'},
 GUESS:{t:'Guessing',means:'He reads the start of the word and guesses the rest.',fix:'Slow it down: every beat is read before the next one is uncovered. Praise reading every beat, not speed, until the guessing stops.',tonight:'The same uncovering card. When he guesses, ask: "Show me where you see that."'},
 FORGET:{t:'Gets it, then forgets it',means:'He learns it, but after a day or two away it is gone. It was learned, not yet overlearned.',fix:'Shorter gaps between reviews, two extra days of practice after he gets it right, and nothing new until the old things hold.',tonight:'Two minutes of yesterday\'s items before anything new.'},
 SLOW:{t:'Right, but slow',means:'He is right, but each one takes effort. Right-but-slow is where forgetting happens: it is not finished yet.',fix:'A one-minute race on these every day, with his number written down, until he is right and quick.',tonight:'One-minute race (in the Warm-up Garden). Write his number; beat it tomorrow.'},
 RULE:{t:'A reading rule',means:'This rule is not clear to him yet, so words that use it go wrong, even though the letters and nekudos are fine.',fix:'Teach the rule again with its card (I do), read a few words together (we do), then 5 words with only this rule (you do). It comes back every day until it is quick.',tonight:''},
 MEANING:{t:'Reads it, does not know what it means',means:'His reading is fine here; the gap is the meaning. This is a vocabulary gap, not a reading gap.',fix:'Small groups of 5 words: say each word with its meaning, quiz in mixed order, and point to the words in the tefillah he davens. They come back every day until they are quick.',tonight:'Five words from the brachah he says most. Say each with its meaning, then quiz him.'},
 ADULT:{t:'Worth a closer look',means:'He is slow across many steps, including the no-page sound tasks. That pattern is worth a reading specialist\'s look. It does not mean something is wrong; it means he may need this same work, more of it, with an expert.',fix:'Keep the daily practice going. Ask the school\'s reading specialist to see him, and check his vision and hearing.',tonight:'Nothing different: short, daily, ending on a win.'}
};
function Brain(S){
 S.items = S.items || {}; S.gapRight = S.gapRight||0; S.gapLost = S.gapLost||0;
 const BANK = buildBank(S), ITEM = Object.fromEntries(BANK.map(i=>[i.id,i]));
 const st = id => S.items[id] || (S.items[id] = {h:[],box:0,due:0,last:null});
 const tgt = i => (i.t||STEP[i.step].t)*1000;
 const recent = id => (S.items[id]?S.items[id].h.slice(-10):[]);
 function status(id){ const s=S.items[id]; if(!s||!s.h.length) return 'NEW'; const h=s.h.slice(-5), r=h.filter(x=>x.ok);
  if(r.length < Math.ceil(h.length*.8)) return 'LEARNING'; const ms=r.map(x=>x.ms).sort((a,b)=>a-b)[r.length>>1];
  if(ms>tgt(ITEM[id])) return 'RIGHT'; return s.box>=4?'KEPT':'FAST'; }
 const solid = id => ['FAST','KEPT'].includes(status(id)), shaky = id => ['NEW','LEARNING'].includes(status(id));
 function record(id,ok,code,ms,day,mode){
  const s=st(id), prev=s.h[s.h.length-1], gap=s.last==null?0:day-s.last;
  if(prev&&prev.ok&&gap>=2){S.gapRight++; if(!ok) S.gapLost++;}
  s.h.push({ok,ms,code:ok?null:(code||'WRONG'),day,mode}); if(s.h.length>30) s.h.shift(); s.last=day;
  const fast = ms<=tgt(ITEM[id]); s.box = !ok?1 : fast?Math.min(6,s.box+1) : Math.max(1,s.box);
  const d=BOX[s.box]; s.due = day + (S.forget?Math.ceil(d/2):d);
 }
 function holes(){
  const out=[], errs={}; const add=(type,where,ev,extra)=>out.push(Object.assign({type,where,ev},HOLES[type],extra||{}));
  BANK.forEach(i=>recent(i.id).forEach(h=>{ if(!h.ok)(errs[h.code]=errs[h.code]||[]).push(i.id); }));
  const tries=ids=>ids.reduce((n,id)=>n+recent(id).length,0), miss=ids=>ids.reduce((n,id)=>n+recent(id).filter(h=>!h.ok).length,0);
  // ear
  const eh=BANK.filter(i=>i.step==='ear').flatMap(i=>recent(i.id)); const ea=eh.length?eh.filter(h=>h.ok).length/eh.length:1;
  if(eh.length>=5 && ea<.7) add('EAR','no-page sound tasks','With no page at all, he got '+Math.round(ea*100)+'% of the sound tasks.');
  // twins
  Object.keys(errs).filter(c=>/^N?TWIN:/.test(c)).forEach(c=>{ const n=errs[c].length; const [a,b]=c.split(':')[1].split('|');
   const ids=BANK.filter(i=>i.parts.includes(a)||i.parts.includes(b)||i.neks.includes(a)||i.neks.includes(b)).map(i=>i.id);
   if(n<3 || n/miss(ids)<.25) return; const nek=c[0]==='N'; const row=(nek?NTW:TW).find(t=>key(t[0],t[1])===key(a,b));
   const nm=x=>nek?N[x].n+' '+syl('מ',x).show:L[x].n+' '+x;
   add('TWIN',nm(a)+'  and  '+nm(b),n+' times he read one as the other.',{cue:row&&row[2],a,b,nek}); });
  // parts, then blending
  const weak=new Set(); let bt=0,bm=0;
  BANK.filter(i=>i.step==='beat').forEach(i=>{ const h=recent(i.id); if(!h.length) return; const m=h.filter(x=>!x.ok&&!/TWIN/.test(x.code)).length;
   const lp='L:'+i.parts[0], np='N:'+i.neks[0];
   if(m&&S.items[lp]&&shaky(lp)) weak.add(lp); else if(m&&ITEM[np]&&S.items[np]&&shaky(np)) weak.add(np);
   else if(!shaky(lp)&&(!ITEM[np]||!shaky(np))){bt+=h.length;bm+=m;} });
  weak.forEach(p=>add('PART',ITEM[p].show+'  ('+ITEM[p].say+')','Beats with this piece go wrong, and the piece alone is not solid yet.',{item:p}));
  const blendCodes=(errs.BLEND||[]).length;
  if(!out.some(h=>h.type==='EAR') && (blendCodes>=3 || (bt>=8&&bm/bt>.3))) add('BLEND','letter + nekudah into one beat',(blendCodes>=3?blendCodes+' times he sounded out the pieces but could not put them together.':'Letters and nekudos are right, but '+Math.round(100*bm/bt)+'% of the beats went wrong.'));
  // reading or remembering
  const acc=a=>a.filter(h=>h.ok).length/a.length; const rh=BANK.filter(i=>i.real).flatMap(i=>recent(i.id)), mh=BANK.filter(i=>i.real===false).flatMap(i=>recent(i.id));
  if(rh.length>=6&&mh.length>=6&&acc(rh)-acc(mh)>=.3) add('MEMORY','siddur words vs. new words','Siddur words: '+Math.round(acc(rh)*100)+'% right. New made-up words of the same kind: '+Math.round(acc(mh)*100)+'%.');
  if((errs.GUESS||[]).length>=3) add('GUESS','longer words',errs.GUESS.length+' times he said a different word that starts the same.');
  if((errs.ORDER||[]).length>=2) add('ORDER','direction',errs.ORDER.length+' times the sounds came out in the wrong order.');
  if(S.gapRight>=8 && S.gapLost/S.gapRight>=.35) add('FORGET','after a day or two away',S.gapLost+' of '+S.gapRight+' things he had right were lost after 2+ days away.');
  // a reading rule that is not clear yet (over 2+ days, so not just a hard first day)
  STEPS.filter(sp=>sp.rule&&!sp.mean).forEach(sp=>{ const h=BANK.filter(i=>i.step===sp.id).flatMap(i=>recent(i.id)); const days=new Set(h.map(x=>x.day)).size;
   if(h.length>=8&&days>=2&&h.filter(x=>x.ok).length/h.length<.6) add('RULE',sp.name,'Only '+Math.round(100*h.filter(x=>x.ok).length/h.length)+'% right lately.',{cue:sp.rule,tonight:sp.tip,step:sp.id}); });
  // reads it, does not know what it means
  const mnh=BANK.filter(i=>STEP[i.step].mean).flatMap(i=>recent(i.id)), mm=mnh.filter(x=>x.code==='MEANING').length, mr=mnh.filter(x=>x.code==='READSLIP').length;
  if(mm>=3&&mm/Math.max(1,mnh.filter(x=>!x.ok).length)>=.5) add('MEANING','siddur words',mm+' times he read the word right but did not know what it means.');
  if(mr>=3) add('PART','reading inside the meaning steps',mr+' times he misread a word he was asked to translate. Reading comes first: those words go back into reading practice.');
  const slow=[]; STEPS.forEach(sp=>{ const h=BANK.filter(i=>i.step===sp.id).flatMap(i=>recent(i.id).slice(-5)); if(h.length<6) return; const r=h.filter(x=>x.ok);
   if(r.length/h.length<.85) return; const ms=r.map(x=>x.ms).sort((a,b)=>a-b)[r.length>>1]; if(ms>1.3*sp.t*1000) slow.push([sp,ms]); });
  slow.forEach(([sp,ms])=>add('SLOW',sp.name,'Right, but each one takes him about '+(ms/1000).toFixed(1)+' seconds (quick is under '+sp.t+').',{step:sp.id}));
  if(slow.length>=4 && (out.some(h=>h.type==='EAR')||out.some(h=>h.type==='FORGET'))) add('ADULT','speed across the board','Slow in '+slow.length+' steps, together with '+(out.some(h=>h.type==='EAR')?'trouble hearing sounds':'forgetting')+'.');
  const order=['EAR','PART','TWIN','BLEND','ORDER','MEMORY','GUESS','RULE','MEANING','FORGET','SLOW','ADULT'];
  return out.sort((a,b)=>order.indexOf(a.type)-order.indexOf(b.type));
 }
 function place(){ // after the checkup: a step he got fully right (2+ tried, mostly quick) counts as finished; it still comes back in review
  S.placed={}; STEPS.forEach(sp=>{ const tr=BANK.filter(i=>i.step===sp.id&&S.items[i.id]&&S.items[i.id].h.length);
   if(tr.length>=2&&tr.every(i=>S.items[i.id].h.every(h=>h.ok))&&tr.filter(i=>solid(i.id)).length/tr.length>=.75) S.placed[sp.id]=true; }); }
 const stepDone = id => (S.placed&&S.placed[id]) || (()=>{ const xs=BANK.filter(i=>i.step===id), tr=xs.filter(i=>S.items[i.id]); return tr.length>=Math.min(6,xs.length) && tr.filter(i=>sure(i.id)).length/tr.length>=.8; })();
 // everyone starts at Alef (HoS 2026-12-16): an item counts toward finishing a step only once he has read it right twice (the checkup, then a sure round), so a step is never finished by the checkup alone
 function sure(id){ return solid(id) && S.items[id].h.filter(h=>h.ok).length>=2; }
 const shuffle = a => a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
 function checkup(){ // short sections, bottom up; a section is skipped when the one under it was mostly wrong
  const by=s=>BANK.filter(i=>i.step===s);
  return [
   {name:'Letters',items:shuffle(by('let')).map(i=>i.id)},
   {name:'Nekudos',items:shuffle(by('nek')).map(i=>i.id)},
   {name:'Hearing sounds (no page)',items:by('ear').map(i=>i.id)},
   {name:'Letter + nekudah',need:['let','nek'],items:shuffle(by('beat').filter(i=>i.parts.some(p=>twinsOf(p).length)||['kometz','pasach','segol','tzeirei'].includes(i.neks[0]))).slice(0,12).map(i=>i.id)},
   {name:'Words',need:['beat'],items:shuffle([...by('two').slice(0,4),...by('closed').slice(0,4),...by('sheva').slice(0,4),...by('long').slice(0,3),...shuffle(by('siddur')).slice(0,8)]).map(i=>i.id)},
   {name:'Reading rules, siddur and chumash',need:['long','siddur'],items:[...['sheva2','vav','yud','quiet','chataf','dagesh','endpasach','katan'].map(s=>shuffle(by(s))[0]),...shuffle(by('phrase')).slice(0,2),by('line')[0],...shuffle(by('cword')).slice(0,2),by('pasuk')[0]].map(i=>i.id)},
   {name:'Meaning',need:['siddur'],items:[...shuffle(by('m1')).slice(0,6),...shuffle(by('m2')).slice(0,2),...shuffle(by('m3')).slice(0,2)].map(i=>i.id)}];
 }
 function sectionOk(steps){ return steps.every(s=>{ const h=BANK.filter(i=>i.step===s).flatMap(i=>recent(i.id)); return h.length && h.filter(x=>x.ok).length/h.length>=.55; }); }
 function plan(day){
  const out=[], push=(id,why,teach)=>out.push({id,why,teach});
  const H=holes(); S.forget=H.some(h=>h.type==='FORGET');
  const known=shuffle(BANK.filter(i=>solid(i.id)&&i.step!=='ear'));
  known.slice(0,3).forEach(i=>push(i.id,'Warm-up'));
  BANK.filter(i=>S.items[i.id]&&S.items[i.id].h.length&&S.items[i.id].due<=day).sort((a,b)=>S.items[a.id].due-S.items[b.id].due).slice(0,12).forEach(i=>push(i.id,'Review'));
  const top=H[0];
  if(top){ const why='Fixing: '+top.t;
   if(top.type==='TWIN'){ const ids=BANK.filter(i=>top.nek?(i.step==='nek'&&(i.neks[0]===top.a||i.neks[0]===top.b)):(i.step==='let'&&(i.show===top.a||i.show===top.b))).map(i=>i.id);
     push(ids[0],why,{both:ids,cue:top.cue}); for(let n=0;n<8;n++) push(pick(ids),why);
     shuffle(BANK.filter(i=>i.step==='beat'&&(top.nek?i.neks.some(k=>k===top.a||k===top.b):i.parts.some(p=>p===top.a||p===top.b)))).slice(0,4).forEach(i=>push(i.id,why)); }
   else if(top.type==='PART'){ push(top.item,why,{cue:'This is '+ITEM[top.item].say+'. Say it together 3 times, then he says it alone.'}); for(let n=0;n<5;n++) push(top.item,why); }
   else if(top.type==='RULE'){ const xs=shuffle(BANK.filter(i=>i.step===top.step)).slice(0,6); push(xs[0].id,why,{cue:top.cue}); xs.forEach(i=>push(i.id,why)); }
   else if(top.type==='MEANING'){ const xs=shuffle(BANK.filter(i=>STEP[i.step].mean&&S.items[i.id]&&!solid(i.id))).slice(0,5); if(xs.length){ push(xs[0].id,why,{both:xs.map(i=>i.id),cue:'Say each word with its meaning, together, twice. Then he does them alone, mixed.'}); xs.concat(shuffle(xs)).forEach(i=>push(i.id,why)); } }
   else if(top.type==='EAR'){ BANK.filter(i=>i.step==='ear').forEach(i=>push(i.id,why)); }
   else if(top.type==='BLEND'){ const b=BANK.filter(i=>i.step==='beat'&&['מ','ל','שׁ','ס','נ'].includes(i.parts[0])&&solid('N:'+i.neks[0]));
     const xs=shuffle(b.length?b:BANK.filter(i=>i.step==='beat'&&['מ','ל','שׁ','ס','נ'].includes(i.parts[0]))).slice(0,6);
     push(xs[0].id,why,{cue:'Slide, don\'t stop: hold the first sound and slide into the nekudah ("mmm-aw"), then say it fast ("maw"). Your finger slides under it, right to left.'}); xs.forEach(i=>push(i.id,why)); }
   else if(['MEMORY','GUESS','ORDER'].includes(top.type)){ const lvl=['two','closed','sheva','long'].find(s=>!stepDone(s))||'long';
     const xs=shuffle(BANK.filter(i=>i.step===lvl)).slice(0,6);
     push(xs[0].id,why,{cue:top.type==='ORDER'?'Finger on the first letter on the right before every word; slide left as he reads.':'Cover each word with a card or your hand. Slide it off one beat at a time; he reads each beat before you show the next.'}); xs.forEach(i=>push(i.id,why)); }
  }
  // new: from the lowest step not done yet; a look-alike waits until its partner is solid; nothing new while he is forgetting
  const maxNew = S.forget?0:(top&&top.type!=='SLOW'?1:3);
  const nextOf = list => { for(const sp of list){ if(stepDone(sp.id)) continue;   // the first step not finished; never skip ahead past it
    return BANK.filter(i=>i.step===sp.id&&status(i.id)==='NEW'&&!(sp.id==='let'&&twinsOf(i.show).some(t=>S.items['L:'+t.o]&&S.items['L:'+t.o].h.length&&!solid('L:'+t.o)))); } return []; };
  const reading=nextOf(STEPS.filter(sp=>sp.id!=='ear'&&!sp.mean)), meaning=stepDone('siddur')?nextOf(STEPS.filter(sp=>sp.mean)):[];
  const fresh=[...reading.slice(0,Math.max(1,maxNew-1)),...meaning.slice(0,1)].slice(0,Math.max(maxNew,0));
  fresh.forEach(i=>{ const sp=STEP[i.step], first=sp.rule&&!BANK.some(x=>x.step===sp.id&&S.items[x.id]&&S.items[x.id].h.length);
   push(i.id,'New: '+sp.name,{cue:first?'New rule. '+sp.rule+' Then: read it to him, read it together, and he reads it alone.':'Read it to him first. He reads it with you. Then he reads it alone.'}); push(i.id,'New'); push(i.id,'New'); });
  // learning-but-not-solid items from his current steps fill the session, then an easy last one
  shuffle(BANK.filter(i=>['LEARNING','RIGHT'].includes(status(i.id)))).slice(0,Math.max(0,24-out.length)).forEach(i=>push(i.id,'Practice'));
  if(known.length) push(known[known.length-1].id,'Last one: an easy win');
  return out;
 }
 function raceItems(){ const xs=BANK.filter(i=>i.step!=='ear'&&['RIGHT','FAST','KEPT'].includes(status(i.id))); const lead=xs.filter(i=>status(i.id)==='RIGHT');
  return shuffle(lead.length>=6?lead.concat(shuffle(xs).slice(0,6)):xs).slice(0,60).map(i=>i.id); }
 return {S,BANK,ITEM,status,record,holes,plan,checkup,sectionOk,raceItems,stepDone,place};
}

const API = {Brain, STEPS, STEP, HOLES, LET, NEK, N, L, twinsOf, ntwinsOf, key, syl};
if (typeof module !== "undefined" && module.exports) module.exports = API; else root.KriahBrain = API;
})(typeof self !== "undefined" ? self : this);
