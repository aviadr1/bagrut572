"""Independent check of the numbers in src/data/interactive/growth/**. Recomputes from the givens of each story."""
import numpy as np
from math import log as ln, exp, sqrt
from sympy import Rational as R, symbols, nsolve, log as L, diff, N
t = symbols('t', real=True)
def near(got, want, tol, what=''):
    assert abs(float(got) - want) <= tol, f'{what}: {float(got)} != {want}'
def root(expr, guess): return float(nsolve(expr, t, guess))

# --- 01-model
A = lambda d: 1000 + 1000 * d; B = lambda d: 2**d
assert A(20) == 21000 and B(20) == 1048576 and all(A(d) > B(d) for d in range(14)) and B(14) > A(14)
assert [3 * 2**k for k in range(4)] == [3, 6, 12, 24]
assert 3 * 3 == 9 and R('4.5')**2 == R('20.25')
w = R(810)
for _ in range(4): w /= 3
assert w == 10 and 810 * 81 == 65610 and R(810, 12) == R('67.5') and R(810, 27) == 30 and R(810, 4) == R('202.5') and 810 - 12 == 798
assert 5 * 2**6 == 320 and (5 * 2)**6 == 10**6
assert R(250) / 5 / 5 == 10 and 250 * 25 == 6250 and 250 - 10 == 240 and R(250, 10) == 25

# --- 02-percent-to-factor
assert 1000 * R(3, 2) * R(1, 2) == 750 and 1500 - 750 == 750
assert 200 - 200 * R(35, 100) == 130 == 200 * R('0.65') and 200 * R('0.35') == 70
for q, p in [('1.6', 60), ('1.06', 6), ('0.4', -60), ('0.94', -6), ('2.6', 160), ('1.07', 7), ('0.93', -7)]: assert (R(q) - 1) * 100 == p
d = R(4000)
for _ in range(3): d += d * R(10, 100)
assert d == 5324 and 4000 * R('1.3') == 5200 and 4000 * R('0.1')**3 == 4 and 4000 * R('1.1') * 3 == 13200 and 4000 * 10**3 == 4000000 and d - 5200 == 124
assert R('1.4') * R('0.75') == R('1.05') and R('1.4') * R('0.25') == R('0.35') and 100 * R('1.4') * R('0.75') == 105
near(900 * .88**2, 697, .5); assert 900 * R('0.12')**2 == R('12.96')
assert R(240) / R('0.8') == 300 and 240 * R('1.2') == 288 and 240 * R('0.8') == 192 and R(240) / R('0.2') == 1200

# --- 03-time
near(root(L(1.1) * t - L(4), 10), 14.55, .01); assert R(3) / R('0.1') == 30
f = lambda x: 500 * .84**x
near(f(5.2), 201.9, .05); near(f(5.3), 198.4, .05); near(root(500 * R('0.84')**t - 200, 5), 5.26, .005); near(300 / 80, 3.75, 0); near(500 - f(1), 80, 1e-9)
T = root(3000 * R('1.25')**t - 12000, 5); near(T, 6.21, .005); near(ln(4) / ln(1.25), T, 1e-9)
near(3000 * 1.25**6, 11444, .5); near(3000 * 1.25**7, 14305, .5); near(1.4 / .2, 7, 1e-9)
near(ln(.05) / ln(.7), 8.4, .005); near(.7**8, .058, .0005); near(.7**9, .04, .0005); assert .7**9 < .05 < .7**8
near(root(20 + 70 * R('0.9')**t - 41, 10), 11.43, .005); assert R(41, 20) == R('2.05')

# --- 04-half-life
g = lambda x: 90 * .5**(x / 4)
near(g(2), 63.6, .05); near(g(6), 31.8, .05); assert g(4) == 45
assert all(abs(g(s + 4) / g(s) - .5) < 1e-12 for s in range(9)); near(90 / 32, 2.8, .02); near(g(20), 90 / 32, 1e-9)
q = .5**(1 / 9); near(q, .9259, .00005); near(100 * (1 - q), 7.41, .005); near(50 / 9, 5.56, .005); near((1 - 50 / 900)**9, .6, .01); near(100 * q, 92.59, .005)
near(root(R(1, 2)**(t / 14) - R(15, 100), 30), 38.3, .05); near(ln(.15) / ln(.5), 2.737, .0005); assert 28 < 38.3 < 42
for h, T2 in [(lambda x: 2**(x / 5), 5), (lambda x: 2**(5 * x), .2), (lambda x: 4**(x / 5), 2.5)]: near(h(T2), 2, 1e-12)
near(root(R('1.12')**t - 2, 5), 6.12, .005); near(1.12**6, 1.97, .005)

