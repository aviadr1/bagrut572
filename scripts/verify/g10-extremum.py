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
cake = 60 * x - x**2; v, p = ext(cake - 500, 0, 60); c.num(92, p, None, ext(cake, 0, 60)[0]); q = ext(cake - 700, 0, 60)[1]; c.choice(92, 1, [q > p, q < p, q == p, False])
C = x**3 - 3 * x**2 + 30 * x; v, p = ext(75 * x - C, 0, 50); c.num(16, p, v)
v, p = ext((220 - 5 * x - 140) * (50 + 5 * x), 0, 16); c.num(17, 220 - 5 * p); c.ok('17 profit', v == 4225)
cost = x**2 + 2 * (30 - x)**2; v, p = ext(cost, 0, 30, min); c.num(93, p, v, ext(cost, 0, 15, min)[0]); c.ok('93 whole', ext(cost, 0, 30, min, ints=True) == (v, p) and ext(cost, 0, 15, min)[1] == 15 and same(cost, 3 * x**2 - 120 * x + 1800))
c.num('q09', 25 + 3 * 2 - 15); c.choice('q10', 0, [e.subs(x, 1) == 76 * 110 for e in ((80 - x) * (100 + 10 * x), (80 - 4 * x) * 100, (80 + 4 * x) * (100 - 10 * x), (80 - 4 * x) * (100 + 10 * x))])
c.num('q11', 70 + 6 * 5); c.num('q12', ext((20 + x) * (60 - x), 0, 60)[0])

fee = (60 - 3 * x) * (12 + 2 * x); v, p = ext(fee, 0, 20); c.num(19, 60 - 3 * p); c.ok('19 premise', p == 7)
c.choice(20, 0, [same(x**2 * (36 - 3 * x), 36 * x**2 - 3 * x**3) and 36 / 3 == 12, False, False, False])
c.num(21, ext(x**2 * (36 - 3 * x), 0, 12)[0]); c.num(22, ext(x**2 * (24 - 2 * x), 0, 12)[0])
camp = (20 + x) * (200 - 4 * x - 80); v, p = ext(camp, 0, 30); c.num(23, p, 200 - 4 * p, ext(camp, 0, 3)[0]); c.ok('23', v == 2500)
h = (18 - 2 * x) * x**2; c.num(24, ext(h, 0, 9)[0], ext(h, 7, 9)[0], ext((18 - 2 * x)**2 + x**2, 1, 8, min, ints=True)[0])
c.num('q13', ext(x**2 * (15 - 2 * x), 0, R(15, 2))[0]); c.choice('q14', 0, [False, True, False, False]); c.choice('q15', 0, [False, False, True, False]); c.num('q16', ext((30 + x) * (70 - x), 0, 15)[0])

# ---------- 02-geometry ----------
def poly(*pts):
    """Area from the coordinates of the corners, independent of the way the solution computes it."""
    return sp.expand(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(pts, pts[1:] + pts[:1])) / 2)


def tilt(a, b): return poly((x, 0), (a, x), (a - x, b), (0, b - x))
def aef(a, b, k=1): return poly((0, 0), (a, x), (a - k * x, b))
def line(p, h): return h - R(h, 1) * x / p   # height of the hypotenuse above x


T = lambda i, part, good, *opts: c.choice(i, part, [same(o, good) for o in opts])
T(25, 0, (36 - 2 * x) / 2, 36 - x, 36 - 2 * x, 18 - x, 18 - 2 * x)
c.num(26, ext(x * (52 - 2 * x) / 2, 0, 26)[0]); v, p = ext(x * (56 - 2 * x), 0, 28); c.num(27, v, (56 - 2 * p) / p)
c.num(28, 4, ext(x * (48 - 4 * x) / 2, 0, 12)[0]); c.open(29, 0, same((6 + x) * (6 - x), 36 - x**2), 2 * ((6 + x) + (6 - x)) == 24)
c.choice(30, 0, [False, False, False, [k for k in range(1, 32) if 0 < 64 - 2 * k <= 20] == list(range(22, 32))]); c.num(30, None, ext(x * (64 - 2 * x), 22, 32)[0])
c.num('q17', ext(x * (22 - x), 0, 22)[0]); c.num('q18', ext(x * (20 - 2 * x), 0, 10)[0]); T('q19', 0, x * (50 - 2 * x), x * (25 - x), x * (50 - 2 * x), 2 * x * (50 - x), x * (50 - x)); T('q20', 0, (36 - 3 * x) / 2, 18 - R(3, 2) * x, 18 - x, 36 - 3 * x, 12 - x)

