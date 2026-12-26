"""Recomputes every solid-geometry answer with coordinates (not with the trigonometry of the solutions).
Run: uv run --with sympy python scripts/verify/space.py"""
import sys; sys.dont_write_bytecode = True
import math
import sympy as sp
from sympy import Matrix as M, Rational as R, sqrt, acos, asin, pi, tan
from _exercises import Checker

c = Checker("space")
V = lambda *a: M(a)
deg = lambda x: sp.N(x * 180 / pi)
Z = V(0, 0, 1)
O0 = V(0, 0, 0)
lang = lambda a, b, n: deg(asin(abs((b - a).dot(n)) / ((b - a).norm() * n.norm())))          # line ab, plane normal n
nrm = lambda a, b, d: (b - a).cross(d - a)
pang = lambda n, m: deg(acos(abs(n.dot(m)) / (n.norm() * m.norm())))
ang = lambda p, a, b: deg(acos((a - p).dot(b - p) / ((a - p).norm() * (b - p).norm())))
tri = lambda a, b, d: nrm(a, b, d).norm() / 2
vol = lambda a, b, d, e: abs((b - a).dot((d - a).cross(e - a))) / 6

# 1
C1 = V(3, 4, 12); c.num(1, C1.norm(), lang(O0, C1, Z))
# 2 numeric pyramid: compare each candidate angle with the angle computed from normals
A, B, C, D, S, O = V(-3, -3, 0), V(3, -3, 0), V(3, 3, 0), V(-3, 3, 0), V(0, 0, 4), O0; Mm = (B + C) / 2
near = lambda a, b: abs(a - b) < 1e-6
le, fa = lang(S, C, Z), pang(nrm(S, B, C), Z)
c.choice(2, 0, [near(x, le) for x in (ang(C, S, B), ang(C, S, O), ang(S, C, O), ang(Mm, S, O))])
c.choice(30, 0, [near(x, fa) for x in (ang(B, S, O), ang(C, S, O), ang(Mm, S, O), ang(S, Mm, O))])
# 3
c.num(3, le, fa)
# 4
A, B, C, A1 = O0, V(6, 0, 0), V(0, 8, 0), V(0, 0, 6)
c.num(4, 2 * tri(A, B, C) / (C - B).norm(), pang(nrm(A1, B, C), Z))
# 5: AB along x, face normal is x
c.num(5, lang(O0, V(6, 8, 6), V(1, 0, 0)))
# 6
h = sp.symbols("h", positive=True); C = V(4, 3, 0); h0 = sp.solve((C.norm()) - h, h)[0]
A, B, D, S = O0, V(4, 0, 0), V(0, 3, 0), V(0, 0, h0); c.close("6 given", lang(S, C, Z), 45)
c.num(6, h0, pang(nrm(S, B, C), Z), pang(nrm(S, C, D), Z))
# 7
A, B, C = V(0, 12, 0), V(-5, 0, 0), V(5, 0, 0); y = sp.symbols("y")
Oy = sp.solve((V(0, y, 0) - A).dot(V(0, y, 0) - A) - (V(0, y, 0) - B).dot(V(0, y, 0) - B), y)[0]; O = V(0, Oy, 0)
rad = (O - A).norm(); H = rad * sqrt(3); S = O + H * Z
c.ok("7 given", all(near(lang(S, p, Z), 60) for p in (A, B, C)) and (A - B).norm() == 13)
cent = (A + B + C) / 3; inc = V(0, R(60, 18), 0)   # inradius = S/p = 60/18
c.choice(7, 0, [O == cent, (O - A).norm() == (O - B).norm() == (O - C).norm(), O == inc, O in [(A + B) / 2, (A + C) / 2]])
c.num(7, None, rad, H)
# 8
C, A, B = O0, V(6, 0, 0), V(0, 8, 0); O = (A + B) / 2; S = O + 12 * Z
c.ok("8 given", all((S - p).norm() == 13 for p in (A, B, C)))
c.num(8, 12, lang(S, C, Z), pang(nrm(S, B, C), Z), None, vol(A, B, C, S)); c.open(8, 3, nrm(S, A, B).dot(Z) == 0)
# 9
c.num(9, 5 * 4 * 3, 2 * (20 + 15 + 12))
# 10
S = V(0, 0, h); B, C = V(5, -5, 0), V(5, 5, 0); h0 = sp.solve((S - (B + C) / 2).norm() - 13, h)[0]; S = V(0, 0, h0)
c.num(10, 100 * h0 / 3, 100 + 4 * tri(S, B, C))
# 11
A, B, C = O0, V(6, 0, 0), V(0, 8, 0); per = 6 + 8 + (B - C).norm(); c.num(11, per * 5, per * 5 + 2 * tri(A, B, C), tri(A, B, C) * 5)
# 12
B, C = O0, V(14, 0, 0); x, y = sp.symbols("x y", positive=True); sol = sp.solve([x**2 + y**2 - 169, (x - 14)**2 + y**2 - 225], [x, y])[0]
A = V(sol[0], sol[1], 0); S = A + 12 * Z; c.close("12 given", pang(nrm(S, B, C), Z), 45)
c.num(12, A[1], vol(A, B, C, S), tri(S, B, C), tri(A, B, C) + tri(S, A, B) + tri(S, A, C) + tri(S, B, C))
# 13
A, B, C, S = O0, V(6, 0, 0), V(0, 6, 0), V(1, 1, 9); assert vol(A, B, C, S) == 54
P, Q, T = [S + (p - S) / 3 for p in (A, B, C)]; c.num(13, vol(P, Q, T, S), tri(P, Q, T) / tri(A, B, C))
# 14 (a = 1)
h0 = [r for r in sp.solve(sp.asin(h / sqrt(5 + h**2)) - pi / 3, h)][0]
c.num(14, 2 * h0, 2 * (2 + h0 + 2 * h0))
# 15
A, B, C, D, S = V(0, 0, 0), V(6, 0, 0), V(6, 8, 0), V(0, 8, 0), V(3, 4, 5); c.close("15 given", lang(S, A, Z), 45)
c.num(15, vol(A, B, C, S) * 2, pang(nrm(S, B, C), Z), deg(acos(abs((A - S).dot(C - B)) / ((A - S).norm() * 8))), 48 + 2 * tri(S, A, B) + 2 * tri(S, B, C))
# 16
Mm, B, C, A = O0, V(-6, 0, 0), V(6, 0, 0), V(0, 8, 0); H = 8 * sqrt(3); A1 = A + H * Z; n = nrm(A1, B, C)
c.close("16 given", pang(n, Z), 60); c.ok("16 given", (A - B).norm() == 10)
c.num(16, H, tri(A, B, C) * H, abs((A - B).dot(n)) / n.norm(), lang(A1, B, V(1, 0, 0)))
# ---------- practice 17-54 ----------
S45 = lambda h, p: lang(h * Z, p, Z)              # angle with the base of the segment from (0,0,h) to p
X_ = V(1, 0, 0); Y_ = V(0, 1, 0); r2, r3, r6 = sqrt(2), sqrt(3), sqrt(6)
xx = sp.symbols("xx", positive=True)
def iso(side, base):
    """Isosceles triangle A at the origin, BC parallel to y."""
    k = sqrt(side**2 - R(base, 2)**2); return O0, V(k, -R(base, 2), 0), V(k, R(base, 2), 0)
