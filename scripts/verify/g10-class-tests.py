"""Recomputes every answer of the grade 10 class tests from the text of the question, then every chain of numbers in the solutions.
uv run --with sympy python scripts/verify/g10-class-tests.py"""
import itertools, re, sys
from fractions import Fraction as F
import sympy as sp
from exam_common import load, check, Open, Choice
from g10_algebra_tex import T

sys.stdout.reconfigure(encoding='utf-8')
x, k, m, t, a, p = sp.symbols('x k m t a p', real=True)
S, Q = sp.sqrt, sp.Rational
deg = lambda v: v * 180 / sp.pi
P = lambda *c: sp.Point(*c)
def sol(e, v=x): return set(sp.solveset(e, v, sp.S.Reals))
def dist(A, B): return sp.sqrt((A[0] - B[0])**2 + (A[1] - B[1])**2)
def area(*pts): return abs(sum(A[0] * B[1] - B[0] * A[1] for A, B in zip(pts, pts[1:] + pts[:1]))) / sp.Integer(2)
def sl(A, B): return sp.Rational(B[1] - A[1], B[0] - A[0]) if all(isinstance(c, int) for c in (*A, *B)) else sp.nsimplify((B[1] - A[1]) / (B[0] - A[0]))
def mid(A, B): return ((A[0] + B[0]) / sp.Integer(2), (A[1] + B[1]) / sp.Integer(2))
def on(line, *pts): return all(sp.simplify(line.subs(x, A[0]) - A[1]) == 0 for A in pts)
def ang(A, B, C):
    u, v = (A[0] - B[0], A[1] - B[1]), (C[0] - B[0], C[1] - B[1])
    return deg(sp.acos((u[0] * v[0] + u[1] * v[1]) / (dist(A, B) * dist(C, B))))
def eq(a, b): return sp.simplify(a - b) == 0
def nroots(e, lo=-60, hi=400): return len([r for r in sol(e) if lo <= sp.N(r) <= hi])
def tangent(f, at): return sp.expand(f.diff(x).subs(x, at) * (x - at) + f.subs(x, at))
def kind(f, at, h=Q(1, 10), v=x):
    d = f.diff(v); L, G = sp.N(d.subs(v, at - h)), sp.N(d.subs(v, at + h))
    return 'max' if L > 0 > G else 'min' if L < 0 < G else 'none'
def crit(f, v=x): return {r for r in sp.solve(f.diff(v), v) if r.is_real}
def stats(tb):
    N = sum(tb.values()); mean = sum(sp.Integer(a) * b for a, b in tb.items()) / N
    return N, mean, sp.sqrt(sum((a - mean)**2 * b for a, b in tb.items()) / N), sorted(v for v, c in tb.items() for _ in range(c))
