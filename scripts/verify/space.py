"""Recomputes every solid-geometry answer with coordinates (not with the trigonometry of the solutions).
Run: uv run --with sympy python scripts/verify/space.py"""
import sys; sys.dont_write_bytecode = True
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
c.choice(2, 1, [near(x, fa) for x in (ang(B, S, O), ang(C, S, O), ang(Mm, S, O), ang(S, Mm, O))])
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
# ---------- numbers in the lessons ----------
c.close("L1.1", lang(O0, V(6, 8, 5), Z), 26.6, .05)
S, B, C = V(0, 0, 4), V(4, -4, 0), V(4, 4, 0); c.close("L1.2a", lang(S, C, Z), 35.3, .05); c.close("L1.2b", pang(nrm(S, B, C), Z), 45)
c.close("L1.3", pang(nrm(V(0, 0, 4 * sqrt(3)), V(4, -3, 0), V(4, 3, 0)), Z), 60)
A, B, C, S = O0, V(3, 0, 0), V(3, 4, 0), V(0, 0, 3 * sqrt(3))
c.close("L1.4a", ang(B, S, C), 90); c.close("L1.4b", pang(nrm(S, B, C), Z), 60); c.close("L1.4c", lang(S, C, nrm(S, A, B)), 33.7, .05)
B, C, A = V(-3, 0, 0), V(3, 0, 0), V(0, 4, 0); c.ok("L2.1", (A - B).norm() == 5 and tri(A, B, C) == 12 and 16 * 10 + 24 == 184)
S, B, C = V(0, 0, 2 * sqrt(7)), V(6, -6, 0), V(6, 6, 0); c.ok("L2.2", (S - C).norm() == 10 and 144 + 4 * tri(S, B, C) == 336)
A, B, D, A1 = O0, V(6, 0, 0), V(0, 6, 0), V(0, 0, 3); n = nrm(A1, B, D)
c.close("L2.3", abs((A - B).dot(n)) / n.norm(), sqrt(6)); c.ok("L2.3", vol(A, B, D, A1) == 18); c.close("L2.3 S", tri(A1, B, D), 9 * sqrt(6))
S, B, C = V(0, 0, 3 * tan(pi / 3)), V(3, -3, 0), V(3, 3, 0)
c.close("L2.4 angle", pang(nrm(S, B, C), Z), 60); c.close("L2.4 M", 4 * tri(S, B, C), 72); c.close("L2.4 V", 36 * S[2] / 3, 36 * sqrt(3))
c.done()