pd = lambda p, a, b, d: abs((p - a).dot(nrm(a, b, d))) / nrm(a, b, d).norm()        # point to plane
ld = lambda p, a, b: (p - a).cross(b - a).norm() / (b - a).norm()                  # point to line
solid = lambda s, *base: sum(vol(base[0], base[i], base[i + 1], s) for i in range(1, len(base) - 1))
lateral = lambda s, *b: sum(tri(s, b[i], b[(i + 1) % len(b)]) for i in range(len(b)))
box = lambda a, b: (O0, V(a, 0, 0), V(a, b, 0), V(0, b, 0))
def straight(a, b, h): return (V(R(a) / 2, R(b) / 2, h),) + box(a, b)
c.num(17, lang(O0, V(1, 1, 1), Z)); c.num(18, S45(10, V(8, 6, 0)))
c.num(19, sp.solve(xx**2 / (169 + xx**2) - R(1, 4), xx)[0])
c.num(20, S45(10, V(3, 4, 0)))
A, B, C, D = box(4, 5); up = 3 * Z
def proj(p, a, b, d): n = nrm(a, b, d); return p - n * (p - a).dot(n) / n.dot(n)
ft = proj(C + up, A, B, B + up); c.choice(21, 0, [ft == B, ft == C, ft == B + up, False])
c.num(22, lang(8 * Z, V(6, 5, 0), nrm(8 * Z, O0, V(6, 0, 0))))
c.num(23, lang(V(3, 0, 4), V(0, 5, 0), Y_))                                       # C origin, A(3,0,0), B(0,5,0)
A, B, C = iso(5, 6); c.num(24, lang(A, B + 4 * Z, X_))
A, B, C, S = V(3, 0, 0), V(0, 4, 0), O0, V(3, 0, 5); right = lambda p, a, b: (a - p).dot(b - p) == 0
c.choice(25, 0, [right(B, S, C), right(C, S, B), right(S, C, B), right(B, S, A)])
c.num(26, tri(12 * Z, V(5, 0, 0), V(5, 4, 0))); A, B, C = iso(17, 16); c.num(27, ld(8 * Z, B, C))
A, B, C, D = box(9, 5); S = 12 * Z; c.open(28, 0, right(A, S, B), right(A, S, D), right(B, S, C), right(D, S, C)); c.num(28, None, tri(S, B, C) + tri(S, D, C))
B, A, C = O0, V(4, 4 * r3, 0), V(10, 0, 0); c.ok("29 given", (A - B).norm() == 8); c.num(29, tri(A + 4 * Z, B, C))
c.num(31, pang(nrm(Z, X_, Y_), Z))
A, B, C = V(6, 0, 0), V(0, 8, 0), O0; f = (A + B) / 2; c.choice(32, 0, [f == C, f == (A + B + C) / 3, f == V(2, 2, 0), (f - A).norm() == (f - B).norm() == (f - C).norm()])
S, *b = straight(12, 16, 24); assert all((S - p).norm() == 26 for p in b); c.num(33, 24)
S = V(3, 3, 3); A, B, C = O0, V(9, 0, 0), V(0, 12, 0); assert all(near(pang(nrm(S, *e), Z), 45) for e in ((A, B), (B, C), (C, A))); c.num(34, 3)
A, B, C, D = box(6, 4); S = V(3, 0, 4); assert (S - A).norm() == (S - B).norm() == 5 and nrm(S, A, B).dot(Z) == 0; c.num(35, 4, pang(nrm(S, C, D), Z))
A, B, C, D = box(3, 4); S = 3 * Z; assert near(pang(nrm(S, B, C), Z), 45); c.num(36, 3, lang(S, C, Z), lang(S, C, nrm(S, A, B)), pang(nrm(S, B, D), Z))
A, B, C, D = box(4, 4); h0 = 2 * r6; assert near(pang(nrm(h0 * Z, B, D), Z), 60); c.num(37, h0, lang(h0 * Z, C, Z), lang(A, C + h0 * Z, Y_))
A, B, C = iso(13, 10); c.num(38, pang(nrm(12 * Z, B, C), Z), lang(12 * Z, B, Z))
h0 = sp.solve(32 + xx**2 - 81, xx)[0]; c.num(39, 16 * h0, 32 + 16 * h0)
A, B, C = iso(10, 12); h0 = sp.solve(2 * tri(A, B, C) + 32 * xx - 416, xx)[0]; c.num(40, h0, tri(A, B, C) * h0)
S, *b = straight(6, 6, 5); c.num(41, solid(S, *b)); S, *b = straight(16, 16, sqrt(161)); assert (S - b[0]).norm() == 17; c.num(42, 256 + lateral(S, *b), sqrt(161))
S, *b = straight(10, 18, 12); c.num(43, lateral(S, *b))
S, *b = straight(6, 6, 3 * r2); assert near(lang(S, b[0], Z), 45); c.num(44, solid(S, *b))
b = box(3, 4); S = 5 * r3 * Z; assert near(lang(S, b[2], Z), 60); c.num(45, solid(S, *b)); c.num(46, R(120, 24))
c.num(47, vol(O0, 2 * X_, 2 * Y_, Z), tri(2 * X_, 2 * Y_, Z), pd(O0, 2 * X_, 2 * Y_, Z))
c.num(48, pd(O0, 4 * Z, V(3, 0, 0), V(3, 5, 0))); c.open(48, 1, ld(O0, 4 * Z, V(3, 0, 0)) == R(12, 5))
A, B, C = iso(5, 6); S = 3 * Z; c.num(49, vol(A, B, C, S), pd(C, S, A, B), pd(A, S, B, C))
def cut(S, b, k): return solid(S, *[S + (p - S) * k for p in b])
S, *b = straight(6, 6, 6); assert solid(S, *b) == 72; c.num(50, cut(S, b, R(1, 2)))
S, *b = straight(9, 9, 12); c.num(51, solid(S, *b) - cut(S, b, R(1, 3)))
v52 = 10 / 2 ** (1 / 3); assert abs(v52 - 7.94) < .01; a52 = c._part(52, 0)[1]; c.ok("52", abs(a52["value"] - v52) < 1e-9 and a52["display"] == "7.94" and a52["tol"] <= .02)
C, A, B = O0, V(6, 0, 0), V(0, 6, 0); S = V(3, 3, 3 * r6); assert near(lang(S, C, Z), 60) and sp.simplify(vol(A, B, C, S) - 18 * r6) == 0
c.num(53, 3 * r6 / 6, 6, pang(nrm(S, B, C), Z), pd(A, S, B, C))
A, B, C, D = box(4, 5); v = vol(A, B, C, B + 6 * Z); c.num(54, v, (120 - v) / v)

