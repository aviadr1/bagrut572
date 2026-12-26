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
# worked examples
c.ok("U11 eq", 3 * ((2 * u - v) - u) == (2 * u - v) + u - 2 * v)
c.ok("U13 ratio", rat(A_, B_, R(3, 8) * A_ + R(5, 8) * B_) == R(5, 3)); c.ok("U14 P", Cc(w, (u + v) / 2, R(2, 3)) == (u + v + w) / 3)
c.ok("U14 m", par(2 * u - v + 3 * w, -6 * u + 3 * v - 9 * w)); c.ok("U12 S", u + (w - v) == u - v + w)
sol = F_(Cc(u, R(2, 3) * v, t) - Cc(v, u / 2, s), t, s); c.ok("U15 ex1", sol[t] == R(3, 4) and sol[s] == R(1, 2))
sol = F_(t * (u + v) / 2 - Cc(u, v / 2, s), t, s); c.ok("U15 medians", sol[t] == sol[s] == R(2, 3))
c.ok("U17 MN", (w + v / 2) - (u + v) / 2 == -u / 2 + w); c.ok("U17 T", cut(w, (u + v) / 2 - w, O3, u, w + v / 2) == R(1, 2))
# ========== end 1 ==========
c.done()
