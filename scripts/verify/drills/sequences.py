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
s = set(sol(3 * x**4 - 48)); A["d04"] = [s == {2}, s == {2, -2}, s == {4, -4}, s == {16}]
A["d06"] = geo(F(6, 8), 2, 6)[1] * geo(F(6, 8), 2, 6)[5]; assert A["d06"] == (g := geo(F(-6, 27), -3, 6))[1] * g[5]
t = geo(5, 3, 6); A["d07"] = [all(f(n) == t[n - 1] for n in range(1, 7)) for f in (lambda n: 15 ** (n - 1), lambda n: 5 * 3**n, lambda n: 5 * 3 ** (n - 1), lambda n: 5 + 3 * (n - 1))]
A["d09"] = same(lambda q: (q**10 - 1) / (q**5 - 1), [lambda q: q**2, lambda q: q**5, lambda q: q**5 - 1, lambda q: q**5 + 1])
a = sp.symbols("a", real=True)
S = lambda n, q=x: sum(q**k for k in range(n))
r = sol(sp.numer(sp.cancel(S(6) / S(3))) - 126 * sp.denom(sp.cancel(S(6) / S(3)))); assert len(r) == 1; A["d10"] = r[0]
s = {v for v in sol(S(4) - 26 * S(2)) if S(2, v) != 0}; A["d11"] = [s == {5, -5}, s == {5}, s == {13}, s == {sp.sqrt(26), -sp.sqrt(26)}]
A["d12"] = F(200, S(4, 3))
g = geo(F(5, 4), 3, 6); assert sum(g[:2]) == 5; A["d13"] = sum(g[4:6])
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
[A["d26"]] = sol((1 - x) - 4 * x); assert math.isclose(inf(geo(1, F(1, 5), 100)[1:]), 1 / 4)
A["d27"] = next(v for v in range(1, 99) if math.isclose(inf(big(v, F(2, 3))), 45))
A["d28"] = F(1, 3) ** 2
P = [(0, 0), (2, 0), (2, 2), (0, 2)]; mid = [((p[0] + q[0]) / 2, (p[1] + q[1]) / 2) for p, q in zip(P, P[1:] + P[:1])]
area = lambda p: abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1]))) / 2; A["d29"] = area(P) / area(mid)
R = [float(v) for v in big(8, F(1, 2))]; A["d30"] = sum(2 * math.pi * z for z in R); A["d31"] = sum(math.pi * z * z for z in R)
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
# combined questions of lessons 1-2
for q in (2, F(1, 3)): g = geo(20 / F(q) ** 4, q, 7); assert g[2] * g[6] == 400
A["d65"] = g[4]
A["d66"] = max(sol(6 / x + 6 * x - 20))
g = geo(3, 2, 5); b = [v / F(5) ** (i + 1) for i, v in enumerate(g)]; assert G(b); A["d67"] = b[1] / b[0]
s = {v for v in sol((x + 2) ** 2 - (x - 1) * (2 * x + 4)) if 0 not in (v - 1, v + 2, 2 * v + 4)}; assert len(s) == 1; v = A["d69"] = s.pop()
p1, m1, n1 = 3, 6, 12  # the terms for x = 4: only the true condition holds
assert (v - 1, v + 2, 2 * v + 4) == (p1, m1, n1)
A["d68"] = [2 * m1 == p1 + n1, m1**2 == p1 + n1, m1**2 == p1 * n1, m1 == p1 * n1]
A["d70"] = sum(z < 1000 for z in geo(3, 2, 40))
g = geo(7, 3, 6); A["d71"] = [all(g[i] + g[i + 1] == f(g[i], i + 1) for i in range(5)) for f in (lambda t, n: t * 4, lambda t, n: t * (1 + 3**n), lambda t, n: 2 * t + 3, lambda t, n: t * t * 3)]
def pairs(e1, e2):
    return [(s[a], s[x]) for s in sp.solve([e1, e2], [a, x], dict=True) if s[a].is_real and s[x].is_real]
