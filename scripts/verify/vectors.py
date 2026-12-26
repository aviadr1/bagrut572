"""Recomputes every vectors answer from the problem data. Run: uv run --with sympy python scripts/verify/vectors.py"""
import sys; sys.dont_write_bytecode = True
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

# ---------- numbers in the lessons ----------
c.ok("L1.1", g["D"] - g["B1"] == -w - u + v and g["A1"] - g["C"] == -v - u + w)
c.ok("L1.2", (v + w) / 2 - u / 4 == V(R(-1, 4), R(1, 2), R(1, 2)))
D, E = u + w / 2, v + w / 3
sol = solve(list(x * u - (w + s * (D - w) + r * (E - w))), [x, s, r]); c.ok("L1.4", sol[x] == 2 and sol[r] == 0)
c.close("L2.1", 25 + 4 * 5 * 2 * sp.cos(2 * pi / 3) + 16, 21)
A, B, C = V(0, 1, 2), V(2, 3, 3), V(1, 1, 0); c.ok("L2.2", (B - A).dot(C - A) == 0)
G = M([[16, 8, 8], [8, 16, 0], [8, 0, 16]]); ip = lambda a, b: (a.T * G * b)[0]
SM, AM = (v + w) / 2, (v + w) / 2 - u; c.ok("L2.4", ip(AM, SM) == 0 and ip(AM, w - v) == 0 and ip(AM, AM) == 8)
A, B, C = V(2, 1, -1), V(5, -1, 3), V(-1, 3, -5); c.ok("L3.1", A - (B - A) == C)
A, B, C = V(1, 1, 0), V(2, 0, 3), V(0, 3, 1); n = V(7, 4, -1); c.ok("L3.2", all(n.dot(p) == 11 for p in (A, B, C)))
c.ok("L3 param", all(p.dot(V(1, 2, -1)) == e for p, e in [(V(0, 0, 3), -3), (V(1, 0, 1), 0), (V(0, 1, 2), 0)]))
c.ok("L3.3", V(3, 0, 1) + V(1, 2, -2) == V(4, 2, -1) and V(4, 2, -1).dot(V(1, 3, 1)) == 9)
A, B, C, D, S = V(0, 0, 0), V(4, 0, 0), V(4, 6, 0), V(0, 6, 0), V(2, 0, 4); Mm, N = (S + C) / 2, (S + B) / 2
c.ok("L3.4 coplanar", N.dot(D.cross(Mm)) == 0 and Mm == V(3, 3, 2))
c.close("L3.4 area", N.cross(Mm).norm() / 2 + Mm.cross(D).norm() / 2, 9 * sp.sqrt(13) / 2)
c.ok("L4.1", V(1, 1, 0) + 2 * V(1, 2, 1) == V(4, 1, 3) + V(-1, 4, -1) == V(3, 5, 2)); c.close("L4.1 angle", aang(V(1, 2, 1), V(-1, 4, -1)), 54.7, .05)
c.ok("L4.2", V(1, -1, -1).dot(V(2, -1, 3)) == 0 and V(2, 1, 2).dot(V(2, -1, 3)) == 9)
n1, n2 = V(1, -1, 2), V(2, 1, 1); d = V(1, -1, -1); P = V(2, 1, 0)
c.ok("L4.3", d.dot(n1) == d.dot(n2) == 0 and P.dot(n1) == 1 and P.dot(n2) == 5); c.close("L4.3 angle", aang(n1, n2), 60)
B, C, D, S = V(2, -2, 0), V(2, 2, 0), V(-2, 2, 0), V(0, 0, 4)
c.close("L4.4a", sang(C - S, V(0, 0, 1)), 54.7, .05); c.close("L4.4b", aang((B - S).cross(C - S), (C - S).cross(D - S)), 78.5, .05)
c.close("L5.1", dist(V(4, 1, -1), V(1, -2, 2), 6), 2); H = V(R(10, 3), R(7, 3), R(-7, 3)); c.ok("L5 foot", H.dot(V(1, -2, 2)) == -6 and (H - V(4, 1, -1)).cross(V(1, -2, 2)).norm() == 0)
c.close("L5.2", pl(V(4, -1, 4), V(1, 0, 2), V(2, 1, 0)), 3)
a, b = V(1, 1, 0), V(1, 0, -2); n = a.cross(b); P, Q = V(0, 1, 2), V(4, 0, 1)
c.close("L5.3", abs((Q - P).dot(n)) / n.norm(), 3); c.ok("L5.3 KL", (Q - b) - (P + a) == V(2, -2, 1))
A, B, C, D, S = V(0, 0, 0), V(4, 0, 0), V(4, 3, 0), V(0, 3, 0), V(0, 0, 4); n = (B - A).cross(D - S)
c.close("L5.4a", abs((S - A).dot(n)) / n.norm(), 2.4); n = (C - S).cross(D - S); c.close("L5.4b", abs((S - A).dot(n)) / n.norm(), 2.4)
c.close("L5.4c", pl(B, S, C - S), 12 * sp.sqrt(2) / sp.sqrt(41)); K = V(0, R(48, 25), R(36, 25)); c.ok("L5.4 K", K.dot(D - S) == 0 and (K - S).cross(D - S).norm() == 0)
# ========== lesson 1 units ==========
F_ = lambda expr, *var: solve(list(expr), list(var), dict=True)[0]
def cut(P0, d, K, L, N):
    """Parameter k where P0 + k d meets the plane K L N."""
    return solve((P0 + k * d - K).dot((L - K).cross(N - K)), k)[0]
