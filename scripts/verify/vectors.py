"""Recomputes every vectors answer from the problem data. Run: uv run --with sympy --with numpy python scripts/verify/vectors.py"""
import numpy as np
import sympy as sp
from sympy import Matrix as M, Rational as R, sqrt, symbols, solve, acos, asin, pi
from _exercises import Checker

c = Checker("vectors")
deg = lambda x: sp.N(x * 180 / pi)
V = lambda *a: M(a)
ang = lambda a, b: deg(acos(a.dot(b) / (a.norm() * b.norm())))
aang = lambda a, b: deg(acos(abs(a.dot(b)) / (a.norm() * b.norm())))
sang = lambda a, n: deg(asin(abs(a.dot(n)) / (a.norm() * n.norm())))
dist = lambda p, n, d: abs(p.dot(n) + d) / n.norm()
s, t, k, m, r, q = symbols("s t k m r q", real=True)
I = sp.eye(3)
u, v, w = I[:, 0], I[:, 1], I[:, 2]          # a generic basis: coefficients of u, v, w
cube = dict(A=V(0, 0, 0), B=u, C=u + v, D=v, A1=w, B1=u + w, C1=u + v + w, D1=v + w)
g = cube

# 1
opts = [u + v + w, u + v - w, v + w - u, u + w]
c.choice(1, 0, [g["C1"] - g["A"] == o for o in opts])
c.choice(1, 1, [g["D1"] - g["B"] == o for o in [u + v + w, u - v - w, -u + v + w, -u + v - w]])
# 2: C origin, CA=u, CB=v
P = u + R(2, 5) * (v - u); c.num(2, P[0], P[1])
# 3
Mid = (u + v) / 2; N = w + R(2, 3) * (Mid - w); M1 = (u + (v + w)) / 2  # centre of BCC'B' = midpoint of BC'
lam = solve(list(N - t * M1), t)[t]
c.num(3, N[0], N[2], lam / (1 - lam)); c.ok("3 collinear", N == lam * M1)
# 4: S origin
D = u + w - v
c.choice(4, 0, [D == o for o in [u + v - w, u - v + w, -u + v + w, u + v + w]])
EO = (u + w) / 2 - D / 2; c.num(4, None, solve(list(EO - k * v), k)[k])
# 5 plane coordinates
E = u + v / 3; sol = solve(list(t * E - (u + s * (v - u))), [t, s]); c.num(5, sol[t], sol[s] / (1 - sol[s]))
# 6
sol = solve(list(k * (u + v + w) / 3 - (u + s * (v - u) + r * (w / 3 - u))), [k, s, r]); c.num(6, sol[k], sol[k] / (1 - sol[k]))
# 7
d = g["C1"]
k1 = solve(list(k * d - (g["B"] + s * (g["D"] - g["B"]) + r * (g["A1"] - g["B"]))), [k, s, r])[k]
k2 = solve(list(k * d - (g["C"] + s * (g["B1"] - g["C"]) + r * (g["D1"] - g["C"]))), [k, s, r])[k]
NE = (g["D1"] + s * u) - (g["C"] + w / 2)
n = (g["D"] - g["B"]).cross(g["A1"] - g["B"])
c.num(7, k1, k2 - k1, solve(NE.dot(n), s)[0])
c.ok("7 N not in plane", (g["C"] + w / 2 - g["B"]).dot(n) != 0)
# 8
c.num(8, 12 * sp.cos(pi / 3), sqrt(9 + 2 * 6 + 16))
# 9
A, B, C = V(1, 2, 0), V(3, 1, 2), V(2, 4, 1); c.num(9, (B - A).dot(C - A), ang(B - A, C - A))
# 10
c.num(10, [x for x in solve(V(m, 2, -1).dot(V(m, -3, m)), m) if x > 0][0])
# 11 concrete regular tetrahedron, edge 6
S, A, B, C = V(0, 0, 0), V(6, 0, 0), V(3, 3 * sqrt(3), 0), V(3, sqrt(3), 2 * sqrt(6))
assert all(sp.simplify((x - y).norm()) == 6 for x, y in [(S, A), (S, B), (S, C), (A, B), (A, C), (B, C)])
SM = (A + B) / 2; c.num(11, sp.simplify((B - A).dot(C)), SM.norm(), ang(SM, C))
# 12
A1, B, D, E = V(0, 0, 4), V(2, 0, 0), V(0, 2, 0), V(2, 2, 4 * t)
roots = sp.solveset((E - A1).dot(E - B), t, sp.S.Reals); assert (E - A1).dot(D - B) == 0
c.num(12, list(roots)[0]); assert len(roots) == 1
# 13
A, B, D, S, C = V(0, 0, 0), V(4, 0, 0), V(0, 2, 0), V(0, 0, 4), V(4, 2, 0)
e = solve((S + t * (B - S)).dot(B - S), t)[0]; f = solve((S + t * (D - S)).dot(D - S), t)[0]
E, F = S + e * (B - S), S + f * (D - S)
c.num(13, e, f, None, ang(E, F)); c.open(13, 2, (C - S).dot(E) == 0, (C - S).dot(F) == 0, E.cross(F).norm() != 0)
# 14
A, B = V(1, -2, 3), V(4, 0, 1); sol = solve(list(A + t * (B - A) - V(10, 4, k)), [t, k]); c.num(14, sol[k])
# 15
c.num(15, -V(2, -1, 3).dot(V(1, 4, -2)))
# 16
A, B, C = V(1, 0, 2), V(3, 1, 0), V(0, 2, 3)
c.choice(16, 0, [all(p.dot(V(*n)) + d == 0 for p in (A, B, C)) for n, d in [((1, 0, 1), -3), ((1, 0, -1), 1), ((1, 1, 1), -3), ((2, 1, -2), 2)]])
n = (B - A).cross(C - A); c.num(16, None, solve((V(4, 5, k) - A).dot(n), k)[0])
# 17
X = V(1, 2, -1) + t * V(2, -1, 3); t0 = solve(sum(X) - 10, t)[0]; c.num(17, t0, X.subs(t, t0)[2])
# 18
n = V(1, 2, 0).cross(V(0, 1, -1)); n = n * 2 / n[0]; d = -n.dot(V(1, 0, 1))
c.num(18, d, solve(n.dot(V(3, k, 0)) + d, k)[0]); c.ok("18 parallel", n.dot(V(1, 1, 1)) == 0 and n == V(2, -1, -1))
# 19
A, B, C, n = V(6, 0, 0), V(0, 6, 0), V(0, 0, 12), V(2, 2, 1); O = V(0, 0, 0)
vol = lambda p, a, b, e: abs((a - p).dot((b - p).cross(e - p))) / 6
H = n * R(12, 9); assert H.dot(n) == 12
area = (B - A).cross(C - A).norm() / 2
c.num(19, vol(O, A, B, C), H[0], area, [x for x in solve(vol(V(0, 0, k), A, B, C) - 24, k) if 0 <= x <= 12][0])
# 20
P, d1 = V(1, 2, 3), V(1, -1, 2)
def rel(P, d, Q, e):  # parallel, coincide, intersect, skew
    par = d.cross(e).norm() == 0
    if par: on = d.cross(Q - P).norm() == 0; return [not on, on, False, False]
    x = (Q - P).dot(d.cross(e)) == 0; return [False, False, x, not x]
