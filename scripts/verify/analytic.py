"""Recomputes every analytic-geometry answer from the problem data. Run: uv run --with sympy python scripts/verify/analytic.py"""
import sys; sys.dont_write_bytecode = True
import math
import sympy as sp
from sympy import Point, Line, Circle, Rational as R, sqrt, pi, solve, symbols, discriminant, expand
from _exercises import Checker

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
c.done()
