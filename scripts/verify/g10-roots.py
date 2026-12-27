"""Recomputes every answer of topic g10-roots from the question, and the numbers of the units and guided lessons.
Run: uv run --with sympy --with numpy python scripts/verify/g10-roots.py"""
import numpy as np
import sympy as sp
from sympy import Rational as R, S, sqrt, oo, Interval, Union, Eq
from _exercises import Checker

x, k, a, t = sp.symbols('x k a t', real=True)
C = Checker('g10-roots')
GRID = np.arange(-4000, 8001) / 40 + 1 / 977


def dom(u):
    """Where the expression under the root is not negative."""
    return sp.solveset(u >= 0, x, S.Reals)


def ge(p): return Interval(p, oo)
def le(p): return Interval(-oo, p)


def ints(s, lo=-60, hi=60): return [i for i in range(lo, hi + 1) if s.contains(i) == True]


def roots(lhs, rhs=0):
    """Real solutions of an equation with roots, found by squaring away and then testing in the original."""
    e = sp.sympify(lhs) - rhs
    found = set()
    for c in sp.solve(e, x):
        if c.is_real and abs(sp.N(e.subs(x, c))) < 1e-9: found.add(sp.nsimplify(c))
    # a numeric sweep, so that a solution lost by the solver is noticed
    with np.errstate(all='ignore'): v = np.asarray(sp.lambdify(x, e, 'numpy')(GRID + 0j), complex) * np.ones(len(GRID))
    real = np.isfinite(v) & (abs(v.imag) < 1e-12)
    for i in np.nonzero(real[:-1] & real[1:] & (v.real[:-1] * v.real[1:] < 0))[0]:
        if not any(abs(float(s) - GRID[i]) < 0.06 for s in found): raise AssertionError(f'lost root of {e} near {GRID[i]}')
    return sorted(found)


def best(f, d):
    """(max, min) of f on its domain d; None when there is none."""
    out = []
    for fn in (sp.maximum, sp.minimum):
        try: out.append(sp.nsimplify(sp.simplify(fn(f, x, d))))
        except ValueError: out.append(None)
    return out


# ============ 01-meet-root: exercises ============
f = sqrt(x)
C.num(1101, f.subs(x, 49), f.subs(x, R(1, 4)))
C.choice(1102, 0, [q >= 0 and sqrt(p) == q for p, q in [(4, 16), (16, 4), (25, -5)]] + [False])
C.choice(1103, 0, [all(g(p) == q for p, q in [(1, 1), (4, 2), (9, 3)]) for g in (lambda v: R(v, 3), lambda v: R(45, 1000) * v * v, sqrt)] + [False])
C.num(1104, sp.simplify(sqrt(9 * sp.Symbol('p', positive=True)) / sqrt(sp.Symbol('p', positive=True))))
bigger = [v for v in (R(1, 100), R(1, 4), R(99, 100), 1, R(3, 2), 4) if sqrt(v) > v]
C.choice(1105, 0, [bigger == w for w in ([R(3, 2), 4], [R(1, 100), R(1, 4), R(99, 100), 1, R(3, 2), 4], [], [R(1, 100), R(1, 4), R(99, 100)])])
C.num(1106, len([i for i in range(100) if 3 < sqrt(i) < 4]))
C.num(1107, [v for v in sp.solve(a * sqrt(a) / 2 - 32, a) if v.is_real][0])
C.choice(1121, 0, [sqrt(36) == 6, False, sqrt(36) == 18, sqrt(36) == -6])
C.num(1122, R(3, 2)**2); C.num(1123, sqrt(121) - sqrt(100)); C.num(1124, len([i for i in range(100) if sqrt(i) < 3]))

