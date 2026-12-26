"""uv run --with sympy --with numpy python scripts/verify/drills/exp-log.py
Derivatives are finite differences, integrals are quadrature and extrema are searched numerically, all from the problem data."""
from math import e, exp, inf, isclose, log, sqrt
import sympy as sp
from common import run, same

A = {}
d = lambda f, x, h=1e-5: (f(x - 2 * h) - 8 * f(x - h) + 8 * f(x + h) - f(x + 2 * h)) / (12 * h)
def dd(f, x, h=1e-3): return (-f(x - 2 * h) + 16 * f(x - h) - 30 * f(x) + 16 * f(x + h) - f(x + 2 * h)) / (12 * h * h)
def root(f, a, b):
    """All sign changes of f in [a, b] must be a single one; bisection."""
    N = 4001; xs = [a + (b - a) * i / N for i in range(N + 1)]
    ch = [(p, q) for p, q in zip(xs, xs[1:]) if f(p) * f(q) < 0 or f(p) == 0]
    assert len(ch) == 1, ch
    p, q = ch[0]
    for _ in range(200):
        m = (p + q) / 2
        if f(p) * f(m) <= 0: q = m
        else: p = m
    return p
def roots(f, a, b):
    N = 4001; xs = [a + (b - a) * i / N for i in range(N + 1)]
    return [root(f, p, q) for p, q in zip(xs, xs[1:]) if f(p) * f(q) < 0]