# ---------- quiz ----------
Q = lambda n, v: c.num(f"q{n:02d}", v)
QC = lambda n, t: c.choice(f"q{n:02d}", 0, t)
A, B, C, D = box(4, 5); ft = proj(C + up, A, B, C); QC(1, [ft == C, ft == B, False, False])
Q(2, S45(12, V(12, 0, 0))); Q(3, S45(10 * r3, V(6, 8, 0))); Q(4, deg(asin(R(7, 14)))); S, *b = straight(4, 4, 2 * r2); assert near(lang(S, b[0], Z), 45); Q(5, S[2])
n = nrm(B, C, B + up); par = lambda d: d.cross(n).norm() == 0; QC(6, [par(D - B), par(B - A), par(C - A), par(C + up - A)])
fA, fC = proj(A, B, C, B + up), C + up; QC(7, [fA == C, False, fA == B and fC == C, fA == B and fC == C + up])
Q(8, lang(O0, V(5, 3, 4), X_))
S = 6 * Z; t0 = lang(S, C, nrm(S, A, D)); QC(9, [near(v, t0) for v in (ang(S, C, D), ang(C, S, D), ang(S, C, A), ang(C, S, A))])
Q(10, lang(4 * Z, V(5 * r3, 3, 0), X_))
B, A, C = O0, V(3, 0, 0), V(0, 4, 0); S = A + 5 * Z; QC(11, [right(C, S, B), right(S, B, C), right(B, S, C), right(C, S, A)])
Q(12, tri(6 * Z, V(8, 0, 0), V(8, 5, 0)))
# q13: S above O=origin, line BC is x=2 through M; only OM perpendicular to BC forces it. Counterexamples for the others:
S = 5 * Z; perp = lambda Mm, d: (S - Mm).dot(d) == 0; QC(13, [perp(V(2, 1, 0), Y_), all(perp(V(k, 0, 0), Y_) for k in (1, 2, 7)), perp(V(2, 1, 0), Y_), perp(V(2, 1, 0), Y_)])
A, B, C = iso(10, 12); Q(14, ld(6 * Z, B, C)); Q(15, tri(12 * Z, V(0, 5, 0), V(4, 5, 0)))
A, B, C, D = box(4, 5); S = 3 * Z; t0 = pang(nrm(S, B, C), Z); QC(16, [near(v, t0) for v in (ang(C, S, A), ang(B, S, C), ang(S, A, B), ang(B, S, A))])
S, *b = straight(10, 10, 5); Q(17, pang(nrm(S, b[0], b[1]), Z)); Q(18, pang(nrm(3 * r3 * Z, V(3, 0, 0), V(3, 1, 0)), Z))
A, B, C = iso(5, 6); Q(19, pang(nrm(4 * Z, B, C), Z)); Q(20, pang(nrm(2 * r3 * Z, V(6, 0, 0), V(6, 1, 0)), Z))
A, B, C = V(0, 12, 0), V(-5, 0, 0), V(9, 0, 0); o = sp.Triangle(*[sp.Point(p[0], p[1]) for p in (A, B, C)]); same = lambda P: len({sp.simplify(P.distance(v)) for v in o.vertices}) == 1
QC(21, [same(o.centroid), same(o.incenter), same(o.circumcenter), same(o.orthocenter)])
Q(22, sqrt(85**2 - V(5, 12, 0).norm()**2)); Q(23, sp.Triangle(sp.Point(0, 0), sp.Point(6, 0), sp.Point(0, 8)).inradius)
feet = [V(1, 0, 0), V(5, 0, 0)]; A, B, C = O0, V(4, 0, 0), V(1, 3, 0); assert all(nrm(f + 2 * Z, A, B).dot(Z) == 0 for f in feet)
QC(24, [all(f[1] == 0 for f in feet), all(f == (A + B) / 2 for f in feet), all(f == A for f in feet), all(f == (A + B + C) / 3 for f in feet)])
S, *b = straight(6, 8, 10); assert (S - b[0]).norm() == 5 * sqrt(5); Q(25, 10); S, *b = straight(6, 8, 5); Q(26, lang(S, b[0], Z))
S, *b = straight(6, 8, 3 * r3); Q(27, pang(nrm(S, b[1], b[2]), Z))
S, B, C = sqrt(7) * Z, V(3, 0, 0), V(3, 4, 0); assert near(lang(S, C, Y_), 45); Q(28, sqrt(7)); assert near(pang(nrm(R(12, 5) * Z, V(3, 0, 0), V(0, 4, 0)), Z), 45); Q(29, R(12, 5))
Q(30, deg(acos(abs((X_ - Z).dot(X_ + Y_)) / 2)))
Q(31, 2 * (2 * 3 + 2 * 4 + 3 * 4)); Q(32, 15 * 6); Q(33, (3 + 4 + 5) * 10); Q(34, sqrt(R(150, 6))**3); Q(35, 2 * 16 + 4 * 4 * R(48, 16)); Q(36, R(30 * 7, 3))
S, *b = straight(8, 8, 3); assert ld(S, b[0], b[1]) == 5; Q(37, 3); Q(38, lateral(S, *b)); S, *b = straight(5, 5, 12); assert solid(S, *b) == 100; Q(39, 12)
S, *b = straight(6, 6, sqrt(7)); assert (S - b[0]).norm() == 5; Q(40, solid(S, *b)); S, *b = straight(4, 4, 2); assert near(pang(nrm(S, b[0], b[1]), Z), 45); Q(41, solid(S, *b))
b = box(6, 6); S = 6 * Z; assert near(pang(nrm(S, b[1], b[2]), Z), 45); Q(42, solid(S, *b))
S, *b = straight(2, 2, r3); assert near(pang(nrm(S, b[0], b[1]), Z), 60); q0 = sp.simplify(lateral(S, *b) / 4); QC(43, [q0 == 1, q0 == 2, q0 == r3, q0 == 3])
S, *b = straight(1, 1, r2 / 2); assert near(lang(S, b[0], Z), 45); Q(44, solid(S, *b)); assert near(lang(O0, V(1, 1, r2), Z), 45); Q(45, r2)
Q(46, R(60, 12)); vv, ss = R(12), R(9); hh = sp.solve(ss * xx / 3 - vv, xx)[0]; QC(47, [vv / ss == hh, vv / (3 * ss) == hh, 3 * vv / ss == hh, ss / (3 * vv) == hh])
Q(48, 3 * R(9 * 4, 3) / 15); Q(49, vol(O0, 3 * X_, 4 * Y_, 5 * Z)); Q(50, pd(O0, 6 * X_, 6 * Y_, 6 * Z))
S, *b = straight(6, 6, 6); sec = lambda k: tri(*[S + (p - S) * k for p in b[:3]]) / tri(*b[:3]); Q(51, sec(R(1, 2))); whole = solid(S, *b)
Q(52, cut(S, b, R(2, 3)) / whole); Q(53, 81 * (1 - cut(S, b, R(1, 3)) / whole)); k0 = R(4, 10); assert sec(k0) == R(16, 100); Q(54, 15 * k0)
v = cut(S, b, R(1, 2)); assert whole - v == 7 * v; Q(55, 6)
b = box(6, 8); S = 10 * Z; assert near(lang(S, b[2], Z), 45); Q(56, solid(S, *b)); Q(57, 2 * tri(O0, 4 * X_, 4 * Y_) + 3 * (8 + (4 * X_ - 4 * Y_).norm()))
S, *b = straight(6, 6, 4); assert 36 + lateral(S, *b) == 96; Q(58, solid(S, *b)); A, B, C, D = box(3, 4); Q(59, vol(A, B, C, B + 6 * Z))
S, *b = straight(6, 6, 3 * r2); assert (S - b[0]).norm() == 6; Q(60, solid(S, *b))
# ---------- trigonometry in the base, letters and angles ----------
def sas(b, d, g): return O0, V(b, 0, 0), V(d * sp.cos(g), d * sp.sin(g), 0)       # A, B, C with AB=b, AC=d
t60 = pi / 3
c.num(55, vol(*sas(6, 10, t60), 4 * r3 * Z)); A, B, C = sas(8, 5, t60); c.num(56, 10 * (13 + (B - C).norm()) + 2 * tri(A, B, C))
C2 = sp.Circle(sp.Point(0, 0), sp.Point(6 * r3, 0), sp.Point(3 * r3, 9)); c.num(57, sqrt(100 - C2.radius**2)); assert near(ang(V(3 * r3, 9, 0), O0, V(6 * r3, 0, 0)), 60)
h0 = 20 * r3 / 7; assert near(pang(nrm(h0 * Z, B, C), Z), 45); c.num(58, ld(A, B, C), vol(A, B, C, h0 * Z)); S, *b = straight(6, 8, 5); c.num(59, ang(S, b[0], b[1]))
al = [pi / 7, pi / 5, pi / 3]                                                   # test angles; expressions compared numerically
same = lambda f, g: all(abs(sp.N(f(v) - g(v))) < 1e-9 for v in al); T_ = sp.tan; cos, sin = sp.cos, sp.sin
def sq(hh): return straight(1, 1, hh)
def solve_h(measure, target):                                                    # height giving the target angle, by bisection on coordinates
    lo, hi = 1e-6, 60.0
    for _ in range(80):
        m_ = (lo + hi) / 2; lo, hi = (m_, hi) if measure(m_) < target else (lo, m_)
    return lo
