"""Independent check of the numbers in src/data/interactive/sequences/**. Recomputes from the givens."""
from sympy import Rational as R, symbols, solve, real_roots, Poly, simplify, sqrt
q, x, n = symbols('q x n')
def real(expr): return sorted(set(real_roots(Poly(expr, q))))
def geo(a, r, k): return [a * r**i for i in range(k)]
def eq(got, want, what):
    assert simplify(got - want) == 0 if not isinstance(got, list) else got == want, f'{what}: {got} != {want}'

# --- 01-basics/03-two-terms
assert real(18 * q**3 - 486) == [3]
eq(R(18, 9), 2, 'a1'); eq(geo(2, 3, 6), [2, 6, 18, 54, 162, 486], 'sequence'); eq(R(18, 27), R(2, 3), 'wrong a1'); eq(18 * 9, 162, 'wrong a1'); eq(486 - 18, 468, 'difference'); eq(18 - 2 * 3, 12, 'subtracted')
assert real(10 * q**2 - 40) == [-2, 2]; eq(geo(-5, -2, 4), [-5, 10, -20, 40], 'negative'); eq(geo(5, 2, 4)[1::2], [10, 40], 'positive')
assert [real(q**3 - 8), real(q**2 - 16), real(q**3 + 8), real(q**4 - 16)] == [[2], [-4, 4], [-2], [-2, 2]]
assert real(12 * q**2 - 48) == [-2, 2]; eq(geo(3, 2, 5), [3, 6, 12, 24, 48], 'ordered')
assert real(5 * q**4 - 80) == [-2, 2]
for r in (2, -2): s = geo(R(5) / r, r, 6); assert s[1] == 5 and s[5] == 80
print('ok')

