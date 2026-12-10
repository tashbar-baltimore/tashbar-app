/* Build the unlocked student edition of the finished books (BOOKS below). They come from the same
   Code Aleph checkout as the editorial reader; do not copy its text into Git. */
const fs = require('node:fs'), path = require('node:path');
const { md2html } = require('./aleph-reader.js');
/* Keep numerical book handles stable for bookmarks on shared Chromebooks. */
const SHORTS = [
 ['C23.ST.01','kodesh','story','Sukkos story'],
 ['C23.ST.02','stories','story','Short story'],
 ['FH1.K.15','stories','story','Early reader'],
 ['F.G1.08','kodesh','story','Sukkos · Early reader'],
 ['S.ANCI6.03','kodesh','article','Torah reading'],
 ['C45.DES.01','discover','article','Nature'],
 ['C45.DES.02','discover','article','Nature']
];
const BOOK = 'The Key in the Snow';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css = `
:root{color-scheme:light;--ink:#1b2840;--muted:#45556f;--paper:#fffcf5;--line:#d4dfed;--nav:#e9f0fa;--link:#164882;background:var(--paper);color:var(--ink)}
@media(prefers-color-scheme:dark){:root{color-scheme:dark;--ink:#ebf0fc;--muted:#becce3;--paper:#151e2e;--line:#425473;--nav:#222f45;--link:#b7d7ff}}
*{box-sizing:border-box}body{margin:0;font:clamp(1.18rem,1rem + .38vw,1.45rem)/1.65 Georgia,"Times New Roman",serif}
a{color:var(--link);text-underline-offset:3px}a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid #946224;outline-offset:4px}
header{background:var(--nav);border-bottom:1px solid var(--line)}.wrap,main{max-width:42rem;margin:auto;padding:0 18px}
.wrap{min-height:56px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0 14px}
header a,.actions a{display:inline-flex;min-height:44px;align-items:center}
header,.kicker,.actions,summary,.end,.list{font:650 1rem/1.4 system-ui,sans-serif}
main{padding-top:clamp(28px,6vw,52px);padding-bottom:48px}
.kicker,.end{color:var(--muted)}h1{font:800 clamp(2rem,5.5vw,3.3rem)/1.08 Georgia,serif;margin:.2em 0 .55em}
h2{font-size:1.4rem;margin:1.25em 0 .5em}p{margin:0 0 .78em}hr{border:0;border-top:1px solid var(--line);margin:1.6em auto;width:45%}
.story{overflow-wrap:break-word}.story em,.story i{font-style:italic}.story img{max-width:100%;height:auto;display:block}
.actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:1.2rem 0}
.button{border:1px solid var(--line);border-radius:12px;padding:6px 14px;background:var(--nav);text-decoration:none;font-weight:750}
.list{padding-left:1.65em}.list li{padding:.08rem 0}.list a{display:inline-flex;min-height:44px;align-items:center}
.cover{width:clamp(110px,30vw,190px);aspect-ratio:2/3;object-fit:contain;float:right;margin:0 0 16px 16px;border-radius:8px}
details{padding:.45em .8em;border:1px solid var(--line);border-radius:11px;margin:1.4rem 0;clear:both}summary{cursor:pointer;padding:.45em 0}
.tw{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:.9em;margin:0 0 1em}th,td{border-bottom:1px solid var(--line);text-align:start;padding:.4em}
.page-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.page-head span,.status{font:600 .92rem/1.4 system-ui,sans-serif;color:var(--muted)}
button.button{font:700 .95rem/1.4 system-ui,sans-serif;min-height:44px;color:var(--link);cursor:pointer}
/* A quiet, book-shaped page. Only the leaf uses these reading preferences. */
body.book-page{--desk:#243448;--paper:#fbf3df;--ink:#28241e;--muted:#68533d;--line:#d9c5a2;--nav:#f4e7cb;--link:#314f66;--edge:#b9a077;--reading-size:1.375rem;--reading-font:Georgia,'Times New Roman',serif;--letter:0;--gutter:#e8d8ba;min-height:100vh;background:radial-gradient(ellipse at 42% 0,#3b5065,transparent 70%),var(--desk);color:var(--ink);padding-bottom:34px}
body.book-page[data-paper=white]{--paper:#fff;--ink:#1a2432;--muted:#465066;--line:#d0d7df;--nav:#f0f4f8;--link:#234a6d;--edge:#aeb8c8;--gutter:#e8edf2}
body.book-page[data-paper=night]{color-scheme:dark;--desk:#0c1520;--paper:#233245;--ink:#f4eee3;--muted:#dfd4c6;--line:#54677c;--nav:#30455c;--link:#c6e0fe;--edge:#0f1926;--gutter:#152233}
body.book-page[data-type=clear]{--reading-font:system-ui,'Arial',sans-serif}
body.book-page[data-type=wide]{--reading-font:Verdana,system-ui,sans-serif;--letter:.045em}
body.book-page[data-size=small]{--reading-size:1.125rem}
body.book-page[data-size=medium]{--reading-size:1.25rem}
body.book-page[data-size=large]{--reading-size:1.5rem}
body.book-page[data-size=largest]{--reading-size:1.75rem}
.book-page header{background:#1d2c40;color:#f8ecd3;border-bottom:1px solid #6c6d70}
.book-page header a{color:#f8ecd3}
.book-page .wrap{max-width:48rem}
.book-page main{position:relative;margin:18px auto 0;width:calc(100% - 34px);max-width:45rem;min-height:450px;padding:clamp(17px,3vw,32px) clamp(21px,5.2vw,60px) 24px;border:1px solid var(--line);border-radius:7px 15px 15px 7px;background:linear-gradient(90deg,var(--gutter),var(--paper) 26px);box-shadow:4px 4px 0 var(--edge),8px 8px 0 var(--line),0 20px 45px #101b2899}
.book-page h1{font-family:var(--reading-font);color:var(--ink);overflow-wrap:anywhere;margin:.35em 0 .6em}
.book-page .story{max-width:57ch;margin:0 auto;color:var(--ink);font-family:var(--reading-font);font-size:var(--reading-size);line-height:1.6;letter-spacing:var(--letter)}
.book-page .story :is([dir=rtl],[lang=he],bdi){letter-spacing:normal;unicode-bidi:isolate}
.book-page .story p{margin:0 0 .68em}
.book-page .page-head .kicker{text-transform:uppercase;letter-spacing:.09em}
.book-page .reader-tools{display:flex;justify-content:end;align-items:center;gap:8px;flex-wrap:wrap}
.book-page .reader-look{padding:0;margin:0;clear:none;border:none}
.book-page .reader-look[hidden]{display:none}
.book-page .reader-look summary{box-sizing:border-box;min-height:44px;padding:10px 9px;border:1px solid var(--line);border-radius:10px;background:var(--nav);font-size:.93rem;color:var(--link)}
.book-page .reader-choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:min(28rem,100%);padding:8px 0 2px;font:750 .82rem/1.3 system-ui,sans-serif;color:var(--ink)}
.book-page .reader-choices label{display:grid;gap:4px;min-width:0}
.book-page .reader-choices select{font:650 .94rem system-ui,sans-serif;min-height:44px;min-width:0;width:100%;padding:6px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink)}
.book-page select:focus-visible{outline:3px solid #a37229;outline-offset:2px}
.book-page [data-book-status]:empty{display:none}
.book-page main[data-marked]::after{content:"";position:absolute;right:19px;top:-1px;width:11px;height:31px;background:#853d32;clip-path:polygon(0 0,100% 0,100% 100%,50% 73%,0 100%);pointer-events:none}
.book-page .actions{border-top:1px solid var(--line);padding-top:14px;justify-content:space-between;margin-bottom:0}
.book-page .actions a[rel=next]{background:#2e4961;color:#fff;border-color:#2e4961}
@media(max-width:480px){.book-page main{width:calc(100% - 22px);padding-inline:16px;margin-top:12px}.book-page .reader-tools{width:100%;justify-content:start}.book-page .reader-look[open]{width:100%}.book-page .reader-choices{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* The shelf is a room; book pages keep their ordinary reading styles. */
body.library-room{min-height:100vh;background:#2d1b17 radial-gradient(ellipse at 50% 0%,#895e40 0%,#291914 72%);background-image:linear-gradient(0deg,#211715f5,#271912b5 65%,#3a241984),url('/pics/ycw-k-library-1.webp');background-size:cover;background-position:center 45%;color:#fff3d9}
.library-room header{background:#281910e8;border-color:#805135}
.library-room.library-embedded header{display:none}
.library-room header a,.library-room .skip{color:#ffebc1}
.library-room .skip{background:#281910;z-index:5}
.library-room .wrap,.library-room main{max-width:61rem}
.library-room main{padding-top:clamp(22px,4vw,44px);padding-bottom:30px}
.library-room.library-embedded main{padding-top:clamp(14px,3vw,27px)}
.library-welcome{text-align:center;margin-bottom:24px;text-shadow:0 2px 10px #21120c}
.library-welcome .kicker{font-size:.75rem;letter-spacing:.21em;text-transform:uppercase;color:#ffdf9d}
.library-welcome h1{margin:.18em auto .22em;font-size:clamp(2.25rem,7vw,4.5rem);letter-spacing:-.05em;line-height:.98}
.library-welcome p:last-child{margin:0;font:600 clamp(.92rem,2.1vw,1.13rem)/1.4 system-ui,sans-serif;color:#fff2d8}
.room-index{display:flex;justify-content:center;flex-wrap:wrap;gap:7px;margin:16px 0 0}
.room-index a{display:grid;place-items:center;min-height:44px;padding:6px 14px;border:1px solid #d4a367ba;background:#2c1c15eb;color:#ffeaca;border-radius:6px;text-decoration:none;font:750 .88rem/1.2 system-ui,sans-serif;text-shadow:none}
.room-index a:focus-visible{outline-color:#fff1b7}
.collection{position:relative;margin:24px 0 30px;scroll-margin-top:18px}
.collection-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:2px 14px;padding:11px 16px;color:#ffedc7;background:#38241df2;border:1px solid #986546;border-bottom:0;border-radius:14px 14px 0 0}
.collection-head h2{font:800 clamp(1.4rem,4vw,2.13rem)/1 Georgia,serif;margin:0}
.collection-head p{margin:0;font:600 .8rem/1.35 system-ui,sans-serif;color:#ffe4b5}
.collection-kodesh{padding:10px 8px 0;border:1px solid #d2ad62;border-radius:24px 24px 5px 5px;background:linear-gradient(90deg,#8c5c2c,#e1b973 2%,#82542b 3%,#69402b 90%,#e1b973 98%,#8c5c2c);box-shadow:0 0 0 2px #3b2617,0 10px 32px #211609dc}
.collection-kodesh .collection-head{justify-content:center;text-align:center;flex-direction:column;gap:5px;border:1px solid #dfc17b;border-bottom:0;border-radius:18px 18px 0 0;background:radial-gradient(ellipse at 50% 160%,#755028,#362518 70%);padding-top:13px;color:#ffe5a2}
.collection-kodesh h2{font-size:clamp(1.65rem,5vw,2.6rem)}
.collection-kodesh .collection-head i{font:700 1.03rem/1 Georgia,serif;font-style:normal;color:#ffcf79;margin-inline:8px}
.collection-kodesh .shelf{border-image:linear-gradient(90deg,#8a5927,#fbd084 13%,#ad733c 33%,#ffcc7a 71%,#85572c) 1;background-color:#3a2516}
.collection-kodesh .spine{border-color:#edcb8d}
.comics-box{position:relative;min-height:100px;display:flex;align-items:center;justify-content:center;gap:15px;padding:12px 16px 18px;background:linear-gradient(180deg,#241b20,#5a3c34);border:1px solid #ae7751;border-bottom:12px solid #7c4529;box-shadow:0 6px #321d13;color:#ffecd0}
.comics-box svg{width:54px;height:54px;flex:none;opacity:.86}
.comics-box p{margin:0;font:650 .9rem/1.4 system-ui,sans-serif}
.comics-box p b{display:block;color:#f8d078;margin-bottom:2px}
.shelf{position:relative;isolation:isolate;display:grid;grid-template-columns:repeat(3,minmax(0,190px));justify-content:center;padding:16px 20px 0;gap:18px;background:
repeating-linear-gradient(92deg,transparent 0 30px,#11080118 31px,#59331c33 33px,transparent 36px 57px),
radial-gradient(ellipse at 50% 100%,#705038,#361f18 76%);border:1px solid #d4925e;border-width:3px 12px 0;border-image:linear-gradient(90deg,#7c482b,#d18a50 13%,#9f592f 33%,#efb56e 71%,#8f4b27) 1;
box-shadow:0 0 0 1px #3e2113,0 18px 46px #13090599,inset 0 18px 28px #211006d9;align-items:end}
.shelf::after{content:'';position:absolute;bottom:-2px;left:-14px;right:-14px;height:19px;z-index:-1;background:repeating-linear-gradient(2deg,#4d2714 0,#653415 2px,#9a532b 3px,#864525 7px,#ac683c 8px);box-shadow:0 6px 1px #271309,0 10px 15px #140b08cc;border-top:2px solid #e4a56a;border-bottom:2px solid #2d160c}
.shelf section{min-width:0;margin:0 0 14px}
.spine{--base:#273962;--shade:#131d34;--foil:#ffdc90;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:7px;min-height:244px;padding:18px 12px 15px;border:1px solid #f9d79572;border-radius:7px 9px 5px 5px;color:#fff6e4;text-decoration:none;
background:linear-gradient(90deg,#06040b99,transparent 10%,#fff0 80%,#180c1277),repeating-linear-gradient(48deg,#f7e2cb09 0 1px,transparent 1px 4px),linear-gradient(143deg,var(--base),var(--shade));box-shadow:inset 4px 0 0 #fff2,inset -3px 0 5px #130c1977,inset 0 0 0 4px #0002,4px 4px 4px #150a09cc;
transition:transform .16s ease,box-shadow .16s ease}
.spine::before,.spine::after{pointer-events:none;content:'';position:absolute;left:5px;right:5px;border-block:1px solid var(--foil);height:4px;opacity:.66}
.spine::before{top:9px}.spine::after{bottom:8px}
.spine[data-tone=amber]{--base:#7e3a26;--shade:#452516}.spine[data-tone=green]{--base:#275440;--shade:#112f29}.spine[data-tone=plum]{--base:#5e375f;--shade:#2e1b38}
.spine>strong{display:block;font:800 clamp(1.18rem,2.45vw,1.67rem)/1.12 Georgia,serif;overflow-wrap:anywhere;text-wrap:balance}
.spine-emblem{display:grid;place-items:center;border:1px solid #f8d58c9c;border-radius:50%;height:36px;width:36px;color:var(--foil);font:500 1.15rem/1 Georgia,serif}
.spine-band{width:min(80%,83px);height:0;border-top:1px solid var(--foil);opacity:.7;margin:0 auto}
.spine .spine-type,.spine .spine-action{font:650 .79rem/1.25 system-ui,sans-serif;color:#ffe3ae}
.spine .spine-type{overflow-wrap:anywhere}
.spine .spine-action{margin:2px 0 1px;padding:3px 7px;border:1px solid #ffd38b6b;border-radius:5px;color:#fff4d4;background:#18091138}
.spine[data-spine-bookmark] .spine-action{background:#f5d7a1;color:#20140b}
.spine:focus-visible{z-index:2;outline:3px solid #fff3b8;outline-offset:3px}
@media(hover:hover){.spine:hover{z-index:2;transform:translateY(-7px);box-shadow:inset 4px 0 0 #fff2,inset -3px 0 5px #130c1977,4px 10px 10px #160b0adb}}
@media(prefers-reduced-motion:reduce){.spine{transition:none}.spine:hover{transform:none}}
.shelf-note{text-align:center;margin:23px 0 0;font:600 .82rem/1.4 system-ui,sans-serif;color:#ffebd0}
@media(max-width:680px){.shelf{--slot-gap:12px;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px var(--slot-gap);padding:14px 12px 2px}.shelf::after{display:none}.shelf section{position:relative}.shelf section:nth-child(odd)::after{pointer-events:none;position:absolute;content:'';height:12px;bottom:-10px;left:0;width:calc(200% + var(--slot-gap));background:linear-gradient(#edb87c,#94502b 20%,#64351e 60%,#4e2616);border-bottom:1px solid #331c12;border-radius:1px;box-shadow:0 4px 5px #220e0bba}.spine{min-height:195px;padding:15px 7px}.library-welcome{margin-bottom:18px}}
@media(max-width:380px){.shelf{border-width:2px 7px 0;--slot-gap:8px;gap:9px var(--slot-gap);padding-inline:7px}.shelf::after{left:-8px;right:-8px}.spine>strong{font-size:1.13rem}.spine .spine-action{font-size:.72rem}.spine-emblem{width:30px;height:30px}}
.story figure{position:relative;container-type:inline-size;margin:1.1em auto;max-width:100%}.story figure img{width:100%;height:auto;border-radius:8px;box-shadow:0 3px 14px #1b120a55}
.story figure .set-patch{position:absolute;transform:translate(-50%,-50%);background:#0a0a0c;border-radius:1.5cqw;box-shadow:0 0 1.4cqw 1cqw #0a0a0c}
.story figure .set-letter{position:absolute;transform:translate(-50%,-50%);line-height:1;font-family:'Noto Serif Hebrew','Times New Roman',serif;font-weight:700;color:#f0c75a;text-shadow:0 0 .6cqw #8a6410,0 0 2cqw #f6d77a99}
.story blockquote.rashi{font-family:'Noto Rashi Hebrew','Noto Serif Hebrew',serif;font-size:1.15em;text-align:right}
.skip{position:absolute;left:5px;top:-100px;padding:10px;background:var(--paper);z-index:1}.skip:focus{top:5px}
@media(max-width:360px){.wrap,main{padding-inline:14px}.cover{width:105px}}
`;
function page(title, contents, body, mode) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>'+esc(title)+' · Code Aleph</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Rashi+Hebrew&display=swap"><style>'+css+'</style></head><body'+(mode==='shelf'?' class="library-room"':mode==='leaf'?' class="book-page"':'')+'><a class="skip" href="#reading">Skip to reading</a><header><nav class="wrap" aria-label="Book navigation"><a href="/" data-library-home>Tashbar Learning</a>'+(contents?'<a href="./">All chapters</a>':'')+'</nav></header><main id="reading"'+(mode==='leaf'?' data-leaf="1"':mode==='shelf'?' data-shelf="1"':'')+'>'+body+'</main><script src="/read/library/reader.js" defer></script></body></html>';
}
function studentMarkdown(text) {
  /* Retain authored verse/suspense lines but not author-only picture instructions.
     The private manuscript has no need for external links in the student reader. */
  /* Book 4's Rashi-script lines ("> [rashi] ...") show in Rashi script, without the tag; the notebook's
     print note "(printed upside down)" is for the paper book only (audit 2026-12-10). */
  return md2html(text.replace(/^(\*[^*\n]+\*)(?=\n\*[^*\n]+\*\s*$)/gm,'$1\uE000').replace(/\s*\(printed upside down\)/gi,''), () => '#').replace(/\uE000 ?/g,'<br>')
    .replace(/<blockquote>([\s\S]*?)<\/blockquote>/g,(m,inner)=>/\[rashi\]/i.test(inner)?'<blockquote class="rashi" lang="he">'+inner.replace(/\[rashi\]\s*/gi,'').replace(/<p dir="ltr">/g,'<p dir="rtl">')+'</blockquote>':m);
}
/* A title in Hebrew letters reads right to left (its "?" on the correct side); an English name, when the
   chapter gives one (title_en:), comes first. */
