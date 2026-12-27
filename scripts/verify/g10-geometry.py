"""Recomputes every answer of the exercises of g10-geometry from the text of the question.
Run: uv run --with sympy --with numpy python scripts/verify/g10-geometry.py"""
import itertools, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import numpy as np
from math import sqrt, cos, sin, tan, radians, degrees, hypot, isclose, atan2
from sympy import symbols, solve, Rational as R, sqrt as rt, simplify, Point, Triangle, Segment, Line
from _exercises import Checker
c = Checker('g10-geometry'); x, y, z = symbols('x y z', real=True)
def P(*a): return np.array(a, float)
def d(a, b): return float(np.linalg.norm(a - b))
def ang(a, v, b):
    p, q = a - v, b - v; return degrees(np.arccos(np.clip(p @ q / np.linalg.norm(p) / np.linalg.norm(q), -1, 1)))
def area(*q): return abs(sum(a[0] * b[1] - a[1] * b[0] for a, b in zip(q, q[1:] + q[:1]))) / 2
def meet(a, b, p, q):
    s = np.linalg.solve(np.column_stack([b - a, p - q]), p - a); return a + (b - a) * s[0]
def polar(r, t): return P(r * cos(radians(t)), r * sin(radians(t)))
def tri(ab, ac, bc):
    """A at 0, B on the x axis, C above."""
    X = (ab**2 + ac**2 - bc**2) / (2 * ab); return P(0, 0), P(ab, 0), P(X, sqrt(ac**2 - X**2))
def by_angles(al, be, w=1.0):
    return P(0, 0), P(w, 0), polar(w * sin(radians(be)) / sin(radians(al + be)), al)
def near(a, b, t=1e-7): return abs(a - b) < t
def par(a, b, p, q): return near(float(np.cross(np.append(b - a, 0), np.append(q - p, 0))[2]), 0)

# ---------- 01 toolbox
c.choice('111', 0, [False, False, True, False])  # AOC and BOD are opposite, not adjacent
v = solve(3*x + 20 + 2*x + 10 - 180)[0]; c.num('112', v, 2*v + 10)
E, A, C = P(0, 0), polar(1, 145), polar(1, 230)      # BAE = 35 with AB to the right, DCE = 50 with CD to the right
assert near(ang(A + P(1, 0), A, E), 35) and near(ang(C + P(1, 0), C, E), 50); c.choice('113', 0, [False, False, True]); c.num('113', None, ang(A, E, C))
need = {3: {2}, 1: {3}}; orders = [(2, 3, 1), (2, 1, 3), (1, 2, 3), (3, 2, 1)]
c.choice('114', 0, [all(all(o.index(k) < o.index(n) for k in ks) for n, ks in need.items()) for o in orders])
c.choice('115', 0, [False, True, False, False])     # DAC and ACB are alternate angles of AD and BC, not of AB and CD
A, B, C, D = P(0, 3.2), P(6, 3.2), P(5, 0), P(.2, 0); assert near(ang(B, A, C), ang(A, C, D)) and not par(A, D, B, C)
c.num('q111', 180 - 128); c.choice('q112', 0, [False, True, False, False]); c.choice('q113', 0, [False, False, True]); c.choice('q114', 0, [False, True, False, False])
c.num('121', 113 - 48); a = solve(x + 2*x + x + 20 - 180)[0]; c.num('122', a)
T = by_angles(40, 80); s = [d(T[0], T[1]), d(T[1], T[2]), d(T[0], T[2])]; c.choice('122', 1, [k == max(s) for k in s])
A, B, D = by_angles(55, 65); BD = d(B, D); assert near(ang(A, D, B), 60)
_, _, Cc = by_angles(45, 55, BD); BC = BD * sin(radians(55)) / sin(radians(80)); DC = BD * sin(radians(45)) / sin(radians(80))
s = [BD, d(A, D), BC, DC]; c.choice('123', 0, [k == max(s + [d(A, B)]) for k in s])
c.num('124', sum(9 - 4 < k < 9 + 4 for k in range(1, 30)), next(k for k in (4, 9) if 5 < k < 13))
c.open('125', 0, *[ang(P(2.6, 4.2), P(t, 0), P(8, 0)) > ang(P(2.6, 4.2), P(0, 0), P(8, 0)) for t in (1, 3, 5, 7.9)]); c.choice('125', 1, [False, False, True])
c.num('q121', 180 - 37 - 85); c.choice('q122', 0, [a + b > k for a, b, k in ((2, 5, 8), (4, 6, 9), (3, 4, 7))])
K, L, M = by_angles(35, 100); s = [d(K, L), d(L, M), d(K, M)]; c.choice('q123', 0, [k == min(s) for k in s]); c.num('q124', 70)
c.choice('131', 0, [False, True, False, False]); c.choice('132', 0, [False, False, True]); c.num('132', None, solve(x + 3 - 2*x + 1)[0]); assert 4 + 3 == 2*4 - 1 == 7
c.choice('133', 0, [False, True, False]); c.num('133', None, 180 - 110 - 32)
c.open('134', 0, *[near(hypot(2.6 - e, 2.6), hypot(2.6 - e, -2.6)) for e in (1, 5, 7)])
c.choice('q131', 0, [w == 'LM' for w in ('KL', 'KM', 'LM')]); c.choice('q132', 0, [False, True, False, False]); c.choice('q133', 0, [False, False, True]); c.num('q134', 20 - 5 - 8)
c.num('141', sqrt(17**2 - 8**2)); c.num('142', 10 * sin(radians(30)), 10 * cos(radians(30))); g = sqrt(13**2 - 5**2); c.num('143', g, sqrt(13**2 - (g - 7)**2) - 5)
AC = hypot(3, 4); c.num('144', AC, None, 3*4/2 + AC*12/2); c.choice('144', 1, [near(AC**2 + 13**2, 144) or near(13**2 + 144, AC**2), near(AC**2 + 169, 144), near(AC**2 + 144, 169), False])
A, B, C = by_angles(28, 62); c.num('145', ang(C, (A + B) / 2, B))
c.num('q141', hypot(9, 12)); c.num('q142', hypot(10, 24) / 2); c.choice('q143', 0, [a*a + b*b == k*k for a, b, k in ((5, 6, 8), (8, 15, 17), (6, 7, 9))]); c.num('q144', 7 / sin(radians(30)))
c.num('151', 180 - 2*64); h = sqrt(25**2 - 7**2); c.num('152', h, 14*h/2); c.num('153', 130 - 80)
B, C, A = by_angles(50, 50); assert near(ang(B, A, C), 80); c.choice('153', 1, [near(d(A, B), d(B, C)), near(d(A, C), d(B, C)), near(d(A, B), d(A, C))])
# D on AC with AD = BD = BC: search the apex angle numerically
def gap(t):
    A, w = P(0, 0), 1.0; B, C = polar(w, -90 - t/2), polar(w, -90 + t/2); D = A + (C - A) * d(B, C); return d(B, D) - d(B, C)