edge = lambda hh: math.degrees(math.asin(hh / math.hypot(hh, math.sqrt(.5)))); face = lambda hh: math.degrees(math.acos(.5 / math.hypot(hh, .5)))
H_e = {v: solve_h(edge, math.degrees(v)) for v in map(float, al)}; H_f = {v: solve_h(face, math.degrees(v)) for v in map(float, al)}
expr = lambda fs, truth: [all(abs(float(f(v)) - truth(v)) < 1e-7 for v in map(float, al)) for f in fs]
import math as mt
c.choice(60, 0, expr([lambda v: mt.tan(v) / 2, lambda v: mt.sqrt(2) / 2 * mt.tan(v), lambda v: mt.sqrt(2) * mt.tan(v), lambda v: mt.sqrt(2) / 2 / mt.tan(v)], lambda v: H_e[v]))
b = box(1, 2); S = sqrt(5) * Z; assert near(lang(S, b[2], Z), 45); c.num(61, solid(S, *b))
total = lambda v: 1 + 4 * .5 * mt.hypot(H_f[v], .5)
c.choice(62, 0, expr([lambda v: 1 + mt.cos(v), lambda v: 1 + mt.tan(v), lambda v: 1 + 1 / mt.cos(v), lambda v: 1 + 2 / mt.cos(v)], total)); S, *b = sq(r3 / 2); assert near(pang(nrm(S, b[0], b[1]), Z), 60); c.num(62, None, 1 + lateral(S, *b))
def vb(v): e = mt.hypot(H_e[v], mt.sqrt(.5)); return H_e[v] / 3 / e**3               # volume for lateral edge 1
c.choice(63, 0, expr([lambda v, k=k, f=f: k * f(v) for k, f in ((2 / 3, lambda v: mt.cos(v)**2 * mt.sin(v)), (1 / 3, lambda v: mt.cos(v)**2 * mt.sin(v)), (2 / 3, lambda v: mt.sin(v)**2 * mt.cos(v)), (4 / 3, lambda v: mt.cos(v)**2 * mt.sin(v)))], vb))
S, *b = sq(r6 / 6); assert near(lang(S, b[0], Z), 30); c.num(63, None, solid(S, *b) / (S - b[0]).norm()**3)
c.open(64, 0, all(abs(mt.tan(mt.radians(face(hh))) - mt.sqrt(2) * mt.tan(mt.radians(edge(hh)))) < 1e-9 for hh in (.3, 1, 2.5))); c.num(64, None, face(mt.sqrt(.5)))
def v65(v, be=0.6): return mt.sin(v) * mt.cos(v) / 2 * .5 * mt.tan(be) / 3
tb = mt.tan(.6); c.choice(65, 0, expr([lambda v: mt.sin(2 * v) * tb / 12, lambda v: mt.sin(v) * mt.cos(v) * tb / 24, lambda v: mt.sin(2 * v) * tb / 6, lambda v: mt.sin(2 * v) * tb / 24], v65))
A, B, C = V(-R(1, 2), 0, 0), V(R(1, 2), 0, 0), V(cos(pi / 6) / 2, R(1, 4), 0); assert near(ang(C, A, B), 90) and near(ang(A, B, C), 15); c.ok("65 V", near(vol(A, B, C, Z / 2), R(1, 48))); c.num(65, None, 15)
Q(61, tri(*sas(8, 10, t60))); A, B, C = sas(7, 8, t60); Q(62, (B - C).norm())
C2 = sp.Circle(sp.Point(0, 0), sp.Point(10, 0), sp.Point(5, 5 / sp.tan(pi / 12))); assert near(ang(V(5, 5 / sp.tan(pi / 12), 0), O0, V(10, 0, 0)), 30); Q(63, sp.simplify(sp.radsimp(C2.radius)))
Q(64, vol(*sas(4, 6, t60), 5 * r3 * Z)); A, B, C = sas(5, 8, t60); assert (B - C).norm() == 7; Q(65, ang(A, B, C))
QC(66, expr([lambda v: mt.sqrt(2) * mt.tan(v), lambda v: mt.sqrt(.5) * mt.tan(v), lambda v: mt.tan(v), lambda v: mt.sqrt(2) * mt.sin(v)], lambda v: 2 * H_e[v]))
QC(67, expr([mt.sin, lambda v: 1 / mt.tan(v), mt.tan, lambda v: 1 / mt.cos(v)], lambda v: 2 * H_f[v]))
S, *b = sq(R(1, 2)); assert near(pang(nrm(S, b[0], b[1]), Z), 45); Q(68, solid(S, *b))
QC(69, expr([lambda v: mt.cos(v) / 2, lambda v: .5 / mt.cos(v), lambda v: .5 / mt.sin(v), lambda v: mt.tan(v) / 2], lambda v: mt.hypot(H_f[v], .5))); S, *b = sq(r3 / 2); assert near(1 + lateral(S, *b), 3); Q(70, pang(nrm(S, b[0], b[1]), Z))

