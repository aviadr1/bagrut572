"""Recomputes every analytic-geometry answer from the problem data. Run: uv run --with sympy python scripts/verify/analytic.py"""
import sys; sys.dont_write_bytecode = True
import math
import sympy as sp
from sympy import Point, Line, Circle, Rational as R, sqrt, pi, solve, symbols, discriminant, expand
import re
import _exercises
from _exercises import Checker

_value = _exercises.latex_value
def _braced(s):
    """\\frac12 and \\frac{25}3 -> \\frac{1}{2}, \\frac{25}{3}, the form the shared parser reads."""
    s = re.sub(r"\\frac(\d)", r"\\frac{\1}", s)
    return re.sub(r"(\\frac\{[^{}]*\})(\d)", r"\1{\2}", s)
_exercises.latex_value = lambda s: _value(_braced(s))

c = Checker("analytic")
x, y, m, k, s, t = symbols("x y m k s t", real=True)
D = lambda p, q: sqrt((p[0] - q[0])**2 + (p[1] - q[1])**2)
deg = lambda v: sp.N(v * 180 / pi)
pos = lambda xs: [v for v in xs if v > 0][0]
area = lambda a, b, d: abs((b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0])) / 2
def tangent(F, p):
    """Tangent slope of F(x, y) = 0 at p, by implicit differentiation."""
    assert sp.simplify(F.subs({x: p[0], y: p[1]})) == 0
    return sp.simplify((-sp.diff(F, x) / sp.diff(F, y)).subs({x: p[0], y: p[1]}))
def fit(pts, basis):
    """Solves for the coefficients of a curve through sampled points of a locus; more points than unknowns."""
    cs = symbols(f"c0:{len(basis)}"); sol = solve([sum(q * b.subs({x: p[0], y: p[1]}) for q, b in zip(cs, basis)) - 1 for p in pts], cs, dict=True)
    assert len(sol) == 1, sol
    return [sol[0][q] for q in cs]

# 1-9 line and circle
l = Line(Point(1, 2), Point(4, 11)); c.num(1, l.slope, l.intersection(Line(Point(0, 0), Point(0, 1)))[0].y)
C = Circle(x**2 + y**2 - 6 * x + 4 * y - 12); d2 = C.center.distance(Point(6, 1)); c.num(2, C.radius); c.choice(2, 1, [d2 == C.radius, d2 < C.radius, d2 > C.radius])
L = Line(3 * x - 4 * y + 4); c.num(3, L.distance(Point(2, 5)), [v for v in solve(abs(-4 + k) / 5 - 3, k) if v > 4][0]); assert L.contains(Point(0, 1))
q = tangent((x - 1)**2 + (y - 2)**2 - 25, (4, 6)); c.num(4, q, 6 - 4 * q)
C = Circle(Point(1, 1), Point(9, 1), Point(1, 7)); c.num(5, C.center.x, C.radius)
F = expand(x**2 + (m * x + 10)**2 - 20); m0 = pos(solve(discriminant(F, x), m)); x0 = solve(F.subs(m, m0), x)[0]; c.num(6, m0, D((0, 10), (x0, m0 * x0 + 10)))
c.num(7, max(solve((2 - k)**2 + (1 - k)**2 - k**2, k)))
P = Circle(Point(3, 0), 5).intersection(Line(Point(0, 1), Point(1, 2))); c.num(8, Line(Point(0, 1), Point(1, 2)).distance(Point(3, 0)), P[0].distance(P[1]))
a = solve(k**2 + (k - 1)**2 - (k - 1)**2 - (k - 8)**2, k)[0]; Mm = (a, a - 1); F = (x - a)**2 + (y - a + 1)**2 - D(Mm, (0, 0))**2
q, q0 = tangent(F, (1, 7)), tangent(F, (0, 0)); T = solve([y - 7 - q * (x - 1), y - q0 * x], [x, y]); T = (T[x], T[y])
c.num(9, D(Mm, (0, 0)), 7 - q, T[0], area(T, (1, 7), Mm) + area(T, Mm, (0, 0)))

# 10-17 parabola: focus found from the definition, equal distances from (f,0) and x=-f
def focus(two_p):
    f = symbols("f", positive=True); X = R(7, 3)
    return solve((X - f)**2 + two_p * X - (X + f)**2, f)[0]
c.num(10, focus(12), -focus(12)); c.num(11, R(36, 6))
q = tangent(y**2 - 4 * x, (4, 4)); c.num(12, q, 4 - 4 / q)
f = focus(8); X = [v for v in solve((x - f)**2 + 8 * x - 100, x) if v > 0][0]; c.num(13, X, sqrt(8 * X))
xs = solve((x - 1)**2 - 4 * x, x); assert focus(4) == 1; c.num(14, sum(xs), sp.simplify(D((xs[0], xs[0] - 1), (xs[1], xs[1] - 1))))
F = expand((2 * x + m)**2 - 16 * x); m0 = solve(discriminant(F, x), m)[0]; x0 = solve(F.subs(m, m0), x)[0]; c.num(15, m0, 2 * x0 + m0)
P, f = (9, 12), focus(16); T = (9 - 12 / tangent(y**2 - 16 * x, P), 0); c.num(16, D(P, (f, 0)), None, area((f, 0), P, T)); c.open(16, 1, f - T[0] == D(P, (f, 0)))
p = symbols("p", positive=True); X = solve(x / 3 - 2 * p, x)[0]; h = sqrt(2 * p * X); p0 = [v for v in solve(X * h - 48 * sqrt(3), p) if v > 0][0]
A = (X.subs(p, p0), sp.simplify(h.subs(p, p0))); assert sp.simplify(D((0, 0), A) - 2 * A[1]) == 0
f = focus(2 * p0); X1 = pos(solve((x - f)**2 + 2 * p0 * x - (2 * f)**2, x)); q = tangent(y**2 - 2 * p0 * x, A); Tx = sp.simplify(A[0] - A[1] / q)
c.num(17, p0, X1, area((Tx, 0), A, (A[0], -A[1])), 2 * deg(sp.atan(q)))

# 18-24 ellipse
def foci_ellipse(a2, b2):
    """c from the definition: the sum of distances is equal at the ends of both axes."""
    f = symbols("f", positive=True); return solve(2 * sqrt(b2 + f**2) - 2 * sqrt(a2), f)[0]
f = foci_ellipse(25, 9); P = (3, R(12, 5)); c.num(18, f, D(P, (f, 0)) + D(P, (-f, 0)))
b = symbols("b", positive=True); c.num(19, solve(2 * sqrt(b**2 + 9) - 10, b)[0]**2)
c.num(20, 2 * pos(solve(4 * x**2 - 36, x)), 2 * foci_ellipse(9, 4))
a_ = symbols("a", positive=True); a0 = [v for v in solve(9 / a_**2 + R(16, 5)**2 / (a_**2 - 9) - 1, a_) if v > 3][0]; c.num(21, a0, sqrt(a0**2 - 9))
sol = [v for v in solve([x**2 / 25 + y**2 / 9 - 1, x**2 + y**2 - 16], [x, y]) if v[0] > 0 and v[1] > 0][0]; c.num(22, sp.simplify(D(sol, (4, 0)) * D(sol, (-4, 0))), sol[1])
F = expand(9 * x**2 + 16 * (x + m)**2 - 144); c.num(23, pos(solve(discriminant(F, x), m)), len(solve(F.subs(m, 4), x)))
f = foci_ellipse(45, 20); P = [v for v in solve([x**2 / 45 + y**2 / 20 - 1, x**2 + y**2 - f**2], [x, y]) if v[0] > 0 and v[1] > 0][0]; q = tangent(x**2 + y**2 - 25, P); b0 = P[1] - q * P[0]
c.num(24, f, P[0], sp.simplify(D(P, (f, 0)) * D(P, (-f, 0))), b0 * (-b0 / q) / 2)

# 25-31 hyperbola: foci checked with the definition on two points
def foci_hyp(a2, b2):
    f = sqrt(a2 + b2)
    for X in (2 * sqrt(a2), 3 * sqrt(a2)):
        P = (X, sqrt(b2 * (X**2 / a2 - 1))); assert abs(sp.N(D(P, (-f, 0)) - D(P, (f, 0)) - 2 * sqrt(a2))) < 1e-9
    return f
f = foci_hyp(9, 16); c.num(25, f, sp.limit(sqrt(16 * (x**2 / 9 - 1)) / x, x, sp.oo), 6)
c.num(26, solve(k + R(9, 16) * k - 100, k)[0]); c.close("26", foci_hyp(64, 36), 10)
c.num(27, 2 * pos(solve(9 * x**2 - 36, x)), 2 * foci_hyp(4, 9))
a0 = pos(solve(9 / k**2 - 20 / (4 * k**2) - 1, k)); f = foci_hyp(a0**2, 4 * a0**2); c.num(28, a0, 2 * sqrt(4 * a0**2 * (f**2 / a0**2 - 1)))
l1, l2 = Line(4 * x - 3 * y), Line(4 * x + 3 * y); prod = lambda P: sp.simplify(l1.distance(Point(*P)) * l2.distance(Point(*P)))
c.num(29, prod((5, R(16, 3)))); c.open(29, 1, *[prod((X, 4 * sqrt(R(X)**2 / 9 - 1))) == R(144, 25) for X in (4, 6, 9)])
r = solve(expand(9 * x**2 - 4 * (R(3, 2) * x + 3)**2 - 36), x); c.num(30, r[0]); tan30 = sp.degree(expand(9 * x**2 - 4 * (R(3, 2) * x + 3)**2 - 36), x)
c.choice(30, 1, [tan30 == 2 and len(r) == 1, tan30 == 1, 3 + R(3, 2) * sqrt(13) == 0 or 3 - R(3, 2) * sqrt(13) == 0, False])
b2 = 9 - 5; P = [v for v in solve([x**2 / 25 + y**2 / 16 - 1, x**2 / 5 - y**2 / b2 - 1], [x, y]) if v[0] > 0 and v[1] > 0][0]; f = foci_ellipse(25, 16); assert f == foci_hyp(5, 4)
u, v = D(P, (-f, 0)), D(P, (f, 0)); c.num(31, b2, sp.simplify(u * v), deg(sp.acos(sp.simplify((u**2 + v**2 - 36) / (2 * u * v)))), area(P, (f, 0), (-f, 0)), P[1])

# 32-39 loci: sample points of the locus from its description, fit the curve through them
pts = [(X, solve((X - 1)**2 + (y - 3)**2 - (X - 5)**2 - (y - 1)**2, y)[0]) for X in (0, 1)]; l = Line(*map(lambda p: Point(*p), pts)); c.num(32, l.slope, pts[0][1])
C = Circle(expand(x**2 + y**2 - 4 * ((x - 6)**2 + y**2))); c.num(33, C.center.x, C.radius)
Q = [(4, 0), (0, 4), (0, -4), (R(12, 5), R(16, 5))]; Mids = [((8 + a) / R(2), b / R(2)) for a, b in Q]; C = Circle(*[Point(*p) for p in Mids[:3]]); assert C.center.distance(Point(*Mids[3])) == C.radius; c.num(34, C.radius, C.center.x)
Ys = [(solve((x - 3)**2 + Y**2 - (x + 3)**2, x)[0], Y) for Y in (1, 2, 5)]; ps = {Y**2 / (2 * X) for X, Y in Ys}; assert len(ps) == 1; c.num(35, ps.pop())
def centres(sign, K, r0):
    """Centres M = B-circle points: M on the line x = X with |MK| = r0 + sign*|MB|, solved numerically."""
    out = []
    for X in ((0.5, 1.5, 2.5) if sign < 0 else (4, 5, 7)):
        g = lambda Y: math.hypot(X + K, Y) - (r0 + sign * math.hypot(X - K, Y)); lo, hi = 0.0, 60.0
        assert g(lo) * g(hi) < 0
        for _ in range(200):
            mid = (lo + hi) / 2; lo, hi = (mid, hi) if g(lo) * g(mid) > 0 else (lo, mid)
        out.append((X, lo))
    return out
