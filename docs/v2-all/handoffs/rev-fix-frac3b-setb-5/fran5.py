# REV-FIX-FRAC3B-SETB-5 analyzer (reviewer's own, not franalyze2.py). Input: frplay5.cjs FRDUMP json files.
# Per load: sets A (1), B (2), C (3); the reteach = questions between 'Learn it again' and the first set-C question
# (we2, Who's right?, has no short: it works out 1/2 = 3/6).
import json, sys, re
def pq(e):
    m = re.search(r'(\d+)/(\d+)/(\d+)', e.get('short') or '')
    if not m: return None
    p = tuple(map(int, m.groups())); k = 'same' if e.get('then') else (e.get('short') or '').split(' ')[0]
    return k, p
ans = lambda p: (p[0] * p[2] // p[1], p[2])
T = {}; rows = []
def c(k, n=1): T[k] = T.get(k, 0) + n
for f in sys.argv[1:]:
    D = json.load(open(f)); A = D['asked']; c('loads'); c('page errors', len(D['errs']))
    if not D['retaught']: c('no Learn it again'); continue
    sets = {s: [pq(e) for e in A if e.get('set') == s and pq(e)] for s in (1, 2, 3)}
    i0 = next(i for i, e in enumerate(A) if e.get('btn')); i3 = next((i for i, e in enumerate(A) if e.get('set') == 3), len(A))
    rt = [pq(e) for e in A[i0:i3] if pq(e)] + [('who', (1, 2, 6)) for e in A[i0:i3] if e.get('id') == 'we2']
    if len(sets[3]) < 6: c('set C short (' + str(len(sets[3])) + ')')
    for s in (1, 2, 3):
        a = [ans(p) for _, p in sets[s]]; c('same answer twice in set ' + 'ABC'[s - 1], len(a) - len(set(a)))
        c('more than 2 halves in set ' + 'ABC'[s - 1], max(0, sum(1 for _, p in sets[s] if p[0] * 2 == p[1]) - 2))
    C = sets[3]; rta = {ans(p) for _, p in rt}; rtq = set(rt)
    c('C identical to a reteach question', sum(1 for q in C if q in rtq))
    c('C answer shown in the reteach', sum(1 for _, p in C if ans(p) in rta))
    c('C repeats a B question', sum(1 for q in C if q in set(sets[2])))
    c('C repeats an A question', sum(1 for q in C if q in set(sets[1])))
    c('B repeats an A question', sum(1 for q in sets[2] if q in set(sets[1])))
    if C and rt and ans(C[0][1]) == ans(rt[-1][1]): c('C Q1 answer = the reteach\'s last')
    rows.append(f.split('/')[-1] + '  A ' + ' '.join(k + ' ' + '/'.join(map(str, p)) for k, p in sets[1]) + '\n   B ' + ' '.join(k + ' ' + '/'.join(map(str, p)) for k, p in sets[2]) +
                '\n   RT ' + ' '.join(k + ' ' + '/'.join(map(str, p)) for k, p in rt) + '\n   C ' + ' '.join(k + ' ' + '/'.join(map(str, p)) for k, p in C))
print('\n'.join(rows)); print(json.dumps(T, indent=1))