C.num(1201, dom(x - 7).inf)
C.choice(1202, 0, [8 - 2 * v >= 0 for v in (10, 6, 5, -5)])
C.choice(1203, 0, [dom(15 - 3 * x) == w for w in (ge(5), le(5), ge(0), le(-5))])
C.choice(1204, 0, [dom(x**2 - 7 * x + 10) == w for w in (Interval(2, 5), ge(5), Union(le(2), ge(5)), ge(2))])
C.num(1205, len(ints(dom(12 + 4 * x - x**2))))
C.choice(1206, 0, [dom(u) == S.Reals for u in (x**2 - 4, x**2 + 4, 4 - x**2, x + 4)])
C.choice(1207, 0, [dom((x + 1) * (4 - x)) == w for w in (Interval(-1, 4), Union(le(-1), ge(4)), ge(0), Interval(0, 6))])
C.num(1208, [v for v in range(1, 60) if dom(v - x**2) == Interval(-5, 5)][0], [v for v in range(-9, 10) if v and dom(v * x + 12) == le(4)][0])
C.num(1221, dom(20 - 4 * x).sup)
C.choice(1222, 0, [dom(2 * x + 9) == w for w in (ge(0), ge(R(9, 2)), ge(R(-9, 2)), le(R(-9, 2)))])
C.choice(1223, 0, [dom(x**2 - 16) == w for w in (Interval(-4, 4), ge(4), S.Reals, Union(le(-4), ge(4)))])
C.num(1224, dom(6 * x - x**2).measure)


def start(u, extra, m=1):
    """Starting point of m*sqrt(u) + extra."""
    p = sp.solve(u, x)[0]
    return p, (m * sqrt(u) + extra).subs(x, p)


C.choice(1301, 0, [start(x - 4, 3) == w for w in ((4, 3), (-4, 3), (4, -3), (3, 4))])
C.num(1302, *start(x + 5, -2))
C.choice(1303, 0, [False, False, sqrt(-x).subs(x, -4) == 2, -sqrt(-x).subs(x, -4) == 2])
C.choice(1304, 0, [g.subs(x, -3) == 1 and g.subs(x, 1) == 3 for g in (sqrt(x - 3) + 1, sqrt(x + 3) + 1, sqrt(x + 1) + 3, sqrt(x + 3) - 1)])
C.num(1305, sp.solve(a * sqrt(4) + 2 - 8, a)[0])
hits = [v for v in (-9, 0, 2, 3, 4, 9) if roots(3 - sqrt(x + 1), v)]
C.choice(1306, 0, [hits == w for w in ([-9, 0, 2, 3, 4, 9], [3, 4, 9], [0, 2, 3, 4, 9], [-9, 0, 2, 3])])
f = sqrt(x + 4) - 3
C.num(1307, roots(f)[0], f.subs(x, 0), best(-f, ge(-4))[0])
C.choice(1321, 0, [start(x + 6, 1) == w for w in ((6, 1), (-6, 1), (-6, -1), (1, -6))])
C.choice(1322, 0, [start(u, e) == (3, -2) for u, e in ((x - 3, -2), (x + 3, -2), (x - 2, -3), (x - 3, 2))])
C.num(1323, best(7 - 2 * sqrt(x - 5), ge(5))[0])
C.choice(1324, 0, [dom(2 - x) == ge(2), dom(2 - x) == le(-2), dom(2 - x) == le(2), dom(2 - x) == S.EmptySet])

C.num(1401, sqrt(49), sqrt(0))
u = (x - 1) * (x - 5)
C.choice(1402, 0, [False, all(u.subs(x, v) < 0 for v in (R(11, 10), 2, 3, 4, R(49, 10))), False, u.subs(x, 3) >= 0])
C.num(1403, best(sqrt(16 - x**2), dom(16 - x**2))[0], dom(16 - x**2).sup)
C.num(1404, best(sqrt(x**2 - 2 * x + 10), S.Reals)[1])
D4 = dom(x**2 - 4)
C.choice(1405, 0, [False, dom(4 - x**2) == D4, dom(x**2 + 4) == D4, D4 == Union(le(-2), ge(2))])
u = -x**2 + 8 * x - 7; g = sqrt(u)
C.choice(1406, 0, [dom(u) == w for w in (Union(le(1), ge(7)), ge(7), Interval(1, 7), Interval(-7, -1))])
C.num(1406, None, sp.solve(sp.diff(u, x), x)[0], best(g, dom(u))[0], len([v for v in range(-3, 9) if v >= 0 and len(sp.real_roots(u - v**2)) == 2 and len(set(sp.real_roots(u - v**2))) == 2]))
u = x**2 - 10 * x + 16; g = sqrt(u)
C.choice(1407, 0, [dom(u) == w for w in (Union(le(2), ge(8)), Interval(2, 8), ge(8), S.Reals)])
C.num(1407, None, g.subs(x, 0), None, 0)
C.choice(1407, 2, [False, False, False, u.subs(x, 5) < 0]); C.ok('1407 min', g.subs(x, 2) == g.subs(x, 8) == 0 and u.subs(x, 5) == -9)
C.num(1421, best(sqrt(25 - x**2), Interval(-5, 5))[0]); C.num(1422, best(sqrt(x**2 + 36), S.Reals)[1])
C.choice(1423, 0, [False, dom(-x**2 - 1) == S.EmptySet, False, False])
g = sqrt((x - 3)**2 + 4)
C.choice(1424, 0, [g.subs(x, 3) == 4, False, g.subs(x, 3) == 2 and g.subs(x, 4) > 2 and g.subs(x, 2) > 2, False])

