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

# ===== end of exercises =====
run("complex-sequences", A, E)
