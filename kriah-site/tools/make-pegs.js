/* Makes public/pegs.js: a memory peg for every letter and nekudah, with a picture built into the
   letter's own shape (research: docs/kriah/reports/Hebrew letter and nekudah pegs.md).
   The letter outlines come from Noto Serif Hebrew (SIL Open Font License), so each picture carries
   its own letter and lines up on every device. The picture parts (class "deco") fade as he learns.
   Run:  node kriah-site/tools/make-pegs.js <path to NotoSerifHebrew-500 .ttf>   (needs: npm i opentype.js@1)
   Every peg marked "proposed" is new and needs a rebbe's check; "published" means the idea is from a
   source in the report, reworded and redrawn here. */
const fs = require('fs'), path = require('path'), opentype = require('opentype.js');
const font = opentype.loadSync(process.argv[2]);
const r = n => Math.round(n*10)/10;
function glyph(ch, size=150, cx=100, base=150){
  const g = font.charToGlyph(ch), s = size/font.unitsPerEm, x = cx - g.advanceWidth*s/2;
  return g.getPath(x, base, size).toPathData(1);
}
/* small drawing helpers */
const ball = (x,y,rad,c) => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${c}"/><circle cx="${r(x-rad*.35)}" cy="${r(y-rad*.35)}" r="${r(rad*.3)}" fill="#fff" opacity=".7"/>`;
const puff = (x,y,dir=-1) => [0,1,2].map(i=>`<path d="M${x} ${y+i*10} q ${dir*10} -6 ${dir*20} 0 t ${dir*20} 0" stroke="#5bb8e8" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="${1-i*.2}"/>`).join('');
const roof = `<polygon points="54,52 100,16 146,52" fill="#c8553d"/><rect x="118" y="22" width="10" height="20" fill="#8b3a2b"/>`;
const egg = (x,y,s=1) => `<ellipse cx="${x}" cy="${y}" rx="${7*s}" ry="${9*s}" fill="#fffaf0" stroke="#c9a96b" stroke-width="1.5"/>`;
const mouth = (tall) => tall ? `<ellipse cx="176" cy="60" rx="11" ry="17" fill="#c0392b"/><ellipse cx="176" cy="66" rx="6" ry="7" fill="#e57373"/>`
                            : `<ellipse cx="176" cy="60" rx="18" ry="8" fill="#c0392b"/><ellipse cx="176" cy="63" rx="10" ry="3.5" fill="#e57373"/>`;

