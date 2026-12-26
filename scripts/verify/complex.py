"""uv run --with sympy --with numpy python scripts/verify/complex.py
Everything is computed from the problem statement: polynomial roots by numpy, loci by sampling points, areas by the shoelace formula."""
import math
from itertools import count

import numpy as np
from complex_common import cis, close, run

A, E = {}, {}
s3 = 3**0.5
deg = lambda z: round(math.degrees(math.atan2(z.imag, z.real)) % 360, 9) % 360
area = lambda ps: abs(sum((p.conjugate() * q).imag for p, q in zip(ps, ps[1:] + ps[:1]))) / 2
def poly_area(ps):  # vertices in any order, convex
    c = sum(ps) / len(ps)
    return area(sorted(ps, key=lambda p: math.atan2((p - c).imag, (p - c).real)))
roots = lambda *c: [complex(v) for v in np.roots(c)]
def nth(n, w): return roots(1, *[0] * (n - 1), -w)
def one(zs, cond):
    r = [z for z in zs if cond(z)]
    assert len(r) == 1, r
    return r[0]
real = lambda z: abs(z.imag) < 1e-9 * max(1, abs(z))
imag = lambda z: abs(z.real) < 1e-9 * max(1, abs(z)) and abs(z) > 1e-12
Q1 = lambda z: z.real > 1e-9 and z.imag > 1e-9
def linsolve(f):  # f real-linear in z plus constant; solve f(z)=0
    c = f(0); u, v = f(1) - c, f(1j) - c
    x, y = np.linalg.solve([[u.real, v.real], [u.imag, v.imag]], [-c.real, -c.imag])
    return complex(x, y)
def circle(ps):  # centre and radius through sampled points, checked on all of them
    M = [[2 * p.real, 2 * p.imag, 1] for p in ps]
    sol, *_ = np.linalg.lstsq(np.array(M), np.array([abs(p) ** 2 for p in ps]), rcond=None)
    c = complex(sol[0], sol[1]); rad = math.sqrt(sol[2] + abs(c) ** 2)
    assert all(abs(abs(p - c) - rad) < 1e-6 for p in ps)
    return c, rad
def bis(f, a, b):
    for _ in range(200):
        m = (a + b) / 2
        if (f(a) > 0) == (f(m) > 0): a = m
        else: b = m
    return a
def on_rays(g, c, far=1e3, n=72):  # points of g=0 on rays from an inside point c
    out = []
    for k in range(n):
        d = cis(360 * k / n + 1)
        f = lambda t: g(c + t * d)
        if (f(1e-6) > 0) != (f(far) > 0): out.append(c + bis(f, 1e-6, far) * d)
    return out

z, w = 4 - 3j, -2 + 5j
A["01/0"], A["01/1"] = z + 2 * w, z * w
A["02/0"] = 1j**58; A["02/1"] = sum(1j**k for k in range(1, 11))
A["03/0"] = (7 - 1j) / (3 + 1j)
A["04/0"] = linsolve(lambda z: 3 * z - 2 * complex(z).conjugate() - 4 - 15j)
A["05/0"] = one(nth(2, -15 - 8j), lambda z: z.real > 0)
W = lambda m: (m + 6j) / (2 - 3j)
A["06/0"] = [m for m in range(-50, 50) if real(W(m))][0]; A["06/1"] = W(A["06/0"]); A["06/2"] = [m for m in range(-50, 50) if imag(W(m))][0]
A["07/0"] = all(real(cis(t) + 1 / cis(t)) for t in range(360)); z = (5 - 12j) / 13; A["07/1"] = z + 1 / z
A["07/2"] = one(roots(1, -1, 1), lambda z: z.imag > 0); assert close(abs(A["07/2"]), 1)
a, b = -1 + 2j, 5 - 6j; A["08/0"], A["08/1"] = abs(a - b), (a + b) / 2
A["09/0"] = (1 + 1j) + abs(3 + 1j) * cis(deg(3 + 1j) + 90)
A["10/0"] = area([0j, 5 + 1j, 2 + 4j]); A["10/1"] = area([2 - 1j, 5 + 3j, -1 + 4j])
a, c = 1 + 2j, 7 + 4j
vs = [p / 2 + 1j * q / 2 for p in range(-20, 40) for q in range(-20, 40) if close(abs(p / 2 + 1j * q / 2 - a), abs(p / 2 + 1j * q / 2 - c)) and close(2 * abs(p / 2 + 1j * q / 2 - a) ** 2, abs(a - c) ** 2)]
assert len(vs) == 2; A["11/1"] = max(vs, key=lambda v: v.imag); A["11/0"] = area([a, vs[0], c, vs[1]])
a, b, c = 1 + 1j, 6 + 2j, 8 + 6j; d = a + c - b; A["12/0"] = d; A["12/1"] = area([a, b, c, d])
u = cis(17); A["13/0"] = (25 / area([u, 1j * u, -u])) ** 0.5; A["13/1"] = 1j * complex(3, -((A["13/0"] ** 2 - 9) ** 0.5))
A["14/0"], A["14/1"] = 4 * cis(300), 10 * cis(225)
A["15/0"], A["15/1"], A["15/2"] = deg(-2 + 2 * s3 * 1j), deg(-3 - 3j), deg(-6j)
c_, s_ = lambda t: cis(t).real, lambda t: cis(t).imag
A["16/0"] = deg(-4 * cis(50)); A["16/1"] = deg(complex(c_(70), -s_(70))); A["16/2"] = deg(complex(s_(10), c_(10)))
A["17/0"] = area([0j, 5 * cis(40), 8 * cis(190)]); A["17/1"] = abs(3 * cis(50) - 5 * cis(170))
A["18/0"], A["18/1"], A["18/2"] = deg(1 + cis(80)), abs(1 + cis(80)), deg(1 - cis(80))
cand = [6 * cis(t) for t in range(1, 90) if close(area([0j, 6 * cis(t), 6 * cis(-t)]), 9 * s3)]; assert len(cand) == 2; A["19/0"] = one(cand, lambda z: z.real > z.imag)
A["20/0"] = 2 * cis(25) * 3 * cis(65); A["20/1"] = 8 * cis(200) / (2 * cis(80))
prod = lambda z, n: complex(np.prod([z] * n))
A["21/0"] = prod(1 - s3 * 1j, 7); A["22/0"] = 1 / prod(-1 + 1j, 6)
z = 2 * cis(20); n = next(n for n in count(1) if real(z**n)); A["23/0"] = n; A["23/1"] = z**n; assert not any(imag(z**n) for n in range(1, 400)); A["23/2"] = 3
z = (1 + 1j) / (s3 - 1j); A["24/0"] = deg(z); A["24/1"] = next(n for n in count(1) if real(z**n)); A["24/2"] = prod(z, 12)
A["25/0"] = one([2 * cis(t) for t in range(0, 360)], lambda z: Q1(z) and close(z**5 / z.conjugate(), -16))
Z = lambda t: (1 + 1j * math.tan(math.radians(t))) / (1 - 1j * math.tan(math.radians(t)))
A["26/0"] = all(close(Z(t), cis(2 * t)) for t in range(1, 90)); A["26/1"] = Z(15) ** 6; A["26/2"] = sum(close(Z(t / 2) ** 5, 1) for t in range(1, 180)); [A["26/3"]] = [t for t in range(1, 90) if close(Z(t) ** 2, Z(t).conjugate())]
R = nth(3, -27); A["27/0"] = len(R); A["27/1"] = one(R, lambda z: z.imag > 1e-6)
R = nth(4, -4); A["28/0"] = one(R, Q1); A["28/1"] = poly_area(R)
R = nth(3, 4 * 2**0.5 * (-1 + 1j)); A["29/0"] = one(R, Q1); A["29/1"] = deg(one(R, lambda z: z.real > 0 > z.imag))
wv = prod(3 - 1j, 4); R = nth(4, wv); assert any(close(z, 3 - 1j) for z in R); A["30/0"] = one(R, Q1); A["30/1"] = wv; A["30/2"] = poly_area(R)
p = np.poly1d([1, -(2 - 1j)]) ** 6 - 64; R = [complex(v) for v in p.roots]; A["31/0"] = sum(R); A["31/1"] = max(R, key=lambda z: z.real); A["31/2"] = sum(abs(z.imag) < 1e-6 for z in R)
R = nth(5, -32); A["32/0"] = min(deg(z) for z in R); A["32/1"] = complex(np.prod(R)); A["32/2"] = abs(sum(z * z for z in R)) < 1e-9; A["32/3"] = poly_area(R)
A["33/0"] = one(roots(1, 6, 25), lambda z: z.imag > 0)
R = roots(1, -(4 - 1j), 5 - 5j); A["34/0"] = one(R, lambda z: z.imag > 0); A["34/1"] = one(R, lambda z: z.imag < 0)
R = roots(1, 0, 3, 0, -4); A["35/0"] = len({complex(round(z.real, 6), round(z.imag, 6)) for z in R}); A["35/1"] = poly_area(R)
z = 1 - 3j; pp = (-20 - z**3) / z; assert real(pp); A["36/1"] = pp; A["36/0"] = one(roots(1, 0, pp.real, 20), real)
# 37: x^2-y^2+2x=0, 2xy-2y=0  ->  y=0 or x=1
R = [complex(x) for x in np.roots([1, 2, 0])] + [complex(1, y) for y in np.roots([1, 0, -3])]; assert all(abs(z * z + 2 * z.conjugate()) < 1e-9 for z in R); A["37/0"] = len(R); A["37/1"] = one(R, Q1)
A["38/0"] = 4; f = lambda a: 2 * math.hypot(a, 4) - a - 7
xs = sorted(bis(f, l, l + 0.1) for l in np.arange(-20.05, 20, 0.1) if (f(l) > 0) != (f(l + 0.1) > 0)); assert len(xs) == 2
A["38/1"] = complex(one(xs, lambda v: abs(v - round(v)) < 1e-9), 4); A["38/2"] = abs(complex(one(xs, lambda v: abs(v - round(v)) > 1e-3), 4))
R = roots(-1, 1, -1, 1, -1, 1); A["39/0"] = all(close(z**6, 1, 1e-8) for z in R); A["39/1"] = len(R); A["39/2"] = sum(R); A["39/3"] = poly_area(R)
ps = on_rays(lambda z: abs(z + 3 - 2j) - 4, -3 + 2.5j); c, rad = circle(ps); A["40/0"] = c; A["40/1"] = sum(abs(abs(x / 1.0 + 3 - 2j) - 4) < 1e-12 for x in (-3 - 12**0.5, -3 + 12**0.5))
def which(opts, pts): return one(range(len(opts)), lambda i: all(abs(opts[i](p.real, p.imag)) < 1e-6 for p in pts))
g = lambda z: abs(z - 6) - abs(z + 2j); pts = [complex(x, bis(lambda y: g(complex(x, y)), -500, 500)) for x in np.linspace(-50, 50, 4001)]
A["41/0"] = which([lambda x, y: y - 3 * x + 8, lambda x, y: y + 3 * x - 8, lambda x, y: y + x / 3 - 8, lambda x, y: (x - 6) ** 2 + (y + 2) ** 2 - 4], pts)
A["41/1"] = 8 / math.hypot(3, 1); assert abs(min(abs(p) for p in pts) - A["41/1"]) < 1e-3
C = [12 + 5j + 3 * cis(t / 100) for t in range(36000)]; m = min(map(abs, C)); M = max(abs(z - 12) for z in C); A["42/0"], A["42/1"] = round(m, 5), round(M, 5)
pts = on_rays(lambda z: abs(z - 4) + abs(z + 4) - 12, 0j); ell = lambda a2, b2: lambda x, y: x * x / a2 + y * y / b2 - 1
A["43/0"] = which([ell(144, 16), ell(36, 16), ell(36, 20), ell(36, -20)], pts); A["43/1"] = 4 * bis(lambda y: abs(1j * y - 4) + abs(1j * y + 4) - 12, 0, 50)
c, rad = circle(on_rays(lambda z: abs(z + 6) - 2 * abs(z), 0j)); A["44/0"], A["44/1"] = c, rad
pts = on_rays(lambda z: ((z - 8) / z).real, 3 + 0j); c, rad = circle(pts); A["45/0"] = close(c, 4, 1e-6) and close(rad, 4, 1e-6)
A["45/1"] = 2 if close((8 - 8) / 8, 0) else None
c, rad = circle([1j * z / 2 + 1 for z in pts]); A["45/2"] = c; assert close(rad, 2, 1e-6); A["45/3"] = round(max(abs(1j * (4 + 4 * cis(t / 1000)) / 2 + 1) for t in range(360000)), 9)
assert abs(A["45/3"] - (2 + 5**0.5)) < 1e-7; A["45/3"] = abs(c) + rad
pts = [complex(bis(lambda x: abs(x + 1j * y - 3) - x - 3, -2.9, 500), y) for y in np.linspace(-20, 20, 41)]
A["46/0"] = which([lambda x, y: y * y - 12 * x, lambda x, y: y * y - 6 * x, lambda x, y: x * x - 12 * y, lambda x, y: (x - 3) ** 2 + y * y - 9], pts)
A["46/1"] = complex(3, bis(lambda y: abs(1j * y) - 6, 0, 50))
A = {k: (complex(round(v.real, 9), round(v.imag, 9)) if isinstance(v, complex) else v) for k, v in A.items()}