def conic(pts):
    (x1, y1), (x2, y2), (x3, y3) = pts; det = x1**2 * y2**2 - x2**2 * y1**2; a = (y2**2 - y1**2) / det; b = (x1**2 - x2**2) / det
    assert abs(a * x3**2 + b * y3**2 - 1) < 1e-9; return round(1 / a, 8), round(1 / b, 8)
a2, b2 = conic(centres(-1, 3, 10)); c.num(36, a2, b2)
a2, b2 = conic(centres(1, 5, 6)); assert a2 == 9; c.num(37, -b2)
right = centres(1, 5, 6)[0][0] > 0; left = any(abs(math.hypot(-X + 5, Y) - 6 - math.hypot(-X - 5, Y)) < 1e-6 for X, Y in centres(1, 5, 6)); c.choice(37, 1, [right and left, right and not left, left and not right])
pt = [(9 * math.cos(v) * 2 / 3, 9 * math.sin(v) / 3) for v in (.3, .8, 1.2)]; c.num(38, *conic(pt))
f = focus(8); ks = {sp.simplify((Y / R(2))**2 / ((f + Y**2 / R(8)) / 2 - 1)) for Y in (1, 3, 7)}; assert len(ks) == 1
hs = set()
for mm in (1, 2, R(1, 3)):
    X = solve((mm * (x - f))**2 - 8 * x, x); xn = sp.simplify(sum(X) / 2); hs.add(sp.simplify(xn - (mm * (xn - f))**2 / 4))
assert len(hs) == 1; h0 = hs.pop(); k0 = ks.pop(); b0 = solve(discriminant(expand((x + k)**2 - 4 * (x - h0)), x), k)[0]; X = solve((x + b0)**2 - k0 * (x - 1), x)
c.num(39, k0, h0, b0, D((X[0], X[0] + b0), (X[1], X[1] + b0)))
# ==================== units: practice 40+, quiz 201+ ====================
Pt = Point
def only(xs):
    xs = list(xs); assert len(xs) == 1, xs; return xs[0]
def real_pts(*eqs):
    return [(v[0], v[1]) for v in solve(list(eqs), [x, y])]
def circ(a, b, r2): return (x - a)**2 + (y - b)**2 - r2
def dl(P, A_, B_, C_): return abs(A_ * P[0] + B_ * P[1] + C_) / sqrt(A_**2 + B_**2)
def touches(line, circle, var=x, by=y):
    """The line (solved for `by`) meets the circle exactly once."""
    return discriminant(expand(circle.subs(by, only(solve(line, by)))), var) == 0
def slopes_from(P, circle):
    return solve(discriminant(expand(circle.subs(y, P[1] + m * (x - P[0]))), x), m)
def slope(P, Q): return R(Q[1] - P[1]) / (Q[0] - P[0])

# lesson 1 practice
f1 = lambda X: -1 - 3 * (X - 2); c.num(40, f1(0), only(solve(f1(k) - 2, k)))
g1 = Line(2 * x - y - 3); H = g1.projection(Pt(6, -1)); c.num(41, slope((6, -1), H), H.x, H.distance(Pt(6, -1)))
T = sp.Triangle(Pt(1, 6), Pt(-2, 0), Pt(6, 4)); alt = Line(T.altitudes[Pt(1, 6)].p1, T.altitudes[Pt(1, 6)].p2); med = Line(Pt(1, 6), Pt(2, 2)); assert Pt(-2, 0).midpoint(Pt(6, 4)) == Pt(2, 2)
c.num(42, alt.intersection(Line(x))[0].y, med.intersection(Line(y))[0].x, abs(T.area))
c.num(43, Line(5 * x + 12 * y + 15).distance(Pt(5, 1)))
c.num(44, pos(solve((4 * k + 5)**2 - 625, k)), Line(4 * x + 3 * y - 1).distance(Line(8 * x + 6 * y + 18).p1))
c.num(45, area((1, 1), (7, 9), (0, 8)), pos(solve(((6 * (0 - 1) - 8 * (k - 1)) / 2)**2 - 625, k)))
c.num(46, Pt(-2, 3).distance(Pt(1, 7))); c.choice(46, 1, [sp.simplify(e.subs({x: 1, y: 7})) == 0 and Circle(e).center == Pt(-2, 3) for e in (circ(2, -3, 25), circ(-2, 3, 25), circ(-2, 3, 5))])
r2 = lambda K: 17 - K; assert expand(circ(-4, 1, r2(k)) - (x**2 + y**2 + 8 * x - 2 * y + k)) == 0; c.num(47, only(solve(r2(k) - 9, k)), only(solve(r2(k), k)))
C = Circle(Pt(-1, 2).midpoint(Pt(5, 10)), Pt(-1, 2).distance(Pt(5, 10)) / 2); I_ = C.intersection(Line(Pt(0, 9), Pt(1, 9))); c.num(48, C.radius, I_[0].distance(I_[1]))
q = tangent(circ(0, 0, 25), (-4, 3)); c.num(49, q, 3 + 4 * q)
q = tangent(circ(2, -1, 20), (6, 1)); n0 = 1 - 6 * q; c.num(50, q, abs(n0 * (n0 / q)) / 2)
F = circ(-2, 1, 45); ns = solve(discriminant(expand(F.subs(y, 2 * x + k)), x), k); c.num(51, max(ns), (max(ns) - min(ns)) / sqrt(5), only(solve(F.subs(y, 2 * x + max(ns)), x)))
P, K = Pt(7, 4), Pt(1, -4); tl = sqrt(P.distance(K)**2 - 36); c.num(52, tl, 2 * deg(sp.atan(6 / tl)))
q = pos(slopes_from((-5, 0), circ(0, 0, 9))); c.num(53, q, only(solve(x**2 + (q * (x + 5))**2 - 9, x)))
C = circ(1, 1, 25); assert len(solve(C.subs(x, 6), y)) == 1; q = only(slopes_from((6, 11), C)); T1 = only(solve(C.subs(x, 6), y)); T2x = only(solve(C.subs(y, 11 + q * (x - 6)), x)); T2 = (T2x, 11 + q * (T2x - 6))
c.num(54, 6, q, area((6, 11), (6, T1), (1, 1)) + area((6, 11), T2, (1, 1)))
I_ = real_pts(circ(0, 0, 4), circ(6, 8, 64)); d = 10; c.choice(55, 0, [len(I_) == 2, len(I_) == 1 and d > 8, len(I_) == 1 and d < 8, len(I_) == 0]); c.num(55, None, I_[0][0])
a_, b_ = real_pts(circ(0, 0, 25), circ(8, 4, 25)); c.num(56, slope(a_, b_), sp.simplify(D(a_, b_)))
rs = sorted(v for v in solve((10 - k)**2 - 25, k)); Q = real_pts(circ(0, 0, 100), circ(3, 4, 25)); assert len(Q) == 1 and len(real_pts(circ(0, 0, 100), circ(3, 4, 225))) == 1; c.num(57, rs[0], rs[1], Q[0][0])
tl = lambda P, a, b, r2: sqrt((P[0] - a)**2 + (P[1] - b)**2 - r2); kx = only(solve(tl((k, 3), 0, 0, 25)**2 - tl((k, 3), 10, 0, 5)**2, k)); c.num(58, kx, tl((kx, 5), 0, 0, 25)); assert tl((kx, 5), 10, 0, 5) == 6
a0 = only(solve(D((k, 0), (1, 4))**2 - D((k, 0), (7, 2))**2, k)); c.num(59, a0, D((a0, 0), (7, 2))**2)
r0 = only(solve(D((3, k), (7, 8))**2 - k**2, k)); c.num(60, r0, [v for v in solve(circ(3, r0, r0**2).subs(x, 7), y) if v != 8][0])
rs = [v for v in solve(dl((k, k), 3, 4, -24)**2 - k**2, k) if v > 0]; c.num(61, min(rs), max(rs))
C = circ(6, 8, 100); Ax = [v for v in solve(C.subs(y, 0), x) if v][0]; q, q1 = tangent(C, (0, 0)), tangent(C, (Ax, 0)); T = solve([y - q * x, y - q1 * (x - Ax)], [x, y]); T = (T[x], T[y]); c.num(62, Ax, q, T[1], area((6, 8), (0, 0), T) + area((6, 8), T, (Ax, 0)))
a0 = pos(solve(dl((k, 0), 3, -4, 8)**2 - k**2, k)); g = lambda X: R(3, 4) * X + 2; Tx = only(solve(circ(a0, 0, a0**2).subs(y, g(x)), x)); r0 = pos(solve(dl((-k, 0), 3, -4, 8)**2 - k**2, k)); Sx = only(solve(circ(-r0, 0, r0**2).subs(y, g(x)), x)); c.num(63, a0, Tx, r0, D((Tx, g(Tx)), (Sx, g(Sx))))
sol = [v for v in solve([D((s, t), (2, 0))**2 - s**2, D((s, t), (8, 0))**2 - s**2], [s, t]) if v[1] > 0][0]; C = circ(sol[0], sol[1], sol[0]**2); q = tangent(C, (8, 0)); Dy = -8 * q; c.num(64, sol[0], sol[1], Dy); c.open(64, 3, D((0, Dy), (8, 0)) == 10, sol[1] - Dy == 10)
# lesson 1 quiz
c.num(201, slope((-1, 4), (3, -4))); q = slope((0, 3), (2, 0)); c.choice(202, 0, [v * q == -1 for v in (R(3, 2), -R(2, 3), R(2, 3), -R(3, 2))])
c.num(203, only(solve((2 + k) / 2 - R(7 + 1, 2), k))); c.num(204, only(solve(5 + 4 * x, x)))
c.num(205, Line(3 * x + 4 * y - 20).distance(Pt(0, 0))); dd = Line(x - y + 1).distance(Pt(2, -1)); c.choice(206, 0, [dd == v for v in (2 * sqrt(2), 4, sqrt(2), 2)])
c.num(207, pos(solve(dl((0, 0), 6, 8, k)**2 - 9, k))); I_ = real_pts(circ(0, 0, 25), x - 3); c.num(208, D(*I_))
c.choice(209, 0, [Circle(circ(-4, 1, 9)).center == Pt(*v) for v in ((4, -1), (4, 1), (-4, 1), (-4, -1))]); c.num(210, Circle(x**2 + y**2 - 10 * y).radius)
dd = Pt(1, 2).distance(Pt(3, 4)); c.choice(211, 0, [dd == 3, dd < 3, dd > 3]); c.num(212, Circle(x**2 + y**2 - 2 * x + 6 * y - 6).radius)
c.choice(213, 0, [e.subs({x: 2, y: 3}) == 0 and touches(e, circ(0, 0, 13)) for e in (2 * x + 3 * y - 13, 3 * x - 2 * y, 3 * x + 2 * y - 13, 2 * x - 3 * y - 13)])
c.num(214, tangent(circ(3, 1, 10), (4, 4))); c.num(215, tangent(circ(2, -1, 5), (0, 0))); c.num(216, pos(solve(discriminant(expand(circ(0, 0, 4).subs(y, (3 * x + k) / 4)), x), k)))
c.num(217, sqrt(5**2 + 12**2 - 25)); n = len(slopes_from((2, 1), circ(0, 0, 9))) + (len(solve(circ(0, 0, 9).subs(x, 2), y)) == 1); c.choice(218, 0, [n == 0, n == 1, n == 2])
c.num(219, pos(slopes_from((0, 4), circ(0, 0, 8)))); C = circ(5, 0, 9); q = pos(slopes_from((0, 0), C)); Tx = only(solve(C.subs(y, q * x), x)); assert D((Tx, q * Tx), (0, 0)) == 4; c.num(220, 2 * area((0, 0), (Tx, q * Tx), (5, 0)))
c.num(221, len(real_pts(circ(0, 0, 4), circ(5, 0, 16)))); c.num(222, 3 + 4); assert len(real_pts(circ(0, 0, 9), circ(7, 0, 16))) == 1
c.num(223, only({v[0] for v in real_pts(circ(0, 0, 10), x**2 + y**2 - 4 * x - 6)})); c.num(224, D((1, 2), (4, 6)) - 2); assert len(real_pts(circ(1, 2, 4), circ(4, 6, 9))) == 1
assert touches(y, circ(4, -3, 9)); c.num(225, 3); c.num(226, only(solve(2 * k - 10, k))); c.num(227, Line(4 * x + 3 * y + 9).distance(Pt(2, 1)))
cen = [Circle(Pt(0, 0), Pt(6, 0), Pt(1, v)).center for v in (3, 7, -2)]; c.choice(228, 0, [all(z == Pt(3, 0) for z in cen), all(z.y == 0 for z in cen), all(z.x == 3 for z in cen), all(z.y == 3 for z in cen)])
c.num(229, Line(4 * x + 3 * y - 50).projection(Pt(0, 0)).x); q = tangent(circ(0, 0, 8), (2, 2)); c.num(230, abs((2 - 2 * q)**2 / q) / 2); c.num(231, pos(slopes_from((0, 0), circ(5, 0, 9)))); Y = pos(solve(circ(5, 0, 25).subs(x, 2), y)); c.num(232, D((2, Y), (0, 0)) * D((2, Y), (10, 0)))
# lesson 1 examples
H = Line(Pt(-2, 0), Pt(6, 4)).projection(Pt(1, 6)); c.ok("fig altitude", H == Pt(R(14, 5), R(12, 5)))
pb = sp.Segment(Pt(1, 2), Pt(5, 10)).perpendicular_bisector(); c.ok("perp bisector", pb.slope == -R(1, 2) and pb.contains(Pt(3, 6)) and pb.contains(Pt(0, R(15, 2)))); c.ok("perp", Line(Pt(3, 1), slope=-R(1, 3)).contains(Pt(0, 2)))
c.close("dist 4.2", dl((1, 4), 3, -4, -8), 4.2); c.ok("same line", (-4 * y + 3 * x - 8).subs(y, R(3, 4) * x - 2) == 0); I_ = real_pts(x - 2 * y + 2, circ(3, 0, 25)); c.close("chord", D(*I_), 4 * sqrt(5), 1e-6); c.ok("chord fig", Line(x - 2 * y + 2).projection(Pt(3, 0)) == Pt(2, 2))
c.ok("chord fig end", (6, 4) in I_)
C = Circle(x**2 + y**2 - 8 * x - 4 * y + 11); c.ok("circle eq", C.center == Pt(4, 2) and C.radius == 3); c.ok("k<10", expand(circ(-1, 3, 10 - k) - (x**2 + y**2 + 2 * x - 6 * y + k)) == 0)
c.ok("tangent both ways", tangent(circ(3, 2, 13), (5, 5)) == -R(2, 3) and expand(2 * (x - 3) + 3 * (y - 2) - 13 - (2 * x + 3 * y - 25)) == 0); c.ok("c=±5", set(solve(discriminant(expand(circ(0, 0, 5).subs(y, 2 * x + k)), x), k)) == {5, -5})
c.ok("1/sqrt3", {sp.simplify(v**2) for v in slopes_from((-4, 0), circ(0, 0, 4))} == {R(1, 3)}); c.ok("7/24 and x=3", slopes_from((3, 4), circ(0, 0, 9)) == [R(7, 24)] and len(solve(circ(0, 0, 9).subs(x, 3), y)) == 1); c.ok("T", D((-1, sqrt(3)), (-4, 0)) == 2 * sqrt(3))
c.ok("common chord", set(real_pts(circ(0, 0, 10), x**2 + y**2 - 8 * x - 4 * y + 10)) == {(1, 3), (3, -1)}); c.ok("6 or 14", all(len(real_pts(circ(0, 0, 16), circ(6, 8, v**2))) == 1 for v in (6, 14)))
c.ok("centre on y=2x", solve(D((k, 2 * k), (6, 2))**2 - 5 * k**2, k) == [2] and D((2, 4), (0, 0))**2 == 20); c.ok("R=4", sorted(solve(dl((k, 0), 4, 3, -36)**2 - k**2, k)) == [-36, 4])
q = tangent(circ(5, 0, 25), (8, 4)); c.ok("combined example", q == -R(3, 4) and 4 - 8 * q == 10 and D((0, 10), (8, 4)) == 10 and 2 * area((0, 10), (0, 0), (5, 0)) == 50)
# lesson 2 practice. dpar: distance from a point to the directrix x = -f of y^2 = 4f x
F0 = lambda two_p: (focus(two_p), 0)
def tan_par(two_p, P):
    """Tangent at P as a function of x, by differentiation."""
    q = tangent(y**2 - two_p * x, P); return q, (lambda X: P[1] + q * (X - P[0]))