# ============ 01-meet-root: units and guided lessons ============
C.ok('u1', 12**2 == 144 and [(n + 1)**2 - n**2 for n in (0, 1, 2, 3, 4)] == [1, 3, 5, 7, 9] and sqrt(R(1, 100)) == R(1, 10) and sqrt(10**6) == 1000)
C.ok('u2 table', [10 - 2 * v for v in (-3, 0, 3, 5, 6)] == [16, 10, 4, 0, -2] and round(float(sqrt(10)), 2) == 3.16)
C.ok('u2 ex', dom(8 + 2 * x - x**2) == Interval(-2, 4) and (8 + 2 * x - x**2).subs(x, 5) == -7 and dom(x**2 - 3 * x) == Union(le(0), ge(3)))
C.ok('u3', [sqrt(v - 2) + 1 for v in (2, 3, 6, 11)] == [1, 2, 3, 4] and (4 - 2 * sqrt(x + 1)).subs(x, 3) == 0 and (3 * sqrt(x - 1) - 2).subs(x, 5) == 4 and (3 * sqrt(x - 1) - 2).subs(x, 1) == -2)
C.ok('u4 table', [6 * v - v * v for v in (-1, 0, 1, 3, 5, 6, 7)] == [-7, 0, 5, 9, 5, 0, -7] and round(float(sqrt(5)), 2) == 2.24)
C.ok('u4 ex', best(sqrt(x**2 - 4 * x + 13), S.Reals)[1] == 3 and round(float(sqrt(13)), 1) == 3.6 and dom(x**2 - 2 * x - 3) == Union(le(-1), ge(3)) and 1 - 2 - 3 == -4)
C.ok('g1', sqrt(25) == 5 and sqrt(100) == 10 and 20**2 == 400 and round(float(sqrt(3)), 2) == 1.73 and 36 - 25 == 11 and 49 - 36 == 13 and 25 - 16 == 9 and sqrt(R(9, 100)) == R(3, 10) and R(3, 100)**2 == R(9, 10000) and R(9, 100)**2 == R(81, 10000))
C.ok('g2', 6 + 10 == 16 and dom(6 - 2 * x) == le(3) and dom(21 - 7 * x) == le(3) and dom(x**2 - 6 * x + 8) == Union(le(2), ge(4)) and (x**2 - 6 * x + 8).subs(x, 3) == -1 and (x**2 - 6 * x + 8).subs(x, -1) == 15)
C.ok('g2 match', [dom(v) for v in (x + 9, 9 - x, 9 - x**2, x**2 + 9)] == [ge(-9), le(9), Interval(-3, 3), S.Reals] and dom(25 - x**2) == Interval(-5, 5))
C.ok('g3', (5 - sqrt(x + 8)).subs(x, -8) == 5 and roots(5 - sqrt(x + 8)) == [17] and (2 * sqrt(x + 2) + 1).subs(x, 7) == 7 and (2 * sqrt(x + 2) + 1).subs(x, -2) == 1 and (2 - sqrt(x - 6)).subs(x, 10) == 0 and R(8, 3) * 3 - 1 == 7)
C.ok('g3 count', [len(roots(sqrt(x - 1) + 2, v)) for v in (1, 2, 4)] == [0, 1, 1])
C.ok('g4', best(sqrt(10 * x - x**2), Interval(0, 10))[0] == 5 and sp.expand((x - 2) * (x - 6)) == x**2 - 8 * x + 12 and 16 - 32 + 12 == -4)
C.ok('idea', best(sqrt(x**2 - 8 * x + 20), S.Reals)[1] == 2 and R(1, 8)**2 == R(1, 64))

