"""uv run --with sympy --with numpy python scripts/verify/sequences.py
Answers are computed by listing terms, brute force, or solving the original conditions, not by the closed formulas of the solutions."""
import math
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
# ---------- unit exercises, lesson 1 ----------
def pick(opts, cond):  # index of the only option that satisfies cond
    r = [i for i, o in enumerate(opts) if cond(o)]
    assert len(r) == 1, r
    return r[0]
isgeo = lambda t: all(F(t[i + 1]) / F(t[i]) == F(t[1]) / F(t[0]) for i in range(len(t) - 1))
gen = lambda f, n=8: [f(k) for k in range(1, n + 1)]
def seqs(*eqs, ok=lambda t: True):  # all real (a1, q) for the equations, filtered by a condition on the terms
    return [(a1, q1) for a1, q1 in solve(*eqs) if ok([a1 * q1**k for k in range(8)])]
pos = lambda t: all(v > 0 for v in t); up = lambda t: t[1] > t[0] and t[2] > t[1]; down = lambda t: t[1] < t[0] and t[2] < t[1]
def xs(cond, terms, ok=lambda t: True):
    r = [v for v in sp.solve(cond, x) if all(k != 0 for k in terms(v)) and ok(terms(v))]
    assert len(r) == 1, r
    return r[0]