def on(two_p, Y): return (R(Y)**2 / two_p, R(Y))
two = pos(solve(focus(1) * k - 4, k)); P = (5, sqrt(two * 5)); c.num(65, two, D(P, F0(two)))
X = pos(solve(sp.expand((x - 4)**2 + 16 * x - 9 * x**2), x)); c.num(66, X, area((0, 0), F0(16), (X, sqrt(16 * X))))
c.num(67, 5, 10); assert 2 * focus(10) == 5 and 10**2 == 10 * 10
p0 = pos(solve((6 - p / 2)**2 + 12 * p - 100, p)); c.num(68, p0, sqrt(12 * p0))
p0 = pos(solve(2 * sqrt(2 * p * p / 2) - 12, p)); c.num(69, p0, area((0, 0), (p0 / 2, p0), (p0 / 2, -p0)))
ps = sorted(solve((32 / p - p / 2)**2 + 64 - 100, p)); c.num(70, *ps)
q, g = tan_par(18, (2, 6)); c.num(71, q, g(0), 2 + 6 * q)
c.num(72, max(solve(x**2 - 8 * x, x)), D((8, 8), (0, 0)))
I_ = real_pts(y - 2 * x + 4, y**2 - 4 * x); c.num(73, (I_[0][0] + I_[1][0]) / 2, area((0, 0), *I_))
v = solve([s + t - 6, s**2 / 12 + t**2 / 12 - 10], [s, t]); q = sp.simplify((v[0][1] - v[0][0]) / (v[0][1]**2 / 12 - v[0][0]**2 / 12)); c.num(74, q, 3 - 5 * q)
I_ = real_pts(circ(0, 0, 32), y**2 - 4 * x); c.num(75, I_[0][0], D(*I_))
c.num(76, focus(8), len(real_pts(circ(2, 0, 4), y**2 - 8 * x)))
P = (6, sqrt(72)); r0 = D(P, F0(12)); n = len(solve(expand(((x - 6)**2 + (y - P[1])**2 - r0**2).subs(x, -3)), y)); c.num(77, r0, None, [v for v in solve((x - 6)**2 + 72 - r0**2, x) if v != 3][0]); c.choice(77, 1, [n == 1, n == 2, n == 0])
q, g = tan_par(8, (8, 8)); L = Line(y - g(x)); c.num(78, L.distance(Pt(2, 0))**2, L.projection(Pt(2, 0)).y)
q, g = tan_par(8, (8, 8)); Y = only(solve(4 / y + 1 / q, y)); B = on(8, Y); q2, g2 = tan_par(8, B); assert q * q2 == -1; Tx = only(solve(g(x) - g2(x), x)); T = (Tx, g(Tx)); c.num(79, Y, Tx, None, area((8, 8), T, B)); c.open(79, 2, area((8, 8), (2, 0), B) == 0)
X = symbols("X", positive=True); Yp = sqrt(2 * p * X); f = p / 2
sol = [v for v in solve([X + f - 8, (X + f) * Yp / 2 - 16 * sqrt(3)], [X, p], dict=True)]; good = []
for v in sol:
    P = (v[X], sqrt(2 * v[p] * v[X])); q, g = tan_par(2 * v[p], P); T = (only(solve(g(x), x)), 0); f0 = (v[p] / 2, 0)
    if sp.simplify(D(P, T) - 8) == 0 and D(T, f0) == 8: good.append((v[p], P, T, f0))
p0, P, T, f0 = only(good); c.num(80, p0, P[1], None, 2 * area(P, T, f0)); c.open(80, 2, sp.simplify(D(P, T) - D(P, f0)) == 0, P[0] + p0 / 2 == D(P, f0))
I_ = real_pts(y - R(4, 3) * (x - 4), y**2 - 16 * x); A_, B_ = sorted(I_, key=lambda v: -v[1]); c.num(81, A_[0], D(A_, B_), None, area((0, 0), A_, B_)); c.open(81, 2, (A_[0] + B_[0]) / 2 + 4 == D(A_, B_) / 2)
# lesson 2 quiz
c.num(233, focus(20)); c.num(234, D((3, sqrt(12)), F0(4))); c.choice(235, 0, [v == -focus(6) for v in (-3, -R(3, 2), R(3, 2), None)])
c.num(236, min(D(on(8, Y), F0(8)) for Y in range(-4, 5))); c.num(237, R(16, 4)); c.num(238, only(solve(focus(1) * 2 * p - R(7, 2), p))); c.choice(239, 0, [focus(5) == 5, focus(10) == 5, False, focus(20) == 5]); c.num(240, focus(R(9)))
c.num(241, tan_par(12, (3, 6))[0]); c.num(242, only({only(solve(tan_par(v, (5, sqrt(5 * v)))[1](x), x)) for v in (2, 4, 10)})); q, g = tan_par(4, (1, -2)); c.choice(243, 0, [expand(g(x) - e) == 0 for e in (x - 3, x + 1, -x - 1, -2 * x)])
c.num(244, only([Y for Y in range(1, 9) if tan_par(10, on(10, Y))[0] == R(5, 2)])); c.num(245, len(real_pts(y - x - 1, y**2 - 4 * x)))
ms = solve(sp.Poly(expand(k * (x - 3)**2 - 12 * x), x).all_coeffs()[1] / k + 7, k); I_ = solve(expand(ms[0] * (x - 3)**2 - 12 * x), x); c.num(246, sp.simplify(sqrt((1 + ms[0]) * (I_[0] - I_[1])**2)))
n = len(solve(16 - 8 * x, x)); tg = tan_par(8, (2, 4))[0] == 0; c.choice(247, 0, [n == 1 and tg, n == 1 and not tg, n == 2, n == 0]); c.num(248, 2 * sqrt(16))
c.num(249, 2 * focus(10)); c.num(250, only({v[0] for v in real_pts(circ(0, 0, 12), y**2 - 4 * x)}))
def tangent_to(line, Y):  # circle centred at (Y^2/8, Y) through the focus of y^2 = 8x
    P = on(8, Y); return line(P) == D(P, (2, 0))