O3 = sp.zeros(3, 1); vv, ww = v, w; Cc = lambda a, b, l: a + l * (b - a)  # point at fraction l of segment ab
par = lambda a, b: a.cross(b).norm() == 0
# 11
B_, C_, D_ = V(2, 5, 1), V(7, 1, 3), V(4, 4, 9); A_ = V(1, 1, 1)
c.choice(1101, 0, [(B_ - A_) + (C_ - B_) - (C_ - D_) == o for o in (C_ - A_, D_ - A_, A_ - D_, D_ - B_)])
c.num(1102, (3 * (2 * u - v) - 2 * (u - 4 * v))[1])
hx = [V(sp.cos(i * pi / 3), sp.sin(i * pi / 3), 0) for i in range(6)]; hu, hv, AE = hx[1] - hx[0], hx[2] - hx[1], hx[4] - hx[0]
c.choice(1103, 0, [sp.simplify(AE - o) == O3 for o in (hu + hv, 2 * hv + hu, 2 * hv - hu, hv - 2 * hu)])
c.choice(1104, 0, [2 * (x_ - u) == x_ + v for x_ in (2 * u + v, u + v, 2 * u - v, v - 2 * u)])
c.num(1105, (-v - u)[0])
c.choice(1151, 0, [A_ - B_ == o for o in (A_ + B_, B_ - A_, -A_ - B_, A_ - B_)])
c.choice(1152, 0, [(B_ - A_) - (C_ - A_) == o for o in (B_ - C_, C_ - B_, B_ - A_, A_ - C_)])  # M=A_, N=B_, K=C_
c.choice(1153, 0, [d_ != u for d_ in (g["C"] - g["D"], g["B1"] - g["A1"], g["D1"] - g["C1"], g["C1"] - g["D1"])])
c.num(1154, (5 * u - 2 * (u - 3 * v))[0])
# 12: prism / pyramid with A at the origin
pr = dict(A=O3, B=u, C=v, A1=w, B1=u + w, C1=v + w)
c.choice(1201, 0, [pr["C1"] - pr["B"] == o for o in (u + v + w, -u + v + w, u - v + w, v + w)])
c.choice(1202, 0, [u + v - w == o for o in (u + v + w, u - w, w - u - v, u + v - w)])
c.num(1203, (pr["B1"] - pr["C"] + pr["A"] - pr["C1"])[1])
c.num(1204, F_(g["C1"] - k * (g["C"] + g["B1"] + g["D1"]), k)[k])
c.choice(1251, 0, [g["B1"] - g["C"] == o for o in (w - v, v + w, u + w, v - w)])
c.choice(1252, 0, [pr["C"] - pr["A1"] == o for o in (v + w, w - v, v - w, v - u)])
c.choice(1253, 0, [u - w == o for o in (w - u, u - w, u + w, v - u)])
c.num(1254, (g["B1"] - g["D"])[1])
# 13
c.num(1301, R(3, 4)); c.num(1302, (Cc(g["C"], g["C1"], R(2, 3)) - g["A1"])[2])
MN = u / 4 - (v + w) / 2; c.choice(1303, 0, [MN == o for o in (u / 3 - v / 2 - w / 2, u / 4 - v / 2 - w / 2, u / 4 + v / 2 - w / 2, -u / 4 + v / 2 + w / 2)])
c.num(1304, (R(3, 4) * (u + v + w) / 3)[0])
rat = lambda A, B, P: (P - A).norm() / (B - P).norm()
c.num(1305, rat(A_, B_, (2 * A_ + 5 * B_) / 7)); c.num(1351, 2 / R(7))
c.choice(1352, 0, [Cc(u, v, R(1, 2)) == o for o in (u + v, v / 2 - u / 2, u + v / 2, u / 2 + v / 2)])
c.num(1353, rat(A_, B_, R(3, 4) * A_ + B_ / 4)); c.num(1354, (B_ + (B_ - A_) / 2 - A_).norm() / (B_ - A_).norm())
# 14
c.num(1401, solve((2 * u - 3 * v).cross(-4 * u + m * v)[2], m)[0])
c.num(1402, solve((2 * u - 2 * v).cross(4 * u + k * v - u - v)[2], k)[0])
G1, G2 = (u + v) / 3, (u + w) / 3; assert par(G2 - G1, w - v); c.num(1403, (G2 - G1).norm() / (w - v).norm())
c.choice(1451, 0, [par(2 * u - 4 * v, o) for o in (u + 2 * v, 4 * u - 2 * v, -u + 2 * v, 2 * u - 3 * v)])
c.num(1452, 3 + 1); c.num(1453, solve((u - 2 * v + 3 * w).cross(k * u + 4 * v - 6 * w)[2], k)[0])
c.choice(1454, 0, [True, False, False, False])  # counterexamples: isosceles triangle; any translate; any triangle
c.open(1404, 0, (u + v) / 2 - u / 2 == (v + w) / 2 - w / 2 == v / 2)
# 15
sol = F_(V(m + 1 - 3, 2 * r - m), m, r); c.num(1501, sol[r])
sol = F_(Cc(v, R(3, 4) * u, t) - Cc(u, v / 2, s), t, s); c.num(1502, sol[t], sol[s])
c.num(1503, F_(t * (u / 2 + v) - Cc(v, u + v / 2, s), t, s)[t])
c.num(1504, F_(t * g["C1"] - Cc(g["A1"], g["C"] * R(2, 3), s), t, s)[t])
c.num(1551, solve(2 * m - 1 - 5, m)[0]); c.choice(1552, 0, [False, True, False, False])
c.choice(1553, 0, [sp.expand(Cc(u, v, s) - o) == O3 for o in (s * u + s * v, s * u + (1 - s) * v, (1 - s) * u + s * v, u + s * v)])
c.num(1554, F_(t * u + t / 2 * v - Cc(u, v, s), t, s)[t])
# 16
c.num(1601, cut(O3, (g["B"] + g["C1"]) / 2, g["A1"], g["B"], g["D"]))
Lp, Mp = w / 3, (pr["B"] + pr["C1"]) / 2; c.num(1602, cut(Lp, Mp - Lp, O3, pr["B1"], pr["C1"]))
c.num(1603, cut(w, u + v - w, O3, (u + w) / 2, (v + w) / 2)); c.num(1604, cut(g["D"], w, u / 2, g["C"], g["A1"]))
K, L, Mm, N = u / 2, u + v / 2, u + v + w / 2, v + w + t * u; c.num(1605, solve((N - K).dot((L - K).cross(Mm - K)), t)[0])
pl_ = lambda P: sp.expand((P - u).dot((v - u).cross(w - u)))  # S origin, plane ABC
c.choice(1651, 0, [pl_(P) == 0 and rk for P, rk in ((s * (v - u) + r * (w - u), True), (u + s * (v - u) + r * (w - u), True), (u + s * (v - u), False), (s * u + r * v, True))])
c.num(1652, solve(pl_(u / 2 + v / 3 + k * w), k)[0]); c.num(1653, solve(pl_(k * (u + v + 2 * w)), k)[0])
# 17
N = u + w / 3; d = N - pr["C1"]; F1 = pr["C1"] + cut(pr["C1"], d, O3, u, v) * d; G_ = w + cut(w, N - w, O3, u, v) * (N - w)
assert par(F1 - v, u - v) and par(G_, u) and par(G_ - F1, v)
c.num(1701, d[2], (F1 - v).norm() / (u - v).norm(), G_.norm() / u.norm(), (G_ - F1).norm() / v.norm())
Mm = (u + v + w) / 2; n = Mm.cross(v - u); kk = solve((w + k * (u - w)).dot(n), k)[0]; kl = solve((w + k * (v - w)).dot(n), k)[0]
K, L = Cc(w, u, kk), Cc(w, v, kl); assert par(L - K, v - u)
c.num(1702, Mm[0], kk, (L - K).norm() / (v - u).norm(), F_(t * Mm - Cc(K, L, s), t, s)[t])
T_ = (R(2, 3) * u + (v + w) / 2) / 2; kq = solve(pl_(k * T_), k)[0]; Q_ = kq * T_; Mb = (v + w) / 2; assert par(Q_ - u, Mb - u)
c.num(1703, T_[0], kq, (Q_ - u).norm() / (Mb - Q_).norm())
c.choice(1751, 0, [g["A1"] + u / 2 - g["D"] == o for o in (u / 2 - v + w, u / 2 + v + w, u - v + w, -u / 2 + v - w)])
c.num(1752, solve((R(2, 7) * (u + v) + m * w).cross(u + v + w)[0], m)[0])
c.num(1753, cut(O3, (u + v + w) / 3, u / 2, v / 2, w / 2))
c.num(1606, solve((u + t * v - (v + w / 3)).dot((v - u).cross(w - u)), t)[0])
# worked examples
c.ok("U16 parallel", (u + w + v / 2) - u / 2 == (u + v) / 2 + w and sp.Matrix.hstack(u, u + v, w).det() != 0)
c.ok("U16 coplanar", (u + v + w) - u / 2 == 2 * ((u + v / 2) - u / 2) + (w - u / 2))
c.ok("U11 eq", 3 * ((2 * u - v) - u) == (2 * u - v) + u - 2 * v)
c.ok("U13 ratio", rat(A_, B_, R(3, 8) * A_ + R(5, 8) * B_) == R(5, 3)); c.ok("U14 P", Cc(w, (u + v) / 2, R(2, 3)) == (u + v + w) / 3)
c.ok("U14 m", par(2 * u - v + 3 * w, -6 * u + 3 * v - 9 * w)); c.ok("U12 S", u + (w - v) == u - v + w)
sol = F_(Cc(u, R(2, 3) * v, t) - Cc(v, u / 2, s), t, s); c.ok("U15 ex1", sol[t] == R(3, 4) and sol[s] == R(1, 2))
sol = F_(t * (u + v) / 2 - Cc(u, v / 2, s), t, s); c.ok("U15 medians", sol[t] == sol[s] == R(2, 3))
c.ok("U17 MN", (w + v / 2) - (u + v) / 2 == -u / 2 + w); c.ok("U17 T", cut(w, (u + v) / 2 - w, O3, u, w + v / 2) == R(1, 2))
sol = F_(t * (u + v / 2) - Cc(u, v, s), t, s); c.ok("U15 opening", sol[t] == R(2, 3) and sol[s] == R(1, 3))
c.ok("U13 opening", Cc(u, v, R(2, 5)) == R(3, 5) * u + R(2, 5) * v); c.ok("U14 opening", 3 * u + 6 * v == R(3, 2) * (2 * u + 4 * v))
# ========== end 1 ==========
# ========== lesson 2 units ==========
rad_ = lambda d: sp.Integer(d) * pi / 180
class Gr:
    """Inner products of u, v, w from lengths and pairwise angles in degrees."""
    def __init__(s_, a, b, c_, uv=90, uw=90, vw=90):
        s_.G = M([[a * a, a * b * sp.cos(rad_(uv)), a * c_ * sp.cos(rad_(uw))], [a * b * sp.cos(rad_(uv)), b * b, b * c_ * sp.cos(rad_(vw))], [a * c_ * sp.cos(rad_(uw)), b * c_ * sp.cos(rad_(vw)), c_ * c_]])
    def ip(s_, x, y): return sp.expand((x.T * s_.G * y)[0])
    def len(s_, x): return sp.sqrt(sp.simplify(s_.ip(x, x)))
    def ang(s_, x, y): return deg(acos(s_.ip(x, y) / s_.len(x) / s_.len(y)))
    def vol(s_, x, y, z): return sp.sqrt(sp.simplify(s_.G.det())) * abs(M.hstack(x, y, z).det()) / 6