# ============ 02-equations ============
def rt(l, r=0): return roots(l, r)
def squared(u, v): return sorted(sp.real_roots(sp.expand(v**2 - u)))
C.num(2101, *rt(sqrt(x - 2), 6))
C.choice(2102, 0, [rt(sqrt(x + 7), x - 5) == w for w in ([2, 9], [2], [9], [])])
C.num(2103, *rt(2 * sqrt(x + 3) - 1, 9))
C.choice(2104, 0, [len(rt(sqrt(2 * x + 3), x)) == n for n in range(4)])
C.num(2105, sum(rt(sqrt(4 * x - 3), x)))
C.num(2106, *rt(x - sqrt(x - 1), 3))
C.choice(2107, 0, [rt(e, v) == [] for e, v in ((sqrt(x + 2) + 7, 4), (sqrt(x + 2) - 7, 4), (7 - sqrt(x + 2), 4), (sqrt(x + 2), 0))])
A = sp.solve(sqrt(7 + a) - 3, a)[0]; C.num(2108, A, [v for v in squared(x + A, x - 4) if v != 7][0]); C.ok('2108', rt(sqrt(x + A), x - 4) == [7])
C.num(2121, *rt(sqrt(3 * x), 6)); C.num(2122, *rt(5 - sqrt(x + 1), 1))
C.choice(2123, 0, [rt(sqrt(x + 1), x - 5) == w for w in ([3], [8], [3, 8], [])]); C.ok('2123', squared(x + 1, x - 5) == [3, 8])
C.choice(2124, 0, [False, False, sqrt(R(1, 4)) < R(1, 4), 3**2 == (-3)**2])

C.num(2201, *rt(sqrt(3 * x - 5), sqrt(x + 7)))
C.choice(2202, 0, [[v for v in sp.solve(2 * x - 9 - (x - 6), x) if v - 6 >= 0] == w for w in ([], [3], [15], [3, 15])])
same = lambda e, f: all(abs(sp.N((e - f).subs(x, v))) < 1e-9 for v in (1, 2, 5))
C.choice(2203, 0, [same((sqrt(x) + 3)**2, w) for w in (x + 9, x + 3 * sqrt(x) + 9, x + 6 * sqrt(x) + 9, 7 * x + 9)])
C.num(2204, *rt(sqrt(x + 5), sqrt(x) + 1))
C.ok('2205 both', rt(sqrt(3 * x + 4), sqrt(x) + 2) == [0, 4]); C.num(2205, max(rt(sqrt(3 * x + 4), sqrt(x) + 2)))
C.num(2206, *rt(sqrt(x + 5) + sqrt(x), 5)); C.num(2207, *rt(x - 2 * sqrt(x) - 3))
C.num(2208, *rt(1 - 3 / sqrt(x + 2)), *rt((x - 2) / sqrt(x + 2)))
C.num(2221, *rt(sqrt(5 * x - 1), sqrt(2 * x + 8)))
C.choice(2222, 0, [same((sqrt(x) - 4)**2, w) for w in (x - 16, x - 8 * sqrt(x) + 16, x + 16, x - 4 * sqrt(x) + 16)])
C.num(2223, *rt(sqrt(x + 12), sqrt(x) + 2)); C.num(2224, *rt(4 - 12 / sqrt(x)))