tests = [lambda P: P[0], lambda P: P[0] + 2, lambda P: abs(P[1]), lambda P: P[0]]; c.choice(251, 0, [all(tangent_to(g, Y) for Y in (1, 3, 6)) for g in tests])
c.num(252, len(real_pts(circ(5, 0, 9), y**2 - 2 * x)))
q, g = tan_par(12, (3, 6)); q2, g2 = tan_par(12, (3, -6)); assert q * q2 == -1; c.num(253, only(solve(g(x) - g2(x), x))); g = tan_par(4, (9, 6))[1]; c.num(254, 1 - only(solve(g(x), x)))
c.num(255, area((0, 0), (2, 0), (2, 4))); q, g = tan_par(8, (2, 4)); c.num(256, abs(g(0) * only(solve(g(x), x))) / 2)
# lesson 2 examples
c.ok("definition", focus(10) == R(5, 2) and D((4, 4 * sqrt(3)), (3, 0)) == 7 and (4 * sqrt(3))**2 == 48); c.ok("opening", sp.simplify(D((6, sqrt(72)), (3, 0))) == 9)
c.ok("find p", (-6)**2 == 9 * 4 and D((3, sqrt(24)), F0(8)) == 5); c.ok("tangent", expand(tan_par(6, (6, 6))[1](x) - x / 2 - 3) == 0 and expand(tan_par(12, (R(1, 3), 2))[1](x) - 3 * x - 1) == 0)
c.ok("line", set(real_pts(y - x + 3, y**2 - 4 * x)) == {(1, -2), (9, 6)}); I_ = real_pts(y - sqrt(3) * (x - 3), y**2 - 12 * x); c.close("focal chord", D(*I_), 16)
c.ok("circles", all(D((3, v * 2 * sqrt(6)), (2, 0)) == 5 for v in (1, -1)) and set(real_pts(circ(6, 0, 20), y**2 - 4 * x)) == {(4, 4), (4, -4)}); c.ok("fig circle", D((R(9, 2), 6), (2, 0)) == R(13, 2) and 36 == 8 * R(9, 2))
q, g = tan_par(12, (12, 12)); c.ok("combined", D((12, 12), (3, 0)) == 15 and g(-12) == 0 and g(0) == 6 and area((3, 0), (12, 12), (-12, 0)) == 90 and R(6, -3) * q == -1)
u_, v_ = symbols("u_ v_", nonzero=True); T = solve([y * u_ - p * (x + u_**2 / (2 * p)), y * v_ - p * (x + v_**2 / (2 * p))], [x, y], dict=True)[0]; c.ok("two tangents", sp.simplify(T[x] - u_ * v_ / (2 * p)) == 0)
# lesson 3 practice. The ellipse is always given by its definition or its equation, checked one against the other
def ell(a2, b2): return x**2 / R(a2) + y**2 / R(b2) - 1
def ex_y(a2, b2, X): return sqrt(b2 * (1 - R(X)**2 / a2))
def b2_of(c0, total): return solve(2 * sqrt(b**2 + c0**2) - total, b)[0]**2
c.num(82, 10 + 8, 10 - 7); P = (6, 5); sm = D(P, (6, 0)) + D(P, (-6, 0)); c.num(83, sm / 2, b2_of(6, sm))
f = foci_ellipse(36, 20); M = real_pts(ell(36, 20), y - 2 * (x + f)); c.num(84, sp.N(D(*M) + D(M[0], (f, 0)) + D(M[1], (f, 0))).round(9), 24 - 7)
f = foci_ellipse(100, 36); c.num(85, f, 10 - f); c.num(86, 4 * area((0, 0), (5, 0), (0, 4)), Line(Pt(5, 0), Pt(0, 4)).distance(Pt(0, 0))); assert (16 * x**2 + 25 * y**2).subs({x: 5, y: 0}) == 400 == 25 * 16
c.num(87, sqrt(b2_of(5, 26))); c.num(88, D((0, 3), (4, 0)), ex_y(25, 9, 3)); assert foci_ellipse(25, 9) == 4
u, v = symbols("u v"); so = solve([9 * u + 9 * v - 1, 24 * u + 4 * v - 1], [u, v]); c.num(89, 1 / so[u], foci_ellipse(1 / so[u], 1 / so[v]))
f = foci_ellipse(25, 16); c.num(90, f * 2, f * 4); m_, n_ = symbols("m_ n_", positive=True)
Y = symbols("Y", positive=True); P = (sqrt(25 * (1 - Y**2 / 16)), Y)
def y_for_angle(a2, b2, cosv):
    """Finds P on the ellipse numerically so that the angle at P has the given cosine; returns P."""
    f = math.sqrt(a2 - b2); g = lambda t: (lambda u, v: (u * u + v * v - 4 * f * f) / (2 * u * v) - cosv)(math.hypot(math.sqrt(a2) * math.cos(t) + f, math.sqrt(b2) * math.sin(t)), math.hypot(math.sqrt(a2) * math.cos(t) - f, math.sqrt(b2) * math.sin(t)))
    lo, hi = 1e-9, math.pi / 2
    for _ in range(200):
        mid = (lo + hi) / 2; lo, hi = (mid, hi) if g(lo) * g(mid) > 0 else (lo, mid)
    return math.sqrt(a2) * math.cos(lo), math.sqrt(b2) * math.sin(lo), f
px, py, f = y_for_angle(25, 16, 0.5); c.num(91, round(math.hypot(px + f, py) * math.hypot(px - f, py), 9) and sp.nsimplify(round(math.hypot(px + f, py) * math.hypot(px - f, py), 9), rational=True, tolerance=1e-7), None); c.close("91 area", f * py, 16 / math.sqrt(3), 1e-7); c.num(91, None, R(1, 2) * R(64, 3) * sqrt(3) / 2)
Yp = ex_y(100, 36, 8); c.num(92, Yp, D((8, Yp), (-8, 0)))
sh = lambda F, h, d: F.subs({x: x - h, y: y - d}, simultaneous=True)
c.choice(93, 0, [expand(sh(ell(25, 9), 3, -2) - e) == 0 for e in ((x + 3)**2 / 25 + (y - 2)**2 / 9 - 1, (x - 3)**2 / 25 + (y - 2)**2 / 9 - 1, (x - 3)**2 / 25 + (y + 2)**2 / 9 - 1)]); c.num(93, None, foci_ellipse(25, 9) + 3)
st = lambda F, kk: F.subs(y, y / kk)
E_ = expand(st(circ(0, 0, 36), R(2, 3)) / 36); b2 = 1 / E_.coeff(y, 2); tri = [(0, 6), (6, 0), (R(18, 5), R(24, 5))]; sc = [(X, R(2, 3) * Yv) for X, Yv in tri]; c.num(94, b2, 2 * foci_ellipse(36, b2), 12 * area(*sc) / area(*tri))
ln = tangent(circ(0, 0, 25), (3, 4)); l2 = (4 + ln * (x - 3)) / 2; c.num(95, l2.subs(x, 0), only(solve(l2, x)), len(real_pts(y - l2, st(circ(0, 0, 25), R(1, 2)))))
best = lambda A2, B2: max(4 * math.sqrt(A2 * B2) * math.cos(i * math.pi / 4000) * math.sin(i * math.pi / 4000) for i in range(2000)); c.num(96, round(best(25, 25), 9), round(best(25, 9), 9))
I_ = [v for v in real_pts(ell(36, 20), y**2 - 16 * x) if v[1] > 0]; P = only(I_); f = foci_ellipse(36, 20); c.num(97, 2 * f, P[0], D(P, (f, 0)), D(P, (-f, 0))); assert focus(16) == f
c0 = pos(solve(2 * k**2 - 36, k)); a2 = c0**2 + c0**2; assert D((c0, 0), (0, c0)) == 6; I_ = real_pts(ell(a2, 18), circ(0, 0, 18)); Xq = [v for v in solve((x + c0)**2 + 18 * (1 - x**2 / 36) - 4 * ((x - c0)**2 + 18 * (1 - x**2 / 36)), x) if abs(v) < 6]; c.num(98, sqrt(a2), 6 * c0, len(I_), only(Xq))
# lesson 3 quiz
c.num(257, 4); assert b2_of(3, 8) == 7; c.num(258, 10 - 4)
on_seg = all(D((X, 0), (3, 0)) + D((X, 0), (-3, 0)) == 6 for X in (-3, 0, 2)) and D((0, 1), (3, 0)) + D((0, 1), (-3, 0)) > 6; c.choice(259, 0, [not on_seg, on_seg, not on_seg, False]); c.num(260, 2 * D((0, 4), (3, 0)))
c.num(261, foci_ellipse(169, 25)); c.num(262, 2 * pos(solve(25 * y**2 - 100, y))); c.choice(263, 0, [ell(25, 16).subs({x: X, y: Yv}) == 0 for X, Yv in ((3, R(16, 5)), (3, 4), (4, 3), (5, 4))]); c.num(264, D((0, sqrt(24)), (foci_ellipse(49, 24), 0)))
c.choice(265, 0, [e.subs({x: 5, y: 0}) == 0 and e.subs({x: 0, y: 3}) == 0 for e in (ell(5, 3), ell(9, 25), x**2 / 25 - y**2 / 9 - 1, ell(25, 9))]); c.num(266, sqrt(b2_of(6, 20))); c.num(267, D((0, 5), (12, 0))); c.num(268, pos(solve(16 / k**2 + R(5, 9) - 1, k)))
f = foci_ellipse(25, 9); c.num(269, 10 + 2 * f); c.num(270, f * 3); f = foci_ellipse(49, 24); P = [v for v in real_pts(ell(49, 24), circ(0, 0, f**2)) if v[0] > 0 and v[1] > 0][0]; c.num(271, sp.simplify(D(P, (f, 0)) * D(P, (-f, 0)))); c.num(272, ex_y(25, 16, foci_ellipse(25, 16)))
half = expand(st(circ(0, 0, 16), R(1, 2)) / 16); c.choice(273, 0, [expand(half - e) == 0 for e in (ell(16, 4), ell(16, 64), ell(16, 8), circ(0, 0, 8) / 8)]); c.num(274, max(solve(((x - 2)**2 / 9 - 1), x))); c.num(275, 10 * area(*[(X, R(3, 5) * Yv) for X, Yv in tri]) / area(*tri)); c.num(276, -foci_ellipse(25, 16) - 2)
c.num(277, 2 * foci_ellipse(25, 9)); c.num(278, len(real_pts(ell(25, 9), circ(0, 0, 16)))); c.num(279, len(real_pts(ell(25, 9), circ(0, 0, 25)))); c.num(280, pos(solve(ell(20, 5).subs(y, x), x)))
# lesson 3 examples
c.ok("definition", b2_of(6, 20) == 64 and 9 + 3 == 12); c.ok("canonical", foci_ellipse(25, 9) == 4 and foci_ellipse(36, 20) == 4 and ex_y(36, 20, 4) == R(10, 3)); c.ok("find", foci_ellipse(9, 5) == 2 and D((4, 6), (-4, 0)) + D((4, 6), (4, 0)) == 16 and b2_of(4, 16) == 48 and ell(64, 48).subs({x: 4, y: 6}) == 0)
P = [v for v in real_pts(ell(64, 15), circ(0, 0, 49)) if v[0] > 0 and v[1] > 0][0]; c.ok("right angle", foci_ellipse(64, 15) == 7 and sp.simplify(D(P, (7, 0)) * D(P, (-7, 0))) == 30 and P[1] == R(15, 7) and sp.simplify(P[0]**2 - (49 - R(225, 49))) == 0)
c.close("104.5", deg(sp.acos(R(36 + 16 - 64, 48))), 104.4775, 1e-3); c.ok("stretch", expand(st(circ(0, 0, 25), R(3, 5)) / 25 - ell(25, 9)) == 0 and ell(25, 9).subs({x: 3, y: R(12, 5)}) == 0)
c.ok("circle at focus", set(real_pts(ell(25, 16), circ(3, 0, 25))) == {(0, 4), (0, -4)} and tangent(circ(3, 0, 25), (0, 4)) == R(3, 4) and area((-R(16, 3), 0), (0, 4), (3, 0)) == R(50, 3)); c.ok("fig tangent", 4 + R(3, 4) * 3 == R(25, 4))
# lesson 4 practice. Points of the hyperbola are sampled and the definition is checked numerically (foci_hyp)
def hyp(a2, b2): return x**2 / R(a2) - y**2 / R(b2) - 1
def hy_y(a2, b2, X): return sqrt(b2 * (R(X)**2 / a2 - 1))
def b2_hyp(c0, diff):
    """b^2 from the definition: the point above the right focus has PF1 - PF2 = diff."""
    Y0 = pos(solve(sqrt((2 * c0)**2 + Y**2) - Y - diff, Y)); return only(solve(R(c0)**2 / (R(diff) / 2)**2 - Y0**2 / k - 1, k))
