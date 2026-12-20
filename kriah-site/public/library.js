/* Kriyah Kingdom: the library room's little books (LIB seat, 2026-12-16).
   Real words he can really read: a book opens only when every letter, nekudah and kind of word in it is one he
   already reads right (the same test as "Read a page"). They grow from one-beat words to real brachos and siddur lines.
   He reads aloud to a grown-up, who taps any word he slips on. Every word was checked letter by letter and nekudah by
   nekudah, with its Ashkenazi sound written for the grown-up (docs/kriah/LIBRARY-CHECK.md). Kodesh lines: for the rebbe.
   Works in the browser (window.KriahLibrary) and in Node (the tests). */
(function(root){
/* ---------- reading a word, mark by mark: which letters, nekudos and reading rules it needs ---------- */
const M = {sheva:'\u05B0', chs:'\u05B1', chp:'\u05B2', chk:'\u05B3', chirik:'\u05B4', tzeirei:'\u05B5', segol:'\u05B6', pasach:'\u05B7',
  kometz:'\u05B8', cholam:'\u05B9', cholam2:'\u05BA', kubutz:'\u05BB', dag:'\u05BC', shin:'\u05C1', sin:'\u05C2', katan:'\u05C7'};
const VOW = {'\u05B8':'kometz','\u05B7':'pasach','\u05B6':'segol','\u05B5':'tzeirei','\u05B4':'chirik','\u05B9':'cholam','\u05BB':'kubutz',
  '\u05B1':'chataf','\u05B2':'chataf','\u05B3':'chataf','\u05B0':'sheva','\u05C7':'katan'};
const SHORTV = ['pasach','segol','chirik','kubutz'], BGDKPT = 'בגדכפת', SOFIS = 'ךםןףץ';
const KATAN_WORDS = ['כָּל','בְּכָל','וּבְכָל','וּבְשָׁכְבְּךָ','חָכְמָה','וְחָכְמָה'];   // וּבְשָׁכְבְּךָ: "oo-v'shoch-b'chaw" (REVIEW 2026-12-17) // Kometz Katan words with no Sheva to show it (learned one by one)
// one cluster per letter: its base letter and its marks
function clusters(w){ const out=[]; for(const ch of w){ if(/[\u05D0-\u05EA]/.test(ch)) out.push({b:ch,m:''}); else if(/[\u05B0-\u05C7]/.test(ch)&&out.length) out[out.length-1].m+=ch; else if(ch!=='\u05F3'&&ch!=="'") throw new Error('Unknown mark in '+w+': U+'+ch.codePointAt(0).toString(16)); } return out; }
/* analyze(word) -> {letters:[...], neks:[...], needs:[step ids], beats}. When unsure it asks for MORE (a later step), never less. */
function analyze(w){
  if(w==='ה׳') return {letters:[], neks:[], needs:['siddur'], beats:0, name:true};
  const C=clusters(w), letters=[], neks=[], needs=new Set(); let beats=0, lastVow=null;
  const unknown = m => { const rest=m.replace(/[\u05B0-\u05BC\u05C1\u05C2\u05C7]/g,''); if(rest) throw new Error('Unknown mark in '+w); };
  C.forEach((c,i)=>{ unknown(c.m); if(c.skip) return;
    const v=[...c.m].map(x=>VOW[x]).filter(Boolean), dag=c.m.includes(M.dag), last=i===C.length-1, prev=C[i-1];
    let vow=v[0]||null;
    if(v.length>1) throw new Error('Two nekudos on one letter in '+w);
    if(c.b==='ש' && !c.m.includes(M.shin) && !c.m.includes(M.sin)) throw new Error('Shin with no dot in '+w);
    const prevBare = prev && !prev.v && !prev.quiet && !prev.vowel && !prev.m.includes(M.sheva);   // a letter waiting for its nekudah
    // Vav as a nekudah: וֹ says "o" and וּ says "oo" (they belong to the letter before)
    if(c.b==='ו' && vow==='cholam' && !dag && c.m.length===1 && prevBare){ prev.v='cholam'; c.vowel=true; neks.push('cholam'); needs.add('vav'); beats++; lastVow='cholam'; return; }
    if(c.b==='ו' && dag && !vow && (i===0 || prevBare)){ if(i>0) prev.v='shuruk'; else needs.add('vav'); c.vowel=true; neks.push('shuruk'); beats++; lastVow='shuruk'; return; }
    if(c.b==='ו' && (c.m.includes(M.cholam2) || vow==='cholam')){ vow='cholam'; needs.add('vav'); needs.add('line'); }   // the letter Vov saying "vo" (מִצְוֹת)
    if(c.b==='ו' && dag && !vow) throw new Error('Unclear Vav in '+w);
    // quiet helpers: Yud after a nekudah; Alef or Hei with nothing under them
    const nx=C[i+1], vavVowel = nx && nx.b==='ו' && (nx.m===M.dag || nx.m===M.cholam);         // יוּ, יוֹ: the Yud is a letter
    if(c.b==='י' && !vow && !dag && i>0 && !prevBare && !vavVowel){ c.quiet=true; needs.add('yud');
      if(!['chirik','tzeirei','segol'].includes(lastVow)) needs.add('phrase');              // "ai" as in חַי
      if(C[i+1] && C[i+1].b==='ו' && !C[i+1].m){ needs.add('line'); C[i+1].skip=true; } // ָיו says "awv"
      return; }
    if('אה'.includes(c.b) && !vow && !dag && i>0 && !vavVowel){ c.quiet=true; needs.add('quiet'); if(!last) needs.add('line'); letters.push(c.b); return; }
    if(c.b==='ה' && dag && last) needs.add('line');                                     // Mappik
    // the letter itself
    let id=c.b; if('בכפת'.includes(c.b)) id = dag ? c.b+M.dag : c.b;
    if(c.b==='כ' && !dag && i===0) needs.add('line');
    if(c.b==='ש') id = c.m.includes(M.shin) ? 'שׁ' : 'שׂ';
    letters.push(id);
    // a dot inside a letter that is not the first: it works twice, unless it is the plain dot after a quiet Sheva
    if(dag && i>0 && c.b!=='ה'){ const afterQuiet = BGDKPT.includes(c.b) && prev.m.includes(M.sheva);
      if(!afterQuiet) needs.add('dagesh'); else if(!prev.shevaQuiet) needs.add('line'); }
    // the nekudah under it
    if(vow==='sheva'){
      if(i===0) needs.add('sheva');
      else if(last){ if(c.b!=='ך') needs.add('line'); }
      else if(prev.m.includes(M.sheva)){ needs.add('sheva2'); needs.add('line'); }          // two Shevas in a row: the second is said
      else if(dag){ needs.add('dagesh'); needs.add('sheva2'); }
      else if(SHORTV.includes(lastVow)){ needs.add('sheva2'); c.shevaQuiet=true; }
      else { needs.add('sheva2'); needs.add('line'); if(lastVow==='kometz') needs.add('katan'); }
      lastVow='sheva'; return; }
    if(vow==='chataf' || vow==='katan'){ needs.add(vow); c.v=vow; beats++; lastVow=vow; return; }
    if(vow){ c.v=vow; neks.push(vow); beats++; lastVow=vow;
      if(last && vow==='pasach' && 'חע'.includes(c.b) && i>0) needs.add('endpasach');
      return; }
    lastVow=null; });
  C.forEach((c,i)=>{ if(!c.skip && !c.v && !c.vowel && !c.quiet && !c.m.includes(M.sheva) && i<C.length-1) throw new Error('A letter with no nekudah in '+w); });
  const lastC=[...C].reverse().find(c=>!c.skip);
  if(lastC && !lastC.v && !lastC.vowel && !lastC.quiet) needs.add('closed');
  if(KATAN_WORDS.includes(w)) needs.add('katan');
  if(beats>=2) needs.add('two'); if(beats>=3) needs.add('long');
  return {letters:[...new Set(letters)], neks:[...new Set(neks)], needs:[...needs], beats};
}

/* ---------- the books: [Hebrew line, sound of each word (one per word, spaces between), what it means] ---------- */
const BOOKS = [
 /* HEART (reading that matters, as soon as he can): the course reads with Kometz from lesson 1, so two books of real Kometz words
    open long before the others (which need Pasach, lesson 35, and Tzeirei, 41). Every word, sound and meaning is from the
    checked lists (course.js WORDS, ITEMS' real items); none written new here. */
 /* PART D MOVE (LADDER 2026-12-20): every word before Part D ends open, so the closed-word books wait for land 7. These two open the
    shelf early: only open words, every one from the checked lists (course-items.js). */
 {id:'open1', name:'He came, he ran', cover:'בָּא', lines:[
  ['מָה קָרָא','maw kaw-raw','What did he read?'],
  ['בָּא רָצָה','baw raw-tzaw','He came. He ran.'],
  ['קָנָה שָׁתָה','kaw-naw shaw-saw','He bought. He drank.'],
  ['בָּנָה עָשָׂה','baw-naw aw-saw','He built. He made.'],
  ['שָׁנָה יָפָה','shaw-naw yaw-faw','a nice year']]},
 {id:'open2', name:'Who came?', cover:'מִי', lines:[
  ['מִי בָּא','mee baw','Who came?'],
  ['מִי קָרָא','mee kaw-raw','Who read?'],
  ['זֶה לִי','zeh lee','This is for me.'],
  ['בֵּיצָה לִי','bay-tzaw lee','An egg for me.'],
  ['מִיטָה יָפָה','mee-taw yaw-faw','a nice bed'],
  ['סִירָה יָפָה','see-raw yaw-faw','a nice boat']]},
 {id:'kometz1', name:'First words', cover:'אָב', lines:[
  ['אָב דָּג יָד','awv dawg yawd','a father, a fish, a hand'],
  ['וָו זָז זָהָב','vawv zawz zaw-hawv','a hook, moves, gold'],
  ['אָדָם יָם חָכָם','aw-dawm yawm chaw-chawm','a person, the sea, wise']]},
 {id:'kometz2', name:'Kometz words', cover:'הָר', lines:[
  ['חָלָב לָבָן מָן','chaw-lawv law-vawn mawn','milk, white, the mon in the midbar'],
  ['עָף קָם דָּן','awf kawm dawn','it flies, got up, Dan (a shevet)'],
  ['הָר נָהָר רָם','hawr naw-hawr rawm','a mountain, a river, high'],
  ['בָּרָד מָר הָדָר','baw-rawd mawr haw-dawr','hail, bitter, beauty'],
  ['שָׁם שָׁר רָן','shawm shawr rawn','there, he sings, sings with joy'],
  ['בָּשָׂר מָשָׁל דָּר','baw-sawr maw-shawl dawr','meat, a mashal, lives'],
  ['חָתָן שָׁפָן תָּם','chaw-sawn shaw-fawn tawm','a chosson, a rock badger, whole and simple']]},
 /* MORE-READING (2026-12-18): little books where the shelf was empty: lesson 12 (Kometz, Alef to Yud), Ayin (23), Kuf (29), Pasach (36) and Chirik (39).
    Only words from the checked lists; each sentence is a noun and a word that fits it (a man's word with a man's word). */
 {id:'moves', name:'A fish moves', cover:'זָז', lines:[
  ['דָּג זָז','dawg zawz','A fish moves.'],
  ['אָח זָז','awch zawz','A brother moves.'],
  ['אָב זָז','awv zawz','A father moves.'],
  ['אָב אָח','awv awch','a father, a brother'],
  ['דָּג גָּג','dawg gawg','a fish, a roof'],
  ['וָו יָד','vawv yawd','a hook, a hand']]},
 {id:'clouds', name:'A cloud moves', cover:'גָּמָל', lines:[
  ['עָנָן זָז','aw-nawn zawz','A cloud moves.'],
  ['גָּמָל זָז','gaw-mawl zawz','A camel moves.'],
  ['אָדָם זָז','aw-dawm zawz','A person moves.'],
  ['מָן לָבָן','mawn law-vawn','The mon is white.'],
  ['אָח חָכָם','awch chaw-chawm','A wise brother.'],
  ['חָלָב דָּג יָם','chaw-lawv dawg yawm','milk, a fish, the sea']]},
 {id:'cloud', name:'A white cloud', cover:'עָנָן', lines:[
  ['עָנָן לָבָן','aw-nawn law-vawn','A white cloud.'],
  ['חָלָב לָבָן','chaw-lawv law-vawn','White milk.'],
  ['דָּג קָטָן','dawg kaw-tawn','A small fish.'],
  ['אָדָם חָזָק','aw-dawm chaw-zawk','A strong person.'],
  ['אָח קָטָן','awch kaw-tawn','A little brother.'],
  ['אָב חָכָם','awv chaw-chawm','A wise father.'],
  ['דָּבָר חָדָשׁ','daw-vawr chaw-dawsh','A new thing.'],
  ['נָחָשׁ קָטָן','naw-chawsh kaw-tawn','A small snake.']]},
 {id:'short', name:'Short words', cover:'דָּג', lines:[
  ['גַּן דָּג יָד','gan dawg yawd','garden, fish, hand'],
  ['נֵר עֵץ כַּף','nayr aytz kaf','candle, tree, spoon'],
  ['סַל יָם חַג','sal yawm chag','basket, sea, holiday'],
  ['לֵב בֵּן שֵׁם','layv bayn shaym','heart, son, name'],
  ['קַר חַם גַּם','kar cham gam','cold, hot, also'],
  ['אָב עַם רַק','awv am rak','father, nation, only'],
  ['דַּף פַּח חַד','daf pach chad','page, can, sharp'],
  ['טַל שַׁק כֵּן','tal shak kayn','dew, sack, yes']]},
 {id:'short2', name:'More short words', cover:'דֹּב', lines:[
  ['דֹּב צָב חֵץ','dov tzawv chaytz','bear, turtle, arrow'],
  ['חֹק חֹם קֹר','chok chom kor','a law, heat, cold'],
  ['נֵס פַּךְ תֹּף','nays pach tof','miracle, jug, drum'],
  ['שָׁם מָן עֵד','shawm mawn ayd','there, manna, witness'],
  ['שֵׁן אַף גַּב','shayn af gav','tooth, nose, back'],
  ['גַּל רַב חֵן','gal rav chayn','wave, rabbi, grace']]},
 {id:'smallgan', name:'A small garden', cover:'שַׁעַר', lines:[
  ['גַּן קָטָן','gan kaw-tawn','A small garden.'],
  ['שַׁעַר רָחָב','sha-ar raw-chawv','A wide gate.'],
  ['נַעַר חָכָם','na-ar chaw-chawm','A wise boy.'],
  ['גָּמָל חָזָק','gaw-mawl chaw-zawk','A strong camel.'],
  ['סַל חָדָשׁ','sal chaw-dawsh','A new basket.'],
  ['נָהָר רָחָב','naw-hawr raw-chawv','A wide river.'],
  ['נַעַר רָעָב','na-ar raw-awv','A hungry boy.'],
  ['יָם קַר','yawm kar','A cold sea.']]},
 {id:'city', name:'A pretty city', cover:'עִיר', lines:[
  ['עִיר יָפָה','eer yaw-faw','A pretty city.'],
  ['אִישׁ חָכָם','eesh chaw-chawm','A wise man.'],
  ['פִּיל חָזָק','peel chaw-zawk','A strong elephant.'],
  ['שִׁיר חָדָשׁ','sheer chaw-dawsh','A new song.'],
  ['בַּיִת לָבָן','ba-yis law-vawn','A white house.'],
  ['דִּירָה יָפָה','dee-raw yaw-faw','A pretty apartment.'],
  ['דָּוִד שָׁר','daw-vid shawr','Dovid sings.'],
  ['אִישׁ בָּא','eesh baw','A man came.']]},
 {id:'two', name:'Two beats', cover:'סֵפֶר', lines:[
  ['דָּבָר זָהָב לָבָן','daw-vawr zaw-hawv law-vawn','thing, gold, white'],
  ['חָלָב גָּמָל נָהָר','chaw-lawv gaw-mawl naw-hawr','milk, camel, river'],
  ['סֵפֶר יֶלֶד כֶּלֶב','say-fer ye-led ke-lev','book, boy, dog'],
  ['לֶחֶם כֶּסֶף דֶּגֶל','le-chem ke-sef de-gel','bread, money, flag'],
  ['שֶׁמֶשׁ גֶּשֶׁם שֶׁלֶג','she-mesh ge-shem she-leg','sun, rain, snow'],
  ['כָּתַב אָכַל שָׁמַר','kaw-sav aw-chal shaw-mar','wrote, ate, guarded'],
  ['מַיִם עָנָן חָתָן','ma-yim aw-nawn chaw-sawn','water, cloud, groom'],
  ['אֶרֶץ בֶּגֶד גֶּפֶן','e-retz be-ged ge-fen','land, clothing, vine']]},
 {id:'two2', name:'Crown and king', cover:'כֶּתֶר', lines:[
  ['כֶּתֶר מֶלֶךְ זָקֵן','ke-ser me-lech zaw-kayn','crown, king, old man'],
  ['בֹּקֶר עֶרֶב חֶדֶר','bo-ker e-rev che-der','morning, evening, cheder'],
  ['קָטָן חָכָם יָשָׁר','kaw-tawn chaw-chawm yaw-shawr','small, wise, honest'],
  ['דֶּרֶךְ קֶשֶׁת פֶּרַח','de-rech ke-shes pe-rach','road, rainbow, flower'],
  ['אֹהֶל כֹּהֵן חָמֵץ','o-hel ko-hayn chaw-maytz','tent, kohen, chametz'],
  ['עַיִן אֹזֶן זָנָב','a-yin o-zen zaw-nawv','eye, ear, tail']]},
 {id:'boy', name:'A boy ate bread', cover:'לֶחֶם', lines:[
  ['יֶלֶד אָכַל לֶחֶם','ye-led aw-chal le-chem','A boy ate bread.'],
  ['יֶלֶד לָקַח סֵפֶר','ye-led law-kach say-fer','A boy took a book.'],
  ['אָב כָּתַב סֵפֶר','awv kaw-sav say-fer','A father wrote a book.'],
  ['כֶּלֶב שָׁמַר בַּיִת','ke-lev shaw-mar ba-yis','A dog guarded a house.'],
  ['שֶׁלֶג לָבָן','she-leg law-vawn','White snow.'],
  ['חָלָב לָבָן','chaw-lawv law-vawn','White milk.'],
  ['עָנָן לָבָן','aw-nawn law-vawn','A white cloud.'],
  ['גֶּשֶׁם רַב','ge-shem rav','A lot of rain.']]},
 {id:'king', name:'A wise king', cover:'מֶלֶךְ', lines:[
  ['מֶלֶךְ חָכָם','me-lech chaw-chawm','A wise king.'],
  ['כֶּתֶר זָהָב','ke-ser zaw-hawv','A crown of gold.'],
  ['מֶלֶךְ הָלַךְ','me-lech haw-lach','A king walked.'],
  ['זָקֵן יָשַׁב','zaw-kayn yaw-shav','An old man sat.'],
  ['יֶלֶד קָטָן','ye-led kaw-tawn','A small boy.'],
  ['פֶּרַח לָבָן','pe-rach law-vawn','A white flower.'],
  ['כֹּהֵן זָקֵן','ko-hayn zaw-kayn','An old kohen.'],
  ['חֶדֶר קָטָן','che-der kaw-tawn','A small room.']]},
 {id:'garden', name:'In the garden', cover:'גַּן', lines:[
  ['יֶלֶד בְּגַן',"ye-led b'gan",'A boy in a garden.'],
  ['דָּג בְּמַיִם',"dawg b'ma-yim",'A fish in water.'],
  ['לֶחֶם וְדָג',"le-chem v'dawg",'Bread and fish.'],
  ['סֵפֶר לְיֶלֶד',"say-fer l'ye-led",'A book for a boy.'],
  ['זָהָב וְכֶסֶף',"zaw-hawv v'che-sef",'Gold and silver.'],
  ['גֶּשֶׁם וְשֶׁלֶג',"ge-shem v'she-leg",'Rain and snow.'],
  ['יָד בְּיָד',"yawd b'yawd",'Hand in hand.'],
  ['אָב וּבֵן','awv oo-vayn','A father and a son.']]},
 {id:'good', name:'A good day', cover:'טוֹב', lines:[
  ['יוֹם טוֹב','yom tov','A good day.'],
  ['אוֹר גָּדוֹל','or gaw-dol','A great light.'],
  ['סוּס גָּדוֹל','soos gaw-dol','A big horse.'],
  ['יֶלֶד טוֹב','ye-led tov','A good boy.'],
  ['לֶחֶם טוֹב','le-chem tov','Good bread.'],
  ['חוּט לָבָן','choot law-vawn','A white thread.'],
  ['שׁוּק גָּדוֹל','shook gaw-dol','A big market.'],
  ['דּוֹד טוֹב','dod tov','A good uncle.']]},
 {id:'home', name:'Around the house', cover:'בַּיִת', lines:[
  ['בֵּית סֵפֶר','bays say-fer','A school (a house of books).'],
  ['קִיר לָבָן','keer law-vawn','A white wall.'],
  ['סִיר חָלָב','seer chaw-lawv','A pot of milk.'],
  ['תִּיק כָּבֵד','teek kaw-vayd','A heavy bag.'],
  ['שִׁיר טוֹב','sheer tov','A good song.'],
  ['דִּירָה גְּדוֹלָה',"dee-raw g'do-law",'A big home.'],
  ['בֵּיצָה לְבָנָה',"bay-tzaw l'vaw-naw",'A white egg.'],
  ['שָׂדֶה יָפֶה','saw-deh yaw-feh','A pretty field.']]},
 {id:'palace', name:'In the palace', cover:'מִגְדָּל', lines:[
  ['מִגְדָּל גָּדוֹל','mig-dawl gaw-dol','A big tower.'],
  ['אַרְמוֹן מֶלֶךְ','ar-mon me-lech','A king\'s palace.'],
  ['שֻׁלְחָן אָרֹךְ','shool-chawn aw-roch','A long table.'],
  ['בַּקְבּוּק מַיִם','bak-book ma-yim','A bottle of water.'],
  ['מַחְבֶּרֶת לְבָנָה',"mach-be-res l'vaw-naw",'A white notebook.'],
  ['שִׂמְחָה גְּדוֹלָה',"sim-chaw g'do-law",'A great joy.'],
  ['מִשְׁפָּחָה טוֹבָה','mish-paw-chaw to-vaw','A good family.'],
  ['מִצְוָה גְּדוֹלָה',"mitz-vaw g'do-law",'A great mitzvah.']]},
 {id:'say', name:'Good words', cover:'תּוֹדָה', lines:[
  ['בֹּקֶר טוֹב','bo-ker tov','Good morning.'],
  ['עֶרֶב טוֹב','e-rev tov','Good evening.'],
  ['אֲנִי יֶלֶד','a-nee ye-led','I am a boy.'],
  ['תּוֹדָה רַבָּה','to-daw rab-baw','Thank you very much.'],
  ['מַזָּל טוֹב','maz-zawl tov','Mazal tov.'],
  ['שָׁנָה טוֹבָה',"shaw-naw to-vaw",'A good year.'],
  ['חַג שָׂמֵחַ','chag saw-may-ach','A happy Yom Tov.'],
  ['רְפוּאָה שְׁלֵמָה',"r'foo-aw sh'lay-maw",'A full recovery (get well).']]},
 {id:'many', name:'Many things', cover:'סְפָרִים', lines:[
  ['סְפָרִים יָפִים',"s'faw-reem yaw-feem",'Beautiful books.'],
  ['פְּרָחִים לְבָנִים',"p'raw-cheem l'vaw-neem",'White flowers.'],
  ['יְלָדִים טוֹבִים',"y'law-deem to-veem",'Good boys.'],
  ['מְלָכִים בָּאִים',"m'law-cheem baw-eem",'Kings are coming.'],
  ['יֵשׁ לִי שְׁנֵי סְפָרִים',"yaysh lee sh'nay s'faw-reem",'I have two books.'],
  ['שָׁם יֵשׁ פְּרָחִים',"shawm yaysh p'raw-cheem",'There are flowers there.'],
  ['גַּם לִי יֵשׁ בַּיִת','gam lee yaysh ba-yis','I have a house too.'],
  ['יְלָדִים שָׁרִים',"y'law-deem shaw-reem",'Boys are singing.']]},
 {id:'friends', name:'Good friends', cover:'חֲבֵרִים', lines:[
  ['אֲנִי שָׁר','a-nee shawr','I sing.'],
  ['אֲנַחְנוּ חֲבֵרִים','a-nach-noo cha-vay-reem','We are friends.'],
  ['חֲמוֹר עַל הָהָר','cha-mor al haw-hawr','A donkey on the mountain.'],
  ['אֲבָנִים עַל הָאֲדָמָה','a-vaw-neem al haw-a-daw-maw','Stones on the ground.'],
  ['יֵשׁ עֲנָנִים','yaysh a-naw-neem','There are clouds.'],
  ["דְּבַר אֱמֶת","d'var e-mes",'A true word.'],
  ['חֲלוֹם טוֹב','cha-lom tov','A good dream.'],
  ['אֲנִי אוֹהֵב לִלְמֹד','a-nee o-hayv lil-mod','I love to learn.']]},
 {id:'lion', name:'A big lion', cover:'אֲרִי', lines:[
  ['אֲרִי גָּדוֹל','a-ree gaw-dol','A big lion.'],
  ['חֲמוֹר חָזָק','cha-mor chaw-zawk','A strong donkey.'],
  ['אֲרוֹן גָּדוֹל','a-ron gaw-dol','A big aron.'],
  ['יָרֵחַ לָבָן','yaw-ray-ach law-vawn','A white moon.'],
  ['לוּחַ חָדָשׁ','loo-ach chaw-dawsh','A new board.'],
  ['שָׁבוּעַ טוֹב','shaw-voo-a tov','A good week.'],
  ['כֹּחַ גָּדוֹל','ko-ach gaw-dol','Great strength.'],
  ['מִדְבָּר גָּדוֹל','mid-bawr gaw-dol','A big midbar.']]},
 {id:'sukkah', name:'In the sukkah', cover:'סֻכָּה', lines:[
  ["אַבָּא וְסַבָּא","ab-baw v'sab-baw",'Father and Grandfather.'],
  ["חַלָּה לְשַׁבָּת","chal-law l'shab-baws",'Challah for Shabbos.'],
  ['סֻכָּה יָפָה','sook-kaw yaw-faw','A beautiful sukkah.'],
  ['אַבָּא בַּסֻּכָּה','ab-baw bas-sook-kaw','Father is in the sukkah.'],
  ["כִּסֵּא לְסַבָּא","kis-say l'sab-baw",'A chair for Grandfather.'],
  ["מַתָּנָה לְסַבָּא","mat-taw-naw l'sab-baw",'A gift for Grandfather.'],
  ['כַּדּוּר גָּדוֹל','kad-door gaw-dol','A big ball.'],
  ['הַגַּנָּן בַּגַּן','hag-gan-nawn bag-gan','The gardener is in the garden.']]},
 {id:'moon', name:'A happy boy', cover:'יָרֵחַ', lines:[
  ['יָרֵחַ גָּדוֹל','yaw-ray-ach gaw-dol','A big moon.'],
  ['תַּפּוּחַ טוֹב','tap-poo-ach tov','A good apple.'],
  ['רוּחַ קָרָה','roo-ach kaw-raw','A cold wind.'],
  ['אֲנִי שָׂמֵחַ','a-nee saw-may-ach','I am happy.'],
  ['יֶלֶד שָׂמֵחַ','ye-led saw-may-ach','A happy boy.'],
  ['הַשַּׁעַר פָּתוּחַ','hash-sha-ar paw-soo-ach','The gate is open.'],
  ['רֵיחַ טוֹב','ray-ach tov','A good smell.'],
  ['לוּחַ עַל הַקִּיר','loo-ach al hak-keer','A board on the wall.']]},
 {id:'every', name:'Every day', cover:'כָּל', lines:[
  ['כָּל יוֹם','kol yom','Every day.'],
  ['כָּל יֶלֶד','kol ye-led','Every child.'],
  ['חָכְמָה גְּדוֹלָה','choch-maw g\'do-law','Great wisdom.'],
  ['כֹּהֵן וְקָרְבָּן','ko-hayn v\'kor-bawn','A kohen and a korban.'],
  ['כָּל הַסְּפָרִים','kol has-s\'faw-reem','All the sefarim.'],
  ['כָּל הַמִּשְׁפָּחָה','kol ham-mish-paw-chaw','The whole family.'],
  ['תּוֹרָה וְחָכְמָה','to-raw v\'choch-maw','Torah and wisdom.']]},
 {id:'shabbos', name:'Shabbos table', cover:'נֵר', kodesh:true, lines:[
  ['שַׁבָּת שָׁלוֹם','shab-baws shaw-lom','Good Shabbos.'],
  ['נֵרוֹת שַׁבָּת','nay-ros shab-baws','Shabbos candles.'],
  ['כּוֹס יַיִן','kos ya-yin','A cup of wine.'],
  ['קִדּוּשׁ עַל הַיַּיִן','kid-doosh al hay-ya-yin','Kiddush on the wine.'],
  ['חַלָּה וְיַיִן',"chal-law v'ya-yin",'Challah and wine.'],
  ['דָּגִים וּבָשָׂר','daw-geem oo-vaw-sawr','Fish and meat.'],
  ['זְמִירוֹת',"z'mee-ros",'Zemiros (Shabbos songs).'],
  ['אַבָּא מְבָרֵךְ',"ab-baw m'vaw-raych",'Abba says the bracha.']]},
 {id:'brachos', name:'Brachos on food', cover:'פְּרִי', kodesh:true, needs:['phrase'], lines:[
  ['בָּרוּךְ אַתָּה ה׳ אֱלֹקֵינוּ מֶלֶךְ הָעוֹלָם','baw-rooch at-taw (Hashem) e-lo-kay-noo me-lech haw-o-lawm','Blessed are You, Hashem our G-d, King of the world,'],
  ['הַמּוֹצִיא לֶחֶם מִן הָאָרֶץ','ham-mo-tzee le-chem min haw-aw-retz','who brings bread out of the ground. (bread)'],
  ['בּוֹרֵא מִינֵי מְזוֹנוֹת',"bo-ray mee-nay m'zo-nos",'who creates kinds of food. (cake, crackers)'],
  ['בּוֹרֵא פְּרִי הַגָּפֶן',"bo-ray p'ree hag-gaw-fen",'who creates the fruit of the vine. (wine, grape juice)'],
  ['בּוֹרֵא פְּרִי הָעֵץ',"bo-ray p'ree haw-aytz",'who creates the fruit of the tree. (apple, orange)'],
  ['בּוֹרֵא פְּרִי הָאֲדָמָה',"bo-ray p'ree haw-a-daw-maw",'who creates the fruit of the ground. (potato, banana)'],
  ['שֶׁהַכֹּל נִהְיָה בִּדְבָרוֹ','she-hak-kol nih-yaw bid-vaw-ro','that everything came to be by His word. (water, candy)']]},
 {id:'morning', name:'In the morning', cover:'מוֹדֶה', kodesh:true, needs:['line'], lines:[
  ['מוֹדֶה אֲנִי לְפָנֶיךָ',"mo-deh a-nee l'faw-ne-chaw",'I thank You,'],
  ['מֶלֶךְ חַי וְקַיָּם',"me-lech chai v'kay-yawm",'living and lasting King,'],
  ['שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי בְּחֶמְלָה',"she-he-che-zar-taw bee nish-maw-see b'chem-law",'for giving my soul back to me with kindness;'],
  ['רַבָּה אֱמוּנָתֶךָ','rab-baw e-moo-naw-se-chaw','great is Your faithfulness.'],
  ['אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו',"a-sher kid-d'shaw-noo b'mitz-vo-sawv",'(Washing hands) who made us holy with His mitzvos'],
  ['וְצִוָּנוּ עַל נְטִילַת יָדָיִם',"v'tziv-vaw-noo al n'tee-las yaw-daw-yim",'and told us to wash our hands.'],
  ['שְׁמַע יִשְׂרָאֵל ה׳ אֱלֹקֵינוּ ה׳ אֶחָד',"sh'ma yis-raw-ayl (Hashem) e-lo-kay-noo (Hashem) e-chawd",'Hear, Yisrael: Hashem is our G-d, Hashem is One.'],
  ['בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד',"baw-rooch shaym k'vod mal-choo-so l'o-lawm vaw-ed",'Blessed is the Name of the glory of His kingdom forever and ever.']]},
 {id:'adon', name:'Adon Olam', cover:'אֲדוֹן עוֹלָם', kodesh:true, needs:['line'], lines:[
  ['אֲדוֹן עוֹלָם אֲשֶׁר מָלַךְ','a-don o-lawm a-sher maw-lach','Master of the world, Who reigned'],
  ["בְּטֶרֶם כָּל יְצִיר נִבְרָא","b'te-rem kol y'tzeer niv-raw",'before anything was created.'],
  ["לְעֵת נַעֲשָׂה בְחֶפְצוֹ כֹּל","l'ays na-a-saw v'chef-tzo kol",'When all was made by His will,'],
  ["אֲזַי מֶלֶךְ שְׁמוֹ נִקְרָא","a-zai me-lech sh'mo nik-raw",'then His Name was called King.'],
  ["וְאַחֲרֵי כִּכְלוֹת הַכֹּל","v'a-cha-ray kich-los hak-kol",'And after all is gone,'],
  ["לְבַדּוֹ יִמְלוֹךְ נוֹרָא","l'vad-do yim-loch no-raw",'He alone, awesome, will reign.'],
  ["וְהוּא הָיָה וְהוּא הֹוֶה","v'hoo haw-yaw v'hoo ho-veh",'He was, and He is,'],
  ["וְהוּא יִהְיֶה בְּתִפְאָרָה","v'hoo yih-yeh b'sif-aw-raw",'and He will be, in glory.']]},
 {id:'shachar', name:'Morning brachos', cover:'פּוֹקֵחַ עִוְרִים', kodesh:true, needs:['line'], lines:[
  ['בָּרוּךְ אַתָּה ה׳ אֱלֹקֵינוּ מֶלֶךְ הָעוֹלָם',"baw-rooch at-taw (Hashem) e-lo-kay-noo me-lech haw-o-lawm",'Blessed are You, Hashem our G-d, King of the world,'],
  ['שֶׁלֹּא עָשַׂנִי גּוֹי','shel-lo aw-sa-nee goy','Who did not make me a goy.'],
  ['שֶׁלֹּא עָשַׂנִי עָבֶד','shel-lo aw-sa-nee aw-ved','Who did not make me a servant.'],
  ['שֶׁלֹּא עָשַׂנִי אִשָּׁה','shel-lo aw-sa-nee ish-shaw','Who did not make me a woman.'],
  ['פּוֹקֵחַ עִוְרִים','po-kay-ach iv-reem','Who opens the eyes of the blind.'],
  ['מַלְבִּישׁ עֲרֻמִּים','mal-beesh a-room-meem','Who gives clothes to those who have none.'],
  ['מַתִּיר אֲסוּרִים','mat-teer a-soo-reem','Who sets free those who are tied up.'],
  ["זוֹקֵף כְּפוּפִים","zo-kayf k'foo-feem",'Who straightens those who are bent.'],
  ['רוֹקַע הָאָרֶץ עַל הַמָּיִם','ro-ka haw-aw-retz al ham-maw-yim','Who spreads the earth over the water.'],
  ['שֶׁעָשָׂה לִּי כָּל צָרְכִּי','she-aw-saw lee kol tzor-ki','Who gave me all I need.'],
  ['הַמֵּכִין מִצְעֲדֵי גָבֶר','ham-may-cheen mitz-a-day gaw-ver','Who makes ready the steps of a man.'],
  ['אוֹזֵר יִשְׂרָאֵל בִּגְבוּרָה','o-zayr yis-raw-ayl big-voo-raw','Who gives Yisrael strength.'],
  ["עוֹטֵר יִשְׂרָאֵל בְּתִפְאָרָה","o-tayr yis-raw-ayl b'sif-aw-raw",'Who crowns Yisrael with glory.'],
  ['הַנּוֹתֵן לַיָּעֵף כֹּחַ','han-no-sayn lay-yaw-ayf ko-ach','Who gives strength to the tired.']]},
 {id:'shema', name:'Shema: Veahavta', cover:'שְׁמַע', kodesh:true, needs:['line'], lines:[
  ['וְאָהַבְתָּ אֵת ה׳ אֱלֹקֶיךָ',"v'aw-hav-taw ays (Hashem) e-lo-ke-chaw",'Love Hashem, your G-d,'],
  ['בְּכָל לְבָבְךָ וּבְכָל נַפְשְׁךָ וּבְכָל מְאֹדֶךָ',"b'chol l'vawv-chaw oo-v'chol naf-sh'chaw oo-v'chol m'o-de-chaw",'with all your heart, all your soul and all you have.'],
  ['וְהָיוּ הַדְּבָרִים הָאֵלֶּה',"v'haw-yoo had-d'vaw-reem haw-ayl-leh",'These words'],
  ['אֲשֶׁר אָנֹכִי מְצַוְּךָ הַיּוֹם עַל לְבָבֶךָ',"a-sher aw-no-chee m'tzav-v'chaw hay-yom al l'vaw-ve-chaw",'that I command you today shall be on your heart.'],
  ['וְשִׁנַּנְתָּם לְבָנֶיךָ וְדִבַּרְתָּ בָּם',"v'shin-nan-tawm l'vaw-ne-chaw v'dib-bar-taw bawm",'Teach them to your children and speak of them'],
  ['בְּשִׁבְתְּךָ בְּבֵיתֶךָ וּבְלֶכְתְּךָ בַדֶּרֶךְ',"b'shiv-t'chaw b'vay-se-chaw oo-v'lech-t'chaw vad-de-rech",'when you sit at home and when you walk on the way,'],
  ['וּבְשָׁכְבְּךָ וּבְקוּמֶךָ',"oo-v'shoch-b'chaw oo-v'koo-me-chaw",'when you lie down and when you get up.'],
  ['וּקְשַׁרְתָּם לְאוֹת עַל יָדֶךָ',"oo-k'shar-tawm l'os al yaw-de-chaw",'Tie them as a sign on your hand,'],
  ['וְהָיוּ לְטֹטָפֹת בֵּין עֵינֶיךָ',"v'haw-yoo l'to-taw-fos bayn ay-ne-chaw",'and they shall be tefillin between your eyes.'],
  ['וּכְתַבְתָּם עַל מְזֻזוֹת בֵּיתֶךָ וּבִשְׁעָרֶיךָ',"oo-ch'sav-tawm al m'zoo-zos bay-se-chaw oo-vish-aw-re-chaw",'Write them on the mezuzos of your house and your gates.']]},
];
const PER_PAGE = 4, MIN_LINES = 6;
// what each line needs, worked out once
BOOKS.forEach((b,bi)=>{ b.n=bi+1; b.L=b.lines.map(([he,say,mean])=>{ const ws=he.split(' '), ss=say.split(' '), A=ws.map(analyze);
  return {he, say, mean, words:ws, sounds:ss, letters:[...new Set(A.flatMap(a=>a.letters))], neks:[...new Set(A.flatMap(a=>a.neks))],
    needs:[...new Set(A.flatMap(a=>a.needs).concat(b.needs||[]))]}; }); });

/* ---------- what he reads right now (the same test as "Read a page") ---------- */
const GOOD = ['RIGHT','FAST','KEPT'];
function known(K){
  const good=id=>GOOD.includes(K.status(id)), B=K.BANK;
  const L=new Set(B.filter(i=>i.step==='let'&&good(i.id)).map(i=>i.parts[0]||i.show));
  const N=new Set(B.filter(i=>i.step==='nek'&&good(i.id)).map(i=>i.neks[0]));
  const steps=new Set(B.filter(i=>good(i.id)).map(i=>i.step)); if(L.size&&N.size) steps.add('two');
  return {L,N,steps}; }
const canRead = (line,k) => line.letters.every(x=>k.L.has(x)) && line.neks.every(x=>k.N.has(x)) && line.needs.every(s=>k.steps.has(s));
/* THE ONE SYSTEM (PROOF L1, the move PROMPT seat 9 asks of LIB): a boy in the course opens books by what the course taught
   before today (KriahCourse.knownAfter), never by the old record. No course loaded (Node checks, old copies): the old way. */
/* THE ONE SYSTEM (REVIEW 2026-12-17): the course's can() reads a word by its letters, nekudos and rules. Two things it does not see, kept here:
   - a Kometz before a quiet Sheva (בְּכָל, וּבְשָׁכְבְּךָ, צָרְכִּי): the course's Kometz Katan list has only its own item words, so such a word
     waits for the Kometz Katan lesson (the Shema book opened one lesson early);
   - ה׳, the quiet Yud of ָיו and the books marked phrase/line (siddur lines): can() reads ה׳ as a plain Hei, so these wait until a
     Siddur Palace lesson (ph:) is behind him, as they waited for the siddur step on the old shelf. */
const LINE_NEEDS = ['siddur','line','phrase'];
function courseLines(C, at){ const p = C.SEQ.findIndex(s=>/^ph:/.test(s.id)); return p >= 0 && at-1 >= p; }
function courseLineReads(C, l, G, lines){
  return (lines || !l.needs.some(s=>LINE_NEEDS.includes(s))) && l.words.every(w=>w==='ה׳' ? lines : C.can(w,G) && (G.has('katan') || !analyze(w).needs.includes('katan'))); }
const shelfOf = (reads, S) => BOOKS.map(b=>{ const ok=b.L.filter(reads); return {b, lines:ok, open: ok.length>=Math.min(MIN_LINES,b.L.length) && ok.length*3>=b.L.length*2, done:S[b.id]||null}; });
// the shelf of a boy on course lesson `at` (lessons before it done)
function shelfAt(C, at, S){ const G=C.knownAfter(Math.max(0, at-1)), lines=courseLines(C, at); return shelfOf(l=>courseLineReads(C,l,G,lines), S||{}); }
// on the course the shelf stands in the order the books open, numbered 1, 2, 3 ... that way (SPINE 2026-12-18: at lesson 49 book 4 was
// locked between open books 3 and 5), worked out once a page (about 0.1 s); ties keep the old order
let ORDER = null;
function courseOrder(C){ if (ORDER && ORDER.C===C) return ORDER.at; const at = {};
  for (let k=1; k<=C.SEQ.length; k++) shelfAt(C, k).forEach(x=>{ if (x.open && at[x.b.id]==null) at[x.b.id]=k; });
  ORDER = {C, at}; return at; }
function shelf(K){ const C=root.KriahCourse, S=K.S.books||{};
  if (C && C.knownAfter && K.S && K.S.course){ const at = courseOrder(C), w = id => at[id]==null ? 1e9 : at[id];
    return shelfAt(C, C.at(K.S), S).sort((x,y)=>w(x.b.id)-w(y.b.id) || x.b.n-y.b.n).map((x,i)=>Object.assign(x, {n:i+1})); }
  const k=known(K); return shelfOf(l=>canRead(l,k), S); }
// the gold button: the first open book he has not yet read with no slip
const nextBook = xs => xs.find(x=>x.open && !(x.done && x.done.best===3)) || xs.find(x=>x.open) || null;

/* ---------- the screens (browser) ---------- */
function open(ctx){ // ctx: {app, K, name, esc, save, today, play, mixed, back}
  const {app,K,esc}=ctx, xs=shelf(K), nx=nextBook(xs);
  const cover=x=>`<button class="book ${x.open?'open':'locked'}${nx&&x.b.id===nx.b.id?' next':''}" data-book="${x.b.id}" ${x.open?'':'aria-disabled="true"'}>
     <span class="bcover" dir="rtl">${esc(x.b.cover)}</span><span class="bname">${x.n||x.b.n}. ${esc(x.b.name)}</span>
     <small>${x.open?(x.done?'&#9733;'.repeat(x.done.best)+' read '+x.done.reads+(x.done.reads===1?' time':' times'):'Ready'):'&#128274; Not yet'}</small></button>`;
  app.innerHTML=`<section class="panel library"><h2>The library</h2>
   <p class="muted">Little books ${ctx.name()} can really read. A book opens when his lessons have taught every letter, nekudah and kind of word in it.</p>
   <div class="row" style="justify-content:center">${nx?`<button class="gold" data-book="${nx.b.id}">Read: ${esc(nx.b.name)}</button>`:''}</div>
   ${nx?'':`<p>The first book opens once ${ctx.name()} has learned to read short words like <bdi dir="rtl" class="hx">${esc('דָּג')}</bdi> in his lessons. Keep going with today's lesson.</p>`}
   <div class="shelf">${xs.map(cover).join('')}</div>
   <div class="row"><button id="lmix">A mixed page</button><button id="lback">Back</button></div></section>`;
  app.querySelectorAll('[data-book]').forEach(el=>el.onclick=()=>{ const x=xs.find(y=>y.b.id===el.dataset.book);
    if(!x.open){ ctx.play('sfx-pop-1'); return; } read(ctx,x); });
  app.querySelector('#lmix').onclick=ctx.mixed; app.querySelector('#lback').onclick=ctx.back; }
function read(ctx,x){
  const {app,K,esc}=ctx, pages=[]; for(let i=0;i<x.lines.length;i+=PER_PAGE) pages.push(x.lines.slice(i,i+PER_PAGE));
  const slip=new Set(); let p=0, sounds=false;
  function page(){
    const last=p===pages.length-1;
    app.innerHTML=`<section class="panel readpage readbook"><h2>${esc(x.b.name)} <small class="muted">page ${p+1} of ${pages.length}</small></h2>
     <p class="muted">He reads the page out loud. Tap any word he slips on.</p>
     <div class="page" dir="rtl">${pages[p].map((l,li)=>`<p>${l.words.map((w,wi)=>{ const k=x.b.L.indexOf(l)+':'+wi;
        return `<button class="pw${slip.has(k)?' slip':''}" data-k="${k}">${esc(w)}</button>`; }).join(' ')}</p>${sounds?`<p class="sayline" dir="ltr">${esc(l.sounds.join('  '))} <i>(${esc(l.mean)})</i></p>`:''}`).join('')}</div>
     <div class="row"><button class="gold" id="bnext">${last?'He read it all':'Next page'}</button><button id="bsay">${sounds?'Hide the sounds':'How it sounds'}</button><button id="bback">Back</button></div></section>`;
    app.querySelectorAll('.pw').forEach(b=>b.onclick=()=>{ const k=b.dataset.k; slip.has(k)?slip.delete(k):slip.add(k); b.classList.toggle('slip',slip.has(k)); ctx.play('sfx-pop-1'); });
    app.querySelector('#bsay').onclick=()=>{ sounds=!sounds; page(); };
    app.querySelector('#bback').onclick=()=>open(ctx);
    app.querySelector('#bnext').onclick=()=>{ if(!last){ p++; page(); if(root.scrollTo) root.scrollTo(0,0); return; } finish(); }; }
  function finish(){
    const day=ctx.today(), total=x.lines.reduce((n,l)=>n+l.words.length,0), words=[...slip].map(k=>{ const [li,wi]=k.split(':').map(Number); return x.b.L[li].words[wi]; });
    // a slipped word that is also a practice item comes back in practice
    words.forEach(w=>{ const it=K.BANK.find(i=>i.show===w && ['siddur','m1','katan'].includes(i.step)); if(it) K.record(it.id,false,'WRONG',null,day,'book'); });
    const S=K.S.books=K.S.books||{}, stars=!slip.size?3:slip.size<=2?2:1, d=S[x.b.id]||{reads:0,best:0};
    S[x.b.id]={reads:d.reads+1, best:Math.max(d.best,stars), day, slips:words.slice(0,20)}; ctx.save();
    ctx.play(stars===3?'sfx-fanfare-1':'sfx-star-'+stars);
    app.innerHTML=`<section class="panel reward"><div class="stars">${[1,2,3].map(k=>`<span class="${k<=stars?'on':''}">&#9733;</span>`).join('')}</div>
     <h2>${ctx.name()} read a whole book: ${total} words!</h2>
     <ul class="won"><li>${total-slip.size} read with no slip.</li>
     ${slip.size?`<li>Read these with him again tomorrow: <bdi dir="rtl" class="hx">${words.map(esc).join('  ')}</bdi></li>`:''}</ul>
     <div class="row"><button class="gold" id="bshelf">Back to the library</button></div></section>`;
    app.querySelector('#bshelf').onclick=()=>open(ctx); }
  page(); }

const API = {analyze, clusters, shelfAt, courseLines, BOOKS, KATAN_WORDS, known, canRead, shelf, nextBook, open, MIN_LINES};
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.KriahLibrary = API;
})(typeof self !== 'undefined' ? self : this);