T(31, 0, poly((0, 0), (9, 0), (9, x)), 9 * x / 2, 9 * x, 7 * x / 2, 9 * (7 - x) / 2)
c.num(32, ext(tilt(14, 14), 0, 14, min)[0]); T(33, 0, tilt(16, 12), 192 - 56 * x + 4 * x**2, 192 - 28 * x + 2 * x**2, 192 - 14 * x + x**2, 192 - 2 * x**2); c.num(33, None, ext(tilt(16, 12), 0, 12, min)[0])
v, p = ext(aef(12, 10), 0, 10, min); c.num(34, p, v); f = aef(12, 12, 2); c.num(35, ext(f, 0, 6, min)[0], ext(f, 0, 6)[0]); c.ok('35 ends', f.subs(x, 0) == f.subs(x, 6) == 72)
a = sp.symbols('a', positive=True); av = sp.solve(sp.diff(tilt(a, 10), x).subs(x, 6), a)[0]; v, p = ext(tilt(av, 10), 0, 10, min); c.num(36, av, v, ext(tilt(34, 10), 0, 10, min)[0]); c.ok('36', p == 6)
c.num('q21', ext(tilt(4, 4), 0, 4, min)[0]); T('q22', 0, poly((0, 0), (x, 0), (0, 9 - x)), 9 * x / 2, x * (9 - x), x**2 / 2, x * (9 - x) / 2); T('q23', 0, tilt(7, 5), 35 - 6 * x + x**2, 35 - 2 * x**2, 35 - 12 * x + 2 * x**2, 35 - 24 * x + 4 * x**2); c.choice('q24', 0, [False, poly((0, 0), (6, x), (0, 6)) == 18, False, False])

