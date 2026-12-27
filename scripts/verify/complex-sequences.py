"""Recomputes every answer of complex + geometric sequence from the problem data, and every number in the lesson examples.
Run: uv run --with sympy --with numpy python scripts/verify/complex-sequences.py
Answers are found by brute force where possible: lists of terms, numpy roots, scans over n. The formulas of the lessons are not used."""
import cmath, math, sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).parent))
from complex_common import cis, close, run

A, E = {}, {}
s2, s3 = 2**.5, 3**.5


def put(no, *vals):
    """Clean floating noise and store the answers of exercise `no` in part order. True = an open part whose claim holds."""
    for i, v in enumerate(vals):
        if isinstance(v, (complex, np.complexfloating)):
            v = complex(v); v = complex(round(v.real, 10), round(v.imag, 10))
            v = v.real if v.imag == 0 else v
        elif isinstance(v, np.bool_): v = bool(v)
        A[f"{no}/{i}"] = v


def seq(a, q, n):
    out = [complex(a)]
    while len(out) < n: out.append(out[-1] * q)
    return out


def nth(n, w):
    """All solutions of z^n = w from numpy, by increasing argument in [0, 360)."""
    z = np.roots([1] + [0] * (n - 1) + [-w])
    assert len(z) == n and all(abs(z[i] - z[j]) > 1e-6 for i in range(n) for j in range(i)) and all(close(v**n, w, 1e-7) for v in z)
    return sorted((complex(v) for v in z), key=deg)