C.num(2301, min(rt((x - 1) * sqrt(x + 4))))
C.choice(2302, 0, [len([v for v in (-5, 2) if v >= 2]) == n for n in range(4)])
C.num(2303, *rt(sqrt(x), x - 2))
f = sqrt(x + 6) - x; C.num(2304, *rt(f), None)
C.choice(2304, 1, [f.subs(x, -5) > 0 and f.subs(x, 2) > 0 and f.subs(x, 4) < 0 and w for w in (False, False, True, False)])
C.choice(2305, 0, [len(rt(sqrt(x), x / 2 + c)) == 2 for c in (1, R(1, 4), -1)] + [False])
f = sqrt(2 * x + 8); C.num(2306, *rt(f, x), 4 * f.subs(x, 4) / 2, None, 4)
C.choice(2306, 2, [False, False, False, f.subs(x, -4) > -4 and f.subs(x, 3) > 3 and f.subs(x, 5) < 5]); C.ok('2306 more', rt(f, x + 4) == [-4, -2])
K = sp.solve(5 + k - 16, k)[0]; C.num(2307, K, [v for v in squared(x + K, x - 1) if v != 5][0], None)
C.choice(2307, 2, [sqrt(9) == -3, -sqrt(9) == -3, sqrt(9) == -1, False])
C.num(2321, len(rt(x * sqrt(x + 9))))
z = [v for v in (-3, 1, 3) if v >= 1]; C.choice(2322, 0, [(max(z), len(z)) == w for w in ((3, 2), (3, 3), (1, 1), (9, 2))])
C.num(2323, *rt(sqrt(4 * x + 1), x - 1))
f = x - 3 * sqrt(x); C.ok('2324 zero', rt(f) == [0, 9]); C.choice(2324, 0, [f.subs(x, 1) > 0, all(f.subs(x, v) < 0 for v in (R(1, 10), 1, 4, 8)), False, False])

C.ok('02 u1', rt(sqrt(x + 2), x - 4) == [7] and squared(x + 2, x - 4) == [2, 7] and rt(sqrt(x + 6) + x) == [-2] and rt(sqrt(2 * x - 1) + 8, 5) == [] and rt(sqrt(5 * x - 4), x) == [1, 4])
C.ok('02 u2', rt(sqrt(x + 7), sqrt(x) + 1) == [9] and sp.solve(3 * x - 8 - x + 4, x) == [2] and rt(x - 5 * sqrt(x) + 4) == [1, 16] and rt(R(1, 2) - 2 / sqrt(x)) == [16])
C.ok('02 u3', rt(sqrt(x), x / 2) == [0, 4] and rt(sqrt(x), x / 2 + R(1, 2)) == [1] and rt(sqrt(x), x / 2 + R(6, 5)) == [] and rt(sqrt(x + 2) - x) == [2] and rt(sqrt(x + 5), x - 1) == [4] and squared(x + 5, x - 1) == [-1, 4])
C.ok('02 g1', rt(sqrt(x + 10), x - 2) == [6] and squared(x + 10, x - 2) == [-1, 6] and rt(2 * sqrt(x + 5) - 1, 7) == [11] and rt(x - sqrt(x - 4), 6) == [8] and squared(x - 4, x - 6) == [5, 8] and rt(sqrt(7 - 6 * x), x) == [1] and squared(7 - 6 * x, x) == [-7, 1] and rt(3 * sqrt(x), x - 4) == [16])
C.ok('02 g2', rt(sqrt(x + 15), sqrt(x) + 3) == [1] and sp.solve(4 * x - 7 - x + 4, x) == [1] and rt(sqrt(x + 16) + sqrt(x), 8) == [9] and rt(sqrt(4 * x + 1), sqrt(x) + 1) == [0, R(4, 9)] and rt(x - sqrt(x) - 12) == [16])
C.ok('02 g3', rt(sqrt(x), x / 4 + 1) == [4] and [len(rt(sqrt(x), x / 4 + c)) for c in (-1, 0, R(1, 2), 2)] == [1, 2, 2, 0] and rt(sqrt(3 * x + 10), x) == [5] and rt(sqrt(x - 7) - 1) == [8] and rt(sqrt(x - 7) + 1) == [] and rt(sqrt(x + 20) - x) == [5] and (sqrt(x + 20) - x).subs(x, -4) == 8)
C.ok('02 idea', rt(sqrt(x + 3), x - 3) == [6] and squared(x + 3, x - 3) == [1, 6] and rt(sqrt(x + 3), x + 1) == [1] and squared(x + 3, x + 1) == [-2, 1] and rt(sqrt(x + 3), x + 4) == [] and rt(sqrt(x + 3), 3 - x) == [1])