# 21
c.num(2101, Gr(5, 6, 1, 120).ip(u, v)); c.num(2102, deg(acos(-6 * sqrt(3) / 12)))
A_, B_, C_ = V(0, 0, 0), V(6, 0, 0), V(3, 3 * sqrt(3), 0); c.num(2103, (B_ - A_).dot(C_ - B_))
c.num(2104, V(3, 4, 0).dot(V(3, 0, 0))); c.num(2105, deg(acos(R(9 - 4, 10)))); c.num(2151, Gr(2, 7, 1, 60).ip(u, v))
c.choice(2152, 0, [False, False, True, False]); c.num(2153, deg(acos(4 * sqrt(2) / 8))); c.num(2154, -10)
# 22
G = Gr(2, 3, 1, 60); c.num(2201, G.len(2 * u - v)); c.num(2202, Gr(2, 3, 6).len(-u + v + w)); c.num(2203, Gr(2, 2, 2, 60, 60, 90).len((u + v + w) / 3))
c.num(2204, deg(acos(R(4 + 25 - 19, 2) / 10))); c.num(2251, sqrt(49)); c.num(2252, sqrt(1 + 4 + 4)); c.num(2253, Gr(6, 8, 1).len(u - v))
a_, b_, q_ = symbols("a_ b_ q_"); sq = M([1, -3]).T * M([[a_, q_], [q_, b_]]) * M([1, -3])
c.choice(2254, 0, [sp.expand(sq[0] - o) == 0 for o in (a_ - 9 * b_, a_ - 6 * q_ + 9 * b_, a_ - 3 * q_ + 9 * b_, a_ - 6 * q_ + 3 * b_)])
# 23
c.num(2301, solve(Gr(4, 2, 1, 60).ip(u + k * v, u), k)[0]); a, h = symbols("a h", positive=True)
c.open(2302, 0, Gr(a, a, h).ip(u + v + w, v - u) == 0)
c.choice(2303, 0, [False, sp.expand(M([1, 1]).T * M([[a_, q_], [q_, b_]]) * M([1, -1]))[0] == a_ - b_, False, False])
c.num(2304, min(solve(Gr(2, 5, 1).ip(u - k * v, u + (1 - k) * v), k))); c.num(2351, solve(2 + 4 * k, k)[0])
c.choice(2352, 0, [False, False, False, True]); c.num(2353, Gr(3, 3, 3).ip(u + w, u + v))
# 24
A_, B_, C_, S_ = V(0, 0, 0), V(a, 0, 0), V(a, m, 0), V(0, 0, h); c.open(2401, 0, (C_ - B_).dot(S_) == 0, (C_ - B_).dot(B_) == 0)
G = Gr(2, 2, 4); assert G.ip(u + v + k * w, v - u) == 0; c.num(2402, solve(G.ip(u + v + k * w, w - u), k)[0])
G = Gr(3, 2, 4); BK = v + (k - 1) * w; assert G.ip(BK, u) == 0; c.num(2403, solve(G.ip(BK, v + w), k)[0])
G = M([[a * a, q_, 0], [q_, a * a, 0], [0, 0, h * h]]); f = lambda x, y: sp.expand((x.T * G * y)[0]); c.open(2404, 0, f((u + v) / 2, v - u) == 0, f((u + v) / 2, w) == 0)
c.choice(2451, 0, [True, False, False, False]); c.choice(2452, 0, [False, False, False, True])
c.num(2453, solve(Gr(2, 1, 1).ip(u + k * v, v - u), k)[0])
# 25
c.num(2501, solve(Gr(4, 6, 1, 60).ip(t * u - v, u), t)[0]); c.num(2502, solve(Gr(3, 4, 1).ip(t * (u + v) - u, u + v), t)[0])
def foot(G, s_):
    """x, y, z of the foot from the apex S to plane ABC in the basis SA, SB, SC."""
    X_, Y_, Z_ = symbols("X_ Y_ Z_"); H = V(X_, Y_, Z_); sol = solve([G.ip(H, v - u), G.ip(H, w - u), X_ + Y_ + Z_ - 1], [X_, Y_, Z_]); return H.subs(sol)
