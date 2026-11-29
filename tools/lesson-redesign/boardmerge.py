"""BOARD MERGE (HoS 2026-11-29): finish a merge of main into a pull request branch when the only clash is docs/lesson-redesign/BOARD.md.
Many builders edit the same board file, so their pull requests clash with each other and sit stuck even when their tests pass.
This keeps main's board and puts back only the rows THIS pull request changed (its own row updates), so nobody's row is lost.
Run inside a stopped merge (git merge origin/main reported a conflict):  python3 tools/lesson-redesign/boardmerge.py
Exit 0 = BOARD.md resolved and staged. Exit 1 = it could not (the caller aborts the merge and asks a builder)."""
import subprocess, sys

P = 'docs/lesson-redesign/BOARD.md'


def show(ref):
    try:
        return subprocess.check_output(['git', 'show', ref + ':' + P], text=True)
    except subprocess.CalledProcessError:
        return ''


def rows(text):
    out = {}
    for line in text.split('\n'):
        c = line.split('|')
        k = c[1].strip() if len(c) > 3 else ''
        if line.startswith('| ') and k and k[0].isalpha() and k not in ('Row', 'Seat', '#') and not k.startswith('-') and ' ' not in k:
            out[k] = line
    return out


base_ref = subprocess.check_output(['git', 'merge-base', 'HEAD', 'MERGE_HEAD'], text=True).strip()
ours, theirs, base = show('HEAD'), show('MERGE_HEAD'), show(base_ref)
if not theirs:
    sys.exit(1)
mine, before = rows(ours), rows(base)
changed = {k: v for k, v in mine.items() if before.get(k) != v}
result = []
for line in theirs.split('\n'):
    c = line.split('|')
    key = c[1].strip() if line.startswith('| ') and len(c) > 3 else None
    result.append(changed.get(key, line) if key in changed else line)
open(P, 'w').write('\n'.join(result))
subprocess.check_call(['git', 'add', P])
print('BOARD.md: kept main, put back this pull request\'s rows: ' + (', '.join(sorted(changed)) or 'none'))