# ============ 03-derivative ============
def d(f, p=None):
    g = sp.diff(f, x)
    return g if p is None else sp.nsimplify(sp.simplify(g.subs(x, p)))
def tan(f, p): return sp.expand(f.subs(x, p) + d(f, p) * (x - p))
def flat(f): return rt(sp.together(d(f)))
def eq(f, *opts, at=(1, 2, 5)): return [all(abs(sp.N((f - o).subs(x, v))) < 1e-9 for v in at) for o in opts]
C.num(3101, d(sqrt(x), 25)); C.num(3102, d(6 * sqrt(x), 9))
g = sqrt(4 * x + 1); C.choice(3103, 0, eq(d(g), 1 / (2 * g), 4 / g, 2 / g, 1 / (2 * sqrt(4))))
C.num(3104, d(sqrt(x**2 + 9), 4)); C.num(3105, *[v for v in (4, 9, 16, 36) if d(sqrt(x), v) == R(1, 6)])
C.choice(3106, 0, [False, d(sqrt(x - 4)).subs(x, 4) == 0, False, sqrt(x - 4).subs(x, 4) == 0 and d(sqrt(x - 4)).subs(x, 4) == sp.zoo])
g = sqrt(10 * x - x**2); C.num(3107, d(g, 2), *flat(g))
C.num(3108, *sp.solve(sp.diff(sqrt(a * x + 9), x).subs(x, 0) - 2, a))
C.num(3121, d(sqrt(x), 16)); g = sqrt(6 * x - 5); C.choice(3122, 0, eq(d(g), 3 / g, 1 / (2 * g), 6 / g, 1 / (2 * sqrt(6)))); C.num(3123, d(sqrt(x**2 + 16), 3))
C.choice(3124, 0, [Interval.open(7, oo) == w for w in (ge(7), Interval.open(7, oo), S.Reals - sp.FiniteSet(7), S.Reals)])

C.num(3201, d(x**2 - 4 * sqrt(x), 1)); C.num(3202, d(x * sqrt(x), 4))
g = sqrt(x + 3); C.choice(3203, 0, eq(d(x * g), (x + 1) / (2 * g), (3 * x + 6) / (2 * g), (3 * x + 3) / (2 * g), 1 / (2 * g)))
C.num(3204, *flat(x - 6 * sqrt(x) + 2)); C.num(3205, *flat((x - 9) * sqrt(x)))
C.choice(3206, 0, [len([v for v in flat((x + 6) * sqrt(x)) if v >= 0]) == n for n in range(4)]); C.ok('3206', d((x + 6) * sqrt(x), 1) > 0 and d((x + 6) * sqrt(x), 100) > 0)
C.ok('3207', flat(x**2 * sqrt(10 - x)) == [0, 8]); C.num(3207, max(flat(x**2 * sqrt(10 - x))))
C.num(3208, *sp.solve(2 * (-8 + a) - 8, a)); C.ok('3208', flat(x * sqrt(x + 12)) == [-8])
C.num(3221, d(3 * x + 8 * sqrt(x), 4)); C.choice(3222, 0, eq(d(x * sqrt(x)), 1 / (2 * sqrt(x)), sqrt(x), sqrt(x) / 2, 3 * sqrt(x) / 2)); C.num(3223, *flat(2 * sqrt(x) - x))
g = sqrt(x + 1); C.choice(3224, 0, eq(g + x / (2 * g), (2 * x + 1) / (2 * g), (3 * x + 1) / (2 * g), (3 * x + 2) / (2 * g), (x + 2) / (2 * g)))

