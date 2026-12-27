"""Recomputes every numeric answer of g10-extremum from the givens of each question. Run: uv run --with sympy python scripts/verify/g10-extremum.py"""
import sympy as sp
from _exercises import Checker

x = sp.symbols('x', real=True)
R, sq = sp.Rational, sp.sqrt
c = Checker('g10-extremum')


def ext(f, a, b, kind=max, ints=False):
    """(value, place) of the absolute extremum of f on [a, b]: ends and zeros of f', or all whole numbers."""
    f = sp.sympify(f)
    if ints:
        spots = range(int(sp.ceiling(a)), int(sp.floor(b)) + 1)
    else:
        zeros = sp.solveset(sp.diff(f, x), x, sp.Interval(a, b))
        spots = [a, b, *zeros]
    v, p = kind(((sp.nsimplify(f.subs(x, s)), s) for s in spots), key=lambda q: float(q[0]))
    return sp.simplify(v), p


def same(f, g): return sp.simplify(sp.sympify(f) - sp.sympify(g)) == 0


# ---------- 01-method ----------
c.choice(1, 0, [same(2 * x + y, 30) for y in (30 - x, 30 - 2 * x, 15 - x, 2 * x - 30)])
c.num(2, ext(x * (26 - x), 0, 26)[0])
c.num(3, ext(x * (24 - 2 * x), 0, 12)[0])
v, p = ext(x**2 * (15 - x), 0, 15); c.num(4, p, v)
c.num(5, ext(x**2 + 3 * (12 - x)**2, -50, 50, min)[0])
c.num(6, ext(x * (20 - x), 13, 100)[0])
c.choice('q01', 0, [False, False, True, False])
c.num('q02', ext(x * (18 - x), 0, 18)[0]); c.num('q03', ext(x * (x + 10), -99, 99, min)[0])
c.choice('q04', 0, [True, False, False, False])

c.choice(7, 0, [False, 4 * 7 == 28, False, False])
f = x * (x - 6)**2
c.num(8, ext(f, 0, 7)[0], None); c.choice(8, 1, [False, False, False, f.subs(x, 0) == f.subs(x, 6) == ext(f, 0, 7, min)[0]])
c.num(9, ext(f, 0, 9)[0])
c.num(10, ext(x**2 + (10 - x)**2, 0, 4, min)[0])
c.num(11, ext(x**2 * (11 - x), 0, 11, ints=True)[0])
g = x**2 + (4 - x)**2; c.open(12, 0, ext(g, 0, 4)[0] == 16, g.subs(x, 0) == g.subs(x, 4) == 16, ext(g, 0, 4, min) == (8, 2))
c.choice('q05', 0, [False, False, True, False]); c.num('q06', ext(x**2 - 2 * x, 0, 4)[0]); c.num('q07', ext(x * (13 - x), 0, 13, ints=True)[0]); c.choice('q08', 0, [True, False, False, False])

c.num(13, (30 - 12) * 45)
bike = (40 + 5 * x) * (32 - 2 * x)
c.choice(14, 0, [e.subs(x, 1) == 45 * 30 and e.subs(x, 2) == 50 * 28 for e in ((40 + x) * (32 - 2 * x), bike, (40 + 5 * x) * 32, (40 + 2 * x) * (32 - 5 * x))])
c.num(14, None, 40 + 5 * ext(bike, 0, 16)[1])
v, p = ext((40 + x) * (500 - 10 * x), 0, 50); c.num(15, p, v)
C = x**3 - 3 * x**2 + 30 * x; v, p = ext(75 * x - C, 0, 50); c.num(16, p, v)
v, p = ext((220 - 5 * x - 140) * (50 + 5 * x), 0, 16); c.num(17, 220 - 5 * p); c.ok('17 profit', v == 4225)
show = (60 - 5 * x) * (200 + 40 * x); best = ext(show, 0, 12, ints=True)[0]; c.num(18, max(60 - 5 * k for k in range(13) if show.subs(x, k) == best)); c.ok('18 twice', [k for k in range(13) if show.subs(x, k) == best] == [3, 4] and best == 14400)
c.num('q09', 25 + 3 * 2 - 15); c.choice('q10', 0, [e.subs(x, 1) == 76 * 110 for e in ((80 - x) * (100 + 10 * x), (80 - 4 * x) * 100, (80 + 4 * x) * (100 - 10 * x), (80 - 4 * x) * (100 + 10 * x))])
c.num('q11', 70 + 6 * 5); c.num('q12', ext((20 + x) * (60 - x), 0, 60)[0])