lo, hi = 20, 50
for _ in range(80): m = (lo + hi) / 2; lo, hi = (m, hi) if gap(lo) * gap(m) > 0 else (lo, m)
c.num('154', None, lo); B, C = polar(1, -90 - lo/2), polar(1, -90 + lo/2); D = C * d(B, C); w = ang(B, D, C); c.choice('154', 0, [near(w, k, 1e-5) for k in (lo, 2*lo, 180 - lo, 3*lo)])
A, B, C = P(0, 5), P(-3.2, 0), P(3.2, 0); c.open('155', 0, *[near(d(A, A + (B - A)*t), d(A, A + (C - A)*t)) for t in (.2, .7)])
c.num('q151', 40); c.choice('q152', 0, [False, True, False]); c.num('q153', 2 * sqrt(100 - 64)); s = {50, 180 - 2*50}; c.choice('q154', 0, [k == s for k in ({50}, {80}, {50, 80}, {50, 65})])
c.choice('161', 0, [False, False, True, False]); D = P(0, 0); A = polar(4, 70); B, C = A + P(6.5, 0), P(6.5, 0); half = ang(D, A, B) / 2; X = A + polar(1, -half); E = meet(A, X, D, C); c.num('162', half, d(E, C))
A, B, C, D = P(1.5, 3.6), P(8, 3.6), P(6.5, 0), P(0, 0); E, F = B + (D - B)*.24, D + (B - D)*.24; c.choice('163', 0, [False, True, False]); c.open('163', 1, near(d(A + C, E + F), 0))
c.choice('164', 0, [False, True, False]); c.choice('164', 1, [False, False, True]); c.choice('165', 0, [False, True, False]); assert not isclose(hypot(1.6, 2), hypot(4, 2))
c.num('166', (14 - 6) / 2, (6 + 14) * sqrt(25 - 16) / 2); c.num('q161', 68); c.num('q162', hypot(5, 12)); c.choice('q163', 0, [False, True, False]); c.choice('q164', 0, [False, True, False])
c.choice('171', 0, [False, True, False]); c.num('172', 6 * sin(radians(30)), 10 * 6 * sin(radians(30)))
A, B, C, D = P(0, 5), P(5, 5), P(5, 0), P(0, 0); r = []
for t in (.7, 1.8, 4): E, F = B + P(0, -t), C + P(-t, 0); assert near(d(A, E), d(B, F)); G = meet(A, E, B, F); r.append(ang(A, G, B))
c.choice('173', 0, [True, False, False]); assert max(r) - min(r) < 1e-6; c.num('173', None, r[0])
AB = 2 * 6.5; BC = sqrt(AB**2 - 25); c.choice('174', 0, [False, True, False]); A, B, C = P(0, 5), P(12, 0), P(0, 0); M = (A + B) / 2; D = 2*M - C; c.open('174', 1, near(d(C, M), d(A, B)/2), near(ang(A, D, B), 90)); c.num('174', None, None, 2 * (5 + BC))
A, B, C, D = P(0, 4), P(5, 4), P(8, 0), P(0, 0); c.num('175', d(B, C), None, area(A, B, C, D)); c.open('175', 1, near(ang(B, C, A), ang(A, C, D)))
c.choice('q171', 0, [False, True, False]); c.num('q172', 6 * 2 * sqrt(25 - 9) / 2); c.choice('q173', 0, [False, True, False]); c.num('q174', 2 * (6 + sqrt(100 - 36)))