# ---------- numbers in the units ----------
# Lesson 1. dl: angle between two lines through p. cl: rounded to one decimal, as printed in the text.
cl = lambda name, got, want: c.close(name, got, want, .0501)
dl = ang
C1, P, Q_ = V(6, 8, 5), V(6, 0, 0), V(0, 8, 0)
cl("A1 AB", dl(O0, P, C1), 57.5); cl("A1 AD", dl(O0, Q_, C1), 44.3); cl("A1 AC", dl(O0, V(6, 8, 0), C1), 26.6); cl("A1 plane", lang(O0, C1, Z), 26.6)
c.ok("A1 C' is at least 5 from floor lines", ld(C1, O0, V(6, 8, 0)) == 5 and ld(C1, O0, P) > 5 and ld(C1, O0, Q_) > 5)
S, *b = straight(8, 8, 4); O = V(4, 4, 0); K = b[2]; cl("A1 SC", lang(S, K, Z), 35.3); c.close("A1 SC len", (S - K).norm(), 6.93, .005); cl("A1 SCO", dl(K, S, O), 35.3); cl("A1 SCB", dl(K, S, b[1]), 54.7); cl("A1 h=8", lang(*(lambda s: (s[0], s[1]))(straight(8, 8, 8)), Z), 54.7)
N1 = V(6, 4, 5); c.close("A1 AN", V(6, 4, 0).norm(), 7.21, .005); cl("A1 AN'", lang(O0, N1, Z), 34.7)
C1 = V(6, 4, 3); c.ok("A2 lengths", (C1 - 6 * X_).norm() == 5 and C1.norm() == sqrt(61)); cl("A2.0", lang(O0, C1, X_), 50.2); cl("A2 ACB", dl(V(6, 4, 0), O0, 6 * X_), 56.3)
A, B, C, S = O0, V(3, 0, 0), V(3, 4, 0), 3 * r3 * Z; cl("A2.1", lang(S, C, nrm(S, A, B)), 33.7); c.ok("A2.1 foot", (S - B).norm() == 6 and (C - B).cross(nrm(S, A, B)).norm() == 0)
A, B, C = iso(5, 6); Mm = (B + C) / 2; B1 = B + 4 * Z; cl("A2.2", lang(A, B1, nrm(B, C, B1)), 38.7); c.ok("A2.2 foot", (A - Mm).norm() == 4 and (Mm - B1).norm() == 5 and (B1 - A).norm() == sqrt(41) and (A - Mm).cross(nrm(B, C, B1)).norm() == 0)
S = 3 * Z; K = Mm; w = (C - B) / 6                                              # the ant: X = K + t w
for t_, ax, sx in ((0, 4, 5), (1, 4.12, 5.10), (2, 4.47, 5.39), (3, 5, 5.83)): X = K + t_ * w; c.close(f"A3 AX {t_}", X.norm(), ax, .0051); c.close(f"A3 SX {t_}", (S - X).norm(), sx, .0051)
c.ok("A3 perpendicular", (S - K).dot(w) == 0 and K.dot(w) == 0)
A, B, C, S = O0, V(3, 0, 0), V(3, 8, 0), 4 * Z; c.ok("A3.1", tri(S, B, C) == 20 and (S - C).norm()**2 == 89 and C.norm()**2 == 73 and (S - B).norm() == 5)
B, C, S = 6 * X_, 8 * Y_, R(18, 5) * Z; K = proj(O0, B, C, B + Z); c.ok("A3.2", tri(S, B, C) == 30 and K.norm() == R(24, 5) and (S - K).norm() == 6 and (B - K).norm() == R(18, 5) and ((B + C) / 2).norm() == 5 and tri(O0, B, C) == 24 and (S - K).dot(B - C) == 0)
S, *b = straight(8, 8, 4); cl("A4.0", pang(nrm(S, b[1], b[2]), Z), 45); cl("A4 edge", lang(S, b[1], Z), 35.3); c.close("A4 OB", 4 * r2, 5.7, .05)
for bb in (3, 8, 12): S, *b = straight(8, bb, 4); cl(f"A4 b={bb}", pang(nrm(S, b[1], b[2]), Z), 45)
A, B, C = iso(5, 6); cl("A4.1", pang(nrm(4 * r3 * Z, B, C), Z), 60)
S = 5 * r3 * Z; c.close("A4.2 SA", 5 * r3, 8.66, .005)
for bc in (2, 7): B, C = 5 * X_, V(5, bc, 0); cl("A4.2", pang(nrm(S, B, C), Z), 60); cl("A4.2 SAB", pang(nrm(S, O0, B), Z), 90)
C, A, B = O0, 6 * X_, 8 * Y_; G = (A + B + C) / 3; [c.close("A5 centroid", (G - p).norm(), w_, .005) for p, w_ in ((A, 4.81), (B, 5.70), (C, 3.33))]
O = (A + B) / 2; S = O + 12 * Z; c.ok("A5.0", all((O - p).norm() == 5 and (S - p).norm() == 13 for p in (A, B, C)))
A, B, C, O = V(5, 12, 0), O0, 14 * X_, V(6, 4, 0); S = O + 4 * r3 * Z; c.ok("A5.1", [(A - B).norm(), (B - C).norm(), (C - A).norm()] == [13, 14, 15] and tri(A, B, C) == 84 and all(near(pang(nrm(S, P, Q_), Z), 60) for P, Q_ in ((A, B), (B, C), (C, A)))); c.close("A5.1 h", 4 * r3, 6.93, .005)
A, B, S = O0, 8 * X_, V(4, 0, 3); c.ok("A5.2", (S - A).norm() == (S - B).norm() == 5)
C, A, B = O0, 6 * X_, 8 * Y_; O = V(3, 4, 0); S = O + 3 * r3 * Z; cl("A6 given", pang(nrm(S, B, C), Z), 60); c.ok("A6 edges", (S - A).norm() == (S - B).norm() == (S - C).norm() and ld(O, B, C) == 3 and ld(O, A, C) == 4 and O.norm() == 5)
cl("A6 b", lang(S, C, Z), 46.1); cl("A6 c", pang(nrm(S, A, C), Z), 52.4); c.close("A6 h", 3 * r3, 5.2, .05)
# Lesson 2
A, B, C = iso(5, 6); c.ok("B1.1", tri(A, B, C) == 12 and 16 * 10 + 24 == 184); c.ok("B1.2", 50 + 20 * 6 == 170)
S, *b = straight(12, 12, 2 * sqrt(7)); c.ok("B2.1", (S - b[0]).norm() == 10 and 144 + lateral(S, *b) == 336); c.close("B2.1 V", solid(S, *b), 96 * sqrt(7))
S, *b = straight(6, 16, 15); c.ok("B2.2", 2 * tri(S, b[0], b[1]) == 102)
S, *b = straight(6, 6, 3 * r6); c.close("B3.1", lang(S, b[0], Z), 60); c.close("B3.1 V", solid(S, *b), 36 * r6)
S, *b = straight(6, 6, 3 * r3); c.close("B3.2 M", lateral(S, *b), 72); c.close("B3.2 V", solid(S, *b), 36 * r3); c.close("B3.2 angle", pang(nrm(S, b[0], b[1]), Z), 60)
c.close("B4.1", pd(O0, 6 * X_, 6 * Y_, 3 * Z), r6); c.close("B4.1 S", tri(6 * X_, 6 * Y_, 3 * Z), 9 * r6); c.close("B4.2", pd(O0, 6 * Z, V(8, 0, 0), V(8, 5, 0)), 4.8)
S, *b = straight(5, 10, 15); c.ok("B5.1", solid(S, *b) == 250 and 250 - cut(S, b, R(2, 5)) == 234); c.ok("B5.2", 12 * (1 - sqrt(R(4, 9))) == 4)
S = 4 * r3 * Z; c.close("B6 angle", pang(nrm(S, B := iso(5, 6)[1], C := iso(5, 6)[2]), Z), 60); c.close("B6a", vol(O0, B, C, S), 16 * r3); c.close("B6b", tri(S, B, C), 24); c.close("B6c", pd(O0, S, B, C), 2 * r3)
A, B, C = sas(8, 5, t60); c.close("T1", vol(A, B, C, 6 * Z) * 3, 60 * r3); c.ok("T1 BC", (B - C).norm() == 7)
C2 = sp.Circle(sp.Point(0, 0), sp.Point(12, 0), sp.Point(0, 12)); c.ok("T2", C2.radius == 6 * r2 and 121 - C2.radius**2 == 49 and near(ang(V(0, 12, 0), O0, V(12, 0, 0)), 45))
S, *b = sq(H_e[float(al[0])]); c.close("Lt1", solid(S, *b), mt.sqrt(2) / 6 * mt.tan(al[0]), 1e-7)
va, vb_ = .5, .8; p = mt.cos(vb_); A, B, C, S = O0, V(p * mt.cos(va), 0, 0), V(p * mt.cos(va), p * mt.sin(va), 0), mt.sin(vb_) * Z
c.close("Lt2 SC", (S - C).norm(), 1); c.close("Lt2", vol(A, B, C, S), mt.cos(vb_)**2 * mt.sin(vb_) * mt.sin(2 * va) / 12)
# Lesson 2, the text rewritten around one solid per unit
c.ok("B1.0", 50 + 50 + 60 == 160 and 5 + 6 + 5 == 16 and vol(*iso(5, 6), 10 * Z) * 3 == 120 and 60 * 4 == 240); c.ok("B1.2 V", 25 * 6 == 150)
S, *b = straight(12, 12, 2 * sqrt(7)); M_ = (b[1] + b[2]) / 2; c.ok("B2.0", (S - M_).norm() == 8 and (V(6, 6, 0)).norm()**2 == 72); c.close("B2.0 h", 2 * sqrt(7), 5.29, .005); c.close("B2.0 edge", 6 * r2, 8.49, .005); c.close("B2.0 V", 96 * sqrt(7), 254, .5); c.ok("B2 mistake", 144 * 8 / 3 == 384)
c.close("B2.2 other", sqrt(234), 15.3, .05); c.ok("B2.2 slant", sqrt(225 + 64) == 17)
for d_, s_, l_ in ((30, 10, 4.44), (60, 17.3, 7), (90, 20, 9.43), (120, 17.3, 11.36)): A, B, C = sas(8, 5, sp.rad(d_)); c.close(f"B3.0 S {d_}", tri(A, B, C), s_, .05); c.close(f"B3.0 BC {d_}", (B - C).norm(), l_, .005)
c.close("B3.1 V", 60 * r3, 103.9, .05); c.close("B3 CD2", (5 * r3 / 2)**2, 18.75)
c.close("B4 h1", 3 * r6, 7.35, .005); c.close("B4 h2", 3 * r3, 5.20, .005); c.close("B4 V1", 36 * r6, 88.2, .05); c.close("B4 V2", 36 * r3, 62.4, .05)
S, *b = straight(12, 12, 6 * r6); c.close("B5 a=12", solid(S, *b), 705.5, .05); c.close("B5 angle", lang(S, b[0], Z), 60)
S, *b = straight(6, 6, 3 * r2); c.close("B5 45", solid(S, *b), 50.9, .05); c.close("B5 45 angle", lang(S, b[0], Z), 45); c.close("B5.2", vol(O0, V(1, 0, 0), V(1, 1, 0), r2 * Z), .2357, .0001); c.close("B5.2 f", 8 * R(1, 2) * r2 / 2 / 12, r2 / 6)
c.close("B6 S", 9 * r6, 22.05, .005); c.close("B6 d", r6, 2.45, .005); c.close("B6 V/S", 18 / (9 * r6), .82, .005); c.ok("B6 V", vol(O0, 6 * X_, 6 * Y_, 3 * Z) == 18 and vol(O0, 8 * X_, V(8, 5, 0), 6 * Z) == 40 and tri(6 * Z, 8 * X_, V(8, 5, 0)) == 25)
S, *b = straight(6, 6, 6); c.ok("B7.0", solid(S, *b) == 72 and cut(S, b, R(1, 2)) == 9)
c.close("B8 mistake", 12 * 4 * 1.7 / 3, 27.2, 1e-9); c.close("B8 V", 16 * r3, 27.7, .05)
# ---------- full questions 66-70, from coordinates ----------
c66 = [12 * sin(pi / 6), 12 * sin(pi / 4)]; a66 = sqrt(144 - c66[0]**2 - c66[1]**2)
A, B, C, D = box(a66, c66[1]); up = c66[0] * Z; C1 = C + up
c.close("66 given", lang(A, C1, Z), 30); c.close("66 given 2", lang(A, C1, Y_), 45); c.ok("66 length", near(C1.norm(), 12))
planes = nrm(A + up, B, D), nrm(C1, B, D)
c.num(66, a66, lang(A, C1, X_), None, pang(planes[0], Z), pang(*planes))
u_ = V(*sp.symbols("u1:4", positive=True)); c.open(66, 2, sp.simplify(sum((u_.dot(e) / u_.norm())**2 for e in (X_, Y_, Z)) - 1) == 0)
A, B, C, D, E_, F_ = V(-3, 0, 0), V(3, 0, 0), V(3, 12, 0), V(-3, 12, 0), V(0, 0, 4), V(0, 12, 4)
c.ok("67 given", (E_ - A).norm() == (E_ - B).norm() == 5 and (B - A).norm() == 6 and (C - B).norm() == 12 and F_ - E_ == C - B)
bp = sp.symbols("bp", positive=True); P67 = lambda t: V(3, t, 0)
bp0 = [s_ for s_ in sp.solve(3 * ((P67(bp) - E_).dot(P67(bp) - E_) - 16) - 9 * 16, bp)][0]; c.close("67 angle", lang(E_, P67(bp0), Z), 30)
c.num(67, pang(nrm(E_, B, C), Z), lang(E_, C, Z), lang(E_, C, Y_), bp0)
c.open(67, 4, all(lang(E_, P67(R(k, 10)), Z) <= pang(nrm(E_, B, C), Z) + 1e-9 for k in range(0, 121, 5)))
A, B, C, D, S = O0, V(25, 0, 0), V(25, 12, 0), V(0, 12, 0), V(9, 0, 12)
c.ok("68 given", (S - A).norm() == 15 and (S - B).norm() == 20 and (S - A).dot(S - B) == 0 and nrm(S, A, B).dot(Z) == 0)
c.num(68, S[2], pang(nrm(S, C, D), Z), lang(S, C, Z), None, lang(A, C, nrm(S, B, C))); c.open(68, 3, (S - A).cross(nrm(S, B, C)).norm() == 0)
al_ = lambda t: lang(O0, V(1, 1, t), Z); be_ = lambda t: pang(nrm(V(1, 1, t), X_, Y_), Z); tn = lambda d_: mt.tan(mt.radians(float(d_)))
c.open(69, 0, all(near(tn(be_(R(k, 10))), 2 * tn(al_(R(k, 10)))) for k in range(1, 16)))
t30 = sqrt(2) / sqrt(3); c.close("69 alpha", al_(t30), 30); hit = [R(k, 100) for k in range(1, 151) if near(float(al_(R(k, 100))) + float(be_(R(k, 100))), 90)]; c.ok("69 unique", len(hit) == 1)
c.num(69, None, be_(t30), hit[0], lang(O0, V(1, 1, hit[0]), nrm(V(1, 1, hit[0]), X_, Y_)))
D, B, C, A = O0, V(-8, 0, 0), V(20, 0, 0), V(0, 15, 0); hh = 700 * 3 / tri(A, B, C); yy = sp.symbols("yy", positive=True)
[y0] = sp.solve(yy - (15 - yy), yy); S = V(0, y0, hh)
c.ok("70 given", (A - B).norm() == 17 and (A - C).norm() == 25 and (B - C).norm() == 28 and vol(A, B, C, S) == 700); c.close("70 equal", lang(S, A, Z), pang(nrm(S, B, C), Z))
c.num(70, ld(A, B, C), None, pang(nrm(S, B, C), Z), lang(S, B, Z), pang(nrm((S + A) / 2, B, C), Z)); c.open(70, 1, (S - A).dot(B - C) == 0)
c.done()