c.num(2503, foot(Gr(1, 2, 2), 0)[0]); G = Gr(6, 6, 6, 60, 60, 60); H = foot(G, 0); assert H[0] == H[1] == H[2]; c.num(2504, G.len(H))
c.num(2551, R(3, 4)); c.choice(2552, 0, [False, True, False, False]); c.num(2553, solve(Gr(3, 4, 1).ip(u + t * (v - u), v - u), t)[0])
# 26
G = lambda h: Gr(2, 2, h, 60); h0 = [x for x in solve(G(h).ip(u + w, v - u + w), h) if x > 0][0]; G = G(h0)
c.num(2601, h0, G.len(v / 2 - u - w), None, G.ang(u + w, v)); c.open(2601, 2, G.ip(u + w, u / 2 - v) == 0, G.ip(u + w, w - v) == 0)
G = Gr(2, 2, 3, 90, 60, 60); x, y = symbols("x y"); sol = solve([G.ip(x * u + y * v - w, u), G.ip(x * u + y * v - w, v)], [x, y])
c.num(2602, G.len(w - u), G.ang((u + v) / 2, w), sol[x], G.vol(u, v, w))
G = Gr(4, 4, h, 60); h0 = solve(4 * G.ip(u - w, v - w) - 3 * G.ip(u - w, u - w), h)[0]; assert G.ip(u - w, u - w) == G.ip(v - w, v - w)
c.num(2603, G.len(u + v), None, h0, solve(Gr(4, 4, h0, 60).ip(w + t * (u + v - w), u + v - w), t)[0]); c.open(2603, 1, G.ip(v - u, u + v) == 0, G.ip(v - u, w) == 0)
c.num(2651, Gr(1, 2, 2).len(u + v + w)); c.num(2652, Gr(1, 1, 1).ang(u + v, u + w)); c.num(2653, 5 + 9)
# worked examples
G = Gr(4, 2, 2, 60, 60, 90); c.close("U22 AM", G.len((v + w) / 2 - u), sqrt(10)); c.ok("U24 k", Gr(1, 1, 2).ip(4 * u + 4 * v + w, w - u) == 0)
G = Gr(4, 4, 4, 60, 60, 90); c.ok("U24 AM", G.ip((v + w) / 2 - u, v) == G.ip((v + w) / 2 - u, w) == 0); c.ok("U25 foot", foot(Gr(2, 2, 1), 0) == V(R(1, 6), R(1, 6), R(2, 3)))
c.ok("U25 t", solve(Gr(5, 4, 1, 60).ip(t * u - v, u), t)[0] == R(2, 5))
G = Gr(6, 4, 4, 60, 60, 90); H = R(3, 4) * (v + w); c.ok("U26", G.ip(H - u, v) == G.ip(H - u, w) == 0 and G.len((v + w) / 2) == 2 * sqrt(2) and G.len(H - u) == 3 * sqrt(2)); c.close("U26 angle", G.ang(u, v + w), 45); c.close("U26 V", G.vol(u, v, w), 8 * sqrt(2))
A_ = V(3, 3, 3 * sqrt(2)); c.ok("U26 figure", A_.norm() == 6 and A_.dot(V(4, 0, 0)) == 12)
c.ok("U21 opening", Gr(5, 4, 1, 60).ip(u, v) == 10 and Gr(5, 4, 1, 120).ip(u, v) == -10)
c.ok("U22 opening", [Gr(3, 4, 1, d).ip(u + v, u + v) for d in (60, 90, 120)] == [37, 25, 13])
G = Gr(5, 4, 1, 60); c.ok("U25 opening", G.ip(-v, u) == -10 and G.ip(u - v, u) == 15)
G = Gr(6, 8, 1, 60); c.ok("U25 ex1", G.ip(R(2, 3) * u - v, u) == 0 and G.len(R(2, 3) * u - v) == 4 * sqrt(3))
# ========== end 2 ==========
# ========== lesson 3 units ==========
P3 = lambda A, B, C: (B - A).cross(C - A)
def scaled(n, i, val): return n * R(val) / n[i]
def plane(n, P, i, val):
    """a, b, c, d scaled so that entry i equals val."""
    n = scaled(n, i, val); return list(n) + [-n.dot(P)]