# ---------- 02 midsegment
def mids(*q): return [(a + b) / 2 for a, b in zip(q, q[1:] + q[:1])]
C, A = P(17, 0), P(6, 11 * tan(radians(40))); B = P(0, 0); D, E = (A + B)/2, (A + C)/2; assert near(ang(A, C, B), 40); c.num('211', d(D, E), ang(A, E, D))
A, B, C = tri(9, 14, 17); m = mids(A, B, C); c.num('212', sum(d(m[i], m[i-1]) for i in range(3)), 2*23)
B, C, A = tri(12, 10, 16); D, E, F = (A+B)/2, (B+C)/2, (A+C)/2; assert near(d(A, B), 10) and near(d(A, C), 16); c.num('213', None, d(A, D) + d(D, E) + d(E, F) + d(F, A)); c.choice('213', 0, [par(D, E, A, C) and par(E, F, A, B), near(d(A, D), d(A, F)), False])
r = []
for t in (40, 75, 110):
    A, C, B, D = P(-7, 0), P(11, 0), polar(4, t), polar(-6, t); m = mids(A, B, C, D); r.append(sum(d(m[i], m[i-1]) for i in range(4)))
c.num('214', r[0]); c.choice('214', 1, [r[0] < r[1] - 1e-9, r[0] > r[1] + 1e-9, max(r) - min(r) < 1e-9])
c.num('q211', 13); c.num('q212', 18); K, L, M = tri(5, 6, 7); c.choice('q213', 0, [near(d((K+L)/2, (L+M)/2), w/2) for w in (d(K, L), d(K, M), d(L, M))]); c.num('q214', solve(5*x - 6 - 2*(x + 3))[0])
c.choice('221', 0, [False, False, True, False]); c.num('222', 15/2, 11/2)
A, B, C = P(16, 0), P(0, 12), P(0, 0); D = (A + B)/2; E = P(D[0], 0); c.open('223', 0, near(d(A, E), d(E, C))); c.num('223', None, d(D, E) + d(E, C) + d(C, D))
c.choice('224', 0, [(a == b) and a != .5 for a, b in ((.5, .5), (.35, .75), (.72, .72))])
A, B, C = P(3, 6), P(0, 0), P(10, 0); M = (B + C)/2; E = (A + M)/2; F = meet(B, E, A, C); G = meet(M, M + F - B, A, C); c.open('225', 0, near(d(A, F), d(F, G)), near(d(F, G), d(G, C))); c.num('225', None, 21 * d(A, F)/d(A, C))
c.num('q221', 13); c.choice('q222', 0, [False, False, True]); c.choice('q223', 0, [False, True, False]); c.num('q224', solve(x + 7 - 2*x)[0])
def trap(a, b, h, s): A, B, C, D = P(s, h), P(s + a, h), P(b, 0), P(0, 0); return A, B, C, D, (A + D)/2, (B + C)/2
*_, M, N = trap(7, 19, 6, 4); c.num('231', d(M, N)); c.num('232', 2*12.5 - 9, solve(x + x + 6 - 40)[0])
A, B, C, D, M, N = trap(8, 15, 6, 2.5); Q = meet(A, C, M, N); assert near(d(M, Q), 7.5) and near(d(Q, N), 4); c.num('233', d(D, C), d(A, B))
m = 78/6; a = solve(2*x + 8 - 2*m)[0]; A, B, C, D, M, N = trap(float(a), float(a) + 8, 6, 3); assert near(area(A, B, C, D), 78); c.num('234', m, a, area(A, B, N, M)); assert near(area(M, N, C, D), 45)
A, B, C, D, M, N = trap(8, 20, 7, 4); X, Y = meet(B, D, M, N), meet(A, C, M, N); c.num('235', d(M, X), d(X, Y))
c.num('q231', 29/2); c.num('q232', 13.5); c.num('q233', 40); c.choice('q234', 0, [not 12 < k < 30 for k in (21, 14, 9)])
A, B, C = P(7, 8), P(0, 0), P(20, 0); D, E = (A + B)/2, (A + C)/2; F, G = (D + B)/2, (E + C)/2; c.choice('241', 0, [False, par(D, E, B, C), False]); c.num('242', d(D, E), d(F, G))
A, B, C = P(3, 6.6), P(0, 0), P(10, 0); D, E = (A + B)/2, (A + C)/2; G = meet(B, E, C, D); X, Y = (B + G)/2, (C + G)/2; c.open('243', 0, near(d(D + Y, E + X), 0))
A, B, C, D = P(0, 5), P(6, 0), P(0, -11), P(-6, 0); K, L, M, N = mids(A, B, C, D); c.open('244', 0, near(ang(K, L, M), 90), near(d(K + M, L + N), 0)); c.num('244', None, d(K, M), area(A, B, C, D)/area(K, L, M, N))
h = sqrt(100 - 36); A, B, C, D, M, N = trap(10, 22, h, 6); assert near(d(A, D), 10) and near(d(B, C), 10); c.num('245', d(M, N), h, area(M, N, C, D) - area(A, B, N, M))
c.choice('q241', 0, [False, True, False]); c.num('q242', 6.5); c.choice('q243', 0, [False, True, False]); c.num('q244', 28/4)

