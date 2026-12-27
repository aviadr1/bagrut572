"""Independent check of the numbers in src/data/interactive/g10-geometry/**. Recomputes from the givens, with coordinates.
Run: uv run --with sympy --with numpy python scripts/verify/interactive/g10-geometry.py"""
from math import sqrt, sin, cos, tan, radians, degrees, hypot
import numpy as np
from sympy import symbols, solve
x = symbols('x', real=True)
def P(*a): return np.array(a, float)
def d(a, b): return float(np.linalg.norm(a - b))
def ang(a, v, b):
    p, q = a - v, b - v; return degrees(np.arccos(np.clip(p @ q / np.linalg.norm(p) / np.linalg.norm(q), -1, 1)))
def near(a, b, t=1e-7): return abs(a - b) < t
def polar(r, t): return P(r * cos(radians(t)), r * sin(radians(t)))
def by_angles(al, be, w=1.0): return P(0, 0), P(w, 0), polar(w * sin(radians(be)) / sin(radians(al + be)), al)
def cosines(b, c, a): return sqrt(b*b + c*c - 2*b*c*cos(radians(a)))
def area(*q): return abs(sum(a[0]*b[1] - a[1]*b[0] for a, b in zip(q, q[1:] + q[:1]))) / 2
def meet(a, b, p, q): s = np.linalg.solve(np.column_stack([b - a, p - q]), p - a); return a + (b - a) * s[0]

# ---------- 01-toolbox
def cut(t):
    Q = P(0, 0); H = polar(3 / sin(radians(t)), t); one = P(1, 0); return dict(A=H - one, B=H + one, C=Q - one, D=Q + one, P=H, Q=Q, E=H + polar(1, t), F=polar(-1, t))
p = cut(118); assert near(ang(p['A'], p['P'], p['Q']), 118) and near(ang(p['P'], p['Q'], p['C']), 62)
p = cut(75); assert near(ang(p['E'], p['P'], p['B']), 75) and near(ang(p['A'], p['P'], p['Q']), 75) and near(ang(p['P'], p['Q'], p['D']), 75) and near(ang(p['P'], p['Q'], p['C']), 105)
p = cut(64); assert near(ang(p['A'], p['P'], p['E']), ang(p['Q'], p['P'], p['B'])) and near(ang(p['A'], p['P'], p['Q']), ang(p['P'], p['Q'], p['D'])) and near(ang(p['B'], p['P'], p['Q']) + ang(p['P'], p['Q'], p['D']), 180)
assert near(ang(p['Q'], p['P'], p['B']), ang(p['P'], p['Q'], p['C']))
# 02
s = {t: cosines(4, 7, t) for t in range(5, 180, 5)}; assert all((v > 10.5) == (t >= 145) for t, v in s.items()) and all(3 < v < 11 for v in s.values()) and s[120] < 10.5
assert 6 + 6 > 11 and 5 + 6 < 12 and 4 + 8 == 12 and 50 + 72 + 58 == 180
A, B, C = by_angles(50, 72); assert d(B, C) < d(A, B) < d(A, C)
assert 121 - 54 == 67 and 180 - 121 == 59 and 180 - 54 - 59 == 67 and 180 - 121 - 54 == 5 and 180 - 54 == 126
K, L, M = by_angles(40, 95); assert near(ang(K, M, L), 45) and max(d(K, L), d(L, M), d(K, M)) == d(K, M) and min(d(K, L), d(L, M), d(K, M)) == d(L, M)
# 03: the bar of length 3 sqrt 2 turns around C(4,3); on the ray y = 0 exactly twice
B = {t: P(4, 3) + polar(3*sqrt(2), 180 + t) for t in range(30, 155, 5)}; assert [t for t, q in B.items() if near(q[1], 0)] == [45, 135] and near(B[45][0], 1) and near(B[135][0], 7)
assert all(q[1] < 0 for t, q in B.items() if 45 < t < 135) and all(q[1] > 0 for t, q in B.items() if t < 45 or t > 135)
assert solve(3*x - 2 - x - 8) == [5] and 3*5 - 2 == 5 + 8 == 13
O, A, C = P(0, 0), P(-3.4, -1.3), P(-1.8, 1.7); assert near(d(A, C), d(-A, -C))
# 04
for t in range(20, 165, 5):
    A, B, C = P(-5, 0), P(5, 0), polar(5, t); assert near(ang(A, C, B), 90) and near(d(C, P(0, 0)), 5) and (near(d(A, C), 5) == (t == 120)) and (d(A, C) < 5) == (t > 120)