c.num(19, 50 - 3 * 7)
c.choice(20, 0, [same(x**2 * (36 - 3 * x), 36 * x**2 - 3 * x**3) and 36 / 3 == 12, False, False, False])
c.num(21, ext(x**2 * (36 - 3 * x), 0, 12)[0]); c.num(22, ext(x**2 * (24 - 2 * x), 0, 12)[0])
camp = (20 + x) * (200 - 4 * x - 80); v, p = ext(camp, 0, 30); c.num(23, p, 200 - 4 * p, ext(camp, 0, 3)[0]); c.ok('23', v == 2500)
h = (18 - 2 * x) * x**2; c.num(24, ext(h, 0, 9)[0], ext(h, 7, 9)[0], ext((18 - 2 * x)**2 + x**2, 1, 8, min, ints=True)[0])
c.num('q13', ext(x**2 * (15 - 2 * x), 0, R(15, 2))[0]); c.choice('q14', 0, [False, True, False, False]); c.choice('q15', 0, [False, False, True, False]); c.num('q16', ext((30 + x) * (70 - x), 0, 15)[0])

# worked examples of the units
E = lambda name, got, want: c.ok(f'{name}: {got} / {want}', got == want)
E('20', ext(x * (20 - x), 0, 20), (100, 10)); E('squares 8', ext(x**2 + (8 - x)**2, 0, 8, min), (32, 4)); E('9', ext(x**2 * (9 - x), 0, 9), (108, 6)); E('4.5', R(9, 2)**3, R('91.125')); E('diff 6', ext(x * (x + 6), -9, 9, min), (-9, -3))
S = x**2 + (3 - x)**2; E('rope', (ext(S, 0, 3)[0], ext(S, 0, 3, min)), (9, (R(9, 2), R(3, 2)))); f = x * (x - 3)**2; E('end', [f.subs(x, k) for k in (0, 1, 3, 5)], [0, 4, 0, 20]); E('end max', ext(f, 0, 5), (20, 5)); E('15', ext(x * (15 - x), 0, 15, ints=True)[0], 56)
P = (10 + x) * (80 - 4 * x); E('kiosk', [P.subs(x, k) for k in (0, 1, 2)], [800, 836, 864]); E('kiosk max', ext(P, 0, 20), (900, 5)); P = (60 - 5 * x) * (160 + 40 * x); E('show', ext(P, 0, 12), (12800, 4)); E('show 0', P.subs(x, 0), 9600)
E('ton', ext(78 * x - (x**3 - 9 * x**2 + 30 * x), 0, 50), (448, 8)); c.ok('cost rises', all(d > 0 for d in [(3 * k * k - 18 * k + 30) for k in range(20)]))
P = (40 + x) * (90 - x); E('trip', ext(P, 0, 90), (4225, 25)); E('trip 60', ext(P, 0, 20), (4200, 20)); E('trip 1', P.subs(x, 1), 3649); E('three', ext(x * 2 * x * (27 - 3 * x), 0, 9), (648, 6)); P = (100 - 2 * x) * (40 + 2 * x); E('gym', ext(P, 0, 50), (4900, 15)); E('gym 60', ext(P, 0, 10), (4800, 10))

c.done()
