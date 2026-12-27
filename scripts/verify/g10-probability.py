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

# ---------- 02-table ----------
def cells(n, ok):
    """All 2x2 tables (ab, a, b, none) of n people that fit the givens."""
    return [(p, q, r, n - p - q - r) for p in range(n + 1) for q in range(n + 1 - p) for r in range(n + 1 - p - q) if ok(p, q, r, n - p - q - r)]
def one(n, ok):
    t = cells(n, ok); assert len(t) == 1, len(t); return t[0]
c.num(200, 14 - 5, F(8 + 5, 32)); c.ok('200', 8 + 10 == 18 and 5 + 9 == 14 and 13 + 19 == 32)
t = one(50, lambda p, q, r, s: p + q == 30 and p + r == 22 and p == 13); c.num(201, t[1], t[2], t[3])
t = one(60, lambda p, q, r, s: p + q == 36 and p + r == 25 and r == 11); c.num(202, t[1], F(t[3], 60))
c.choice(203, 0, [len(x) != 1 for x in (cells(100, lambda p, q, r, s: p + q == 40 and p + r == 70), cells(100, lambda p, q, r, s: p + q == 40 and p + r == 70 and p == 20), cells(100, lambda p, q, r, s: p + q == 40 and p == 20 and s == 10), cells(100, lambda p, q, r, s: q == 20 and r == 50 and p == 20))])
t = one(90, lambda p, q, r, s: p + q == 2 * (r + s) and p + r == 24 and p == 2 * r); c.num(204, t[3], F(t[1], 90))
t = one(40, lambda p, q, r, s: p + q == 25 and p + r == 22 and s == 5); c.num(205, t[0], t[1] + t[2])
c.num(206, 20 - 12); c.ok('206', (12 + 10, 8 + 15, 20 + 25) == (22, 23, 45)); c.choice(207, 0, [False, False, True, False]); c.num(208, F(15, 40)); c.num(209, one(80, lambda p, q, r, s: p + q == 30 and p + r == 24 and p == 10)[3])
t = one(100, lambda p, q, r, s: p + q == 60 and p + r == 50 and p == 35); c.num(210, F(t[1], 100), F(t[3], 100))
t = two('0.4', '0.3', '0.2'); c.num(211, t[('A', 'B')], total(t, B)); c.choice(212, 0, [False, False, False, True])
x = F(1 - F('0.4')) / 4; c.num(213, x, 2 * x + F('0.1'))
t = one(200, lambda p, q, r, s: p + q == 130 and p * 10 == 8 * (p + q) and p + r == 120); c.num(214, t[0], F(t[3], 200))
def share(p, q, m): return (F(m) - F(q)) / (F(p) - F(q))
x = share('0.3', '0.5', '0.38'); c.num(215, x, total(two(x, '0.3', '0.5'), lambda w: w == ('O', 'N'))); c.ok('215', total(two(x, '0.3', '0.5'), B) == F('0.38'))
c.num(216, F('0.7') * F('0.2')); c.num(217, 1 - F('0.7')); c.choice(218, 0, [F(v) == F('0.5') * F('0.6') for v in ('0.6', '0.3', '1.1', '0.1')]); c.num(219, F('0.45') * F('0.6'))
c.num(220, F(30 + 14, 120), F(10, 120)); c.ok('220', 24 + 30 + 6 == 60 and 36 + 14 + 10 == 60); y = 100 - 35 - 40 - 15; c.num(221, 60 - 20 - 25, y); c.ok('221', (35 - 20) + (40 - 25) + y == 100 - 60)
c.num(222, F(60 * 3, 10), F(18 + 40 - 12 - 20, 100)); c.choice(223, 0, [False, False, True, False]); c.num(223, None, (1 - F('0.24')) / 4)
x = (1 - F('0.55')) / 3; c.num(224, x, x + F('0.3'))
sol = [(bm, bl) for bm in range(73) for bl in range(73) if 12 + bm + bl == 72 and bm == 2 * bl]; bm, bl = sol[0]; c.ok('225', len(sol) == 1 and 30 + 60 + 60 == 150 and bm <= 60)
c.num(225, 60 - bl, F(150 - 12 - bm, 150)); c.num(226, 50 - 18 - 21); c.choice(227, 0, [F(v) == 1 - F('0.3') for v in ('0.45', '0.7', '0.25', '0.55')]); c.num(228, F(20, 80)); c.num(229, F(50 - 3 - 12, 50)); c.ok('229', 10 + 14 + 6 == 30 and 5 + 3 + 12 == 20 and (15, 17, 18) == (10 + 5, 14 + 3, 6 + 12))
c.num(230, F(24, 60), F(30, 40)); c.num(231, F(9, 9 + 21), F(9, 9 + 27)); c.num(232, F(4, 16), F(4, 7))
c.choice(233, 0, [F(102, 120) > F(36, 45), F(102, 120) < F(36, 45), F(102, 120) == F(36, 45), False]); c.num(233, None, F(9, 27))
c.num(234, F(12 + 18, 12 + 18 + 8 + 12), F(8 + 12, 40)); t = [(g, b) for g in range(26) for b in range(16) if F(g, 25) == F(3, 5) and F(g, g + b or 1) == F(5, 8)]; c.ok('235', len(t) == 1); c.num(235, t[0][1], F(t[0][1], 15))
c.choice(236, 0, [v == 35 for v in (90, 35, 55, None)]); c.num(237, F(12, 40)); c.num(238, F(6, 9)); v = [F(20, 100), F(20, 50), F(20, 25), F(25, 100)]; c.choice(239, 0, [k == max(v) for k in v])
def can(a, b, i): a, b, i = map(F, (a, b, i)); return min(i, a - i, b - i, 1 - a - b + i) >= 0
c.choice(240, 0, [not can(*k) for k in (('0.4', '0.5', '0.1'), ('0.4', '0.5', '0.45'), ('0.7', '0.6', '0.3'), ('0.7', '0.2', '0.2'))]); c.num(241, F(18 + 12 + 15, 50), F(18, 33))
x = (1 - F('0.2') - F('0.5')) / 2; c.num(242, x, x / (3 * x)); m = 240 * F(55, 100); w = 60 - m / 4; c.num(243, w); c.choice(243, 1, [F(1, 4) > w / (240 - m), F(1, 4) < w / (240 - m), F(1, 4) == w / (240 - m)])
g10 = [33, 44, 33]; g11 = [63 - 33, 80 - 44, 0]; g11[2] = 90 - sum(g11); c.num(244, g11[2], F(g10[2] + g11[2], 200), F(44, 80)); c.choice(244, 3, [F(33, 110) > F(24, 90), False, False, False])
ab = F('0.6') * F(3, 4); e = ab + F('0.4') - F('0.22'); c.num(245, e, ab / e, (F('0.6') - ab) / (1 - e))
c.choice(246, 0, [not can('0.8', '0.7', k) for k in ('0.4', '0.5', '0.6', '0.7')]); c.num(247, share('0.1', '0.4', '0.25')); c.num(248, F('0.12') / F('0.3')); c.num(249, one(150, lambda p, q, r, s: p + q == 60 and p == 24 and p + r == 60)[3])
# numbers in the text
c.ok('camp', one(50, lambda p, q, r, s: p + q == 30 and p + r == 28 and p == 19) == (19, 11, 9, 11)); c.ok('notebooks', one(70, lambda p, q, r, s: p + q == 40 and p + r == 25 and s == 18) == (13, 27, 12, 18))
c.ok('camera', (F('0.12') + F('0.33'), F('0.28') + F('0.27'), F('0.12') + F('0.28')) == (F('0.45'), F('0.55'), F('0.4'))); c.ok('x', 4 * F('0.15') + F('0.4') == 1); c.ok('sandwich', 12 + 20 + 8 == 40 and 18 + 25 + 7 == 50 and 45 + 30 + 15 == 90)
c.ok('sport', 27 // 9 * 3 + 9 == 18); c.ok('2x3', 3 * F('0.1') + F('0.7') == 1); c.ok('choir', F(15, 25) == F('0.6') and F(15, 20) == F('0.75') and F(15, 40) == F('0.375')); c.ok('sim', (F(6, 18), F(6, 9)) == (F(1, 3), F(2, 3)))
t = two('0.6', '0.45', '0.2'); c.ok('club', total(t, B) == F('0.35') and given(t, A, B) == F(27, 35) and total(t, lambda w: A(w) or B(w)) == F('0.68')); c.ok('veteran', share('0.3', '0.55', '0.4') == F('0.6')); c.ok('treatments', F(64, 80) == F('0.8') and F(148 - 64, 120) == F('0.7'))

# ---------- 03-conditional ----------
def ven(ab, a, b, whole=1):
    """Table of two events from P(A and B), P(A), P(B)."""
    ab, a, b, w = F(ab), F(a), F(b), F(whole); t = {('A', 'B'): ab, ('A', 'N'): a - ab, ('O', 'B'): b - ab, ('O', 'N'): w - a - b + ab}
    assert min(t.values()) >= 0; return t
nA, nB = (lambda w: not A(w)), (lambda w: not B(w)); both = lambda w: A(w) and B(w); either = lambda w: A(w) or B(w); one_of = lambda w: A(w) != B(w)
def free(t): return total(t, both) * sum(t.values()) == total(t, A) * total(t, B)
six = range(1, 7); two_dice = [(i, j) for i in six for j in six]
def inside(space, group, ok): g = [x for x in space if group(x)]; return F(sum(map(bool, map(ok, g))), len(g))
def events(space, a, b): return ven(P(space, lambda x: a(x) and b(x)), P(space, a), P(space, b))
t = ven('0.12', '0.6', '0.4'); c.num(300, given(t, A, B), given(t, B, A))
t = ven(F('0.45') * F('0.6'), '0.5', '0.45'); c.num(301, total(t, both), F('0.45') - total(t, both)); x = F('0.21') / F('0.35'); c.num(302, x, (x - F('0.21')) / x)
t = ven(F('0.5') + F('0.4') - F('0.7'), '0.5', '0.4'); c.ok('303', total(t, either) == F('0.7')); c.num(303, given(t, A, B), given(t, nA, nB))
c.num(304, inside(two_dice, lambda w: w[0] >= 4, lambda w: sum(w) == 8), inside(two_dice, lambda w: sum(w) == 8, lambda w: w[0] >= 4))
t = two('0.4', '0.5', '0.25'); c.num(305, total(t, B), given(t, A, B)); c.num(306, F('0.1') / F('0.25')); c.choice(307, 0, [False, False, False, True])
t = ven('0.2', '0.6', '0.2'); c.choice(308, 0, [total(t, A) == 1, given(t, A, B) == 1, given(t, B, A) == 1, total(t, both) == 0]); c.num(309, inside(range(1, 21), lambda n: n % 2 == 0, lambda n: n % 3 == 0))
c.choice(310, 0, [True, False, False, False]); c.choice(310, 1, [False, True, False, False]); t = ven('0.12', '0.3', '0.5'); c.num(311, given(t, A, B), given(t, B, A))
c.num(312, F('0.2') * F('0.6') / F('0.3')); c.num(313, F(40 - 32, 100)); c.choice(313, 1, [F(32, 400) > F(8, 100), F(32, 400) < F(8, 100), F(32, 400) == F(8, 100), False])
t = ven('0.15', '0.6', '0.2'); c.ok('314', given(t, A, B) == 3 * given(t, B, A) and given(t, B, A) == F('0.25')); c.num(314, total(t, A) / total(t, B), given(t, A, B))
t = ven(F('0.6') * F('0.8'), '0.7', '0.6'); c.num(315, given(t, B, A), given(t, B, nA), given(t, A, nB)); c.choice(316, 0, [False, True, False, False]); c.num(317, given(ven('0.06', '0.3', '0.1'), B, A))
t = ven('0.1', '0.3', '0.3'); c.choice(318, 0, [free(t), t[('A', 'N')] == 0, total(t, both) == F('0.5'), total(t, A) == total(t, B)]); c.num(319, F('0.4') * F('0.5') / F('0.25'))
t = ven('0.14', '0.4', '0.35'); c.choice(320, 0, [free(t), not free(t)]); c.num(320, None, total(t, either))
t = events(six, lambda n: n % 2 == 0, lambda n: n >= 4); c.num(321, given(t, A, B)); c.choice(321, 1, [free(t), not free(t)])
t = {('A', 'B'): F(24), ('A', 'N'): F(16), ('O', 'B'): F(36), ('O', 'N'): F(24)}; c.num(322, given(t, A, B)); c.choice(322, 1, [free(t), not free(t)])
t = ven(0, '0.3', '0.5'); c.num(323, given(t, A, B), None, F('0.3') + F('0.5') - F('0.15')); c.choice(323, 1, [free(t), not free(t), False])
t = events(range(1, 13), lambda n: n % 3 == 0, lambda n: n <= 6); c.num(324, given(t, A, B), given(t, B, A)); c.open(324, 2, free(t), given(t, A, B) == total(t, A), given(t, B, A) == total(t, B))
x = (F('0.72') - F('0.3')) / (1 - F('0.3')); t = ven(F('0.3') * x, '0.3', x); c.ok('325', total(t, either) == F('0.72')); c.num(325, x, total(t, one_of), t[('O', 'B')] / total(t, one_of))
c.num(326, F('0.5') * F('0.2')); cards = [(i, j) for i in range(4) for j in range(4) if i != j]; coin = [(i, j) for i in 'HT' for j in 'HT']
c.choice(327, 0, [free(events(six, lambda n: n == 1, lambda n: n == 2)), free(events(six, lambda n: n == 6, lambda n: n % 2 == 0)), free(events(coin, lambda w: w[0] == 'H', lambda w: w[1] == 'H')), free(events(cards, lambda w: w[0] < 2, lambda w: w[1] < 2))])
c.num(328, F('0.5') * F('0.6')); t = ven('0.32', '0.5', '0.6'); c.choice(329, 0, [free(t), not free(t), False, total(t, both) == 0])
c.choice(330, 0, [False, False, False, True]); c.num(330, None, P([(i, j) for i in six for j in 'HT'], lambda w: w == (6, 'H')))
t = [(p, 120 - p, 50 - p, 30 + p) for p in range(51) if p * 200 == 120 * 50]; c.ok('331', len(t) == 1 and sum(t[0]) == 200); c.num(331, t[0][0], t[0][3])
x = F(3, 10); c.ok('332', 2 * x * x == F('0.18')); c.num(332, x, (1 - x) * (1 - 2 * x)); c.choice(333, 0, [False, True, False, False]); t = ven(F('0.3') * F('0.6'), '0.3', '0.3'); c.num(333, None, total(t, both), total(t, either))
c.num(334, F(12, 30) * 20, F(8, 20), F(18, 18 + 9)); g = {6: 4, 7: 6, 8: 8, 9: 5, 10: 2}; c.ok('335', sum(g.values()) == 25); c.num(335, F(sum(k * v for k, v in g.items()), 25), F(g[10], g[8] + g[9] + g[10])); c.choice(335, 2, [F(15, 25) == F(6, 10), F(15, 25) != F(6, 10)]); c.choice(335, 3, [False, F(16, 26) != F(6, 10), False, False])
c.num(336, F('0.9') * F('0.2') + F('0.1') * F('0.8')); t = ven(F('0.4') + F('0.5') - F('0.7'), '0.4', '0.5'); c.choice(337, 0, [free(t), not free(t), total(t, both) == 0, False]); c.num(338, F('0.3') / F('0.75')); c.num(339, F(24 * 15, 60))
# numbers in the text
c.ok('opening', inside(six, lambda n: n % 2 == 0, lambda n: n == 6) == F(1, 3) and inside(six, lambda n: n < 5, lambda n: n == 6) == 0)
c.ok('bakery', F('0.1') / F('0.4') == F(1, 4)); t = ven('0.15', '0.45', '0.3'); c.ok('from union', total(t, either) == F('0.6') and given(t, A, B) == F(1, 2)); c.ok('a one', inside(two_dice, lambda w: sum(w) <= 5, lambda w: 1 in w) == F(7, 10))
c.ok('tall', F(18, 20) == F('0.9') and F(18, 1000) == F('0.018') and F(18, 20) / F(18, 1000) == 50); c.ok('near home', abs(F(70, 80000) - F('0.0009')) < F('0.00005') and F(30, 20000) == F('0.0015')); c.ok('turn', F('0.2') * F('0.9') / F('0.5') == F('0.36') and F('0.9') / F('0.36') == F('2.5'))
even = lambda n: n % 2 == 0; c.ok('die', free(events(six, even, lambda n: n <= 4)) and not free(events(six, even, lambda n: n <= 3))); c.ok('arabic', F(20, 50) == F(80, 200) and F(24, 50) == F('0.48')); c.ok('lens task', 6 * 10 == 12 * 5)
t = ven('0.28', '0.7', '0.4'); c.ok('table', list(t.values()) == [F('0.28'), F('0.42'), F('0.12'), F('0.18')] and free(t)); c.ok('x', F('0.4') + F('0.5') - F('0.2') == F('0.7')); c.ok('theatre', F(6, 24) == F(3, 12) == F(9, 36) and F(3, 10) != F(6, 24))

# ---------- 04-tree ----------
from itertools import permutations
import sympy as sp
def bag(k=0, back=False, **n):
    """All equally likely ordered draws of k balls; names by colour."""
    balls = [(c0, i) for c0, m in n.items() for i in range(m)]
    return [tuple(x[0] for x in w) for w in (product(balls, repeat=k) if back else permutations(balls, k))]
def runs(*ps):
    """Independent stages: {'+-+': probability}."""
    out = {'': F(1)}
    for q in ps: out = {w + s: v * (F(q) if s == '+' else 1 - F(q)) for w, v in out.items() for s in '+-'}
    return out
def tot(t, ok): return sum((v for w, v in t.items() if ok(w)), F(0))
def cnt(ch, n): return lambda w: list(w).count(ch) == n
AB = lambda w: A(w) and B(w)
t = two('0.3', '0.6', '0.2'); c.num(400, given(t, nB, A), t[('A', 'B')]); t = runs(F(1, 4), F(1, 4)); c.num(401, t['++'], t['--'], tot(t, cnt('+', 1)))
t = two('0.8', '0.9', '0.5'); c.num(402, total(t, B), t[('A', 'N')]); x, y = F('0.1') / F('0.4'), F('0.24') / F('0.6'); t = two('0.4', x, y); c.ok('403', t[('A', 'B')] == F('0.1') and total(t, B) == F('0.34')); c.num(403, x, y)
w, d = [F('0.5'), F('0.3'), F('0.2')], [F('0.4'), F('0.5'), F('0.1')]; c.num(404, sum(i * j for i, j in zip(w, d)), sum(i * j + i * (1 - j) for i, j in zip(w, d)))
x = F('0.6'); c.ok('405', x + (1 - x) * F('0.5') == F('0.8')); c.num(405, x, (1 - x) * F('0.5')); c.num(406, F('0.5') * F('0.4')); c.choice(407, 0, [False, False, True, False]); c.num(408, 1 - F('0.42') - F('0.28') - F('0.12')); c.num(409, tot(runs('0.6', '0.3'), cnt('+', 1)))
same = lambda w: len(set(w)) == 1; allr = lambda w: set(w) == {'r'}
c.num(410, P(bag(2, True, r=4, w=6), allr), P(bag(2, r=4, w=6), allr)); s = bag(2, r=5, v=3); c.num(411, inside(s, lambda w: w[0] == 'r', lambda w: w[1] == 'v'), P(s, allr)); s = bag(2, r=6, w=4); c.num(412, P(s, same), 1 - P(s, same))
def only(ns, ok): h = [n for n in ns if ok(n)]; assert len(h) == 1, h; return h[0]
n = only(range(7, 60), lambda n: P(bag(2, r=6, w=n - 6), allr) == F(1, 3)); c.num(413, n, P(bag(2, r=6, w=n - 6), lambda w: 'r' not in w)); s = bag(2, r=3, w=7); c.num(414, P(s, lambda w: 'r' in w), P(s, lambda w: w[1] == 'r'))
x = only(range(1, 30), lambda x: P(bag(2, r=x, b=x + 2), lambda w: not same(w)) == F(15, 28)); c.num(415, x, P(bag(2, r=x, b=x + 2), allr)); c.ok('415', 2 * F(5, 2) ** 2 - 11 * F(5, 2) + 15 == 0)
c.num(416, inside(bag(2, r=5, b=5), lambda w: w[0] == 'r', lambda w: w[1] == 'r')); c.choice(417, 0, [True, False, False]); c.num(418, P(bag(2, True, r=2, b=3), allr)); c.num(419, P(bag(2, r=2, b=3), lambda w: w == ('b', 'b')))
t = two('0.7', '0.02', '0.06'); c.num(420, t[('A', 'B')], total(t, B)); c.num(421, F('0.5') * F('0.1') + F('0.3') * F('0.2') + F('0.2') * F('0.4')); c.num(422, F(24 + 4, 40)); c.choice(422, 1, [False, True, False, False]); x = share('0.3', '0.8', '0.5'); c.num(423, 1 - x)
c.choice(424, 0, [not F('0.12') <= F(v) <= F('0.3') for v in ('0.13', '0.21', '0.29', '0.35')]); c.num(424, None, total(two('0.5', '0.12', '0.3'), B)); x = F('0.08') / F('1.6'); c.ok('425', total(two('0.4', x, 2 * x), B) == F('0.08')); c.num(425, x, share(x, 2 * x, '0.06')); c.choice(425, 2, [False, 0.04 < x, False])
c.num(426, total(two('0.5', '0.2', '0.6'), B)); c.num(427, total(two('0.9', '0.1', '0.5'), B)); c.choice(428, 0, [all(F('0.2') < total(two(F(k, 100), '0.2', '0.6'), B) < F('0.4') for k in range(51, 100)), False, False, False]); x = (F('0.7') - F('0.1')) / F('0.75'); c.num(429, x)
t = two('0.5', F(3, 4), F(1, 4)); c.num(430, total(t, B), given(t, A, B)); t = two('0.7', '0.2', '0.4'); c.num(431, total(t, B), given(t, A, B)); t = two('0.4', '0.5', '0.05'); c.num(432, given(t, A, B)); c.choice(432, 1, [given(t, A, B) > F('0.4'), False, False, False])
c.num(433, given(two('0.6', '0.05', '0.1'), A, nB)); t = two('0.01', '0.95', '0.04'); c.num(434, 10000 * t[('O', 'B')], given(t, A, B)); c.choice(434, 2, [False, False, t[('O', 'B')] > t[('A', 'B')], False])
x = F('0.5'); t = two(x, '0.2', '0.6'); c.ok('435', given(t, A, B) == F(1, 4)); c.num(435, x, total(t, B), given(t, A, nB)); c.num(436, F('0.1') / F('0.4')); c.choice(437, 0, [False, False, False, True]); c.num(438, given(two('0.5', '0.8', '0.2'), A, B)); c.num(439, F(20, 20 + 30))
t = runs('0.5', '0.5', '0.5'); c.num(440, sum(cnt('+', 2)(w) for w in t), tot(t, cnt('+', 2))); c.num(448, tot(t, cnt('+', 1))); t = runs('0.8', '0.8', '0.8'); c.num(441, t['+++'], tot(t, cnt('+', 2)), tot(t, lambda w: w.count('+') <= 1)); t = runs('0.9', '0.8', '0.5'); c.num(442, 1 - t['---'], t['--+'])
s = bag(3, r=4, b=3); c.num(443, P(s, allr), P(s, cnt('r', 2))); t = runs('0.6', '0.6', '0.6'); c.num(444, tot(t, lambda w: w[:2] == '-+'), tot(t, lambda w: w[:2] == '--'), 1 - t['---'])
t = {}
for w in product('+-', repeat=3):
    v, last = F(1), None
    for s in w: q = F('0.6') if last is None else F('0.8') if last == '+' else F('0.5'); v *= q if s == '+' else 1 - q; last = s
    t[w] = v
c.ok('445', sum(t.values()) == 1); c.num(445, t[('+',) * 3], tot(t, cnt('+', 2)), tot(t, lambda w: w[0] == '-' and cnt('+', 2)(w)) / tot(t, cnt('+', 2)))
c.num(446, P(list(product(six, repeat=3)), lambda w: 6 in w)); c.choice(447, 0, [False, True, False, False]); c.num(449, 1 - runs('0.9', '0.9', '0.9')['+++'])
c.choice(450, 0, [True, False, False]); c.num(450, None, total(two('0.45', '0.6', '0.2'), B)); t = two('0.6', '0.3', '0.5'); c.num(451, t[('O', 'B')], given(t, A, B), total(t, either))
def quad(a0, b0, c0): return sp.roots(sp.Poly([sp.Rational(str(k)) for k in (a0, b0, c0)], sp.Symbol('z')), multiple=True)
z = [F(str(k)) for k in quad(1, -1, '0.21')]; x = max(z); c.ok('452', len(z) == 2 and 2 * x * (1 - x) == F('0.42')); c.num(452, x, x * x)
z = [F(str(k)) for k in quad(1, '-0.2', '-0.35')]; x = only(z, lambda k: 0 <= k <= 1 and 0 <= k - F('0.2')); t = two(x, x - F('0.2'), x); c.ok('453', t[('A', 'B')] == F('0.35')); c.num(453, x, total(t, either), t[('A', 'N')] / total(t, one_of))
s = bag(3, r=3, b=2); stop = lambda w: next((i + 1 for i, x in enumerate(w) if x == 'b'), 3); c.num(454, P(s, lambda w: stop(w) == 2), P(s, lambda w: stop(w) == 3), inside(s, lambda w: w[0] == 'r', lambda w: 'b' in w[:stop(w)]))
t = two('0.6', '0.5', '0.25'); c.num(455, total(t, B), given(t, A, B), None, tot(runs('0.4', '0.4', '0.4'), cnt('+', 1))); c.choice(455, 2, [free(t), not free(t)]); c.num(456, only([F(7, 10), F(-7, 10)], lambda k: k >= 0 and k * k == F('0.49')))
c.choice(457, 0, [F('0.4') + F('0.3') <= 1, F('0.9') + F('0.3') <= 1, False, False]); c.num(458, (F('0.65') - F('0.3')) / F('0.7')); c.num(459, given(two('0.5', '0.6', '0.2'), A, nB))
# numbers in the text
t = two('0.7', '0.4', '0.1'); c.ok('cinema', [100 * t[k] for k in (('A', 'B'), ('A', 'N'), ('O', 'B'), ('O', 'N'))] == [28, 42, 3, 27] and total(t, B) == F('0.31')); t = two('0.6', '0.7', '0.5'); c.ok('shots', total(t, one_of) == F('0.38') and [t[k] for k in (('A', 'B'), ('A', 'N'), ('O', 'B'), ('O', 'N'))] == [F('0.42'), F('0.18'), F('0.2'), F('0.2')])
s = bag(2, r=3, b=2); c.ok('box', P(s, allr) == F('0.3') and P(s, same) == F('0.4') and P(s, lambda w: w[1] == 'r') == F(3, 5)); c.ok('six balls', only(range(4, 60), lambda n: P(bag(2, g=3, o=n - 3), lambda w: w == ('g', 'g')) == F(1, 5)) == 6)
t = two('0.6', '0.05', '0.1'); c.ok('machines', total(t, B) == F('0.07') and given(t, A, B) == F(3, 7)); c.ok('parcels', F('0.02') + F('0.03') + F('0.05') == F('0.1') and F('0.2') * F('0.25') == F('0.05')); c.ok('weight', share('0.05', '0.1', '0.08') == F('0.4'))
t = two('0.02', '0.9', '0.05'); c.ok('carriers', 1000 * t[('A', 'B')] == 18 and 1000 * t[('O', 'B')] == 49 and given(t, A, B) == F(18, 67)); c.ok('white', given(two('0.5', F(4, 5), F(1, 5)), A, B) == F(4, 5))
t = runs('0.7', '0.7', '0.7'); c.ok('hits', tot(t, cnt('+', 2)) == F('0.441') and 1 - t['---'] == F('0.973')); c.ok('eight balls', P(bag(3, r=5, b=3), cnt('r', 2)) == F(15, 28)); c.ok('coin', F('0.7') ** 2 + F('0.3') ** 2 == F('0.58'))
z = [F(str(k)) for k in quad(1, '0.1', '-0.56')]; c.ok('p', sorted(z) == [F('-0.8'), F('0.7')]); t = two('0.7', '0.8', '0.5'); c.ok('full', total(t, one_of) == F('0.29') and given(t, nA, B) == F(15, 71)); c.ok('last', given(two('0.5', '0.8', '0.3'), A, nB) == F(2, 9))

c.done()