function titleHtml(c){
  const he=/[\u0590-\u05FF]/.test(c.title), t=he?'<bdi dir="rtl" lang="he">'+esc(c.title)+'</bdi>':esc(c.title);
  return c.titleEn&&he?esc(c.titleEn)+' · '+t:t;
}
/* The finished books (final round). Book 1 keeps its old address so bookmarks
   on shared Chromebooks still open; later books get their own folder. */
const BOOKS = [
 {num:1,handle:'aleph',dir:'',title:BOOK,blurb:'A lights-out mystery. A clue in Hebrew. A key hidden in the snow.',tone:'blue',mark:'✧'},
 {num:2,handle:'aleph2',dir:'book-2',title:'The Tunnel under the Old City',blurb:'A map torn in two. A tunnel under Yerushalayim. A key hidden since 1948.',tone:'plum',mark:'✦'},
 {num:3,handle:'aleph3',dir:'book-3',title:'On Wings of Eagles',blurb:'A stolen sefer. A plane from Yemen. A key carried on wings of eagles.',tone:'green',mark:'❖'},
 {num:4,handle:'aleph4',dir:'book-4',title:'Thunder in the Night',blurb:'A storm at sea. A Chumash kept fifty years. A key hidden where the thunder falls.',tone:'amber',mark:'✧'},
 {num:5,handle:'aleph5',dir:'book-5',title:'Paratroopers at the Gate',blurb:'A page in Rashi script. The Lions\' Gate of Yerushalayim. A key found and lost on Shavuos morning.',tone:'blue',mark:'❖'},
 {num:6,handle:'aleph6',dir:'book-6',title:'The King Who Chose',blurb:'A raven with a letter. A village high in the north. A key hidden with the king who chose.',tone:'green',mark:'✦'},
 {num:7,handle:'aleph7',dir:'book-7',title:'The Attic in Cairo',blurb:'A phone call on Chanukah. Hidden pages in an attic in Cairo. The seventh key, and the Hidden Library at last.',tone:'plum',mark:'❖'}
];
function build(src, dest) {
  let total=0;
  for(const b of BOOKS){
    if(b.num>1&&!fs.existsSync(path.join(src,'books','book-'+b.num,'ch40.md')))continue;
    total+=buildBook(src,b.dir?path.join(dest,b.dir):dest,b);
  }
  return total;
}
/* PICTURES (HoS 2026-12-09: the pictures go live with the books). Each chapter's "## Pictures" list names its
   pictures; a line's id is its `ca-...` tag, else the order that holds it (art/orders/*.json "line"), else
   ca-bN-chC-K. A picture shows only once its file is in the checkout: art/web/<id>.jpg (small web copy,
   tools/layout/web_pics.py there), else art/pics/<id>.png|jpg|webp. The first picture opens the chapter; a
   "Last page" picture goes on the chapter's last page; the rest are spread over its pages. Letters that the
   picture rules keep out of the art are set on top, as in the printed book (tools/layout/pictures.json).
   PLACED BY ITS SCENE (HoS 2026-12-10: pictures must be "where they belong"): a picture line may end with
   [after: "words copied from the story"]; the picture then goes right after the paragraph holding those words,
   on that paragraph's page. A line without one (or whose words are not found) keeps the spread above. */
