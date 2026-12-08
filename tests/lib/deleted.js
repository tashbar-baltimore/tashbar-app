/* DELETED, NOT HIDDEN (HoS 2026-12-02: "I need things actually deleted, not just covered up ... delete all the old layers, all the old
   tabs and old stuff"). The one-door cleanup deletes old files and old routes for good. This check fails if one comes back.
   Add a line to GONE in the same pull request that deletes something. Static: reads the files, opens no page. */
const fs = require('fs'), path = require('path');
const GONE = [
  /* 1. the old Pathfinder pages (Pathfinder is paused; the staff report is on the boy's page in the staff portal, PortalBoy.html) */
  { files: ['PathfinderPage.html', 'PathfinderUxPage.html', 'PathfinderQuest.html', 'PathfinderKodeshUI.html', 'PathfinderArtUI.html', 'PathfinderMore.html', 'PathfinderTapUI.html'],
    code: [[/function pfDoGet_\(/, 'the old Pathfinder page route (pfDoGet_)'], [/'pfstaff'|\bpfstaff\s*:/, 'the old Pathfinder report page (pfstaff)'], [/'\?pf=1/, 'a link to the old Pathfinder page (?pf=1)']] }
  /* 2. the old sign-in layers (one sign-in screen: src/SignIn.html) and the old corner menu / floating Sign out (SignOutBar.html keeps the engine) */
  ,{ files: ['HomePage.html', 'SignInEnergy.html', 'Warp3D.html', 'CalmScreens.html'],
    code: [[/id='w3d'|cv\.id='w3d'/, 'the 3D galaxy canvas (#w3d)'], [/id='sg6bg'|bg\.id='sg6bg'/, 'the night-sky sign-in (#sg6bg)'], [/Play HYPE music/, 'the HYPE music button on the sign-in'],
      [/fb\.className='tl-out'/, 'the floating Sign out button (.tl-out)'], [/window\.__TLMENU/, 'the old corner menu (#tlmenu)'], [/createHtmlOutputFromFile\('(HomePage|SignInEnergy|Warp3D|CalmScreens)'\)/, 'an old sign-in layer joined to the page'],
      [/tlSound_\(tlTheme_\(page, 'boy'\)\)\)\s*\.setTitle\('Tashbar Learning · Middle School'\)/, 'the floating 🎵 guest sound button on the boy page (tlSound_ in sgQuest_)']] }
  /* 3. the old home's helper code (HomePlus keeps the effects switch and FX, HomeLift the Olam Haba cloud and sheet, LblGateUI the level gate) */
  ,{ code: [[/\.hlband|class="hlband"/, 'the old home chizuk band (HomeLift)'], [/\.hlmq\b/, 'the old home word strip (HomeLift)'], [/#pf-gate/, 'the old Pathfinder gate colors'],
      [/HP\._brand|class="hpbrand"/, 'the old sign-in logo wrapper (HomePlus brand())'], [/id='tlinsp'|d\.id='tlinsp'|#tlinsp/, 'the old home "thought for today" ribbon (Shine)'],
      [/className='tlpanels'|\.tlpanels\b/, 'the old home "More worlds" panel row (Shine)'], [/#app:has\(>header\.hero\)/, 'the old home order rules (Shine)'],
      [/lg-today|function filterLib\(|function decorate\(\)\{\s*if\(!LG/, 'the old home Today box and Library filters (LblGateUI)'], [/getElementById\('hlx-lib'\)|#hlx-shelf/, 'the old Library shelf (hlx-*)'],
      [/\.hptile\b/, 'an old home tile (hptile)'], [/#tlmenu\b/, 'the old corner menu (#tlmenu)'], [/\.tl-out\b/, 'the old floating Sign out (.tl-out)']] }
  /* 4. QuestPage: the old sign-in card, the old hub helpers and the old end-of-lesson pieces (one result screen in the new look) */
  ,{ code: [[/class="si2"|\.si2\b|class="pad2|\.keys2\b|class="waiting"/, 'the old sign-in card (QuestPage vSignin)'], [/window\.TL_SIGNIN_SHELL/, 'the old sign-in off switch (it brought back the old card)'],
      [/function ladderHTML\(|function badgeCard\(|function ringSVG\(/, 'the old hub helpers (level ladder, badge cards, ring)'], [/function jRevealHTML\(|id=\\?"journey-css/, 'the old journey map and its new-land reveal'],
      [/class="pay slip"|class="res-xp|function badgeHTML\(/, 'the old end-of-lesson bank slip, level bar and badge cards'], [/K\.pop\(\{ id:'shm-pay'/, 'the paycheck pop-up over the result screen (My money shows the lines)']] }
  /* 5. speed: the whole-page watchers in the lesson kit, LessonPop, Helpers, HomeLift, Activities and ScreenFit (one shared page watcher, TL_WATCH in SignOutBar; ScreenFit keeps its own only on the staff page, which has no SignOutBar) */
  ,{ code: [[/new MutationObserver\(\(\)=>add\(\)\)\.observe\(document\.documentElement/, 'the Helpers whole-page watcher'], [/new MutationObserver\(\(\)=>\{ mark\(\); \}\)\.observe\(document\.body/, 'the LessonPop whole-page watcher'],
      [/TL_WATCH\(fn\); else new MutationObserver\(fn\)|\}\); \} \}\)\.observe\(document\.getElementById\('app'\)/, 'the Activities whole-page watcher'],
      [/new MutationObserver\(soon\)\.observe\(document\.body,\{childList:true,subtree:true,characterData:true\}\); \}catch\(e\)\{ setInterval\(pass/, 'the lesson kit whole-page watcher']] }
  /* 6. the old home's level-panel chain (every lesson pack adds its panel with TL_SUBJECT; SHK.subjects is the one list) and the old "Find your level" cards */
  ,{ code: [[/window\.tlFindLevelCard\s*=|function tlFindLevelCard\(|_find=window\.tlFindLevelCard/, 'the old level-panel chain (tlFindLevelCard)'], [/window\.tlFindReadLevel\s*=|class="tlfind"/, 'the old "Find your level" cards and reading check']] }
  /* 8. the old teacher page (written work is checked on his page in the staff portal: PortalBoy, msWritingList / msWritingMark) and its route */
  ,{ files: ['MiddleSchoolPage.html'],
    code: [[/function msDoGet_\(|msDoGet_\(e\)/, 'the old teacher page route (msDoGet_)'], [/p\.staff === '1' && p\.old === '1'|\?ms=1&staff=1&old=1/, 'a link to the old teacher page (?ms=1&staff=1&old=1)'],
      [/function (msSignIn|msEvidence|msReset|msSetRange|msPhotoList|msPhotoMark)\(/, 'a server call only the old teacher page used']] }
  /* 9. the old full-screen frames of Kodesh Quest, Block Builders and the Chumash & Timeline Lab (each opens in a shell page now: SHK.host in ShCity.html)
     and their floating doors over the old home and map */
  ,{ code: [[/ov\.className='kkov'|class="kkcard"|window\.tlKinderKriyah\s*=|window\.tlKQNodes\s*=/, 'the old Kodesh Quest pop-up, home card and land buttons (KinderKriyah.html)'],
      [/X\.openBook\s*=|d\.id='bbx-door'|class="bbx-top"|body\.bbx-open>/, 'the old Block Builders frame, its dark top bar and the floating Workbook button'],
      [/X\.openLab\s*=|d\.id='clab-door'|class="clab-top"/, 'the old Chumash Lab frame, its top bar and the floating Lab button']] }
  /* 10. the old Daily Mix and Keep it strong screens (both play as a round, SHK.round in ShellKit.html, and land on one shell page; the engines are TL_SPACED and tlMastery) */
  ,{ code: [[/window\.TLREVIEW\s*=|TLREVIEW\.(startMix|start|due)\(|class="rvcard"|data-rvmix|data-rvfix|class="rvbtn/, 'the old Daily Mix card, start and result-screen buttons (TLREVIEW, Review.html)'],
      [/window\.tlMasteryQuick\s*=|tlMasteryQuick\(/, 'the old Keep it strong start with its pop-ups before and after (tlMasteryQuick, MasteryReview.html)']] }
  /* 11. the old pieces that floated over every lesson: the learning clock, the "MY MONEY" box and the cloud in the corner (the lesson's own top bar holds the clock, the money meter and the cloud: ShellKit lessonTop) */
  ,{ code: [[/id='tlclock'|el\.id='tlclock'|#tlclock\{/, 'the old floating learning clock (#tlclock, Shine.html)'], [/p\.id='tlcash'|#tlcash\.shm-badge/, 'the old floating "MY MONEY" box (#tlcash, ShMoney.html)'],
      [/tlplay #ohsky#ohsky#ohsky/, 'the Olam Haba cloud waiting in the lesson corner (now in the lesson top bar)']] }
  /* 12. Learn's three doors to find a lesson (HoS 2026-12-03: one door "My lessons", ShWork.html shw-lessons, with All lessons, My subjects and the skill tree)
     and the second, doorless skill tree in Me (its subject chips moved into My lessons) */
  ,{ code: [[/data-shw="subjects"|id:'shw-subjects'|function openSubjects\(/, 'the separate My subjects door and page on Learn'], [/data-shw="tree"|id:'shw-tree'|function openTree\(/, 'the separate Skill tree door and page on Learn'],
      [/data-shp="lessons"|'profile-lessons'/, 'the separate All my lessons door and page'], [/'profile-tree'|data-shp="treew"/, 'the second skill tree in Me (ShProfile)']] }
];
module.exports = function () {
  const root = path.join(__dirname, '..', '..'), fails = [], oks = [];
  const src = fs.readdirSync(path.join(root, 'src')).filter(f => /\.(html|js)$/.test(f)).map(f => ['src/' + f, fs.readFileSync(path.join(root, 'src', f), 'utf8')]);
  const web = ['web/boot.js', 'web/build.js'].filter(f => fs.existsSync(path.join(root, f))).map(f => [f, fs.readFileSync(path.join(root, f), 'utf8')]);
  let n = 0;
  GONE.forEach(g => {
    (g.files || []).forEach(f => { n++; if (fs.existsSync(path.join(root, 'src', f))) fails.push('deleted for good: src/' + f + ' is back (docs/ONE-DOOR.md)'); });
    (g.code || []).forEach(([re, what]) => { n++; src.concat(web).forEach(([f, t]) => { if (re.test(t)) fails.push('deleted for good: ' + what + ' is back in ' + f); }); });
  });
  if (!fails.length) oks.push('deleted for good: ' + n + ' old files and routes stay gone');
  return { fails, oks };
};