A, B, C = P(-5, 0), P(5, 0), polar(5, 120); assert near(ang(C, A, B), 60) and near(ang(A, B, C), 30)
assert 29**2 - 20**2 == 441 == 21**2 and 29**2 + 20**2 == 1241 and 18**2 - 9**2 == 243 == 81*3 and round(9*sqrt(3), 1) == 15.6
assert 100 + 121 == 221 and 15**2 == 225 and 91 < degrees(np.arccos((221 - 225) / 220)) < 91.5
A, B, C = by_angles(35, 55); assert near(ang(C, (A + B)/2, B), 70)
# 05
for a in np.arange(-3, 4, .5): assert near(hypot(a + 4, 5.5), hypot(a - 4, 5.5)) == (a == 0)
assert (180 - 44) / 2 == 68 and 180 - 2*44 == 92 and 180 - 70 - 40 == 70 and sqrt(400 - 144) == 16 and 400 + 576 == 976
B, C, A = by_angles(58, 44); assert not near(d(A, B), d(A, C), .1)
A, B, C = by_angles(70, 40); assert near(d(A, B), d(B, C)) and not near(d(A, C), d(B, C), .1)
# 06
def quad(p, q, t): A, B = polar(p, 90 + t/2), polar(q, 90 - t/2); return A, B, -A, -B
for p_, q_, t in [(3.5, 3.5, 120), (2, 2, 90), (3, 2, 90), (2.5, 4, 90), (3, 3, 60)]:
    A, B, C, D = quad(p_, q_, t); assert near(ang(D, A, B), 90) == (p_ == q_) and near(d(A, B), d(B, C)) == (t == 90)
A, B, C, D = P(1.4, 3), P(5.2, 3), P(6.6, 0), P(0, 0); assert near(d(A, C), d(B, D)) and ang(D, A, B) > 100
assert hypot(8, 6) == 10
# 07
A, B, C, D = P(2, 4), P(10, 4), P(8, 0), P(0, 0); E, F = B + (D - B)*.2, D + (B - D)*.2; assert near(d(A, E), d(C, F)) and near(d(B, E), d(D, F)) and near(ang(A, B, E), ang(C, D, F)) and not near(d(A, B), d(A, D), .1)
assert sqrt(17**2 - 8**2) == 15 and 16*30/2 == 240 and 17*16 == 272
print('01-toolbox ok')

# ---------- 02-midsegment
for a in range(1, 9):
    for c in np.arange(5, 9.5, .5): assert near(d((P(a, 5.5) + P(0, 0))/2, (P(a, 5.5) + P(c, 0))/2), c/2)
A, B, C = P(3, 5), P(0, 0), P(10, 0); M, N = (A + B)/2, (A + C)/2; X = 2*N - M; assert near(d(X, C), d(M, B)) and near(d(M, X), d(B, C))
assert 2*7.5 == 15 and 12/2 == 6 and 10 + 12 > 14
A, B, C, N = P(2, 6), P(0, 0), P(8, 0), P(5, 3); L = {f: d(A + (B - A)*f/100, N) for f in range(0, 101, 5)}; assert [f for f, v in L.items() if near(v, 4)] == [10, 50] and all(v < 4 for f, v in L.items() if 10 < f < 50) and all(v > 4 for f, v in L.items() if f > 50 or f < 10)
assert min(L, key=L.get) in (25, 30, 35)
def trap(a, b, h, s): A, B, C, D = P(s, h), P(s + a, h), P(b, 0), P(0, 0); return A, B, C, D, (A + D)/2, (B + C)/2
for a, b, l, r_ in [(4, 10, 5, 2), (5, 9, 4.5, 2.5)]:
    A, B, C, D, M, N = trap(a, b, 4.6, 2); Q = meet(A, C, M, N); assert near(d(M, Q), l) and near(d(Q, N), r_) and near(d(M, N), 7)
assert 2*14 - 10 == 18 and (8 + 26)/2 == 17 and (26 - 8)/2 == 9 and (6 + 12)*7/2 == 63 == 9*7
A, B, C = P(4, 7), P(0, 0), P(24, 0); D, E = (A + B)/2, (A + C)/2; assert near(d(D, E), 12) and near(d((D + B)/2, (E + C)/2), 18)
assert 2*(5.5 + 6.5) == 24 == 11 + 13
def X4(p_, s_, t): return [P(-.35*p_, 0), polar(.45*s_, t), P(.65*p_, 0), polar(-.55*s_, t)]
for p_, s_, t in [(7, 7, 70), (9, 6, 90), (8, 8, 90), (9, 5, 60)]:
    q = X4(p_, s_, t); K, L_, M, N = [(a + b)/2 for a, b in zip(q, q[1:] + q[:1])]; assert near(d(K, L_), p_/2) and near(d(L_, M), s_/2) and near(ang(K, L_, M), 90) == (t == 90)