def med(d): n = len(d); return (sp.Integer(d[(n - 1) // 2]) + d[n // 2]) / 2
def quart(d, q):  # the rule of the site: whole place -> mean with the next one, otherwise round up
    pos = len(d) * q
    return Q(d[int(pos) - 1] + d[int(pos)], 2) if pos.denominator == 1 else sp.Integer(d[int(pos)])
E = {}

# ---- test 1
A, B, C = (-2, 6), (-6, -2), (6, 2); par = 2 * x - 10; kk = -x / 2 - 5
E['g10-test-1a-q1'] = [Open([on(2 * x + 10, A, B)]), Open([sl(A, B) * sl(A, C) == -1]), area(A, B, C), par.subs(x, 0),
    Open([on(par, C, (2, -6)), sl(A, B) == 2, on(kk, B, (2, -6)), sl(A, C) == -Q(1, 2), dist(A, B) == dist(A, C) == dist(B, (2, -6)) == dist(C, (2, -6))])]
E['g10-test-1a-q2'] = [Open([sol(3 * x**2 - 10 * x - 8) == {4, -Q(2, 3)}]), Open([sol((2 * x - 1) * (x - 5) - 3 * (x - 5)) == {5, 2}]),
    Open([{(r, 2 * r - 4) for r in sol(x**2 - 4 * x + 1 - 2 * x + 4)} == {(1, -2), (5, 6)}]), sp.solve(sp.discriminant(x**2 - 4 * x + 1 - 2 * x - m, x), m)[0],
    Open([sp.solveset(sp.discriminant(x**2 - 6 * x + 1 - m, x) > 0, m, sp.S.Reals) == sp.Interval.open(-8, sp.oo)])]
f = sp.expand((x + 2) * (x - 4)); g = -x**2 + 4 * x
E['g10-test-1a-q3'] = [Open([sp.solveset(f > 0, x, sp.S.Reals) == sp.Union(sp.Interval.open(-sp.oo, -2), sp.Interval.open(4, sp.oo))]), Open([f == x**2 - 2 * x - 8, f.subs(x, 0) == -8]),
    Open([crit(f) == {1}, f.subs(x, 1) == -9]), Open([sol(g) == {0, 4}, crit(g) == {2}, g.subs(x, 2) == 4]), Open([sp.solveset(g > f, x, sp.S.Reals) == sp.Interval.open(-1, 4)])]
# parallelogram AB=1, BC=2, angle C=70 (so angle A=70)
c70, s70 = sp.cos(sp.rad(70)), sp.sin(sp.rad(70)); A, B, D = (0, 0), (1, 0), (2 * c70, 2 * s70); C = (1 + D[0], D[1]); Ee = (2, 0); Fp = mid(B, C)
E['g10-test-1a-q4'] = [Open([abs(sp.N(dist(D, C) - dist(Ee, B))) < 1e-12, abs(sp.N(ang(C, D, Fp) - ang(B, Ee, Fp))) < 1e-9]), Open([abs(sp.N((Fp[0] - D[0]) * (0 - D[1]) - (Fp[1] - D[1]) * (2 - D[0]))) < 1e-12]),
    Open([abs(sp.N(dist(C, Fp) - 1)) < 1e-12]), Open([abs(sp.N(ang(A, D, Fp)) - 55) < 1e-9, abs(sp.N(ang(C, D, Fp)) - 55) < 1e-9])]
A, B, C, M = (-4, 0), (0, 8), (16, 0), (6, 0)
E['g10-test-1b-q1'] = [Open([on(2 * x + 8, A, B)]), Open([on(8 - x / 2, B, C), sl(A, B) * sl(B, C) == -1]), area(A, B, C), Open([mid(A, C) == M, dist(M, A) == dist(M, B) == dist(M, C) == 10]),
    Open([on(-(x - 6) / 2, M, (-2, 4)), on(2 * x + 8, (-2, 4)), mid(A, B) == (-2, 4)])]
E['g10-test-1b-q2'] = [Open([sol(2 * x**2 + 5 * x - 12) == {Q(3, 2), -4}]), Open([sol((x + 3)**2 - 7 * (x + 3)) == {-3, 4}]), Open([sol(sp.discriminant(x**2 + k * x + 16, x), k) == {8, -8}, sol(x**2 + 8 * x + 16) == {-4}, sol(x**2 - 8 * x + 16) == {4}]),
    Open([sol(x**2 + (12 - x)**2 - 74) == {5, 7}, 4 * 5 + 4 * 7 == 48]), Open([sol(x**2 + (12 - x)**2 - 70) == set()])]
f = sp.expand(a * (x - 1) * (x - 5)); f = f.subs(a, sp.solve(f.subs(x, 3) - 8, a)[0]); g = x**2 - 1
E['g10-test-1b-q3'] = [Open([2 * 3 - 1 == 5]), Open([sp.expand(f) == -2 * x**2 + 12 * x - 10]), Open([f.subs(x, 0) == -10, sp.solveset(f < 0, x, sp.S.Reals) == sp.Union(sp.Interval.open(-sp.oo, 1), sp.Interval.open(5, sp.oo))]),
    Open([sol(g) == {1, -1}, crit(g) == {0}]), Open([sp.solveset(f > g, x, sp.S.Reals) == sp.Interval.open(1, 3)])]
B, C, D, Ee, Fp = (-5, 0), (5, 0), (0, 0), (Q(-9, 5), Q(12, 5)), (Q(9, 5), Q(-12, 5))  # BE=4, DE=3
E['g10-test-1b-q4'] = [Open([dist(B, Ee) == 4, dist(D, Ee) == 3, dist(C, Fp) == 4, dist(D, Fp) == 3, ang(B, Ee, D) == 90]), Open([mid(B, C) == mid(Ee, Fp)]), 2 * S(4**2 + 3**2), area(B, Ee, C, Fp)]
# ---- test 2
A, B, C, D = (-2, 1), (3, 1), (6, 5), (1, 5)
E['g10-test-2a-q1'] = [Open([mid(A, C) == (2, 3)]), Open([mid(B, D) == mid(A, C)]), Open([dist(A, B) == dist(B, C) == 5, sl(A, C) * sl(B, D) == -1]), Open([on(-2 * x + 7, B, D)]), area(A, B, C, D)]
r = Q(2, 5); small = 84 * r**2 / (1 - r**2)
E['g10-test-2a-q2'] = [Open([Q(2, 2 + 3) == r]), 15 * r, small, small * Q(3, 2)]
g = -(x - 3)**4 + 16
E['g10-test-2a-q3'] = [Open([eq((-x**4).subs(x, x - 3) + 16, g)]), Open([crit(g) == {3}, kind(g, 3) == 'max', g.subs(x, 3) == 16]), Open([{r for r in sp.solve(g) if r.is_real} == {1, 5}, g.subs(x, 0) == -65]), Open([g.subs(x, 3 + t).equals(g.subs(x, 3 - t))]), Open([sp.maximum(g, x) == 16])]
f = x**2 + 2 * x - 8; cnt = lambda h: len(sol(f - h) | sol(f + h)) if h >= 0 else 0
E['g10-test-2a-q4'] = [Open([sol(f) == {-4, 2}, f.subs(x, -1) == -9, crit(f) == {-1}]), Open([abs(f.subs(x, -1)) == 9]), Open([sol(f - 7) | sol(f + 7) == {3, -5, -1 + S(2), -1 - S(2)}]), Open([[cnt(h) for h in (-1, 0, 5, 9, 12)] == [0, 2, 4, 3, 2]])]
A, B, C, D = (-2, -3), (6, 1), (3, 7), (-5, 3)
E['g10-test-2b-q1'] = [-3 + (-1 / sl(A, B)) * (-5 + 2), Open([mid(A, C) == mid(B, D)]), area(A, B, C, D), Open([on(-2 * x + 3, mid(A, B)), sl(A, B) * -2 == -1]), Open([on(-2 * x + 3, (-1, 5)), mid(D, C) == (-1, 5)])]
AD = Q(6 * 6, 9); BD = Q(6, 9) * 12
E['g10-test-2b-q2'] = [Open([BD**2 == 6**2 + AD**2 - 2 * 6 * AD * Q(6**2 + 9**2 - 12**2, 2 * 6 * 9)]), 9 - AD, 6 + AD + BD, (9 - AD) / 9]
f = x**3; g = 2 * (x + 1)**3 - 16; h = g + 14
E['g10-test-2b-q3'] = [Open([eq(2 * f.subs(x, x + 1) - 16, g)]), Open([{r for r in sp.solve(g) if r.is_real} == {1}, g.subs(x, 0) == -14]), Open([crit(g) == {-1}, kind(g, -1) == 'none', g.subs(x, 0) < 0]), Open([g.subs(x, -1) == -16]), Open([h.subs(x, 0) == 0, h.subs(x, 1) == 14, h.subs(x, -1) == -2])]
f = Q(14, 27) * (x**3 + Q(3, 2) * x**2 - 6 * x) - Q(32, 27)  # the cubic with extrema (-2,4), (1,-3)
def rr(e): return [sp.N(r) for r in sp.Poly(sp.nsimplify(e), x).sqf_part().real_roots()]  # different real roots
cnt = lambda h: len({round(float(sp.re(r)), 6) for s in (h, -h) for r in rr(f - s)})
E['g10-test-2b-q4'] = [Open([crit(f) == {-2, 1}, f.subs(x, -2) == 4, f.subs(x, 1) == -3]), Open([kind(f, -2) == 'max', kind(f, 1) == 'min', [round(float(sp.re(r)), 4) for r in sorted(rr(f), key=lambda z: sp.re(z))] == [-3.1668, -0.3567, 2.0235]]), cnt(2), Open([[cnt(h) for h in (Q(7, 2), 3, 4, 5, 1)] == [4, 5, 3, 2, 6]])]
# ---- test 3
H = 6 * sp.tan(sp.rad(55)); al = deg(sp.atan(H / 14))
E['g10-test-3a-q1'] = [6 / sp.cos(sp.rad(55)), 14 * H, al, 180 - (180 - 2 * al)]
A, B, C = (-1, 2), (7, 6), (2, 11)
E['g10-test-3a-q2'] = [deg(sp.atan(sl(A, B))), ang(B, A, C), area(A, B, C), 2 * area(A, B, C) / dist(A, C)]
f = 6 * x**2 - x**3
E['g10-test-3a-q3'] = [Open([sol(f) == {0, 6}]), Open([crit(f) == {0, 4}, kind(f, 0) == 'min', kind(f, 4) == 'max', f.subs(x, 4) == 32]), Open([f.subs(x, 0) == 0]), Open([[len(rr(f - h)) for h in (10, 40, -3)] == [3, 1, 1]]), Open([max((f.subs(x, v), v) for v in (-2, 0, 3)) == (32, -2), min((f.subs(x, v), v) for v in (-2, 0, 3)) == (0, 0)])]
d = 3 * (x + 1)**2 - 3; f = sp.integrate(d, x) - 2
E['g10-test-3a-q4'] = [Open([sol(d) == {-2, 0}, kind(f, -2) == 'max', kind(f, 0) == 'min']), Open([f.subs(x, -1) == 0, tangent(f, -1) == -3 * x - 3]), Open([len(sol(d - 5)) == 2, len(sol(d + 5)) == 0]), Open([f.subs(x, -2) == 2, f.subs(x, 0) == -2, len(rr(f)) == 3])]
s48, t48 = sp.sin(sp.rad(48)), sp.tan(sp.rad(48)); dc = 14 - 9 / t48
E['g10-test-3b-q1'] = [9 / s48, dc, 48 - deg(sp.atan(Q(9, 14))), dc * s48]
l = S(3) / 3 * (x + 2); yc = l.subs(x, 4); kl = -S(3) * (x - 4) + yc; xb = sp.solve(kl)[0]; M = ((4 + xb) / 2, yc / 2)
E['g10-test-3b-q2'] = [Open([eq(yc, 2 * S(3))]), xb, Open([eq(S(3) / 3 * -S(3), -1), eq((xb + 2) * yc / 2, 8 * S(3))]), 30 - deg(sp.atan(M[1] / (M[0] + 2)))]
f = -x**4 + 8 * x**2 + 9
E['g10-test-3b-q3'] = [Open([f.subs(x, -x) == f, sol(f) == {-3, 3}]), Open([crit(f) == {0, 2, -2}, kind(f, 2) == kind(f, -2) == 'max', kind(f, 0) == 'min', f.subs(x, 2) == 25]), Open([f.subs(x, 0) == 9]), next(h for h in range(-5, 30) if len(sol(f - h)) == 3), Open([max((f.subs(x, v), v) for v in (-1, 0, 2, 3)) == (25, 2), min((f.subs(x, v), v) for v in (-1, 0, 2, 3)) == (0, 3)])]
f = -x**3 + a * x**2 - 9 * x + 4; av = sp.solve(f.diff(x).subs(x, 1), a)[0]; f = f.subs(a, av); d = f.diff(x); sg = [sp.sign(d.subs(x, v)) for v in (0, 2, 4)]
opts = [Q(3, 2) * (x - 1) * (x - 3), x - 2, -Q(3, 2) * (x - 1) * (x - 3), -Q(3, 5) * (x - 3)**2]
E['g10-test-3b-q4'] = [Choice([[sp.sign(o.subs(x, v)) for v in (0, 2, 4)] == sg and o.subs(x, 1) == 0 for o in opts]), Open([d.subs(x, 0) < d.subs(x, 3) < d.subs(x, 2), f.subs(x, 1) == 0, f.subs(x, 3) == 4]), av, Open([tangent(f, 2) == 3 * x - 4, 4 * Q(4, 3) / 2 == Q(8, 3)])]
# ---- test 4
A, B, C, N, G, O = (2, 8), (-4, -4), (8, 2), (5, 5), (2, 2), (1, 1)
E['g10-test-4a-q1'] = [Open([dist(B, A) == dist(B, C) == S(180), mid(A, C) == N, on(x, B, N)]), Open([sl(B, N) * sl(A, C) == -1]), Open([tuple(Q(u + v + w, 3) for u, v, w in zip(A, B, C)) == G]), Open([dist(O, A) == dist(O, B) == dist(O, C)]), Open([on(x, O), eq(abs(2 * 1 - 1 + 4) / S(5), abs(1 - 2 * 1 - 4) / S(5))])]
f = x**2 * S(5 - x)
E['g10-test-4a-q2'] = [Open([sp.solveset(5 - x >= 0, x, sp.S.Reals) == sp.Interval(-sp.oo, 5)]), Open([set(sp.solve(f)) == {0, 5}]), Open([set(sp.solve(f.diff(x))) == {0, 4}, kind(f, 0) == 'min', kind(f, 4) == 'max', f.subs(x, 4) == 16, sp.N(f.diff(x).subs(x, 4.9)) < 0]),
    Open([sp.limit(f, x, -sp.oo) == sp.oo]), Open([[len([r for r in rr(x**4 * (5 - x) - h * h) if r <= 5]) for h in (1, 10, 15, 17)] == [3, 3, 3, 1]])]
s = sp.expand(144 - 12 * x / 2 - (12 - x) * 2 * x / 2 - 12 * (12 - 2 * x) / 2)
E['g10-test-4a-q3'] = [Open([(12 - 2 * x).subs(x, 6) == 0]), Open([s == x**2 - 6 * x + 72, area((0, 12), (2, 0), (12, 4)) == s.subs(x, 2)]), s.subs(x, *crit(s)), Open([s.subs(x, 0) == s.subs(x, 6) == 72])]
s = sp.expand(x * (x - 6)**2); tm = next(r for r in crit(s) if 0 < r < 6)
E['g10-test-4a-q4'] = [Open([True]), Open([s == x**3 - 12 * x**2 + 36 * x]), s.subs(x, tm) if kind(s, tm) == 'max' else None, sp.solve(tangent((x - 6)**2, tm))[0]]
A, B, C = (0, 12), (-5, 0), (9, 0); BDl = Q(14 * 13, 13 + 15)
E['g10-test-4b-q1'] = [Open([dist(A, B) == 13, dist(A, C) == 15, 9 + 5 == 14]), -5 + BDl, Q(-1) / sl(A, C) * (0 + 5), Open([area(A, (-5 + BDl, 0), (2, 0)) == 3, area(A, B, C) / 3 == 28])]
f = 8 * S(x) - 2 * x; ft = f.subs(x, sp.Symbol('u', positive=True)); u = sp.Symbol('u', positive=True)
E['g10-test-4b-q2'] = [Open([True]), Open([set(sp.solve(f)) == {0, 16}]), Open([sp.solve(ft.diff(u), u) == [4], kind(ft, 4, v=u) == 'max', ft.subs(u, 4) == 8]), Open([ft.subs(u, 20) < 0]), Open([eq(ft.diff(u).subs(u, 1), 2), ft.subs(u, 1) == 6, 2 * 4 + 4 == 12, 12 > 8])]
s = sp.expand(100 - x**2 - (10 - x)**2)
E['g10-test-4b-q3'] = [Open([eq(100 * (x / 10)**2, x**2)]), Open([s == 20 * x - 2 * x**2]), s.subs(x, *crit(s)), Open([crit(s) == {5}])]
dd = S(u) - u / 4
E['g10-test-4b-q4'] = [Open([set(sp.solve(S(x) - x / 4)) == {0, 16}]), Open([dd.subs(u, 4) > 0]), dd.subs(u, sp.solve(dd.diff(u), u)[0]), Open([S(u).diff(u).subs(u, 4) == Q(1, 4), Q(1, 4) * 4 + 1 == 2])]
# ---- test 5
kv = 20 - (1 + 1 + 6 + 3 + 1); N, mean, sd, d = stats({0: 1, 1: 1, 2: 6, 3: kv, 4: 3, 5: 1})
E['g10-test-5a-q1'] = [Open([kv == 8, Q(kv, 20) == Q(2, 5)]), Open([max((0, 1, 2, 3, 4, 5), key=d.count) == 3, med(d) == 3, d[-1] - d[0] == 5]), mean, sd, Open([len([v for v in d if abs(v - mean) < sd]) == 14])]
L = [3, 4, 4, 5, 5, 5, 5, 6, 6, 7]; N, mean, sd, _ = stats({v: L.count(v) for v in L})
E['g10-test-5a-q2'] = [Open([N == 10, mean == 5, eq(sd, S(Q(6, 5)))]), Open([sd < 3]), Open([4 + 2 == 6]), (10 * mean + 30 * 6) / 40]
wm = Q(30, 100) - Q(12, 100)
E['g10-test-5a-q3'] = [Q(55, 100) - wm, wm / Q(3, 10), wm / Q(55, 100), Open([Q(55, 100) * Q(3, 10) != wm])]
def boxes(n):  # every ordered draw with its probability
    for pb, box in ((F(1, 3), 'www bb'.replace(' ', '')), (F(2, 3), 'wbbbb')):
        for o in itertools.permutations(range(5), n): yield (pb == F(1, 3), ''.join(box[i] for i in o), pb / len(list(itertools.permutations(range(5), n))))
pr = lambda n, c: sum((q for A_, o, q in boxes(n) if c(A_, o)), F(0)); R = lambda v: Q(v.numerator, v.denominator)
E['g10-test-5a-q4'] = [R(pr(1, lambda A_, o: o == 'w')), R(pr(1, lambda A_, o: A_ and o == 'w') / pr(1, lambda A_, o: o == 'w')), R(pr(2, lambda A_, o: o == 'ww')), R(pr(2, lambda A_, o: o.count('w') == 1))]
fr = {1: 1, 2: 5, 3: 9, 5: 2}; kv = sp.solve(sum(v * c for v, c in fr.items()) + 4 * k - 3 * (sum(fr.values()) + k), k)[0]; N, mean, sd, d = stats({1: 1, 2: 5, 3: 9, 4: int(kv), 5: 2}); d2 = d[:-1]
E['g10-test-5b-q1'] = [kv, Open([med(d) == 3, quart(d, F(1, 4)) == 2, mean == 3]), sd, Open([Q(kv + 2, N) == Q(1, 4)]), Open([Q(sum(d2), len(d2)) < 3, med(d2) == 3])]
s1, s2 = stats(dict(zip(range(1, 6), (1, 3, 12, 3, 1)))), stats(dict(zip(range(1, 6), (6, 3, 2, 3, 6)))); s3 = stats(dict(zip(range(1, 6), (6, 3, 3, 3, 6))))
E['g10-test-5b-q2'] = [Open([s1[:2] == s2[:2] == (20, 3)]), Choice([s1[2] > s2[2], s2[2] > s1[2], s1[2] == s2[2]]), Open([eq(s1[2], S(Q(7, 10))), eq(s2[2], S(Q(27, 10)))]), Open([s3[1] == 3, s3[2] < s2[2]])]
busL = 36 - 12 - 4; bike = 150 - 60 - (busL + 30)
E['g10-test-5b-q3'] = [bike, Q(36, 150), Q(busL, 36), Open([Q(12, 60) != Q(36, 150)]), Q(12, 60) * 150 - 12 - 4]
pv = next(r for r in sp.solve(1 - (1 - p)**2 - Q(84, 100), p) if 0 <= r <= 1)
thr = [(o, sp.prod([pv if c else 1 - pv for c in o])) for o in itertools.product((0, 1), repeat=3)]; two = sum(q for o, q in thr if sum(o) == 2)
E['g10-test-5b-q4'] = [pv, 1 - thr[0][1], two, sum(q for o, q in thr if sum(o) == 2 and o[0]) / two]
# ---- year a
N, mean, sd, d = stats({25: 5, 35: 15, 45: 20, 55: 10})
E['g10-test-year-a-q1'] = [Q(20, N), mean, sd, Open([d[24] == d[25] == 45]), Q(15, N) * 360]
xx = (Q(49, 100) - Q(55, 100) * Q(4, 10)) / Q(45, 100)
E['g10-test-year-a-q2'] = [xx, Q(55, 100) * Q(6, 10) / (1 - Q(49, 100)), Open([Q(4, 10) != Q(49, 100)]), 2 * Q(49, 100) * Q(51, 100)]
def cards(n, c, given=lambda o: True): al = [o for o in itertools.permutations(range(1, 8), n) if given(o)]; return Q(sum(c(o) for o in al), len(al))
odd = lambda o: all(v % 2 for v in o)
E['g10-test-year-a-q3'] = [cards(2, odd), cards(2, lambda o: sum(o) % 2 == 0), cards(2, odd, lambda o: sum(o) % 2 == 0), cards(3, odd), cards(3, lambda o: sum(o) % 2 == 1)]
A, B, C, M = (6, 8), (0, 0), (12, 0), (6, 0); D = tuple(sp.Line(P(*A), P(*B)).projection(P(*M)).args)
E['g10-test-year-a-q4'] = [Open([dist(A, B) == dist(A, C) == 10, ang(B, D, M) == 90, ang(B, M, A) == 90]), dist(B, D), ang(A, B, C), area(B, D, M), Open([dist(M, mid(A, C)) == 5, sl((6, 0), (9, 4)) == sl(A, B)])]
A, B, C, D = (-4, -2), (8, 4), (0, 5), (-6, 2)
E['g10-test-year-a-q5'] = [Open([sl(A, B) * sl(A, D) == -1]), Open([on(x / 2 + 5, D, C), sl(D, C) == sl(A, B)]), area(A, B, C, D), ang(A, B, C), Open([mid(A, (-8, 6)) == D, mid(B, (-8, 6)) == C])]
f = x**3 - 9 * x**2 + 24 * x - 16; g = f - 4
E['g10-test-year-a-q6'] = [Open([crit(f) == {2, 4}, kind(f, 2) == 'max', kind(f, 4) == 'min', f.subs(x, 2) == 4, f.subs(x, 4) == 0]), Open([eq(f, (x - 1) * (x - 4)**2), f.subs(x, 0) == -16]), Open([sol(f) == {1, 4}]), Open([[len(rr(f - h)) for h in (-1, 0, 2, 4, 5)] == [1, 2, 3, 2, 1]]), Open([g.subs(x, 2) == 0, g.subs(x, 4) == -4])]
f = a * S(x + 1) - x; av = sp.solve(f.diff(x).subs(x, 8), a)[0]; f = f.subs(a, av)
E['g10-test-year-a-q7'] = [Open([av == 6]), Open([f.subs(x, 0) == 6]), Open([sp.solve(f.diff(x)) == [8], kind(f, 8) == 'max', f.subs(x, 8) == 10, f.subs(x, -1) == 1]), Open([True]), Open([eq(tangent(f, 3), x / 2 + Q(15, 2))])]
c2 = sp.expand(x**2 + (12 - x)**2); s = x * (12 - x) / 2
E['g10-test-year-a-q8'] = [Open([c2 == 2 * x**2 - 24 * x + 144]), Open([crit(c2) == {6}, S(c2.subs(x, 6)) == 6 * S(2)]), S(c2.subs(x, 6)) / 2, s.subs(x, *crit(s))]
# ---- year b
cum = [4, 10, 18, 38, 50]; fr = [b - a_ for a_, b in zip([0] + cum, cum)]; N, mean, sd, d = stats(dict(zip(range(5, 10), fr)))
E['g10-test-year-b-q1'] = [fr[3], Open([fr == [4, 6, 8, 20, 12], med(d) == 8, quart(d, F(3, 4)) == 8]), mean, sd, Open([mean - 1 == Q(66, 10), sd == Q(12, 10)])]
pv = sp.solve(p / 10 + Q(35, 100) * (1 - p) - Q(1, 5), p)[0]
E['g10-test-year-b-q2'] = [pv, (1 - pv) * Q(35, 100) / Q(1, 5), pv * Q(9, 10) / Q(4, 5), 3 * Q(1, 5) * Q(4, 5)**2, 1 - Q(4, 5)**3]
bo = Q(5, 10) + Q(4, 10) - Q(7, 10)
E['g10-test-year-b-q3'] = [bo, Open([Q(5, 10) * Q(4, 10) == bo]), Q(7, 10) - bo, bo / Q(7, 10), 36 / (1 - Q(7, 10))]
A, B, O = (0, 0), (15, 0), (Q(48, 5), Q(36, 5)); C = tuple(c * Q(5, 3) for c in O); D = (O[0] + (O[0] - 15) * Q(2, 3), O[1] * Q(5, 3))
E['g10-test-year-b-q4'] = [Open([dist(A, O) == 12, dist(D, O) == 6, dist(C, D) == 10, C[1] == D[1], dist(C, O) == 8, dist(B, O) == 9]), Open([ang(A, O, B) == 90]), ang(O, A, B), area(C, O, D) / area(A, O, B), area(A, B, C, D)]
A, B, C, Ee = (1, 7), (-3, -1), (7, -1), (-9, 7)
E['g10-test-year-b-q5'] = [Open([dist(C, A) == dist(C, B) == 10]), Open([on(-x / 2 + Q(5, 2), C, mid(A, B)), sl(A, B) == 2]), ang(A, C, B), Open([mid(C, Ee) == mid(A, B), dist(A, Ee) == dist(B, Ee) == 10]), area(A, C, B, Ee)]
f = x**4 - 4 * x**3
E['g10-test-year-b-q6'] = [Open([sol(f) == {0, 4}]), Open([crit(f) == {0, 3}, kind(f, 3) == 'min', kind(f, 0) == 'none', f.subs(x, 3) == -27]), Open([True]), Open([tangent(f, 1) == -8 * x + 5]), sp.minimum(f, x)]
q = 16 + 6 * x - x**2; f = S(q)
E['g10-test-year-b-q7'] = [Open([sp.solveset(q >= 0, x, sp.S.Reals) == sp.Interval(-2, 8)]), Open([f.subs(x, 0) == 4]), Open([sp.solve(f.diff(x)) == [3], f.subs(x, 3) == 5, kind(f, 3) == 'max']), Open([True]), Open([eq(tangent(f, 0), Q(3, 4) * x + 4)])]
f = 9 - x**2 / 4; s = sp.expand((12 + 2 * x) * f / 2); tm = next(r for r in crit(s) if 0 < r < 6)
E['g10-test-year-b-q8'] = [Open([sol(f) == {-6, 6}]), Open([eq(s, (6 + x) * f)]), s.subs(x, tm) if kind(s, tm) == 'max' else None, ang((-tm, f.subs(x, tm)), (-6, 0), (6, 0))]

tests = load('src/data/class-tests/index.ts', 'CLASS_TESTS')
good = check([q for e in tests for q in e['questions']], E)

# Every chain of numbers in the texts: the two sides of = are equal, and of \approx nearly equal.
done = skipped = wrong = 0; left = []
def num(s):
    if re.match(r"\s*[a-zA-Z]'?\(", s): raise ValueError('the value of a function')
    s = re.sub(r'(\d+(?:\.\d+)?)\^\\circ', r'(\1*pi/180)', s)
    s = re.sub(r'\\(sin|cos|tan)\s*(\([^()]*\))', r'\1\2', s)
    if re.search(r'(sin|cos|tan)', s):
        s = re.sub(r'\\cdot', '*', s); s = re.sub(r'\\d?frac\{([^{}]+)\}\{([^{}]+)\}', r'((\1)/(\2))', s); s = re.sub(r'\\d?frac(\w)\{([^{}]+)\}', r'(\1/(\2))', s); s = re.sub(r'(\d|\))(?=(sin|cos|tan))', r'\1*', s)
        return sp.sympify(s)
    if 'pi' in s: return sp.sympify(s.replace(r'\cdot', '*'))
    return T(s)
for e in tests:
    for q in e['questions']:
        for part in q['parts']:
            for text in part['solution']:
                for f_ in re.findall(r'(?<!\$)\$([^$]+)\$(?!\$)', text):
                    f_ = re.sub(r'\\(begin|end)\{aligned\}|&|\\\\|\\quad', '', f_)
                    sides = re.split(r'(\\approx|=)', f_)
                    vals = []
                    for s_ in sides[::2]:
                        try: v = num(s_); vals.append(v if not v.free_symbols else None)
                        except Exception: vals.append(None)
                    for i, op in enumerate(sides[1::2]):
                        if vals[i] is None or vals[i + 1] is None: skipped += 1; continue
                        done += 1; gap = abs(sp.N(vals[i] - vals[i + 1]))
                        if gap > (1e-9 if op == '=' else 0.006) : wrong += 1; left.append((q['id'], f_))
print(f'number chains: {done} checked, {skipped} with letters, {wrong} to look at')
for l_ in left: print('  ', *l_)
sys.exit(not good)
