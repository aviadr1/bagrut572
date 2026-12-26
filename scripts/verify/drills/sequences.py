"""uv run --with sympy --with numpy python scripts/verify/drills/sequences.py
Terms are listed one by one and sums are brute force; infinite sums use 400 exact terms or a limit."""
from fractions import Fraction as F
import math
import sympy as sp
from common import run, same, smallest

x = sp.symbols("x", real=True)


def geo(a, q, n):
    out = [F(a)]
    while len(out) < n: out.append(out[-1] * F(q))
    return out


def rec(a, f, n):
    out = [F(a)]
    while len(out) < n: out.append(F(f(out[-1])))
    return out


inf = lambda terms: float(sum(terms))
big = lambda a, q: geo(a, q, 200)
sol = lambda e: [s for s in sp.solve(e, x) if s.is_real]
A = {}
A["d01"] = F(-12, 36)
A["d02"] = geo(5, 2, 6)[5]
A["d03"] = next(v for v in range(1, 200) if geo(v, 3, 5)[4] == 162)
s = set(sol(3 * x**4 - 48)); A["d04"] = [s == {2}, s == {2, -2}, s == {4, -4}, s == {16}]
A["d05"] = next(v for v in sol(x**2 - 100) if v > 0 and v / 4 == 25 / v)
A["d06"] = geo(F(6, 8), 2, 6)[1] * geo(F(6, 8), 2, 6)[5]; assert A["d06"] == (g := geo(F(-6, 27), -3, 6))[1] * g[5]
t = geo(5, 3, 6); A["d07"] = [all(f(n) == t[n - 1] for n in range(1, 7)) for f in (lambda n: 15 ** (n - 1), lambda n: 5 * 3**n, lambda n: 5 * 3 ** (n - 1), lambda n: 5 + 3 * (n - 1))]
f = lambda n: 7 * 5 ** (2 * n - 1); assert all(F(f(n + 1), f(n)) == F(f(2), f(1)) for n in range(1, 9)); A["d08"] = F(f(2), f(1))
A["d09"] = same(lambda q: (q**10 - 1) / (q**5 - 1), [lambda q: q**2, lambda q: q**5, lambda q: q**5 - 1, lambda q: q**5 + 1])
a = sp.symbols("a", real=True)
S = lambda n, q=x: sum(q**k for k in range(n))
r = sol(sp.numer(sp.cancel(S(6) / S(3))) - 28 * sp.denom(sp.cancel(S(6) / S(3)))); assert len(r) == 1; A["d10"] = r[0]
s = {v for v in sol(S(4) - 26 * S(2)) if S(2, v) != 0}; A["d11"] = [s == {5, -5}, s == {5}, s == {13}, s == {sp.sqrt(26), -sp.sqrt(26)}]
A["d12"] = F(200, S(4, 3))
g = geo(F(13, 7), 2, 9); assert sum(g[:3]) == 13; A["d13"] = sum(g[6:9])
S14 = lambda n: 3**n + 4; A["d14"] = S14(1)
S15 = lambda n: 2 * 3**n - 2; A["d15"] = S15(4) - S15(3)
A["d16"] = same(lambda n: 7**n - 7 ** (n - 1), [lambda n: 7, lambda n: 6 * 7 ** (n - 1), lambda n: 6 * 7**n, lambda n: 7 ** (n - 1)], (2, 3, 4))
t = [S14(1)] + [S14(n) - S14(n - 1) for n in range(2, 9)]; ratios = [F(q, p) for p, q in zip(t, t[1:])]
is_geo = len(set(ratios)) == 1; A["d17"] = [is_geo, is_geo and t[0] == 2, not is_geo and t[0] == 7, len(set(ratios[1:])) > 1]
def geometric_for(k):
    T = lambda n: 2 ** (n + 2) + k
    t = [T(1)] + [T(n) - T(n - 1) for n in range(2, 7)]
    return t[0] != 0 and len({F(q, p) for p, q in zip(t, t[1:])}) == 1