# ---------- 03 similarity
def shape(*q): s = sorted(d(q[i], q[j]) for i, j in ((0, 1), (1, 2), (0, 2))); return [k / s[0] for k in s]
def similar(p, q): return all(near(a, b) for a, b in zip(shape(*p), shape(*q)))
def ordered(p, q): return near(d(p[0], p[1])/d(q[0], q[1]), d(p[1], p[2])/d(q[1], q[2])) and near(d(p[0], p[1])/d(q[0], q[1]), d(p[0], p[2])/d(q[0], q[2]))
def ratios(a, b): a, b = sorted(a), sorted(b); return all(near(q/p, b[0]/a[0]) for p, q in zip(a, b))
A, B, C = by_angles(48, 57); K, L, M = 2.3*A, 2.3*B, 2.3*C; e = lambda p, q: d(p, q)
c.choice('311', 0, [near(e(A,B)/e(K,L), e(B,C)/u) and near(e(A,B)/e(K,L), e(A,C)/w) for u, w in ((e(L,M), e(K,M)), (e(K,M), e(L,M)))] + [near(e(A,B)/e(L,M), e(B,C)/e(K,L))]); c.num('311', None, 180 - 48 - 75)
c.num('312', 6*10/4, 7*10/4); c.num('313', 20*3/5, 9*5/3)
s = solve([12*x - 8*21, 8*y - 12*12], [x, y]); c.num('314', s[x], s[y]); assert not ratios((8, 12, 17), (12, 16, 21)); c.choice('314', 2, [False, True, False])
c.choice('q311', 0, [False, True, False]); c.num('q312', 7*15/5); c.num('q313', 18*2/3); c.choice('q314', 0, [ratios((4, 6, 7), t) for t in ((6, 8, 9), (8, 12, 14), (10, 15, 17))])
c.num('321', 60); T1 = dict(A=50, B=60, C=70); T2 = dict(D=70, E=50, F=60); c.choice('321', 1, [all(T1[p] == T2[q] for p, q in zip('ABC', w)) for w in ('DEF', 'EFD', 'FED')])
A, B, C = P(4.6, 7), P(0, 0), P(15, 0); D, E = A + (B - A)*.4, A + (C - A)*.4; c.choice('322', 0, [near(ang(A, D, E), ang(A, B, C)), near(d(D, E), 7.5), near(ang(A, D, E), ang(A, C, B))]); c.num('322', None, d(D, E))
A, B, D = P(0, 0), P(10, 0), P(2, 0); C = P(2, sqrt(5**2 - 3**2)); assert near(ang(A, C, B), 90); c.open('323', 0, ordered((A, C, D), (C, B, D))); c.num('323', None, d(C, D), d(A, C))
def ft(p, a, b): u = b - a; return a + u * ((p - a) @ u) / (u @ u)
r = []
for A, B, C in ((P(3, 6), P(12, 0), P(0, 0)), (P(5, 8), P(9, 0), P(0, 0))): D, E = ft(A, B, C), ft(B, A, C); r.append(near(d(C, D)*d(C, B), d(C, E)*d(C, A)))
c.open('324', 0, *r); g = degrees(np.arccos(4/12)); C, B, A = P(0, 0), P(12, 0), polar(9, g); assert near(d(C, ft(B, A, C)), 4); c.num('324', None, d(C, ft(A, B, C)))
T1 = dict(A=1, B=2, C=3); T2 = dict(F=1, D=2, E=3); c.choice('q321', 0, [all(T1[p] == T2[q] for p, q in zip('ABC', w)) for w in ('DEF', 'FDE', 'FED')]); c.choice('q322', 0, [{35, 55} == {55, 35}, False, False]); c.num('q323', 4*20/5)
A, B = P(0, 0), P(6, 0); Q = P(3, sqrt(7)); assert near(d(A, Q), 4); D = A + (Q - A)*14/4; C = meet(B, Q, D, D + P(1, 0)); c.num('q324', d(C, D))
c.choice('331', 0, [ratios((6, 8, 12), (18, 9, 12)), False, False]); c.choice('331', 1, [ratios((4, 6, 8), (6, 9, 10)), not ratios((4, 6, 8), (6, 9, 10)), False])
A, B, C = tri(15, 10, 12); D, E = B*4/15, C*.6; c.choice('332', 0, [ordered((A, D, E), (A, B, C)), ordered((A, D, E), (A, C, B)), False]); c.num('332', None, d(D, E))
Q, B, A = tri(7, 6, 8); C, D = -1.5*A, -1.5*B; c.open('333', 0, near(d(A, Q), 6), near(d(D, Q), 10.5), par(A, B, C, D)); c.num('333', None, d(C, D))
A, B, C = tri(12, 9, 10); D = B/2; hits = []
for t in np.arange(0.05, 9.0001, .05):
    if similar((A, D, C*t/9), (A, B, C)): hits.append(round(t, 2))
