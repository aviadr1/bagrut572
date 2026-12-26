"""uv run --with sympy --with numpy python scripts/verify/sequences.py
Answers are computed by listing terms, brute force, or solving the original conditions, not by the closed formulas of the solutions."""
from fractions import Fraction as F
from itertools import count

import sympy as sp
from complex_common import close, run

a, q, x = sp.symbols("a q x", real=True)


def geo(a1, q, n):
    out = [a1]
    for _ in range(n - 1):
        out.append(out[-1] * q)
    return out


def rec(a1, f, n):
    out = [a1]
    for _ in range(n - 1):
        out.append(f(out[-1]))
    return out


def solve(*eqs):
    return [(s[a], s[q]) for s in sp.solve([sp.together(e) for e in eqs], [a, q], dict=True) if s[a].is_real and s[q].is_real]


T = lambda n: a * q ** (n - 1)
INF = lambda first, ratio: first / (1 - ratio)
A, E = {}, {}

t = geo(5, 3, 7); A["01/0"] = t[1] / t[0]; A["01/1"] = t[6]
A["02/0"] = geo(7, 2, 20).index(896) + 1
[(a1, q1)] = solve(T(4) - 24, T(7) + 192); A["03/0"], A["03/1"] = q1, a1
s = solve(T(3) - 20, T(5) - 80); A["04/0"] = {1: 0, 2: 1}[len(s)]; A["04/1"] = next(geo(a1, q1, 6)[5] for a1, q1 in s if geo(a1, q1, 4)[3] < 0)
s = [z for z in solve(T(1) + T(4) - 27, T(2) + T(3) - 18) if z[0] * z[1] > z[0]]; assert len(s) == 1; A["05/1"], A["05/0"] = s[0]
s = [v for v in sp.solve((x + 1) ** 2 - (x - 3) * (2 * x + 8), x) if v - 3 > 0 and v + 1 > 0]; assert len(s) == 1; A["06/0"] = s[0]
f = lambda n: F(6 * 2 ** (3 * n), 3**n); A["07/0"] = all(f(n + 1) / f(n) == F(8, 3) for n in range(1, 30)); A["07/1"] = f(1)
A["08/0"] = sum(geo(2, 3, 7)); A["08/1"] = sum(geo(F(64), F(-1, 2), 7))
A["09/0"] = sum(geo(3, 2, 11)[5:11])
A["10/0"] = next(n for n in count(1) if sum(geo(4, 3, n)) == 4372); A["10/1"] = next(n for n in count(1) if sum(geo(4, 3, n)) > 100000)
[(q1, a1)] = [(k, F(45, sum(geo(1, k, 4)))) for k in range(1, 50) if F(45, sum(geo(1, k, 4))) * sum(geo(1, k, 8)) == 765]
A["11/0"], A["11/1"], A["11/2"] = q1, a1, sum(geo(a1, q1, 12)[8:])
S = lambda n, k: 5 ** (n + 1) + k
A["12/0"] = S(2, 7) - S(1, 7)
ks = [k for k in range(-200, 200) if S(1, k) != 0 and (S(2, k) - S(1, k)) ** 2 == S(1, k) * (S(3, k) - S(2, k))]; assert len(ks) == 1; A["12/1"] = ks[0]
A["13/0"] = sum(geo(27, 1 / 3, 200)); A["13/1"] = sum(geo(10, -0.4, 200))
A["14/0"] = sum(0.45 / 100**k for k in range(20))
q15 = lambda v: (2 * v + 1) / 5
opts = [lambda v: -3 < v < 2 and v != -0.5, lambda v: v < 2, lambda v: -2 < v < 3 and v != -0.5, lambda v: -3 <= v <= 2]
[A["15/0"]] = [i for i, o in enumerate(opts) if all(o(v / 4) == (0 < abs(q15(v / 4)) < 1) for v in range(-40, 40))]
A["15/1"] = sp.solve(sp.Rational(15, 2) - 3 / (1 - (2 * x + 1) / 5), x)[0]
[(a1, q1)] = [z for z in solve(a - 6 * (1 - q), a**2 - sp.Rational(36, 5) * (1 - q**2)) if abs(z[1]) < 1]; A["16/0"], A["16/1"] = q1, a1
q1 = sp.solve(1 - 3 * q / (1 - q), q)[0]; assert close(1, 3 * sum(geo(float(q1), float(q1), 200))); A["17/0"] = q1; A["17/1"] = 64 * (1 - q1) * q1**2
side = [12 / 2**k for k in range(100)]; A["18/0"] = sum(3 * v for v in side); A["18/1"] = sum(v * v * 3**0.5 / 4 for v in side)
t = geo(F(4), F(-3), 8)
A["19/0"] = t[2] / t[0]; alt = [v * (-1) ** i for i, v in enumerate(t)]; A["19/1"] = alt[1] / alt[0]; assert len({alt[i + 1] / alt[i] for i in range(7)}) == 1; A["19/2"] = (1 / t[1]) / (1 / t[0])
[(a1, q1)] = [(F(341, sum(geo(1, k, 10)[0::2])), k) for k in range(-20, 20) if k and F(341, sum(geo(1, k, 10)[0::2])) * sum(geo(1, k, 10)[1::2]) == 682]; A["20/0"], A["20/1"] = q1, a1
t = rec(3, lambda v: 4 * v - 6, 12); A["21/0"] = all(t[i + 1] - 2 == 4 * (t[i] - 2) for i in range(11)) and t[0] - 2 == 1; A["21/1"] = t[5]; A["21/2"] = sum(t[:6])
t = rec(F(10), lambda v: v / 2 + 3, 60)
c = sp.solve((t[1] + x) ** 2 - (t[0] + x) * (t[2] + x), x); assert len(c) == 1; A["22/0"] = c[0]; A["22/1"] = round(float(t[-1]), 9); A["22/2"] = next(i + 1 for i, v in enumerate(t) if v < F(601, 100))
t = [F(3)]
for n in range(1, 12): t.append(F(6 * 4**n) / t[-1])
A["23/0"] = all(t[i + 2] / t[i] == 4 for i in range(9)); A["23/1"] = t[1]; A["23/2"] = sum(t[:10])
t = rec(F(1, 2), lambda v: v / (3 - 2 * v), 10); b = [1 / v - 1 for v in t]
A["24/0"] = all(b[i + 1] == 3 * b[i] for i in range(9)) and b[0] == 1; A["24/1"] = t[4]; A["24/2"] = sum(1 / v for v in t[:7])
[(a1, q1)] = [z for z in solve(a - 27 * (1 - q), a - sp.Rational(27, 2) * (1 + q)) if abs(z[1]) < 1]
t = geo(F(int(a1)), F(int(q1.p), int(q1.q)), 60)
A["25/0"], A["25/1"], A["25/2"], A["25/3"] = q1, a1, float(sum(v * v for v in t[1::2])), next(n for n in count(1) if sum(t[:n]) > F(2699, 100))