c.num(99, 4, sqrt(b2_hyp(5, 8)), 11 - 8); df = D((4, 6), (-4, 0)) - D((4, 6), (4, 0)); c.num(100, df / 2, b2_hyp(4, df)); assert hyp(4, 12).subs({x: 4, y: 6}) == 0
n0 = only(solve(2 * k - k - 6, k)); c.num(101, n0, 3 * n0 + 10); assert foci_hyp(9, 16) == 5
f = foci_hyp(16, 9)
def chord(mm):
    """Chord of the right branch through the right focus with x = m*y + f; returns its length and AF1 + BF1."""
    ys = [complex(v).real for v in sp.Poly(expand(9 * (mm * y + f)**2 - 16 * y**2 - 144), y).nroots()]; A2, B2 = [(mm * v + f, v) for v in ys]
    assert A2[0] > 0 and B2[0] > 0; return math.dist(A2, B2), math.dist(A2, (-f, 0)) + math.dist(B2, (-f, 0))
lo, hi = 0.0, 1.3
for _ in range(100):
    mid = (lo + hi) / 2; lo, hi = (mid, hi) if chord(mid)[0] < 10 else (lo, mid)
L_, S_ = chord(lo); assert abs(L_ - 10) < 1e-9; c.num(102, round(S_, 8), round(S_ + L_, 8))
c.num(103, foci_hyp(16, 16), deg(sp.acos(sp.Matrix([1, 1]).dot(sp.Matrix([1, -1])) / 2)), hy_y(16, 16, 5))
c.num(104, sqrt(b2_hyp(5, 6)), sqrt(b2_of(5, 26))); b0 = pos(solve(R(25, 16) - R(81, 16) / k**2 - 1, k)); c.num(105, b0, sp.limit(sqrt(b0**2 * (x**2 / 16 - 1)) / x, x, sp.oo))
b0 = pos(solve(dl((sqrt(64 + k**2), 0), k, -8, 0)**2 - 36, k)); c.num(106, b0, foci_hyp(64, b0**2))
f = foci_hyp(9, 16); P = only([v for v in real_pts(hyp(9, 16), circ(0, 0, f**2)) if v[0] > 0 and v[1] > 0]); u, v = D(P, (-f, 0)), D(P, (f, 0)); c.num(107, sp.simplify(u * v), P[1], sp.N(u + v, 30), sp.N((u + v)**2 / 4 - 25, 30)); c.close("107 ellipse", sp.N(P[0]**2 / 41 + P[1]**2 / 16), 1)
a0 = pos(solve(k**2 + (R(3, 4) * k)**2 - 25, k)); K = Line(3 * x - 4 * y).projection(Pt(5, 0)); c.num(108, a0, K.x, None, area((0, 0), (a0, R(3, 4) * a0), (a0, -R(3, 4) * a0))); c.open(108, 2, K.distance(Pt(0, 0)) == a0)
# lesson 4 quiz
c.num(281, 5); c.num(282, 4 + 6); P = (-6, hy_y(9, 16, 6)); neg = sp.N(D(P, (-5, 0)) - D(P, (5, 0))) < 0; c.choice(283, 0, [neg, not neg, D((0, 1), (-5, 0)) - D((0, 1), (5, 0)) == -6, False]); c.num(284, sqrt(b2_hyp(5, 6)))
c.num(285, foci_hyp(144, 25)); lim = sp.limit(sqrt(25 * (x**2 / 4 - 1)) / x, x, sp.oo); c.choice(286, 0, [lim == v for v in (R(2, 5), R(5, 2), R(25, 4), R(4, 25))]); c.num(287, pos(solve(4 * x**2 - 36, x)))
has = lambda X: R(X)**2 / 9 - 1 >= 0; probe = [-5, -R(5, 2), -1, 0, 1, R(5, 2), 5]; c.choice(288, 0, [all(has(X) != t(X) for X in probe) for t in (lambda X: X < 0, lambda X: abs(X) < 2, lambda X: abs(X) < 3, lambda X: abs(X) > 3)])
c.num(289, 3 * 2); c.choice(290, 0, [hyp(A2, B2).subs({x: 2, y: 0}) == 0 and foci_hyp(A2, B2)**2 == 13 for A2, B2 in ((4, 13), (4, 17), (9, 4), (4, 9))]); c.num(291, only(solve(4 - 9 / k - 1, k))); c.num(292, pos(solve(2 * k - 36, k)))
c.num(293, foci_ellipse(25, 9)**2 - 7); assert foci_hyp(7, 9) == 4; c.num(294, hy_y(4, 12, foci_hyp(4, 12))); c.num(295, len(real_pts(y - 2 * x, hyp(9, 16))))
P = only([v for v in real_pts(hyp(1, 24), circ(0, 0, 25)) if v[0] > 0 and v[1] > 0]); c.num(296, sp.simplify(D(P, (5, 0)) * D(P, (-5, 0))))
# lesson 4 examples
c.ok("definition", b2_hyp(10, 12) == 64 and 13 - 7 == 6); c.ok("canonical", foci_hyp(9, 4) == sqrt(13) and hyp(16, 9).subs({x: 5, y: R(9, 4)}) == 0); c.ok("find", foci_hyp(20, 5) == 5 and sqrt(R(5, 20)) == R(1, 2)); c.ok("vertex and point", hyp(1, 3).subs({x: 2, y: 3}) == 0 and foci_hyp(1, 3) == 2 and D((2, 3), (-2, 0)) - D((2, 3), (2, 0)) == 2)
P = only([v for v in real_pts(hyp(4, 12), y**2 - 16 * x) if v[1] > 0]); c.ok("shared focus", foci_hyp(4, 12) == 4 == focus(16) and P == (6, 4 * sqrt(6)) and D(P, (4, 0)) == 10 and D(P, (-4, 0)) == 14 and area(P, (4, 0), (-4, 0)) == 16 * sqrt(6))
# lesson 5 practice. Loci are recomputed from sample points that satisfy the description
def locus(G, F, box=((0.3, 1.7, 3.1), (-7, 7))):
    """Every numeric point satisfying the condition G(x, y) = 0 on a few vertical lines must satisfy the equation F."""
    n = 0; f = sp.lambdify((x, y), F, "math")
    for X0 in box[0]:
        ys = [box[1][0] + (box[1][1] - box[1][0]) * i / 1400.0 + 1e-4 for i in range(1401)]
        for a_, b_ in zip(ys, ys[1:]):
            try: ga, gb = G(X0, a_), G(X0, b_)
            except ValueError: continue
            if ga * gb < 0:
                for _ in range(80):
                    m_ = (a_ + b_) / 2
                    if G(X0, a_) * G(X0, m_) > 0: a_ = m_
                    else: b_ = m_
                n += 1; assert abs(f(X0, a_)) < 1e-6, (X0, a_, f(X0, a_))
    assert n >= 2, n; return True
hd = math.hypot
rr = R(50 - 18, 2); assert locus(lambda X, Y_: hd(X + 3, Y_)**2 + hd(X - 3, Y_)**2 - 50, circ(0, 0, rr)); c.num(109, sqrt(rr))
c.num(110, only(solve(x**2 - (x - 6)**2 - 24, x)))
hs = solve(abs(4 * k - 0) / 2 - 10, k); c.num(111, max(hs), 2 * 2 * R(10, 5)); assert area((0, 0), (4, 3), (0, 5)) == 10 and Line(3 * x - 4 * y + 20).distance(Line(3 * x - 4 * y - 20).p1) == 8
c.choice(112, 0, [1 == 4, 1 * 4 > 0 and 1 != 4, 1 * 4 < 0, False]); c.num(112, None, Circle(x**2 + y**2 - 6 * x).center.x)
c.num(113, 1, None, foci_hyp(12, 4)); E_ = expand((x**2 - 3 * y**2) / 12); c.choice(113, 1, [E_.coeff(y, 2) > 0, E_.coeff(y, 2) == 0, E_.coeff(x, 2) == R(1, 12) and E_.coeff(y, 2) == -R(1, 4), False])
vx = only(solve(discriminant(y**2 - 4 * y - 8 * x + 20, y), x)); c.num(114, vx, vx + focus(8))
F = 4 * x**2 + 9 * y**2 - 16 * x + 18 * y - 11; ce = solve([sp.diff(F, x), sp.diff(F, y)], [x, y]); ends = solve(F.subs(y, ce[y]), x); up = solve(F.subs(x, ce[x]), y); c.num(115, ce[x], max(ends) - min(ends), ce[x] + foci_ellipse(((max(ends) - min(ends)) / 2)**2, ((max(up) - min(up)) / 2)**2))
assert focus(16) == 4; c.num(116, 16, b2_of(4, 12))
assert locus(lambda X, Y_: hd(X - 2, Y_) - 1 - (X + 1), y**2 - 8 * x); c.num(117, 8, 0 + 1)
c.num(118, sqrt(16 + 9)); assert tl((3, 4), 0, 0, 9) == 4
e = expand((x**2 + y**2 - 4) - (circ(6, 2, 8))); ln = only(solve(e, y)); c.num(119, sp.diff(ln, x), ln.subs(x, 0))
assert locus(lambda X, Y_: math.sqrt(hd(X - 5, Y_)**2 - 9) - X, y**2 - 10 * x + 16, ((2, 3, 5), (-8, 8))); c.num(120, 10, only(solve(10 * x - 16, x)))
sl = solve((3 - 4 * m)**2 - 25 * m**2, m); c.num(121, max(sl), min(sl), 6); assert dl((6, 2), 3, -4, 0) == 2
def two_pt(Fp, mapping):
    """Equation of the image: substitutes the old point, expressed through the new one."""
    return expand(Fp.subs({x: mapping[0], y: mapping[1]}, simultaneous=True))