print('02-midsegment ok')

# ---------- 03-similarity
def kept(a, b): a, b = sorted(a), sorted(b); return all(near(q/p, b[0]/a[0]) for p, q in zip(a, b))
# 01
assert not kept((3, 4, 5), (5, 6, 7)) and kept((3, 4, 5), (6, 8, 10)) and 3*3 + 4*4 == 25 and 25 + 36 != 49
assert [(a/2, b/2) for a in range(8, 15) for b in range(13, 19) if kept((4, 2, 3), (10, a/2, b/2))] == [(5, 7.5)] and near(20*6/8, 15) and near(20*8/6, 26.6667, 1e-3) and 1.5*14 == 21
# 02: E at 6 is where the angles agree
A, B, C = P(3, 7.4), P(0, 0), P(3 + sqrt(100 - 7.4**2), 0); D = A + (B - A)*.6
def at(a, b, t): return a + (b - a)*t
w = {e/2: ang(A, D, at(A, C, e/20)) - ang(A, B, C) for e in range(4, 19)}; assert [e for e, v in w.items() if near(v, 0, 1e-5)] == [6] and all((v < 0) == (e < 6) for e, v in w.items() if e != 6)
assert near(12*15/9, 20) and 12*9/6 == 18 and near(12*9/15, 7.2) and 12*6/9 == 8
X, Y, Z, W = P(1, 4), P(5, 4), P(-1, -2), P(8.5, -2); T = meet(X, W, Y, Z); assert near(d(X, T)*d(Z, T), d(W, T)*d(Y, T))
A, B, D, C = P(0, 0), P(12.5, 0), P(4.5, 0), P(4.5, 6); assert near(ang(A, C, B), 90) and near(d(A, C)/d(A, B), d(A, D)/d(A, C)) and not near(d(A, C)/d(A, B), d(A, D)/d(B, C), .01)
# 03
assert 9/15 == 12/20 == 15/25 == 3/5 and 6/9 == 8/12
Cx = (100 + 64 - 81)/20; A, B, C, D = P(0, 0), P(10, 0), P(Cx, sqrt(64 - Cx**2)), P(4, 0); r_ = [round(1 + .2*i, 1) for i in range(36)]
assert [e for e in r_ if near(ang(A, D, at(A, C, e/8)), ang(A, C, B), 1e-5)] == [5] and [e for e in r_ if near(ang(A, D, at(A, C, e/8)), ang(A, B, C), 1e-5)] == [3.2]
assert 5/20 == 7/28 == 1/4
# 04
assert 10/4 == 2.5 and 6*2.5 == 15 and 16*2.5 == 40 and 20/2.5 == 8 and [h/2 for h in range(2, 13) if near(14*(1 - h/14), 8)] == [3]
t = solve(5*x - 3*x - 18)[0]; assert 3*t == 27 and 5*t == 45
# 05
assert [(b, h) for b in range(1, 5) for h in range(1, 5) if b*h == 4 and b == h] == [(2, 2)] and near(18*(4/3)**2, 32) and near(4*sqrt(75/12), 10) and near(4*75/12, 25) and 80/16 == 5
# 06
C, B, A, D, E = P(0, 0), P(8, 0), P(0, 6), P(3, 0), P(4.8, 2.4); assert near(ang(D, E, B), 90) and near(d(D, E), 3) and near(d(B, E), 4) and near(d(A, B), 10) and near(area(A, B, C), 24) and near(area(B, D, E), 6) and near(area(A, C, D, E), 18) and near(area(A, D, E), 9)
print('03-similarity ok')

# ---------- 04-medians-and-heights
def orth(A, B, C): u = lambda p, q: P(-(q - p)[1], (q - p)[0]); return meet(A, A + u(B, C), B, B + u(A, C))
def cen(A, B, C): return meet(A, (B + C)/2, B, (A + C)/2)
# 01
A, B, C = P(2, 6), P(0, 0), P(12, 0); assert near(area(A, B, C), 36) and [t for t in range(1, 12) if near(area(A, B, P(t, 0)), 9)] == [3] and 11*2*2 == 44
# 02: the marker reaches AG = 4 at one place only
hit = [(a, h) for a in range(2, 9) for h in range(3, 8) if near(d(P(a, h), cen(P(a, h), P(0, 0), P(10, 0))), 4)]; assert hit == [(5, 6)]
for a in range(2, 9):
    for h in range(3, 8): g_ = d(P(a, h), cen(P(a, h), P(0, 0), P(10, 0))); assert near(g_, 4) or (g_ > 4) == (hypot(a - 5, h) > 6)
