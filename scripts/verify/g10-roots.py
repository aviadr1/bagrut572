"""Recomputes every answer of topic g10-roots from the question, and the numbers of the units and guided lessons.
Run: uv run --with sympy python scripts/verify/g10-roots.py"""
import sympy as sp
from sympy import Rational as R, S, sqrt, oo, Interval, Union, Eq
from _exercises import Checker

x, k, a, t = sp.symbols('x k a t', real=True)
C = Checker('g10-roots')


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
    prev = None
    f = sp.lambdify(x, e, 'mpmath')
    for i in range(-4000, 8001):
        v = f(R(i, 40) + R(1, 977))
        v = float(v) if sp.im(v) == 0 else None
        if prev is not None and v is not None and prev * v < 0 and not any(abs(float(s) - i / 40) < 0.06 for s in found): raise AssertionError(f'lost root of {e} near {i / 40}')
        prev = v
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

C.done()