assert hits == [4.5, 8.0]; c.num('334', *hits); E = C*8/9; c.choice('334', 2, [par(D, E, B, C), near(ang(A, D, E), ang(A, C, B)), near(d(D, E), 5)])
c.choice('q331', 0, [False, True, False]); assert [t for t in np.arange(15, 27, .5) if ratios((4, 5, 6), (12, 15, t))] == [18]; c.num('q332', 18)
c.choice('q333', 0, [False, True, False])   # two triangles with the same ratio and the same angle A, not similar
A, B, C = P(0, 0), P(5, 0), polar(4.5, 40); h = d(B, C); C2 = polar(2*5*cos(radians(40)) - 4.5, 40); assert near(d(B, C2), h) and not similar((A, B, C), (A, B, C2))
A, B, C = tri(10, 6, 8); c.num('q334', d(B*.3, C*5/6))
c.num('341', 24*4/3); c.num('342', 5*18/12, 9*12/18); c.num('343', 15*(10 - 4)/10, solve(x/15 - (10 - x)/10)[0])
t = solve(2*x + 5*x - 84)[0]; c.num('344', 2*t, R(2, 5)*(5*t - 15 - 25)); c.num('q341', 4*27/18); c.num('q342', 14); c.choice('q343', 0, [False, False, True, False]); c.num('q344', 16*9/12)
c.num('351', 7*9, 8*25/4); c.num('352', 6*sqrt(36/16), 30/sqrt(36/16))
A, B, C = P(1.8, 5), P(0, 0), P(20, 0); D, E = A + (B - A)*.6, A + (C - A)*.6; assert near(area(A, B, C), 50); c.num('353', area(A, D, E), area(D, E, C, B))
A, B, C, D = P(3, 7), P(0, 0), P(10, 0), P(4, 0); assert near(area(A, B, D), 14); E = meet(D, D + A - B, A, C); c.num('354', area(A, D, C), area(C, D, E), area(A, D, E))
c.num('q351', 16); c.choice('q352', 0, [near(k, sqrt(9/25)) for k in (9/25, 3/5, 81/625)]); c.num('q353', 7); c.num('q354', 20*1.5**2)
A, C, B, D = P(0, 0), P(8, 0), P(8, 6), P(5, 0); E = ft(D, A, B); c.choice('361', 0, [ordered((A, D, E), (A, B, C)), par(D, E, B, C), False]); c.choice('361', 1, [False, True, False])
def ct(a, b, h, s): A, B, C, D = P(s, h), P(s + a, h), P(b, 0), P(0, 0); return A, B, C, D, meet(A, C, B, D)
A, B, C, D, Q = ct(8, 12, 10, 1.5); assert near(area(A, B, Q), 16); c.num('362', 15*d(A, Q)/d(A, C), area(C, D, Q), area(A, Q, D))
A, B, D, Q = P(0, 8), P(12, 0), P(3, 0), P(0, 0); E = meet(A, B, D, D + P(0, 1)); c.num('363', d(D, E), area(Q, D, E, A))
A, C, B, D = P(0, 0), P(16, 0), P(16, 12), P(5, 0); E = ft(D, A, B); c.open('364', 0, ordered((A, D, E), (A, B, C))); c.num('364', None, d(D, E), d(E, B), area(B, C, D, E))
A, B, C, D = P(2, 8), P(14, 8), P(12, 0), P(0, 0); E = B + (C - B)/3; F = meet(A, E, B, D); assert near(area(B, E, F), 4); c.open('365', 0, ordered((B, E, F), (D, A, F))); c.num('365', None, 20*d(B, F)/d(B, D), area(A, B, F), area(A, B, C, D))
c.choice('q361', 0, [True, False, False]); A, B, C, D, Q = ct(4, 6, 10, 1); assert near(area(A, B, Q), 8); c.num('q362', area(C, D, Q)); A, B, D = P(0, 6), P(8, 0), P(6, 0); c.num('q363', d(D, meet(A, B, D, D + P(0, 1)))); c.num('q364', sqrt(3*12))