w = lambda b, h: b * (1 - x / sp.Integer(h))   # width of a triangle at height x
c.num(37, w(15, 10).subs(x, 4)); T(38, 0, line(8, 16), 16 - 2 * x, 2 * x, 16 - x / 2, 8 - x); c.num(38, None, ext(x * line(8, 16), 0, 8)[0]); c.num(39, ext(x * w(18, 12), 0, 12)[0])
g = x * (2 * a - 2 * x); top = g.subs(x, sp.solve(sp.diff(g, x), x)[0]); c.num(40, sp.solve(top - 18, a)[0]); per = sp.expand(2 * (x + w(8, 12))); c.open(41, 0, same(per, 16 + R(2, 3) * x), sp.diff(per, x) == R(2, 3), per.subs(x, 12) == 24); c.num(41, None, 2 * (5 + w(12, 12).subs(x, 5))); c.ok('41 const', same(2 * (x + w(12, 12)), 24))
h = sq(100 - 36); f = x * w(12, h); c.num(42, h, ext(f, 0, h)[0], ext(f, 0, 3)[0])
c.choice('q25', 0, [same(o, w(10, 7)) for o in (10 * x / 7, 10 * (7 - x) / 7, R(7, 10) * (10 - x), 10 - x)]); c.num('q26', ext(x * line(6, 8), 0, 6)[0]); c.num('q27', ext(x * w(14, 6), 0, 6)[0]); c.num('q28', *[ext(x * w(b, 140 // b), 0, 140 // b)[0] for b in (10,)]); c.ok('q28 any', all(ext(x * w(b, 140 // b), 0, 140 // b)[0] == 35 for b in (7, 14, 20, 35)))

c.choice(43, 0, [False, False, True, False]); c.num(44, ext(x * (18 - x) / 2, 0, 18)[0]); y = (56 - 4 * x - 2 * x) / 2; T(45, 0, y, 56 - 6 * x, 28 - 3 * x, 14 - x, 28 - 2 * x); c.num(45, None, ext(x**2 + x * y, 0, R(28, 3))[0])
v, p = ext(x**2 + (14 - x)**2, 0, 14, min); c.num(46, v, p * (14 - p) / 2); c.ok('46 largest', ext(x * (14 - x) / 2, 0, 14)[0] == R(49, 2))
f = line(18, 12); c.open(47, 0, True); s = sp.solve(f - x, x)[0]; c.num(47, None, ext(x * f, 0, 18)[0], s); c.ok('47 square', s**2 == R(5184, 100))
f = poly((x, 0), (20, 12 - x), (20 - x, 12), (0, x)); c.open(48, 0, True); c.num(48, None, ext(f, 0, 12)[0], ext(f, 0, 6)[0])
c.num('q29', ext(x * (12 - x) / 2, 0, 12)[0]); c.num('q30', ext(x * (10 - x) / 2, 0, 10)[0]); c.choice('q31', 0, [True, False, False, False]); p = ext(x * line(10, 24), 0, 10)[1]; c.num('q32', sq(p**2 + (24 - line(10, 24).subs(x, p))**2)); c.ok('q32 both', sq((10 - p)**2 + line(10, 24).subs(x, p)**2) == 13)

# ---------- 03-on-graphs ----------
def meet(f, g): return sorted(s for s in sp.solve(sp.sympify(f) - g, x) if s.is_real)
def gap(f, g, a=None, b=None, kind=max):
    """Longest (shortest) vertical segment, between the meeting points if no range is given; checks which graph is above."""
    if a is None: a, b = meet(f, g)[0], meet(f, g)[-1]
    assert all((f - g).subs(x, a + (b - a) * R(k, 10)) > 0 for k in range(1, 10))
    return ext(f - g, a, b, kind)


F = lambda f, v: sp.sympify(f).subs(x, v)
def under(f, a=1): return poly((-x, 0), (x, 0), (x, f), (-x, f)) if a else poly((0, 0), (x, 0), (x, f), (0, f))


c.num(49, F(10 - x**2, 1) - F(2 * x - 1, 1)); c.choice(50, 0, [meet(x + 4, x**2 - 2 * x) == q for q in ([0, 2], [-4, 1], [-1, 4], None)]); c.num(50, None, gap(x + 4, x**2 - 2 * x)[0]); c.num(51, gap(-x**2 + 4 * x + 5, x**2 - 4 * x + 5)[0])
v, p = gap(6 * x**2, x**3); c.num(52, p, v); d = x**2 + 4 - 2 * x; c.num(53, ext(d, -99, 99, min)[0], None); c.choice(53, 1, [False, F(d, 10) == 84 and F(d, 100) == 9804, False, False]); c.ok('53 apart', sp.solveset(d, x, sp.S.Reals) == sp.S.EmptySet)
l = (x - -x) + 9 - x**2; T(54, 0, l, x + 9 - x**2, 2 * x * (9 - x**2), 9 - x**2, 2 * x + 9 - x**2); c.num(54, None, ext(l, 0, 3)[0], ext(l, 2, 3)[0])
c.num('q33', F(3 * x + 1 - x**2, 2)); T('q34', 0, x + 6 - x**2, x + 6 - x**2, x**2 - x - 6, x + 6 + x**2, 2 * x); c.num('q35', gap(4 * x, x**2)[0]); c.num('q36', max(meet(16 - x**2, 7)) - min(meet(16 - x**2, 7)))

c.num(55, F(under(20 - x**2), 3)); c.num(56, ext(under(18 - 3 * x, 0), 0, 6)[0]); v, p = ext(under(48 - x**2), 0, sq(48)); c.num(57, p, v); c.num(58, ext(under((6 - x)**2, 0), 0, 6)[0])
c.num(59, ext(under(75 - x**2), 0, sq(75))[0], ext(2 * (2 * x) + 2 * (75 - x**2), 0, sq(75))[0])
h = (9 - x**2) - (x**2 - 15); T(60, 0, h, -6, 24 - 2 * x**2, 9 - x**2, 2 * x**2 - 24); s = [k for k in sp.solve(h - 2 * x, x) if k > 0][0]; c.num(60, None, ext(2 * x * h, 0, sq(12))[0], (2 * s)**2); c.ok('60 fits', s < sq(12))
T('q37', 0, x - -x, x, 30 - x**2, 2 * x, x**2); c.num('q38', ext(2 * x * (3 - x**2), 0, sq(3))[0]); c.num('q39', ext(under(10 - 2 * x, 0), 0, 5)[0]); T('q40', 0, poly((x, 0), (8, 0), (8, x**2), (x, x**2)), 8 * x**2, x**3, 2 * x**3, (8 - x) * x**2)

c.num(61, poly((0, 0), (5, 0), (2, F(5 * x - x**2, 2)))); f = 10 * x - x**2; c.num(62, ext(poly((0, 0), (10, 0), (x, f)), 0, 10)[0]); f = 12 * x - x**2; v, p = ext(poly((0, 0), (x, 0), (x, f)), 0, 12); c.num(63, p, v)
f = x**3 - 27 * x; c.num(64, ext(-poly((0, 0), (2, 0), (x, f)), 0, 5)[0]); c.ok('64 below', all(F(f, k) < 0 for k in range(1, 6))); f = 48 - x**2; c.num(65, ext(poly((0, 0), (x, f), (-x, f)), 0, sq(48))[0])
f = 12 - x**2; c.num(66, ext(poly((0, 0), (x, f), (0, f)), 0, sq(12))[0], sp.solve(poly((0, 0), (x, f), (0, 12)) - 12, x)[0]); c.open(66, 2, same(poly((0, 0), (x, f), (0, 12)), 6 * x))
c.num('q41', abs(-7)); c.num('q42', ext(poly((0, 0), (4, 0), (x, 4 * x - x**2)), 0, 4)[0]); c.num('q43', ext(poly((0, 0), (x, 0), (x, 15 * x - x**2)), 0, 15)[1]); c.choice('q44', 0, [True, False, False, False])

c.choice(67, 0, [meet(5 * x + 6, x**2) == q for q in ([-1, 6], [-6, 1], [0, 6], [-3, -2])]); c.num(68, gap(-x**2 + 5 * x, x**2 - 3 * x)[0]); f = -x**2 + 7 * x; c.ok('69 range', meet(f, x) == [0, 6]); c.num(69, ext(-poly((0, 0), (x, f), (x, x)), 0, 6)[0])
f = under(a - 3 * x**2); av = sp.solve(sp.diff(f, x).subs(x, 1), a)[0]; v, p = ext(f.subs(a, av), 0, sq(av / 3)); c.num(70, av, v); c.ok('70', p == 1)
c.num(71, gap(6 * x**2, x**3, 1, 3)[0], gap(6 * x**2, x**3, 1, 3, min)[0]); f = -x**2 + 11 * x; v, p = gap(f, 2 * x); c.num(72, meet(f, 2 * x)[-1], v, None, ext(-poly((0, 0), (x, f), (x, 2 * x)), 0, 9)[0]); c.open(72, 2, sp.diff(f, x).subs(x, p) == 2, p == R(9, 2))
c.num('q45', gap(6 * x, x**2)[1]); T('q46', 0, x * (4 * x - x**2) / 2, 4 * x - x**2, (4 * x**2 - x**3) / 2, (4 * x - x**2) / 2, 4 * x**2 - x**3); c.num('q47', sp.solve(sp.diff(under(a - x**2), x).subs(x, 2), a)[0]); c.num('q48', gap(8 * x - x**2, 2 * x)[0])

# ---------- 04-with-roots ----------
def strip(b): return poly((x, 0), (b, 0), (b, sq(x)), (x, sq(x)))
def d2(px, py, q): return sp.expand((px - q[0])**2 + (py - q[1])**2)


def near(px, py, q, lo=-99, hi=99):
    """(shortest distance, place)"""
    v, p = ext(d2(px, py, q), lo, hi, min); return sq(v), p


y = sq(x)
c.num(73, F(strip(10), 1)); T(74, 0, strip(15), x * y, (15 - x) * y, 15 * y, x * sq(15 - x)); c.num(74, None, ext(strip(15), 0, 15)[1]); c.num(75, ext(under(sq(12 - x), 0), 0, 12)[0]); c.num(76, ext(strip(48), 0, 48)[0])
v, p = ext(poly((x, 0), (27, 0), (x, y)), 0, 27); c.num(77, v, poly((0, 0), (27, 0), (p, sq(p)))); c.num(78, ext(strip(75), 0, 75)[0], ext(strip(75), 1, 16)[0], ext(strip(75), 1, 16, min)[0])
T('q49', 0, strip(20) / y, x, y, x - 20, 20 - x); c.num('q50', F(strip(13), 4)); c.num('q51', ext(strip(3), 0, 3)[0]); f = strip(18); c.ok('q52', same(sp.diff(f, x), (18 - 3 * x) / (2 * y))); c.num('q52', ext(f, 0, 18)[1])

c.num(79, sq(F(d2(x, y, (5, 0)), 9))); T(80, 0, d2(x, y, (5, 0)), x**2 - 9 * x + 25, x**2 - 10 * x + 25, x**2 + x - 25, x**2 - 9 * x + 5); v, p = near(x, y, (R(25, 2), 0), 0); c.num(81, p, v)
v, p = near(x, y, (3, 0), 0); c.num(82, v, None); c.open(82, 1, p == R(5, 2), v**2 == R(11, 4)); v, p = near(x, 3 * x, (0, 10)); c.num(83, p, v); v, p = near(x, x**2, (0, R(9, 2)), 0); c.num(84, p, v); c.ok('84 other side', near(x, x**2, (0, R(9, 2)), -99, 0) == (v, -2))
c.num(85, near(x, y, (R(3, 10), 0), 0)[0], max(R(k, 100) for k in range(1, 101) if near(x, y, (R(k, 100), 0), 0)[1] == 0))
c.choice('q53', 0, [False, False, True, False]); c.num('q54', sq(16)); c.num('q55', near(x, y, (R(9, 2), 0), 0)[1]); c.num('q56', near(x, 2 * x + 5, (0, 0))[1])

c.choice(86, 0, [False, True, False, False]); c.ok('86 sign', F(x**2 - 3 * x, 1) < 0); g = y - x / 6; c.num(87, ext(g, 0, 36)[0]); c.ok('87 range', sp.solve(g, x) == [0, 36]); v, p = ext(6 * y - x, 0, 99); c.num(88, p, v); c.ok('88 zero', F(6 * y - x, 36) == 0); c.num(89, ext(y - x / 8, 0, 9)[0])
y3 = sq(x + 3); T(90, 0, (0 - x) * y3, x * y3, (x + 3) * y, -x * y3, 3 * y3); c.num(90, None, ext(-x * y3, -3, 0)[0], near(x, y3, (0, 0), -3, 0)[0]); f = x * sq(36 - x); v, p = ext(f, 0, 36); c.num(91, p, v, ext(2 * x + 2 * sq(36 - x), 0, 36)[0])
T('q57', 0, (x * sq(10 - x))**2, 10 * x**2 - x**3, 10 * x - x**2, x * (10 - x), x**2 * sq(10 - x)); c.num('q58', ext(y - x / 2, 0, 4)[0]); c.num('q59', sq(144)); c.num('q60', ext(4 * y - x, 0, 99)[0])

# worked examples of the units
E = lambda name, got, want: c.ok(f'{name}: {got} / {want}', got == want)
E('20', ext(x * (20 - x), 0, 20), (100, 10)); E('squares 8', ext(x**2 + (8 - x)**2, 0, 8, min), (32, 4)); E('9', ext(x**2 * (9 - x), 0, 9), (108, 6)); E('4.5', R(9, 2)**3, R('91.125')); E('diff 6', ext(x * (x + 6), -9, 9, min), (-9, -3))
S = x**2 + (3 - x)**2; E('rope', (ext(S, 0, 3)[0], ext(S, 0, 3, min)), (9, (R(9, 2), R(3, 2)))); f = x * (x - 3)**2; E('end', [f.subs(x, k) for k in (0, 1, 3, 5)], [0, 4, 0, 20]); E('end max', ext(f, 0, 5), (20, 5)); E('15', ext(x * (15 - x), 0, 15, ints=True)[0], 56)
P = (10 + x) * (80 - 4 * x); E('kiosk', [P.subs(x, k) for k in (0, 1, 2)], [800, 836, 864]); E('kiosk max', ext(P, 0, 20), (900, 5)); P = (60 - 5 * x) * (160 + 40 * x); E('show', ext(P, 0, 12), (12800, 4)); E('show 0', P.subs(x, 0), 9600)
E('ton', ext(78 * x - (x**3 - 9 * x**2 + 30 * x), 0, 50), (448, 8)); c.ok('cost rises', all(d > 0 for d in [(3 * k * k - 18 * k + 30) for k in range(20)]))
P = (40 + x) * (90 - x); E('trip', ext(P, 0, 90), (4225, 25)); E('trip 60', ext(P, 0, 20), (4200, 20)); E('trip 1', P.subs(x, 1), 3649); E('three', ext(x * 2 * x * (27 - 3 * x), 0, 9), (648, 6)); P = (100 - 2 * x) * (40 + 2 * x); E('gym', ext(P, 0, 50), (4900, 15)); E('gym 60', ext(P, 0, 10), (4800, 10))

E('garden', ext(x * (20 - x), 0, 20), (100, 10)); E('wall', ext(x * (40 - 2 * x), 0, 20), (200, 10)); E('pens', ext(x * (30 - R(3, 2) * x), 0, 20), (150, 10)); E('short wall', ext(x * (40 - 2 * x), 12, 20), (192, 12))
E('tilt 10', ext(tilt(10, 10), 0, 10, min), (50, 5)); E('tilt 12x8', ext(tilt(12, 8), 0, 8, min), (46, 5)); E('aef 8', ext(aef(8, 8), 0, 8, min), (24, 4)); c.ok('rules', same(tilt(12, 8), 96 - 20 * x + 2 * x**2) and same(aef(8, 8), 32 - 4 * x + x**2 / 2))
E('board', ext(x * line(12, 9), 0, 12), (27, 6)); E('base', ext(x * w(20, 10), 0, 10), (50, 5)); E('4,10', ext(x * line(4, 10), 0, 4), (10, 2)); E('kite', ext(x * (20 - x) / 2, 0, 20), (50, 10)); E('hyp', ext(x**2 + (12 - x)**2, 0, 12, min), (72, 6)); E('16,12', ext(x * line(16, 12), 0, 16), (48, 8))

E('gap', (gap(2 * x + 3, x**2), meet(2 * x + 3, x**2)), ((4, 1), [-1, 3])); f, g = 8 - x**2, x**2 - 4 * x + 2; E('two parabolas', (gap(f, g), meet(f, g), F(f, 1), F(g, 1)), ((8, 1), [-1, 3], 7, -1)); E('cubic', gap(3 * x**2, x**3), (4, 2))
f = under(27 - x**2); E('arch', (ext(f, 0, sq(27)), F(f, 1), F(f, 5)), ((108, 3), 52, 20)); E('arch per', ext(4 * x + 54 - 2 * x**2, 0, sq(27)), (56, 1)); E('line', ext(under(8 - 2 * x, 0), 0, 4), (8, 2))
f = 9 * x - x**2; E('triangle', (ext(x * f / 2, 0, 9), F(f, 6), F(x * f / 2, 4.5) // 0.1), ((54, 6), 18, 455)); E('fixed', ext(3 * (6 * x - x**2), 0, 6), (27, 3)); E('below', ext(3 * (12 * x - x**3) / 2, 0, 3), (24, 2)); E('two', ext(x * (27 - x**2), 0, sq(27)), (54, 3))
f = -x**2 + 5 * x; E('combo', (meet(f, 2 * x), gap(f, 2 * x), ext(x * (f - 2 * x) / 2, 0, 3), sp.diff(f, x).subs(x, R(3, 2))), ([0, 3], (R(9, 4), R(3, 2)), (2, 2), 2)); f = under(a - 2 * x**2); av = sp.solve(sp.diff(f, x).subs(x, 2), a)[0]; E('param', (av, ext(f.subs(a, av), 0, sq(12))), (24, (64, 2)))
y = sq(x); f = strip(12); E('root', (ext(f, 0, 12), F(f, 1), F(f, 9)), ((16, 4), 11, 9)); c.ok("root S'", same(sp.diff(f, x), (12 - 3 * x) / (2 * y))); f = x * sq(9 - x) / 2; E('tri root', ext(f, 0, 9), (3 * sq(3), 6)); c.ok("tri S'", same(sp.diff(f, x), (18 - 3 * x) / (4 * sq(9 - x)))); E('6', ext(strip(6), 0, 6), (4 * sq(2), 2))
E('near', (near(x, y, (R(5, 2), 0), 0), d2(x, y, (R(5, 2), 0))), ((R(3, 2), 2), x**2 - 4 * x + R(25, 4))); E('near line', near(x, 2 * x, (0, 5)), (sq(5), 2)); E('near end', near(x, y, (R(1, 2), 0), 0), (R(1, 2), 0)); c.ok('above A', round(float(sq(2.5)), 2) == 1.58)
f = x * sq(27 - x); E('down', (ext(f, 0, 27), ext(f, 0, 11)), ((54, 18), (44, 11))); c.ok("down S'", same(sp.diff(f, x), (54 - 3 * x) / (2 * sq(27 - x)))); E('root gap', (ext(y - x / 4, 0, 16), sp.solve(y - x / 4, x)), ((1, 4), [0, 16]))

# ---------- the stories of the openings ----------
V = sp.pi / 2 * x * (100 - x**2); v, p = ext(V, 0, 10)
c.ok('barrels: radius^2 pi length', same(V, sp.pi * ((100 - x**2) / 4) * 2 * x) and [round(float(V.subs(x, k))) for k in (6, 8)] == [603, 452] and round(float(v)) == 605 and round(float(p), 1) == 5.8 and 6**2 + 8**2 == 100)
c.ok('screens', 8**2 + 6**2 == 100 and round(9.6**2 + 2.8**2, 9) == 100 and round(9.6 * 2.8) == 27)
c.ok('arch and fridge', F(27 - x**2, 3) == 18 and F(27 - x**2, 5) < 26 and 100 < 20 * float(sq(27)) < 110)
c.ok('pipe', [round(float(sq(d2(x, y, (R(5, 2), 0)).subs(x, k))) * 100) for k in (1, 2, R(5, 2), 4)] == [180, 150, 158, 250])
c.ok('fold the corners', ext(tilt(10, 10), 0, 10, min)[0] * 2 == 100)

c.done()