def quad(f, a, b, n=20000):
    h = (b - a) / n
    return h / 3 * (f(a) + f(b) + 4 * sum(f(a + (2 * k + 1) * h) for k in range(n // 2)) + 2 * sum(f(a + 2 * k * h) for k in range(1, n // 2)))
def argmax(f, a, b, n=20001):
    """Global maximum on an interval: grid, then golden section, refined with the exact derivative root by the caller when needed."""
    k = max(range(n), key=lambda i: f(a + (b - a) * i / (n - 1))); h = (b - a) / (n - 1)
    return a + k * h, h
def near(got, want): return want if abs(got - want) < 1e-6 else got
x = sp.symbols("x", positive=True); X = sp.symbols("X", real=True); a = sp.symbols("a", positive=True)
def crit(f, v=X, dom=lambda z: True):
    return [z for z in sp.solve(sp.together(sp.diff(f, v)), v) if z.is_real and dom(z)]
def tangent(f, t): return lambda z: f(t) + d(f, t) * (z - t)
lineq = lambda f, g: all(isclose(f(z), g(z), rel_tol=1e-6, abs_tol=1e-6) for z in (-2, 0.7, 3))

t = 0.6; T = tangent(exp, t); A["d01"] = [lineq(T, g) for g in (lambda z: exp(t) + exp(z) * (z - t), lambda z: t + exp(t) * (z - exp(t)), lambda z: exp(t) + exp(t) * (z - t), lambda z: exp(t) * z)]
A["d02"] = near(root(lambda t: exp(t) + exp(t) * (3 - t), 0, 9), 4)
A["d03"] = [exp(2) != 0, exp(2) == 0, False, bool(crit(sp.exp(X)))]
t = root(lambda t: exp(2 * t) - 2 * exp(2 * t) * t, 0.01, 3); A["d04"] = 2 * exp(2 * t)
A["d05"] = 5 / exp(0)
A["d06"] = near(root(lambda b: d(lambda z: 4 * exp(b * z), 0) - 12, 0.5, 9.03), 3)
A["d07"] = near(exp(3 * log(2)), 8)
z = sp.exp(2 * X); A["d08"] = sp.N((z + sp.diff(z, X) * (0 - X)).subs(X, 1), 17)
A["d09"] = near(d(lambda z: 5 * exp(-z), 0), -5)
A["d10"] = root(lambda z: exp(z) - 9 * exp(-z), -5, 5.1)
A["d11"] = max(roots(lambda z: exp(z) + 8 * exp(-z) - 6, -5, 5.1))
f = lambda z: exp(z) + 3 * exp(-z); g = [k / 7 for k in range(-40, 41)]
A["d12"] = [False, all(exp(z) > 0 and 3 * exp(-z) > 0 for z in g), all(isclose(f(z), 3) for z in g), all(d(f, z) > 0 for z in g)]
D = lambda f: (lambda z: d(f, z))
def sameish(f, opts, pts=(0.4, 1.7, 2.6)): return [all(abs(f(z) - o(z)) < 1e-6 for z in pts) for o in opts]
A["d13"] = sameish(D(lambda z: z * log(z)), [lambda z: 1 / z, lambda z: 1, lambda z: log(z) + z, lambda z: log(z) + 1])
A["d14"] = root(lambda z: 3 * log(z) + 1, 0.01, 5)
z = exp(-1 / 3); A["d15"] = z**3 * log(z)
A["d16"] = near(tangent(log, 1)(0), -1)
A["d17"] = sameish(D(lambda z: log(5 * z)), [lambda z: 1 / (5 * z), lambda z: 1 / z, lambda z: 5 / z, lambda z: 1 / (z + 5)])
A["d18"] = root(lambda t: log(t) + (1 / t) * (0 - t) - 2, 0.5, 60)
A["d19"] = root(lambda t: log(2 * t) + (1 / t) * (0 - t), 0.1, 9)
A["d20"] = sp.N(sp.diff(sp.log(x, 3), x).subs(x, 1), 17)
A["d21"] = sp.log(9 - 18 + 17, 2)
S = sp.solveset(X**2 - 4 * X + 8 > 0, X, sp.S.Reals); A["d22"] = [S == sp.S.Reals, S == sp.Interval.open(0, sp.oo), S == sp.Union(sp.Interval.open(-sp.oo, 0), sp.Interval.open(4, sp.oo)), S == sp.S.EmptySet]
q = sp.symbols("q", real=True)
[A["d23"]] = [v for v in sp.solve(sp.diff(sp.log(X**2 + q * X + 15), X).subs(X, 3), q) if 9 + 3 * v + 15 > 0]
A["d24"] = sameish(D(lambda z: log(z) ** 2), [lambda z: 2 * log(z), lambda z: 2 / z, lambda z: 2 * log(z) / z, lambda z: 1 / z**2])
[A["d25"]] = sp.solve(sp.diff(sp.log(x) ** 2 - q * sp.log(x), x).subs(x, sp.exp(2)), q)
A["d26"] = max(roots(lambda z: log(z) ** 2 - 3 * log(z), 0.5, 30))
A["d27"] = sp.N(sp.solve(sp.diff(sp.log(x) ** 2, x, 2), x)[0], 17)
A["d28"] = sameish(D(lambda z: (z - 6) * exp(z)), [lambda z: exp(z), lambda z: (z - 5) * exp(z), lambda z: (z - 6) * exp(z), lambda z: (z - 7) * exp(z)])
[A["d29"]] = crit((X + 2) * sp.exp(X))
[A["d30"]] = sp.solve(sp.diff((X - 5) * sp.exp(X), X), X)
f = (X - 6) * sp.exp(X); lo, hi = sp.limit(f, X, -sp.oo), sp.limit(f, X, sp.oo); A["d31"] = [hi == 0, lo == 0 == hi, lo == 6, lo == 0 and hi != 0]
F = lambda z: 4 - (z - 3) ** 2; peak = lambda g, a=-20, b=20: max((k / 100 for k in range(a * 100, b * 100)), key=g)
A["d32"] = peak(lambda z: F(z + 2)); A["d33"] = max(2 * F(k / 100) - 5 for k in range(-900, 900))
A["d34"] = peak(lambda z: -((3 * z - 6) ** 2))
g = lambda z: -(7 - (z - 1) ** 2) + 2; p = min((k / 100 for k in range(-900, 900)), key=g); v = round(g(p), 9); A["d35"] = [(p, v) == (1, -5), False, (p, v) == (-1, 9), (p, v) == (1, -9)]
A["d36"] = root(lambda z: exp(z) - 5, 0, 4)
f = (sp.exp(X) + 2) / (sp.exp(X) - 5); A["d37"] = sp.limit(f, X, -sp.oo); A["d38"] = sp.limit((3 * sp.exp(X) + 2) / (sp.exp(X) - 5), X, sp.oo)
z = lambda v: exp(v) + 4; A["d39"] = [abs(z(log(4))) < 1e-9, abs(z(-log(4))) < 1e-9, sp.solveset(sp.exp(X) + 4, X, sp.S.Reals) == sp.S.EmptySet, z(0) == 0]
A["d40"] = sameish(D(lambda z: z * z * exp(-3 * z)), [lambda z: 2 * z * exp(-3 * z), lambda z: -6 * z * exp(-3 * z), lambda z: z * exp(-3 * z) * (2 + 3 * z), lambda z: z * exp(-3 * z) * (2 - 3 * z)])
A["d41"] = peak(lambda z: z**3 * exp(-z), -3, 20)
[A["d42"]] = sp.solve(sp.diff(X * sp.exp(-q * X), X).subs(X, 5), q)
f = lambda z: z * z * exp(-z); assert abs(f(2) - 0.54) < 0.005; A["d43"] = len(roots(lambda z: f(z) - 0.3, -5, 40.3))
A["d44"] = max(roots(lambda z: abs(log(z)) - 2, 0.01, 30)); A["d45"] = root(lambda z: log(z) - 3, 1, 50)
A["d46"] = max(roots(lambda z: abs(exp(z) - 5) - 2, -3, 5.1))
g = lambda z: abs(log(z)); L, R = (g(1) - g(1 - 1e-7)) / 1e-7, (g(1 + 1e-7) - g(1)) / 1e-7
A["d47"] = [False, abs(L - R) > 1 and g(0.9) > g(1) < g(1.1), abs(L - R) < 1e-3, g(0.9) < g(1) > g(1.1)]
A["d48"] = sameish(lambda z: (exp(z) - 4) / exp(2 * z), [lambda z: exp(-z) - 4 * exp(-2 * z), lambda z: exp(-z) - 4, lambda z: exp(-z) - 4 * exp(2 * z), lambda z: exp(3 * z) - 4 * exp(-2 * z)])
f = sp.exp(-X) - 4 * sp.exp(-2 * X); A["d49"] = sp.N(crit(f)[0], 17); A["d50"] = sp.N([v for v in sp.solve(sp.diff(f, X, 2), X) if v.is_real][0], 17)
A["d51"] = root(lambda z: exp(z) - 7, 0, 5)
A["d52"] = near(log(1 / e**2), -2)
A["d53"] = sameish(D(lambda z: log(z) / z), [lambda z: 1 / z, lambda z: (log(z) - 1) / z**2, lambda z: (1 - log(z)) / z**2, lambda z: (1 - log(z)) / z])
A["d54"] = root(lambda z: (2 + log(z)) / z, 0.01, 4)
[A["d55"]] = sp.solve(sp.diff((3 + q * sp.log(x)) / x, x).subs(x, 1), q)
A["d56"] = sp.integrate(sp.log(x) / x, (x, 1, sp.exp(4)))
f = sp.log(x) / x; top = sp.exp(-1)
def count(k):  # increasing branch from -oo to 1/e, decreasing branch from 1/e to 0+
    return (1 if k < top else 0) + (1 if k == top else 0) + (1 if 0 < k < top else 0)
assert sp.limit(f, x, 0) == -sp.oo and sp.limit(f, x, sp.oo) == 0 and f.subs(x, sp.E) == top
K = [-1, 0, sp.Rational(1, 5), sp.Rational(1, 3), top, 1]; two = {k for k in K if count(k) == 2}
A["d57"] = [two == {k for k in K if c(k)} for c in (lambda k: k < top, lambda k: 0 < k < top, lambda k: 0 <= k <= top, lambda k: k > top)]
A["d58"] = same(lambda z: (z + 7) / (z + 3), [lambda z: 7 / 3, lambda z: 1 + 7 / (z + 3), lambda z: 1 + 7 / 3, lambda z: 1 + 4 / (z + 3)])
A["d59"] = quad(lambda z: 4 / (z + 3), 0, 3); A["d60"] = quad(lambda z: (6 * z + 5) / (2 * z + 1), 0, 4)
A["d61"] = quad(lambda z: exp(-z), 0, 1); A["d62"] = root(lambda z: 1 - exp(-z) - 0.8, 0, 9)
top = root(lambda z: 1 - exp(-z) - 2 / 3, 0, 9); A["d63"] = b = root(lambda z: 1 - exp(-z) - 1 / 3, 0, 9); assert isclose(quad(lambda z: exp(-z), 0, b), quad(lambda z: exp(-z), b, top))
A["d64"] = sameish(D(lambda z: exp(z) / (exp(z) + 3)), [lambda z: 3 * exp(z) / (exp(z) + 3) ** 2, lambda z: 1, lambda z: -3 * exp(z) / (exp(z) + 3) ** 2, lambda z: exp(z) * (2 * exp(z) + 3) / (exp(z) + 3) ** 2])
A["d65"] = quad(lambda z: 3 * exp(z) / (exp(z) + 1), 0, log(3))
A["d66"] = sp.limit(5 * sp.exp(X) / (sp.exp(X) + 3), X, sp.oo)
f = lambda z: 4 * exp(z) / (exp(z) + 1); n = 2000; strip = sum((4 - f((k + 0.5) * 2 / n)) * 2 / n for k in range(n))
A["d67"] = [abs(strip - v) < 1e-5 for v in (quad(f, 0, 2), quad(lambda z: 4 - f(z), 0, 2), quad(lambda z: f(z) - 4, 0, 2), 4 - quad(f, 0, 2))]
f = lambda z: 3 * z * exp(-z * z); A["d68"] = same(lambda z: f(-z), [f, lambda z: -3 * z * exp(z * z), lambda z: 3 * z * exp(z * z), lambda z: -f(z)])
A["d69"] = quad(lambda z: z * exp(-z * z), 0, 2)
[A["d70"]] = [v for v in crit(X * sp.exp(-2 * X**2)) if v > 0]
A["d71"] = root(lambda z: 1 - exp(-z * z) - 0.75, 0, 5)
f = lambda z: exp(-1) + (z - 5) ** 2; A["d72"] = near(min(log(f(k / 100)) for k in range(-500, 1500)), -1)
f = lambda z: 4 / (1 + z * z); A["d73"] = min(1 / f(k / 100) for k in range(-500, 500))
f = lambda z: 2 + (z - 1) ** 2; z0 = root(D(lambda z: log(f(z))), -4, 5); A["d74"] = [abs(f(z0) - 1) < 1e-6, f(z0) == 0, abs(d(f, z0)) < 1e-6, False]
f = lambda z: 2 + z + 5 * z * z / 9 * 1.0; f3 = lambda z: 2 + 8 * z / 3; assert isclose(f3(3), 10); A["d75"] = quad(lambda z: (8 / 3) / f3(z), 0, 3)
A["d76"] = max(roots(lambda z: exp(2 * z) - 4 * exp(z) + 3, -3, 3.1))
g = lambda z: (exp(z) - 1) * (exp(z) - 3); s = (g(log(3) - 0.1) < 0, g(log(3) + 0.1) > 0); A["d77"] = [s == (True, True), s == (False, False), abs(d(g, log(3))) < 1e-6, s[0] != s[1]]
A["d78"] = sp.N([v for v in sp.solve(sp.diff(sp.exp(2 * X) - 10 * sp.exp(X), X), X) if v.is_real][0], 17)
A["d79"] = 3 + quad(lambda z: exp(2 * z) - 2, 0, 1)
c = 3 / 4; f = lambda z: -c * z * z; assert isclose(d(f, 2), -3, rel_tol=1e-7); A["d80"] = near(d(f, -2), 3)
g = lambda z: d(f, z) * exp(f(z)); P = (0.4, 1.1, 1.9); even, odd = (all(isclose(g(-z), k * g(z), rel_tol=1e-6) for z in P) for k in (1, -1)); A["d81"] = [even, not even and not odd, False, odd]
f = lambda z: log(2) + z * (log(9) - log(2)); A["d82"] = near(quad(lambda z: (log(9) - log(2)) * exp(f(z)), 0, 1), 7)
f = lambda z: exp(-z * z / 8); A["d83"] = same(lambda z: (z - (-z)) * f(z), [lambda z: z * f(z), lambda z: 2 * z * f(z), lambda z: z * f(2 * z), lambda z: 2 * z + 2 * f(z)])
S = 2 * X * sp.exp(-(X**2) / 18); [A["d84"]] = [v for v in crit(S) if v > 0]; A["d85"] = max(2 * k / 1000 * exp(-((k / 1000) ** 2) / 18) for k in range(1, 20000))
m = root(D(lambda z: exp(z) - 2.5 * z), -2, 4); A["d86"] = [abs(m - v) < 1e-5 for v in (2.5, exp(2.5), log(2.5), 0)]
A["d87"] = sp.N((sp.exp(X) - 4 * X).subs(X, crit(sp.exp(X) - 4 * X)[0]), 17)
[v] = crit(3 * x - x * sp.log(x), x); A["d88"] = sp.N(v, 17); assert sp.diff(3 * x - x * sp.log(x), x, 2).subs(x, v) < 0
T = lambda z: -1 + e * (z - 1 / e); A["d89"] = root(T, 0.1, 3)
A["d90"] = [abs(0.5 * 3 * abs(-5) - v) < 1e-9 for v in (3 * 5 / 2, -3 * 5 / 2, 3 * 5, (3 - 5) / 2)]
S = lambda t: t * (2 - log(t)) ** 2; v = max((k / 1000 for k in range(1, 7389)), key=S); A["d91"] = v
f = lambda t: sqrt((t - t) ** 2 + (exp(t) - log(t)) ** 2); A["d92"] = same(f, [lambda t: log(t) - exp(t), lambda t: t, lambda t: sqrt(t * t + (exp(t) - log(t)) ** 2), lambda t: exp(t) - log(t)])
A["d93"] = min(abs(exp(k / 100) - (k / 100 - 3)) for k in range(-500, 500))
f = lambda z: (z - 2) ** 2; A["d94"] = [f(1.9) < f(2) > f(2.1), f(1.9) > f(2) < f(2.1), False, False]  # f' = 2(x-2) goes from below to above
A["d95"] = 1 + quad(lambda z: 7.5 * z * (2 - z) / 2, 0, 2) - quad(lambda z: (3 * 6 / 64) * (z - 2) * (6 - z), 2, 6)
assert isclose(quad(lambda z: 7.5 * z * (2 - z) / 2, 0, 2), 5) and isclose(quad(lambda z: (3 * 6 / 64) * (z - 2) * (6 - z), 2, 6), 3)
def kind(f, x, h=0.01):
    a, m, b = f(x - h), f(x), f(x + h)
    return "max" if m > a and m > b else "min" if m < a and m < b else "none"
f = lambda z: -5 - (z - 4) ** 2; g = lambda z: 1 / f(z); k = kind(g, 4); A["d96"] = [k == "min" and g(4) < 0, k == "max", k == "min" and g(4) > 0, abs(g(4)) > 1e6]
A["d97"] = round(1 / (-2 + 1e-12), 9); f = lambda z: z * z - 2 * z - 3; A["d98"] = near(root(lambda z: f(z) - 5, 0.013, 50), 4)
f = lambda z: z * z - 6; A["d99"] = [not roots(lambda z: f(z) - 1 / k, -9.01, 9.017) for k in (-1/3, -1/10, 1/2, -1)]
A["d100"] = near(root(lambda z: log(z) - 3, 0.1, 99), exp(3)); h = lambda L: 3 * L / (L + 1); assert abs(h(-1e8) - 3) < 1e-6; A["d101"] = 3
f = lambda z: log(z) / (log(z) + 1); A["d102"] = [all(abs(d(f, z) - g(z)) < 1e-5 for z in (0.8, 2, 5)) for g in (lambda z: 1, lambda z: 1 / (log(z) + 1) ** 2, lambda z: 1 / (z * (log(z) + 1) ** 2), lambda z: (2 * log(z) + 1) / (z * (log(z) + 1) ** 2))]
f = lambda z: 1 / (log(z) - 1); dec = lambda P: all(f(p) > f(q) for p, q in zip(P, P[1:])); lo = [0.1 * k for k in range(1, 27)]; hi = [3 + 0.2 * k for k in range(40)]
A["d103"] = [dec(lo + hi), dec(lo) and dec(hi) and not dec(lo + hi), abs(f(e + 1e-9)) < 1e6, not dec(lo)]
lin = lambda F, z: d(F, z) / exp(z); A["d104"] = round(lin(lambda z: (2 * z - 5) * exp(z), 0), 7)
s = sp.symbols("s t"); so = sp.solve([sp.diff((s[0] * X + s[1]) * sp.exp(X), X).subs(X, p) - (4 * p - 1) * sp.exp(p) for p in (0, 1)], s); A["d105"] = so[s[1]]
f = lambda z: (z + 2) * exp(z); A["d106"] = [all(abs(d(F, z) - f(z)) < 1e-5 for z in (0, 1, 2)) for F in (lambda z: (z * z / 2 + 2 * z) * exp(z), lambda z: (z + 3) * exp(z), lambda z: (z + 1) * exp(z), f)]
A["d107"] = near(quad(lambda z: (z - 2) * exp(z), 2, 3), exp(2))
P = lambda fp, x0, u: quad(fp, x0, u, 400)  # f from its derivative
fp = lambda z: 5 - (z - 3) ** 2; A["d108"] = [kind(lambda u: P(fp, 1, u), 3) == "max", d(fp, 2.9) * d(fp, 3.1) < 0, kind(lambda u: P(fp, 1, u), 3) == "min", False]
fp = lambda z: (z - 2) ** 2; k = kind(lambda u: P(fp, 0, u), 2, 0.1); A["d109"] = [k == "min", k == "max", k == "none" and fp(2) == 0, False]
fp = lambda z: (z + 2) * (z - 5); A["d110"] = [z for z in (-2, 5) if kind(lambda u: P(fp, 0, u), z) == "max"][0]
fp = lambda z: z * (z - 3) ** 2 * (z - 6); A["d111"] = sum(kind(lambda u: P(fp, -1, u), z, 0.1) != "none" for z in (0, 3, 6))
# repetitions for the combined units
F = lambda a, b: (lambda z: a * exp(z) + b)
fit = [(p, q) for p in range(-9, 10) for q in range(-9, 10) if isclose(p + q, 5) and abs(d(F(p, q), 0) - 3) < 1e-6]; f = F(*fit[0]); assert len(fit) == 1 and lineq(tangent(f, 0), lambda z: 3 * z + 5)
nz = lambda u, v: abs(u - v) < 1e-5
A["d112"] = [nz(f(0), 3) and nz(d(f, 0), 5), nz(f(0), 0) and nz(d(f, 0), 3), nz(f(0), 5) and nz(d(f, 0), 3), nz(d(f, 0), 5) and nz(dd(f, 0), 3)]
fit = [q for p in range(-9, 10) for q in range(-9, 10) if lineq(tangent(F(p, q), 0), lambda z: 2 * z + 7)]; assert len(fit) == 1; A["d113"] = fit[0]
A["d114"] = [abs(d(lambda z: log(z) + p / z, 2)) < 1e-7 for p in (2, -2 * log(2), 4, -2)]
p = root(lambda p: d(lambda z: p * log(z), 2) - 4, 0.3, 40); q = 3 - p * log(1); A["d115"] = near(p * log(e) + q, 11)
vals = set()
for f in (lambda z: z, lambda z: z * z, lambda z: exp(z)):
    s = 6 / quad(f, 1, 4); vals.add(round(quad(lambda z: 2 * s * f(z) + 1, 1, 4), 7))
assert len(vals) == 1; A["d116"] = vals.pop()
S = quad(lambda z: abs(exp(z) - e), 0, 1); A["d117"] = [abs(quad(g, 0, 1) - S) < 1e-8 for g in (lambda z: exp(z) - e, exp, lambda z: exp(z) + e, lambda z: e - exp(z))]
A["d118"] = near(root(lambda t: quad(lambda z: 2 * exp(2 * z), 0, t, 200) - 8, 0.01, 3), log(3))
g = lambda z: exp(-2 - (z - 1) ** 2); pk = all(g(1) > g(1 + s) for s in (-.1, -.01, .01, .1)); A["d119"] = [all(g(1) < g(1 + s) for s in (-.01, .01)), pk and isclose(g(1), exp(-2)), pk and isclose(g(1), -exp(2)), not pk]
v = {round(d(lambda z: log(h(z)), 1), 6) for h in (lambda z: 4 + 6 * (z - 1), lambda z: 4 * exp(1.5 * (z - 1)), lambda z: 4 * z ** 1.5)}; assert len(v) == 1; A["d120"] = v.pop()
t, h = argmax(lambda t: t * exp(-t / 2), 0, 40); t = root(lambda z: d(lambda t: t * exp(-t / 2), z), t - 3 * h, t + 2.5 * h); A["d121"] = near(t * exp(-t / 2), 2 / e)
L = lambda z: exp(z) - 2 * z; t, h = argmax(lambda z: -L(z), -5, 5); t = root(lambda z: d(L, z), t - 3 * h, t + 2.5 * h); A["d122"] = near(L(t), 2 - 2 * log(2))
run("exp-log", A)