smp = [(R(Yv)**2 / 8 / 2, R(Yv) / 2) for Yv in (2, 4, 7)]; c.num(122, only({Yv**2 / X for X, Yv in smp}))
rat = [(6, 0), (-6, 0), (0, 6), (R(18, 5), R(24, 5))]; Qs = [((2 * 9 + X) / R(3), Yv / R(3)) for X, Yv in rat]; C = Circle(*[Pt(*v) for v in Qs[:3]]); assert C.center.distance(Pt(*Qs[3])) == C.radius; c.num(123, C.center.x, C.radius)
Gs = [(6 * math.cos(v) / 3, 3 * math.sin(v) / 3) for v in (.4, .9, 1.3)]; c.num(124, math.sqrt(conic(Gs)[0]), len(real_pts(ell(36, 9), y)))
Ms = {sp.simplify(D((R(s_) / 2, sqrt(100 - R(s_)**2) / 2), (0, 0))) for s_ in (2, 6, 9)}; c.num(125, only(Ms), max(s_ * math.sqrt(100 - s_**2) / 2 for s_ in [i / 1000 * math.sqrt(50) for i in range(990, 1001)]))
n_ = symbols("n_", real=True); q2 = sp.Poly(y**2 - 2 * y + 2 * n_, y); ymid = -q2.all_coeffs()[1] / 2; assert expand((2 * x + n_)**2 - 4 * x - 4 * expand((x + (n_ - 1) / 2)**2) - n_**2 + (n_ - 1)**2) == 0; nmax = only(solve(q2.discriminant(), n_)); c.num(126, ymid, (ymid - nmax) / 2)
T1, T2 = (1, -3), (3, -2); L = Line(Pt(*T1), Pt(*T2)); assert L.contains(Pt(11, 2)); c.num(127, L.slope, L.intersection(Line(y))[0].x)
c.num(128, D((0, 0), (8, 6)) / 2, 2)
Mids = []
for mm in (1, 2, -R(1, 3)):
    xs = solve(expand(x**2 + mm**2 * (x - 4)**2 - 25), x); X = sp.simplify(sum(xs) / 2); Mids.append(Pt(X, mm * (X - 4)))
C = Circle(*Mids); c.num(129, C.center.x); inO = solve(x**2 - 25, x) == [-5, 5]; ys4 = solve(16 + y**2 - 25, y); inA = sum(ys4) == 0; assert C.center.distance(Pt(0, 0)) == C.radius == C.center.distance(Pt(4, 0)); c.choice(129, 1, [inO and inA, not inO and inA, inO and not inA, not inO and not inA])
E_ = expand(25 * y**2 + 9 * (x + 5) * (x - 5)); c.num(130, -E_.subs({x: 0, y: 0}) / 25, len(solve((x + 5) * (x - 5), x)))
c.num(131, only(solve(D((k, 7), (0, 0))**2 - D((k, 7), (6, 0))**2, k)), 0)
C = circ(4, 0, 16); M2 = two_pt(C, (2 * x - 8, 2 * y)); cm = Circle(M2).center.x; I_ = [v for v in real_pts(C, y**2 - 16 * x)]; assert focus(16) == 4; c.num(132, max(4 * math.sqrt(16 - (i / 100 - 4)**2) for i in range(801)), cm, 8, len([v for v in I_ if v not in ((0, 0), (8, 0))]))
a2, b2 = 9, b2_of(2, 6); assert locus(lambda X, Y_: 6 - hd(X + 2, Y_) - hd(X - 2, Y_), ell(9, b2)); N_ = two_pt(ell(9, b2), (2 * x - 2, 2 * y)); xs = solve(N_.subs(y, 0), x); yy = solve(N_.subs(x, sum(xs) / 2), y); c.num(133, a2, b2, min(math.hypot(3 * math.cos(v / 100) - 2, math.sqrt(5) * math.sin(v / 100)) for v in range(629)), 2 * foci_ellipse(((xs[1] - xs[0]) / 2)**2, ((yy[1] - yy[0]) / 2)**2))
assert locus(lambda X, Y_: math.sqrt(hd(X - 4, Y_)**2 - 12) - X, y**2 - 8 * x + 4, ((1, 3, 5), (-8, 8))); q = tangent(y**2 - 8 * x + 4, (5, 6)); c.num(134, 8, R(1, 2) + focus(8), D((5, 6), (5, -6)), q); assert tl((5, 6), 4, 0, 12) == 5
b2 = b2_hyp(5, 6); assert locus(lambda X, Y_: hd(X + 5, Y_) - 7 - hd(X - 5, Y_) + 1, hyp(9, b2), ((4, 5, 6), (-12, 12))); Y0 = hy_y(9, 16, 5); c.num(135, b2, None, D((3, 0), (5, 0)) - 1, Y0 - 1); assert D((5, Y0), (-5, 0)) - 7 == Y0 - 1; c.choice(135, 1, [False, D((3, 0), (-5, 0)) > D((3, 0), (5, 0)), D((-3, 0), (-5, 0)) > D((-3, 0), (5, 0))])
# lesson 5 quiz
c.num(297, only(solve(x**2 - (x - 8)**2, x))); pts = [(1 + 3, -2), (1, 1), (1 - 3, -2)]; c.choice(298, 0, [all(e.subs({x: X, y: Yv}) == 0 for X, Yv in pts) for e in (circ(1, -2, 3), circ(1, -2, 9), circ(-1, 2, 9), x - 2 * y - 3)])
pts = [(2, 1), (2, -1), (-4, 2)]; c.choice(299, 0, [all(t(*v) for v in pts) for t in (lambda X, Y_: Y_ == 2 * X, lambda X, Y_: abs(Y_) == 2 * abs(X), lambda X, Y_: X**2 + Y_**2 == 4, lambda X, Y_: abs(Y_) == R(abs(X), 2))]); c.num(300, Circle(expand(x**2 + y**2 - 4 * ((x - 3)**2 + y**2))).radius)
c.choice(301, 0, [False, False, expand((x**2 - 4 * y**2) / 4 - hyp(4, 1) - 1) == 0, False]); c.num(302, only(solve(6 * x - 12, x))); c.choice(303, 0, [expand(x**2 + y**2 - 4 * x + 4 - circ(2, 0, 4)) == 0, expand(x**2 + y**2 - 4 * x + 4 - circ(2, 0, 0)) == 0, False, False]); c.num(304, foci_ellipse(8, 4))
c.num(305, 8); assert focus(8) == 2; Zs = [conic(centres(-1, 3, 10))]; c.choice(306, 0, [Zs[0][0] > 0 and Zs[0][1] > 0 and Zs[0][0] != Zs[0][1], Zs[0][1] < 0, False, Zs[0][0] == Zs[0][1]]); c.num(307, 3 + 2); c.num(308, R(3 - 1, 2))
c.num(309, sqrt(144 + 25)); c.num(310, only(solve((x - 1)**2 - (x - 7)**2, x))); on_ = lambda X, Y_: abs(X - Y_) == abs(X + Y_); c.choice(311, 0, [not on_(0, 3), on_(3, 4) and on_(5, 0), on_(3, 0) and on_(0, 3) and not on_(1, 2), on_(1, 2)]); c.num(312, only(solve(expand(x**2 - 1 - (x - 4)**2 + 9), x)))
X1 = symbols("X1"); so = only(solve(x - (4 + X1) / 2, X1)); c.choice(313, 0, [expand(so - e) == 0 for e in ((x + 4) / 2, 2 * x, 2 * x + 4, 2 * x - 4)]); c.num(314, 5); c.num(315, max(solve(two_pt(ell(9, 4), (x / 2, y / 2)).subs(y, 0), x))); c.num(316, only(solve(two_pt(y - 2 * x - 4, (2 * x, 2 * y)), y)).subs(x, 0))
c.num(317, only({R((2 * t_)**2, t_**2) for t_ in (1, 2, 5)})); c.num(318, only({sp.simplify(D((R(s_) / 2, sqrt(64 - R(s_)**2) / 2), (0, 0))) for s_ in (2, 5)})); c.choice(319, 0, [all(t(v, 3 * v) for v in (1, 2, -4)) for t in (lambda X, Y_: Y_ == 3 * X, lambda X, Y_: X == 3 * Y_, lambda X, Y_: Y_ == X + 3, lambda X, Y_: Y_ == -3 * X)]); c.num(320, only({(sqrt(36 - R(s_)**2) / 3)**2 / (1 - R(s_)**2 / 36) for s_ in (1, 3)}))
c.num(321, 7); f21 = lambda X: 2 * X + 1; c.choice(322, 0, [False, all(R(f21(X) - 3, X - 1) == 2 for X in (0, 2, 9)) and f21(1) == 3, False, False]); c.num(323, max(8 * math.sqrt(16 - (i / 100)**2) / 2 for i in range(401)))
def chord_mid(mm):
    xs = solve(expand(x**2 + mm**2 * (x - 10)**2 - 100), x); X = sum(xs) / 2; return Pt(X, mm * (X - 10))