tri = lambda *e: (e[1] ** 2 - e[0] * e[2])
A["101/0"] = 20 / 4; A["102/0"] = geo(F(81), F(27, 81), 4)[3]; A["103/0"] = -12 / 6
A["104/0"] = pick([[1, 4, 9, 16], [2, 6, 18, 54], [3, 6, 9, 12], [1, 2, 6, 24]], isgeo); A["105/0"] = 10 / (5 * 2**0.5); assert close(A["105/0"], 10 * 2**0.5 / 10)
t = [1000]
for _ in range(3): t.append(t[-1] - 0.2 * t[-1])
A["106/0"] = t[1] / t[0]; A["106/1"] = t[3]
A["107/0"] = -7 / 14; A["108/0"] = pick([[5, 5, 5], [1, -1, 1, -1], [2, 4, 6, 8], [16, 8, 4, 2]], lambda t: not isgeo(t)); A["109/0"] = 12 * F(-1, 3)
A["110/0"] = geo(2, -3, 5)[4]; A["111/0"] = geo(F(160), F(1, 2), 20).index(F(5, 4)) + 1; A["112/0"] = next(i + 1 for i, v in enumerate(geo(4, 3, 30)) if v > 10000)
A["113/0"] = next(i + 1 for i, v in enumerate(geo(1, 3**0.5, 30)) if close(v, 81 * 3**0.5)); A["114/0"] = geo(5, 2, 6)[5]
A["115/0"] = pick([lambda n: 2 * 3**n, lambda n: 2 * 3 ** (n - 1), lambda n: 6 ** (n - 1), lambda n: 3 * 2 ** (n - 1)], lambda f: gen(f, 3) == [2, 6, 18]); A["116/0"] = geo(1, 3, 9).index(243) + 1
[(_, A["117/0"])] = seqs(T(2) - 10, T(5) - 80); [(A["118/0"], _)] = seqs(T(3) - 18, T(6) - sp.Rational(2, 3)); [(a1, q1)] = seqs(T(5) - 7, T(8) - 56); A["119/0"] = a1 * q1**9
[(A["120/0"], _)] = seqs(T(2) + 4, T(6) + 64, ok=lambda t: all(v < 0 for v in t)); [(_, A["121/0"])] = seqs(T(3) - 5, T(5) - 45, ok=pos)
A["122/0"] = [1, 2, 6, 0].index(len(seqs(T(2) - 3, T(8) - 192))); A["123/0"] = F(12, 8)
[(A["124/1"], A["124/0"])] = seqs(T(1) + T(2) - 12, T(2) + T(3) - 36); [(a1, q1)] = seqs(T(1) + T(2) - 8, T(3) - T(1) - 16); A["125/0"] = a1 * q1**3
[(A["126/0"], _)] = seqs(T(1) + T(2) + T(3) - 21, T(4) + T(5) + T(6) - 168); [(A["127/0"], _)] = seqs(T(2) - 4, T(1) + T(2) + T(3) - 14, ok=down)
[(_, A["128/0"])] = seqs(T(1) * T(2) * T(3) - 216, T(1) + T(3) - 13, ok=up); [(_, A["129/0"])] = seqs(T(1) + T(2) - 6, T(3) + T(4) - 24, ok=pos)
A["130/0"] = pick(range(-20, 20), lambda k: k not in (0, -1) and k + k * k == 5 * (1 + k)) - 20; A["131/0"] = F(9, 3)
A["132/0"] = xs(tri(4, x, 25), lambda v: [4, v, 25], pos); A["133/0"] = xs(tri(x - 4, x, x + 8), lambda v: [v - 4, v, v + 8]); A["134/0"] = next(geo(3, k, 5)[2] for k in range(1, 9) if geo(3, k, 5)[4] == 48)
A["135/0"] = xs(tri(1, x + 1, 4 * x), lambda v: [1, v + 1, 4 * v]); A["136/0"] = xs(tri(2, x, x + 12), lambda v: [2, v, v + 12], lambda t: t[1] < 0)
A["137/0"] = xs(tri(9, x, 4), lambda v: [9, v, 4], lambda t: t[1] < 0)
A["138/0"] = pick([lambda x, y, z: 2 * y == x + z, lambda x, y, z: y * y == x * z, lambda x, y, z: y == x * z, lambda x, y, z: y * y == x + z], lambda c: all(c(*geo(F(m), F(k, 3), 3)) for m in (2, -5, 7) for k in (4, -2, 5))); A["139/0"] = xs(tri(x, 10, 50), lambda v: [v, 10, 50])
def ratio(f): t = gen(f); assert isgeo(t); return F(t[1]) / F(t[0])
A["140/0"] = ratio(lambda n: 4 * 7**n); A["141/0"] = ratio(lambda n: 3 * F(2) ** (1 - n)); A["142/0"] = ratio(lambda n: F(5 ** (2 * n), 2**n))
A["143/0"] = pick([lambda n: n * n, lambda n: 3 * n + 1, lambda n: 2 * 5**n, lambda n: 2**n + 3], lambda f: isgeo(gen(f)))
t = [v**0.5 for v in geo(4, 9, 4)]; A["144/0"] = all(close(t[i + 1] / t[i], 3) for i in range(3)); A["144/1"] = t[3]
A["145/0"] = ratio(lambda n: 6 ** (n + 2)); A["146/0"] = ratio(lambda n: (-1) ** n * 4**n)
A["147/0"] = pick([lambda n: 3 ** (2 * n + 2), lambda n: 3 ** (2 * n + 3), lambda n: 3 ** (2 * n + 1) + 1, lambda n: 3 ** (3 * n + 1)], lambda f: all(f(n) == 3 ** (2 * (n + 1) + 1) for n in range(1, 9)))
[(a1, q1)] = seqs(T(1) * T(5) - 144, T(2) + T(4) - 30, ok=lambda t: pos(t) and up(t)); A["148/0"], A["148/1"] = a1 * q1**2, q1; A["148/2"] = ratio(lambda n: F(int(a1) * int(q1) ** (n - 1), 3**n)) == F(2, 3)
A["149/0"] = xs(tri(x - 2, x + 2, 3 * x - 2), lambda v: [v - 2, v + 2, 3 * v - 2], pos); t = geo(4, 2, 40); A["149/1"] = t[9]; A["149/2"] = sum(v < 10**6 for v in t)
s = seqs(T(1) + T(3) - 5, T(5) - T(1) - 15); A["150/0"] = len(s); A["150/1"] = next(a1 * q1**5 for a1, q1 in s if q1 < 0)
[(a1, q1)] = seqs(T(1) + T(2) - 12, T(2) + T(3) - 36); t = geo(a1, q1, 15); b = [t[i] + t[i + 1] for i in range(14)]; A["151/0"] = all(b[i + 1] == q1 * b[i] for i in range(13)); A["151/1"] = a1; A["151/2"] = b.index(8748) + 1
[t] = [(i, j, 28 - i - j) for i in range(1, 28) for j in range(i + 1, 28) if 28 - i - j > j and j * j == i * (28 - i - j) and 2 * j == i + 24 - i - j]; A["152/0"], A["152/1"] = t[1], t[2]
t = gen(lambda n: 2 ** (n * n)); assert not isgeo(t); A["153/0"] = 1; A["153/1"] = ratio(lambda n: 2 ** ((n + 1) ** 2) // 2 ** (n * n))
A["154/0"] = sp.sqrt(64); [(A["155/0"], _)] = [z for z in solve(T(3) - 25 * T(1), T(1) + T(2) + 8) if z[1] < 0]; A["156/0"] = ratio(lambda n: (2 * 3 ** (n - 1)) ** 2)
[(a1, q1)] = seqs(T(2) + T(5) - 36, T(3) + T(6) - 72); t = geo(a1, q1, 20); A["157/0"] = a1; A["157/1"] = t.index(1024) + 1; A["157/2"] = t[0] * t[1] * t[2] * t[3] * t[4]
E["u1"] = seqs(T(2) - T(1) - 6, T(3) - T(1) - 24) == [(3, 3)] and set(seqs(T(1) + T(2) + T(3) - 26, T(2) - 6)) == {(2, 3), (18, sp.Rational(1, 3))} and geo(F(20), F(1, 2), 4)[3] == F(5, 2)
E["u1b"] = xs(tri(x - 2, x, x + 3), lambda v: [v - 2, v, v + 3]) == 6 and xs(tri(x, 2 * x, x**2), lambda v: [v, 2 * v, v**2]) == 4 and seqs(T(1) * T(3) - 36, T(1) + T(3) - 20, ok=lambda t: pos(t) and up(t)) == [(2, 3)]

# ---------- unit exercises, lesson 2 ----------
SS = lambda n: sum(T(k) for k in range(1, n + 1))  # the sum written out, term by term
least = lambda cond: next(n for n in count(1) if cond(n))
def diffs(S, n=7): return [S(1)] + [S(k) - S(k - 1) for k in range(2, n + 1)]
A["201/0"] = sum(geo(3, 2, 5)); A["202/0"] = sum(geo(7, 1, 20)); A["203/0"] = sum(geo(2, -5, 4)); A["204/0"] = sum(geo(5, 2, 6)); A["205/0"] = sum(geo(100, 1.1, 4))
A["211/0"] = sum(geo(1, 3, 5)); A["212/0"] = pick([lambda n: 3**n - 1, lambda n: 2 * (3**n - 1), lambda n: 3 ** (n - 1) - 1, lambda n: 2 * 3**n], lambda f: all(f(n) == sum(geo(2, 3, n)) for n in range(1, 8))); A["213/0"] = sum(geo(F(4), F(-1, 2), 3))
A["214/0"] = least(lambda n: sum(geo(1, 2, n)) == 255); A["215/0"] = least(lambda n: sum(geo(3, -2, n)) == -63); t = geo(5, 2, 20); t = t[: t.index(640) + 1]; A["216/0"], A["216/1"] = len(t), sum(t)
A["217/0"] = least(lambda n: sum(geo(10, 1.5, n)) > 1000); A["218/0"] = least(lambda n: sum(geo(F(1024), F(1, 2), n)) == 2046); A["219/0"] = least(lambda n: sum(geo(2, 2, n)) == 126)
A["220/0"] = pick([lambda n: True, lambda n: n % 2 == 1, lambda n: n % 2 == 0, lambda n: False], lambda c: all(c(n) == (sum(geo(1, -1, n)) == 0) for n in range(1, 12))); A["221/0"] = least(lambda n: sum(geo(1, 3, n)) == 1093)
A["222/0"] = 100 - 40; A["223/0"] = sum(2**n for n in range(4, 10)); A["224/0"] = sum(geo(1, 3, 10)[-4:]); t = geo(F(7, 7), 2, 9); assert sum(t[:3]) == 7; A["225/0"] = sum(t[6:9]); A["226/0"] = least(lambda k: sum(geo(1, 2, k + 4)[k - 1 :]) == 992)
A["227/0"] = len(range(4, 16)); t = geo(3, 5, 12); s_ = lambda n: sum(t[:n]); A["228/0"] = pick([s_(10) - s_(5), s_(10) - s_(4), s_(10) - s_(6), s_(9) - s_(4)], lambda v: v == sum(t[4:10])); t = geo(2, 3, 4); assert t[0] + t[1] == 8; A["229/0"] = t[2] + t[3]
[(A["230/1"], A["230/0"])] = seqs(SS(2) - 6, SS(4) - 30, ok=pos); [A["231/0"]] = [k for k in sp.real_roots(sp.Poly(sum(q**i for i in range(6)) - 28 * (1 + q + q**2), q)) if k != 0 and abs(sp.im(k)) == 0]
s = seqs(T(1) - 1, SS(3) - 13); A["232/0"] = next(q1 for a1, q1 in s if q1 > 1); A["232/1"] = next(sum(geo(a1, q1, 4)) for a1, q1 in s if q1 < 0)
[q1] = [k for k in range(-9, 10) if k and sum(geo(1, k, 10)) == 33 * sum(geo(1, k, 5)) and sum(geo(1, k, 5)) != 0]; A["233/0"] = 3 * q1**3
[(q1, a1)] = [(k, F(9, 1 + k + k * k)) for k in range(-9, 10) if k and F(9, 1 + k + k * k) * sum(geo(1, k, 6)) == -63]; A["234/0"], A["234/1"] = q1, a1
A["235/0"] = pick(range(0, 9), lambda k: k > 0 and sum(geo(1, k, 4)) == 10 * sum(geo(1, k, 2)))
A["236/0"] = pick([lambda q, n: 2, lambda q, n: q * q, lambda q, n: q**n, lambda q, n: q**n + 1], lambda f: all(F(sum(geo(5, k, 2 * n)), sum(geo(5, k, n))) == f(k, n) for k in (2, 3, -3) for n in (1, 3, 5))); A["237/0"] = F(12 - 3, 3)
A["238/0"] = 100 - 80; A["239/0"] = diffs(lambda n: 2**n - 1)[6]; t = diffs(lambda n: 3 * (4**n - 1)); assert isgeo(t); A["240/0"], A["240/1"] = t[0], F(t[1], t[0])
t = diffs(lambda n: n * n + 2 * n); A["241/0"] = t[4]; assert not isgeo(t) and len({t[i + 1] - t[i] for i in range(6)}) == 1 and t[1] != t[0]; A["241/1"] = 1
t = []
for n in range(6): t.append(3 + sum(t))  # S_n = 2a_n - 3  ->  a_n = S_(n-1) + 3
assert all(sum(t[: n + 1]) == 2 * t[n] - 3 for n in range(6)); A["242/0"], A["242/1"], A["242/2"] = t[0], isgeo(t), t[5]
A["243/0"] = diffs(lambda n: 5**n - 1)[1]; t = diffs(lambda n: 2 * 3**n - 1); assert not isgeo(t) and isgeo(t[1:]); A["244/0"] = 2; A["245/0"] = 7 - 1
[(q1, a1)] = [(k, F(26, 1 + k + k * k)) for k in range(-9, 10) if k and F(26, 1 + k + k * k) * sum(geo(1, k, 6)) == 728]; t = geo(a1, q1, 20); A["246/0"] = a1; A["246/1"] = least(lambda n: t[n - 1] > 10000); A["246/2"] = sum(t[3:8])
b = [2 * v + 1 for v in geo(3, 2, 8)]; A["247/0"] = 1 if not isgeo(b) and not isgeo(b[1:]) else None; A["247/1"] = sum(b)
a1 = F(488, 1 + 3**5); A["248/0"] = a1; A["248/1"] = sum(geo(a1, 3, 6)); S_ = rec(2, lambda v: 3 * v + 2, 9); t = diffs(lambda n: S_[n - 1]); A["249/0"], A["249/1"], A["249/2"] = t[1], isgeo(t), S_[6]
n, games = 256, []
while n > 1: games.append(n // 2); n //= 2
A["250/0"], A["250/1"] = len(games), sum(games)
bal, year, hist = 0, 0, []
while year < 20: bal = (bal + 1000) * 1.05; year += 1; hist.append(bal)
A["251/0"] = hist[9]; A["251/1"] = least(lambda n: hist[n - 1] > 20000)
A["252/0"] = sum(geo(1, 2, 10)) - sum(geo(1, 2, 9)); A["253/0"] = 5 * pick(range(0, 9), lambda k: k > 0 and sum(geo(1, k, 6)) == 9 * sum(geo(1, k, 3))); A["254/0"] = sum(geo(6, 2, 5))
E["u2"] = sum(geo(2, 3, 7)) == 2186 and geo(2, 3, 7)[6] == 1458 and set(seqs(T(1) - 2, SS(3) - 26)) == {(2, 3), (2, -4)} and sum(geo(2, 3, 3)) == 26 and sum(geo(2, 3, 7)[4:]) == 2106
E["u2b"] = seqs(SS(2) - 8, SS(4) - 80, ok=pos) == [(2, 3)] and sum(geo(2, 3, 8)[3:]) == 6534 and least(lambda n: sum(geo(2, 3, n)) > 50000) == 10
t = geo(F(2), F(3, 2), 9); E["u2 S=3a-4"] = all(sum(t[:n]) == 3 * t[n - 1] - 4 for n in range(1, 10))

# lesson 3: infinite sums are added up term by term, unknown ratios are found on a grid or from the original equation
inf = lambda a1, k: sum(geo(float(a1), float(k), 4000))
conv = lambda k: abs(k) < 1
inside = lambda e: [v for v in sp.real_roots(sp.Poly(e, q)) if 0 < abs(v) < 1]
[A["301/0"]] = [i for i, k in enumerate([1.2, -0.7, -1, -3]) if conv(k)]; A["302/0"] = F(-60, 100); assert 36 == -60 * F(-60, 100); A["302/1"] = 0
A["303/0"] = len(inside(4 * q**2 - 1)); [A["304/0"]] = inside(2 * q**2 - 7 * q + 3)
grid = [k / 20 for k in range(-19, 20) if k]
[A["305/0"]] = [i for i, f in enumerate([lambda k: 1 / k, lambda k: 2 * k, lambda k: k * k]) if all(conv(f(k)) for k in grid)]; assert not isgeo([v + 1 for v in geo(F(1), F(1, 2), 5)])
A["306/0"] = least(lambda n: 0.8**n < 0.01); A["307/0"] = sum(map(conv, [0.99, -0.99, 1, -1.01])); A["308/0"] = 2; [A["309/0"]] = inside(4 * q**2 - 9 * q + 2)
A["310/0"] = inf(6, 0.25); A["311/0"] = inf(6 * 3, 1 / 3)
h, way = 10.0, 10.0
for _ in range(300): h *= 0.6; way += 2 * h
A["312/0"] = way; A["313/0"] = inf(2 * 2**0.5, 2**-0.5); assert close(2 * 2**0.5 * 2**-0.5, 2) and close(2 * 2**-0.5, 2**0.5)
A["314/0"] = inf(5, 0.2); A["315/0"] = inf(0.7, 0.1); A["316/0"] = inf(12, -0.5); A["350/0"] = 0.1 + inf(0.02, 0.1)
[A["317/0"]] = inside(20 * (1 - q) - 5); [k] = [v for v in inside(27 * (1 - q) * q - 6) if v > sp.Rational(1, 2)]; A["318/0"] = 6 / k; assert close(inf(6 / k, k), 27)
A["319/0"] = sp.solve(a / (1 + sp.Rational(1, 5)) - 10, a)[0]
[k] = [v for v in inside(8 * (1 - q) * (1 + q) - 6) if v > 0]; A["320/0"] = 8 * (1 - k); assert close(inf(8 * (1 - k), k), 8)
ks = [v for v in inside(sp.numer(sp.cancel((3 * (1 - q)) ** 3 / (1 - q**3) - sp.Rational(108, 13))))]; [A["321/0"]] = ks; assert close(inf((3 * (1 - ks[0])) ** 3, ks[0] ** 3), 108 / 13)
A["322/0"] = sp.solve(a / (1 - sp.Rational(1, 3)) - 12, a)[0]; [A["323/0"]] = inside(6 * (1 - q) - 9); A["324/0"] = sum(v * v for v in geo(3, 0.5, 200))
A["325/0"] = sum(geo(54, 1 / 3, 200)[3:]); [A["326/0"]] = inside(2 * (1 - q) - q); assert close(1, 0.5 * inf(2 / 3, 2 / 3))
A["327/0"] = sum(geo(20, 0.5, 200)[3:]); [A["328/0"]] = [k for k in grid if k > 0 and close(1 + k, 3 * sum(geo(1, k, 900)[2:]))]
A["329/0"] = least(lambda n: sum(geo(1, 0.7, n)) > 0.99 * inf(1, 0.7)); A["330/0"] = sum(geo(10, 0.5, 200)[1:]); A["331/0"] = sum(geo(90, 0.1, 200)[2:])
[A["332/0"]] = [i for i, f in enumerate([lambda t, k: t[2] / (1 - k), lambda t, k: t[0] * k / (1 - k), lambda t, k: t[2] * k / (1 - k), lambda t, k: t[2] * k]) if all(close(f(geo(5, k, 3), k), sum(geo(5, k, 3000)[3:])) for k in (0.5, -0.3, 0.8))]


def domain(ratio, *opts):
    """index of the option that agrees with |ratio(x)| < 1 on a grid (points with ratio 0 or undefined are skipped)"""
    pts = [v / 8 + 0.01 for v in range(-60, 60)]
    [hit] = [i for i, o in enumerate(opts) if all(o(v) == conv(ratio(v)) for v in pts)]
    return hit


A["333/0"] = domain(lambda v: 3 * v, lambda v: -1 / 3 < v < 1 / 3, lambda v: -3 < v < 3, lambda v: v < 1 / 3, lambda v: -1 < v < 1)
A["334/0"] = max(v for v in range(-20, 20) if conv(v / 4)); A["334/1"] = inf(1, -4 / 3 / 4); A["335/0"] = sp.solve(1 / (1 - x) - 5, x)[0]
A["336/0"] = domain(lambda v: 1 / (v + 1), lambda v: -2 < v < 0, lambda v: v > 0, lambda v: v > 1, lambda v: v > 0 or v < -2)
pts = [v / 40 + 0.001 for v in range(1, 200)]; [A["337/0"]] = [i for i, (lo, hi) in enumerate([(0, 2), (2**0.5, 2), (3**0.5, 2), (2, 4)]) if all((lo < v < hi) == conv(v * v - 3) for v in pts)]
A["338/0"] = sum(1 for v in range(-20, 20) if v and conv(v / 3)); A["339/0"] = sp.solve(1 / (1 - 2 * x) - 3, x)[0]; assert conv(2 * A["339/0"])
A["340/0"] = domain(lambda v: (v + 1) / 2, lambda v: -1 < v < 1, lambda v: -2 < v < 2, lambda v: -3 < v < 1, lambda v: v < 1)
rad = geo(6, 2 / 3, 400); A["341/0"] = sum(2 * math.pi * v for v in rad); A["341/1"] = sum(math.pi * v * v for v in rad); A["341/2"] = least(lambda n: math.pi * rad[n - 1] ** 2 < 1)
[k] = [k for k in grid if close(sum(geo(1, k, 3)), 7 / 8 * inf(1, k))]; A["342/0"] = k; t = geo(12, k, 200); A["342/1"] = sum(t); A["342/2"] = sum(v * v for v in t); A["342/3"] = all(close(t[i], sum(t[i + 1 :])) for i in range(9))
A["343/0"] = inf(4, math.cos(math.pi / 6)); A["344/0"] = domain(lambda v: 1 / v, lambda v: -1 < v < 1, lambda v: v > 1, lambda v: v > 1 or v < -1, lambda v: v > 0)
s = [v for v in sp.solve(x / (1 - 1 / x) - sp.Rational(9, 2), x)]; [A["344/1"]] = [v for v in s if v.is_integer]; [k] = [1 / v for v in s if not v.is_integer]; A["344/2"] = k; assert close(inf(1 / k, k), 4.5) and close(inf(3, 1 / 3), 4.5)
[A["345/0"]] = [v for v in inside(18 * (1 - q) ** 2 - 8)]; A["345/1"] = 18 * (1 - A["345/0"]); assert close(inf(12, 1 / 3), 18)
A["347/0"] = inf(10, 0.5); A["348/0"] = F(1, 3) ** 2; [k] = inside(9 * (1 - q) - 6); A["349/0"] = 6 * k**2

E["u3"] = close(inf(9, -1 / 3), 6.75) and close(inf(0.36, 0.01), 4 / 11) and close(sum(v * v for v in geo(6, 0.5, 200)), 48) and inf(6, 0.5) == 12 and close(sum(geo(24, 0.5, 200)[2:]), 12)
E["u3b"] = least(lambda n: 16 - sum(geo(8, 0.5, n)) < 0.01) == 11 and close(inf(32, 2**-0.5), 64 + 32 * 2**0.5) and close(inf(1, 0.75), 4) and inside(9 * (1 - q) * q + 4) == [sp.Rational(-1, 3)] and close(inf(12, -1 / 3), 9)

# lesson 4: recursions are iterated from the rule, sums are added term by term
A["401/0"] = sum(geo(3, 2, 7)[0::2]); t = geo(1, 2, 11)[1::2]; A["402/0"], A["402/1"] = len(t), sum(t)
[(A["403/0"], A["403/1"])] = [(k, F(182, sum(geo(1, k, 6)[0::2]))) for k in range(-20, 20) if k and F(182, sum(geo(1, k, 6)[0::2])) * sum(geo(1, k, 6)[1::2]) == 546]
A["404/0"] = sum(geo(16, -0.5, 200)[1::2]); [k] = [k for k in range(-20, 20) if k and sum(geo(1, k, 7)[0::2]) == 85 and sum(geo(1, k, 7)[1::2]) == 42]; A["405/0"], A["405/1"] = k, geo(1, k, 7)[6]
t = geo(1, -3, 8)[1::2]; A["406/0"] = F(t[1], t[0]); t = geo(1, F(1, 4), 10); assert sum(t[1::2]) / sum(t[0::2]) == F(30, 120); A["407/0"] = F(1, 4)
A["408/0"] = F(2, 3); t = geo(20 / 3, 2 / 3, 300); assert close(sum(t), 20) and close(sum(t[1::2]), 8)
A["409/0"] = sum(F(1, v) for v in geo(3, 2, 4)); [(a1, k)] = solve(a - 30 * (1 - q), a - 20 * (1 + q)); A["410/0"], A["410/1"] = k, a1
t = geo(2, 3, 9); b = [t[i] * t[i + 1] for i in range(8)]; assert isgeo(b); A["411/0"] = F(b[1], b[0]); A["411/1"] = sum(b[:4])
hit = {m for m in range(1, 60) if all(sum(geo(F(m) / k**2, k, 5)) == 16 * sum(1 / v for v in geo(F(m) / k**2, k, 5)) for k in (F(2), F(1, 3), F(5, 2)))}; [A["412/0"]] = hit
[A["413/0"]] = [k for k in range(1, 100) if F(sum(v * v for v in geo(1, k, 4)), sum(geo(1, k, 4))) == F(17, 3)]
A["414/0"] = F(2, 3) ** 2; t = geo(F(1), F(-4), 3); A["415/0"] = (1 / t[1]) / (1 / t[0]); A["416/0"] = sum(v * (-1) ** i for i, v in enumerate(geo(1, 2, 6)))
t = geo(1, 2, 16); [A["417/0"]] = [i for i, c in enumerate([[5 * v for v in t[:5]], [v**3 for v in t[:5]], t[1::2], [v + 1 for v in t[:5]]]) if not isgeo(c)]
shift = lambda a1, f: [c for c in range(-300, 300) if (b := [v - c for v in rec(F(a1), f, 6)])[0] and all(b) and isgeo(b)]
f = lambda v: 3 * v - 2; A["418/0"] = rec(2, f, 4)[3]; [A["418/1"]] = shift(2, f)
t = rec(7, lambda v: 4 * v + 6, 8); A["419/0"] = isgeo([v + 2 for v in t]) and t[0] + 2 == 9; A["419/1"] = t[4]
t = rec(20.0, lambda v: v / 4 + 9, 200); A["420/0"] = t[-1]; A["420/1"] = sum(t[:4]); A["421/0"] = sum(rec(4, f, 6))
[A["422/0"]] = shift(3, lambda v: 5 * v - 8); A["423/0"] = rec(1, lambda v: 2 * v + 5, 4)[3]; A["424/0"] = rec(7, lambda v: 2 * v - 7, 50)[49]
drug = lambda v: F(6, 10) * v + 60; t = rec(F(60), drug, 60); A["425/0"] = 1; [A["425/1"]] = shift(60, drug); A["425/2"] = least(lambda n: t[n - 1] > 140); A["425/3"] = 0 if max(t) < 150 else None
t = rec(3, lambda v: 2 * v + 1, 60); A["426/0"] = isgeo([v + 1 for v in t]) and all(v == 2 ** (n + 2) - 1 for n, v in enumerate(t)); A["426/1"] = sum(t[1:8:2]); A["426/2"] = sum(1 / (v + 1) for v in t)
[(a1, k)] = [z for z in solve(a - 18 * (1 - q**2), a * q - 6 * (1 - q**2)) if z[0]]; t = geo(float(a1), float(k), 200); A["427/0"], A["427/1"] = k, a1; A["427/2"] = sum(v * v for v in t); A["427/3"] = sum(v * (-1) ** i for i, v in enumerate(t))
A["428/0"] = sp.solve(x * sp.Rational(105, 100) - 200 - x, x)[0]; t = [F(1)]
for n in range(1, 9): t.append(3 * 4**n / t[-1])
assert len({t[i + 2] / t[i] for i in range(7)}) == 1; A["429/0"] = t[2] / t[0]; A["430/0"] = geo(2, 5, 3)[2] + 3
t = geo(2, 3, 8); E["u4"] = sum(t[0::2]) == 1640 and sum(t[1::2]) == 4920 and sum(F(1, v) for v in geo(1, 2, 6)) == F(63, 32) and 2 - 6 + 18 - 54 + 162 == 122
E["u4b"] = close(inf(24, 1 / 3), 36) and close(sum(geo(24, 1 / 3, 200)[1::2]), 9) and close(inf(6, 0.5), 12) and close(inf(6, -0.5), 4) and sum(rec(5, lambda v: 2 * v - 3, 10)) == 2076
E["u4c"] = rec(F(1), lambda v: v / (v + 2), 8) == [F(1, 2**n - 1) for n in range(1, 9)] and rec(1, lambda v: 3 * v + 4, 4) == [1, 7, 25, 79]
t = rec(1000.0, lambda v: 1.1 * v - 150, 14); E["u4 debt"] = t[11] > 0 and 1.1 * t[11] < 150 and t[12] < 0 and close(t[6], 1500 - 500 * 1.1**6)

# full questions 351-354: terms are listed and added, unknowns are solved from the original conditions
for k in (F(1, 3), F(-2, 5)): t = geo(F(7), k, 12); assert isgeo([t[i] - t[i + 1] for i in range(11)]) and (t[1] - t[2]) / (t[0] - t[1]) == k
A["351/0"] = True; A["351/1"] = 24 / sum(v - w for v, w in zip(geo(1, 0.4, 300), geo(1, 0.4, 301)[1:]))
[k] = inside(576 * q - 216 * (1 - q**2)); t = geo(24, float(k), 200); assert close(sum(v * w for v, w in zip(t, t[1:])), 216); A["351/2"] = k
A["351/3"] = least(lambda n: sum(t[i] - t[i + 1] for i in range(n)) > 23.9)
A["352/0"] = domain(lambda v: (v - 3) / v if v else 9, lambda v: v > 3, lambda v: v > 1.5 and v != 3, lambda v: 0 < v < 3, lambda v: v < 1.5 and v != 0)
A["352/1"] = all(close(sum(geo(v, (v - 3) / v, 900)), v * v / 3) for v in (1.7, 2, 2.5, 4, 6, 9)); [A["352/2"]] = [v for v in sp.solve(x**2 / 3 - 12, x) if abs((v - 3) / v) < 1]
A["352/3"] = not [v for v in sp.solve(x**2 / 3 - sp.Rational(1, 2), x) if abs((v - 3) / v) < 1]; A["352/4"] = sum(geo(2, -0.5, 200)[1::2])
[(a1, k)] = [z for z in solve(a - 30 * (1 - q), 4 * a**2 - 720 * (1 - q**2)) if abs(z[1]) < 1]; cubes = geo(float(a1), float(k), 300); assert close(sum(cubes), 30) and close(sum(4 * v * v for v in cubes), 720)
A["353/0"] = k; A["353/1"] = sum(v**3 for v in cubes); A["353/2"] = sum(4 * v * v + v * v - w * w for v, w in zip(cubes, cubes[1:])); A["353/3"] = least(lambda n: sum(cubes[n:]) < 1)
[(a1, k)] = [(s * a0, z * s2) for s in (1, -1) for s2 in (1, -1) for z in [F(j, 60) for j in range(1, 60)] for a0 in [24 * (1 - z)] if s * a0 / (1 - z * s2) == 8]
A["354/0"] = k < 0; A["354/1"], A["354/2"] = k, a1; t = geo(float(a1), float(k), 300); assert close(sum(t), 8) and close(sum(map(abs, t)), 24)
A["354/3"] = sum(t[2 * i] * t[2 * i + 1] for i in range(140)); [A["354/4"]] = [n for n in range(1, 40) if close(sum(map(abs, t[n - 1 :])), 3 / 32)]

# the lesson openings: guitar frets, the money game, the yearly prize, the lake
fret = geo(65, 17 / 18, 13); E["open 01"] = [round(v, 1) for v in fret[:4]] == [65, 61.4, 58, 54.8] and round(fret[12], 1) == 32.7 and round(fret[11] - fret[12], 1) == 1.9 and [round(v, 2) for v in (62.29 / 65, 32.5 / 35.21)] == [.96, .92]
game = geo(1, 6, 10); E["open 02"] = sum(game[:5]) == 1555 and sum(game[:4]) == 259 and round(1296 / 1555, 2) == .83 and sum(game) > 12e6
prize = [10000 / 1.05**n for n in range(1, 3000)]; E["open 03"] = [round(prize[i]) for i in (0, 1, 49, 99)] == [9524, 9070, 872, 76] and [round(sum(prize[:n])) for n in (10, 50, 100)] == [77217, 182559, 198479] and close(sum(prize), 200000)
lake = rec(1000, lambda v: 1.2 * v - 250, 10); E["open 04"] = [round(v) for v in lake[:9]] == [1000, 950, 890, 818, 732, 628, 504, 354, 175] and lake[9] < 0 and all(close(1250 - v, 250 * 1.2**k) for k, v in enumerate(lake))

run("sequences", A, E)