T = tan(sqrt(x), 9); C.num(3301, d(T), T.subs(x, 0))
C.choice(3302, 0, eq(tan(sqrt(2 * x + 1), 4), x / 3 + R(5, 3), x / 6 + R(7, 3), x / 3 + 3, 3 * x - 9))
P = rt(d(sqrt(x + 5)), R(1, 4))[0]; C.num(3303, P, sqrt(P + 5)); C.num(3304, tan(x - 2 * sqrt(x), 4).subs(x, 0))
g = sqrt(x**2 - 6 * x + 25); C.num(3305, g.subs(x, flat(g)[0])); C.num(3306, *[v for v in sp.solve(a**2 - 8 * a, a) if v > 0]); C.ok('3306', d(sqrt(8 * x), 2) == 1)
T = tan(2 * sqrt(x), 9); z = sp.solve(T, x)[0]; C.num(3307, d(T), z, -z * T.subs(x, 0) / 2, [v for v in range(1, 40) if sp.solve(tan(2 * sqrt(x), v), x) == [-16]][0])
f = x * sqrt(x + 9); C.ok('3308 a', d(f, 0) == 3); C.num(3308, 9, *flat(f), None); C.choice(3308, 2, [len(rt(f, 3 * x)) == n for n in (1, 2, 3, 0)])
C.num(3321, d(sqrt(x + 7), 9)); C.choice(3322, 0, eq(tan(sqrt(x), 1), x / 2 + 1, x, x / 2 + R(1, 2), 2 * x - 1)); C.num(3323, *rt(d(sqrt(x)), R(1, 10))); C.num(3324, tan(sqrt(4 * x), 1).subs(x, 0))

C.ok('03 u1', R(21, 10)**2 == R(441, 100) and R(201, 100)**2 == R(40401, 10000) and round(0.1 / 0.41, 3) == 0.244 and round(0.01 / 0.0401, 3) == 0.249 and d(sqrt(x), R(1, 16)) == 2 and d(sqrt(x), R(1, 100)) == 5 and d(sqrt(x), R(1, 10000)) == 50 and d(sqrt(3 * x + 4), 0) == R(3, 4) and d(sqrt(x**2 + 5), 2) == R(2, 3) and R(1005, 100)**2 == R(1010025, 10000))
C.ok('03 u2', flat(x - 10 * sqrt(x)) == [25] and d(x * sqrt(x + 6), 3) == R(7, 2) and flat(x * sqrt(x + 6)) == [-4] and [v for v in flat((x + 3) * sqrt(x)) if v >= 0] == [] and flat(x**2 * sqrt(x + 10)) == [-8, 0] and round(4.41 * 2.1, 3) == 9.261)
C.ok('03 u3', tan(sqrt(x + 3), 6) == x / 6 + 2 and tan(sqrt(x + 3), -2) == x / 2 + 2 and tan(8 * sqrt(x), 4) == 2 * x + 8 and flat(x - 8 * sqrt(x)) == [16] and 16 - 8 * 4 == -16)
C.ok('03 g1', R(31, 10)**2 == R(961, 100) and round(0.1 / 0.61, 3) == 0.164 and d(sqrt(8 * x + 1), 0) == 4 and d(sqrt(8 * x + 1), 1) == R(4, 3) and d(sqrt(x - 1), 5) == R(1, 4) and d(sqrt(x**2 + 7), 3) == R(3, 4) and d(sqrt(2 * x), 2) == 1 / sqrt(4) and d(5 * sqrt(x), 4) == R(5, 4))
C.ok('03 g2', round(9.61 * 3.1, 3) == 29.791 and round(2.791 / 0.61, 2) == 4.58 and d(x * sqrt(x), 9) == R(9, 2) and d(x * sqrt(x + 8), 1) == R(19, 6) and d((x - 4) * sqrt(x), 4) == 2 and flat((x - 6) * sqrt(x)) == [2] and flat(x - 14 * sqrt(x)) == [49] and rt(x - 14 * sqrt(x)) == [0, 196])
C.ok('03 g3', tan(2 * sqrt(x), 4) == x / 2 + 2 and tan(sqrt(3 * x + 1), 5) == 3 * x / 8 + R(17, 8) and rt(d(sqrt(x + 1)), R(1, 6)) == [8] and tan(12 * sqrt(x), 9) == 2 * x + 18 and 18 * 9 / 2 == 81 and d(sqrt(x), R(1, 4)) == 1)
C.ok('03 idea', str(sp.N(sqrt(101), 6)) == '10.0499' and (10 + R(101, 10)) / 2 == R(1005, 100) and round(float(sqrt(26)), 3) == 5.099 and round(float(sqrt(24)), 3) == 4.899 and 11**2 - 100 == 21)

C.done()
