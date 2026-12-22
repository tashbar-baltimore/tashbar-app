/* ONE DOOR (HoS approval, 2026-12-01: "We don't want the busyness ... we don't want ending up in the old places ... nothing lives in two places").
   Rules: docs/ONE-DOOR.md. This check reads the source (no browser) and counts what is still left of the OLD screens:
   - Boys: every way the new shell (src/Sh*.html) still opens an old screen (named old entry points below).
   - Staff: every portal tool that still opens the classic staff screen ('k:...'), every portal tool that is only a description ('info'),
     two portal doors to the same classic tool, the "Classic staff screen" button, and text that talks about the app instead of doing something.
   Each count must be at or below its number in tests/onedoor-baseline.json. The numbers may only go DOWN: when you remove a door,
   lower the number in the same pull request. Never raise a number, never add a name to make a new door pass. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), SRC = path.join(ROOT, 'src');
/* old screens a boy must never be sent to from the new shell (each is a door into old code; rebuild it in the shell instead) */
const OLD_BOY = {
  'old button tour (TLTOUR / pftour)': /TLTOUR|pftour/g,
  'old level check (tlOpenCheck)': /tlOpenCheck/g,
  'old placement pages (tlFindLevel / tlFindReadLevel)': /tlFindReadLevel|tlFindLevel\b/g,
  'old level panels (tlFindLevelCard)': /tlFindLevelCard/g,
  'old Chumash page (tlChm)': /tlChm/g,
  'old mastery review (tlMasteryQuick)': /tlMasteryQuick/g,
  'old Daily Mix (TLREVIEW)': /TLREVIEW/g,
  'old Kinder Kriyah frame (tlKinderKriyah)': /tlKinderKriyah/g,
  'old Block Builders frame (BBX.openBook)': /BBX\.openBook/g,
  'old Chumash Lab frame (CLAB.openLab)': /CLAB\.openLab/g,
  'old music panel (openMusicPanel)': /openMusicPanel/g,
  'old Library (data-bl-open)': /data-bl-open/g,
  'old Store (tlStore)': /tlStore\(/g,
  'old Canteen (data-cno)': /data-cno/g,
  'old map pages (GM.tab)': /GM\.tab/g,
  'old map buttons (data-gmnav)': /data-gmnav/g,
  'old Talk to my Rebbe (tlTalkRebbe)': /tlTalkRebbe/g
};
/* words that talk about the app instead of doing something (HoS: "there shouldn't be anything on it except for what's beneficial") */
const SELF_TALK = /Nothing lives in two places|Every tool has one home|Everything in Tashbar Learning, in one place|Where everything is/g;
function count(text, re) { return (text.match(re) || []).length; }
function measure() {
  const shell = fs.readdirSync(SRC).filter(f => (/^Sh[A-Z][A-Za-z]*\.html$/.test(f) || f === 'ShellKit.html')).sort();
  const boyText = shell.map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n');
  const boy = {}; Object.keys(OLD_BOY).forEach(k => { boy[k] = count(boyText, OLD_BOY[k]); });
  const portal = fs.readFileSync(path.join(SRC, 'StaffPortal.html'), 'utf8');
  const t0 = portal.indexOf('var TOOLS=['), t1 = portal.indexOf('];', t0), tools = t0 >= 0 ? portal.slice(t0, t1) : '';
  const classic = (tools.match(/,'k:[a-z]+/g) || []).map(s => s.slice(4));
  const seen = {}; let dup = 0; classic.forEach(id => { if (seen[id]) dup++; seen[id] = 1; });
  const staff = {
    'portal tools that open the classic staff screen': classic.length,
    'two portal doors to the same classic tool': dup,
    'portal tools that are only a description (info)': count(tools, /,'info'\]/g),
    '"Classic staff screen" button': count(portal, /data-classic=/g),
    'words about the app on the staff portal': count(portal, SELF_TALK)
  };
  const talkBoy = count(boyText, SELF_TALK);
  return { boy, staff, talkBoy, shell, classicIds: Object.keys(seen) };
}
module.exports = function () {
  const fails = [], oks = [], m = measure();
  let base = {}; try { base = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'onedoor-baseline.json'), 'utf8')); } catch (e) { fails.push('one door: tests/onedoor-baseline.json is missing or broken: ' + e.message); return { fails, oks }; }
  const lower = [];
  const check = (group, k, n) => { const b = base[group] && base[group][k];
    if (b == null) { if (n > 0) fails.push('one door: "' + k + '" (' + n + ') has no number in tests/onedoor-baseline.json; a new kind of old door is not allowed (docs/ONE-DOOR.md)'); return; }
    if (n > b) fails.push('one door: ' + group + ' "' + k + '" went UP from ' + b + ' to ' + n + '. Rebuild it in the new screen instead of opening the old one (docs/ONE-DOOR.md); never raise the number.');
    else if (n < b) lower.push(group + ' "' + k + '": ' + b + ' → ' + n); };
  Object.keys(m.boy).forEach(k => check('boy', k, m.boy[k]));
  Object.keys(m.staff).forEach(k => check('staff', k, m.staff[k]));
  if (m.talkBoy) fails.push('one door: the boys\' shell has ' + m.talkBoy + ' line(s) that talk about the app ("Nothing lives in two places" ...); show the thing, not a sentence about it');
  const boyN = Object.values(m.boy).reduce((a, b) => a + b, 0), staffN = m.staff['portal tools that open the classic staff screen'];
  if (!fails.length) oks.push('one door (docs/ONE-DOOR.md): boys\' shell has ' + boyN + ' uses of old screens left, staff portal has ' + staffN + ' tools that still open the classic screen; none went up' + (lower.length ? ' (went down, lower tests/onedoor-baseline.json: ' + lower.join('; ') + ')' : ''));
  return { fails, oks };
};
module.exports.measure = measure;
