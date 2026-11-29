/* ROW GUARD (HoS 2026-11-29: "make it that even if new accounts join the work, or we reawaken old accounts, they won't fall into the same problems").
   A pull request titled "New Lessons <ROW> batch ..." goes in only for the builder who holds that row on docs/lesson-redesign/BOARD.md.
   Why: two builders once redid the same 10 lessons at the same time; one had never claimed the row. This check makes the claim real.
   It passes when ONE of these is true:
     1. On main, the row is TAKEN and its owner's session link is the session of a commit in this pull request (the "Claude-Session:" line), or
     2. On main, the row is OPEN (no owner yet), and this pull request itself claims it: its own BOARD.md row is TAKEN with the session of one of its commits, or
     3. A person put the label "row-ok" on the pull request (the HoS's way to let one through).
   Any other pull request (not a New Lessons batch) is not checked. Run in CI by .github/workflows/test.yml (job "row guard"):
     REPO=owner/name PR=<number> node tools/lesson-redesign/rowguard.js      (or BRANCH=<branch> instead of PR)
   Needs the gh command with a token (GH_TOKEN). Prints one plain line saying why it passed or failed. */
const { execSync } = require('child_process');
const sh = c => execSync(c, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const REPO = process.env.REPO, BRANCH = process.env.BRANCH || '';
let PR = process.env.PR || '';
const done = (ok, msg) => { console.log((ok ? 'ok    ' : 'FAIL  ') + msg); process.exit(ok ? 0 : 1); };

if (!PR && BRANCH) PR = sh(`gh api "repos/${REPO}/pulls?state=open&head=${REPO.split('/')[0]}:${BRANCH}" --jq '.[0].number // empty'`).trim();
if (!PR) done(true, 'row guard: no pull request for this run, nothing to check.');
const pr = JSON.parse(sh(`gh api repos/${REPO}/pulls/${PR}`));
const m = /^New Lessons ([A-Z][0-9]+) batch/i.exec(pr.title || '');
if (!m) done(true, `row guard: #${PR} is not a "New Lessons <row> batch" pull request, nothing to check.`);
const row = m[1].toUpperCase();
if ((pr.labels || []).some(l => l.name === 'row-ok')) done(true, `row guard: #${PR} (row ${row}) has the label row-ok.`);

const sessions = new Set();
sh(`gh api --paginate repos/${REPO}/pulls/${PR}/commits --jq '.[].commit.message'`).split('\n')
  .forEach(l => { const s = /^\s*Claude-Session:.*?(session_[A-Za-z0-9]+)/.exec(l); if (s) sessions.add(s[1]); });
const board = ref => { try { return sh(`gh api "repos/${REPO}/contents/docs/lesson-redesign/BOARD.md?ref=${ref}" -H "Accept: application/vnd.github.raw"`); } catch (e) { return ''; } };
const rowOf = text => { const lines = text.split('\n'), line = lines.find(l => l.split('|').map(x => x.trim())[1] === row); if (!line) return null;
  /* the columns are found by their headings (Round 1 and Round 2 boards differ): the header row above the row that has "Status" */
  const hdr = lines.slice(0, lines.indexOf(line)).reverse().find(l => /\|\s*Status\s*\|/.test(l)) || '', h = hdr.split('|').map(x => x.trim());
  const c = line.split('|').map(x => x.trim()), si = h.indexOf('Status') > 0 ? h.indexOf('Status') : 5, oi = h.findIndex(x => /^Owner/.test(x)) > 0 ? h.findIndex(x => /^Owner/.test(x)) : 6;
  return { status: c[si] || '', owner: ((c[oi] || '').match(/session_[A-Za-z0-9]+/) || [''])[0] }; };

const onMain = rowOf(board('main'));
if (!onMain) done(true, `row guard: row ${row} is not on BOARD.md, nothing to check.`);
const mine = s => s && sessions.has(s);
if (/^TAKEN/i.test(onMain.status) && mine(onMain.owner)) done(true, `row guard: row ${row} is TAKEN by this builder (${onMain.owner}).`);
if (/^OPEN/i.test(onMain.status) || !onMain.owner) {
  const here = rowOf(board(pr.head.sha));
  if (here && /^TAKEN/i.test(here.status) && mine(here.owner)) done(true, `row guard: row ${row} was OPEN and this pull request claims it (${here.owner}).`);
}
done(false, `row guard: row ${row} on BOARD.md is "${onMain.status}"${onMain.owner ? ' and belongs to ' + onMain.owner : ''}, but this pull request's commits come from ` +
  (sessions.size ? [...sessions].join(', ') : 'no Claude session') + '. Claim the row first (BOARD.md, "How to claim"), or take over a stale row with a claim pull request, ' +
  'then push again. Commits must end with your "Claude-Session:" line. (The HoS can let one through with the label row-ok.)');
