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
 ['א','א','Alef','quiet','Alef is quiet. He holds his hand over his mouth.','Point to the hand. "Alef is quiet. The nekudah does the talking."','published idea, redrawn',
   '', `<circle cx="150" cy="40" r="14" fill="#ffd9b3"/><rect x="138" y="40" width="24" height="9" rx="4" fill="#e0a370"/>`],
 ['בּ','ב','Beis','b','Beis is a house with a ball inside: b!','Touch the ball. "Beis. Ball. b, b, b." He says it 3 times.','proposed (from the published "Beis has a bellybutton")',
   roof, ball(99,108,11,'#f08c2c')],
 ['ב','ב','Veis','v','The ball rolled out. The wind blows through: vvv!','"Veis. No ball. Wind: vvv." He blows like the wind.','proposed (published: "vacant")',
   roof, puff(60,92)],
 ['ג','ג','Gimmel','g','Gimmel runs to give gelt: g!','Point to the foot. "Gimmel runs to give gelt. g!" (Shabbos 104a)','published idea (Shabbos 104a)',
   '', ball(56,146,10,'#e6b422')+`<path d="M70 132 l-8 -4 M70 140 l-10 0" stroke="#999" stroke-width="3" stroke-linecap="round"/>`],
 ['ד','ד','Daled','d','Daled is a door with a roof sticking out: d!','Trace the roof past the post. "Daled. Door. d!"','published',
   `<rect x="70" y="64" width="46" height="86" rx="3" fill="#d9a066"/><circle cx="78" cy="110" r="4" fill="#7a4a1c"/>`, ''],
 ['ה','ה','Hei','h','Hei has a hole. The breath comes out: hhh!','Point to the gap on top. "Hei. Hole. hhh." He breathes out on his hand.','published',
   '', puff(64,66)],
 ['ו','ו','Vov','v','A vine climbs up the Vov pole: v!','"Vov. Vine. v!" His finger climbs up the pole.','published',
   '', `<path d="M118 148 C 78 132, 122 112, 84 96 S 120 70, 86 56" stroke="#3c9a4c" stroke-width="5" fill="none" stroke-linecap="round"/>`+[[116,140],[88,104],[114,80],[90,62]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" fill="#57b85c" transform="rotate(-30 ${x} ${y})"/>`).join('')],
 ['ז','ז','Zayin','z','Zayin rides a zip line. His bar sticks out both sides: z!','"Zayin. Zip line. zzz!" Slide your finger along the wire.','published',
   `<line x1="10" y1="40" x2="190" y2="74" stroke="#666" stroke-width="3"/>`, ''],
 ['ח','ח','Ches','ch','Ches is a chuppah. Closed all around: ch! (in the throat)','"Ches. Chuppah. ch." The sound scratches in the throat.','published (canopy only)',
   `<path d="M56 52 q 9 12 18 0 q 9 12 18 0 q 9 12 18 0 q 9 12 18 0 q 9 12 18 0" fill="#7fb3e0" stroke="#4a86c0" stroke-width="2"/>`, ''],
 ['ט','ט','Tes','t','Tes is a tallis bag, open on top: t!','"Tes. Tallis bag. t!" Show the opening on top.','proposed',
   `<path d="M66 80 Q 64 146 100 146 Q 136 146 134 80 Z" fill="#cfe3f7"/>`+[96,108,120].map(y=>`<line x1="70" y1="${y}" x2="130" y2="${y}" stroke="#3a6ea5" stroke-width="3"/>`).join(''), ''],
 ['י','י','Yud','y','Yud is a little yad, the Torah pointer: y!','"Yud. Yad. y!" Yud is the smallest letter. It floats high.','published',
   '', `<path d="M99 110 L 86 176" stroke="#9aa5b1" stroke-width="5" stroke-linecap="round"/><circle cx="85" cy="180" r="5" fill="#9aa5b1"/>`],
 ['כּ','כ','Kaf','k','Kaf has a cough drop in his mouth: k!','Touch the drop. "Kaf. Cough drop. k!"','published',
   '', `<rect x="89" y="98" width="20" height="16" rx="7" fill="#e74c3c"/><rect x="93" y="101" width="6" height="4" rx="2" fill="#fff" opacity=".7"/>`],
 ['כ','כ','Chaf','ch','No cough drop. His throat is scratchy: chhh!','"Chaf. No drop. Scratchy: chhh."','published',
   '', `<path d="M84 106 l6 -6 l6 6 l6 -6 l6 6 l6 -6" stroke="#e74c3c" stroke-width="3" fill="none"/>`],
 ['ך','ך','Chaf sofis','ch','At the end of a word, Chaf stretches his leg down to the floor.','"Chaf sofis. ch. His leg goes down below the line."','proposed',
   `<line x1="40" y1="186" x2="160" y2="186" stroke="#c9a96b" stroke-width="4"/>`, `<path d="M150 120 v40 m-8 -9 l8 9 l8 -9" stroke="#e67e22" stroke-width="4" fill="none" stroke-linecap="round"/>`],
 ['ל','ל','Lamed','l','Lamed is a tall lulav, above the line: l!','"Lamed. Lulav. l!" Point up to the top.','proposed (published: "goes above the line")',
   '', [[-28,0],[-12,-6],[8,-8],[22,-2]].map(([dx,a])=>`<path d="M72 54 q ${dx/2} -20 ${dx} -34" stroke="#3c9a4c" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')],
 ['מ','מ','Mem','m','Mem is a mountain. Mayim flows out the bottom: m!','"Mem. Mountain. Mayim. mmm."','published',
   `<path d="M66 148 L 100 70 L 134 148 Z" fill="#b5d3a7"/>`, `<path d="M62 146 q -10 4 -20 0 q -10 -4 -20 0" stroke="#3b8ed8" stroke-width="4" fill="none"/><circle cx="34" cy="156" r="3" fill="#3b8ed8"/>`],
 ['ם','ם','Mem sofis','m','At the end, the Mem closes like a box: m!','"Mem sofis. Closed box. m." The gate shuts at the end of the word.','published idea (Shabbos 104a), box proposed',
   `<rect x="72" y="62" width="54" height="80" fill="#f3e2b8"/>`+[[86,82],[110,82],[86,104],[110,104],[86,126],[110,126],[98,93],[98,115]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#b08a4a"/>`).join(''), ''],
 ['נ','נ','Nun','n','Nun is a bent nail: n!','"Nun. Nail. n!"','proposed (Shabbos 104a: the bent Nun)',
   '', `<ellipse cx="100" cy="50" rx="22" ry="6" fill="#9aa5b1"/>`],
 ['ן','ן','Nun sofis','n','At the end, the nail is hammered straight down: n!','"Nun sofis. Straight nail. n." It goes below the line.','proposed (Shabbos 104a)',
   '', `<rect x="84" y="22" width="34" height="14" rx="3" fill="#7f8c8d"/><rect x="98" y="2" width="7" height="22" fill="#a0703c"/>`],
 ['ס','ס','Samech','s','Samech is round like the sun. Hot: sss!','"Samech. Sun. sss!"','proposed (published: "circular")',
   `<circle cx="100" cy="102" r="30" fill="#ffd54a"/>`+[0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return `<line x1="${r(100+c*52)}" y1="${r(102+s*52)}" x2="${r(100+c*64)}" y2="${r(102+s*64)}" stroke="#f5b800" stroke-width="5" stroke-linecap="round"/>`;}).join(''), ''],
 ['ע','ע','Ayin','quiet','Ayin means eye. Eyes see, but they do not talk.','"Ayin. Eyes. Quiet." The nekudah does the talking.','proposed',
   '', [[72,50],[128,50]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#123" stroke-width="2"/><circle cx="${x}" cy="${y-2}" r="5" fill="#123"/>`).join('')],
 ['פּ','פ','Pei','p','Pei is a mouth with a penny inside: p!','Touch the penny. "Pei. Penny. p!"','published (penny)',
   '', ball(94,100,10,'#c87533')],
 ['פ','פ','Fei','f','The penny fell out. Blow: fff!','"Fei. No penny. fff." He blows on his hand.','published idea, reworded',
   '', puff(58,82)],
 ['ף','ף','Fei sofis','f','At the end, the mouth stretches straight down: f!','"Fei sofis. f. It goes below the line."','published idea (Shabbos 104a)',
   '', puff(52,72)+`<path d="M150 130 v34 m-8 -9 l8 9 l8 -9" stroke="#e67e22" stroke-width="4" fill="none" stroke-linecap="round"/>`],
 ['צ','צ','Tzadik','tz','Tzadik is a slice of pizza: tz!','"Tzadik. Pi-tz-a. tz!"','published',
   `<path d="M62 60 L 138 60 L 100 152 Z" fill="#f6c35b"/>`+[[86,76],[112,78],[100,100],[96,124]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#d35400"/>`).join(''), ''],
 ['ץ','ץ','Tzadik sofis','tz','At the end, the tzaddik stands up straight: tz!','"Tzadik sofis. Standing straight. tz." (Shabbos 104a)','published idea (Shabbos 104a)',
   '', `<path d="M60 66 v118" stroke="#f1c40f" stroke-width="4" stroke-dasharray="6 6"/>`],
 ['ק','ק','Kuf','k','Kuf is an old zaidy with a cane: k!','"Kuf. Cane. k!" The cane goes below the line.','published',
   '', `<path d="M74 186 V 116 q 0 -12 12 -12" stroke="#8b5a2b" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>`],
 ['ר','ר','Reish','r','Reish has a round corner: r!','"Reish. Round. r!" Feel the round corner. No roof sticks out.','published',
   '', `<path d="M104 54 Q 128 54 128 80" stroke="#f1c40f" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`],
 ['שׁ','ש','Shin','sh','The dot shines on the right, like the sun: sh!','"Shin. The sun shines on the right. sh!"','published',
   '', ball(146,40,10,'#ffcc33')+[0,60,120,180,240,300].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return `<line x1="${r(146+c*14)}" y1="${r(40+s*14)}" x2="${r(146+c*20)}" y2="${r(40+s*20)}" stroke="#f5b800" stroke-width="3" stroke-linecap="round"/>`;}).join('')],
 ['שׂ','ש','Sin','s','The dot sits on the left: a snake says sss!','"Sin. Snake on the left. sss!"','proposed (published: "a sin is never right")',
   '', ball(54,40,9,'#3c9a4c')+`<path d="M44 40 q -8 6 -16 0 q -8 -6 -16 0" stroke="#3c9a4c" stroke-width="5" fill="none" stroke-linecap="round"/>`],
 ['תּ','ת','Tuf','t','Tuf has a tack in his tire: t!','Touch the tack. "Tuf. Tack. t!"','proposed',
   `<ellipse cx="100" cy="158" rx="54" ry="8" fill="none" stroke="#333" stroke-width="5"/>`, `<path d="M100 96 v18" stroke="#7f8c8d" stroke-width="4"/>`+ball(100,94,7,'#e74c3c')],
 ['ת','ת','Suf','s','Pull out the tack. The air leaks out: sss!','"Suf. No tack. sss." Like air from a tire.','proposed (no Ashkenazi peg is published)',
   `<ellipse cx="100" cy="158" rx="54" ry="8" fill="none" stroke="#333" stroke-width="5"/>`, puff(54,110)],
];

/* nekudos under Mem: [key, name, sound, peg, how, status, art] (the dots are drawn by us, as the peg) */
const NK = [
 ['kometz','Kometz','aw','Kometz is a little T. Open your mouth tall: aw!','Two fingers make the T. Mouth tall: "aw". Always next to Pasach.','published (mouth cue)',
   `<rect x="80" y="170" width="40" height="7" rx="2" fill="#123"/><rect x="96" y="170" width="8" height="24" rx="2" fill="#123"/>`+mouth(true)],
 ['pasach','Pasach','ah','Pasach means open. A flat line. Open wide: ah!','One flat finger. Mouth wide, like at the doctor: "ahh".','published (mouth cue)',
   `<rect x="78" y="172" width="44" height="7" rx="2" fill="#123"/>`+mouth(false)],
 ['tzeirei','Tzeirei','ay','Tzvei (two) eggs side by side. Tzvei says ay!','"Tzeirei. Tzvei dots. ay!"','proposed',
   egg(84,180,1.3)+egg(116,180,1.3)],
 ['segol','Segol','eh','Three eggs in a nest. Eggs says eh!','"Segol. Eggs. eh!"','published (eggs)',
   `<path d="M70 184 q 30 22 60 0" fill="#a0703c"/>`+egg(86,170,.9)+egg(114,170,.9)+egg(100,188,.9)],
 ['chirik','Chirik','ee','One little green pea: ee!','"Chirik. Pea. ee!"','published',
   ball(100,178,8,'#6abf4b')],
 ['cholam','Cholam','o','A ball thrown up high over the letter: Oh!','"Cholam. Up high. Oh!" (Say it the way your rebbe says it.)','published (ball over the head)',
   ball(56,38,9,'#f08c2c')+`<path d="M78 60 q -6 -24 -16 -22" stroke="#f08c2c" stroke-width="3" stroke-dasharray="4 4" fill="none"/>`],
 ['kubutz','Kubutz','oo','Three balls rolling down a slide: ooo!','"Kubutz. Down the slide. ooo!"','published (rolling down)',
   `<line x1="70" y1="162" x2="134" y2="196" stroke="#c9a96b" stroke-width="4"/>`+ball(80,160,6,'#e74c3c')+ball(100,171,6,'#e74c3c')+ball(120,182,6,'#e74c3c')],
 ['shuruk','Shuruk','oo','A ball in the middle of the Vov: oo, my tummy!','"Shuruk. Ball in his middle. oo!"','published',
   ''],
 ['sheva','Sheva','quiet or a quick e','Two dots standing up. Sheva says shh! At the start, a quick e.','"Sheva says shh." At the start of a word it says a quick "e".','proposed',
   ball(100,168,6,'#123')+ball(100,186,6,'#123')+`<polygon points="150,165 160,160 170,165 170,177 160,182 150,177" fill="#e74c3c"/>`],
];

const svgOf = (base, back, front, extra='', vb='0 0 200 205') =>
  `<svg viewBox="${vb}" class="pegart" role="img"><g class="deco">${back}</g><path class="glyph" d="${base}"/>${extra}<g class="deco">${front}</g></svg>`;
const out = {letters:{}, neks:{}};
for (const [ch, b, name, sound, line, how, src, back, front] of L)
  out.letters[ch] = {name, sound, line, how, src, svg: svgOf(glyph(b), back, front)};
const mem = glyph('מ');
for (const [k, name, sound, line, how, src, art] of NK) {
  if (k === 'shuruk') { const v = glyph('ו'); out.neks[k] = {name, sound, line, how, src, svg: svgOf(v, '', ball(78,104,10,'#e74c3c'))}; continue; }
  out.neks[k] = {name, sound, line, how, src, svg: svgOf(mem, '', art, '', '0 0 200 205')};
}
/* look-alike pairs: one anchor each, taught side by side (report, "The look-alike pairs") */
out.pairs = {
  'ב|כ':'Beis has a floor that sticks out at the bottom. Kaf is round, with no corner.',
  'ד|ר':'Daled has a roof sticking out past the post. Reish is round.',
  'ו|ז':'Zayin has a bar on top that sticks out both sides. Vov does not.',
  'ה|ח':'Hei has a hole on top. Ches is closed all around.',
  'ה|ת':'Hei has a hole on top. Suf stands on a foot on the left.',
  'ג|נ':'Gimmel runs with his foot out. Nun is bent, with no foot.',
  'ס|ם':'Samech is round like the sun. Mem sofis is a box with square corners.',
  'ט|מ':'Tes is open on top. Mem is open at the bottom.',
  'ך|ן':'Chaf sofis has a roof. Nun sofis is just a straight nail.',
  'ך|ר':'Both have a roof. Chaf sofis goes down below the line; Reish stays on it.',
  'ע|צ':'Ayin has two eyes on top. Tzadik is a pizza slice with a straight back.',
  'שׁ|שׂ':'Shin: the dot shines on the right. Sin: the snake is on the left.',
  'kometz|pasach':'Kometz is a little T: mouth tall, aw. Pasach is a flat line: mouth wide, ah.',
  'tzeirei|segol':'Tzeirei: two eggs side by side, ay. Segol: three eggs in a nest, eh.',
  'cholam|shuruk':'Cholam: the ball is up high, oh. Shuruk: the ball is in the middle of the Vov, oo.',
  'segol|kubutz':'Segol: three eggs in a nest (a triangle), eh. Kubutz: three balls going down a slide, oo.'
};
const js = `/* Made by kriah-site/tools/make-pegs.js. Do not edit by hand.
   Letter outlines: Noto Serif Hebrew, SIL Open Font License 1.1 (https://openfontlicense.org).
   Pegs: docs/kriah/reports/Hebrew letter and nekudah pegs.md ("proposed" = a rebbe checks it first). */
(function(root){ root.KriahPegs = ${JSON.stringify(out)}; })(typeof self !== 'undefined' ? self : this);
`;
fs.writeFileSync(path.join(__dirname, '..', 'public', 'pegs.js'), js);
console.log('pegs.js', Math.round(js.length/1024)+' KB', Object.keys(out.letters).length+' letters', Object.keys(out.neks).length+' nekudos');