# key numbers in the lessons
E["42 folds"] = 0.1e-6 * 2**41 < 384400 < 0.1e-6 * 2**42 and close(0.1e-6 * 2**41, 219900, 1e-3) and close(0.1e-6 * 2**42, 439800, 1e-3)
E["01 ex1"] = geo(3, 2, 10)[9] == 1536 and geo(3, 2, 10)[8] == 768
E["01 ex2"] = solve(T(3) - 12, T(6) - 96) == [(3, 2)] and set(solve(T(2) - 6, T(4) - 54)) == {(2, 3), (-2, -3)}
E["01 ex3"] = solve(T(1) + T(3) - 20, T(2) + T(4) - 40) == [(4, 2)]
E["01 ex4"] = sp.solve((x + 6) ** 2 - x * (x + 18), x) == [6]
E["01 ex5"] = 5 * 3**5 / (5 * 3**3) == 9
E["02 chess"] = sum(2**k for k in range(64)) == 2**64 - 1 and close(2**64, 1.84e19, 3e-3)
E["02 ex1"] = sum(geo(3, 2, 10)) == 3069 and sum(geo(1, -3, 6)) == -182
E["02 ex2"] = sum(geo(1, 2, 12)[4:12]) == 4080
E["02 ex3"] = sum(geo(1, 2, 3)) == 7 and sum(geo(1, 2, 6)) == 63
E["02 ex4"] = sum(geo(5, 2, 9)) == 2555 and sum(geo(5, 2, 17)) <= 10**6 < sum(geo(5, 2, 18))
Sb = lambda n: 4 * 3**n - 1
E["02 ex5"] = [Sb(1)] + [Sb(n) - Sb(n - 1) for n in (2, 3, 4)] == [11, 24, 72, 216]
E["03 table"] = close(0.5**10, 0.00098, 0.01) and close(0.9**10, 0.35, 0.01) and close(1.1**100, 13781, 1e-3) and abs(0.9**100 - 0.000027) < 1e-6 and close(0.5**100 * 1e31, 8, 0.02)
E["03 ex1"] = close(sum(geo(9, -1 / 3, 99)), 6.75) and close(4 / 11, 0.36363636363636)
E["03 ex2"] = [z for z in solve(a - 12 * (1 - q), a**2 - 48 * (1 - q**2)) if abs(z[1]) < 1] == [(6, sp.Rational(1, 2))]
E["03 ex3"] = close(sum(geo(32, 2**-0.5, 300)), 64 + 32 * 2**0.5) and close(64 + 32 * 2**0.5, 109.25, 1e-4) and close(sum(geo(64, 0.5, 99)), 128)
E["04 ex1"] = sum(geo(2, 3, 8)[0::2]) == 1640 and sum(geo(2, 3, 8)[1::2]) == 4920
E["04 ex2"] = close(sum(geo(24, 1 / 3, 99)), 36) and close(sum(geo(24, 1 / 3, 99)[1::2]), 9)
E["04 ex3"] = sum(F(1, v) for v in geo(1, 2, 6)) == F(63, 32)
E["04 shift"] = rec(1, lambda v: 3 * v + 4, 4) == [1, 7, 25, 79] == [3**n - 2 for n in range(1, 5)]
E["04 ex4"] = sum(rec(5, lambda v: 2 * v - 3, 10)) == 2076
E["04 ex5"] = rec(F(1), lambda v: v / (v + 2), 9) == [F(1, 2**n - 1) for n in range(1, 10)]
t = rec(1000, lambda v: 1.1 * v - 150, 13); E["04 loan"] = t[11] > 0 > t[12] and close(t[11], 1500 - 500 * 1.1**11)
run("sequences", A, E)