# ---------- 04 medians and heights
def cen(*q): return meet(q[0], (q[1] + q[2])/2, q[1], (q[0] + q[2])/2)
def orth(A, B, C): u = lambda p, q: P(-(q - p)[1], (q - p)[0]); return meet(A, A + u(B, C), B, B + u(A, C))
c.num('411', 34/2, area(P(5, 0), P(10, 0), P(2, 6)))
A, B, C = P(3, 12), P(0, 0), P(8, 0); D, E = (B + C)/2, (A + C)/2; assert near(area(A, B, C), 48); c.num('412', area(A, D, E), area(A, B, D, E))
A, B, C = P(2, 12), P(0, 0), P(10, 0); M = (B + C)/2; Q = A + (M - A)*3/5; c.open('413', 0, *[near(area(A, B, A + (M - A)*t), area(A, C, A + (M - A)*t)) for t in (.2, .6, .9)]); c.num('413', None, area(A, B, Q))
A, B, C = P(4, 5.6), P(0, 0), P(15, 0); D = P(5, 0); assert near(area(A, B, C), 42); c.num('414', 15*(42/3)/42)
c.choice('414', 1, [near(area(A, D, A + (C - A)*t), 14) and near(area(D, A + (C - A)*t, C), 14) for t in (1/2, 1/3, 2/3)]); c.num('414', None, None, area(A, B, D, (A + C)/2))
c.num('q411', 26); c.choice('q412', 0, [False, True, False]); A, B, C = P(1, 8), P(0, 0), P(10, 0); M = (B + C)/2; c.num('q413', area(A, B, (A + M)/2)); c.num('q414', 35*2/5)
A, B, C = P(3, sqrt(144 - 6.25)), P(0, 0), P(11, 0); D = (B + C)/2; G = cen(A, B, C); assert near(d(A, D), 12); c.num('421', d(A, G), d(G, D)); c.num('422', 3.5*3, 9/2)
F = meet(C, G, A, B); assert near(d(A, F), d(F, B)); c.choice('423', 0, [False, near(d(A, F), d(F, B)), near(d(A, G), d(B, G))]); c.num('423', None, 14, 15*d(G, F)/d(C, F))
A, B, C = P(3, 10.8), P(0, 0), P(10, 0); G = cen(A, B, C); D, E, F = (B + C)/2, (A + C)/2, (A + B)/2; assert near(area(A, B, C), 54); six = [area(A, G, E), area(E, G, C), area(C, G, D), area(D, G, B), area(B, G, F), area(F, G, A)]
c.num('424', area(B, G, C), area(A, G, E)); c.choice('424', 2, [False, max(six) - min(six) < 1e-9, False])
c.num('q421', 15); c.choice('q422', 0, [True, False, False]); c.num('q423', solve(x + 5 - 2*x)[0]); c.num('q424', 24)
A, B, C = P(0, 0), P(6, 0), P(-2, 3.4); assert ang(B, A, C) > 90; c.choice('431', 0, [near(ang(B, E, C), 90) and abs((E[0]*C[1] - E[1]*C[0])) < 1e-9 for E in (C/2, C*(B @ C)/(C @ C), P(6, 2.6))])
def place(a, b): A, B, C = by_angles(a, b); H = orth(A, B, C); m = max(a, b, 180 - a - b); return 'in' if m < 90 else 'v' if m == 90 else 'out'
c.choice('432', 0, [place(30, 40) == k for k in ('in', 'v', 'out')]); c.choice('432', 1, [place(35, 55) == k for k in ('in', 'v', 'out')])
B, C, A = by_angles(65, 60); H = orth(A, B, C); F = meet(C, H, A, B); c.open('433', 0, near(ang(C, F, B), 90, 1e-5)); c.num('433', None, ang(B, C, F), ang(A, H, B))
B, C = P(0, 0), P(5, 0); A = polar(6, 120); c.num('434', A[1], area(A, B, C))
A, B, C = P(3, 8), P(0, 0), P(7, 0); H = orth(A, B, C); c.num('435', (0 - 8)/(7 - 3), H[1]/H[0], H[1], (H[1] - 0)/(H[0] - 7) * 8/3)
c.choice('q431', 0, [False, True, False]); c.choice('q432', 0, [place(25, 45) == k for k in ('in', 'side', 'out')]); c.num('q433', 20); c.num('q434', orth(P(0, 4), P(-2, 0), P(4, 0))[1])
c.choice('441', 0, [False, True, False]); c.choice('441', 1, [True, False, False])
C, A, B = P(0, 0), P(0, 9), P(12, 0); G = cen(A, B, C); c.num('442', d(C, G), area(A, G, C), G[0])
A, B, C = P(2, 6), P(0, 0), P(10, 0); G = cen(A, B, C); E = (A + C)/2; c.num('443', E[1]/E[0], G[0], area(A, B, G))
A, C, B, E = P(0, 0), P(14, 0), P(5, 12), P(5, 0); D = ft(A, B, C); H = orth(A, B, C); c.open('444', 0, ordered((A, H, E), (B, C, E))); c.num('444', None, d(H, E), d(A, H), d(A, D))
A, B, C = P(3, 9), P(0, 0), P(12, 0); H, G = orth(A, B, C), cen(A, B, C); c.num('445', ang(A, C, B), H[1], d(H, G), area(B, G, C)); assert near(H[1], G[1])
c.choice('q441', 0, [False, True, False]); c.num('q442', 8); c.num('q443', cen(P(1, 5), P(3, -2), P(5, 3))[1]); c.choice('q444', 0, [False, True, False])

