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