r = pairs(a + a * x - 15, a * x + a * x**2 + 30); assert len(r) == 1; A["d72"] = r[0][1]
A["d73"] = F(20, sum(geo(1, 4, 2)))
A["d74"] = next(i + 1 for i, v in enumerate(geo(5, 2, 30)) if v == 640)
r = pairs(a + a * x**3 - 28, a * x + a * x**4 - 84); assert len(r) == 1; A["d75"] = r[0][1]
A["d76"] = F(30, geo(1, 2, 4)[1] + geo(1, 2, 4)[3])
for q in (3, -2, F(1, 5)): assert math.prod(geo(F(2) / F(q) ** 2, q, 5)) == 32
A["d77"] = math.prod(geo(F(1, 2), 2, 5))
b1, c1 = 9, 27  # an arithmetic triple a, b, c-6 by construction: a = 2b - (c-6)
a1 = 2 * b1 - (c1 - 6); A["d78"] = [b1**2 == a1 * (c1 - 6), 2 * b1 == a1 + c1 + 6, 2 * (b1 - 6) == a1 + c1, 2 * b1 == a1 + c1 - 6]
A["d79"] = next(v for v in range(-50, 50) if 2 * v == (14 - v) - 2)
A["d80"] = next(20 - v for v in range(1, 20) if v * (20 - v) == 36 and v < 6)
g = geo(3, 4, 6); A["d81"] = [all(sum(g[: n + 1]) - sum(g[:n]) == f(n) for n in range(1, 6)) for f in (lambda n: g[n - 1], lambda n: g[n], lambda n: g[0], lambda n: 4)]
A["d82"] = next(v for v in range(-50, 50) if v == 3 * v - 4)
t = [F(2)]
for _ in range(6): t.append(F(sum(t) + 4) / 2)  # S + t = 3t - 4
assert all(sum(t[:n]) == 3 * t[n - 1] - 4 for n in range(1, 7)) and G(t); A["d83"] = t[1] / t[0]
A["d84"] = F(39, sum(geo(1, 3, 3)))
A["d85"] = smallest(lambda n: 2 * 3 ** (n - 1) > 5000)
A["d86"] = sum(geo(1, 2, 7)[2:7])
g = [5 * v for v in geo(3, 4, 5)]; assert G(g); A["d87"] = g[1] / g[0]
g = [2**n + 1 for n in range(1, 8)]; A["d88"] = [G(g) and F(g[1], g[0]) == 2, G(g) and F(g[1], g[0]) == 3, not G(g) and not G(g[1:]), not G(g) and G(g[1:])]
g = [F(50 * k, 55) for k in range(1, 11)]; assert sum(g) == 50; A["d89"] = sum(3 * v - 2 for v in g)
def by_sums(a1, f, n):
    S = rec(a1, f, n); return [S[0]] + [q - p for p, q in zip(S, S[1:])]
A["d90"] = by_sums(3, lambda v: 2 * v + 5, 2)[1]
t = by_sums(2, lambda v: 4 * v + 1, 8); assert G(t[1:]) and G(by_sums(1, lambda v: 4 * v + 1, 8)); A["d91"] = t[2] / t[1]
A["d92"] = [G(t), not G(t) and t[1] / t[0] == F(7, 2), False, t[1] == 4 * t[0]]
m = F(0)
for _ in range(3): m = (m + 2000) * F(11, 10)
A["d93"] = 2000 * F(11, 10) ** 3; k = F(11, 10)
A["d94"] = [m == v for v in (2000 * (k + k**2 + k**3), 2000 * (1 + k + k**2), 6000 * k**3, 6000 * k)]
A["d95"] = smallest(lambda n: k**n > 2)
# lesson 3
area = lambda R: math.pi * R * R
A["d96"] = area(3) / area(4)
A["d97"] = sum(2 * math.pi * float(R) for R in big(5, F(4, 5)))
A["d98"] = smallest(lambda n: 16 * math.pi / 4 ** (n - 1) < 0.5)
A["d99"] = same(lambda q: sum(5 * q**k for k in range(3)) / sum(5 * q**k for k in range(400)), [lambda q: q**3, lambda q: 1 / (1 - q**3), lambda q: 1 - q**3, lambda q: (1 - q) ** 3], (0.3, -0.6))
[A["d100"]] = [v for v in sol(27 * (1 - x**3) - 26) if abs(v) < 1]
[A["d101"]] = sol((1 - x) - x)
A["d102"] = same(lambda v: v / v**2, [lambda v: v, lambda v: 1 / v, lambda v: -1, lambda v: 1 / v**2])
P = [k / 10 for k in range(-40, 41) if k]; conv = {v for v in P if abs(1 / v) < 1}
A["d103"] = [conv == {v for v in P if f(v)} for f in (lambda v: -1 < v < 1, lambda v: v > 1, lambda v: -1 < v < 1, lambda v: v > 1 or v < -1)]
r = [v for v in sol(x**2 - 4 * (x - 1)) if abs(1 / v) < 1]; assert len(r) == 1 and math.isclose(inf(big(2, F(1, 2))), 4); A["d104"] = r[0]
# lesson 4
w = [F(50)]  # daily story: evaporation first, then 50 litres
for _ in range(5): w.append(w[-1] - w[-1] / 5 + 50)
A["d105"] = [all(f(p) == q for p, q in zip(w, w[1:])) for f in (lambda v: v / 5 + 50, lambda v: F(4, 5) * (v + 50), lambda v: v + 50 - 20, lambda v: F(4, 5) * v + 50)]
A["d106"] = round(float(rec(7, lambda v: F(4, 5) * v + 40, 150)[-1]), 9)
A["d107"] = smallest(lambda n: 200 - 160 * F(4, 5) ** (n - 1) > 150)
t = [v - 2 for v in geo(3, 3, 6)]; assert t[0] == 1; A["d108"] = [all(f(n) == t[n - 1] for n in range(1, 7)) for f in (lambda n: 3**n - 2, lambda n: 3**n + 2, lambda n: 3 ** (n - 1) - 2, lambda n: 3 * 3**n - 2)]
A["d109"] = sum(3**n - 1 for n in (2, 4, 6))
A["d110"] = inf(1 / v for v in big(6, 3))
g = big(F(32, 3), F(1, 3)); assert math.isclose(inf(g[::2]), 12) and math.isclose(inf(g[1::2]), 4); A["d111"] = g[1] / g[0]
A["d112"] = 16 / inf(big(1, F(1, 2))[::2])
g = big(F(40, 3), F(1, 3)); assert math.isclose(inf(g[::2]), 15) and math.isclose(inf(g[1::2]), 5); A["d113"] = inf(v * (-1) ** i for i, v in enumerate(g))
run("sequences", A)