c.choice(20, 0, rel(P, d1, V(3, 0, 7), V(-2, 2, -4))); c.choice(20, 1, rel(P, d1, V(2, 2, 2), V(1, 1, -1)))
# 21
X, Y = V(1, 0, 2) + t * V(2, 1, -1), V(3, 4, 0) + s * V(1, -1, 0); sol = solve(list(X - Y), [t, s])
c.num(21, X.subs(sol)[0], aang(V(2, 1, -1), V(1, -1, 0)))
# 22
c.num(22, sang(V(2, 1, 2), V(1, 2, 2)))
# 23
c.num(23, [x for x in solve(4 - 2 * (1 + k**2), k) if x > 0][0]); c.close("23 angle", aang(V(1, 1, 0), V(1, 0, 1)), 60)
# 24
n1, n2 = V(1, 1, 1), V(2, -1, 1); d = n1.cross(n2); d = d * 2 / d[0]
x, y, z = symbols("x y z"); p = solve([x + y - 6, 2 * x - y - 3], [x, y]); T = solve([x + z - 6, 2 * x + z - 3], [x, z])
c.num(24, d[2], p[x], T[z]); c.ok("24 dir", d == V(2, 1, -3))
# 25
n = V(3, -2, 1); k0 = solve(V(1, k, 1).dot(n), k)[0]; val = lambda mm: V(1, mm, 4).dot(n) - 5
c.num(25, k0, solve(val(m), m)[0]); c.choice(25, 2, [val(3) == 0, val(3) != 0, False, False])
# 26
h = 4 * sp.tan(pi / 4); A, B, C, A1, B1, C1 = V(0, 0, 0), V(4, 0, 0), V(0, 3, 0), V(0, 0, h), V(4, 0, h), V(0, 3, h)
n = (B - A1).cross(C - A1); n = n * 3 / n[0]; n2 = B1.cross(C1); dl = n.cross(n2)
c.num(26, h, aang(B - A1, C1), n[1], aang(n, n2), solve([n.dot(V(x, 0, z)) - 12, n2.dot(V(x, 0, z))], [x, z])[z])
c.ok("26 line parallel BC", dl.cross(C - B).norm() == 0 and n == V(3, 4, 3)); c.ok("26 base", n.dot(B) == 12)
# 27
n = V(2, -2, 1); c.num(27, dist(V(1, 2, 3), n, 8), dist(V(0, 0, -14), n, 8))
# 28
pl = lambda P, A, d: (P - A).cross(d).norm() / d.norm()
P, A, d = V(5, 2, 2), V(1, 2, 0), V(1, 1, 1); c.num(28, (P - A).dot(d) / d.dot(d), pl(P, A, d))
# 29
c.num(29, pl(V(4, 3, 5), V(1, 0, 2), V(2, -1, 2)))
# 30
a, b = V(1, 2, 0), V(1, 0, -1); n = a.cross(b); n = n * 2 / n[0]; P, Q = V(1, 0, 1), V(3, -2, 4)
c.num(30, -n.dot(P), abs((Q - P).dot(n)) / n.norm()); c.ok("30 n", n == V(2, -1, 2))
# 31
n = V(1, 2, 2); c.open(31, 0, V(2, 1, -2).dot(n) == 0); c.num(31, None, [x for x in solve(abs(n.dot(V(1, k, 0)) - 3) - 12, k) if x > 0][0])
# 32
A, B, D, A1 = V(0, 0, 0), V(4, 0, 0), V(0, 4, 0), V(0, 0, 2); C, B1, C1 = B + D, B + A1, B + D + A1
n = (D - B).cross(C - B1); n = n / n[0]; d = -n.dot(B)
c.num(32, n[2], abs((C - B).dot(n)) / n.norm(), sang(C1, n), vol(C1, A1, B, D)); c.ok("32", n == V(1, 1, 2) and d == -4 and n.dot(A1) + d == 0)
# 33
n, P, A = V(1, -2, 2), V(3, -6, 6), V(9, 0, 0); H = P - n * (n.dot(P) - 9) / 9; Q = 2 * H - P
c.num(33, dist(P, n, -9), H[1], Q[2], sang(A - P, n), (P - A).cross(Q - A).norm() / 2); c.ok("33 A in plane", n.dot(A) == 9)

c.done()