# ---------- unit exercises: <lesson><unit><item> ----------
def V(n, *vals):
    for i, v in enumerate(vals): A[f"{n}/{i}"] = complex(round(v.real, 9), round(v.imag, 9)) if isinstance(v, complex) else v
def ch(*truths):  # index of the only true option
    t = [bool(x) for x in truths]; assert sum(t) == 1, t
    return t.index(True)
first = lambda cond, start=1: next(n for n in count(start) if cond(n))
conj = lambda z: complex(z).conjugate()
sqr = lambda w: max(nth(2, w), key=lambda z: z.real)  # square root with positive real part
V(1101, 1j**27); V(1102, 3 * 1j**8 - 2 * 1j**13); V(1103, 1 / 1j**5); V(1104, (7j) * (2j)); V(1105, 1j**(4 * 7 + 2) + 3 * 1j**(8 * 7)); V(1106, first(lambda n: close(1j**(n % 4), -1j), 51))
V(1151, ch(*[close(1j**103, v) for v in (1j, -1, -1j, 1)])); V(1152, sum(1j**k for k in range(12, 16))); V(1153, (5 - 8j).imag); V(1154, (3j)**2 * 1j**2)
V(1201, (5 - 2j) - (3 - 7j)); V(1202, (2 - 3j)**2); V(1203, 1j * (1 + 2j) * (3 - 1j)); V(1204, (1 + 1j)**3); V(1205, (2 - 1j)**4); z = 2 + 1j; V(1206, z * z - 4 * z + 20)
V(1251, (3 + 1j) * (2 - 5j)); V(1252, ch(*[close((1 - 1j)**2, v) for v in (2, -2j, 0, 2 - 2j)])); V(1253, ((4 + 1j) * (1 + 3j)).imag); V(1254, 1 + 4j - 2 * (3 - 1j))
V(1301, 10 / (1 + 3j)); V(1302, (5 + 1j) / 1j); V(1303, (3 + 4j) / (2 - 1j)); V(1304, linsolve(lambda z: (2 + 1j) * z - 5 - 10j)); V(1305, 1 / (1 + 2j) + 1 / (1 - 2j)); V(1306, ((1 + 1j) / (1 - 1j))**2026); V(1307, linsolve(lambda z: z + 1 - 1j * (z - 1)))
V(1351, (6 - 2j) / (1 + 1j)); V(1352, abs(-3 + 7j)**2); V(1353, ch(False, real((4 - 5j)**2), real((4 - 5j) * (-4 + 5j)), real((4 - 5j) * (4 + 5j)))); V(1354, 1 / 2j)
V(1401, (5 - 2) + (3 + 1)); V(1402, float(np.linalg.solve([[2, -1], [1, 3]], [1, 11])[0])); V(1403, linsolve(lambda z: z + 2 * conj(z) - 9 + 4j)); V(1404, one(range(-99, 99), lambda m: imag(complex(m * m - 9, m - 3)))); V(1405, linsolve(lambda z: 1j * z + 2 * conj(z) - 5 - 1j)); V(1406, one(range(-99, 99), lambda k: real((k + 2j) * (3 - 1j))))
z = 1.3 + 0.7j; V(1451, 4 / 2); V(1452, (8 + 6j) / 2); V(1453, ch(*[real(v) for v in (z - conj(z), z * conj(z), 1j * z, z * z)])); V(1454, one(range(-99, 99), lambda m: real(complex(m - 5, m + 1))))
V(1501, one(nth(2, -16), lambda z: z.imag > 0)); V(1502, sqr(3 + 4j)); V(1503, sqr(21 - 20j)); V(1504, sqr(8j)); V(1505, sqr(2 + 2 * s3 * 1j)); V(1506, one([1 + u for u in nth(2, -7 + 24j)], lambda z: z.real > 0))
V(1551, sqr(-7 - 24j)); V(1552, one(nth(2, (4 - 1j)**2), lambda z: z.real < 0)); z = sqr(-5 - 12j); V(1553, z.real * z.imag); V(1554, abs(sqr(9 - 40j))**2)
V(1601, ((3 + 1j) / (1 - 1j))**2); V(1602, one(roots(1, -6, 25), lambda z: z.imag < 0)); z = 2 + 1j; V(1603, all(real((cis(t) * 3)**2 + conj(cis(t) * 3)**2) for t in range(360)), z / conj(z) + conj(z) / z)
w = sqr(-8 + 6j); z = w / (1 - 1j); V(1604, w, z, first(lambda n: real((w / z)**n)), first(lambda k: real(z + k / z)))
V(1651, (4 - 2j) / (1 + 1j)); V(1652, one(range(-99, 99), lambda t: real((t + 2j) / (1 + 1j)))); V(1653, 1j**15 * (2 - 3j)); z = cis(37); V(1654, ch(*[close(1 / z, v) for v in (z, -z, conj(z), 1)]))
V(2101, (3 - 2j + 7 + 6j) / 2); V(2102, -1 + 4j - (2 - 1j)); V(2103, 3 + 1j + 1 + 4j); a, b, c = -1 + 2j, 3 + 1j, 5 + 5j; V(2104, a + (c - b)); V(2105, linsolve(lambda z: (z - 1 + 5j) / 2 - 2 - 3j)); V(2106, linsolve(lambda z: (1 + 2j + 4 - 1j + z) / 3 - 3 - 1j))
quadrant = lambda z: int(deg(z) // 90)
z, w = 3 + 2j, -1 + 5j; V(2151, quadrant(-3 + 2j)); V(2152, (1 + 1j - 5 + 3j) / 2); V(2153, ch(close(z - w, (z + w) / 2), close(z + (z - w), w), close(z - w, abs(z - w)), close(w + (z - w), z))); V(2154, 2 * 0 - (2 - 5j))
V(2201, abs(-5 + 12j)); V(2202, abs(2 + 3j - 5 + 1j)); V(2203, abs(4 + 3j) + abs(1 + 1j - 1 - 4j) + abs(5 + 4j - 1 - 4j)); V(2204, one(range(1, 99), lambda x: close(abs(x + 3j - 1), 5)))
def tri(a, b, c):  # 0 equilateral, 1 right isosceles, 2 right, 3 isosceles
    x, y, z = sorted(abs(p - q)**2 for p, q in ((a, b), (b, c), (a, c))); iso = close(x, y) or close(y, z); rt = close(x + y, z)
    return 0 if close(x, z) else 1 if iso and rt else 2 if rt else 3 if iso else None
V(2205, tri(1 + 1j, 4 + 2j, 3 + 5j)); V(2206, one(range(-99, 99), lambda x: close(abs(x - 1 - 3j), abs(x - 5 - 1j))))
V(2251, abs(1 - 7j - 4 + 3j)); V(2252, abs(6 - 8j)); L = [4 + 4j, 5 - 2j, -6 + 1j, -3 - 5j]; V(2253, L.index(max(L, key=abs))); V(2254, abs(-3j * 4 * cis(77)))
def refl(z, t): return cis(2 * t) * conj(z)  # reflection in the line at angle t
V(2301, refl(4 - 7j, 0)); V(2302, refl(3 + 2j, 90)); per = lambda ps: sum(abs(p - q) for p, q in zip(ps, ps[1:] + ps[:1])); rect = lambda z: [z, conj(z), -z, -conj(z)]
V(2303, per(rect(4 + 3j))); V(2304, area([0j, 5 + 2j, 5 - 2j])); V(2305, complex(3, one(range(1, 99), lambda b: close(area(rect(3 + b * 1j)), 48)))); V(2306, 4 * cis(one(range(1, 90), lambda t: tri(0j, 4 * cis(t), 4 * cis(-t)) == 0)))
z = 1 + 2j; V(2351, ch(*[close(-conj(z), v) for v in (refl(z, 90), refl(z, 0), -z, 1j * z)])); V(2352, abs(-2 + 5j - conj(-2 + 5j))); r_ = rect(2 + 5j); right = all(imag((r_[i - 1] - r_[i]) / (r_[(i + 1) % 4] - r_[i])) for i in range(4)); eqs = close(abs(r_[0] - r_[1]), abs(r_[1] - r_[2])); V(2353, ch(right and eqs, eqs and not right, right and not eqs, False)); V(2354, ch(close(conj(2), -2), close(conj(2j), -2j), close(conj(1 + 1j), -1 - 1j), False))
V(2401, area([0j, 4 + 0j, 3 + 5j])); V(2402, area([0j, 2 + 3j, -1 + 4j])); V(2403, one(range(1, 99), lambda k: close(area([0j, 3 + k * 1j, 5 - 1j]), 9))); V(2404, one(range(-99, 99), lambda t: close(area([1 + 2j, 3 + 5j, 7 + t * 1j]), 0))); V(2405, area([0j, 6 + 1j, 5 + 5j, 1 + 4j]))
V(2451, area([0j, 3 + 0j, 3 + 4j])); V(2452, ch(False, area([0j, 1 + 1j, 2 + 2j]) == 0, area([0j, 1 + 1j, 2 + 2j]) == 2, False)); V(2453, area([0j, 2 + 1j, 1 + 3j])); a, b = 7 + 0j, 3 + 2j; assert area([0j, a, b]) == 7; V(2454, area([0j, a, a + b, b]))
rot = lambda z, t, c=0: c + cis(t) * (z - c)
V(2501, rot(3 - 2j, 90)); V(2502, rot(1 + 5j, -90)); V(2503, rot(1 + 1j, -90, 4 + 2j)); V(2504, rot(2 + 6j, 180, 1 + 2j)); V(2505, one([rot(6 + 2j, t, 2 + 1j) for t in (90, -90)], lambda z: z.imag > 0)); V(2506, one(range(-99, 99), lambda t: imag((t + 7j - 1 - 1j) / (4 + 2j - 1 - 1j))))
V(2551, quadrant(rot(cis(33), 90))); V(2552, rot(4j, 90)); V(2553, rot(2 - 3j, 270)); V(2554, area([0j, 6 * cis(20), rot(6 * cis(20), 90)]))
V(2601, one([rot(4 + 2j, t) for t in (90, -90)], lambda z: z.real < 0 < z.imag)); a = 7 - 3j; b, c = 6 + 2j, 4 + 8j; V(2602, close((a + c) / 2 - (a + b) / 2, (c - b) / 2), abs((a + c) / 2 - (a + b) / 2))
a, b = 1 + 2j, 5 + 4j; d = rot(b, 90, a); V(2603, d, (b + d) / 2, area([0j, b, d]), rot((b + d) / 2, 90))
a, b = 4, 2 + 3j; V(2604, rot(b, 90), abs(b - rot(a, -90)), all(close(rot(u, 90) - v, 1j * (u - rot(v, -90))) for u in (2 + 3j, -1 + 5j) for v in (4, 3 - 2j)))
V(2651, area([0j, 2 + 1j, (2 + 1j) * (1 + 1j), 1j * (2 + 1j)])); assert imag((-2 + 6j) / (3 + 1j)); V(2652, 3 + 1j - 2 + 6j); V(2653, ch(*[close(deg(2j), v) for v in (45, 60, 90, 180)])); z, w = 3 * cis(10), 3 * cis(80); q = [0j, z, z + w, w]; assert close(per(q), 12) and not close(area(q), 9); V(2654, 0)
q3 = lambda z: 1 / z  # inverse
V(3101, deg(-4 + 4j)); V(3102, abs(1 - s3 * 1j)); V(3103, deg(s3 - 3j)); V(3104, deg(-3 + 4j)); V(3105, bis(lambda a: deg(a + 2j) - 120, -99, 99))
V(3151, deg(2 - 2j)); V(3152, 3); assert close(5 * cis(180), -5); z = -1 - s3 * 1j; assert close(math.degrees(math.atan(z.imag / z.real)), 60); V(3153, deg(z)); V(3154, abs(-5**0.5 + 2j))
V(3201, 6 * cis(90)); V(3202, 2 * cis(150)); V(3203, 4 * 2**0.5 * cis(315)); V(3204, 2 * cis(60) + 2 * cis(120)); V(3205, 10 * cis(180 - math.degrees(math.asin(0.6))))
V(3251, 3 * cis(180)); V(3252, 2 * cis(60)); V(3253, (10 * cis(330)).imag); z = 7 * cis(200); V(3254, ch(z.real > 0 < z.imag, z.real < 0 < z.imag, z.real > 0 > z.imag, z.real < 0 > z.imag))
V(3301, deg(5 * cis(70) * 2 * cis(40))); V(3302, 12 * cis(130) / (3 * cis(40))); V(3303, 6 * cis(140) / (2 * cis(50))); V(3304, 4 * cis(80) * cis(25) / (2 * cis(60))); z = (1 + 1j) * (s3 + 1j); assert close(deg(z), 75); V(3305, z.real / abs(z)); V(3306, 4 * cis(17) / (2 * cis(17 - 60)))
V(3351, abs(3 * cis(11) * 5 * cis(50))); V(3352, deg(cis(20) / cis(50))); V(3353, cis(20) * cis(25) * cis(45)); m = 2 * cis(-90); V(3354, ch(*[close(m, v) for v in (2j, -2, -2j, -1j)]))
V(3401, deg(-cis(30))); V(3402, deg(conj(3 * cis(100)))); V(3403, deg(-2 * complex(c_(20), -s_(20)))); V(3404, deg(complex(s_(40), -c_(40)))); V(3405, deg(complex(-s_(25), c_(25)))); V(3406, deg(-1 / (2 * cis(70))))
V(3451, ch(*[close(deg(v), 30) for v in (2 * complex(c_(30), -s_(30)), 2 * cis(30), -2 * cis(30), 2 * complex(s_(30), c_(30)))])); V(3452, deg(complex(c_(50), -s_(50)))); V(3453, deg(complex(s_(20), c_(20)))); V(3454, deg(-5 * cis(140)))
eqt = lambda a, b: [c for c in roots(1, -(a + b), a * a + b * b - a * b)]  # equilateral: a^2+b^2+c^2=ab+bc+ca
V(3501, rot(2, 60)); V(3502, rot(s3 + 1j, 120)); V(3503, one(eqt(0, 2 * s3 + 2j), lambda z: z.real > 1e-6 and z.imag < 0)); V(3504, one(eqt(1 + 1j, 3 + 1j), lambda z: z.imag > 1)); V(3505, rot(3 + 1j, 45, 1 + 1j)); C = max(eqt(2j, 4), key=lambda z: z.real); assert tri(2j, 4, C) == 0; V(3506, C, area([2j, 4 + 0j, C]))
V(3551, cis(120)); V(3552, area([0j, 2 * cis(9), 2 * cis(69)])); V(3553, len(eqt(1 + 1j, 5 - 2j))); V(3554, deg(rot(3 * cis(20), -45)))
z, w = 2 - 1j, -4 + 2j; V(3601, ch(real(w / z) and (w / z).real > 0, real(w / z) and (w / z).real < 0, imag(w / z), False)); V(3602, one(range(-99, 99), lambda t: close(area([0j, 1 + 2j, t + 6j]), 0))); V(3603, one(range(-99, 99), lambda t: imag((3 + t * 1j) / (6 + 2j)))); V(3604, deg((1 + 2j) / (3 + 1j))); V(3605, one(range(-99, 99), lambda t: imag((t + 5j - 1 - 1j) / (2 + 1j))))
V(3606, all(imag(1j * k) and close(abs(1j * k * w + w), abs(1j * k * w - w)) and not close(abs((1j * k + 0.3) * w + w), abs((1j * k + 0.3) * w - w)) for k in (1, -2, 5) for w in (2 + 1j, -3j)), one(range(-99, 99), lambda k: close(abs(k + 2j + 3 - 6j), abs(k + 2j - 3 + 6j))))
w = 1 + 3j; z = -2 * w; V(3651, ch(close(z, 2 * w), close(z, 2j * w), close(z, 2 * rot(w, 180)), close(z, rot(w, 180) / 2))); V(3652, deg(3j)); V(3653, area([0j, cis(40), 2 * cis(30) * cis(40)])); V(3654, one(range(-99, 99), lambda t: real((2 + t * 1j) / (1 - 3j))))
par4 = lambda z: [z, 1 / z, -z, -1 / z]; trap = lambda z: [z, 1 / conj(z), 1 / z, conj(z)]
V(3701, abs(1 / (4 * cis(35)))); V(3702, 1 / (1 + 1j)); V(3703, 1 / (3 - 4j)); V(3704, area(par4(3 * cis(15)))); V(3705, one(range(1, 90), lambda t: close(abs(par4(3 * cis(t))[0] - par4(3 * cis(t))[1]), abs(par4(3 * cis(t))[1] - par4(3 * cis(t))[2])))); z = 2 * cis(30); V(3706, abs(z - 1 / conj(z)), area(trap(z)))
V(3751, quadrant(1 / cis(33))); V(3752, deg(1 / (5 * cis(40)))); z = 3 * cis(28); V(3753, ch(*[close(deg(v), 28) for v in (1 / conj(z), 1 / z, conj(z), -1 / z)])); isr = lambda r: imag((par4(r * cis(20))[0] - par4(r * cis(20))[1]) / (par4(r * cis(20))[2] - par4(r * cis(20))[1])); V(3754, ch(isr(2), isr(1), isr(1 / c_(20)), False))
z = cis(20) + cis(80); V(3801, deg(z), abs(z)); a = s3 + 1j; b = rot(a, 60); V(3802, b, area([0j, a, b]), deg(a + b), bis(lambda t: ((t + 3j) / (a + b)).real, -99, 99))
z = 1.7 * cis(33); r = bis(lambda r: r - 1 / r - 8 / 3, 1, 99); V(3803, all(close(1 / conj(u) / u, 1 / abs(u)**2) for u in (z, 5 + 2j)), one(range(1, 90), lambda t: tri(0j, 2 * cis(t), 2 * cis(-t)) == 0), r, per(trap(r * cis(30))))
V(3851, area([0j, 2 * cis(10), 3 * cis(100)])); V(3852, abs(1 + cis(120))); V(3853, abs(cis(70) - cis(10))); V(3854, deg(cis(80) * conj(cis(30))))
V(4101, prod(2 * cis(20), 3)); V(4102, deg(prod(cis(50), 8))); V(4103, prod(2**0.5 * cis(15), 6)); V(4104, deg(1 / prod(cis(100) / 2, 2))); V(4105, prod(complex(c_(10), -s_(10)), 9)); V(4106, prod(complex(s_(20), c_(20)), 6))
V(4151, abs(prod(3 * cis(40), 4))); V(4152, ch(*[close(prod(2 * cis(25), 3), v) for v in (6 * cis(75), 8 * cis(28), 8 * cis(75), 6 * cis(28))])); V(4153, deg(prod(cis(200), 2))); V(4154, prod(cis(18), 5))
V(4201, (1 + 1j)**8); V(4202, (1 - 1j)**6); V(4203, prod(s3 + 1j, 9)); V(4204, ((1 + s3 * 1j) / 2)**2027); V(4205, prod(s3 - 1j, 4) / (1 + 1j)**6)
V(4251, (-1 + 1j)**4); V(4252, abs((3 + 4j)**3)); V(4253, deg(prod(1 + s3 * 1j, 10))); V(4254, prod(s3 - 1j, 6))
pos = lambda z: real(z) and z.real > 0
neg = lambda z: real(z) and z.real < 0
V(4301, first(lambda n: pos(cis(45)**n))); V(4302, first(lambda n: imag(cis(18)**n))); z = 1 + s3 * 1j; n = first(lambda n: real(z**n)); V(4303, n, z**n); V(4304, sum(real((1 + 1j)**n) for n in range(1, 101))); V(4305, first(lambda n: neg(cis(50)**n))); V(4306, first(lambda n: close(cis(75)**n, cis(45))))
S_ = [{(90 + 360 * k) % 360 for k in range(9)}, {(90 + 180 * k) % 360 for k in range(9)}, {180 * k % 360 for k in range(9)}, {90 * k % 360 for k in range(9)}]; V(4351, ch(*[s == {t for t in range(360) if imag(cis(t))} for s in S_])); V(4352, first(lambda n: close(cis(24)**n, 1))); V(4353, first(lambda n: real(cis(36)**n))); V(4354, first(lambda n: imag(cis(150)**n)))
idn = lambda f, g: all(close(f(t), g(t)) for t in range(1, 90))
V(4401, ch(*[idn(lambda t: cis(t)**3 + cis(t)**-3, g) for g in (lambda t: 2 * c_(3 * t), lambda t: 2 * c_(t)**3, lambda t: 2j * s_(3 * t), lambda t: 6 * c_(t))]))
V(4402, ch(*[idn(lambda t: s_(3 * t), g) for g in (lambda t: 4 * s_(t)**3 - 3 * s_(t), lambda t: 3 * s_(t), lambda t: 3 * s_(t) - s_(t)**3, lambda t: 3 * s_(t) - 4 * s_(t)**3)]))
V(4403, math.cos(3 * math.acos(1 / 3))); z = roots(1, -2**0.5, 1)[0]; V(4404, z**4 + z**-4); V(4405, math.cos(4 * math.acos(3**-0.5))); V(4406, idn(lambda t: 8 * c_(t)**4, lambda t: c_(4 * t) + 4 * c_(2 * t) + 3), c_(15)**4)
V(4451, ch(*[idn(lambda t: cis(t) - 1 / cis(t), g) for g in (lambda t: 2 * c_(t), lambda t: 2 * s_(t), lambda t: 2j * s_(t), lambda t: 0)])); V(4452, ch(*[idn(lambda t: (cis(t)**2).real, g) for g in (lambda t: c_(t)**2, lambda t: c_(t)**2 - s_(t)**2, lambda t: 2 * s_(t) * c_(t), lambda t: 1)])); V(4453, cis(15)**2 + cis(15)**-2); V(4454, math.sin(3 * math.asin(0.5)))
V(4501, one(range(181, 270), lambda t: close((2 * cis(t))**3 * conj(2 * cis(t)), 16 * cis(80)))); V(4502, deg((1 + cis(40))**12)); V(4503, one([2 * cis(t) for t in range(1, 91)], lambda z: close(z**3, 4 * conj(z))))
t = one(range(1, 90), lambda t: close(area([0j, 2 * cis(t), 4 * cis(2 * t)]), 2 * s3)); z = 2 * cis(t); V(4504, t, abs(z * z - z), first(lambda n: pos(z**n) and (z**n).real > 1000), (z * z - z)**2)
V(4551, cis(10)**9 * cis(15)**6); V(4552, (2 * cis(31))**3 * conj(2 * cis(31))**3); V(4553, (1 + 1j)**5 * (1 - 1j)**3); z = 3 * cis(30); V(4554, area([0j, z, z * z]))
gap = lambda R: min((deg(b / a) for a in R for b in R if not close(a, b, 1e-6)), key=lambda t: min(t, 360 - t)); side = lambda R: min(abs(a - b) for i, a in enumerate(R) for b in R[:i])
reg = lambda n, r=1, t=0: [r * cis(t + 360 * k / n) for k in range(n)]
V(5101, one(nth(3, 8j), Q1)); g = gap(nth(10, 3 + 4j)); V(5102, min(g, 360 - g)); V(5103, one(nth(4, -16), lambda z: z.real < 0 < z.imag)); V(5104, one(nth(4, -8 - 8 * s3 * 1j), Q1)); V(5105, one(nth(3, (1 + 1j)**6), lambda z: z.real < -1e-6 and z.imag < -1e-6))
V(5151, len(nth(7, 3 - 2j))); V(5152, abs(nth(4, -81j)[0])); V(5153, min(deg(z) for z in nth(3, 27 * cis(60)))); V(5154, sum(not real(z) for z in nth(4, 16)))
V(5201, side(nth(6, 1))); V(5202, 4 * side(nth(4, 16))); V(5203, poly_area(nth(3, 27j))); V(5204, poly_area(nth(8, 256))); V(5205, bis(lambda R: poly_area(reg(3, R**(1 / 3))) - 12 * s3, 1, 999)); V(5206, poly_area(nth(6, 1)) / poly_area(nth(3, 1)))
R = nth(5, 3 - 4j); assert not any(real(z) for z in R); V(5251, ch(any(real(z) for z in R), max(map(abs, R)) - min(map(abs, R)) < 1e-9, False, False)); V(5252, side(nth(4, 1))); V(5253, poly_area(nth(4, -625))); V(5254, side(nth(3, 8)))
V(5301, one([z**6 for z in reg(6, 2, 180)][:1], lambda z: True)); V(5302, first(lambda n: close(cis(45)**n, 1))); V(5303, prod(1 + 2j, 4)); V(5304, (2 * cis(40))**3); V(5305, one(range(3, 60), lambda n: close(area(reg(n)), 2 * 2**0.5)))
U = lambda a, b: {round(360 * k / a, 6) for k in range(a)} | {round(360 * k / b, 6) for k in range(b)}
least = lambda a, b: first(lambda n: all(close(cis(t)**n, 1) for t in U(a, b)), 1)
V(5306, len(U(4, 6)), least(4, 6)); W6 = nth(3, 8j) + nth(3, -8j); assert all(close(z**6, W6[0]**6, 1e-7) for z in W6) and close(side(W6), 2, 1e-7); V(5307, W6[0]**6)
V(5351, first(lambda n: close(cis(24)**n, 1))); V(5352, (3j)**3); V(5353, one(range(3, 60), lambda n: close(side(reg(n)), 1))); V(5354, least(2, 5))
om = one(nth(3, 1), lambda z: z.imag > 1e-6); V(5401, om); V(5402, deg(cis(72)**12)); V(5403, (1 + om)**6); V(5404, len(U(12, 12) & U(8, 8))); V(5405, (1 - om) * (1 - om**2)); V(5406, (1 - om + om**2) * (1 + om - om**2))
V(5451, sum(real(z) for z in nth(10, 1))); V(5452, ch(*[close(om**100, v, 1e-7) for v in (1, om, om**2, -om)])); V(5453, cis(60)**15); V(5454, om + om**2)
pr = lambda R: complex(np.prod(R)); shift = lambda c, n, w: [u + c for u in nth(n, w)]
V(5501, sum(nth(5, 7j))); V(5502, pr(nth(4, 5))); V(5503, sum(shift(3, 4, 1))); V(5504, one(nth(3, (s3 + 1j)**3), lambda z: not close(z, s3 + 1j, 1e-6) and not close(z, -s3 + 1j, 1e-6))); V(5505, sum(z for z in nth(5, 32) if not real(z))); V(5506, sum(z * z for z in nth(3, 5 - 1j)))
V(5551, sum(nth(7, -1))); V(5552, pr(nth(3, 2 - 1j))); V(5553, sum(shift(1 - 2j, 3, 8))); V(5554, sum(z for z in nth(4, 1) if not close(z, 1j, 1e-6)))
V(5601, sum(abs(z * z - 1) > 1e-6 for z in nth(6, 1)))
def conj_eq(n):  # z^n = conj z: count sign changes-free, by checking every candidate on |z|=0,1 (moduli force this) on a fine grid of exact angles
    return 1 + sum(close(cis(t / 60)**n, conj(cis(t / 60))) for t in range(360 * 60) if t % 60 == 0 or t % 12 == 0)
V(5602, conj_eq(5)); R = roots(4, 6, 4, 1); assert all(abs((z + 1)**4 - z**4) < 1e-9 for z in R); V(5603, len(R), one(R, real), one(R, lambda z: z.imag > 1e-6))
z = 2 * s3 + 2j; R = nth(6, z**6); V(5604, z**6, poly_area(R), pr(R), sum(v + 1 + 1j for v in R))
R = nth(3, 8j); M = [(R[1] + R[2]) / 2, (R[0] + R[2]) / 2, (R[0] + R[1]) / 2]; assert all(close(m**3, M[0]**3, 1e-7) for m in M); H = R + [2 * m for m in M]; assert all(close(h**6, H[0]**6, 1e-7) for h in H); V(5605, all(close(m, -r / 2, 1e-7) for m, r in zip(M, R)), M[0]**3, area(R) / area(M), H[0]**6)
V(5651, sum(abs(z - 1) > 1e-6 for z in nth(4, 1))); V(5652, conj_eq(3)); V(5653, ch(*[close(v**6, (3 * cis(10))**6) for v in (3 * cis(130), 3 * cis(100), 3 * cis(55), 6 * cis(70))])); V(5654, bis(lambda R: poly_area(reg(4, R**0.25)) - 8, 1, 999))
top_ = lambda R: max(R, key=lambda z: z.imag)
def R2(f, box=12, n=90):  # all solutions in the box of f(z)=0, f real-analytic in x,y: Newton from a grid
    out = []
    for x0 in np.linspace(-box, box, n):
        for y0 in np.linspace(-box, box, n):
            z = complex(x0 + 0.0137, y0 + 0.0211)
            for _ in range(40):
                v = f(z)
                if abs(v) < 1e-13: break
                h = 1e-6; u, w_ = (f(z + h) - f(z - h)) / (2 * h), (f(z + 1j * h) - f(z - 1j * h)) / (2 * h); D = u.real * w_.imag - u.imag * w_.real
                if abs(D) < 1e-14 or abs(z) > 1e4: break
                z -= complex((v.real * w_.imag - v.imag * w_.real) / D, (u.real * v.imag - u.imag * v.real) / D)
            if abs(f(z)) < 1e-10 and not any(abs(z - o) < 1e-4 for o in out): out.append(z)
    return [complex(round(o.real, 9), round(o.imag, 9)) for o in out]
V(6101, top_(roots(1, -2, 10))); V(6102, top_(roots(1, -2j, 8))); R = roots(1, -(2 + 2j), 2j); assert abs(R[0] - R[1]) < 1e-6; V(6103, sum(R) / 2); V(6104, one(roots(1, 1 - 3j, -8 + 1j), lambda z: z.real > 0)); V(6105, one(roots(1j, -(1 + 3j), 1 + 2j), lambda z: not real(z))); z = 1 + 1j; V(6106, -(z * z - (3 + 2j) * z))
V(6151, top_(roots(1, 4, 5))); V(6152, sum(roots(1, -(3 - 2j), 7j))); R = roots(1, -6j, 7); V(6153, (R[0] - R[1])**2); V(6154, pr(roots(2, -1j, 6 - 4j)))
V(6201, linsolve(lambda z: 3 * z + conj(z) - 8 + 4j)); V(6202, one(R2(lambda z: z * conj(z) - 4 * z - 1 + 8j, n=9), lambda z: z.real < 2)); V(6203, one([5 * cis(t) for t in [math.degrees(math.acos(14 / 50)) / 2 + 90 * k for k in range(4)] + [-math.degrees(math.acos(14 / 50)) / 2]], Q1)); assert close(A["6203/0"]**2 + conj(A["6203/0"])**2, 14)
assert min(abs(1j * complex(x, y) + complex(x, -y) - 3 - 1j) for x in np.linspace(-9, 9, 181) for y in np.linspace(-9, 9, 181)) > 1; V(6204, 0)
R = [z for z in R2(lambda z: z * z - 2 * conj(z) + 1, n=25)]; V(6205, len(R), one(R, lambda z: z.real < 0 < z.imag)); V(6206, linsolve(lambda w: conj(4 + 3j - conj(w)) + 1j * w - 2 - 1j))
V(6251, linsolve(lambda z: z - 2 * conj(z) - 3 - 9j)); V(6252, one([3 * cis(t) for t in range(360)], lambda z: close(z + conj(z), 0) and z.imag > 0)); assert all(close(complex(x, 2) - complex(x, -2), 4j) for x in range(9)); V(6253, 3); V(6254, bis(lambda b: (complex(1, -b) - complex(1, b) - 6j).imag, -99, 99))
S1 = lambda f, n=25: R2(f, 15, n)
V(6301, one(S1(lambda z: z + abs(z) - 9 - 3j), lambda z: True)); V(6302, one(S1(lambda z: z - abs(z) + 1 - 5j), lambda z: True)); V(6303, one(S1(lambda z: z * abs(z) - 15 - 20j), lambda z: True))
R = [z for z in S1(lambda z: z * z - 2j * abs(z)) if abs(z) > 1e-3]; V(6304, len(R) + 1, one(R, Q1))  # plus z=0, where the equation holds but is not smooth
V(6351, one([z for z in S1(lambda z: z * abs(z) + 9j)], lambda z: True)); f = lambda z: abs(z + abs(z)) < 1e-12; pts = [0, 5, -5, -0.3, 2j, -1j, 1 + 1j]; V(6352, ch(*[all(f(z) == g(z) for z in pts) for g in (lambda z: z == 0, lambda z: complex(z).imag == 0 and complex(z).real <= 0, lambda z: complex(z).real == 0 and z != 0, lambda z: False)])); V(6353, max(abs(z) for z in R2(lambda z: z**3 - 9 * conj(z), 4, 15))); assert all(close(abs(z), 3) or abs(z) < 1e-6 for z in R2(lambda z: z**3 - 9 * conj(z), 4, 15)); R = S1(lambda z: 3 * abs(z) - z - 12 + 4j); assert R and max(z.imag for z in R) - min(z.imag for z in R) < 1e-9; V(6354, R[0].imag)
V(6401, top_(roots(1, 0, 4, 0))); V(6402, top_(roots(1, 0, 10, 0, 9))); V(6403, one(roots(1, 0, 0, -9, 0, 0, 8), lambda z: z.real < 0 < z.imag and close(abs(z), 2, 1e-6))); V(6404, one(roots(1, 0, 1 - 1j, 0, -1j), Q1)); q = np.poly1d([1, 4, 0]); V(6405, top_([complex(z) for z in (q * q + 13 * q + 40).roots])); R = roots(1, 0, -4, 0, 16); V(6406, one(R, Q1), poly_area(R))
V(6451, 2); assert all(abs((z**4)**2 - 5 * z**4 + 4) < 1e-8 for z in roots(1, 0, 0, 0, -5, 0, 0, 0, 4)); uniq = lambda R: len({(round(z.real, 5), round(z.imag, 5)) for z in R}); V(6452, uniq(roots(1, 0, 0, 7, 0, 0, -8))); V(6453, one(roots(1, 0, 0, 0, -81), lambda z: z.imag > 1e-6)); V(6454, uniq(roots(1, 0, 0, 0, -16, 0)))
rp = lambda *R: [complex(v) for v in np.poly(R)]
V(6501, rp(2 - 5j, 2 + 5j)[2]); V(6502, rp(3 + 1j, 3 - 1j)[1]); V(6503, one(roots(1, -4, 6, -4), lambda z: abs(z.imag) < 1e-6)); z = 2 + 1j; M_ = np.linalg.solve([[(z**2).real, z.real], [(z**2).imag, z.imag]], [(10 - z**3).real, (10 - z**3).imag]); V(6504, one(roots(1, M_[0], M_[1], -10), lambda z: abs(z.imag) < 1e-6), float(M_[1])); V(6505, one(roots(1, -2, 6, -2, 5), Q1)); V(6506, all(any(abs(conj(z) - w) < 1e-8 for w in roots(1, p, q, r_)) for p, q, r_ in ((1, 2, 3), (-4, 6, -4), (0, 6, 20)) for z in roots(1, p, q, r_)))
V(6551, sum([2j, -2j, 1 - 1j, 1 + 1j])); V(6552, conj(1 + 4j)); R = roots(1, -(1 + 2j), 1j - 1); assert any(close(z, 1 + 1j, 1e-6) for z in R) and not any(close(z, 1 - 1j, 1e-6) for z in R); V(6553, 2)
import random; random.seed(1); cnt = {sum(abs(z.imag) < 1e-7 for z in roots(1, *[random.randint(-9, 9) for _ in range(3)])) for _ in range(900)}; V(6554, ch(cnt <= {0, 2}, cnt == {1, 3}, cnt == {0, 1, 2, 3}, cnt == {3}))
V(6601, area([0j] + roots(1, -6, 10))); V(6602, one(R2(lambda z: z * z + abs(z)**2 - 2 - 6j, 6, 15), lambda z: z.real > 0)); V(6603, one(roots(8, 4, 2, 1), lambda z: z.imag > 1e-6))
Rm = lambda m: roots(1, -2 * m, m * m + 4); V(6604, top_(Rm(3)), one(range(1, 99), lambda m: close(area([0j] + Rm(m)), 10)), one(range(1, 99), lambda m: imag(Rm(m)[0] / Rm(m)[1])), first(lambda n: close(Rm(2)[0]**n, Rm(2)[1]**n)))
R = roots(1, -(2 + 6j), -16 + 12j); a = one(R, Q1); b = one(R, lambda z: z.real < 0); V(6605, a, b / a, area([0j, a, b]), a + b)
R = roots(1, -8, 25); V(6651, abs(R[0] - R[1])); V(6652, uniq(roots(*[1] * 10))); V(6653, poly_area([2 * z for z in roots(1, 0, 3, 0, -4)])); V(6654, 3); assert all(close(abs(z), 2) or abs(z) < 1e-6 for z in R2(lambda z: z**4 - 8 * conj(z), 4, 15))
rays = lambda g, c=0j: [p for p in on_rays(g, c, 200, 144)]  # sampled points of the locus g=0
def loc(g, c=0j): return circle(rays(g, c))
ring = lambda c, r, n=36000: [c + r * cis(360 * k / n) for k in range(n)]
top = lambda f, ps: round(max(map(f, ps)), 6)
low = lambda f, ps: round(min(map(f, ps)), 6)
def const(f, ps):  # f takes one value on all sampled points
    v = [f(p) for p in ps]; assert v and max(v) - min(v) < 1e-7, v; return round(v[0], 8)
rnd = lambda z: complex(round(z.real, 7), round(z.imag, 7))
V(7101, rnd(loc(lambda z: abs(z - 5 + 2j) - 3, 5.5 - 2.3j)[0])); V(7102, round(loc(lambda z: abs(2 * z + 10j) - 8, -4j)[1], 7)); V(7103, abs(0 - 8 + 6j)); V(7104, round(loc(lambda z: (z * conj(z) - 3 * z - 3 * conj(z)).real - 7, 1 + 0j)[1], 7))
c = (2 - 1j + 8 + 7j) / 2; V(7105, c, abs(c - 2 + 1j)); V(7106, rnd(loc(lambda z: abs(1j * z + 2 - 4j) - 3, 3 + 2j)[0])); V(7107, 1j * round(bis(lambda y: abs(1j * y - 2 - 1j) - 5**0.5, 0.5, 9), 8))
V(7151, ch(*[close(loc(lambda z: abs(z + 4j) - 2, -3.5j)[0], v, 1e-6) for v in (4j, -4j, 4, -4)])); q = ring(-1 + 3j, 2, 90); V(7152, ch(*[all(abs(f(z)) < 1e-9 for z in q) for f in (lambda z: abs(z + 1 - 3j) - 2, lambda z: abs(z - 1 + 3j) - 2, lambda z: abs(z + 1 - 3j) - 4, lambda z: abs(z - 1 - 3j) - 2)])); V(7153, round(loc(lambda z: abs(3 * z - 12) - 6, 4.5 + 0j)[1], 7)); d = abs(1 + 1j - 4 - 5j) - 6; V(7154, ch(-6 < d < 0, d == 0, d > 0, d == -6))
eqd = lambda a, b: rays(lambda z: abs(z - a) - abs(z - b), a)
V(7201, const(lambda z: z.real, eqd(2, 8))); V(7202, const(lambda z: z.imag, eqd(1 + 1j, 1 + 7j))); V(7203, which([lambda x, y: y - 3 * x - 4, lambda x, y: y - x / 3 - 1, lambda x, y: y + 3 * x - 4, lambda x, y: y + 3 * x + 4], eqd(-3, 1j))); V(7204, round(bis(lambda x: abs(x) - abs(x - 2 - 4j), -50, 50), 8))
z = R2(lambda z: complex(abs(z)**2 - abs(z - 6)**2, abs(z)**2 - abs(z - 2 - 4j)**2), 8, 15); V(7205, rnd(z[0])); assert len(z) == 1
P = eqd(3 + 1j, -1 + 5j); u, v = P[0], P[-1]; V(7206, area([0j, u, v]) * 2 / abs(u - v)); V(7207, max(n for n in range(-99, 99) if abs(n - 1 - 3j) < abs(n - 9 - 3j)))
P = eqd(1j, -1j); V(7251, ch(all(abs(p.imag) < 1e-6 for p in P), all(abs(p.real) < 1e-6 for p in P), False, len(P) == 1)); V(7252, const(lambda z: z.real, eqd(0, 10))); V(7253, ch(*[close(abs(z - 2), abs(z - 2j)) for z in (3 + 3j, 3 - 3j, 2, 3 + 2j)])); P = eqd(0, 3 + 1j); V(7254, round((P[-1] - P[0]).imag / (P[-1] - P[0]).real, 7))
V(7301, one(range(-99, 99), lambda m: all((m + t * 1j + conj(m + t * 1j)) == 8 for t in range(9)))); V(7302, one(range(-99, 99), lambda m: (5 + m * 1j) - conj(5 + m * 1j) == 6j)); z = 4 * 2**0.5 * cis(135); V(7303, z); V(7304, 1j * round(bis(lambda y: ((2 - 1j) * 1j * y).real - 4, -50, 50), 8))
V(7305, rnd(2 + bis(lambda t: (2 + t * cis(45)).imag - 3, 0, 99) * cis(45))); V(7306, bis(lambda t: ((t * cis(60) - 4) * cis(-120)).imag, 1, 99) * cis(60)); V(7307, 1j * bis(lambda t: (-1 + t * cis(30)).real, 0, 99) / 2)
V(7351, ch(deg(-1j) == 90, deg(1j) == 90 and deg(-1j) != 90, False, deg(1 + 0j) == 90)); V(7352, ch(complex(-3, 0).imag == -3, all(complex(x, -3).imag == -3 for x in range(-9, 9)), False, False)); V(7353, ch(*[deg(z) == 225 for z in (1 + 1j, -2 - 2j, -2 + 2j, 2 - 2j)])); z = 5 + 3j; assert deg(z - 3j) == 0; V(7354, z)
V(7401, round(loc(lambda z: abs(z - 6) - 2 * abs(z - 3), 3 + 0j)[1], 7)); f = lambda x: abs(x - 9) - 2 * abs(x); u, v = bis(f, 0, 9), bis(f, -99, 0); V(7402, round(u, 8), round(v, 8), round(loc(lambda z: abs(z - 9) - 2 * abs(z))[1], 7)); V(7403, rnd(loc(lambda z: abs(z) - 3 * abs(z - 8), 8 + 0j)[0]))
V(7404, rnd(loc(lambda z: abs(z - 5j) - 2 * abs(z + 1j), -1j)[0])); V(7405, rnd(loc(lambda z: abs(z - 1 - 4j) - 2**0.5 * abs(z - 2 - 1j), 2 + 1j)[0])); V(7406, abs(3j - 6) / abs(3j))
def fits(k):
    try: loc(lambda z: abs(z - 1) - k * abs(z + 1), (-1 if k > 1 else 1) + 0j); return True
    except AssertionError: return False
V(7451, one((0.5, 1, 2, 3), lambda k: not fits(k))); z = 1.7 - 0.6j; V(7452, ch(*[close((3 * abs(z))**2, v) for v in (3 * abs(z)**2, 9 * abs(z)**2, 9 * z.real**2 + z.imag**2, 3 * z.real**2 + 9 * z.imag**2)])); f = lambda x: abs(x - 12) - 3 * abs(x); V(7453, round(bis(f, 0, 12), 8)); assert close(f(-6), 0); V(7454, round(loc(lambda z: abs(z - 12) - 3 * abs(z))[1], 7))
two = lambda a, b, s: lambda z: abs(z - a) + abs(z - b) - s
V(7501, bis(lambda y: two(5, -5, 26)(1j * y), 0, 99)); V(7502, bis(two(3j, -3j, 10), 0, 99)); V(7503, 5 + 1j * bis(lambda y: abs(5 + 1j * y - 5) - 10, 0, 99))
hyp = lambda g, b: [complex(bis(lambda x: g(complex(x, y)), b, 200), y) for y in np.linspace(-9, 9, 19)]
P = hyp(lambda z: abs(abs(z - 5) - abs(z + 5)) - 8, 0); V(7504, which([ell(16, 9), ell(64, -25), ell(16, -9), lambda x, y: y * y / 16 - x * x / 9 - 1], P))
s_a = (abs(2 + 3j - 2) + abs(2 + 3j + 2)); V(7505, s_a / 2, bis(lambda y: two(2, -2, s_a)(1j * y), 0, 99)); assert abs(min(map(abs, rays(two(2, -2, s_a), 0.01j))) - 12**0.5) < 1e-2; [z] = [z for z in R2(lambda z: complex(abs(z - 4j) - z.imag - 4, abs(z - 4j) - 8), 9, 15) if Q1(z)]; V(7506, rnd(z))
P = rays(two(2, -2, 10)); V(7551, ch(which([ell(25, 21)], P) == 0, False, max(map(abs, P)) - min(map(abs, P)) < 1e-6, False)); seg = [z for z in (x / 4 + 1j * y / 4 for x in range(-20, 21) for y in range(-20, 21)) if close(two(3, -3, 6)(z), 0)]; V(7552, ch(any(z.imag for z in seg), len(seg) == 25 and not any(z.imag for z in seg), len(seg) == 2, not seg)); V(7553, bis(lambda y: two(4, -4, 10)(1j * y), 0, 99))
P = [complex(bis(lambda x: abs(complex(x, y) - 1) - x - 1, -0.9, 200), y) for y in np.linspace(-9, 9, 18)]; V(7554, which([lambda x, y: y * y - x, lambda x, y: y * y - 2 * x, lambda x, y: y * y - 4 * x, lambda x, y: x * x - 4 * y], P))
V(7601, round(top(abs, ring(6 + 8j, 4)), 5)); V(7602, low(abs, ring(5j, 2))); z = min(ring(8 - 6j, 5, 360000), key=abs); assert abs(z - 4 + 3j) < 1e-3 and close(abs(4 - 3j - 8 + 6j), 5); V(7603, 4 - 3j); V(7604, low(abs, ring(3, 5))); V(7605, top(lambda z: abs(z + 5 - 12j), [2 * cis(t / 1000) for t in range(360000)])); V(7606, round(max(deg(z) for z in ring(6, 3) if z.imag > 0), 3)); q = ring(0, 1, 720000); w = min(abs(z - 6 - 8j) for z in q) - 3; V(7607, round(w, 6))
V(7651, top(abs, ring(12 - 5j, 1, 360000))); V(7652, low(abs, ring(2j, 2))); z = max(ring(3 + 4j, 5, 360000), key=abs); assert abs(z - 6 - 8j) < 1e-3 and close(abs(3 + 4j), 5); V(7653, 6 + 8j); P = eqd(0, 6); V(7654, round(area([0j, P[0], P[-1]]) * 2 / abs(P[0] - P[-1]), 7))
def img(f, ps): c, r = circle([f(p) for p in ps]); return rnd(c), round(r, 7)
V(7701, *img(lambda z: 3 * z - 2j, ring(0, 5, 30))); g = lambda z: ((z - 6j) * conj(z)).real; c, r = loc(g, 2j); V(7702, rnd(c), ch(False, False, close(abs(3 - 3j), 3), close(abs(0 - 3j), 3) and close(abs(6j - 3j), 3)))
V(7703, max((z for z in R2(lambda z: complex(z.real - z.imag, abs(z - 4)**2 - 10), 6, 15) if z.real > 0), key=abs)); V(7704, const(lambda z: (1 / z).real, [z for z in ring(1, 1, 60) if abs(z) > 1e-6]))
g = lambda z: abs(z - 10) - 3 * abs(z - 2); c, r = loc(g, 2 + 0j); y = bis(lambda y: g(1j * y), 0.5, 99); P = ring(rnd(c), r); V(7705, rnd(c), 1j * y, top(abs, P), area([1j * y, -1j * y, 4 + 0j]), round(r, 7) * abs(1 + 1j)); assert close(img(lambda z: (1 + 1j) * z, P[::999])[1], 3 * 2**0.5, 1e-6); assert close(g(4), 0)
g = two(3, -3, 10); y = bis(lambda y: g(3 + 1j * y), 0, 99); P = rays(g); V(7706, const(lambda z: per([-3 + 0j, 3 + 0j, z]), P), 3 + 1j * y, area([-3 + 0j, 3 + 0j, 3 + 1j * y]), which([ell(25, 16), ell(16, 25), ell(25, 9), ell(16, -25)], [1j * p for p in P]))
P = [z for z in rays(lambda z: abs(z) - 2) if not real(z)]; assert all(real(z + 4 / z) for z in P) and not any(real(z + 4 / z) for z in (1 + 1j, 3j, 2.5 - 1j)); q = [z for z in R2(lambda z: z + 4 / z - 2 * s3 if abs(z) > 1e-9 else 9, 4, 24) if Q1(z)]; V(7707, True, q[0], const(lambda z: abs(z * z), P), one({2**2, (-2)**2}, lambda w: True)); assert all(not real(nth(2, 4 * cis(t))[0]) for t in range(1, 360)) and real(nth(2, 4)[0])
V(7751, img(lambda z: 1j * z, ring(4, 1, 30))[0]); V(7752, rnd(loc(lambda z: ((z - 6) * conj(z + 2)).real, 1 + 0j)[0])); const(lambda z: abs(2 / z), ring(0, 3, 30)); V(7753, abs(2 / ring(0, 3, 30)[7])); P = ring(0, 2); V(7754, sum(close(abs(z - 5), 3, 1e-9) for z in P))

# lesson facts
inn = lambda zs, *want: len(zs) == len(want) and all(any(abs(z - w) < 1e-6 for z in zs) for w in want)
E["01 bombelli"] = (2 + 1j) ** 3 == 2 + 11j and 4**3 == 15 * 4 + 4
E["01 mul"] = (3 + 2j) * (1 - 5j) == 13 - 13j and close(1j ** (2027 % 4), -1j)
E["01 ex"] = close((4 + 7j) / (1 - 2j), -2 + 3j) and close(linsolve(lambda z: 2 * z + 1j * complex(z).conjugate() - 7 - 8j), 2 + 3j) and (3 + 2j) ** 2 == 5 + 12j
E["01 ex4"] = all(imag((cis(t) - 1) / (cis(t) + 1)) for t in range(1, 180))
E["02 ex1"] = close(area([1 + 1j, 5 + 3j, 3 + 7j]), 10) and (3 + 7j) - (5 + 3j) == 1j * (4 + 2j)
E["02 ex2"] = area([2 + 1j, 5 + 2j, 4 + 5j, 1 + 4j]) == 10 == abs(3 + 1j) ** 2 or close(area([2 + 1j, 5 + 2j, 4 + 5j, 1 + 4j]), 10)
E["02 ex3"] = area([1 + 2j, 4 + 3j, 2 + 6j]) == 5.5
z = 4 * cis(33); E["02 ex4"] = close(area([z, 1j * z, z + 1j * z]), 8)
def treasure(t, a=2 - 1j, b=9 + 3j):
    right, left = cis(-90), cis(90)
    return (a + (a - t) * right + b + (b - t) * left) / 2
E["02 treasure"] = close(treasure(3 + 8j), treasure(-7 - 2j)) and close(treasure(0), (11 + 2j) / 2 + 1j * (7 + 4j) / 2)
E["03 quadrants"] = [deg(v) for v in (s3 + 1j, -s3 + 1j, -s3 - 1j, s3 - 1j)] == [30, 150, 210, 330] and close(6 * cis(120), -3 + 3 * s3 * 1j)
E["03 fake"] = close(complex(c_(40), -s_(40)), cis(320)) and close(-3 * cis(20), 3 * cis(200)) and close(complex(s_(25), c_(25)), cis(65))
E["03 ex4"] = close(area([0j, 4 * cis(20), 6 * cis(80)]), 6 * s3) and close(abs(4 * cis(20) - 6 * cis(80)) ** 2, 28)
E["03 ex5"] = all(close(1 + cis(2 * t), 2 * c_(t) * cis(t)) for t in range(1, 90))
E["04 ex1"] = close(6 * cis(100) / (2 * cis(40)), 1.5 + 1.5 * s3 * 1j)
E["04 ex2"] = close((1 + 1j) ** 20, -1024) and close((-s3 + 1j) ** -5, (s3 - 1j) / 64)
E["04 ex3"] = [n for n in range(1, 20) if real((s3 + 1j) ** n)] == [6, 12, 18] and [n for n in range(1, 20) if imag((s3 + 1j) ** n)] == [3, 9, 15] and close((s3 + 1j) ** 3, 8j)
E["04 ex4"] = close((1 + s3 * 1j) ** 6 / (1 - 1j) ** 8, 4)
E["04 ex5"] = all(close(c_(3 * t), 4 * c_(t) ** 3 - 3 * c_(t)) for t in range(90))
E["05 ex1"] = inn(nth(4, -8 + 8 * s3 * 1j), s3 + 1j, -1 + s3 * 1j, -s3 - 1j, 1 - s3 * 1j)
E["05 ex2"] = (2 + 1j) ** 4 == -7 + 24j and inn(nth(4, -7 + 24j), 2 + 1j, -1 + 2j, -2 - 1j, 1 - 2j)
E["05 ex3"] = close(poly_area(nth(6, 64)), 6 * s3) and close(poly_area(nth(6, 64j)), 6 * s3)
E["05 products"] = all(close(np.prod(nth(n, 3 + 2j)), (-1) ** (n + 1) * (3 + 2j)) for n in range(2, 9))
E["05 ex4"] = inn([v + 1 + 1j for v in nth(3, 8j)], 1 + s3 + 2j, 1 - s3 + 2j, 1 - 1j)
E["06 ex1-2"] = inn(roots(1, -4, 13), 2 + 3j, 2 - 3j) and inn(roots(1, -3 - 1j, 4 + 3j), 2 - 1j, 1 + 2j)
E["06 ex3"] = inn(roots(1, 0, 0, -7, 0, 0, -8), 2, -1 + s3 * 1j, -1 - s3 * 1j, -1, cis(60), cis(-60))
E["06 ex4-5"] = inn(roots(1, -5, 17, -13), 1, 2 + 3j, 2 - 3j) and inn(roots(1, 1, 1, 1, 1), cis(72), cis(144), cis(216), cis(288))
E["06 ex6-7"] = 3 + 4j + abs(3 + 4j) == 8 + 4j and all(close(z * z, z.conjugate()) for z in (0j, 1 + 0j, cis(120), cis(240)))
E["07 ex1"] = close(abs(1.8 + 2.4j), 3) and close(abs(4.2 + 5.6j), 7) and close(abs(1.8 + 2.4j - 3 - 4j), 2)
E["07 ex2"] = all(close(abs(complex(x, 2 * x - 3) - 4), abs(complex(x, 2 * x - 3) - 2j)) for x in range(-9, 9))
E["07 ex3"] = all(close(abs(z - 3), 2 * abs(z)) for z in (-1 + 2 * cis(t) for t in range(360)))
E["07 ex4"] = all(close(abs(z - 3) + abs(z + 3), 10) for z in (complex(5 * c_(t), 4 * s_(t)) for t in range(360))) and all(close(abs(complex(y * y / 8, y) - 2), y * y / 8 + 2) for y in range(-9, 9))
E["07 ex5"] = all(imag((z - 4) / z) for z in (2 + 2 * cis(t) for t in range(1, 360) if t != 180))
E["07 ex6-7"] = all(close(abs(2 * 3 * cis(t) + 1 - 1j - (1 - 1j)), 6) for t in range(360)) and all(close(abs(z) ** 2 + 4 * z.real, 5) for z in (-2 + 3 * cis(t) for t in range(360)))
E["07 quiz"] = all((abs(complex(x, y) - 1) < abs(complex(x, y) - 5)) == (x < 3) for x in range(-9, 9) for y in range(-9, 9))
E["u11"] = close(sum(1j**k for k in range(1, 32)), -1) and close(1j**-3, 1j)
E["u12"] = (4 - 3j)**2 == 7 - 24j and (2 + 1j)**3 == 2 + 11j
E["u13"] = close((3 - 8j) / 1j, -8 - 3j) and close(linsolve(lambda z: z + 3 - 2j * (z - 1)), (1 - 8j) / 5)
E["u14"] = [k for k in range(-50, 50) if imag(complex(k * k - 4, k + 2))] == [2] and (6 - 3j) * (2 + 1j) == 15
E["u15"] = (1 - 3j)**2 == -8 - 6j and inn([u - 1j for u in nth(2, 24 - 10j)], 5 - 2j, -5)
E["u16"] = (2 + 4j) * (2 - 4j) == 20 and close(1j, (1j - 1) / (1j + 1))
E["u21"] = (-2 + 1j + 4 + 5j) / 2 == 1 + 3j and 2 + 1j + 7 + 5j - 6 - 2j == 3 + 4j and (5 + 2j + 1 - 4j) / 2 == 3 - 1j
E["u22"] = abs(3 + 1j + 2 - 13j) == 13 and close(abs(1.5j - 4 - 1j), abs(1.5j - 2 - 5j)) and tri(1 + 1j, 5 + 3j, 3 + 7j) == 1
E["u23"] = close(per(rect(-2 + 5j)), 28) and area([0j, 2 + 6j, 2 - 6j]) == 12 and tri(0j, 5 + 5j, 5 - 5j) == 1 and close(abs(5 + 5j), 5 * 2**0.5)
E["u24"] = area([1 + 1j, 5 + 2j, 2 + 4j]) == 5.5 and area([0j, 4 + 1j, 2 + 6j]) == 11 and area([0j, 5 - 1j, 6 + 4j, 1 + 3j]) == 20
E["u25"] = close(rot(5 - 2j, 90), 2 + 5j) and imag((4 + 6j - 2 - 3j) / (5 + 1j - 2 - 3j))
E["u31"] = abs(deg(5 - 12j) - 292.6) < 0.05 and abs(5 - 12j) == 13
E["u32"] = close(2 * cis(30) + 2 * cis(150), 2j) and close(13 * cis(180 - math.degrees(math.asin(5 / 13))), -12 + 5j)
E["u33"] = close(10 * cis(20) / (5 * cis(110)), -2j) and close(s_(15), (6**0.5 - 2**0.5) / 4) and close((1 + 1j) / (s3 + 1j), complex(s3 + 1, s3 - 1) / 4)
E["u34"] = close(deg(-5 * complex(c_(35), -s_(35))), 145) and close(deg(complex(-s_(10), c_(10))), 100) and all(close(complex(s_(t), c_(t)), cis(90 - t)) for t in range(360))
E["u35"] = close(rot(2 * cis(70), 50), -1 + s3 * 1j) and tri(1 + 0j, 3 + 2j, complex(2 - s3, 1 + s3)) == 0
E["u36"] = close((-3 + 6j) / (2 - 4j), -1.5) and close((2 + 4j) / (3 + 1j), 1 + 1j) and all(imag((z + w) / (z - w)) for z in (3 * cis(20),) for w in (3 * cis(95), 3 * cis(300)))
E["u37"] = close(1 / (2 - 1j), (2 + 1j) / 5) and close(area(par4(4 * cis(75))), 1) and close(area(par4(100 * cis(75))), 1) and close(area(trap(3 * cis(30))), 20 * s3 / 9)
E["u38"] = all(close(1 + cis(t), 2 * c_(t / 2) * cis(t / 2)) for t in range(360)) and close(abs(1 + cis(120)), 1)
E["u41"] = close((2 * cis(40))**3, -4 + 4 * s3 * 1j) and close((3 * cis(70))**-3, cis(150) / 27) and close(complex(c_(20), -s_(20))**6, cis(240))
E["u43"] = first(lambda n: real(cis(40)**n)) == 9 and [n for n in range(1, 40) if real(cis(75)**n)] == [12, 24, 36] and not any(imag(cis(20)**n) for n in range(1, 400))
E["u44"] = idn(lambda t: c_(3 * t), lambda t: 4 * c_(t)**3 - 3 * c_(t)) and close(cis(30)**6 + cis(30)**-6, -2)
E["u45"] = all(close(z**4 * conj(z), 32j) for z in (s3 + 1j, -s3 + 1j, -2j)) and imag((0 - 2 * cis(60)) / (4 * cis(120) - 2 * cis(60)))
E["u51"] = inn(nth(3, -8j), 2j, -s3 - 1j, s3 - 1j)
E["u52"] = close(poly_area(nth(4, 81)), 18) and close(side(nth(6, 64)), 2)
E["u53"] = close((2 * cis(30))**5, -16 * s3 + 16j) and [n for n in range(3, 99) if close(area(reg(n, 2)), 12)] == [12] and least(3, 4) == 12 and len(U(3, 4)) == 6
E["u54"] = close((1 + om) * (1 + om**2), 1) and close(cis(72)**23, cis(216))
E["u56"] = conj_eq(4) == 6 and inn(roots(-3, 3, -1), 0.5 + s3 / 6 * 1j, 0.5 - s3 / 6 * 1j)
E["u61"] = inn(roots(1, -4j, -13), 3 + 2j, -3 + 2j)
E["u62"] = inn(R2(lambda z: z * conj(z) + 2 * z - 7 - 4j, 8, 15), 1 + 2j, -3 + 2j) and inn(R2(lambda z: z * z - 4 * conj(z) - 5, 8, 25), 5, -1, -2 + 7**0.5 * 1j, -2 - 7**0.5 * 1j)
E["u63"] = inn(R2(lambda z: z * z - 2 * conj(z), 4, 25), 0, 2, 2 * cis(120), 2 * cis(240))
E["u64"] = inn(roots(1, 0, -3, 0, -4), 2, -2, 1j, -1j) and inn([complex(z) for z in (np.poly1d([1, -2, 0])**2 + 7 * np.poly1d([1, -2, 0]) + 10).roots], 1 + 1j, 1 - 1j, 1 + 2j, 1 - 2j)
E["u65"] = inn(roots(1, -1j, 2), 2j, -1j)
E["u66"] = tri(0j, *roots(1, -6 * s3, 36)) == 0
c, r = loc(lambda z: abs((1 + 1j) * z - 4) - 4, 2 - 1.9j); E["u71"] = close(c, 2 - 2j, 1e-6) and close(r, 8**0.5, 1e-6)
c, r = loc(lambda z: (z * conj(z) + 2 * z + 2 * conj(z)).real - 5); E["u71b"] = close(c, -2, 1e-6) and close(r, 3, 1e-6) and (1 * 1 + 2 + 2 == 5)
E["u72"] = all(abs(p.imag - 2 * p.real + 3) < 1e-6 for p in eqd(4, 2j)) and close(abs(2 + 3j), abs(2 + 3j - 4)) and close(abs(2 + 3j), abs(2 + 3j - 6j)) and close(abs(2 + 3j)**2, 13)
E["u73"] = all(close(((1 - 2j) * complex(6 - 2 * y, y)).real, 6) for y in range(9)) and deg(6 + 6j) == 45 and deg(6j) == 90 and close(4 * cis(60), 2 + 2 * s3 * 1j)
f1, f2 = loc(lambda z: abs(z - 3) - 2 * abs(z)), loc(lambda z: abs(z - 8) - 3 * abs(z)); f3 = loc(lambda z: abs(z - 6j) - 2 * abs(z - 3), 3 + 0j)
E["u74"] = close(f1[0], -1, 1e-6) and close(f1[1], 2, 1e-6) and close(f2[0], -1, 1e-6) and close(f2[1], 3, 1e-6) and close(f3[0], 4 - 2j, 1e-6) and close(f3[1], 20**0.5, 1e-6)
E["u75"] = which([ell(25, 16)], rays(two(3, -3, 10))) == 0 and all(close(abs(z - 2), z.real + 2) for z in (y * y / 8 + 1j * y for y in range(-9, 9))) and all(close(abs(abs(z - 5j) - abs(z + 5j)), 6) for z in (x + 3j * (1 + x * x / 16)**0.5 for x in range(-9, 9)))
E["u76"] = close(abs(1.8 + 2.4j), 3) and close(abs(4.2 + 5.6j), 7) and close(abs(1.8 + 2.4j - 3 - 4j), 2) and close(abs(4.2 + 5.6j - 3 - 4j), 2) and top(lambda z: abs(z - 3 + 4j), ring(0, 2, 360000)) == 7 and abs(max(deg(z) for z in ring(4, 2) if z.imag > 0) - 30) < 1e-3 and close(abs(2 * s3 * cis(30) - 4), 2)
E["u77"] = img(lambda z: 2 * z + 1 - 1j, ring(0, 3, 30)) == (1 - 1j, 6) and all(imag((z - 4) / z) for z in ring(2, 2, 48) if abs(z) > 1e-6 and abs(z - 4) > 1e-6) and const(lambda z: (1 / z).real, [z for z in ring(2, 2, 60) if abs(z) > 1e-6]) == 0.25 and close(abs(3 + 4j - 6), 5)
# ---------- full questions: every value comes from the wording of the question, not from its solution ----------
P_, Q_ = 5 + 1j, (1 - 5j) / 2; z = sqr(P_ * Q_); w = P_ / z; assert close(z / w, Q_)
V(1605, P_ * Q_, z, w, bis(lambda k: ((z + k * w)**2).real, -9, 9), all(close(w**(4 * n), (-4)**n, 1e-6) for n in range(1, 12)))
F = lambda z: z * z + 2 * conj(z); O_ = R2(F, 6, 40); nz = [z for z in O_ if abs(z) > 1e-6]
V(1606, F(2 + 1j), all((abs(F(complex(x, y)).imag) < 1e-12) == (y == 0 or x == 1) for x in (-3, -1, 0, 0.5, 1, 2) for y in (-2, 0, 0.7, 3)), one(R2(lambda z: F(z) + 6, 8, 40), lambda z: z.imag > 0.1), len(O_), all(close(abs(z), 2) for z in nz) and abs(sum(nz)) < 1e-9)
a, b = -2 + 1j, 4 + 3j; d = a + 1j * (b - a) * abs(b - a) / 2 / abs(b - a); c = b + d - a; assert imag((d - a) / (b - a)) and close(abs(b - a), 2 * abs(d - a))
x = bis(lambda x: abs(x - a) - abs(x - c), -99, 99); V(2605, d, area([a, b, c, d]), x, area([a, complex(x), c]))
ab = [complex(a, b) for a in range(1, 9) for b in range(1, a) if close(abs(complex(a, b)), 34**0.5) and close(area([0j, complex(a, b), 1j * complex(a, -b)]), 8)]; z = one(ab, lambda z: True); w = 1j * conj(z); d1, d2 = z + w, z - w
V(2606, all(close(1j * conj(u), refl(u, 45)) and close(abs(1j * conj(u)), abs(u)) for u in (3 + 1j, 7.5 + 2j)), z, d1 / d2, ch(close(abs(d1), abs(d2)), imag(d1 / d2) and close(abs(d1 / d2), 4), close(abs(d1), abs(d2)), real(d1 / d2)), area([z, w, -z, -w]))
T = lambda t: (2 * cis(t), 2 * s3 * cis(t + 30)); angle = lambda p, v, q: min(deg((p - v) / (q - v)), deg((q - v) / (p - v)))
al = one(range(1, 90), lambda t: neg(T(t)[0] * T(t)[1])); a, b = T(23); V(3804, (b - a) / a, angle(0, a, b), area([0j, a, b]), al, T(al)[1] - T(al)[0]); assert all(close((T(t)[1] - T(t)[0]) / T(t)[0], (b - a) / a) for t in range(1, 90)) and close(abs(T(al)[1] - T(al)[0]), 2)
hexa = [1 - 1j, 1 + 2 * s3 + 1j]
for _ in range(4): hexa.append(hexa[-1] + (hexa[-1] - hexa[-2]) * cis(60))
M = sum(hexa) / 6; assert all(close(abs(v - M), 4) for v in hexa); c = (-6 + 2j) / M; V(3805, M, area(hexa), hexa[3], c, area([c * v for v in hexa]))
G = [(a, b) for a in range(1, 180) for b in range(1, a) if close(abs(4 * cis(a) + 4 * cis(b)), 4 * s3)]; dif = {a - b for a, b in G}; a, b = one(G, lambda t: close(16 * cis(t[0] + t[1]), -16)); p, q = 4 * cis(a), 4 * cis(b)
V(3806, all(pos((cis(a) + cis(b))**2 / cis(a + b)) for a in range(2, 180, 7) for b in range(1, a, 5)), one(dif, lambda t: True), p, one([rot(q, t, p) for t in (60, -60)], lambda u: abs(u) > 1e-9))
th = one(range(91, 180), lambda t: neg(cis(5 * t) / cis(t))); z = bis(lambda r: r**5 - 4 * r, 0.5, 9) * cis(th); n = first(lambda n: imag(cis(th * n)) and abs(z)**n > 100); S = lambda n: area([0j, z**n, z**(n + 1)])
V(4505, z, n, 128j if close(z**n, 128j) else None, all(close(S(n), 2**(n - 1)) for n in range(1, 15)), first(lambda n: close(S(n), 512)))
R = [v.real for v in roots(8, 0, -6, 1)]; V(4506, all(close(cis(t)**n - cis(t)**-n, 2j * s_(n * t)) for t in range(3, 360, 11) for n in range(1, 6)), idn(lambda t: s_(3 * t), lambda t: 3 * s_(t) - 4 * s_(t)**3) and close((cis(20) - 1 / cis(20))**3, 2j * s_(60) - 6j * s_(20)), max(t for t in range(1, 90) if close(6 * s_(t) - 8 * s_(t)**3, 1)), round(math.degrees(math.asin(-one(R, lambda x: x < 0))), 8)); assert len(R) == 3
def gi(n):  # exact Gaussian integers
    a, b = 1, 0
    for _ in range(n): a, b = a - b, a + b
    return 2 * a
V(4507, all(close(gi(n), 2 * 2**(n / 2) * c_(45 * n), 1e-7) for n in range(1, 30) if gi(n)), gi(10) + gi(16), sum(gi(n) == 0 for n in range(1, 51)), min(n for n in range(1, 200) if gi(n) == -128)); assert [n for n in range(1, 200) if gi(n) == -128] == [12, 13]
N = [n for n in range(1, 400) if (85 - 25) * n % 360 == 0]; n = one([n for n in N if n < 20], lambda n: 25 * n % 180 == 90); an = [(25 + 360 * k / n) % 360 for k in range(n)]
from itertools import combinations
eqs = [t for t in combinations([2 * cis(a) for a in an], 3) if tri(*t) == 0]; V(5606, all(n % 6 == 0 for n in N), n, sum(0 < a < 90 for a in an), len(eqs), area(list(eqs[0])))
Z4 = nth(4, (3 + 1j)**4); U4 = [z + 1j * z for z in Z4]; near = lambda R: [(p + q) / 2 for p, q in combinations(R, 2) if close(abs(p - q), side(R), 1e-6)]
V(5607, (3 + 1j)**4, poly_area(Z4), U4[0]**4, all(any(close(m, z, 1e-6) for z in Z4) for m in near(U4)) and len(near(U4)) == 4, poly_area(U4) - poly_area(Z4)); assert all(close(u**4, U4[0]**4, 1e-6) for u in U4)
z1 = one(roots(1, -(5 - 3j), 10 - 5j), Q1); z2 = 5 - 3j - z1; R = [z1, conj(z1), z2, conj(z2)]; K = rp(*R); assert all(real(k) for k in K)
V(6606, z1, K[1], K[4], poly_area(R), bis(lambda x: abs(x - z1) - abs(x - z2), -99, 99))
R = roots(1, 0, 0, 8 - 1j, 0, 0, -8j); R.sort(key=deg); V(6607, all(close(z**3, 1j, 1e-6) or close(z**3, -8, 1e-6) for z in R), one(R, lambda z: z.real < -1e-6 and z.imag > 1e-6), pr(R), area(R), first(lambda n: all(abs((z / abs(z))**n - ((z / abs(z))**n).real) < 1e-6 for z in R)))
# numbers that appear in the longer explanations
E["t1"] = close(1j**2027, -1j, 1e-9) or 2027 % 4 == 3
E["t1b"] = close(sum(1j**k for k in range(1, 32)), -1) and close(conj(3 - 4j) * 2 + 3 - 4j, 9 + 4j) and close((-2 + 3j) * (1 - 2j), 4 + 7j) and close((2 - 1j) * (-1 + 3j), 1 + 7j) and close(2 * (2 - 1j) - (-1 + 3j), 5 - 5j) and close((5 - 1j)**2, 24 - 10j) and close(1 / ((3 + 4j) / 5) + (3 + 4j) / 5, 1.2)
E["t2"] = close(area([0j, 4 + 1j, 2 + 6j]), 11) and close(area([1 + 1j, 3 + 2j, 7 + 4j]), 0) and close(abs((3 + 4j) * (5 - 12j)), 65) and close(abs(1.5j - 4 - 1j), abs(1.5j - 2 - 5j)) and close(2 + 1j + 1j * (3 + 1j), 1 + 4j)
E["t3"] = close((s3 + 1j) * (1 + s3 * 1j), 4j) and close(4 * cis(225), -2 * 2**0.5 * (1 + 1j)) and close((2 + 4j) / (3 + 1j), 1 + 1j) and close((-1 + 2j) / (1 + 1j), (1 + 3j) / 2) and abs(deg(1 + 3j) - 71.565) < 1e-3 and close(abs(4 * cis(20) - 6 * cis(80))**2, 28)
E["t4"] = first(lambda n: real(cis(40)**n)) == 9 and first(lambda n: real(cis(75)**n)) == 12 and not any(imag(cis(20)**n) for n in range(1, 400)) and close((-2j)**4 * 2j, 32j) and close(z6 := cis(30)**6 + cis(-30)**6, -2)
E["t5"] = close(side(nth(3, -27)), 3 * s3) and close(poly_area(nth(3, -27)), 27 * s3 / 4) and close((1 + s3 * 1j)**6, 64) and round(area(reg(100)), 2) == 3.14 and close((-1 + 2j)**4, -7 + 24j) and [round(n * math.sin(2 * math.pi / n), 2) for n in (6, 8, 12)] == [5.2, 5.66, 6.0] and conj_eq(2) == 4 and close((2j)**3, -8j)
E["t6"] = inn(roots(1, -2, 6, -2, 5), 1j, -1j, 1 + 2j, 1 - 2j) and inn(roots(1, -5, 17, -13), 2 + 3j, 2 - 3j, 1) and inn(roots(1, -(3 + 1j), 4 + 3j), 2 - 1j, 1 + 2j) and close(sum(R5 := roots(1, 1, 1, 1, 1)), -1) and close(np.prod(R5), 1) and close(abs(3 + 4j) + 3 + 4j, 8 + 4j) and inn(roots(1, -6 * s3, 36), 3 * s3 + 3j, 3 * s3 - 3j)
E["t7"] = close(((1 - 2j) * 6).real, 6) and close(deg(-1 - s3 * 1j), 240) and close(sum(abs(3 + 3.2j - f) for f in (3, -3)), 10) and close(9 / 25 + 3.2**2 / 16, 1)
E["t7b"] = close(abs(5 + 2.25j + 5) - 2.25, 8) and close(25 / 16 - (81 / 16) / 9, 1) and close(abs(4 + 5) - abs(4 - 5), 8) and close(abs(2 + 4j - 2), 4) and close(abs(10 - 3) + abs(10 + 3), 20)
run("complex", A, E)
