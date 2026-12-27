"""Recomputes every answer of the topic g10-probability from the question, by exact enumeration or exact fractions.
Run: uv run --with sympy python scripts/verify/g10-probability.py"""
from fractions import Fraction as F
from itertools import product
from math import comb
from _exercises import Checker

c = Checker('g10-probability')
D = range(1, 7)
dice2 = list(product(D, D))
def P(space, ok): space = list(space); return F(sum(1 for w in space if ok(w)), len(space))
def tree(stages):
    """Exact distribution of a tree. stages(path) gives {result: probability}, or None at an end."""
    out, todo = {}, [((), F(1))]
    while todo:
        path, p = todo.pop(); nxt = stages(path)
        if nxt is None: out[path] = out.get(path, 0) + p; continue
        assert sum(nxt.values()) == 1, path
        todo += [(path + (k,), p * q) for k, q in nxt.items() if q]
    assert sum(out.values()) == 1
    return out
def total(t, ok): return sum((p for w, p in t.items() if ok(w)), F(0))
def given(t, a, b): return total(t, lambda w: a(w) and b(w)) / total(t, b)
def draw(box, k, back=False):
    """k balls, one after another. box: {colour: how many}."""
    def st(path):
        if len(path) == k: return None
        left = {q: n - (0 if back else path.count(q)) for q, n in box.items()}; s = sum(left.values())
        return {q: F(n, s) for q, n in left.items()}
    return tree(st)
def fixed(ps):
    """Independent stages with the chances ps of success (1)."""
    return tree(lambda w: None if len(w) == len(ps) else {1: F(ps[len(w)]), 0: 1 - F(ps[len(w)])})
def two(a, p, q):
    """Two sources: a is the chance of source A, p and q the chances of B after A and after not A."""
    a, p, q = F(a), F(p), F(q); return tree(lambda w: None if len(w) == 2 else {'A': a, 'O': 1 - a} if not w else {'B': p if w[0] == 'A' else q, 'N': 1 - (p if w[0] == 'A' else q)})
A, B = (lambda w: w[0] == 'A'), (lambda w: w[1] == 'B')
def solve(f, lo=0, hi=1000):
    """All whole solutions of f(n) in a range."""
    return [n for n in range(lo, hi) if f(n)]

# ---------- 01-events ----------
c.num(100, P(D, lambda x: x > 4), P(D, lambda x: 6 % x == 0))
box = ['r'] * 4 + ['g'] * 6
c.choice(101, 0, [P(box, lambda x: x in s) == 1 for s in ('r', 'b', 'rg', 'g')]); c.num(101, None, P(box, lambda x: x == 'b'))
c.num(102, P(dice2, lambda w: sum(w) == 8), P(dice2, lambda w: sum(w) >= 10))
cd = list(product('HT', D)); c.num(103, len(cd), P(cd, lambda w: w[0] == 'H' and w[1] % 2 == 0))
n = solve(lambda n: n and F(8, n) == F(2, 5))[0]; c.num(104, n, solve(lambda k: F(8 + k, n + k) == F(1, 2))[0])
df = [P(dice2, lambda w: abs(w[0] - w[1]) == k) for k in range(6)]; c.choice(105, 0, [df[k] == max(df) for k in range(4)]); c.num(105, None, max(df))
c.num(106, P('הסתברות', lambda x: x == 'ת'))
co = list(product('HT', repeat=2)); c.choice(107, 0, [P(co, lambda w: len(set(w)) == 2) == v for v in (F(1, 3), F(1, 2), F(1, 4), F(3, 4))])
c.num(108, P(range(1, 26), lambda x: x % 4 == 0)); c.choice(109, 0, [not 0 <= v <= 1 for v in (0, 1, F(3, 7), F(7, 5))])
c.num(110, 1 - F('0.35'), 1 - F(4, 9))
S = set(range(6)); at3 = {x for x in S if x >= 3}
c.choice(111, 0, [s == S - at3 for s in ({x for x in S if x <= 3}, {2}, {x for x in S if x <= 2}, {x for x in S if x > 3})]); c.num(111, None, F(1, 1 + 3))
c3 = list(product('HT', repeat=3)); c.num(112, P(c3, lambda w: 'H' not in w), P(c3, lambda w: 'H' in w))
c.num(113, P(dice2, lambda w: 6 not in w), P(dice2, lambda w: 6 in w)); c.ok('11/36 under a third', F(11, 36) < F(1, 3))
c.num(114, sum(x % 6 == 0 for x in range(1, 51)), P(range(1, 51), lambda x: x % 6)); x = (1 - F('0.24')) / 2; c.num(115, x); c.ok('115', (1 - x) - x == F('0.24'))
L5 = list(product([0, 1], repeat=5)); notall = {w for w in L5 if not all(w)}
c.choice(116, 0, [{w for w in L5 if f(w)} == notall for f in (lambda w: not any(w), lambda w: sum(w) < 5, lambda w: sum(w) == 4, lambda w: sum(w) < 2.5)])
c.num(117, 1 - F(3, 20)); c.num(118, P(co, lambda w: 'T' in w)); c.num(119, P(dice2, lambda w: sum(w) > 2))
R = range(1, 13); c.num(120, sum(x % 6 == 0 for x in R), sum(x % 2 == 0 or x % 3 == 0 for x in R), P(R, lambda x: x % 2 == 0 or x % 3 == 0))
c.num(121, 14 + 6, F(29, 14 + 6 + 9 + 11), F(11, 40)); s = F('0.2') + F('0.35') + F('0.15'); c.num(122, s, 12 / (1 - s))
i = F('0.6') + F('0.45') - F('0.8'); c.num(123, i, F('0.6') - i)
def meet(pa, pb):
    """Smallest and largest intersection, by moving the second interval inside [0, 100]."""
    a, b = round(pa * 100), round(pb * 100); v = [len(set(range(a)) & set(range(k, k + b))) for k in range(101 - b)]; return F(min(v), 100), F(max(v), 100)