C = Circle(*[chord_mid(v) for v in (1, 2, -3)]); c.choice(324, 0, [C.center.distance(Pt(0, 0)) == C.radius and solve(x**2 - 100, x) != [-10, 10], C.center.distance(Pt(5, 0)) == C.radius, C.center.distance(Pt(10, 0)) == C.radius and solve(100 + y**2 - 100, y) == [0], False])
N_ = two_pt(ell(25, 9), (2 * x, 2 * y)); c.num(325, 2 * foci_ellipse(max(solve(N_.subs(y, 0), x))**2, max(solve(N_.subs(x, 0), y))**2)); c.num(326, only(solve(4 * x - 8, x)) + focus(4)); assert locus(lambda X, Y_: hd(X - 3, Y_) - X - 3, y**2 - 12 * x); c.num(327, sqrt(12 * 3)); c.num(328, pos(solve(circ(3, 0, 9).subs(x, 3), y)))
# lesson 5 examples
c.ok("PA=PB", expand((x - 1)**2 + (y - 2)**2 - (x - 5)**2 - (y - 4)**2 - (8 * x + 4 * y - 36)) == 0); C = Circle(expand(x**2 + y**2 - 9 * ((x - 8)**2 + y**2))); c.ok("PO=3PB", C.center == Pt(9, 0) and C.radius == 3)
c.ok("recognise", expand(y**2 + 2 * y - 4 * x + 9 - ((y + 1)**2 - 4 * (x - 2))) == 0 and expand(x**2 - 4 * y**2 - 6 * x - 7 - ((x - 3)**2 - 4 * y**2 - 16)) == 0 and foci_hyp(16, 4) == 2 * sqrt(5))
c.ok("by definition", focus(16) == 4 and b2_of(2, 8) == 12 and conic(centres(-1, 2, 8)) == (16, 12)); c.ok("equal tangents", expand((x**2 - 9) - ((x - 5)**2 - 4) - (10 * x - 30)) == 0); c.ok("bisectors", set(solve((4 - 3 * m)**2 - 25 * m**2, m)) == {R(1, 2), -2} and dl((4, 2), 4, -3, 0) == 2)
c.ok("midpoints", expand(two_pt(y**2 - 4 * x, (2 * x - 6, 2 * y)) - 4 * (y**2 - 2 * (x - 3))) == 0 and expand(two_pt(circ(0, 0, 36), (3 * x, 3 * y - 12)) - 9 * circ(0, 4, 4)) == 0)
S_ = solve([y - m * x, m * y + x - 4], [x, y]); c.ok("parameter", sp.simplify(circ(2, 0, 4).subs(S_)) == 0); c.ok("chords from O", expand(two_pt(circ(6, 0, 36), (2 * x, 2 * y)) - 4 * circ(3, 0, 9)) == 0)
c.ok("combined", b2_hyp(4, 2) == 15 and hy_y(1, 15, 4) == 15 and D((4, 15), (-4, 0)) == 17); c.ok("sliding 1:2", conic([(6 * math.cos(v) * 2 / 3, 6 * math.sin(v) / 3) for v in (.3, .8, 1.2)]) == (16, 4))
# largest area inside an ellipse (03/06)
pts = [(5 * math.cos(v / 1000), 3 * math.sin(v / 1000)) for v in range(1571)]; c.ok("max area", abs(max(10 * Yv / 2 for _, Yv in pts) - 15) < 1e-4 and abs(max(4 * X * Yv for X, Yv in pts) - 30) < 1e-4)
# derivations written out in the units
c.ok("parabola from distances", expand((x + 3)**2 - (x - 3)**2 - 12 * x) == 0 and [D(v, (3, 0)) - (v[0] + 3) for v in ((0, 0), (3, 6), (3, 5))] == [0, 0, -1] and D((4, 4 * sqrt(3)), (3, 0)) == 7)
chord = lambda Yv: (Yv - 6) / (Yv**2 / R(6) - 6); c.ok("chords to tangent", [chord(v) for v in (R(8), R(7), R(61, 10))] == [R(6, 14), R(6, 13), R(60, 121)] and tangent(y**2 - 6 * x, (6, 6)) == R(1, 2) and tangent(y**2 - 12 * x, (R(1, 3), 2)) == 3)
c.ok("ellipse from sum", expand((5 + R(4, 5) * x)**2 - (x + 4)**2 - y**2 - 9 * (1 - x**2 / 25 - y**2 / 9)) == 0); c.ok("above the focus", D((4, R(10, 3)), (4, 0)) + D((4, R(10, 3)), (-4, 0)) == 12)
c.ok("hyperbola from difference", expand((R(5, 3) * x + 3)**2 - (x + 5)**2 - y**2 - 16 * (x**2 / 9 - y**2 / 16 - 1)) == 0 and D((5, R(16, 3)), (-5, 0)) - R(16, 3) == 6)
c.ok("gap to the asymptote", [(round(4 / 3 * math.sqrt(v * v - 9), 2), round(4 * v / 3 - 4 / 3 * math.sqrt(v * v - 9), 2)) for v in (5, 30, 300)] == [(5.33, 1.33), (39.8, .2), (399.98, .02)]); c.ok("tangent length 5", 7**2 + 1 - 25 == 25)
# lesson 1, numbers in the explanations
c.ok("line steps", 3 + 2 * (10 - 2) == 19 and Line(Pt(0, 0), Pt(2, 1)).is_perpendicular(Line(Pt(0, 0), Pt(-1, 2)))); tr = sp.Triangle(Pt(1, 6), Pt(-2, 0), Pt(6, 4)); c.ok("altitude and median", tr.altitudes[Pt(1, 6)].slope == -2 and tr.altitudes[Pt(1, 6)].p2 == Pt(R(14, 5), R(12, 5)) and Line(Pt(1, 6), Pt(2, 2)).contains(Pt(0, 10)))
c.ok("perpendicular bisector", expand((x - 1)**2 + (y - 2)**2 - (x - 5)**2 - (y - 10)**2 - 16 * (y + x / 2 - R(15, 2))) == 0 and D((15, 0), (1, 2)) == D((15, 0), (5, 10)) == sqrt(200))
c.ok("distance", Line(3 * x + 4 * y - 12).distance(Pt(4, 3)) == R(12, 5) and Line(3 * x + 4 * y - 12).projection(Pt(4, 3)) == Pt(R(64, 25), R(27, 25)) and Line(3 * x - 4 * y - 8).distance(Pt(1, 4)) == R(21, 5) and Line(6 * x + 8 * y - 4).distance(Pt(4, 0)) == 2)
C = Circle(x**2 + y**2 + 6 * x - 4 * y - 3); c.ok("completing squares", C.center == Pt(-3, 2) and C.radius == 4 and (2 * x**2 + 2 * y**2 + 12 * x - 8 * y - 6).subs({x: 1, y: 2}) == 0 and expand(circ(4, 2, 9) - (x**2 + y**2 - 8 * x - 4 * y + 11)) == 0 and expand(circ(-1, 3, 10 - k) - (x**2 + y**2 + 2 * x - 6 * y + k)) == 0)
c.ok("tangent at (3,4)", expand(3 * (x - 3) + 4 * (y - 4) - (3 * x + 4 * y - 25)) == 0 and tangent(circ(0, 0, 25), (3, 4)) == -R(3, 4) and 3 * 7 + 4 == 25 and D((7, 1), (0, 0)) == sqrt(50))
c.ok("tangents from outside", Line(Pt(-4, 0), slope=1 / sqrt(3)).distance(Pt(0, 0)) == 2 and Line(Pt(3, 4), slope=R(7, 24)).distance(Pt(0, 0)) == 3 and 6 * sqrt(D((6, 8), (0, 0))**2 - 36) == 48)
c.ok("two circles", set(solve([x**2 + y**2 - 10, x**2 + y**2 - 8 * x - 4 * y + 10], [x, y])) == {(1, 3), (3, -1)} and Circle(x**2 + y**2 - 8 * x - 4 * y + 10).radius == sqrt(10))
c.ok("circle on y=2x", D((2, 4), (0, 0)) == D((2, 4), (6, 2)) == sqrt(20) and solve(2 * x + 3 * x - 10, x) == [2] and dl((4, 0), 4, 3, -36) == 4)
c.ok("combined", sp.Polygon(Pt(0, 0), Pt(5, 0), Pt(8, 4), Pt(0, 10)).area == 50 == D((0, 10), (5, 0)) * D((0, 0), (8, 4)) / 2 and Line(Pt(8, 4), Pt(10, 0)).slope == -2 and area((0, 0), (8, 4), (10, 0)) == 20)
# lessons 2 and 3, numbers in the explanations
c.ok("find p", set(solve(k * (5 - k / 2) - 8, k)) == {2, 8} and D((4, 4), (1, 0)) == 5 == D((1, 4), (4, 0)) and 6**2 == 9 * 4 and D((3, sqrt(24)), (2, 0)) == 5)
c.ok("chords", D((3, 6), (3, -6)) == 12 and D((9, 6 * sqrt(3)), (1, -2 * sqrt(3))) == 16 and D((1, -2), (9, 6)) == 8 * sqrt(2) and set(solve((x - 3)**2 - 4 * x, x)) == {1, 9})
c.ok("circle and parabola", R(36, 8) == R(9, 2) and D((R(9, 2), 6), (2, 0)) == R(13, 2) and set(solve((x - 2)**2 + 8 * x - 25, x)) == {3, -7} and set(solve(x**2 + 4 * x - 12, x)) == {2, -6} and solve((x - 6)**2 + 4 * x - 20, x) == [4])
q1, q2_ = tangent(y**2 - 12 * x, (12, 12)), tangent(y**2 - 12 * x, (R(3, 4), -3)); m_ = solve([y - 12 - q1 * (x - 12), y + 3 - q2_ * (x - R(3, 4))], [x, y]); c.ok("perpendicular tangents", q1 * q2_ == -1 and (m_[x], m_[y]) == (-3, R(9, 2)) and area((3, 0), (12, 12), (-12, 0)) == 90)
c.ok("ellipse both ways", set(solve(k**2 - 68 * k + 256, k)) == {64, 4} and ell(64, 48).subs({x: 4, y: 6}) == 0 and ell(20, 5).subs({x: 4, y: 1}) == 0 == ell(20, 5).subs({x: 2, y: 2}))
c.ok("focal triangle", R(16**2 - 14**2, 4) == 15 and ell(64, 15).subs({x: sqrt(49 - R(225, 49)), y: R(15, 7)}).equals(0))
mn = R(100 - 36, 3); yP = mn * sqrt(3) / 4 / 3; Xs = solve(ell(25, 16).subs(y, yP), x); a1, a2_ = (sp.simplify(D((Xs[1], yP), (s_, 0))) for s_ in (-3, 3)); c.ok("60 degrees", abs(float(a1 * a2_) - 64 / 3) < 1e-9 and abs(float(mn * sqrt(3) / 4) - 9.24) < .005 and abs(math.degrees(math.acos(-.25)) - 104.5) < .05)
c.ok("squash and shift", 25 * R(9, 25)**2 == R(81, 25) and ell(25, 9).subs({x: 7 - 2, y: 0}) == 0 and set(solve((x - 3)**2 + 16 - R(16, 25) * x**2 - 25, x)) == {0, R(50, 3)} and area((-R(16, 3), 0), (0, 4), (3, 0)) == R(50, 3))
# lessons 4 and 5, numbers in the explanations
c.ok("find hyperbola", 20 + 5 == 25 and hyp(1, 3).subs({x: 2, y: 3}) == 0 and D((2, 3), (-2, 0)) - D((2, 3), (2, 0)) == 2 and hyp(4, 9).subs({x: 4, y: 3 * sqrt(3)}) == 0)
c.ok("shared focus", set(solve(3 * x**2 - 16 * x - 12, x)) == {6, -R(2, 3)} and D((6, 4 * sqrt(6)), (-4, 0)) == 14 and D((6, 4 * sqrt(6)), (4, 0)) == 10 and hyp(4, 12).subs({x: sqrt(7), y: 3}) == 0 and 7 + 9 == 16)
c.ok("parallel to asymptote", solve(expand(4 * x**2 - (2 * x + 2)**2 - 16), x) == [-R(5, 2)] and 4 * R(25, 4) - 9 == 16)
c.ok("three times", all(D(v, (0, 0)) == 3 * D(v, (8, 0)) for v in ((6, 0), (12, 0), (9, 3))) and all(D((X, Yv), (-3, 0))**2 + D((X, Yv), (3, 0))**2 == 50 for X, Yv in ((0, 4), (4, 0))))
c.ok("shifted ellipse", expand(x**2 + 4 * y**2 - 8 * y - 12 - 16 * (x**2 / 16 + (y - 1)**2 / 4 - 1)) == 0 and (x**2 + 4 * y**2 - 8 * y).subs({x: 4, y: 1}) == 12 and (y**2 + 2 * y - 4 * x + 9).subs({x: 2, y: -1}) == 0)
c.ok("tangent circles", b2_hyp(3, 4) == 5 and b2_of(2, 8) == 12 and D((4, 0), (-2, 0)) == 8 - D((4, 0), (2, 0)))
Ms = [((10 + X) / R(2), Yv / R(2)) for X, Yv in ((6, 0), (-6, 0), (0, 6))]; C = Circle(*[Pt(*v) for v in Ms]); c.ok("half circle", Ms == [(8, 0), (2, 0), (5, 3)] and C.center == Pt(5, 0) and C.radius == 3 and (y**2 - 2 * (x - 3)).subs({x: 5, y: 2}) == 0)
c.ok("ladder", expand((R(3, 2) * x)**2 + (3 * y)**2 - 36 - 36 * ell(16, 4)) == 0 and abs(math.hypot(math.sqrt(18) / 2, math.sqrt(18) / 2) - 3) < 1e-12)
c.ok("right angle", R(3, 4 - 1) * R(3, 4 - 7) == -1 and area((0, 0), (6, 0), (2, 4)) == 12 and expand(circ(3, 0, 9) - (x**2 - 6 * x + y**2)) == 0)
c.ok("combined locus", D((1, 0), (-4, 0)) - D((1, 0), (4, 0)) == 2 and solve(k**2 + 64 - (k + 2)**2, k) == [15] and (2 * R(5, 2) - 4)**2 == 1)
# 136-142 exam-style questions. Points come from intersecting the given curves; claims "for every m / P" are tested on several values
eL = lambda p_, q_: x**2 / sp.sympify(p_) + y**2 / sp.sympify(q_) - 1; hY = lambda p_, q_: eL(p_, -sp.sympify(q_))
K = 5; E_ = lambda kk: eL(4 * kk**2, kk**2); xB = only([v for v in solve(E_(1).subs(y, x + 2), x) if v != -2]); B = (xB, xB + 2); C = (xB, -B[1]); A = (-2, 0)
c.choice(136, 0, [B == (R(u, 5), R(v, 5)) for u, v in ((-4, 6), (-2, 8), (-6, 4), (-8, 2))])
c.choice(136, 1, [all(expand(e).subs({x: v[0], y: v[1]}) == 0 for v in (A, B, C)) for e in (circ(-R(4, 5), 0, R(36, 25)), circ(-R(6, 5), 0, R(16, 25)), circ(R(6, 5), 0, R(16, 25)), circ(-R(6, 5), 0, R(4, 5)))])
cc = Circle(Pt(*A), Pt(*B), Pt(*C)); tl = sqrt(cc.center.distance(Pt(2, 0))**2 - cc.radius**2); K = sp.simplify(4 * sqrt(15) / tl); c.num(136, None, None, K, 2 * (K * cc.radius) * 4 * sqrt(15) / 2)
gap = float(abs(-foci_ellipse(4 * K**2, K**2) - K * cc.center.x) - K * cc.radius); c.choice(136, 4, [gap < 0, gap == 0, gap > 0])
def ext(v, a2, b2):
    """Q on the ray F1P with PQ = PF2."""
    cf = math.sqrt(a2 - b2); r1, r2 = math.hypot(v[0] + cf, v[1]), math.hypot(v[0] - cf, v[1]); return (v[0] + (v[0] + cf) * r2 / r1, v[1] * (1 + r2 / r1))