ks = [k for k in range(-60, 60) if geometric_for(k)]; assert len(ks) == 1; A["d18"] = ks[0]
g = geo(5, F(-1, 2), 4); A["d19"] = g[1] ** 2 / g[0] ** 2; assert g[3] ** 2 / g[2] ** 2 == A["d19"]
A["d20"] = inf(v * v for v in big(6, F(1, 3)))
v = inf(z * z for z in big(2, F(1, 2))); assert math.isclose(inf(big(2, F(1, 2))), 4); A["d21"] = [math.isclose(v, w) for w in (16, 8, 4, 16 / 3)]
A["d22"] = same(lambda q: (1 - q) ** 2 / (1 - q * q), [lambda q: (1 - q) / (1 + q), lambda q: 1, lambda q: (1 + q) / (1 - q), lambda q: 1 - q], (0.3, -0.6))
[A["d23"]] = sol(3 * (1 - x) - (1 + x))
A["d24"] = inf(big(32, F(1, 2))[3:])
g = big(7, F(1, 3)); n = 4; tail = inf(g[n:]); an, q1 = float(g[n - 1]), 1 / 3
A["d25"] = [math.isclose(tail, w) for w in (an / (1 - q1), an * q1 / (1 - q1), 7 * q1 / (1 - q1), an / (1 - q1) - 1)]
[A["d26"]] = sol(2 * (1 - x) - x); assert math.isclose(inf(geo(1, F(2, 3), 400)[1:]), 2)
A["d27"] = next(v for v in range(1, 99) if math.isclose(inf(big(v, F(2, 3))), 45))
A["d28"] = F(1, 3) ** 2
P = [(0, 0), (2, 0), (2, 2), (0, 2)]; mid = [((p[0] + q[0]) / 2, (p[1] + q[1]) / 2) for p, q in zip(P, P[1:] + P[:1])]
area = lambda p: abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1]))) / 2; A["d29"] = area(P) / area(mid)
R = [float(v) for v in big(6, F(1, 2))]; A["d30"] = sum(2 * math.pi * z for z in R); A["d31"] = sum(math.pi * z * z for z in R)
g = geo(3, 5, 6); A["d32"] = g[3] / g[1]
g = geo(3, -2, 9); A["d33"] = g[5] / g[2]; assert g[8] / g[5] == A["d33"]
g = geo(3, F(-2, 5), 4); A["d34"] = (1 / g[1]) / (1 / g[0])
g = geo(1, -3, 5); v = g[2] / g[0]; A["d35"] = [v == -9, v == 9, v == -6, v == -3]
A["d36"] = rec(2, lambda v: 3 * v - 1, 4)[3]
A["d37"] = same(lambda v: (5 * v + 8) + 2, [lambda v: 5 * v + 8, lambda v: 5 * v + 16, lambda v: v + 3, lambda v: 5 * v + 10])
A["d38"] = geo(2, 3, 5)[4] - 4
A["d39"] = sum(2 ** (n - 1) + 5 for n in range(1, 9))
g = geo(2, 2, 6); assert sum(g) == 126; v = sum(z - 3 for z in g); A["d40"] = [v == w for w in (108, 123, 144, 378)]
A["d41"] = next(v for v in range(-50, 50) if len(set(rec(v, lambda z: 3 * z - 10, 6))) == 1)
def ok42(c):
    b = [v + c for v in rec(1, lambda z: 4 * z + 9, 6)]
    return 0 not in b and len({q / p for p, q in zip(b, b[1:])}) == 1
cs = [c for c in range(-50, 50) if ok42(c)]; assert len(cs) == 1; A["d42"] = cs[0]
n = sp.symbols("n"); A["d43"] = sp.limit(8 * sp.Rational(1, 3) ** (n - 1) + 2, n, sp.oo)
A["d44"] = smallest(lambda n: 2 ** (n - 1) > 1000)
A["d45"] = smallest(lambda n: F(9, 3 ** (n - 1)) < F(2, 100))
def neighbours(a1, f, n):
    out = [F(a1)]
    while len(out) < n: out.append(F(f(len(out))) / out[-1])
    return out
f = lambda n: 3 * 2**n; g = neighbours(1, f, 9); at = lambda i: g[i - 1]; N = range(1, 7)
A["d46"] = [all(at(n + 1) * at(n + 2) == f(n) + 1 for n in N), all(at(n) * at(n + 1) == 3 * 2 ** (n + 1) for n in N), all(at(n + 1) * at(n + 2) == 3 * 2 ** (n + 1) for n in N), all(at(n + 1) * at(n + 2) == 6 * 2 ** (n + 1) for n in N)]
g = neighbours(2, lambda n: 5 * 9**n, 8); assert len({g[i + 2] / g[i] for i in range(6)}) == 1; A["d47"] = g[2] / g[0]
A["d48"] = neighbours(2, lambda n: 10 * 3 ** (n - 1), 4)[3]
g = [1, 2]
while len(g) < 8: g.append(3 * g[-2])
A["d49"] = sum(g)
g = [2, 5, 6, 15, 18, 45]; G = lambda t: len({F(q, p) for p, q in zip(t, t[1:])}) == 1
A["d50"] = [G(g), not G(g) and G(g[::2]) and G(g[1::2]), G(g), G(g[::2]) and not G(g[1::2])]
A["d51"] = same(lambda v: 1 / (v / (5 - 3 * v)), [lambda v: 5 / v - 3, lambda v: 5 / v - 3 * v, lambda v: 1 / 5 - 1 / (3 * v), lambda v: 5 - 3 / v])
g = rec(F(1, 3), lambda v: 1 / (4 / v - 3), 6); b = [1 / v - 1 for v in g]; assert len({q / p for p, q in zip(b, b[1:])}) == 1; A["d52"] = b[1] / b[0]
A["d53"] = 1 / (geo(2, 3, 4)[3] + 1)
A["d54"] = sum(2 ** (n - 1) + 3 for n in range(1, 7))
g = [v * (-1) ** i for i, v in enumerate(geo(3, F(1, 4), 5))]; assert g[2] / g[1] == g[1] / g[0]; A["d55"] = g[1] / g[0]
A["d56"] = inf(v * (-1) ** i for i, v in enumerate(big(16, F(1, 5))))
[A["d57"]] = [v for v in sol(1 + x - 3 * (1 - x)) if abs(v) < 1]
A["d58"] = inf(v * v for v in big(8, F(1, 2))[1::2])
g = big(8, F(1, 2)); assert math.isclose(inf(g), 16); A["d59"] = 16 - inf(g[:5])
g = big(5, F(1, 2)); assert math.isclose(inf(g), 10); A["d60"] = smallest(lambda n: sum(g[:n]) > F(999, 100))
g = geo(3, 2, 10); T = 3069; assert sum(g) == T; A["d61"] = [3 * 2**9 == T, F(3, -1) == T, F(3 * (2**10 - 1), 1) == T, 3 * 2 * 10 == T]
A["d62"] = len(range(5, 21))
qs = [F(3, 2), F(-1), F(-2), F(-6, 9)]; A["d63"] = [abs(q) < 1 for q in qs]
v = inf(big(12, F(-1, 4))); A["d64"] = [math.isclose(v, 16), math.isclose(v, 48 / 5), False, math.isclose(v, -16)]
run("sequences", A)