assert 21*2/3 == 14 and 11/2 == 5.5 and 6*3 == 18 and 12/3 == 4 and 9*2/3 + 12*2/3 + 10 == 24 and 6**2 + 8**2 == 100 and 20/2 == 10
# 03
for b in range(50, 121, 10):
    if b == 90: continue
    A = polar(5, b); H = orth(A, P(0, 0), P(8, 0)); assert (H[1] > 0) == (b < 90) and -6.4 < H[1] < 6.4
assert 180 - 50 - 75 == 55 and 28 + 62 == 90 and 180 - 20 - 35 == 125 and near(orth(P(4, 10), P(0, 0), P(9, 0))[1], 2)
# 04
G, H = cen(P(6, 9), P(0, 0), P(9, 0)), orth(P(6, 9), P(0, 0), P(9, 0)); assert near(d(G, P(5, 3)), 0) and near(d(H, P(6, 2)), 0) and (0 - 9)/(9 - 6) == -3
H = orth(P(0, 10), P(-5, 0), P(6, 0)); assert near(H[1], 3) and near(area(P(0, 10), P(-5, 0), P(6, 0)), 55); assert sqrt(18**2 + 24**2)/2/3 == 5
print('04-medians-and-heights ok')

# ---------- 05-bisectors
def bi(a, b, k): u = (b - a)/d(a, b) + (k - a)/d(a, k); return meet(a, a + u, b, k)
def cc(A, B, C): u = lambda p, q: P(-(q - p)[1], (q - p)[0]); return meet((A + B)/2, (A + B)/2 + u(A, B), (A + C)/2, (A + C)/2 + u(A, C))
def ld(p, a, b): return 2*area(p, a, b)/d(a, b)
def on(bc, ab, ac): x0 = (bc*bc + ab*ab - ac*ac)/2/bc; return P(x0, sqrt(ab*ab - x0*x0)), P(0, 0), P(bc, 0)
# 01
A, B = P(2, 1), P(8, 5); assert [(i, j) for i in range(11) for j in range(8) if near(d(P(i, j), A), d(P(i, j), B))] == [(3, 6), (5, 3), (7, 0)] and 11 + 16 == 27
# 02
for g_ in range(50, 121, 10):
    A, B, C = polar(5, g_), P(6, 0), P(0, 0); O = cc(A, B, C); s1 = np.linalg.det([B - A, C - A]); s2 = np.linalg.det([B - A, O - A])
    assert near(s2, 0, 1e-9) if g_ == 90 else (s1*s2 > 0) == (g_ < 90); assert -5.4 < O[1] < 5.6
assert ang(P(0, 0), P(4, 2.2), P(9, 0)) > 90 and cc(P(0, 0), P(4, 2.2), P(9, 0))[1] < 0 and 2*sqrt(17**2 - 8**2) == 30
# 03
A, B, C = P(0, 12), P(16, 0), P(0, 0); assert [i/2 for i in range(4, 25) if near(ld(P(i/2, 0), A, B), i/2)] == [6]
assert 180 - 2*(180 - 124) == 68 and 54/(36/2) == 3; A, B, C = on(9, 8.1, 8.05); I = meet(B, bi(B, A, C), C, bi(C, A, B)); assert near(I[0], 4.55, .06) and near(I[1], 2.42, .06) and near(ang(B, I, C), 124, .6)
A, B, C = on(9, 7, 8); I = meet(B, bi(B, A, C), C, bi(C, A, B)); assert near(I[0], (63 + 9*A[0])/24) and near(I[1], 9*A[1]/24)
# 04
A, B, C = on(10, 6, 9); assert [i/2 for i in range(2, 19) if near(ang(B, A, P(i/2, 0)), ang(P(i/2, 0), A, C), 1e-5)] == [4] and near(d(B, bi(A, B, C)), 4)
A, B, C = on(21, 8, 20); assert near(d(B, bi(A, B, C)), 6); A, B, C = on(14, 12, 9); assert near(d(B, bi(A, B, C)), 8)
# 05
for a in range(1, 10): A, B, C = P(a, 6), P(0, 0), P(10, 0); D = bi(A, B, C)[0]; assert near(D, 5) if a == 5 else min(a, 5) < D < max(a, 5)
A, B, C = on(12, 10, 15); X = bi(A, B, C); assert near(area(A, B, X)/area(A, X, C), 16/24); assert near(bi(P(0, 24), P(0, 0), P(18, 0))[0], 8) and -24/8 == -3 and 42/2/3 == 7
print('05-bisectors ok')