# --- 01-basics/01-find-ratio
eq(geo(2, 3, 4), [2, 6, 18, 54], 'next'); eq(geo(4, R(3, 2), 3), [4, 6, 9], 'q=1.5'); assert R(9, 4) == R(225, 100)
assert R(30, 12) == R(75, 30) == R(5, 2) and 12 * R(2, 5) == R(24, 5)
assert R(-10, 20) == R(5, -10) == R(-1, 2) and 5 * R(-1, 2) == R(-5, 2)
assert (R(10, 50), R(-6, 3), R(-6, -2), R(72, 36), 36 * 3) == (R(1, 5), -2, 3, 2, 108)
assert R(36, 48) == R(27, 36) == R(3, 4) and 27 * R(3, 4) == R(81, 4) and 27 / R(3, 4) == 36
# --- 01-basics/02-general-term
s = geo(6, 2, 10); assert s[2] == 24 and s[1] == 12 and s[7] == 768 and s[6] == 384 and 6 * 2**8 == 1536 and 6 * 2 * 7 == 84
assert geo(5, 2, 7)[-1] == 320 and geo(5, 2, 3)[2] == 20
s = geo(2, 3, 9); assert [i + 1 for i, v in enumerate(s) if v > 1000][0] == 7 and s[5] == 486 and s[6] == 1458
assert geo(3, -2, 5)[-1] == 48
# --- 01-basics/04-system
A = symbols('A')
def sys2(e1, e2): return sorted(((r[A], r[q]) for r in solve([e1, e2], [A, q], dict=True) if r[A].is_real and r[q].is_real), key=str)
assert sys2(A + A * q**2 - 10, A * q + A * q**3 - 30) == [(1, 3)]
eq((A * q + A * q**3 - 30) - (A + A * q**2 - 10), A * (q - 1) * (1 + q**2) - 20, 'subtracting')
assert (2, 5) in sys2(A * q - A - 8, A * q**2 - A - 48) and geo(2, 5, 3) == [2, 10, 50]
assert set(sys2(A + A * q + A * q**2 - 21, A * q - 6)) == {(3, 2), (12, R(1, 2))}; eq(6 + 6 * q + 6 * q**2 - 21 * q, 3 * (2 * q**2 - 5 * q + 2), 'quadratic')
# --- 01-basics/05-middle-term
assert solve((x + 4)**2 - x * (x + 12), x) == [4] and set(solve((3 * x)**2 - x * 2 * x**2, x)) == {0, R(9, 2)} and 2 * R(9, 2)**2 == R(81, 2)
assert set(solve(x**2 - 2 * (x + 4), x)) == {4, -2} and 12**2 == 8 * 18
# --- 01-basics/06-prove-geometric
eq([(k * k - k + 2) // 2 for k in (1, 2, 3, 4)], [1, 2, 4, 7], 'not geometric')
def ratio(a): return simplify(a.subs(n, n + 1) / a)
from sympy import Integer as I
n = symbols('n', positive=True, integer=True)
eq(ratio(4 * I(3)**(2 * n + 1)), 9, 'ratio'); eq(ratio(5 * n * I(2)**n), 2 * (n + 1) / n, 'ratio'); assert [2 * (k + 1) / k for k in (1, 2)] == [4, 3]
assert [ratio(2 * I(7)**(n - 1)), ratio(I(5)**(2 * n)), ratio(I(2)**(3 - n))] == [7, 25, R(1, 2)]; assert [k * 3**k for k in (1, 2, 3)] == [3, 18, 81] and R(81, 18) == R(9, 2)
# --- 01-basics/07-combined
assert set(solve(x**2 - 20 * x + 64, x)) == {4, 16}; s = geo(4, 2, 10); assert s[1] == 8 and s[2] == 16 and s[9] == 2048
eq(ratio(4 * I(2)**(n - 1) * I(5)**n), 10, 'b'); eq(geo(-2, 3, 5), [-2, -6, -18, -54, -162], 'falling')
print('lesson 1 ok')

from math import log
def S(a, r, k): return sum(geo(a, r, k))
# --- 02-finite-sum/01-formula
assert sum(2**k for k in range(7)) == 127 and S(1, 3, 4) == 40 and 81 / R(3) - R(1, 3) == R(80, 3)
assert geo(4, 3, 5) == [4, 12, 36, 108, 324] and S(4, 3, 5) == 484 and S(4, 3, 4) == 160 and R(4 * 3**5 - 1, 2) == R(971, 2)
assert S(3, -2, 4) == -15 and R(3 * -17, -3) == 17
assert [S(1, 5, 4), S(5, 1, 4), S(1, -5, 4), S(5, 5, 3)] == [R(5**4 - 1, 4), 20, R(5**4 - 1, -6), R(5 * 124, 4)] == [156, 20, -104, 155]
# --- 02/02-number-of-terms
assert min(k for k in range(1, 99) if S(1, 2, k) > 10**6) == 20 and S(1, 2, 20) == 1048575 and S(1, 2, 10) == 1023
assert S(7, 2, 7) == 889 and R(889, 7) == 127
assert min(k for k in range(1, 20) if S(2, 3, k) > 2000) == 7 and [S(2, 3, k) for k in (6, 7, 8)] == [728, 2186, 6560]
assert round(log(6) / log(1.2), 2) == 9.83 and round(1.2**9, 2) == 5.16 and round(1.2**10, 2) == 6.19
s = geo(4, 3, 6); assert s == [4, 12, 36, 108, 324, 972] and sum(s) == 1456 and sum(s[:5]) == 484 and 2 * 3**6 == 1458
# --- 02/03-partial-sum
s = geo(5, 2, 9); assert s[3] == 40 and len(s[3:]) == 6 and sum(s[3:]) == 2520 and (sum(s), sum(s[:3])) == (2555, 35) and sum(s[3:8]) == 1240 and s[4] == 80
assert [k for k in range(1, 7) if sum(geo(1, 2, 8)[k - 1:k + 2]) == 112] == [5] and sum(geo(1, 2, 8)[3:6]) == 56 and sum(geo(1, 2, 8)[5:8]) == 224
s = geo(3, 2, 6); assert s[0] + s[1] == 9 and s[4] + s[5] == 144
# --- 02/04-ratio-from-sums
s = geo(1, 4, 6); assert sum(s[:3]) == 21 and sum(s) == 1365 and R(1365, 21) == 65
eq((q**8 - 1) / (q**4 - 1), q**4 + 1, 'factor'); assert R(255, 15) == 17
def sums_ratio(k, v): return real(q**k + 1 - v)
assert [sums_ratio(3, 126), sums_ratio(2, 17), sums_ratio(3, -26), sums_ratio(4, 17)] == [[5], [-4, 4], [-3], [-2, 2]]
for k, v, r in ((3, 126, 5), (2, 17, -4), (3, -26, -3), (4, 17, -2)): assert R(S(1, r, 2 * k), S(1, r, k)) == v
assert real(3 * (1 + q + q**2) - 21) == [-3, 2] and geo(3, -3, 3) == [3, -9, 27]
assert S(3, 3, 2) == 12 and S(3, 3, 4) == 120 and geo(3, 3, 4) == [3, 9, 27, 81]
# --- 02/05-term-from-sum
T = lambda c, k: 2 * 5**k + c
assert T(-2, 1) == 8 and all(T(-2, k) - T(-2, k - 1) == 8 * 5**(k - 1) for k in range(2, 9)) and 130 - 90 == 40
assert [k for k in range(-6, 5) if R(T(k, 2) - T(k, 1), T(k, 1)) == 5] == [-2] and T(3, 2) - T(3, 1) == 40 and T(1, 1) == 11
assert solve(x - 4 * x + 6, x) == [2]
s = [R(2)]
for _ in range(6): s.append(solve(sum(s) + x - (4 * x - 6), x)[0])
assert all(b / a == R(4, 3) for a, b in zip(s, s[1:]))
# --- 02/06-combined
assert R(255, 15) == 17 and S(3, 4, 2) == 15 and S(3, 4, 4) == 255 and all(S(3, 4, k) == 4**k - 1 for k in range(1, 9))
s = geo(3, 4, 6); assert sum(s[3:]) == 4032 and s[3] == 192 and sum(s[4:]) == 3840 and sum(s) == 4095 and sum(s[2:5]) == 1008
assert min(k for k in range(1, 30) if 4**k - 1 > 10**5) == 9 and (4**8, 4**9) == (65536, 262144)
money = R(0)
for _ in range(3): money = (money + 500) * R(104, 100)
assert round(float(money)) == 1623 and [float(500 * R(104, 100)**k) for k in (1, 2, 3)] == [520, 540.8, 562.432]
print('lesson 2 ok')

def inf(a, r): assert abs(r) < 1, r; return R(a) / (1 - R(r))
def alg(lhs, rhs=0): return sorted(solve(lhs - rhs, x))
# --- 03-infinite-sum/01-convergence
assert 2.5e-5 < 0.9**100 < 3e-5 and [k for k in range(1, 99) if 0.9**k < 0.1][0] == 22
assert R(-6, 18) == R(2, -6) == R(-1, 3) and R(22, 20) == R(242, 220) == R(11, 10) and alg(2 * x**2 + 3 * x - 2) == [-2, R(1, 2)]
assert [float(v) for v in geo(1, R(-6, 5), 4)] == [1, -1.2, 1.44, -1.728]
# --- 03/02-formula
assert inf(R(1, 2), R(1, 2)) == 1 and inf(6, R(1, 2)) == 12
assert [k for k in range(1, 20) if 12 - S(6, R(1, 2), k) < R(1, 10)][0] == 7 and 12 - S(6, R(1, 2), 6) == R(3, 16)
assert inf(10, R(-1, 5)) == R(25, 3) and inf(10, R(1, 5)) == R(25, 2) and [S(10, R(-1, 5), k) for k in (2, 3)] == [8, R(42, 5)]
assert inf(R(27, 100), R(1, 100)) == R(3, 11) and R(1, 1 - 3) == R(-1, 2)
# --- 03/03-find-ratio
assert alg(25 * (1 - x) * x, 4) == [R(1, 5), R(4, 5)]
for r, a in ((R(1, 5), 20), (R(4, 5), 5)): assert inf(a, r) == 25 and a * r == 4
assert max(25 * (1 - R(k, 10)) * R(k, 10) for k in range(1, 10)) == R(25, 4) and inf(1, R(1, 4)) == R(4, 3)
assert alg((6 * (1 - x))**2 / (1 - x**2), 12) == [R(1, 2)] and inf(3, R(1, 2)) == 6 and inf(9, R(1, 4)) == 12
# --- 03/04-tail
assert inf(R(1, 2), R(1, 2)) == 1 and alg(3 * x / (1 - x), 1) == [R(1, 4)] and inf(R(3, 4), R(3, 4)) == 3
s = geo(48, R(1, 4), 4); assert [inf(v, R(1, 4)) for v in s] == [64, 16, 4, 1] and s[2] == 3
assert [k for k in range(1, 20) if 20 - S(10, R(1, 2), k) < R(1, 10)][0] == 8 and inf(10, R(1, 2)) == 20
# --- 03/05-parameter
def ok(f): return [k for k in range(-40, 41) if (v := f(R(k, 4))) is not None and abs(v) < 1]
span = lambda t: [k for k in range(-40, 41) if t(R(k, 4))]
assert ok(lambda t: (t - 2) / 3) == span(lambda t: -1 < t < 5) and max(k for k in range(-9, 9) if abs(R(k - 2, 3)) < 1) == 4
eq(1 / (1 - (x - 2) / 3), 3 / (5 - x), 'S(x)'); assert alg(3 / (5 - x), 6) == [R(9, 2)]
assert ok(lambda t: 3 / t if t else None) == span(lambda t: t > 3 or t < -3)
assert ok(lambda t: t / 2) == span(lambda t: -2 < t < 2) and ok(lambda t: 2 * t) == span(lambda t: -R(1, 2) < t < R(1, 2))
assert ok(lambda t: 2 / t if t else None) == span(lambda t: t > 2 or t < -2) and ok(lambda t: t - 3) == span(lambda t: 2 < t < 4)
# --- 03/06-combined
P = [(R(-6), R(0)), (R(6), R(0)), (R(0), 6 * sqrt(3))]
area = lambda t: abs((t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[2][0] - t[0][0]) * (t[1][1] - t[0][1])) / 2
side = lambda t: sqrt((t[1][0] - t[0][0])**2 + (t[1][1] - t[0][1])**2)
M = [tuple((P[i][k] + P[(i + 1) % 3][k]) / 2 for k in (0, 1)) for i in range(3)]
assert side(P) == 12 and simplify(side(M)) == 6 and simplify(area(M) / area(P)) == R(1, 4) and area(P) == 36 * sqrt(3)
assert inf(36, R(1, 2)) == 72 and inf(12, R(1, 2)) == 24 and inf(36, R(1, 4)) == 48 and R(8, 10)**2 == R(64, 100)
assert alg(18 * (1 - x) * (1 + x), 16) == [R(-1, 3), R(1, 3)]
for a, r in ((12, R(1, 3)), (24, R(-1, 3))): assert inf(a, r) == 18 and a + a * r == 16
print('lesson 3 ok')

# --- 04-recursion-and-subsequences/01-even-odd
s = geo(1, 3, 6); assert R(sum(s[1::2]), sum(s[::2])) == 3
s = geo(1, 2, 6); assert (sum(s[::2]), sum(s[1::2])) == (21, 42)
s = geo(5, 2, 8); assert (sum(s[1::2]), sum(s[::2]), sum(s)) == (850, 425, 1275) and S(10, 4, 8) == 218450 and S(10, 2, 4) == 150
assert inf(R(80, 3), R(1, 3)) == 40 and inf(R(80, 9), R(1, 9)) == 10
s = geo(3, 2, 7); assert sum(s[::2]) == s[0] + 2 * sum(s[1::2])
# --- 04/02-derived-sequences
inv = [R(1, v) for v in geo(2, 3, 4)]; assert all(b / a == R(1, 3) for a, b in zip(inv, inv[1:]))
s = geo(R(2), -3, 5)
for t, want in ((lambda k, v: v * v, 9), (lambda k, v: 1 / v, R(-1, 3)), (lambda k, v: (-1)**k * v, 3), (lambda k, v: 5 * v, -3)):
    b = [t(k, v) for k, v in enumerate(s)]; assert all(j / i == want for i, j in zip(b, b[1:]))
assert inf(36, R(1, 9)) == R(81, 2) and inf(6, R(1, 3)) == 9 and inf(36, R(1, 3)) == 54 and inf(6, R(1, 9)) == R(27, 4)
assert inf(8, R(3, 5)) == 20 and inf(8, R(-3, 5)) == 5 and alg((1 + x) / (1 - x), 4) == [R(3, 5)]
assert 1 + R(1, 3) + R(1, 9) == R(13, 9)
# --- 04/03-recursion
def rec(a, f, k):
    s = [R(a)]
    while len(s) < k: s.append(f(s[-1]))
    return s
s = rec(1, lambda a: 2 * a + 3, 7); assert s == [1, 5, 13, 29, 61, 125, 253] and [v + 3 for v in s] == geo(4, 2, 7) and sum(s[:5]) == 109 and S(4, 2, 5) == 124
assert [c for c in range(8) if R(5 + c, 1 + c) == R(13 + c, 5 + c) == R(29 + c, 13 + c)] == [3] and alg(2 * x + 3, x) == [-3] and alg(4 * x - 9, x) == [3]
for c in range(8):  # the reactions: ratios fall for c<3, rise for c>3
    a, b, d = R(5 + c, 1 + c), R(13 + c, 5 + c), R(29 + c, 13 + c); assert (a > b > d) if c < 3 else (a < b < d) if c > 3 else a == d
assert [v - 3 for v in rec(6, lambda a: 4 * a - 9, 5)] == geo(3, 4, 5)
# --- 04/04-combined
lake = lambda a: R(3, 2) * a - 100
s = rec(280, lake, 9); assert s[1] == 320 and s[2] == 380 and s == [200 + 80 * R(3, 2)**k for k in range(9)]
assert [i + 1 for i, v in enumerate(s) if v > 1000][0] == 7 and round(s[5]) in (807, 808) and alg(R(3, 2) * x - 100, x) == [200]
assert R(3, 2)**5 < 10 < R(3, 2)**6 and rec(150, lake, 3) == [150, 125, R(175, 2)] and rec(100, lake, 2)[1] == 50
s = [R(7)]
for k in range(1, 8): s.append(2 * R(9)**k / s[-1])
assert all(s[k + 2] / s[k] == 9 for k in range(6)) and s[1] / s[0] != s[2] / s[1]
print('lesson 4 ok')