/* letters: [char shown, base char for the outline, name, sound, peg line, how to say it, status, back art, front art] */
const L = [
 ['א','א','Alef','quiet','Alef. Quiet. Shh!','Point to the hand. "Alef is quiet. The nekudah does the talking."','published idea, redrawn',
   '', `<circle cx="150" cy="40" r="14" fill="#ffd9b3"/><rect x="138" y="40" width="24" height="9" rx="4" fill="#e0a370"/>`],
 ['בּ','ב','Beis','b','Beis. Ball inside. b!','Touch the ball. "Beis. Ball. b, b, b." He says it 3 times.','proposed (from the published "Beis has a bellybutton")',
   roof, ball(99,108,11,'#f08c2c')],
 ['ב','ב','Veis','v','Veis. No ball. v!','"Veis. No ball. Wind: vvv." He blows like the wind.','proposed (published: "vacant")',
   roof, puff(60,92)],
 ['ג','ג','Gimmel','g','Gimmel. Gelt. g!','Point to the foot. "Gimmel runs to give gelt. g!" (Shabbos 104a)','published idea (Shabbos 104a)',
   '', ball(56,146,10,'#e6b422')+`<path d="M70 132 l-8 -4 M70 140 l-10 0" stroke="#999" stroke-width="3" stroke-linecap="round"/>`],
 ['ד','ד','Daled','d','Daled. Door. d!','Trace the roof past the post. "Daled. Door. d!"','published',
   `<rect x="70" y="64" width="46" height="86" rx="3" fill="#d9a066"/><circle cx="78" cy="110" r="4" fill="#7a4a1c"/>`, ''],
 ['ה','ה','Hei','h','Hei. Hole on top. h!','Point to the gap on top. "Hei. Hole. hhh." He breathes out on his hand.','published',
   '', puff(64,66)],
 ['ו','ו','Vov','v','Vov. Vine. v!','"Vov. Vine. v!" His finger climbs up the pole.','published',
   '', `<path d="M118 148 C 78 132, 122 112, 84 96 S 120 70, 86 56" stroke="#3c9a4c" stroke-width="5" fill="none" stroke-linecap="round"/>`+[[116,140],[88,104],[114,80],[90,62]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" fill="#57b85c" transform="rotate(-30 ${x} ${y})"/>`).join('')],
 ['ז','ז','Zayin','z','Zayin. Zipper. z!','"Zayin. Zipper. z!" Zip your finger down the Zayin.','published',
   '', [62,78,94,110,126,142].map(y=>`<line x1="88" y1="${y}" x2="112" y2="${y}" stroke="#9aa5b1" stroke-width="3" stroke-linecap="round"/>`).join('')+`<rect x="112" y="46" width="12" height="22" rx="4" fill="#e6b422"/>`],
 ['ח','ח','Ches','ch','Ches. Chuppah. ch!','"Ches. Chuppah. ch." The sound scratches in the throat.','published (canopy only)',
   `<path d="M56 52 q 9 12 18 0 q 9 12 18 0 q 9 12 18 0 q 9 12 18 0 q 9 12 18 0" fill="#7fb3e0" stroke="#4a86c0" stroke-width="2"/>`, ''],
 ['ט','ט','Tes','t','Tes. Tallis bag. t!','"Tes. Tallis bag. t!" Show the opening on top.','proposed',
   `<path d="M66 80 Q 64 146 100 146 Q 136 146 134 80 Z" fill="#cfe3f7"/>`+[96,108,120].map(y=>`<line x1="70" y1="${y}" x2="130" y2="${y}" stroke="#3a6ea5" stroke-width="3"/>`).join(''), ''],
 ['י','י','Yud','y','Yud. Yad. y!','"Yud. Yad. y!" Yud is the smallest letter. It floats high.','published',
   '', `<path d="M99 110 L 86 176" stroke="#9aa5b1" stroke-width="5" stroke-linecap="round"/><circle cx="85" cy="180" r="5" fill="#9aa5b1"/>`],
 ['כּ','כ','Kaf','k','Kaf. Candy inside. k!','Touch the candy. "Kaf. Candy. k!"','published',
   '', `<rect x="89" y="98" width="20" height="16" rx="7" fill="#e74c3c"/><rect x="93" y="101" width="6" height="4" rx="2" fill="#fff" opacity=".7"/>`],
 ['כ','כ','Chaf','ch','Chaf. No candy. ch!','"Chaf. No candy. ch." The sound scratches in the throat.','published',
   '', `<rect x="89" y="98" width="20" height="16" rx="7" fill="none" stroke="#e74c3c" stroke-width="2.5" stroke-dasharray="4 4"/>`],
 ['ך','ך','Chaf sofis','ch','Chaf at the end. Long leg. ch!','"Chaf sofis. ch. His leg goes down below the line."','proposed',
   `<line x1="40" y1="186" x2="160" y2="186" stroke="#c9a96b" stroke-width="4"/>`, `<path d="M150 120 v40 m-8 -9 l8 9 l8 -9" stroke="#e67e22" stroke-width="4" fill="none" stroke-linecap="round"/>`],
 ['ל','ל','Lamed','l','Lamed. Lulav. l!','"Lamed. Lulav. l!" Point up to the top.','proposed (published: "goes above the line")',
   '', [[-28,0],[-12,-6],[8,-8],[22,-2]].map(([dx,a])=>`<path d="M72 54 q ${dx/2} -20 ${dx} -34" stroke="#3c9a4c" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')],
 ['מ','מ','Mem','m','Mem. Mayim. m!','"Mem. Mountain. Mayim. mmm."','published',
   `<path d="M66 148 L 100 70 L 134 148 Z" fill="#b5d3a7"/>`, `<path d="M62 146 q -10 4 -20 0 q -10 -4 -20 0" stroke="#3b8ed8" stroke-width="4" fill="none"/><circle cx="34" cy="156" r="3" fill="#3b8ed8"/>`],
 ['ם','ם','Mem sofis','m','Mem at the end. A box. m!','"Mem sofis. Closed box. m." The gate shuts at the end of the word.','published idea (Shabbos 104a), box proposed',
   `<rect x="72" y="62" width="54" height="80" fill="#f3e2b8"/>`+[[86,82],[110,82],[86,104],[110,104],[86,126],[110,126],[98,93],[98,115]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#b08a4a"/>`).join(''), ''],
 ['נ','נ','Nun','n','Nun. Nail. n!','"Nun. Nail. n!"','proposed (Shabbos 104a: the bent Nun)',
   '', `<ellipse cx="100" cy="50" rx="22" ry="6" fill="#9aa5b1"/>`],
 ['ן','ן','Nun sofis','n','Nun at the end. Long nail. n!','"Nun sofis. Straight nail. n." It goes below the line.','proposed (Shabbos 104a)',
   '', `<rect x="84" y="22" width="34" height="14" rx="3" fill="#7f8c8d"/><rect x="98" y="2" width="7" height="22" fill="#a0703c"/>`],
 ['ס','ס','Samech','s','Samech. Sun. s!','"Samech. Sun. sss!"','proposed (published: "circular")',
   `<circle cx="100" cy="102" r="30" fill="#ffd54a"/>`+[0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return `<line x1="${r(100+c*52)}" y1="${r(102+s*52)}" x2="${r(100+c*64)}" y2="${r(102+s*64)}" stroke="#f5b800" stroke-width="5" stroke-linecap="round"/>`;}).join(''), ''],
 ['ע','ע','Ayin','quiet','Ayin. Eyes. Quiet.','"Ayin. Eyes. Quiet." The nekudah does the talking.','proposed',
   '', [[72,50],[128,50]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#123" stroke-width="2"/><circle cx="${x}" cy="${y-2}" r="5" fill="#123"/>`).join('')],
 ['פּ','פ','Pei','p','Pei. Penny inside. p!','Touch the penny. "Pei. Penny. p!"','published (penny)',
   '', ball(94,100,10,'#c87533')],
 ['פ','פ','Fei','f','Fei. No penny. f!','"Fei. No penny. fff." He blows on his hand.','published idea, reworded',
   '', puff(58,82)],
 ['ף','ף','Fei sofis','f','Fei at the end. Long leg. f!','"Fei sofis. f. It goes below the line."','published idea (Shabbos 104a)',
   '', puff(52,72)+`<path d="M150 130 v34 m-8 -9 l8 9 l8 -9" stroke="#e67e22" stroke-width="4" fill="none" stroke-linecap="round"/>`],
 ['צ','צ','Tzadik','tz','Tzadik. Tzedakah. tz!','"Tzadik. Tzedakah box. tz!" Drop a coin in.','published',
   `<rect x="56" y="58" width="88" height="94" rx="8" fill="#cfe3f7"/><rect x="84" y="50" width="32" height="8" rx="3" fill="#3a6ea5"/>`, ball(100,36,9,'#e6b422')],
 ['ץ','ץ','Tzadik sofis','tz','Tzadik at the end. Stands tall. tz!','"Tzadik sofis. Standing straight. tz." (Shabbos 104a)','published idea (Shabbos 104a)',
   '', `<path d="M60 66 v118" stroke="#f1c40f" stroke-width="4" stroke-dasharray="6 6"/>`],
 ['ק','ק','Kuf','k','Kuf. Cane. k!','"Kuf. Cane. k!" The cane goes below the line.','published',
   '', `<path d="M74 186 V 116 q 0 -12 12 -12" stroke="#8b5a2b" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>`],
 ['ר','ר','Reish','r','Reish. Round corner. r!','"Reish. Round. r!" Feel the round corner. No roof sticks out.','published',
   '', `<path d="M104 54 Q 128 54 128 80" stroke="#f1c40f" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`],
 ['שׁ','ש','Shin','sh','Shin. Dot on the right. sh!','"Shin. The sun shines on the right. sh!"','published',
   '', ball(146,40,10,'#ffcc33')+[0,60,120,180,240,300].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return `<line x1="${r(146+c*14)}" y1="${r(40+s*14)}" x2="${r(146+c*20)}" y2="${r(40+s*20)}" stroke="#f5b800" stroke-width="3" stroke-linecap="round"/>`;}).join('')],
 ['שׂ','ש','Sin','s','Sin. Dot on the left. s!','"Sin. Snake on the left. sss!"','proposed (published: "a sin is never right")',
   '', ball(54,40,9,'#3c9a4c')+`<path d="M44 40 q -8 6 -16 0 q -8 -6 -16 0" stroke="#3c9a4c" stroke-width="5" fill="none" stroke-linecap="round"/>`],
 ['תּ','ת','Tuf','t','Tuf. Dot inside. t!','Touch the dot. "Tuf. Dot. t!"','proposed',
   '', ball(100,108,9,'#e74c3c')],
 ['ת','ת','Suf','s','Suf. No dot. s!','"Suf. No dot. sss."','proposed (no Ashkenazi peg is published)',
   '', `<circle cx="100" cy="108" r="9" fill="none" stroke="#e74c3c" stroke-width="2.5" stroke-dasharray="4 4"/>`],
];

/* nekudos under Mem: [key, name, sound, peg, how, status, art] (the dots are drawn by us, as the peg) */
const NK = [
 ['kometz','Kometz','aw','Kometz. Little T. aw!','Point to the little T. Open your mouth tall and say it together: "Kometz, aw!" He says it 3 times.','published (mouth cue)',
   `<rect x="80" y="170" width="40" height="7" rx="2" fill="#123"/><rect x="96" y="170" width="8" height="24" rx="2" fill="#123"/>`+mouth(true)],
 ['pasach','Pasach','ah','Pasach. Flat line. ah!','Point to the flat line. Open your mouth wide and say it together: "Pasach, ah!" He says it 3 times.','published (mouth cue)',
   `<rect x="78" y="172" width="44" height="7" rx="2" fill="#123"/>`+mouth(false)],
 ['tzeirei','Tzeirei','ay','Tzeirei. Two eggs. ay!','Point to the two eggs side by side. Say it together: "Tzeirei, ay!" He says it 3 times.','proposed',
   egg(84,180,1.3)+egg(116,180,1.3)],
 ['segol','Segol','eh','Segol. Three eggs. eh!','Point to the three eggs. Say it together: "Segol, eh!" He says it 3 times.','published (eggs)',
   `<path d="M70 184 q 30 22 60 0" fill="#a0703c"/>`+egg(86,170,.9)+egg(114,170,.9)+egg(100,188,.9)],
 ['chirik','Chirik','ee','Chirik. One pea. ee!','Point to the one dot under the letter. Say it together: "Chirik, ee!" He says it 3 times.','published',
   ball(100,178,8,'#6abf4b')],
 ['cholam','Cholam','o','Cholam. Ball up high. oh!','Point to the dot up high. Say it together: "Cholam, o!" (Say it the way your rebbe says it.) He says it 3 times.','published (ball over the head)',
   ball(56,38,9,'#f08c2c')+`<path d="M78 60 q -6 -24 -16 -22" stroke="#f08c2c" stroke-width="3" stroke-dasharray="4 4" fill="none"/>`],
 ['kubutz','Kubutz','oo','Kubutz. Down the slide. oo!','Slide your finger down the three dots. Say it together: "Kubutz, oo!" He says it 3 times.','published (rolling down)',
   `<line x1="70" y1="162" x2="134" y2="196" stroke="#c9a96b" stroke-width="4"/>`+ball(80,160,6,'#e74c3c')+ball(100,171,6,'#e74c3c')+ball(120,182,6,'#e74c3c')],
 ['shuruk','Shuruk','oo','Shuruk. Ball in the Vov. oo!','Point to the dot inside the Vov. Say it together: "Shuruk, oo!" He says it 3 times.','published',
   ''],
 ['sheva','Sheva','quiet or a quick e','Sheva. Two dots. Shh!','"Sheva says shh." At the start of a word it says a quick "e".','proposed',
   ball(100,168,6,'#123')+ball(100,186,6,'#123')+`<polygon points="150,165 160,160 170,165 170,177 160,182 150,177" fill="#e74c3c"/>`],
];

/* The school's Aleph-Beis poster (shared library, abp-*): each letter is made of a real thing whose Hebrew word has
   that letter's sound. When a letter has one, it is the picture; the plain letter shows through as he learns it.
   [file, the word as the boy says it] */
const POSTER = {
 'א':['abp-01-aleph','Avatiach'],'בּ':['abp-02-beis','Balonim'],'ב':['abp-02b-veis','Kochav'],'ג':['abp-03-gimmel','Gevinah'],
 'ד':['abp-04-dalet','Deles'],'ה':['abp-05-hei','Havdalah'],'ו':['abp-06-vov','Vered'],'ז':['abp-07-zayin','Zayis'],
 'ח':['abp-08-ches','Challah'],'ט':['abp-09-tes','Tallis'],'י':['abp-10-yud','Yad'],'כּ':['abp-11-kaf','Kesser'],
 'כ':['abp-11b-chaf','Mechonis'],'ך':['abp-11c-chaf-sofit','Melech'],'ל':['abp-12-lamed','Lulav'],'מ':['abp-13-mem','Matzah'],
 'ם':['abp-13b-mem-sofit','Yam'],'נ':['abp-14-nun','Ner'],'ן':['abp-14b-nun-sofit','Balon'],'ס':['abp-15-samech','Sufganiyah'],
 'ע':['abp-16-ayin','Ugah'],'פּ':['abp-17-pei','Perach'],'פ':['abp-17a-fei','Sefer'],'ף':['abp-17b-fei-sofit','Tof'],
 'צ':['abp-18-tzadi','Tzitzis'],'ץ':['abp-18b-tzadi-sofit','Mitz'],'ק':['abp-19-kuf','Kof'],'ר':['abp-20-reish','Rimon'],
 'שׁ':['abp-21-shin','Shofar'],'שׂ':['abp-21b-sin','Smichah'],'תּ':['abp-22-tav','Torah'],'ת':['abp-22b-sav','Shabbos']};
/* the dagesh and the Shin/Sin dot on the plain letter the picture washes out to (PICTURES-TRUE 2026-12-18: without them a learned
   Beis showed as Veis, Shin as Sin); where Noto Serif Hebrew itself puts the mark at this size (measured in a browser) */
const MARK = {'בּ':[94.8,104.9], 'כּ':[96.7,104.9], 'פּ':[111.1,105], 'תּ':[102.8,104.9], 'שׁ':[139.5,43], 'שׂ':[70.3,43]};
const photoOf = (base, file, ch) => { const m = MARK[ch], g = m ? `<g class="glyph ghost"><path d="${base}"/><circle cx="${m[0]}" cy="${m[1]}" r="6.3"/></g>` : `<path class="glyph ghost" d="${base}"/>`;
  return `<svg viewBox="0 0 200 200" class="pegart photo" role="img"><image href="art/${file}.webp" x="0" y="0" width="200" height="200"/><rect class="veil" width="200" height="200"/>${g}</svg>`; };
const svgOf = (base, back, front, extra='', vb='0 0 200 205') =>
  `<svg viewBox="${vb}" class="pegart" role="img"><g class="deco">${back}</g><path class="glyph" d="${base}"/>${extra}<g class="deco">${front}</g></svg>`;
const out = {letters:{}, neks:{}};
for (const [ch, b, name, sound, line, how, src, back, front] of L) {
  const P = POSTER[ch];
  if (!P) { out.letters[ch] = {name, sound, line, how, src, svg: svgOf(glyph(b), back, front)}; continue; }
  const [file, word] = P, quiet = sound === 'quiet', end = / sofis$/.test(name), nm = end ? name.replace(' sofis',' at the end') : name;
  out.letters[ch] = {name, sound, word, pic: file, heb: [ch], src: 'the school Aleph-Beis poster (shared art library)',
    line: `${nm}. ${word}. ${quiet ? 'Quiet!' : sound + '!'}`,
    how: `Point to the picture. "${nm}. ${word}. ${quiet ? 'Quiet.' : sound + '!'}" He says it 3 times.`,
    svg: photoOf(glyph(b, 150, 100, 150), file, ch) };
}
const mem = glyph('מ');
/* The nekudos poster pictures (order KRIAH-NEK-1, shared library abp-nek-*): the poster boy beside a plain Mem (Vov for
   Shuruk; Alef for Kometz, which lesson 1 teaches long before Mem: abp-nek-kometz-on-alef, order KRIAH-NEK-2 (the stand-in
   abp-nek-kometz-alef, made by tools/nek-alef.py, stays in the library)) with the nekudah made of real things. `heb` = the Hebrew the picture shows (tests/check-items.js). As he learns it, the picture washes out and the plain letter with its
   plain nekudah shows (the dots below, drawn in ink). */
const dot = (x,y) => `<circle cx="${x}" cy="${y}" r="6"/>`;
const NEKPIC = {
  kometz: ['abp-nek-kometz-on-alef', `<rect x="80" y="164" width="40" height="7" rx="2"/><rect x="96" y="164" width="8" height="19" rx="2"/>`],
  pasach: ['abp-nek-pasach', `<rect x="78" y="166" width="44" height="7" rx="2"/>`],
  tzeirei:['abp-nek-tzeirei', dot(86,172)+dot(114,172)],
  segol:  ['abp-nek-segol', dot(86,168)+dot(114,168)+dot(100,186)],
  chirik: ['abp-nek-chirik', dot(100,174)],
  cholam: ['abp-nek-cholam', dot(46,52)],
  kubutz: ['abp-nek-kubutz', dot(82,166)+dot(100,177)+dot(118,188)],
  shuruk: ['abp-nek-shuruk', dot(82,108)],
  sheva:  ['abp-nek-sheva', dot(100,166)+dot(100,184)]};
const photoNek = (base, dots, file) =>
  `<svg viewBox="0 0 200 200" class="pegart photo" role="img"><image href="art/${file}.webp" x="0" y="0" width="200" height="200"/><rect class="veil" width="200" height="200"/><g class="glyph ghost"><path d="${base}"/>${dots}</g></svg>`;
for (const [k, name, sound, line, how, src, art] of NK) {
  if (NEKPIC[k]) { const [file, dots] = NEKPIC[k];
    const on = k === 'shuruk' ? 'ו' : k === 'kometz' ? 'א' : 'מ';
    out.neks[k] = {name, sound, line, how, pic: file, heb: [on, k], src: 'the school Aleph-Beis poster style, order KRIAH-NEK-1 (shared art library)',
      svg: photoNek(glyph(on), dots, file)}; continue; }
  if (k === 'shuruk') { const v = glyph('ו'); out.neks[k] = {name, sound, line, how, src, svg: svgOf(v, '', ball(78,104,10,'#e74c3c'))}; continue; }
  out.neks[k] = {name, sound, line, how, src, svg: svgOf(mem, '', art, '', '0 0 200 205')};
}
/* look-alike pairs: one anchor each, taught side by side (report, "The look-alike pairs") */
out.pairs = {
  'בּ|כּ':'Beis has a corner at the bottom. Kaf is round.',
  'ב|כ':'Veis has a corner at the bottom. Chaf is round.',
  'ד|ר':'Daled has a sharp corner. Reish is round.',
  'ו|ז':'Zayin has a hat on both sides. Vov does not.',
  'ה|ח':'Hei has a hole on top. Ches is closed.',
  'ה|ת':'Hei has a hole on top. Suf has a foot.',
  'ג|נ':'Gimmel has a foot. Nun does not.',
  'ס|ם':'Samech is round. Mem at the end is a box.',
  'ט|מ':'Tes opens at the top. Mem opens at the bottom.',
  'ך|ן':'Chaf at the end has a roof. Nun at the end does not.',
  'ך|ר':'Chaf at the end goes down low. Reish stays up.',
  'ע|צ':'Tzadik has a straight back. Ayin does not.',
  'שׁ|שׂ':'Shin: dot on the right. Sin: dot on the left.',
  'kometz|pasach':'Kometz is a little T: aw. Pasach is a flat line: ah.',
  'tzeirei|segol':'Tzeirei has two eggs: ay. Segol has three: eh.',
  'cholam|shuruk':'Cholam: ball up high, oh. Shuruk: ball in the Vov, oo.',
  'segol|kubutz':'Segol: three eggs, eh. Kubutz: down the slide, oo.'
};
const js = `/* Made by kriah-site/tools/make-pegs.js. Do not edit by hand.
   Letter outlines: Noto Serif Hebrew, SIL Open Font License 1.1 (https://openfontlicense.org).
   Pegs: docs/kriah/reports/Hebrew letter and nekudah pegs.md ("proposed" = a rebbe checks it first). */
(function(root){ root.KriahPegs = ${JSON.stringify(out)}; })(typeof self !== 'undefined' ? self : this);
`;
fs.writeFileSync(path.join(__dirname, '..', 'public', 'pegs.js'), js);
console.log('pegs.js', Math.round(js.length/1024)+' KB', Object.keys(out.letters).length+' letters', Object.keys(out.neks).length+' nekudos');