# --- 05-two-measurements
near(sqrt(100 * 900), 300, 1e-9); near(100 * 9**(2 / 4), 300, 1e-9); near(9**.25, 1.73, .005)
q2 = R('101.25') / 45; assert q2 == R('2.25') == R('1.5')**2 and 45 / q2 == 20
# reactions of the widget: which grid states pass (almost) through one of the points
grid = [(a, round(1 + .1 * k, 1)) for a in range(5, 55, 5) for k in range(11)]
first = [(a, q) for a, q in grid if abs(a * q * q - 45) < 2.5]; second = [(a, q) for a, q in grid if abs(a * q**4 - 101.25) < 5]
assert (20, 1.5) in first and (20, 1.5) in second and len(first) > 3 and len(second) > 2 and [x for x in first if x in second] == [(20, 1.5)], (first, second)
v = [R(2000)]
for _ in range(3): v.append(v[-1] * R('0.7'))
assert v == [2000, 1400, 980, 686] and R(686, 2000) == R('0.343'); near(65.7 / 3, 21.9, 1e-9)
assert R(125, 80) == R('1.5625') == R('1.25')**2; near(1.5625**(1 / 6), 1.077, .0005)
assert R('0.8')**2 == 1 - R(36, 100); near(.82**2, .67, .005)
assert [7 * 3**k for k in range(5)] == [7, 21, 63, 189, 567] and 63 - (567 - 63) // 2 * 2 == -441 and R(9, 2)**2 == R('20.25')
assert 63 - (567 - 63) == -441   # f(0) on the straight line through the two points
assert 5000 * R(8000, 5000)**3 == 20480; near(5000 * 1.1**15, 20886, .5); near(1.6**.2, 1.1, .05)

# --- 06-compare
near(root(1000 * R('1.02')**t - 100 * R('1.2')**t, 14), 14.17, .005); near(1000 * 1.02**14.17, 1324, 1)
F, G = lambda x: 60 * .9**x, lambda x: 20 * 1.15**x
near(root(60 * R('0.9')**t - 20 * R('1.15')**t, 4), 4.48, .005); near(F(4.5), 37.3, .05); near(G(4.5), 37.5, .05)
assert min((abs(F(k / 10) / G(k / 10) - 1), k) for k in range(91))[1] == 45
T = root(6000 * R('1.26')**t - 2 * 9000 * R('1.05')**t, 5); near(T, 6.03, .005); near(T, ln(3) / ln(1.2), 1e-9); assert R('1.26') / R('1.05') == R('1.2')
near(root(6000 * R('1.26')**t - 9000 * R('1.05')**t, 2), ln(1.5) / ln(1.2), 1e-9); near(root(2 * 6000 * R('1.26')**t - 9000 * R('1.05')**t, -1), ln(.75) / ln(1.2), 1e-9)
assert 40 * R(1, 2)**9 == 5 * R(1, 2)**6 == R(5, 64) == R(40, 512)
assert 10 * 2**2 == 40 == R(640, 2**4) and 2**(4 + 2) == 64

# --- 07-rate-of-change
D = lambda e, x: float(N(diff(e, t).subs(t, x)))
near(D(1000 * 2**t, 0), 693, .5); near(D(1000 * 2**t, 1), 1386, .5)
e = 50 * 3**(t / 4); near(D(e, 0), 13.7, .05); near(D(e, 4), 41.2, .05); near(D(e, 4), 3 * D(e, 0), 1e-9); near(e.subs(t, 4), 150, 1e-9); near(ln(3) / 4, .27, .005)
e = 300 * R('1.4')**t; near(D(e, 0), 100.9, .05); near(ln(1.4), .336, .0005); near(D(e, 3), 277, .05); near((e.subs(t, 3) - 300) / 3, 174.4, .001); near(e.subs(t, 3), 823.2, .001)
near(D(600 * R('0.75')**t, 2), -97.1, .05); assert 600 * R('0.75')**2 == R('337.5') and R('337.5') / 4 == R('84.375') and 600 * R('0.25')**2 == R('37.5'); near(337.5 * -.3, -101.25, 1e-9)
near(exp(1500 / 5000), 1.35, .0005)
T = root(diff(e, t) - 250, 2); near(T, 2.70, .005); near(250 / (300 * ln(1.4)), 2.477, .0005)
near(ln(1.5), .405, .0006)

# --- 08-bagrut
area = 30 * 2**(8 // 4); assert area == 120 and 30 * 2**8 == 7680
s = root(120 * R('0.75')**t - 30, 4); near(s, 4.82, .005); near(8 + s, 12.82, .005); assert s < 5
near(120 * .75**3, 50.6, .05); near(120 * ln(2), 83.2, .05); near(D(30 * 2**(t / 4), 8), 20.8, .05); near(D(120 * R('0.75')**t, 0), -34.5, .05)
assert 90 / 30 + 8 == 11 and ln(.25) / ln(.25) + 8 == 9
S = 40 * R('1.25')**t + 200 * R('0.6')**t; T = root(diff(S, t), 3); near(T, 3.32, .005); near(-5 * ln(.6) / ln(1.25), 11.45, .005); near(ln(11.45) / ln(1.25 / .6), 3.32, .005)
assert D(S, 3) < 0 < D(S, 4)
xs = np.linspace(0, 12, 12001); near(xs[np.argmin(40 * 1.25**xs + 200 * .6**xs)], T, .002)
print('ok')
