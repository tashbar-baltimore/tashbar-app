/* DELETED, NOT HIDDEN (HoS 2026-12-02: "I need things actually deleted, not just covered up ... delete all the old layers, all the old
   tabs and old stuff"). The one-door cleanup deletes old files and old routes for good. This check fails if one comes back.
   Add a line to GONE in the same pull request that deletes something. Static: reads the files, opens no page. */
const fs = require('fs'), path = require('path');
const GONE = [
  /* 1. the old Pathfinder pages (Pathfinder is paused; the staff report is on the boy's page in the staff portal, PortalBoy.html) */
  { files: ['PathfinderPage.html', 'PathfinderUxPage.html', 'PathfinderQuest.html', 'PathfinderKodeshUI.html', 'PathfinderArtUI.html', 'PathfinderMore.html', 'PathfinderTapUI.html'],
    code: [[/function pfDoGet_\(/, 'the old Pathfinder page route (pfDoGet_)'], [/'pfstaff'|\bpfstaff\s*:/, 'the old Pathfinder report page (pfstaff)'], [/'\?pf=1/, 'a link to the old Pathfinder page (?pf=1)']] }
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