def polyroots(*c): return sorted((complex(z) for z in np.roots(c)), key=deg)
def deg(z): d = math.degrees(cmath.phase(z)) % 360; return 0.0 if d > 360 - 1e-7 else round(d, 7)
def real(z): return abs(z.imag) < 1e-8 * max(abs(z), 1e-30)
def imag(z): return abs(z.real) < 1e-8 * max(abs(z), 1e-30)
def quad(z): return 0 if real(z) or imag(z) else 1 + int(deg(z) // 90)
def one(xs, f=bool):
    r = [x for x in xs if f(x)]
    assert len(r) == 1, r
    return r[0]
def opt(*truths): return one(range(len(truths)), lambda i: truths[i])
def first(f, start=1, limit=5000): return next(n for n in range(start, limit) if f(n))
def area(p): return abs(sum((a.conjugate() * b).imag for a, b in zip(p, p[1:] + p[:1]))) / 2
def ray(a, b): return real(a / b) and (a / b).real > 0
def line(a, b): return real(a / b)
def distinct(zs, tol=1e-7):
    out = []
    for z in zs:
        if all(abs(z - w) > tol for w in out): out.append(z)
    return out
def same(xs, ys): return len(xs) == len(ys) and all(any(abs(x - y) < 1e-6 for y in ys) for x in xs)
def limit(a, q, n=4000): assert abs(q) < 1; return sum(seq(a, q, n))
def geo(b, tol=1e-8): return all(close(b[i + 1] / b[i], b[1] / b[0], tol) for i in range(len(b) - 1))
def prod(xs):
    p = 1
    for x in xs: p *= x
    return p


# ===== 01-spirals =====
t = seq(3, 2j, 3); put("1101", t[1], t[2])
put("1102", deg(1 + 1j), abs(1 + 1j))
t = seq(2 * cis(10), 3 * cis(40), 3); put("1103", abs(t[2]), t[2])
t = seq(1 + s3 * 1j, -1 + s3 * 1j, 2); put("1104", deg(-1 + s3 * 1j), t[1])
q = cis(-90) / 2; put("1105", q, 8 * q * q)
q = (3 + 4j) / 5; put("1106", abs(q), 5 * q * q)
k = first(lambda k: close(abs(1 + 1j)**k, 8)); put("1107", k, sum(45 for _ in range(k)))
def acts(f, q): return all(close(f(z), z * q) for z in (1, 1j, 2 - 3j))
put("1151", opt(*[acts(f, 3j) for f in (lambda z: z * cis(3), lambda z: z + 3j, lambda z: 3 * z * cis(90), lambda z: 3 * z * cis(-90))]))
q = (1 + 1j) / 2; put("1152", opt(abs(q) < 1 and not real(q), abs(q) > 1, abs(q) == 1, real(q)))
put("1153", (1 - 1j) * 1j); put("1154", seq(cis(90), 2 * cis(-30), 4)[3])

t = seq(2 * cis(20), 3 * cis(10), 5); put("1201", abs(t[4]), deg(t[4]))
put("1202", seq(1, 1 + 1j, 9)[8]); put("1203", seq(s3 + 1j, 2 * cis(15), 5)[4])
def gen(fs, a, q): t = seq(a, q, 9); return opt(*[all(close(f(n), t[n - 1]) for n in range(1, 10)) for f in fs])
put("1204", gen([lambda n: s2**(n - 1) * cis(45 * n - 90), lambda n: s2**n * cis(45 * n - 90), lambda n: s2**n * cis(45 * n - 45), lambda n: 2**n * cis(45 * n)], 1 - 1j, 1 + 1j), seq(1 - 1j, 1 + 1j, 7)[6])
put("1205", seq(64, (s3 + 1j) / 4, 7)[6])
a = 4j / (1 + 1j)**2; put("1206", a, seq(a, 1 + 1j, 8)[7])
f = lambda n: 3 * 2**n * cis(50 * n - 20); put("1207", f(1), abs(f(2) / f(1)), deg(f(2) / f(1))); assert geo([f(n) for n in range(1, 8)])
put("1251", deg(seq(5 * cis(10), 2 * cis(25), 4)[3])); put("1252", abs(seq(3 * cis(70), 2 * cis(20), 5)[4]))
put("1253", gen([lambda n: 6**(n - 1) * cis(90 * n), lambda n: 2 * 3**n * cis(60 * n), lambda n: 2 * 3**(n - 1) * cis(60 * n + 30), lambda n: 2 * 3**(n - 1) * cis(60 * n - 30)], 2 * cis(30), 3 * cis(60)))
put("1254", seq(1, 1j, 31)[30])

Q = nth(2, -12 / 3); put("1301", len(Q), one(Q, lambda q: q.imag > 0))
Q = nth(3, 54j / 2); put("1302", one(Q, lambda q: quad(q) == 1), one(Q, imag))
Q = nth(4, -4); put("1303", len(Q), one(Q, lambda q: quad(q) == 2), sum(Q))
q = 5j / (2 - 1j); put("1304", q, (2 - 1j) / q)
Q = nth(6, -27); put("1305", len(Q), one(Q, lambda q: imag(q) and q.imag > 0), one(Q, lambda q: quad(q) == 3))
Q = polyroots(1, -2, 4); put("1306", one(Q, lambda q: q.imag > 0), 5 * Q[0]**3); assert close(5 * Q[0]**3, 5 * Q[1]**3)
q = one(nth(3, -24j / 3), lambda q: quad(3 * q) == 4); put("1307", q, 3 / q); assert close(3 / q * q**4, -24j)
put("1351", len(nth(3, 8))); Q = nth(4, 16); put("1352", opt(*[same(Q, o) for o in ([2], [2, -2], [2j, -2j], [2, -2, 2j, -2j])]))
put("1353", 2 / (1 + 1j)); put("1354", one(nth(2, -9), lambda q: q.imag > 0))

put("1401", abs(seq(3 + 4j, 2j, 4)[3])); put("1402", (48 / 6)**(1 / 3), 6 / (48 / 6)**(1 / 3))
t = seq(1, 1 + 2j, 40); put("1403", abs(t[4]), sum(abs(z) < 100 for z in t))
t = seq(100, (1 + 1j) / 2, 60); put("1404", first(lambda n: abs(t[n - 1]) < 1))
t = seq(3, 1 + 2j, 5); put("1405", abs(t[1] - t[0]), abs(t[4] - t[3]))
q = (1 / 8)**(1 / 3); put("1406", q, sum(8 / q**2 * q**k for k in range(200)))
t = seq(4, (1 + 1j) / 2, 300); put("1407", abs(t[1] - t[0]), sum(abs(b - a) for a, b in zip(t, t[1:])))
put("1451", abs(2 * (3 - 4j)**2)); m = [abs(z) for z in seq(1 + 2j, -3j, 5)]; put("1452", opt(*[all(close(m[i] * o, m[i + 1]) for i in range(4)) for o in (-3, 3, 9, -3j)]))
put("1453", first(lambda n: abs((s3 + 1j)**(n - 1)) > 1000)); put("1454", 9 * 9 / 6)

t = seq(1, 1 + 1j, 60); n = first(lambda n: real(t[n - 1]), 2); put("1501", n, t[n - 1])
t = seq(cis(30), 2 * cis(30), 60); put("1502", next(z for z in t if imag(z)), next(z for z in t if real(z)))
t = seq(32 * cis(20), cis(40) / 2, 60); n = first(lambda n: real(t[n - 1])); I = [i + 1 for i, z in enumerate(t) if imag(z)]
put("1503", n, t[n - 1], opt(I[:3] == [2, 11, 20], I[:3] == [5, 14, 23], I == [], I[:3] == [2, 4, 6]))
t = seq(3j, cis(36), 100); put("1504", sum(map(imag, t)), sum(map(real, t)))
t = seq(1 + 1j, cis(75), 60); n = first(lambda n: real(t[n - 1])); put("1505", n, t[n - 1])
t = seq(1 + 1j, 1 + 1j, 60); put("1506", all(real(t[4 * n - 1]) and close(t[4 * n - 1], (-4)**n) for n in range(1, 15)), t[9], sum(map(real, t[:30]))); assert all(imag(t[4 * n - 3]) for n in range(1, 15))
al = one([d / 2 for d in range(1, 180)], lambda d: real(cis(d + 120))); t = seq(cis(al), cis(40), 60); put("1507", al, first(lambda n: real(t[n - 1]), 5))
t = seq(1, cis(20), 60); put("1551", first(lambda n: real(t[n - 1]), 2)); z = 3 * cis(270); put("1552", opt(real(z) and z.real < 0, imag(z), quad(z) == 3, real(z) and z.real > 0))
t = seq(cis(10), cis(45), 200); R = [i + 1 for i, z in enumerate(t) if real(z)]; put("1553", opt(R[:2] == [4, 8], R[:2] == [5, 9], R == [1], R == []))
put("1554", sum(map(real, seq(1, 1 + 1j, 20))))

t = seq(2, 3 * cis(60), 30); put("1601", first(lambda n: ray(t[n - 1], t[0]), 2), first(lambda n: line(t[n - 1], t[0]), 2))
put("1602", len(distinct(seq(1 + 2j, cis(72), 80)))); t = seq(2, cis(60), 20); put("1603", area(t[:6]), t[19]); assert len(distinct(t)) == 6
t = seq(3 - 1j, 1 + 1j, 30); n = first(lambda n: ray(t[n - 1], t[1]), 3); put("1604", n, abs(t[n - 1] / t[1]))
put("1605", len(distinct(seq(2 - 1j, cis(144), 80))), len(distinct(seq(2 - 1j, cis(100), 80))))
G = [d for d in range(1, 360) if len(distinct(seq(3 * cis(15), cis(d), 60))) == 12]; put("1606", min(G), len(G), area(seq(3 * cis(15), cis(30), 12)))
th = one([d / 2 for d in range(1, 180)], lambda d: line(3 * 16 * cis(4 * d), 3 + 0j) and not ray(cis(4 * d), 1 + 0j)); put("1607", th, 3 * (2 * cis(th))**4)
put("1651", len(distinct(seq(7, 1j, 40))))
put("1652", opt(*[ok for ok in (False if abs(2j) != 1 else True, False if abs(seq(1, 2j, 3)[2]) != 1 else True, all(close(abs(z), 5) for z in seq(5, cis(77), 50)), abs(2 * cis(360)) == 1)]))
t = seq(1 + 5j, 2 * cis(45), 30); put("1653", first(lambda n: ray(t[n - 1], t[0]), 2)); put("1654", seq(1, cis(120), 200)[199])

Q = nth(3, (8 + 8j) / (1 - 1j)); m = [abs((1 - 1j) * q**5) for q in Q]; assert max(m) - min(m) < 1e-6; put("1701", one(Q, lambda q: quad(q) == 1), (1 - 1j) * one(Q, imag), m[0])
th = one([d / 2 for d in range(1, 180)], lambda d: real((s3 - 1j) * cis(2 * d)) and ((s3 - 1j) * cis(2 * d)).real > 0); t = seq(s3 - 1j, cis(th), 100); put("1702", th, len(distinct(t)), next(z for z in t if imag(z)))
Q = nth(4, -8 / 2); q = one(Q, lambda q: quad(2 * q) == 2); t = seq(2, q, 60)
sim = all(close(abs(t[i + 1] / t[i]), s2) and close(deg(t[i + 1] / t[i]), 135) for i in range(50))
put("1703", len(Q), q, sum(map(real, t[:25])), next(z for z in t[1:] if real(z) and z.real > 0), sim, first(lambda n: abs(t[n - 1]) > 1000))
a3 = -2 + 2 * s3 * 1j; Q = nth(3, 32 / a3); q = one(Q, lambda q: quad(a3 / q**2) == 1); t = seq(a3 / q**2, q, 60); I = [i + 1 for i, z in enumerate(t) if imag(z)]
put("1704", min(map(deg, Q)), deg(q), first(lambda n: ray(t[n - 1], t[0]), 2), opt(I == [], I[:2] == [6, 15], I[:2] == [3, 12], I[:2] == [10, 19]), sum(map(abs, t[:10])))
a2 = one(nth(2, 8j), lambda z: quad(z) == 1); Q = nth(2, (-4 + 4j) / a2); q3, q1 = one(Q, lambda q: quad(q) == 3), one(Q, lambda q: quad(q) == 1)
T1, T3 = seq(a2 / q1, q1, 12), seq(a2 / q3, q3, 12); assert all(close(T[0] * T[2], 8j) and close(T[3], -4 + 4j) for T in (T1, T3))
put("1705", a2, q3, all(close(T1[i], T3[i] * (1 if i % 2 else -1)) for i in range(12)), T1[0], sum(map(real, seq(T1[0], q1, 20))), area(T1[:4]))
a = s2 + s2 * 1j; q = one(nth(3, -1), lambda q: quad(a * q) == 2); t = seq(a, q, 2030); X = sum(real(z) or imag(z) for z in t[:6])
put("1706", q, 1 + one(range(6), lambda i: close(t[2026], t[i], 1e-7)), opt(X == 1, X == 0, X == 2, X == 6), area(t[:6]), all(close(t[i] + t[i + 3], 0, 1e-7) or abs(t[i] + t[i + 3]) < 1e-7 for i in range(50)))
Q = nth(2, -9); assert close(Q[0]**4, Q[1]**4); put("1751", Q[0]**4); put("1752", abs(seq(2, s3 * cis(30), 5)[4])); t = seq(cis(45), cis(15), 40); put("1753", first(lambda n: real(t[n - 1])))
N = {len(distinct(seq(1 + 1j, q, 40))) for q in nth(3, -1) if not real(q)}; put("1754", opt(N == {3}, N == {4}, N == {9}, N == {6})); put("1755", 1j * one(nth(2, -4j / 1j), lambda q: q.imag > 0))

# lesson examples
E["1-1"] = seq(2, 3j, 4) == [2, 6j, -18, -54j] and close(seq(8, (1 + 1j) / 2, 3)[2], 4j) and seq(1, 1 + 1j, 5) == [1, 1 + 1j, 2j, -2 + 2j, -4]
t = seq(1 + s3 * 1j, s3 + 1j, 12)
E["1-2"] = all(close(t[n - 1], 2**n * cis(30 * n + 30)) for n in range(1, 13)) and close(t[10], 2048) and close((-1 + 1j) * (1 - 1j)**3, 4)
E["1-3 table"] = same(nth(3, -8), [1 + s3 * 1j, -2, 1 - s3 * 1j]) and close(seq(2, 1 + s3 * 1j, 4)[2], -4 + 4 * s3 * 1j) and close(2 * (1 + s3 * 1j)**3, -16) and seq(2, -2, 4) == [2, -4, 8, -16]
E["1-3 rest"] = same(nth(4, -4), [1 + 1j, -1 + 1j, -1 - 1j, 1 - 1j]) and same(polyroots(1, -2, 2), [1 + 1j, 1 - 1j])
u = seq(1 + 1j, 1 + 1j, 20); v = seq(9, 2j / 3, 400)
E["1-4"] = first(lambda n: abs(u[n - 1]) > 50) == 12 and close(sum(abs(b - a) for a, b in zip(v, v[1:])), 9 * 13**.5) and close(abs(v[1] - v[0]), 3 * 13**.5)
t = seq(1 + s3 * 1j, s3 + 1j, 20); w = seq(cis(30), 2 * cis(50), 9)
E["1-5"] = [n for n in range(1, 20) if real(t[n - 1])] == [5, 11, 17] and [n for n in range(1, 20) if imag(t[n - 1])] == [2, 8, 14] and close(t[1], 4j)
E["1-5 none"] = not any(map(real, seq(cis(20), cis(45), 300))) and first(lambda n: real(w[n - 1])) == 4 and close(w[3], -8)
t = seq(1 + 2j, 2 * cis(30), 20)
E["1-6"] = first(lambda n: ray(t[n - 1], t[0]), 2) == 13 and first(lambda n: line(t[n - 1], t[0]), 2) == 7 and close(t[6], -64 * t[0]) and close(seq(3, cis(45), 100)[99], 1.5 * s2 * (-1 + 1j)) and len(distinct(seq(1, cis(80), 60))) == 9
Q = nth(3, -8); q = one(Q, lambda q: imag((s3 + 1j) * q)); t = seq(s3 + 1j, q, 60)
E["1-7"] = close(q, 1 + s3 * 1j) and [deg((s3 + 1j) * z) for z in Q] == [90, 210, 330] and all(close(t[n - 1], 2**n * cis(60 * n - 30)) for n in range(1, 20)) and not any(map(real, t)) and first(lambda n: ray(t[n - 1], t[0]), 2) == 7 and close(abs(t[6] / t[0]), 64)

# ===== 02-sums =====
def S(a, q, n): return sum(seq(a, q, n))
def least(f, n=1): return first(f, n)
put("2101", S(1, 1j, 3), S(1, 1j, 6)); put("2102", S(1, 1 + 1j, 4)); put("2103", S(3, 1 + 2j, 3)); put("2104", S(2, 1 + s3 * 1j, 6)); put("2105", S(1 - 1j, -2j, 4))
a = (30 + 45j) / S(1, 1 - 1j, 8); put("2106", a); t = seq(1, cis(45), 8); put("2107", sum(t[:4]), sum(t[4:]))
put("2151", S(1, 2j, 4)); put("2152", S(2, -1j, 5)); put("2154", S(1, 1 - 1j, 4))
put("2153", opt(*[all(close(f(n), S(1j, 1 + 1j, n)) for n in range(1, 9)) for f in (lambda n: 1j * ((1 + 1j)**n - 1), lambda n: (1 + 1j)**(n - 1), lambda n: (1 + 1j)**n - 1, lambda n: 1 - (1 + 1j)**n)]))
def zero(q, n): return abs(S(1, q, n)) < 1e-7
def zeros(n): return polyroots(*[1] * n)  # all q with 1+q+...+q^(n-1) = 0
put("2201", least(lambda n: zero(1j, n))); put("2202", least(lambda n: zero(cis(40), n))); put("2203", len(zeros(5)), min(map(deg, zeros(5))))
Q = [q for q in zeros(8) if not zero(q, 4)]; put("2204", len(Q), one(Q, lambda q: quad(q) == 2)); put("2205", S(3, cis(60), 100))
t = seq(2 - 1j, cis(360 / 7), 7); put("2206", abs(sum(t)) < 1e-9, sum(t[1:]))
al = [d / 4 for d in range(1, 180) if zero(cis(4 * d / 4), 9) and not zero(cis(4 * d / 4), 3)]; put("2207", len(al), max(al))
put("2251", S(7, -1j, 20))
cand = [cis(5 * k) for k in range(72)] + [2j, 0.5]
put("2252", opt(*[all(zero(q, 6) == f(q) for q in cand) for f in (lambda q: close(q**6, 1), lambda q: close(q**6, 1) and not close(q, 1), lambda q: abs(q**6) < 1e-9, lambda q: close(q, -1))]))
put("2253", least(lambda n: zero(cis(30), n))); put("2254", len(zeros(3))); put("2255", S(2, 1j, 21))
put("2301", limit(5, 1j / 3)); put("2302", opt(*[abs(q) < 1 for q in (.6 + .9j, .6 + .7j, 1j, 1 - .1j)])); put("2303", limit(2, (1 + 1j) / 2))
q = 1 - 2 / (3 + 1j); assert close(limit(2, q), 3 + 1j); put("2304", q, abs(q)**2)
put("2305", limit(1, cis(60) / 2), sum(math.cos(math.radians(60 * n)) / 2**n for n in range(100)))
t = seq(3, (1 + 1j) / 2, 400); put("2306", sum(t[::2]), sum(t[1::2]))
pos, step, L = 0, 8, 0
for _ in range(200): pos += step; L += abs(step); step *= 1j / 2
put("2307", pos, L)
put("2351", limit(1, -.5j)); tests = [.5j, .9 * cis(100), .5, -.99, 1j, cis(50), -5, 1.2j, .5 + 2j, 1.2 * cis(200)]
def conv(q): return abs(seq(1, q, 1000)[-1]) < 1e-4  # the terms go to 0
put("2352", opt(*[all(conv(q) == f(q) for q in tests) for f in (lambda q: complex(q).imag == 0 and -1 < complex(q).real < 1, lambda q: complex(q).real < 1, lambda q: abs(q) <= 1, lambda q: abs(q) < 1)]))
m = [abs(z) for z in seq(1, cis(50), 1000)]; put("2353", opt(min(m[500:]) > .5, False, False, False)); put("2354", limit((1 + 1j) / 2, (1 - 1j) / 2))
def which(v, f, hi=400): return [n for n in range(1, hi) if abs(f(n) - v) < 1e-7 * max(1, abs(v))]
put("2401", one(which(-64, lambda n: seq(1, 2j, n)[-1], 60))); put("2402", one(which(65j, lambda n: S(1, 1 + 1j, n), 60))); put("2403", one(which(39 + 78j, lambda n: S(3, 2j, n), 60)))
n = one(range(1, 40), lambda n: close(abs(seq(2, s3 + 1j, n)[-1]), 256)); put("2404", n, seq(2, s3 + 1j, n)[-1])
W = which(1 + (1 + s2) * 1j, lambda n: S(1, cis(45), n), 101); put("2405", W[0], len(W)); L = limit(1, .5j); put("2406", least(lambda n: abs(L - S(1, .5j, n)) < .01)); assert all(abs(L - S(1, .5j, n)) < .01 for n in range(7, 60))
t = seq(1, 1 + s3 * 1j, 30); n = one(range(1, 31), lambda n: close(abs(t[n - 1]), 1024)); put("2407", n, opt(close(t[10], 1024), close(t[9], 1024), close(t[10], -512 - 512 * s3 * 1j) and n == 11, False))
put("2451", one(range(1, 40), lambda n: close(abs((1 + 1j)**(n - 1)), 32))); put("2452", one(which(81, lambda n: (3j)**(n - 1), 40))); put("2453", one(which(-3 + 6j, lambda n: S(1, -2j, n), 40)))
W = which(-8j, lambda n: (1 - 1j)**n, 60); put("2454", opt(W == [3], W == [6], W == [16], W == []))
def PP(a, q, n): return prod(seq(a, q, n))
put("2501", PP(2, 1j, 4)); put("2502", PP(1, cis(10), 9)); put("2503", PP(1 - 1j, -1j, 6)); f = lambda n: PP(cis(4), cis(8), n)
put("2504", opt(*[all(close(f(n), g(n)) for n in range(1, 12)) for g in (lambda n: cis(8 * n), lambda n: cis(4 * n * n), lambda n: cis(8 * n * n), lambda n: cis(4 * n + 8))]), least(lambda n: real(f(n))), least(lambda n: close(f(n), 1)))
q = 1.7 * cis(33); put("2505", PP((1 + 1j) / q**2, q, 5)); n = one(range(1, 30), lambda n: close(abs(PP(1, 2j, n)), 2**15)); put("2506", n, PP(1, 2j, n))
a = 2 * cis(20) / q**4; put("2507", PP(a, q, 6) / PP(a, q, 3)); put("2551", PP(1, 1j, 5)); put("2552", round(math.log(abs(PP(1, 2, 10)), 2))); put("2553", PP(2j / q, q, 3)); put("2554", abs(PP(3, cis(60), 4)))
q = one(nth(2, (-8 - 4j) / (2 + 1j)), lambda q: q.imag > 0); a = (2 + 1j) / (1 + q); put("2601", q, a, S(a, q, 8)); put("2602", limit(12 + 5j, (1 + 1j) / 2), sum(abs(z)**2 for z in seq(12 + 5j, (1 + 1j) / 2, 400)))
Q = zeros(3); q = one(Q, lambda q: quad((2 * s3 + 2j) * q) == 2); t = seq(2 * s3 + 2j, q, 50); put("2603", len(Q), t[1], area(t[:3]), sum(t), prod(t[:3]))
Q = nth(3, -1.25j / 10); q = one(Q, lambda q: imag(10 * q)); t = seq(10, q, 200); put("2604", len(Q), limit(10, q), all(map(imag, t[1:60:2])), sum(area([0j, x, y]) for x, y in zip(t, t[1:])), least(lambda n: abs(t[n - 1]) < .01))
a = s3 + 1j; TH = [d / 2 for d in range(1, 360) if close(a * cis(d / 2)**3 * a.conjugate(), 4j)]; th = one(TH, lambda d: quad(a * cis(d)) == 1); t = seq(a, cis(th), 60); put("2605", len(TH), t[1], all(abs(sum(t[m:m + 12])) < 1e-9 for m in range(40)), sum(t[:27]), sum(map(real, t[:30])))
Q = nth(2, 5j / (2 + 1j) - 1); q = one(Q, lambda q: quad(q) == 1); o = one(Q, lambda q: quad(q) == 3); a, b = (2 + 1j) / (1 + q), (2 + 1j) / (1 + o); assert close(S(a, q, 4), 5j) and close(S(b, o, 4), 5j)
put("2606", q, a, b, one(which(-15j, lambda n: S(a, q, n), 60)), PP(a, q, 8), sum(abs(z)**2 for z in seq(a, q, 8)))
v = [S(3 / (1 + q), q, 4) for q in nth(2, -1)]; assert max(map(abs, v)) < 1e-9; put("2651", 0); put("2652", limit(1, (1 - 1j) / 2)); q = 2 * cis(60); put("2653", S(1, q, 6) / S(1, q, 3)); put("2654", least(lambda n: zero(cis(24), n)))

# lesson examples
E["2-0"] = zero(cis(60), 6) and close(S(1, cis(60), 100), S(1, cis(60), 4)) and not any(zero(cis(60), n) for n in range(1, 6))
E["2-1"] = close(S(1, 1 + 1j, 8), -15j) and close(S(2, 3j, 4), -16 - 48j) and close(S(1, s3 * cis(30), 6), -14 + 14 * s3 * 1j)
E["2-2"] = [deg(q) for q in zeros(6)] == [60, 120, 180, 240, 300] and [deg(q) for q in zeros(6) if not zero(q, 2) and not zero(q, 3)] == [60, 300] and close(S(1, 1j, 103), 1j)
E["2-3"] = close(limit(1, .5j), .8 + .4j) and close(sum((-.25)**k for k in range(99)), .8) and close(limit(4 - 2j, (1 - 2j) / 3), 1.5 - 4.5j) and close(limit(3 - 1j, (1 + 1j) / 4), 4)
L = limit(3, (1 + 1j) / 2)
E["2-4"] = which(-5j, lambda n: S(1, 1 - 1j, n), 60) == [4] and which(1024, lambda n: seq(2, 1 - s3 * 1j, n)[-1], 40) == [] and close(seq(2, 1 - s3 * 1j, 10)[-1], -1024) and least(lambda n: abs(L - S(3, (1 + 1j) / 2, n)) < .1) == 11
E["2-5"] = close(PP(1 + 1j, 1j, 8), 16) and least(lambda n: close(PP(1, cis(20), n), 1), 2) == 9 and close(PP(2j / (1.3j)**3, 1.3j, 7), -128j)
q = (1 + 1j) / 2; L = limit(8, q)
E["2-6"] = close(L, 8 + 8j) and close(S(8, q, 8), 7.5 + 7.5j) and least(lambda n: abs(L - S(8, q, n)) < .1) == 14 and close(PP(8, q, 5), 1024j)

# ===== 03-roots-as-sequence =====
def sols(n, w, start, step=1):
    """Solutions of z^n = w from numpy, listed from `start`, counterclockwise (step=1) or clockwise (step=-1)."""
    z = nth(n, w); k = one(range(n), lambda i: abs(z[i] - start) < 1e-6)
    return [z[(k + step * i) % n] for i in range(n)]
z = sols(5, 32, 2); assert geo(z); put("3101", deg(z[1] / z[0]), abs(z[1] / z[0]))
z = nth(4, -16); put("3102", z[0], z[1] / z[0], z[2]); z = sols(3, -27j, 3j); put("3103", z[49 % 3], z[99 % 3])
w = (1 + 2j)**4; put("3104", w, one(nth(4, w), lambda v: quad(v) == 2))
def nfor(k, ratio, lo=3): return [n for n in range(lo, 200) if n >= k and close(cis(360 / n)**k, ratio)]
n = min(nfor(3, 1j)); assert nfor(3, 1j) == [12]; put("3105", n, 2**n)
z = sols(8, 256, 2); put("3106", one([z[0]**4], lambda c: all(close(v**4, c, 1e-6) for v in z[::2])), one([z[1]**4], lambda c: all(close(v**4, c, 1e-6) for v in z[1::2])))
z = sols(6, 64, 2, -1); put("3107", z[1] / z[0], z[16 % 6]); z = nth(10, 7); put("3151", deg(z[1] / z[0]))
z = nth(5, 243); put("3152", opt(*[close(abs(z[1] / z[0]), v) for v in (1, 3, 3**.2, 243)])); put("3153", sols(6, (2 - 1j)**6, 2 - 1j)[3]); put("3154", 29 % 7 + 1)
z = nth(7, 3 + 1j); put("3201", sum(z), prod(z)); put("3202", prod(nth(4, 5 - 2j))); put("3203", sum(sols(5, (2 - 1j)**5, 2 - 1j)[1:])); put("3204", sum(v for v in nth(6, -64) if v.imag > 1e-6))
z = [u + 1 + 1j for u in nth(5, 32)]; put("3205", sum(z), max(z, key=lambda v: v.real)); z = nth(4, 2 - 3j); put("3206", sum(v**2 for v in z), sum(v**4 for v in z))
w = 16j / prod(nth(8, 1)); assert close(prod(nth(8, w)), 16j); put("3207", w, sum(map(abs, nth(8, w))))
put("3251", sum(nth(9, -4))); put("3252", prod(nth(5, 1 + 1j))); put("3253", prod(nth(6, 64))); put("3254", sum(v for v in nth(5, 32) if not real(v)))
def poly(*c, zs=None):
    z = polyroots(*c); return z
z = poly(1, 1, 1, 1); put("3301", len(distinct(z)), one(z, lambda v: v.imag > 1e-6))
z = poly(1, 3, 9, 27, 81); assert max(map(abs, z)) - min(map(abs, z)) < 1e-6; put("3302", len(distinct(z)), abs(z[0]), deg(one(z, lambda v: quad(v) == 1)))
z = poly(1, -1, 1, -1, 1, -1); put("3303", one(nth(6, 1), lambda v: all(abs(v - u) > 1e-6 for u in z)), one(z, lambda v: quad(v) == 1))
z = poly(1, -2j, -4, 8j); put("3304", one(nth(4, 16), lambda v: all(abs(v - u) > 1e-6 for u in z)), one(z, lambda v: abs(v.imag) > 1e-6)); assert same(z, [2, -2, 2j])
z = poly(1, -1j, -1, 1j, 1, -1j); put("3305", len(distinct(z)), one(z, imag), one(z, lambda v: quad(v) == 1))
z = polyroots(*(np.poly1d([1, 1])**3 + np.poly1d([1, 1])**2 + np.poly1d([1, 1]) + 1).coeffs); put("3306", one(z, lambda v: abs(v.imag) < 1e-6), one(z, lambda v: v.imag > 1e-6))
z = poly(1, 0, 1, 0, 1, 0, 1); put("3307", len(distinct(z)), area(z))
put("3351", len(distinct(poly(*[1] * 8)))); z = poly(1, 1, 1, 1, 1); x = one(nth(5, 1), lambda v: all(abs(v - u) > 1e-6 for u in z)); put("3352", opt(*[abs(x - o) < 1e-6 for o in (-1, 0, 1, cis(72))]))
put("3353", one(poly(1, 2, 4), lambda v: v.imag > 0)); put("3354", one(poly(1, 2, 4, 8, 16, 32), lambda v: abs(v.imag) < 1e-6))
a = s3 - 1j; w = a**12; z = sols(12, w, a); put("3401", w, z[3], area(z)); z = [n for n in nfor(3, -1)]; assert z == [6]; w = (3j)**6; t = sols(6, w, 3j); put("3402", 6, w, sum(t[i % 6] for i in range(20)))
z = nth(6, -27); b = [z[i % 6] / 2**(i + 1) for i in range(300)]; put("3403", z[0], z[2026 % 6], sum(z[i % 6] for i in range(2027)), area(z), geo(b[:40]) and abs(b[1] / b[0]) < 1, sum(b))
z = poly(16, -8j, -4, 2j, 1); f = lambda v: 1 + 2j * v - 4 * v**2 - 8j * v**3 + 16 * v**4; assert all(abs(f(v)) < 1e-9 for v in z) and max(map(abs, z)) - min(map(abs, z)) < 1e-9
put("3404", all(close(f(v), ((2j * v)**5 - 1) / (2j * v - 1)) for v in (1, 2 - 1j, .3j, -4 + .5j)), len(distinct(z)), abs(z[0]), min(map(deg, z)), sum(z))
a = 2 * s2 * (1 + 1j); n = one(range(3, 500), lambda n: close(area([0j, a, a * cis(360 / n)]), 4)); w = a**n; t = seq(a, cis(360 / n), n); assert all(close(v**n, w) for v in t); tr = [t[0], t[4], t[8]]
put("3405", n, w, t[3], area(tr), one([tr[0]**3], lambda c: same(nth(3, c), tr)))
z = nth(4, -4); b = [v + 2 - 3j for v in z]; L = [lambda v: abs(v + 2 - 3j) - s2, lambda v: abs(v - 2 + 3j) - s2, lambda v: abs(v - 2 + 3j) - 2, lambda v: abs(v) - 13**.5]
put("3406", z[0], opt(*[all(abs(f(v)) < 1e-6 for v in b) for f in L]), sum(b), min(b, key=abs), sum(abs(v)**2 for v in b), not geo(b) and close(b[1]**2, -3 - 4j) and close(b[0] * b[2], -5 - 14j))
put("3451", sols(8, (3 - 1j)**8, 3 - 1j)[4]); z = sols(10, (2j)**10, 2j); put("3452", sum(z[i % 10] for i in range(31))); put("3453", sum(any(abs(u - v) < 1e-6 for v in nth(4, 1)) for u in nth(6, 1))); put("3454", one(range(3, 300), lambda n: close(cis(360 / n), cis(24))))

# lesson examples
z = nth(6, -64)
E["3-1"] = close(z[0], s3 + 1j) and close(z[99 % 6], -s3 - 1j) and close(sum(z[i % 6] for i in range(100)), -s3 + 3j) and same(z[::2], nth(3, 8j)) and same(z[1::2], nth(3, -8j)) and nfor(2, 1j) == [8] and close((1 + s3 * 1j)**8, -128 + 128 * s3 * 1j)
E["3-2"] = all(abs(sum(nth(n, 3 - 2j))) < 1e-6 and close(prod(nth(n, 3 - 2j)), (-1)**(n - 1) * (3 - 2j), 1e-6) for n in range(2, 12)) and all(abs(sum(v * v for v in nth(n, 5j))) < 1e-6 for n in range(3, 9))
b = [v + 3 + 1j for v in nth(4, 16)]
E["3-2 shift"] = close(sum(b), 12 + 4j) and close(sum(abs(v)**2 for v in b), 56) and close(prod(nth(4, 16)), -16) and close(prod(nth(3, 5 + 1j)), 5 + 1j)
E["3-3"] = same(poly(1, 2j, -4, -8j), [2, -2, -2j]) and same(poly(1, -2, 4, -8, 16), [2 * cis(k) for k in (36, 108, 252, 324)]) and same(poly(1, 1, 1, 1, 1), [cis(72 * k) for k in (1, 2, 3, 4)])
z = sols(6, -64, 2j)
E["3-4"] = nfor(3, -1) == [6] and close((2j)**6, -64) and close(sum(z[i % 6] for i in range(2026)), -2 * s3) and close(area(z), 6 * s3) and close(prod(z), 64) and same(poly(1, 2j, -4, -8j, 16, 32j), z[1:])

# ===== 04-exam-strategy =====
Q = nth(4, -16)
put("4101", opt(all(close(S(1, q, 6), -16 * S(1, q, 2)) for q in Q), all(close(q**4, -16) for q in Q), same(Q, [2, -2]), False), one(Q, lambda q: quad(q) == 1))
q = cis(40); w = 3 - 7j; z = nth(9, w); q = z[1] / z[0]; put("4102", opt(close(q, cis(40)) and close(q**9, 1), close(q**9, w), close(q**9, w), close(abs(q), 9)), 1 + 399 % 9); assert close(z[0] * q**399, z[399 % 9], 1e-6)
Q = zeros(15); put("4103", opt(any(abs(q**14) < 1e-9 for q in Q), any(abs(q**15) < 1e-9 for q in Q), any(close(q, 1) for q in Q), all(close(q**15, 1) and not close(q, 1) for q in Q)), len(Q))
z = poly(1, -1, 1, -1, 1); put("4104", opt(any(real(v) for v in z), False, all(close(v**5, -1) and abs(v + 1) > 1e-6 for v in z), False), min(map(deg, z)))
t = seq(1.7 - .4j, s3 * cis(20), 8); R = area(t[4:]) / area(t[:4]); put("4105", opt(False, close(R, s3**8), close(R, s3**4), False), R)
f = lambda n: 5**n * cis(15 * n + 30); T = [n for n in range(1, 60) if real(f(n))]; put("4106", opt(*[T == [n for n in range(1, 60) if (15 * n + 30) % m == 0] for m in (180, 360, 90)], False), T[0]); assert f(10).real < 0
t = seq(1 + 3j, 2 - 1j, 9); b = [(v * v.conjugate()) for v in t]; assert geo(b); put("4107", 2, b[1] / b[0])  # the choice is about proof method
put("4151", 2); put("4152", 1)  # method questions: |q|<1 is the convergence test of 2352; purely imaginary is a condition on the argument, see 1552
t = seq(2 + 1j, 3 * cis(50), 4); put("4153", area([0j, t[1], t[2]]) / area([0j, t[0], t[1]])); z = poly(1, 4, 16, 64); put("4154", one(nth(4, 256), lambda v: all(abs(v - u) > 1e-6 for u in z))); put("4155", len(nth(6, -5 / 5)))
def T(a, q, n): t = seq(a, q, n + 1); return area([0j, t[n - 1], t[n]])
put("4201", T(4, .5j, 1), T(4, .5j, 2)); put("4202", T(3 + 1j, 1 - 2j, 4) / T(3 + 1j, 1 - 2j, 3)); q = s3 * cis(30); put("4203", T(2, q, 1), sum(T(2, q, n) for n in range(1, 6))); put("4204", sum(T(6, cis(30) / 2, n) for n in range(1, 90)))
t = seq(1 + .3j, s2 * cis(50), 6); K = 7 / area(t[:3]); put("4205", K * area(t[3:6]), K * area(t[1:4])); t = seq(1, 2j, 8); put("4206", area(t[:4]), area(t[4:]))
G = [cis(d) for d in range(360) if close(T(2, 2 * cis(d), 1), 2 * s3)]; assert all(close(T(2, 2 * g, 3), 32 * s3) for g in G); put("4207", (32 / 2)**.25, len(G), one([2 * g for g in G], lambda q: quad(q) == 1))
put("4251", T(1 + 1j, 4j, 4) / T(1 + 1j, 4j, 3)); put("4252", 3); assert not close(T(2, 3 * cis(50), 1), T(2, 3 * cis(50), 2)); put("4253", sum(5 / 4**k for k in range(60))); put("4254", area([0j, 2 + 0j, 3j]))
def sq(z): return z * z.conjugate()
t = [sq(v) for v in seq(1 + 2j, 1 + 1j, 9)]; assert geo(t); put("4301", t[0], t[1] / t[0]); put("4302", sum(sq(v) for v in seq(3j, s2 * cis(10), 6))); put("4303", sum(sq(v) for v in seq(4 + 2j, (1 + 2j) / 3, 400)))
t = seq(2 * cis(15), 3 * cis(45), 8); c = [v / abs(v) for v in t]; assert geo(c) and abs(sum(t)) > 1; put("4304", deg(c[1] / c[0]), 0 if abs(sum(c)) < 1e-9 else None)
t = seq(2 - 3j, 1 + 1j, 9); D = [[v * v for v in t], [v.conjugate() for v in t], [1 / v for v in t]]; assert all(map(geo, D)); put("4305", *[x[1] / x[0] for x in D])
t = seq(2, 1 + 2j, 12); b = [y - x for x, y in zip(t, t[1:])]; put("4306", geo(b) and close(b[1] / b[0], 1 + 2j), b[2]); t = seq(2, 1 + 1j, 12); d = [x * y.conjugate() for x, y in zip(t, t[1:])]; put("4307", geo(d) and close(d[1] / d[0], 2), sum(d[:5]))
b = [1 / v for v in seq(1, 1 - 1j, 400)]; put("4308", abs(b[1] / b[0]), sum(b)); t = seq(1 + 1j, 3 - 1j, 3); put("4351", sq(t[1]) / sq(t[0])); t = seq(1, 2j, 6)
put("4352", opt(*[not geo([f(v) for v in t]) for f in (abs, lambda v: v + 1, lambda v: v * v, lambda v: 5 * v)])); t = [v.conjugate() for v in seq(1 + 1j, 2 + 5j, 3)]; put("4353", t[1] / t[0]); put("4354", sum(sq(v) for v in seq(3, .5j, 200)))
P = [(3 + cis(k)) * 2j for k in range(360)]; put("4401", opt(*[all(close(abs(p - c), r) for p in P) for c, r in ((3, 2), (6, 2), (6j, 2), (6j, 1))]), max(abs(p * 2j - q * 2j) for p in P for q in P[::20]) / 2)
b = [v + 1 - 2j for v in seq(3 + 4j, cis(120), 3)]; a, bb, c = b; cen = ((abs(a)**2 * (bb - c) + abs(bb)**2 * (c - a) + abs(c)**2 * (a - bb)) / (a.conjugate() * (bb - c) + bb.conjugate() * (c - a) + c.conjugate() * (a - bb))); put("4402", cen, abs(a - cen))
m = one([k / 4 for k in range(1, 100)], lambda m: imag((m + 2j)**2)); put("4403", m, (m + 2j)**3)
v = 1.3 - .7j; q = v * v.conjugate() / v; put("4404", opt(close(q, v), close(q, v.conjugate()), close(q, abs(v)), close(q, abs(v)**2)), None, None)
z = one([r / 4 * cis(d) for r in range(1, 60) for d in range(0, 360, 5)], lambda z: close(z * z.conjugate() * z.conjugate(), -8j)); A["4404/1"] = complex(0, round(z.imag, 9)) if abs(z.real) < 1e-9 else z; A["4404/2"] = round((z * z.conjugate()**3).real, 9)
P = [(x + x * 1j) * (1 + 1j) for x in (.1, 1, 7)]; put("4405", opt(all(close(p.real, p.imag) for p in P), all(real(p) and p.real > 0 for p in P), len({round(abs(p), 6) for p in P}) == 1, all(imag(p) and p.imag > 0 for p in P)), one([k / 2 * (1 + 1j) for k in range(1, 50)], lambda a: close(area([0j, a, a * (1 + 1j)]), 9)))
P = [rr * cis(d) for d in (10, 35, 60, -50) for rr in [2 * math.cos(math.radians(d))]]; assert all(abs(((0 - p) * (2 - p).conjugate()).real) < 1e-9 for p in P); put("4406", opt(*[all(close(abs(p - c), r) for p in P) for c, r in ((1, 1), (2, 2), (0, 1), (0, 2))]), P[2] / 2)
z = sorted(polyroots(1, -4, 4 + 2j), key=lambda v: v.real); q = z[1] / z[0]; put("4407", z[0], q, S(z[0], q, 4), T(z[0], q, 1), sum(T(z[0], q, n) for n in range(1, 5)))
put("4451", abs(2 * cis(77) * 3 * cis(20))); P = [2 * cis(k) + 1j for k in range(0, 360, 7)]; put("4452", opt(*[all(close(abs(p - c), r) for p in P) for c, r in ((0, 2), (2, 1), (1j, 2), (-1j, 2))])); put("4453", one([k / 4 for k in range(1, 80)], lambda m: imag((m + 1j)**2))); put("4454", (3j).conjugate() / 3j)
a = s3 - 1j; Q = nth(4, 32j / a); q = one(Q, lambda q: real(a * q) and (a * q).real > 0); t = seq(a, q, 60); TT = [T(a, q, n) for n in range(1, 20)]; put("4501", len(Q), q, sum(map(real, t[:30])), next(v for v in t if real(v) and v.real < 0), geo(TT), sum(TT[:4]))
z = sols(12, 4096, 2); b = distinct([v * v for v in z], 1e-6); q = z[1] / z[0]; put("4502", deg(q), abs(sum(z)) < 1e-6, sum(z[i % 12] for i in range(28)), len(b), one([b[0]**6], lambda c: same(nth(6, c), b)), area(sorted(b, key=deg)))
a = max((3 + 4j + 5 * cis(math.degrees(cmath.phase(3 + 4j)) + k / 10) for k in range(3600)), key=abs); Q = nth(3, (-1 + .75j) / a); q = one(Q, imag); t = seq(a, q, 400); assert all(imag(y / x) for x, y in zip(t[:60], t[1:60]))
put("4503", a, len(Q), t[1], sum(t), sum(sq(v) for v in t), close(sum(abs(y - x) for x, y in zip(t, t[1:])), 10 * 5**.5))
z = poly(1, 2j, -4, -8j, 16); x = one(nth(5, 32j), lambda v: all(abs(v - u) > 1e-6 for u in z)); t = sols(5, 32j, 2j); b = [v - 2j for v in t]; g = lambda n, q: all(close(sum(v**4 * q(v)**k for k in range(n)), v**4 + 2j * v**3 - 4 * v**2 - 8j * v + 16) for v in (1 + 1j, 3, -2 + .5j))
put("4504", opt(g(4, lambda v: 2j / v), g(5, lambda v: 2j / v), g(5, lambda v: 2j * v), g(5, lambda v: -2j / v)), x, min(map(deg, z)), sum(z), t[2025 % 5], opt(*[all(abs(abs(v - c) - r) < 1e-6 for v in b) for c, r in ((0, 2), (2j, 2), (-2j, 4), (-2j, 2))]))
AL = [d / 2 for d in range(1, 180) if zero(cis(d), 9) and not zero(cis(d), 3)]; al = one(AL, lambda a: quad(cis(3 * a)) == 2); t = seq(cis(al), cis(2 * al), 9); put("4505", len(AL), al, 1 + one(range(9), lambda i: real(t[i])), all(close(t[8 - i], t[i].conjugate()) for i in range(9)), prod(t))
q = (1 - 1j) / 2; t = seq(16j, q, 400); put("4506", t[4], next(v for v in t if real(v)), sum(t), first(lambda n: abs(t[n - 1]) < .1), sum(T(16j, q, n) for n in range(1, 120)), sum(abs(y - x) for x, y in zip(t, t[1:])))
put("4551", len(nth(6, -1))); put("4552", min(map(deg, zeros(12)))); t = seq(2 + 1j, 1 + 2j, 4); put("4553", area(t[1:]) / area(t[:3])); put("4554", sum(2 / 2**k for k in range(99))); t = seq(cis(20), cis(35), 80); put("4555", first(lambda n: real(t[n - 1])))

# lesson examples
E["4-2"] = close(sum(T(4, (1 + 1j) / 2, n) for n in range(1, 120)), 8) and close(area(seq(1, 1 + 1j, 4)), 2.5) and close(area(seq(1, 1 + 1j, 8)[4:]), 40) and close(T(3, 2 * cis(60), 1), 4.5 * s3)
t = seq(2 - 1j, (1 + 1j) / 2, 400); n1 = [v / abs(v) for v in seq(1 + s3 * 1j, 2j, 12)]
E["4-3"] = close(sum(sq(v) for v in t), 10) and geo(n1) and close(n1[1] / n1[0], 1j) and close(sum(n1[:6]), cis(60) + cis(150))
P = [(2 + cis(k)) * 3j for k in range(0, 360, 9)]
E["4-4 locus"] = all(close(abs(p - 6j), 3) for p in P)
m = [k / 4 for k in range(-80, 80) if real((k / 4 + 1j)**3)]
E["4-4 param"] = one([k for k in range(1, 9)], lambda k: imag((k + 3j)**2)) == 3 and close((3 + 3j)**4, -324) and close(min((4 - 4j + 2 * s2 * cis(k) for k in range(360)), key=abs), 2 - 2j) and same(nth(2, (4 + 4j) / (2 - 2j)), [1 + 1j, -1 - 1j])
a = 1 + s3 * 1j; q = one(nth(3, -8), lambda q: quad(a * q) == 2); t = seq(a, q, 60)
E["4-5 Q1"] = same(nth(3, -8), [1 + s3 * 1j, -2, 1 - s3 * 1j]) and close(q, 1 + s3 * 1j) and all(close(t[n - 1], 2**n * cis(60 * n)) for n in range(1, 30)) and first(lambda n: real(t[n - 1]) and t[n - 1].real > 0) == 6 and close(t[5], 64) and close(sum(T(a, q, n) for n in range(1, 6)), 682 * s3) and close(sum(t[:6]), 63 - 21 * s3 * 1j)
z = sols(8, 16, 1 + 1j); t = [z[i % 8] for i in range(400)]; b = [2 * v + 3 - 1j for v in z]; c = [t[i] / s2**(i + 1) for i in range(400)]
E["4-5 Q2"] = close((1 + 1j)**8, 16) and close(z[1] / z[0], cis(45)) and close(sum(t[:50]), 1 + (1 + s2) * 1j) and all(close(abs(v - 3 + 1j), 2 * s2) for v in b) and close(area(b), 16 * s2) and geo(c[:40]) and close(c[1] / c[0], (1 + 1j) / 2) and close(sum(c), s2 * 1j) and sum(real(v) for v in t[:50]) == 12

# frequency claims in 04-exam-strategy, counted in src/data/exam-map.ts
import json, subprocess
from complex_common import ROOT
js = "import('./src/data/exam-map.ts').then(m=>process.stdout.write(JSON.stringify([m.EXAM_MAP,m.COMPLEX_SEQ_PATTERNS])))"
M, PT = json.loads(subprocess.run(["node", "--experimental-strip-types", "--no-warnings", "-e", js], cwd=ROOT, capture_output=True, check=True).stdout.decode("utf8"))
hit = [(e, q) for e in M for q in e["questions"] if q["topic"] == "complex-sequences"]
last = max(hit, key=lambda h: (h[0]["year"], h[0]["season"] == "summer"))[0]
E["1-1 table"] = [round(abs(v)**2) for v in seq(1, 1 + 1j, 5)] == [1, 2, 4, 8, 16] and [deg(v) for v in seq(1, 1 + 1j, 5)] == [0, 45, 90, 135, 180]
E["1-4 opening"] = close(seq(6 + 8j, (3 + 4j) / 10, 2)[1], -1.4 + 4.8j) and [round(abs(v), 9) for v in seq(6 + 8j, (3 + 4j) / 10, 4)] == [10, 5, 2.5, 1.25] and all(close(3 * abs(v)**2, 12) for v in (2, -2j, 1 + s3 * 1j))
E["1-5 table"] = [deg(2**n * cis(30 * n + 30)) for n in range(1, 9)] == [60, 90, 120, 150, 180, 210, 240, 270] and close(2**5 * cis(180), -32) and close(2**8 * cis(270), -256j)
E["2-1 opening"] = close(sum(seq(1, 1 + 1j, 4)), 5j) and close((1 + 1j) * 5j - 5j, -5) and close(abs(s3 * cis(30) - 1), 1)
E["2-3 table"] = all(close(S(1, .5j, n), v) for n, v in enumerate([1, 1 + .5j, .75 + .5j, .75 + .375j, .8125 + .375j], 1))
E["2-5 opening"] = seq(2, 1j, 5) == [2, 2j, -2, -2j, 2] and close(PP(2, 1j, 5), -32)
E["2-6 groups"] = seq(1, 2j, 4) == [1, 2j, -4, -8j] and all(close(S(5 / (1 + q), q, 2), 5) and close(S(5 / (1 + q), q, 4), -15) for q in (2j, -2j)) and close(5 / (1 + 2j), 1 - 2j)
E["3-1 opening"] = seq(2, 1j, 5) == [2, 2j, -2, -2j, 2] and same(nth(4, 16), seq(2, 1j, 4))
E["3-2 new"] = close(prod(nth(3, 8)), 8) and close(prod(nth(6, 5 + 1j)), -5 - 1j) and close(sum(v for v in nth(5, (2 * cis(20))**5) if not close(v, 2 * cis(20))), 2 * cis(200))
E["3-3 opening"] = same(poly(1, 1, 1, 1), [-1, 1j, -1j])
E["4-2 opening"] = [round(T(2, 2j, n), 9) for n in (1, 2, 3)] == [4, 16, 64] and [round(T(1, 1 + 1j, n), 9) for n in (1, 2, 3)] == [.5, 1, 2]
E["4-3 opening"] = [round(abs(v)**2, 9) for v in seq(1, 1 + 1j, 4)] == [1, 2, 4, 8]
E["4-4 opening"] = all(close(abs(p - 2), 1) and close(p * 3j, r) and close(abs(r - 6j), 3) for p, r in ((1, 3j), (3, 9j), (2 + 1j, -3 + 6j)))
E["1-2 a2"] = close((1 + s3 * 1j) * (s3 + 1j), 4j) and close(2**7 * cis(390), 128 * cis(30))
E["2-4 unit circle"] = which(-1, lambda n: seq(1, 1j, n)[-1], 12) == [3, 7, 11]
E["2-6 minus one"] = close(S(3, cis(45), 8), 0) and close(cis(45)**4, -1)
E["4-1 reading"] = same([q for q in nth(4, -4) if (2j * q).real < -1e-9 and (2j * q).imag > 1e-9], [1 + 1j]) and close(2j * (1 + 1j)**4, -8j) and [n for n in range(1, 12) if real(2j * (1 + 1j)**(n - 1))] == [3, 7, 11] and close(sum(T(2j, 1 + 1j, n) for n in range(1, 7)), 126)
E["4-5 check"] = close(sum(seq(1 + s3 * 1j, 1 + s3 * 1j, 3)), -9 + 3 * s3 * 1j) and close((-9 + 3 * s3 * 1j) * -7, 63 - 21 * s3 * 1j)
E["1-4 ln"] = first(lambda n: 100 * .9**(n - 1) < 1) == 45 and round(100 * .9**43, 2) == 1.08 and round(100 * .9**44, 2) == .97
E["1-6 nonagon"] = same(seq(1, cis(80), 9), nth(9, 1))
E["4-2 origin inside"] = [round(T(1, 2j, n), 9) for n in (1, 2, 3)] == [1, 4, 16] and close(area(seq(1, 2j, 4)), 25)
E["frequency"] = len(M) == 34 and len(hit) == 7 and all(q["n"] == 3 for _, q in hit) and (last["year"], last["season"]) == (2024, "winter") and {e["year"] for e in M} == set(range(2017, 2027)) and len(PT) == 7

# the lesson openings: the falcon, the bench, the wheel, the exam question
k = math.exp(-math.pi / 6 / math.tan(math.radians(40))); way = [1000 * .54**n * cis(30 * n) for n in range(4)]  # the table multiplies by the rounded 0.54
E["open 1"] = round(k, 2) == .54 and [(round(abs(z)), round(z.real), round(z.imag)) for z in way] == [(1000, 1000, 0), (540, 468, 270), (292, 146, 253), (157, 0, 157)]
E["open 2"] = close(sum(cis(36 * n) for n in range(10)), 0) and round(abs(sum(cis(33 * n) for n in range(10))), 2) == .91
E["open 3"] = [2 * n % 5 for n in range(5)] == [0, 2, 4, 1, 3] and len({2 * n % 6 for n in range(6)}) == 3 and 2 * 11 % 5 == 2
E["open 4"] = [q for q in nth(3, -8) if (2 * q).real > 1e-9 and (2 * q).imag > 1e-9] == [2 * cis(60)] or same([q for q in nth(3, -8) if q.real > 1e-9 and q.imag > 1e-9], [2 * cis(60)]) and close(abs(2 * (2 * cis(60))**9), 1024)

run("complex-sequences", A, E)