# 31
c.num(3101, (V(5, 1, -3) - V(2, -1, 3)).norm()); c.num(3102, (V(1, 0, 2) + V(4, 4, 0) - V(3, 1, 1))[1]); c.num(3103, Cc(V(1, 4, -2), V(7, 1, 4), R(2, 3))[0])
c.choice(3151, 0, [V(1, 2, 4) - V(3, 0, -1) == V(*o) for o in ((4, 2, 3), (-2, 2, 5), (2, -2, -5), (-2, 2, 3))])
c.num(3152, V(1, 2, -1).dot(V(3, 0, 4))); c.num(3153, V(2, -3, 6).norm()); c.num(3154, solve(V(m, 1, 2).dot(V(2, -4, 1)), m)[0])
# 32
sol = F_(V(2, 1, 0) + t * V(1, -2, 3) - V(5, -5, k), t, k); c.num(3201, sol[k])
c.num(3202, F_(V(1, 1, 2) + t * V(2, -3, 4) - V(m, r, 10), t, m, r)[m]); c.num(3203, F_(Cc(V(3, 1, 4), V(5, 0, 2), t) - V(m, r, 0), t, m, r)[m])
c.num(3204, [(V(1, 0, 2) + e * V(2, -1, 2))[0] for e in solve((t * V(2, -1, 2)).dot(t * V(2, -1, 2)) - 36, t) if 1 + 2 * e > 0][0])
c.choice(3251, 0, [par(V(-1, 2, 0), V(*o)) for o in ((4, 0, 1), (3, 2, 1), (2, -4, 0), (-1, 2, 1))])
c.choice(3252, 0, [rel(V(1, 2, 3), V(1, -2, 1), V(*p_), V(*d_))[1] for p_, d_ in (((2, 0, 4), (-2, 4, -2)), ((2, 0, 3), (1, -2, 1)), ((1, 2, 3), (1, 2, 1)), ((1, -2, 1), (1, 2, 3)))])
c.num(3253, F_(Cc(V(1, 3, 2), V(4, 3, 0), t) - V(10, 3, k), t, k)[k]); c.num(3254, solve(V(1, -1, -3).cross(V(k, 2, 6)), k)[k])
# 33
Pl = V(1, 0, 2) + s * V(1, 1, 0) + t * V(0, 1, 3); c.num(3301, Pl.subs({s: 2, t: -1})[2]); c.num(3302, F_(Pl - V(4, 4, k), s, t, k)[k])
tri = [V(1, 0, 0), V(2, 1, 0), V(1, 3, 2)]
inpl = lambda p_, a_, b_, pts: a_.cross(b_).norm() != 0 and all((q_ - p_).dot(a_.cross(b_)) == 0 for q_ in pts)
c.choice(3303, 0, [inpl(V(*o[0]), V(*o[1]), V(*o[2]), tri) for o in (((1, 0, 0), (2, 1, 0), (1, 3, 2)), ((1, 1, 0), (1, 0, 0), (0, 3, 2)), ((1, 0, 0), (1, 1, 0), (2, 2, 0)), ((1, 0, 0), (1, 1, 0), (0, 3, 2)))])
c.num(3304, solve((V(5, 5, k) - V(0, 1, 1)).dot(P3(V(0, 1, 1), V(2, 1, 0), V(1, 3, 1))), k)[0])
c.choice(3351, 0, [par(V(*a_), V(*b_)) for a_, b_ in (((1, 0, 0), (0, 1, 0)), ((1, -1, 2), (-2, 2, -4)), ((1, -1, 2), (1, -1, 0)), ((0, 1, 1), (1, 0, 1)))]); c.choice(3352, 0, [False, False, True, False])
c.num(3353, F_(V(1, 1, 0) + s * V(1, 0, 1) + t * V(0, 0, 1) - V(3, 1, 4), s, t)[t])
# 34
c.num(3401, plane(P3(V(2, 0, 0), V(0, 3, 0), V(0, 0, 6)), V(2, 0, 0), 0, 3)[1]); c.num(3402, plane(V(2, 4, 1) - V(0, 1, 2), V(1, 2, 1), 0, 2)[3])
c.num(3403, plane(P3(V(1, 1, 1), V(2, 3, 1), V(0, 2, 4)), V(1, 1, 1), 0, 2)[3])
c.choice(3451, 0, [par(V(3, 0, -2), V(*o)) for o in ((3, -2, 7), (3, 0, -2), (3, -2, 0), (0, 3, -2))]); c.num(3452, solve(3 * k - 1 + 2 - 7, k)[0]); c.num(3453, -V(2, 3, -1).dot(V(1, 1, 1)))
c.choice(3454, 0, [par(v, w), par(v, u), par(v, V(0, 1, 0)), False])
# 35
dirs = lambda n, *ds: all(n.dot(V(*d_)) == 0 for d_ in ds)
c.num(3501, solve(V(2, -1, 1).dot(V(1, 0, k)), k)[0]); c.num(3502, plane(V(1, 0, 1).cross(V(0, 2, 1)), V(2, 1, 0), 0, 2)[3])
c.choice(3503, 0, [sum(p_) == 3 and dirs(V(1, 1, 1), a_, b_) and not par(V(*a_), V(*b_)) for p_, a_, b_ in (((1, 1, 1), (1, -1, 0), (0, 1, -1)), ((1, 1, 1), (1, 1, 1), (1, -1, 0)), ((1, 1, 0), (1, -1, 0), (0, 1, -1)), ((3, 0, 0), (1, -1, 0), (-2, 2, 0)))])
c.choice(3551, 0, [dirs(V(*o), (1, 0, 2), (0, 1, -1)) for o in ((1, 1, 1), (2, 1, 1), (-2, 1, -1), (-2, 1, 1))]); c.num(3552, solve(V(1, k, 1).dot(V(2, -1, 0)), k)[0])
c.choice(3553, 0, [sp.expand(s - 3 * t + z_ - 5) == 0 for z_ in (5 + s - 3 * t, 5 - s + 3 * t, -5 - s + 3 * t, 5 - s - 3 * t)])
# 36
c.num(3601, plane(V(1, 1, 0).cross(V(0, 1, 1)), V(1, 0, 2), 0, 1)[3]); c.num(3602, plane(V(1, 2, 1).cross(V(-1, 1, 1)), V(1, 0, 0), 0, 1)[2])
c.num(3603, plane(V(-2, 4, 0).cross(V(2, 4, 4)), V(2, 0, 0), 0, 2)[2]); c.num(3604, plane(V(2, 0, 1).cross(V(0, 3, 1) - V(1, 1, 0)), V(1, 1, 0), 0, 2)[3])
c.choice(3651, 0, [True, False, False, False]); c.choice(3652, 0, [False, True, False, False]); c.num(3653, plane(V(1, 0, 1).cross(V(0, 1, 0)), O3, 0, 1)[2])
# 37
c.num(3701, V(4, 2, 4).norm()); c.num(3702, ((V(2, 2, 6) + V(4, 4, 0)) / 2).norm()); c.num(3703, plane(P3(V(4, 0, 0), V(0, 3, 0), V(0, 0, 12)), V(4, 0, 0), 0, 3)[2])
hh = sqrt(25 - 9); A_, B_, C_, up = V(0, hh, 0), V(3, 0, 0), V(-3, 0, 0), V(0, 0, 2); c.num(3704, (B_ - A_ - up).dot(C_ + up - A_))
c.num(3705, (V(6 * sp.cos(pi / 3), 6 * sp.sin(pi / 3), 3) - V(4, 0, 0)).norm())
c.choice(3751, 0, [V(3, 0, 0) + V(0, 2, 0) + V(0, 0, 5) == V(*o) for o in ((3, 0, 5), (0, 2, 5), (3, 2, 5), (3, 2, 0))]); c.num(3752, sqrt(3)); c.num(3753, 4)
# 38
A_, B_, C_, up = O3, V(2, 0, 0), V(0, 4, 0), V(0, 0, 4); M_, N_ = B_ + up / 2, C_ + V(0, 0, 1); n = P3(A_, M_, N_)
c.num(3801, scaled(n, 0, 4)[1], cut(B_, C_ - B_, A_, M_, N_), cut(up, B_, A_, M_, N_), n.norm() / 2)
A_, B_, C_, D_, S_ = V(6, 0, 0), V(0, 4, 0), V(-6, 0, 0), V(0, -4, 0), V(0, 0, 6); n = scaled(P3(S_, A_, B_), 0, 2); M_ = (S_ + C_) / 2; kk = solve((S_ + t * (D_ - S_) - M_).dot(n), t)[0]
c.num(3802, n[1], -n.dot(M_), kk, (Cc(S_, D_, kk) - M_).norm())
A_, B_ = V(2, 0, 0), V(0, 2, 0); f = P3(A_, B_, V(0, 0, k)); k0 = [x_ for x_ in solve(f.dot(f) - 144, k) if x_ > 0][0]; C_ = V(0, 0, k0); n = scaled(f.subs(k, k0), 0, 2); D_ = B_ + C_ - A_
c.num(3803, k0, n[2], (D_ - n * D_[2] / n[2])[0])
c.num(3851, plane(V(1, 1, 0).cross(V(0, 1, 1)), O3, 0, 1)[2]); c.num(3852, R(6 * 3 * 2, 6)); c.num(3853, 1 + 5 - 2)
# worked examples
c.close("U31 angle", ang(V(0, 1, 2) - V(2, 3, 3), V(1, 1, 0) - V(2, 3, 3)), 36.7, .05); c.ok("U31 D", V(1, 2, 0) + V(5, 3, 3) - V(4, 1, 2) == V(2, 4, 1))
c.ok("U32", V(2, 1, -1) + V(3, -2, 4) / 4 == V(R(11, 4), R(1, 2), 0)); c.ok("U33", V(1, 0, 2) + 2 * V(1, 1, 0) - V(0, 3, -2) == V(3, -1, 4))
c.ok("U34", V(3, 1, 4).dot(V(2, 0, -1)) == 2); c.ok("U35", dirs(V(1, -1, 2), (1, 1, 0), (0, 2, 1)) and V(1, -1, 2).dot(V(2, 0, 1)) == 4)
c.ok("U36 par", dirs(V(3, -1, -1), (1, 1, 2), (1, 3, 0)) and V(3, -1, -1).dot(V(1, 0, 1)) == 2 == V(3, -1, -1).dot(V(2, 3, 1)))
c.ok("U36 box", dirs(V(1, 1, -3), (-3, 3, 0), (3, 3, 2))); c.close("U37 BC'", (V(2, 2 * sqrt(3), 3) - V(5, 0, 0)).norm(), sqrt(30))
c.ok("U31 opening", (V(4, 6, 13) - V(1, 2, 1)).norm() == 13 and V(1, 2, 2).dot(V(3, 0, 1)) == 5)
c.ok("U33 opening", V(1, 0, 2) + 2 * V(1, 1, 0) + V(0, 3, -2) == V(3, 5, 0))
c.ok("U34 opening", V(1, 2, 2).dot(V(3, 0, 1) - V(1, 1, 1)) == 0 and V(1, 2, 2).dot(V(2, 2, 2) - V(1, 1, 1)) == 5 and V(1, 2, 2).dot(V(1, 1, 1)) == 5)
c.ok("U35 opening", all(V(1, -1, 2).dot(p_) == 4 for p_ in (V(3, 1, 1), V(2, 0, 1), V(2, 2, 2))))
B_, D_, C_ = V(5, 0, 0), V(R(7, 5), R(24, 5), 0), V(R(32, 5), R(24, 5), 0)
c.ok("U37 opening", D_.norm() == 5 and C_.norm() == 8 and (B_ - D_).norm() == 6 and B_ + D_ == C_)
# ========== end 3 ==========
# ========== lesson 4 units ==========
L_ = lambda P, d, x_: V(*P) + x_ * V(*d)
def meet(P, d, Q, e): return F_(L_(P, d, t) - L_(Q, e, s), t, s)
relp = lambda P, d, n, e: ((d.dot(n) == 0 and P.dot(n) + e == 0), (d.dot(n) == 0 and P.dot(n) + e != 0), (d.dot(n) != 0 and not par(d, n)), par(d, n))
# 41
c.num(4101, L_((0, 1, 2), (1, 1, -1), meet((0, 1, 2), (1, 1, -1), (0, 5, -4), (1, -1, 2))[t])[1])
c.choice(4102, 0, rel(V(1, 0, 0), V(2, 1, -1), V(0, 1, 2), V(-4, -2, 2))); c.num(4103, F_(L_((1, 1, 0), (1, 0, 2), t) - V(2, 0, k) - s * V(0, 1, 1), t, s, k)[k])
c.choice(4104, 0, rel(O3, V(2, R(3, 2), 4), V(2, 0, 0), V(-2, 3, 4))); c.choice(4151, 0, [False, True, False, False])
c.num(4152, F_(L_((1, 2, 3), (1, 1, 0), t) - V(3, k, 3), t, k)[k]); c.num(4153, meet((0, 0, 1), (1, 2, 0), (3, 0, 1), (0, 1, 0))[t])
q4 = rel(O3, u, u + v, w); c.choice(4154, 0, [q4[0], q4[2], q4[3], q4[1]])
# 42
c.num(4201, solve(L_((2, 1, 0), (1, 1, 1), t).dot(V(1, 2, -1)) - 8, t)[0]); c.choice(4202, 0, relp(V(1, 2, 0), V(2, -1, 3), V(1, 2, 0), -4))
c.num(4203, solve(sum(Cc(V(0, 0, 6), V(4, 0, 0), t)) - 5, t)[0]); c.choice(4251, 0, [par(V(*o), V(2, -1, 3)) for o in ((-4, 2, -6), (1, 2, 0), (2, 1, 3), (2, -1, -5))])
c.num(4252, solve(V(1, k, 2).dot(V(2, 3, -4)), k)[0]); assert V(2, -1, 0).dot(V(1, 2, 1)) == 0; c.num(4253, -4); c.choice(4254, 0, [False, False, False, True])
# 43
def rpl(p_, q_):
    a_, b_ = M(p_), M(q_); r3 = M.hstack(a_[:3, 0], b_[:3, 0]).rank(); r4 = M.hstack(a_, b_).rank()
    return [r4 == 1, r3 == 1 and r4 == 2, r3 == 2, r3 == 2 and a_[:3, 0].dot(b_[:3, 0]) == 0]