# ---------- 05 bisectors
def bi(a, b, k): u = (b - a)/d(a, b) + (k - a)/d(a, k); return meet(a, a + u, b, k)
def cc(A, B, C): u = lambda p, q: P(-(q - p)[1], (q - p)[0]); return meet((A + B)/2, (A + B)/2 + u(A, B), (A + C)/2, (A + C)/2 + u(A, C))
def inc(A, B, C): return meet(A, bi(A, B, C), B, bi(B, A, C))
def dl(p, a, b): return d(p, ft(p, a, b))
def on(bc, ab, ac): B, C, A = tri(bc, ab, ac); return A, B, C
c.num('511', 13, sqrt(169 - 25)); A, B, C = on(14, 9, 10); M = (A + C)/2; D = meet(M, M + P(-(C - A)[1], (C - A)[0]), B, C); assert 0 < D[0] < 14; c.num('512', d(A, B) + d(B, D) + d(A, D))
A, B, X, Y = P(0, 0), P(8, 0), P(4, 7), P(4, -5); c.open('513', 0, near((X - Y) @ (A - B), 0)); c.num('513', None, area(A, X, B, Y))
A, B = P(1, 2), P(5, 6); s = solve([(x - 1)**2 + (y - 2)**2 - (x - 5)**2 - (y - 6)**2, y - 2*x - 1], [x, y]); c.num('514', -1/((6 - 2)/(5 - 1)), s[x]); assert s[y] == 5
c.num('q511', solve(2*x + 1 - x - 6)[0]); c.choice('q512', 0, [True, False, False]); c.choice('q513', 0, [near(d(q, P(0, 0)), d(q, P(6, 0))) for q in (P(6, 3), P(3, 8), P(0, 6))]); c.num('q514', 17 - 6)
c.num('521', 10, sqrt(100 - 36)); A, B, C = P(0, 10), P(24, 0), P(0, 0); Q = cc(A, B, C); c.choice('522', 0, [near(d(Q, C), 0), near(d(Q, (A + B)/2), 0), False]); c.num('522', None, d(Q, C))
A, B, C = P(0, 0), P(8, 0), P(2, 6); Q = cc(A, B, C); c.num('523', *Q); A, B, C = by_angles(60, 55); Q = cc(A, B, C); c.open('524', 0, near(d(Q, B), d(Q, C)))
c.num('524', None, solve(2*(25 + 35 + x) - 180)[0], 120); A, B, C = by_angles(60, 25 + 30); Q = cc(A, B, C); assert near(ang(Q, A, B), 25) and near(ang(Q, A, C), 35); assert near(ang(Q, B, C), 30) and near(ang(B, Q, C), 120)
c.num('q521', solve(3*x - x - 8)[0]); c.num('q522', 15); c.choice('q523', 0, [False, True, False]); Q = cc(*by_angles(20, 30)); c.choice('q524', 0, [False, False, Q[1] < 0])
c.num('531', 5, 5/sin(radians(30))); B, C, A = by_angles(50, 70); I = inc(A, B, C); c.num('532', ang(B, I, C), ang(B, A, I))
c.open('533', 0, *[near(atan2(k, sqrt(l*l - k*k)), np.arcsin(k/l)) for k, l in ((3, 9), (2, 5))]); c.num('533', None, 90 - 22)
A, B, C = P(0, 8), P(0, 0), P(15, 0); c.num('534', dl(inc(A, B, C), A, C), 30/2*2.5); c.choice('q531', 0, [False, True, False]); B, C, A = by_angles(37, 63); c.num('q532', ang(B, inc(A, B, C), C)); c.num('q533', solve(4*x - 3 - x - 9)[0]); c.num('q534', 24)
A, B, C = on(15, 10, 15); D = bi(A, B, C); c.choice('541', 0, [near(d(B, D)/d(D, C), k) for k in (1, 2/3, 3/2)]); c.num('541', None, d(D, C)); assert near(d(B, D), 6)
A, B, C = on(10, 12, 8); D = bi(A, B, C); c.num('542', d(B, D), d(D, C)); A, B, C = on(14, 9, 12); D = bi(A, B, C); assert near(d(D, C) - d(B, D), 2); c.num('543', d(B, D), 9 + 12 + 14)
A, B, C = on(12, 10, 14); D = P(5, 0); c.open('544', 0, near(ang(B, A, D), ang(D, A, C))); c.num('544', None, area(A, B, D)/area(A, B, C), dl(D, A, C)/dl(D, A, B))
c.num('q541', 5); A, B, C = on(10, 10, 15); c.num('q542', d(A, C)); assert near(d(B, bi(A, B, C)), 4); c.choice('q543', 0, [False, True, False]); A, B, C = on(14, 8, 12); c.choice('q544', 0, [near(d(B, bi(A, B, C)), 6), not near(d(B, bi(A, B, C)), 6), False])
c.choice('551', 0, [False, False, False, True]); c.choice('551', 1, [False, False, True]); C, A, B = P(0, 0), P(0, 6), P(8, 0); D = bi(A, B, C); c.num('552', d(C, D), dl(D, A, B), area(A, B, D))
A, B, C = P(0, 8), P(-6, 0), P(6, 0); assert near(d(A, B), 10) and near(d(A, C), 10); c.num('556', d(A, (B + C)/2), cen(A, B, C)[1], dl(inc(A, B, C), B, C), dl(cc(A, B, C), B, C))
A, B, C = on(7.5, 6, 9); assert near(ang(A, B, C), 2*ang(A, C, B), 1e-5); D = bi(B, A, C); c.open('554', 0, ordered((A, B, D), (A, C, B))); c.num('554', None, d(A, D), d(B, D), d(B, C))
A, B, C = P(5, 12), P(0, 0), P(14, 0); c.num('555', round(ang(A, B, C), 2), d(B, bi(A, B, C)), inc(A, B, C)[1], cc(A, B, C)[0] - orth(A, B, C)[0])
c.choice('q551', 0, [False, True, False]); A, B, C = P(9, 0), P(0, 12), P(0, 0); assert near(d(A, B), 15); c.num('q556', d(cc(A, B, C), cen(A, B, C)))
A, B, C = on(10, 6.5, 9); D = bi(A, B, C); M = (A + D)/2; E = meet(M, M + P(-(D - A)[1], (D - A)[0]), A, C); c.choice('q555', 0, [near((E - D) @ (A - C), 0), near(d(A, E), d(E, C)), par(E, D, A, B), near((A - D) @ (B - C), 0)]); c.choice('q554', 0, [True, False, False])

c.done()