Qs = [ext((7 * math.cos(v), math.sqrt(24) * math.sin(v)), 49, 24) for v in (.2, 1, 2, 3, 4.4, 5.5)]
c.choice(137, 0, [all(abs(math.hypot(q[0] - u, q[1]) - r_) < 1e-9 for q in Qs) for u, r_ in ((5, 14), (-5, 7), (0, 14), (-5, 14))])
P = (R(7, 5), R(24, 5)); assert eL(49, 24).subs({x: P[0], y: P[1]}) == 0; r1, r2 = D(P, (-5, 0)), D(P, (5, 0)); Q = tuple(P[i] + (P[i] - (-5, 0)[i]) * r2 / r1 for i in (0, 1)); N = ((5 + Q[0]) / 2, Q[1] / 2)
c.num(137, None, r1, Q[0], D(N, (0, 0))); c.open(137, 4, D(P, Q) == r2, solve(eL(49, 24).subs(y, P[1] + (N[1] - P[1]) / (N[0] - P[0]) * (x - P[0])), x) == [P[0]])
b2 = symbols("b2", positive=True); b0 = only(solve(eL(3 * b2, b2).subs({x: 3, y: 1}), b2)); G = eL(3 * b0, b0)
def right_at_O(mm):
    X1 = max(solve(G.subs(y, mm * x), x)); X2 = min(solve(G.subs(y, -x / mm), x)); return (X1, mm * X1), (X2, -X2 / mm)
ms = [R(1, 3), R(1, 2), 1, 2, 5]; prs = [right_at_O(v) for v in ms]; hs = {sp.nsimplify(sp.simplify(Line(Pt(*a_), Pt(*b_)).distance(Pt(0, 0)))**2) for a_, b_ in prs}; assert hs == {3}, hs
c.num(138, 3 * b0, None, sqrt(only(hs))); c.choice(138, 1, [all(sp.simplify(D(a_, (0, 0))**2 - f_(v**2)) == 0 for v, (a_, _) in zip(ms, prs)) for f_ in (lambda w: 12 * (1 + w) / (3 + w), lambda w: 12 * (1 + w) / (1 + 3 * w), lambda w: 12 / (1 + 3 * w), lambda w: 4 * (1 + w) / (1 + 3 * w))])
S_m = lambda v: area((0, 0), *right_at_O(v)); iso = [v for v, (a_, b_) in zip(ms, prs) if D(a_, (0, 0)) == D(b_, (0, 0))]; assert iso == [1]; c.num(138, None, None, None, S_m(1))
w_ = symbols("w_", positive=True); c.open(138, 4, all(S_m(v) >= 3 for v in ms), sp.factor(12**2 * (1 + w_)**2 - 36 * (1 + 3 * w_) * (w_ + 3)) == 36 * (w_ - 1)**2)
# 139: right angle placed at the origin, legs 4 and 3; F2 on the leg AB is found from equal sums of distances at A and at B
s2 = only(solve(4 + s - (5 + 3 - s), s)); a1 = (4 + s2) / 2; c1 = sqrt(16 + s2**2) / 2; c.choice(139, 0, [a1 == v for v in (3, 6, R(7, 2), 4)]); c.choice(139, 2, [a1**2 == u and a1**2 - c1**2 == v for u, v in ((9, 5), (36, 16), (9, 4), (9, 8))])
K = sqrt(54 / R(4 * 3, 2)); G = eL(9 * K**2, 4 * K**2); cf = c1 * K; cand = []
for mm in (2, -2):
    p1, p2 = [(v, mm * (v - cf)) for v in solve(G.subs(y, mm * (x - cf)), x)]; A, B = (p1, p2) if p1[1] > 0 else (p2, p1)
    if sp.simplify((A[0] + cf) * (B[0] - A[0]) + A[1] * (B[1] - A[1])) == 0: cand.append((A, B, sp.simplify(-mm * cf)))
A, B, n0 = only(cand); assert sp.simplify(D(A, (-cf, 0)) - 4 * K) == 0 and sp.simplify(D(A, B) - 3 * K) == 0 and sp.simplify(area(A, B, (-cf, 0))) == 54
c.num(139, None, sp.simplify(D(A, (cf, 0)) / D(B, (cf, 0))), None, K, n0)
b0 = only(solve(eL(36, b2).subs({x: R(18, 5), y: R(16, 5)}), b2)); G = eL(36, b0); Ps = [(v, sqrt(b0 * (1 - v**2 / 36))) for v in (R(1, 2), R(1), R(18, 5), R(5))]
KL = [(6 * v[1] / (v[0] + 6), 6 * v[1] / (6 - v[0])) for v in Ps]; assert KL[2] == (2, 8)
assert all(float(area((-6, 0), v, (0, k_)) + area((6, 0), v, (0, l_))) < 1e-9 for v, (k_, l_) in zip(Ps, KL))
c.open(140, 2, all(sp.simplify(k_ * l_) == 16 for k_, l_ in KL)); r_ = symbols("r_", positive=True)
touch = [solve([k**2 + (k_ - r_)**2 - r_**2, k**2 + (l_ - r_)**2 - r_**2], [k, r_], dict=True) for k_, l_ in KL]; touch = [only([q for q in t_ if q[k] > 0]) for t_ in touch]
c.num(140, b0, only({sp.simplify(v[1]**2 / (v[0]**2 - 36)) for v in Ps}), None, touch[2][r_], only({sp.simplify(t_[k]) for t_ in touch}))
asy = lambda e, sl: sp.limit(sqrt(solve(e, y**2)[0]) / x, x, sp.oo) == sl; opts = [hY(9, 4), hY(9, 36), hY(9, 18), hY(36, 9)]
c.choice(141, 0, [e.subs({x: 3, y: 0}) == 0 and asy(e, 2) for e in opts]); yP = lambda v: max(solve(opts[1].subs(x, v), y)); c.open(141, 2, all(sp.simplify((2 * v - yP(v)) * (yP(v) + 2 * v)) == 36 for v in (4, 5, 7, 11)))
cc = Circle(Pt(0, 0), Pt(5, 10), Pt(5, -10)); K = 25 / cc.radius; M, Q = cc.center * K, Pt(5, 10) * K; S0 = Line(Q, M).perpendicular_line(Q).intersection(Line(Pt(0, 0), Pt(0, 1)))[0]; c.num(141, None, (yP(5) + 10) / (10 - yP(5)), None, K, S0.distance(Q))
a2 = R(4, 2)**2; b0 = only(solve(sqrt(b2) / sqrt(a2) - 3, b2)); G = hY(a2, b0); assert asy(G, 3)
def on_line(mm):
    b_, a_ = sorted(solve(G.subs(y, x + mm), x)); return a_, b_, only(solve(3 * x - x - mm, x)), only(solve(-3 * x - x - mm, x))
ms = [R(1, 2), 1, 2, 3, 10]; L4 = [on_line(v) for v in ms]; assert all(q[0] > 0 > q[1] for q in L4)
c.num(142, b0, only({sp.simplify(((q[0] + q[1]) / 2 + v) / ((q[0] + q[1]) / 2)) for v, q in zip(ms, L4)})); c.open(142, 2, all(sp.simplify(abs(q[0] - q[2]) - abs(q[1] - q[3])) == 0 for q in L4))
third = [v for v, q in zip(ms, L4) if sp.simplify(q[0] - q[1] - 3 * (q[2] - q[3])) == 0]; q = on_line(symbols("mp", positive=True)); mp = symbols("mp", positive=True); m0 = only(solve(q[0] - q[1] - 3 * (q[2] - q[3]), mp)); assert third == [m0]
a_, b_, *_r = on_line(m0); assert all(expand(8 * v**2 - 2 * mp * v - mp**2 - 36) == -36 for v in (mp / 2, -mp / 4)); c.num(142, None, None, None, m0, area((0, 0), (a_, a_ + m0), (b_, b_ + m0)))
# next lesson
c.done()