const squash=t=>String(t||'').replace(/\s+/g,' ').trim();
function pictureKit(src){
  const orderIds={}, od=path.join(src,'art','orders');
  if(fs.existsSync(od))for(const f of fs.readdirSync(od).filter(f=>f.endsWith('.json'))){
    try{for(const p of JSON.parse(fs.readFileSync(path.join(od,f),'utf8')).pictures||[])if(p.line&&p.file)orderIds[p.line]=p.file;}catch(e){}
  }
  let set={};try{set=JSON.parse(fs.readFileSync(path.join(src,'tools','layout','pictures.json'),'utf8'));}catch(e){}
  function file(id){
    const w=path.join(src,'art','web',id+'.jpg');if(fs.existsSync(w))return w;
    for(const ext of ['png','jpg','jpeg','webp']){const f=path.join(src,'art','pics',id+'.'+ext);if(fs.existsSync(f))return f;}
    return null;
  }
  function list(book,chapter,section){
    return (section||'').split('\n').map(l=>/^\d+\.\s+(.*)$/.exec(l.trim())).filter(Boolean).map((x,i)=>{
      const t=x[1], id=(/`(ca-[a-z0-9-]+)`/.exec(t)||[])[1]||orderIds['b'+book+'-ch'+chapter+'-'+(i+1)]||('ca-b'+book+'-ch'+chapter+'-'+(i+1));
      const after=(/\[after:\s*"([^"]+)"\s*\]/i.exec(t)||[])[1]||'';
      const alt=t.replace(/\s*\[after:[^\]]*\]/gi,'').replace(/\s*\((?:Ordered|Order)[^)]*\)\.?/gi,'').replace(/`[^`]*`/g,'').replace(/\s*\([^)]*(?:designer|printed upside|set in)[^)]*\)/gi,'').replace(/^(?:Two-page spread|Full page|Last page|Opener|Half page|Small picture|Big picture|Picture|Spot|Close-up)[^:]{0,40}:\s*/i,'').trim();
      let a2=alt.replace(/^[a-z]/,ch=>ch.toUpperCase());
      if(a2.length>200){const cut=Math.max(a2.lastIndexOf(';',200),a2.lastIndexOf(',',200));a2=(cut>80?a2.slice(0,cut):a2.slice(0,200)).replace(/[\s,;:]+$/,'')+'.';}
      return {id,alt:a2,after:squash(after),last:/^last page/i.test(t),file:file(id)};
    }).filter(p=>p.file);
  }
  function html(p,dir){
    const ext=path.extname(p.file), name=p.id+ext;
    fs.mkdirSync(path.join(dir,'pics'),{recursive:true});fs.copyFileSync(p.file,path.join(dir,'pics',name));
    const s=set[p.id]||{};
    const patch=s.patch?'<span class="set-patch" aria-hidden="true" style="left:'+s.letter_x+'%;top:'+s.letter_y+'%;width:'+s.patch+'cqw;height:'+s.patch+'cqw"></span>':'';
    const letter=s.letter?'<span class="set-letter" lang="he" aria-hidden="true" style="left:'+(s.letter_x??50)+'%;top:'+(s.letter_y??50)+'%;font-size:'+(s.letter_size??30)+'cqw">'+esc(s.letter)+'</span>':'';
    return '<figure>'+'<img src="pics/'+esc(name)+'" alt="'+esc(p.alt)+'" loading="lazy">'+patch+letter+'</figure>';
  }
  return {list,html};
}
function buildBook(src, dest, b) {
  const kit=pictureKit(src);
  const chapters = Array.from({length:40},(_,i)=>{
    const n=i+1, file='ch'+String(n).padStart(2,'0'), md=fs.readFileSync(path.join(src,'books','book-'+b.num,file+'.md'),'utf8');
    const a=/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(md);
    if(!a)throw Error('No chapter metadata: book-'+b.num+'/'+file);
    const title=/^title:[ \t]*(.+)$/m.exec(a[1]), titleEn=/^title_en:[ \t]*(.+)$/m.exec(a[1]), number=/^chapter:\s*(\d+)\s*$/m.exec(a[1]);
    if(!title||!number||Number(number[1])!==n)throw Error('Incorrect chapter metadata: book-'+b.num+'/'+file);
    const parts=a[2].split(/^##\s+Pictures\s*$/mi), student=parts[0];
    const section=student.search(/^##\s+(?:Kivi|Code corner)/mi);
    const story=section<0?student:student.slice(0,section), extras=section<0?'':student.slice(section);
    if(story.trim().split(/\s+/).length<300)throw Error('Incomplete chapter: book-'+b.num+'/'+file);
    return {n,file,title:title[1].trim().replace(/^["']|["']$/g,''), titleEn:titleEn?titleEn[1].trim().replace(/^["']|["']$/g,''):'', story,extras,pics:kit.list(b.num,n,parts[1])};
  });
  fs.mkdirSync(dest,{recursive:true});
  const cover=[path.join(src,'art','web','ca-b'+b.num+'-cover.jpg'),path.join(src,'art','pics','ca-b'+b.num+'-cover.png')].find(f=>fs.existsSync(f))||'';
  const coverName='cover'+path.extname(cover);if(cover)fs.copyFileSync(cover,path.join(dest,coverName));
  const coverImg=cover?'<img class="cover" src="'+coverName+'" alt="'+esc(b.title)+' cover" width="190" height="285">':'';
  const list=chapters.map(c=>'<li><a href="'+c.file+'.html">'+titleHtml(c)+'</a></li>').join('');
  fs.writeFileSync(path.join(dest,'index.html'),page(b.title,false,coverImg+'<p class="kicker">Code Aleph · Book '+b.num+'</p><h1>'+esc(b.title)+'</h1><p>'+esc(b.blurb)+'</p><div class="actions"><a class="button" href="ch01.html">Start reading</a></div><h2>All 40 chapters</h2><ol class="list">'+list+'</ol>'));
  const leaves = chapters.flatMap(c=>splitStory(c.story).map((body,i,all)=>({c,body,i,len:all.length,file:c.file+(i?'-p'+(i+1):'')+'.html',pics:[]})));
  for(const c of chapters){
    const mine=leaves.filter(l=>l.c===c), placed=new Set();
    for(const p of c.pics){const l=p.after&&mine.find(l=>squash(l.body).includes(p.after));if(l){l.pics.push(p);placed.add(p);}}
    const loose=c.pics.filter(p=>!placed.has(p)), last=loose.filter(p=>p.last), mid=loose.filter(p=>!p.last);
    if(mid.length)mine[0].pics.push(mid.shift());
    mid.forEach((p,k)=>mine[Math.min(mine.length-1,Math.round(mine.length*(k+1)/(mid.length+1)))].pics.push(p));
    for(const p of last)mine[mine.length-1].pics.push(p);
  }
  for(const [i,l] of leaves.entries()){
    const {c}=l, prev=leaves[i-1], next=leaves[i+1];
    const extras=l.i===l.len-1&&c.extras?'<details><summary>Keeper Notebook and Code Corner</summary>'+studentMarkdown(c.extras)+'</details>':'';
    const body=leafHeader('Chapter '+c.n+' of '+chapters.length, i+1,leaves.length)+'<h1>'+titleHtml(c)+'</h1><article class="story">'+storyWithPictures(l,dest,kit)+'</article>'+extras+turns(prev?.file,next?.file,'./');
    fs.writeFileSync(path.join(dest,l.file),page(c.titleEn||c.title,true,body,'leaf'));
  }
  return chapters.length;
}
/* A picture placed by its scene goes right after its paragraph. Otherwise an opening picture goes first on the
   page and any other picture goes before the page's last paragraph. */
function storyWithPictures(l,dest,kit){
  if(!l.pics.length)return studentMarkdown(l.body);
  const paras=l.body.trim().split(/\r?\n[ \t]*\r?\n/);
  const at=l.pics.filter(p=>p.after&&paras.some(x=>squash(x).includes(p.after))), free=l.pics.filter(p=>!at.includes(p));
  if(at.length){
    let html='', run=[];
    const flush=()=>{if(run.length){html+=studentMarkdown(run.join('\n\n'));run=[];}};
    const opener=l.i===0&&free[0]&&!free[0].last?free.shift():null;
    if(opener)html+=kit.html(opener,dest);
    paras.forEach((x,k)=>{run.push(x);const mine=at.filter(p=>squash(x).includes(p.after));
      if(mine.length){flush();html+=mine.map(p=>kit.html(p,dest)).join('');at.splice(0,at.length,...at.filter(p=>!mine.includes(p)));}
      if(k===paras.length-2&&free.length){flush();html+=free.map(p=>kit.html(p,dest)).join('');free.length=0;}});
    flush();
    return html+free.map(p=>kit.html(p,dest)).join('');
  }
  const opener=l.i===0&&!l.pics[0].last?l.pics[0]:null, rest=opener?l.pics.slice(1):l.pics;
  const head=paras.length>1&&rest.length?paras.slice(0,-1).join('\n\n'):l.body, tail=paras.length>1&&rest.length?paras[paras.length-1]:'';
  return (opener?kit.html(opener,dest):'')+studentMarkdown(head)+rest.map(p=>kit.html(p,dest)).join('')+(tail?studentMarkdown(tail):'');
}
/* Keep paragraph pauses and riddle lines. A short page is intentional on a
   Chromebook; it scrolls as necessary at larger zoom, never hides words. */
function splitStory(text){
  /* Pages of about 120-230 words. A scene break ("---") is the best place to turn the page, and never sits at
     the top or bottom of one; a last scrap under 60 words joins the page before (audit 2026-12-10). */
  const groups=text.trim().split(/\r?\n[ \t]*\r?\n/), pages=[], isBreak=g=>/^\s*(?:-{3,}|\*{3,})\s*$/.test(g);
  const words=g=>isBreak(g)?0:g.trim().split(/\s+/).length;
  let acc=[], n=0;
  const close=()=>{while(acc.length&&isBreak(acc[acc.length-1]))acc.pop();if(acc.length)pages.push(acc);acc=[];n=0;};
  groups.forEach((g,k)=>{
    if(isBreak(g)){ if(n>=120)close(); else if(acc.length)acc.push(g); return; }
    const w=words(g);
    if(n>=120&&n+w>230)close();
    acc.push(g); n+=w;
  });
  if(acc.length){const tail=acc.filter(g=>!isBreak(g)).reduce((t,g)=>t+words(g),0);
    if(tail<60&&pages.length){pages[pages.length-1].push('---',...acc);acc=[];}else close();}
  return pages.map(p=>{while(p.length&&isBreak(p[0]))p.shift();while(p.length&&isBreak(p[p.length-1]))p.pop();return p.join('\n\n');});
}
const bookTools='<div class="reader-tools"><button type="button" class="button" data-bookmark hidden>Bookmark page</button><details class="reader-look" data-reading-look hidden><summary>Reading settings</summary><div class="reader-choices"><label>Font<select aria-label="Font" data-reading-pref="type"><option value="book">Book serif</option><option value="clear">Clear sans</option><option value="wide">Wide text</option></select></label><label>Text size<select aria-label="Text size" data-reading-pref="size"><option value="small">Smaller</option><option value="medium">Medium</option><option value="standard" selected>Standard</option><option value="large">Large</option><option value="largest">Largest</option></select></label><label>Paper<select aria-label="Paper" data-reading-pref="paper"><option value="warm">Warm paper</option><option value="white">White paper</option><option value="night">Night</option></select></label></div></details></div>';
const leafHeader=(label,i,n)=>'<div class="page-head"><div><p class="kicker">'+esc(label)+'</p><span>Page '+i+' of '+n+'</span></div>'+bookTools+'</div><p class="status" data-book-status role="status"></p>';
function turns(prev,next,home){
  return '<nav class="actions" aria-label="Turn pages">'+(prev?'<a class="button" rel="prev" href="'+prev+'">← Previous page</a>':'')+(next?'<a class="button" rel="next" href="'+next+'">Next page →</a>':'<a class="button" href="'+home+'">Finished reading</a>')+'</nav>';
}
function buildShelf(dest,hasAleph){
  const {out,problems}=require('./core/texts.js').load();
  if(problems.length)throw new Error('Student shelf needs valid school texts.');
  fs.mkdirSync(dest,{recursive:true});
  fs.copyFileSync(path.join(__dirname,'../web/student-library/reader.js'),path.join(dest,'reader.js'));
  const cards={kodesh:[],stories:[],discover:[]};
  function spine(book,title,type,href,tone,mark) {
    return '<section><a class="spine" data-tone="'+tone+'" href="'+esc(href)+'" data-book-resume="'+book+'"><span class="spine-emblem" aria-hidden="true">'+mark+'</span><strong>'+esc(title)+'</strong><span class="spine-band" aria-hidden="true"></span><span class="spine-type">'+esc(type)+'</span><span class="spine-action" data-book-action>Open book</span></a></section>';
  }
  if(hasAleph)for(const b of BOOKS){
    const href='/read/code-aleph/'+(b.dir?b.dir+'/':'');
    if(b.num===1||fs.existsSync(path.join(dest,'..','code-aleph',b.dir,'index.html')))cards.stories.push(spine(b.handle,b.title,'Code Aleph · Book '+b.num,href,b.tone,b.mark));
  }
  for(const [j,[id,collection,kind,label]] of SHORTS.entries()){
    const t=out.find(t=>t.id===id);
    if(!t||t.source!=='original'||t.kind!==kind||!t.pages.length||t.pages.length>9)throw new Error('Not an eligible school original: '+id);
    const book='story'+(j+1), filenames=t.pages.map((_,i)=>book+'-p'+(i+1)+'.html');
    cards[collection].push(spine(book,t.title,label,filenames[0],['green','amber','plum','amber','blue','green','amber'][j],['✦','❖','✿','✧','◆','✦','❖'][j]));
    for(const [i,pg] of t.pages.entries()){
      const body=pg.map(p=>'<p dir="auto">'+(p.who?'<strong>'+esc(p.who)+'</strong> ':'' )+esc(p.s.join(' '))+'</p>').join('');
      fs.writeFileSync(path.join(dest,filenames[i]),page(t.title,false,leafHeader(label,i+1,t.pages.length)+'<h1>'+esc(t.title)+'</h1><article class="story">'+body+'</article>'+turns(filenames[i-1],filenames[i+1],'./'),'leaf'));
    }
  }
  function casework(id,title,desc){
    const gilded=id==='kodesh';
    return '<section id="'+id+'" class="collection'+(gilded?' collection-kodesh':'')+'" aria-labelledby="'+id+'-label"><div class="collection-head"><h2 id="'+id+'-label">'+(gilded?'<i aria-hidden="true">✦</i>':'')+title+(gilded?'<i aria-hidden="true">✦</i>':'')+'</h2><p>'+desc+'</p></div><div class="shelf" role="group" aria-label="'+title+' books">'+cards[id].join('')+'</div></section>';
  }
  const contents=casework('kodesh','Kodesh','Torah and the Jewish year')+casework('stories','Stories','Adventures, mysteries and early readers')+casework('discover','Discover','Read about how the world works');
  const comics='<section id="comics" class="collection" aria-labelledby="comics-label"><div class="collection-head"><h2 id="comics-label">Comics</h2><p>A shelf reserved for illustrated stories</p></div><div class="comics-box"><svg viewBox="0 0 60 60" aria-hidden="true" fill="none" stroke="#f5dca8" stroke-width="2"><rect x="8" y="10" width="43" height="39" rx="4"/><path d="M15 17h29v23H15z M31 17v23 M15 30h16 M31 25h13"/></svg><p><b>Coming later</b>We’re saving this spot for Tashbar comics.</p></div></section>';
  const welcome='<div class="library-welcome"><p class="kicker">Tashbar’s own books</p><h1>Take a book out</h1><p>Pick a spine. Read whenever you like.</p><nav class="room-index" aria-label="Library sections"><a href="#kodesh">Kodesh</a><a href="#stories">Stories</a><a href="#discover">Discover</a><a href="#comics">Comics</a></nav></div>';
  fs.writeFileSync(path.join(dest,'index.html'),page('Tashbar Library',false,welcome+contents+comics+'<p class="shelf-note">Read for fun. Nothing is due.</p>','shelf'));
  return Object.values(cards).reduce((n,l)=>n+l.length,0);
}
module.exports = {build,buildShelf,splitStory,BOOKS};