c.choice(4301, 0, rpl([2, -4, 6, -2], [-1, 2, -3, 1])); x, y, z = symbols("x y z"); c.num(4302, solve([x + y - 5, x - y + 1], [x, y])[y])
c.num(4303, solve(2 * 2 - k, k)[0]); c.ok("4303 distinct", rpl([1, 2, -1, 3], [2, 4, -2, 5])[1]); assert rpl([1, -2, 2, -1], [3, -6, 6, -3])[0]; c.num(4304, -5)
c.num(4305, max(solve(k**2 - 3 + 2, k))); c.choice(4351, 0, [False, False, True, False]); assert rpl([1, 2, 3, 0], [2, 4, 6, -1])[1]; c.num(4352, 6)
c.choice(4353, 0, [dirs(V(*o), (0, 0, 1), (1, 1, 0)) for o in ((1, 1, 0), (1, -1, 0), (0, 0, 1), (1, 1, 1))])
c.choice(4354, 0, [rpl([1, -2, 1, -3], o)[1] for o in ([1, 2, 1, -3], [2, -4, 2, -6], [2, -4, 1, -3], [2, -4, 2, -3])])
# 44
c.num(4401, aang(V(1, 0, 1), V(0, 1, 1))); c.num(4402, aang(V(1, 2, 2), V(4, 0, -3))); c.num(4403, aang(V(3, 4, 12), V(-3, 4, 0))); c.num(4404, aang(V(1, 1, 2), V(0, 2, 0)))
c.num(4451, 180 - 130); c.num(4452, aang(V(1, 1, 0), u)); c.num(4453, aang(u - w, v + w))
# 45
c.num(4501, sang(V(0, 1, 1), w)); c.num(4502, sang(V(3, 4, 12), w)); c.num(4503, sang(V(1, 0, 2), P3(V(1, 0, 0), V(0, 2, 0), V(0, 0, 2))))
c.num(4504, sang(V(sqrt(3), 1, 2), P3(O3, V(0, 2, 0), V(0, 0, 2)))); c.choice(4551, 0, [False, True, False, False]); c.num(4552, sang(V(0, 1, 1), V(1, 0, 1))); c.num(4553, 65)
# 46
c.num(4601, aang(V(1, 1, 0), u)); c.num(4602, aang(V(2, -1, 2), V(1, 2, 2))); c.num(4603, aang(P3(V(3, 0, 0), V(0, 4, 0), V(0, 0, 2)), w))
c.num(4604, aang(P3(V(2, -2, 0), V(2, 2, 0), V(0, 0, 3)), w)); c.num(4651, 70); c.num(4652, aang(u, v + w)); c.num(4653, 105)
# 47
pos = lambda expr: [x_ for x_ in solve(expr, a) if x_ > 0][0]   # positive root in the unknown length a
c.num(4701, pos(2 * a**2 - (8 + a**2))); c.close("4701", sang(V(2, 2, 2 * sqrt(2)), w), 45); c.num(4702, pos(V(3, 5, a).dot(V(-3, 5, -a))))
h0 = pos(4 * a**2 - 3 * (R(10, 4) + a**2)); c.num(4703, h0); c.close("4703", sang(V(R(1, 2), R(3, 2), -h0), w), 60)
c.num(4704, 3); c.close("4704", cos_ := sp.cos(sp.rad(aang(P3(V(0, 0, 3), V(1, -1, 0), V(1, 1, 0)), P3(V(0, 0, 3), V(1, 1, 0), V(-1, 1, 0))))), .1)
c.num(4751, 4); c.num(4752, pos(V(1, a, 0).dot(V(-4, a, 0)))); c.num(4753, 1); c.close("4753", aang(V(1, 0, 1), w), 45)
# 48
B_, C_, D_, S_ = V(2, 0, 0), V(2, 1, 0), V(0, 1, 0), V(0, 0, 2); n = scaled(P3(S_, B_, D_), 0, 1); q4 = rel(O3, (S_ + B_) / 2, S_, C_ - S_); pp = (S_ + B_).dot(C_ - S_) == 0
c.num(4801, sang(C_ - S_, w), n[1], aang(n, w), None); c.choice(4801, 3, [q4[2] and pp, q4[3] and not pp, q4[3] and pp, q4[0]])
n = scaled(V(1, 0, 1).cross(V(1, 1, -1)), 0, 1); c.num(4802, F_(L_((1, 2, 0), (1, 0, 1), t) - V(k, 1, 3) - s * V(1, 1, -1), t, s, k)[k], -n.dot(V(1, 2, 0)), sang(V(1, 0, 1), V(1, 1, -2)), scaled(n.cross(V(1, 1, -2)), 0, 5)[2])
A_, B_, C_, up = V(0, sqrt(3), 0), V(1, 0, 0), V(-1, 0, 0), V(0, 0, 3); c.close("4803 60", aang(P3(A_ + up, B_, C_), w), 60)
c.num(4803, sqrt(3) * sp.tan(pi / 3), aang(B_ + up - A_, C_ + up - B_), sang(B_ + up - A_, v))
c.choice(4851, 0, relp(V(1, 1, 0), V(1, 1, 0), V(1, -1, 1), 0)); c.num(4852, sang(w, V(1, 1, sqrt(2)))); c.num(4853, solve(V(1, k, 1).dot(V(2, -1, 4)), k)[0])
# worked examples
c.ok("U41 skew", rel(V(1, 1, 0), V(1, 2, 1), V(4, 1, 5), V(-1, 4, -1))[3]); c.ok("U43 line", dirs(V(-1, 1, 1), (1, -1, 2), (2, 1, 1)) and rpl([2, -6, -4, 6], [1, -3, -2, 3])[0])
c.close("U44 box", aang(V(3, 0, -4), V(0, 4, 4)), 55.6, .05); c.close("U45", sang(V(1, -1, 0), V(1, 0, 1)), 30)
c.close("U46", aang(P3(V(0, 0, 4), V(2, 2, 0), V(-2, 2, 0)), w), 63.4, .05); c.close("U47 prism", aang(V(2, 0, -2), V(0, 2, 2)), 60)
c.close("U47 pyr", aang(P3(V(0, 0, 3 * sqrt(3)), V(3, -3, 0), V(3, 3, 0)), w), 60)
A_, B_, C_, D_, S_ = O3, V(2, 0, 0), V(2, 4, 0), V(0, 4, 0), V(0, 0, 2); M_ = (S_ + D_) / 2; n = P3(A_, C_, M_)
c.ok("U48", rel(A_, M_, S_, C_ - S_)[3] and par(n, V(2, -1, 2)) and (B_ - S_).dot(n) == 0 and B_.dot(n) != 0); c.close("U48 angle", aang(n, w), 48.2, .05)
c.ok("U41 points", V(1, 1, 0) + 2 * V(1, 2, 1) == V(3, 5, 2) == V(4, 1, 3) + V(-1, 4, -1))
c.ok("U43 opening", all(sum(p_) == 6 and p_[0] == p_[1] for p_ in (V(2, 2, 2), V(3, 3, 0))) and V(1, 1, -2).dot(V(1, 1, 1)) == V(1, 1, -2).dot(V(1, -1, 0)) == 0)
c.close("U44 opening", acos(-1 / sqrt(2)) * 180 / pi, 135); c.close("U45 opening", asin(R(3, 5)) * 180 / pi, 36.86989764584402); c.close("U46 roof", acos(1 / sqrt(2)) * 180 / pi, 45)
c.ok("U47 opening", V(3, 4, 5).dot(V(0, 0, 1)) / V(3, 4, 5).norm() == sqrt(2) / 2)
c.ok("U47 triangle", (V(0, 0, 2) - V(2, 0, 0)).norm() == (V(2, 2, 2) - V(2, 0, 0)).norm() == (V(2, 2, 2) - V(0, 0, 2)).norm())
# ========== end 4 ==========
# ========== lesson 5 units ==========
plq = lambda p_: (V(*p_[:3]), p_[3])
dpl = lambda P, p_: dist(V(*P), *plq(p_))
ftpl = lambda P, p_: P - plq(p_)[0] * (P.dot(plq(p_)[0]) + p_[3]) / plq(p_)[0].dot(plq(p_)[0])
skew = lambda P, d_, Q, e_: abs((Q - P).dot(d_.cross(e_))) / d_.cross(e_).norm()
one = lambda sols, ok: [x_ for x_ in sols if ok(x_)][0]
# 51
c.num(5101, dpl((0, 0, 0), (2, -3, 6, -14))); c.num(5102, one(solve(abs(2 * k - 3) - 9, k), lambda x_: x_ > 0)); c.num(5103, abs(V(2, 0, 0).dot(P3(V(2, 0, 0), V(0, 2, 0), V(0, 0, 4)))) / P3(V(2, 0, 0), V(0, 2, 0), V(0, 0, 4)).norm())
c.num(5104, solve((6 - 2 * k) / 3 - k, k)[0]); c.num(5151, dpl((1, 2, 3), (0, 0, 1, 1))); c.num(5152, dpl((0, 0, 0), (4, 0, 3, -5)))
c.choice(5153, 0, [sp.simplify(dpl((1, 1, 1), (1, 2, 2, -8)) - o) == 0 for o in (sqrt(5), 1, R(13, 3), R(5, 3))]); c.num(5154, 3 * V(2, 2, 1).norm())
# 52
c.num(5201, (2 * ftpl(V(1, 0, 4), (0, 0, 1, -1)) - V(1, 0, 4))[2]); c.num(5202, ftpl(V(3, 1, 5), (1, -1, 2, -6))[2]); c.num(5203, -V(1, 2, -2).dot(V(1, 2, -2)))
c.num(5204, (2 * ftpl(V(4, 1, 2), (2, 1, -2, 4)) - V(4, 1, 2))[2]); c.choice(5251, 0, [par(V(3, 0, -1), V(*o)) for o in ((3, -1, 2), (1, 0, 3), (3, 0, -1), (0, 1, 0))])
c.num(5252, 2 * 2 - 1); c.num(5253, ftpl(O3, (1, 1, 1, -6))[0])
# 53
c.num(5301, pl(O3, V(2, 3, -1), V(0, 1, 1))); c.num(5302, pl(V(1, 0, 0), O3, V(1, 2, 2)))
cr = V(1, k, 0).cross(V(1, 0, 1)); c.num(5303, one(solve(cr.dot(cr) / 2 - R(9, 2), k), lambda x_: x_ > 0)); c.num(5351, pl(V(7, 3, 4), O3, u)); c.choice(5352, 0, [True, False, False, False]); c.num(5353, solve((t * V(1, 1, 1) - V(3, 0, 0)).dot(V(1, 1, 1)), t)[0])
# 54: a point of one plane against the other
c.num(5401, dpl((1, 0, 0), (2, 4, 4, 10))); c.num(5402, one(solve(abs(m + 1) - 9, m), lambda x_: x_ > 0)); c.num(5451, dpl((-5, 0, 0), (1, -2, 2, -7))); c.num(5452, 3); c.num(5453, pl(V(6, 8, 1), O3, w))
# 55
c.num(5501, skew(O3, w, V(3, 0, 0), V(-3, 4, 0))); c.num(5502, skew(O3, V(1, 1, 1), V(3, 0, 0), V(0, 1, -1))); c.num(5503, skew(O3, V(2, 2, 0), V(0, 0, 2), V(2, 0, -2)))
c.num(5551, 5); c.choice(5552, 0, [False, False, False, True]); c.num(5553, skew(O3, u, V(5, 3, 0), w))
# 56: volumes on a generic affine solid
S_, A_, B_, C_ = V(1, 2, 7), V(0, 0, 0), V(5, 1, 0), V(2, 6, 1); D_ = A_ + C_ - B_
c.num(5601, 4); c.num(5602, vol((S_ + C_) / 2, B_, C_, D_) / (vol(S_, A_, B_, C_) + vol(S_, A_, C_, D_)))
up = S_; full = 3 * vol(up, A_, B_, C_); c.num(5603, (vol(up, B_, C_, C_ + up) + vol(up, B_, C_ + up, B_ + up)) / full)
c.num(5604, P3(V(2, 0, 0), V(0, 3, 0), V(0, 0, 6)).norm() / 2); rr = vol(S_, Cc(S_, A_, R(3, 4)), Cc(S_, B_, R(2, 3)), C_) / vol(S_, A_, B_, C_); c.num(5605, rr / (1 - rr))
c.num(5651, 5); c.num(5652, vol(Cc(S_, A_, R(1, 3)), A_, B_, C_) / vol(S_, A_, B_, C_)); c.num(5653, 30 * vol(w, O3, u, v))
# 57
c.num(5701, vol(O3, V(8, 0, 0), V(0, 6, 0), V(0, 0, 4))); assert all(V(3, 4, 6).dot(V(*p_)) == 24 for p_ in ((8, 0, 0), (0, 6, 0), (0, 0, 4))); c.num(5702, dpl((4, 4, 6), (1, 2, 2, -9)) * 12 / 3)
d1, d2 = V(1, 2, 2), V(2, 1, -2); n = d1.cross(d2); n = n / n.norm() * 9; n = n if n[2] > 0 else -n; assert d1.dot(d2) == 0; Bb, Dd = 2 * d1, d2; assert Bb.norm() == 6 and Dd.norm() == 3
c.num(5703, n[2], 2 * vol(n, O3, Bb, Dd)); c.num(5704, solve([x + y - 6, x - y - 2], [x, y])[x]); c.choice(5751, 0, [False, True, False, False]); c.num(5752, 6); c.num(5753, solve(2 + 2 * y - 10, y)[0])
# 58
h0 = pos(9 * a**2 * 25 - 144 * (a**2 + 9)); S_, A_, B_, C_, D_ = V(0, 0, h0), O3, V(2, 0, 0), V(2, 3, 0), V(0, 3, 0); n = P3(S_, C_, D_); M_ = (S_ + B_) / 2
c.num(5801, h0, skew(A_, B_, S_, D_ - S_), abs((M_ - S_).dot(n)) / n.norm(), vol(M_, S_, C_, D_)); c.close("5801", abs(S_.dot(n)) / n.norm(), 2.4)
A_, B_, C_ = V(1, 1, 0), V(3, 0, 0), V(3, 5, -5); n = V(1, 2, 2); assert all(P_.dot(n) == 3 for P_ in (A_, B_, C_)) and (B_ - A_).dot(C_ - A_) == 0; ar = P3(A_, B_, C_).norm() / 2; hp = dpl((1, 1, 0), (1, 2, 2, -12))
c.num(5802, ar, hp, ar * hp, ftpl(A_, (1, 2, 2, -12))[1])
c.num(5851, 8); c.num(5852, 2); e_ = sqrt(3); c.num(5853, dist(V(e_, e_, 0), V(1, 1, 1), -e_))
# worked examples
c.close("U51 k", dpl((1, 9, 0), (2, -1, 2, 1)), 2); c.ok("U52", 2 * V(R(10, 3), R(7, 3), R(-7, 3)) - V(4, 1, -1) == V(R(8, 3), R(11, 3), R(-11, 3)) and ftpl(V(1, 0, 3), (2, 1, -2, -5)) == V(3, 1, 1))
c.close("U54 planes", dpl((1, 0, 0), (2, 4, -4, 6)), R(4, 3)); c.close("U54 line", dpl((1, 1, 3), (1, 2, 2, -3)), 2); c.ok("U54 par", V(2, 0, -1).dot(V(1, 2, 2)) == 0)
c.close("U56", dist(O3, P3(V(2, 0, 0), V(0, 2, 0), w), -V(2, 0, 0).dot(P3(V(2, 0, 0), V(0, 2, 0), w))), sqrt(6) / 3)
c.ok("U57 A", all(V(4, 2, 0).dot(V(*n_)) == e for n_, e in (((1, -2, 1), 0), ((1, 1, 1), 6))) and all(P_.dot(V(1, -2, 1)) == 0 for P_ in (O3, V(0, 2, 4))) and all(P_.dot(V(1, 1, 1)) == 6 for P_ in (V(0, 6, 0), V(0, 2, 4))))
c.ok("U57 S", ftpl(V(5, 3, 4), (2, 1, 2, -3)) == V(1, 1, 0)); c.close("U57 h", dpl((5, 3, 4), (2, 1, 2, -3)), 6)
c.close("U58a", dpl((0, 0, 0), (1, 1, 2, -2)), sqrt(6) / 3); c.close("U58b", skew(O3, w, V(2, 0, 0), V(-2, 2, 0)), sqrt(2)); c.close("U58c", dpl((2, 0, 1), (1, 1, 2, -2)), sqrt(6) / 3); c.close("U58d", pl(O3, w, V(2, 0, -1)), 2 * sqrt(5) / 5)
f_ = lambda p_: p_[0] + 2 * p_[1] + 2 * p_[2] - 9
c.ok("U51 opening", f_(V(3, 4, 5)) == 12 and f_(V(9, 0, 0)) == f_(V(1, 2, 2)) == 0 and V(1, 2, 2).dot(V(3, 4, 5) - V(9, 0, 0)) == V(1, 2, 2).dot(V(3, 4, 5) - V(1, 2, 2)) == 12)
c.ok("U52 opening", f_(V(2, 3, 5)) == 9 and f_(V(1, 1, 3)) == 0 and 2 * V(1, 1, 3) - V(2, 3, 5) == V(0, -1, 1) and f_(V(0, -1, 1)) == -9)
c.ok("U53 check", V(-3, 1, -2).norm() == sqrt(14)); c.ok("U55 check", V(2, -2, 1).dot(V(5, 0, -1)) == 9 == V(2, -2, 1).dot(V(4, 0, 1)))
c.ok("U57 dir", V(1, 0, -1).dot(V(1, -2, 1)) == V(1, 0, -1).dot(V(1, 1, 1)) == 0)
# ========== end 5 ==========
c.done()