lo, hi = meet(.7, .4); c.choice(124, 0, [lo > 0, hi == 0, lo == hi == F(28, 100), lo == 0 < hi]); c.ok('124 min', lo == F(1, 10))
lo, hi = meet(.7, .5); c.num(125, hi, lo)
c.num(126, F(5 + 3 - 1, 10))
ev = lambda f: {x for x in D if f(x)}; even = ev(lambda x: x % 2 == 0)
c.choice(127, 0, [not (a & b) for a, b in ((even, {4, 5, 6}), ({1, 2, 3}, {1, 3, 5}), ({3, 6}, even), (even, {5}))])
c.num(128, F('0.55') - F('0.2')); c.num(129, P(range(1, 21), lambda x: x % 4 == 0 or x % 5 == 0))
c.num(130, F(56, 84 + 56 + 35 + 25), 1 - F(84, 200)); c.num(131, F(14, 40), F(12 + 8, 6 + 14 + 12 + 8)); c.num(132, F(3 * 3, 10 * 6))
c.num(133, F(2**2, 6**2), F(6**2 - 4**2, 6**2)); c.ok('133 biggest', 20 > 16)
def tail(n, k, p): return sum(comb(n, j) * p**j * (1 - p)**(n - j) for j in range(k, n + 1))
p1, z2 = tail(20, 5, F(1, 6)), (1500 - 1000) / (6000 * 5 / 36)**.5
c.choice(134, 0, [False, p1 > F(1, 5) and z2 > 10, False, False]); c.num(134, None, 6000 * F(1, 6)); c.num(135, solve(lambda k: F(k * k, 100) == F(1, 4))[0], 720 * F(3, 4))
c.num(136, F(45, 180)); c.choice(137, 0, [F(1, 2)**2 == v for v in (F(1, 2), F(1, 4), F(1, 8), F(3, 4))]); c.num(138, min(range(11), key=lambda k: abs(F(k, 10) - F(302, 1000))))
t7 = tail(10, 7, F(1, 2)); c.close('7 or more heads of 10', t7, .17, .005); c.choice(139, 0, [False, False, t7 > F(1, 10), False])
R4 = {'a': F(1, 10), 'ab': F(2, 10), 'b': F(3, 10), '': F(4, 10)}; q = lambda f: sum(v for k, v in R4.items() if f(k))
pA, pB, pI, pU = q(lambda k: 'a' in k), q(lambda k: 'b' in k), R4['ab'], 1 - R4['']
c.choice(140, 0, [v == R4['a'] + R4['b'] for v in (pU, pI, pU - pI, 1 - pI)]); c.choice(140, 1, [v == R4[''] for v in (1 - pA, 1 - pI, 2 - pA - pB, 1 - pU)])
c.num(141, 1 - (F('0.4') + F('0.25') - F('0.1')), F('0.25') - F('0.1')); i = F('0.7') + F('0.5') - F('0.9'); c.num(142, i, F('0.9') - i)
ee, e6 = (lambda w: sum(w) % 2 == 0), (lambda w: 6 in w); c.num(143, P(dice2, e6), P(dice2, lambda w: ee(w) and e6(w)), P(dice2, lambda w: ee(w) or e6(w)))
bk = [0] * 12 + [1] * 20 + [2] * 24 + [3] * 16 + [4] * 8; c.ok('80 students', len(bk) == 80)
c.num(144, F(sum(bk), 80), P(bk, lambda x: x >= 2), P(bk, lambda x: 2 <= x <= 3)); u = P(bk, lambda x: x >= 2 or x <= 3); c.choice(144, 3, [u == 1, u == F(3, 2), u == F(1, 2), u == F(9, 10)])
x = F('0.6') / 3; c.num(145, x, max(F(0), x + F('0.1') + F('0.5') - (1 - 2 * x))); c.ok('145', 2 * x + x + F('0.1') + F('0.3') == 1)
c.choice(146, 0, [not m for m in (True, True, True, False)]); c.num(147, 1 - F('0.7')); c.num(148, P(range(1, 31), lambda x: (x % 2 == 0) != (x % 3 == 0))); c.num(149, F('0.8') - F('0.65'))
# numbers in the text
c.ok('sum 7', P(dice2, lambda w: sum(w) == 7) == F(1, 6) and P(dice2, lambda w: sum(w) == 12) == F(1, 36)); c.ok('white quarter', F(6, 24) == F(1, 4)); c.ok('not equal', P(dice2, lambda w: w[0] != w[1]) == F(30, 36))
c.ok('a 5', P(dice2, lambda w: 5 in w) == F(11, 36)); c.ok('siblings', 9 + 8 == 17 and 8 + 7 == 15 and 9 + 8 + 7 + 6 == 30); c.ok('0.15', F('0.5') + F('0.4') - F('0.75') == F('0.15')); c.ok('meet', meet(.6, .3) == (0, F(3, 10)))
c.ok('nail', F(248, 400) == F('0.62')); c.ok('bikes', 19 + 11 + 9 + 7 + 4 == 50 and F(20, 50) == F('0.4')); c.ok('dogs', F('0.4') + F('0.3') - F('0.55') == F('0.15')); c.ok('neg', F('0.55') + F('0.35') - F('0.75') == F('0.15') and F('0.4') + F('0.2') + F('0.15') + F('0.25') == 1)
c.ok('messages', 22 + 8 + 6 + 4 == 40 and F(18, 40) + F(36, 40) - F(14, 40) == 1)

#NEXT
c.done()
