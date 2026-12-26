"""Independent check of the numbers in src/data/interactive/complex-sequences/**. Recomputes from the givens of every step."""
from math import atan2, ceil, cos, degrees, floor, gcd, hypot, isclose, log, pi, radians, sin, sqrt
s3, s2 = sqrt(3), sqrt(2)
def cis(r, d): return complex(r * cos(radians(d)), r * sin(radians(d)))
def same(a, b, what=''): assert abs(complex(a) - complex(b)) < 1e-7 * (1 + abs(b)), f'{what}: {a} != {b}'
def arg(z): return round(degrees(atan2(z.imag, z.real)), 6) % 360
def geo(a, q, n): return a * q ** (n - 1)
def roots(w, k): return [cis(abs(w) ** (1 / k), (arg(w) + 360 * m) / k) for m in range(k)]
def isset(zs, ws):
    assert len(zs) == len(ws)
    for z in zs: assert min(abs(z - w) for w in ws) < 1e-7, (zs, ws)
def quad(z):
    assert abs(z.real) > 1e-9 and abs(z.imag) > 1e-9; return int(arg(z) // 90) + 1
def first(ok, top=2000, start=1): return next(n for n in range(start, top) if ok(n))
def every(ok, top): return [n for n in range(1, top + 1) if ok(n)]
def points(theta, top=400): return first(lambda k: k * theta % 360 == 0, top)      # distinct points for |q| = 1

# ---------- 01-spirals/01-rotate-and-stretch
same(geo(2, cis(1.5, 45), 2), cis(3, 45)); same(geo(2, cis(1.5, 45), 3), 4.5j); assert 45 * 45 == 2025
q = -s3 + 1j; assert isclose(abs(q), 2) and isclose(arg(q), 150)
for z, want in ((-0.6 + 0.8j, 1), (0.5 - 0.5j, 0.5), (1 + 0.1j, 1.01), (-2, 4)): assert isclose(abs(z) ** 2, want)
same(3j * (2 + 1j), -3 + 6j); same(3 * (2 + 1j), 6 + 3j); same(1j * (2 + 1j), -1 + 2j); same(2 + 1j + 3j, 2 + 4j); assert isclose(abs(-3 + 6j), 3 * sqrt(5))
same(4 * (1 - 2j), 4 - 8j); assert round(arg(1 - 2j) - 360) == -63 and round(abs(4 - 8j), 1) == 8.9 and isclose(abs(1 - 2j), sqrt(5))
# ---------- 02-general-term
a, q = cis(3, 15), cis(2, 25); same(geo(a, q, 6), cis(96, 140)); assert (3 * 2) ** 5 == 7776
for n in range(1, 25): same(geo(a, q, n), cis(3 * 2 ** (n - 1), 25 * n - 10)); same(geo(cis(1, 30), cis(1.2, 40), n), cis(1.2 ** (n - 1), 40 * n - 10))
assert 25 * 20 - 10 == 490 and 490 - 360 == 130
a, q = 2j, 1 - 1j; same(geo(a, q, 7), -16); same(geo(a, q, 8), -16 + 16j); same(q ** 6, 8j); assert isclose(abs(q), s2) and arg(q) == 315 and 90 + 6 * 315 == 1980
same(cis(16, 90), 16j)
same(cis(48, 200) / cis(2, 30) ** 4, cis(3, 80)); same(cis(48, 200) / cis(2, 30) ** 5, cis(1.5, 50)); assert 200 + 120 == 320
for n in range(1, 12): same(geo(-2, cis(3, 20), n), cis(2 * 3 ** (n - 1), 160 + 20 * n))
assert arg(geo(-2, cis(3, 20), 10)) in (0, 360) and 180 + 200 == 380
# ---------- 03-find-q
isset(roots(27 / 8, 3), [1.5, cis(1.5, 120), cis(1.5, 240)]); assert 8 * 1.5 ** 3 == 27
hits = [(p, t) for p in (1, 1.25, 1.5, 1.75) for t in range(0, 360, 15) if abs(8 * cis(p, t) ** 3 - 27) < 1e-6]; assert hits == [(1.5, 0), (1.5, 120), (1.5, 240)]
w = 27 / 1j; same(w, -27j); isset(roots(w, 3), [3j, cis(3, 210), cis(3, 330)]); z = [z for z in roots(w, 3) if abs(z.real) > 1e-9 and quad(z) == 3]
assert len(z) == 1; same(z[0], -3 * s3 / 2 - 1.5j); same(1j * z[0] ** 3, 27); same(cis(3, 330), 1.5 * s3 - 1.5j); same(cis(3, 240), -1.5 - 1.5 * s3 * 1j)
for w, k, args in ((-9, 2, [90, 270]), (81, 4, [0, 90, 180, 270]), (-81, 4, [45, 135, 225, 315]), (-1, 3, [60, 180, 300])): isset(roots(complex(w), k), [cis(abs(w) ** (1 / k), t) for t in args])
qs = roots(-27 + 0j, 3); a2 = {round(arg(cis(1, 100) * q)): q for q in qs}; assert set(a2) == {160, 280, 40}; same(a2[280], -3); assert [quad(cis(1, t)) for t in (160, 280, 40)] == [2, 4, 1]
isset(roots(81 + 0j, 4), [3, 3j, -3, -3j]); same(2 / 9, 2 / (3 + 0j) ** 2); same(-2 / 9, 2 / (3j) ** 2); assert 162 / 2 == 81
isset(roots(-9 + 0j, 4), [cis(s3, 45 + 90 * m) for m in range(4)]); assert [round(arg(z)) for z in roots(-9 + 0j, 4) if quad(z) == 2] == [135]
# ---------- 04-moduli
a, q = 6 + 8j, 1 + 1j; assert isclose(abs(geo(a, q, 9)), 160) and abs(a) == 10 and 10 * 2 ** 8 == 2560
assert 2 * 1.5 ** 3 == 6.75 and round(2 * 1.25 ** 3, 1) == 3.9
assert isclose(sqrt(5 / 20), 0.5)
a, q = 2j, -3 + 3j; same(a * q, -6 - 6j); assert isclose(abs(a * q - a), 10) and isclose(abs(a * q), 6 * s2) and abs(q - 1) == 5
import cmath
tri = lambda u, v: abs((u.conjugate() * v).imag) / 2
for q in (cis(1.7, 35), cis(0.4, 200)):
    t = [geo(cis(2, 11), q, n) for n in range(1, 6)]
    assert isclose(abs(t[4]) / abs(t[1]), abs(q) ** 3) and isclose(abs(t[2] - t[1]) / abs(t[1] - t[0]), abs(q)) and isclose(tri(t[1], t[2]) / tri(t[0], t[1]), abs(q) ** 2)
assert first(lambda n: 50 * 0.8 ** (n - 1) < 10) == 9 and round(50 * 0.8 ** 7, 1) == 10.5 and round(0.8 ** 7, 2) == 0.21 and round(0.8 ** 8, 3) == 0.168 and round(log(0.2) / log(0.8), 2) == 7.21
# ---------- 05-real-or-imaginary
real = lambda a, t: lambda n: (a + t * (n - 1)) % 180 == 0
imag = lambda a, t: lambda n: (a + t * (n - 1)) % 180 == 90
assert every(real(40, 35), 41) == [5, 41] and all((36 * k - 1) % 7 for k in range(2, 8)) and (36 * 8 - 1) / 7 == 41
assert [t for t in range(0, 180, 5) if imag(t, 25)(4)] == [15] and [t for t in range(0, 180, 5) if real(t, 25)(4)] == [105]
assert every(imag(70, 20), 40) == [2, 11, 20, 29, 38] and [n for n in range(1, 41) if (70 + 20 * (n - 1)) % 360 == 90] == [2, 20, 38]
assert [x % 360 for x in (1080, 900, 450, 630)] == [0, 180, 90, 270]
assert every(real(15, 60), 1000) == [] and 15 + 3 * 60 == 195
assert first(real(20, 70)) == 11 and 20 + 700 == 720 and [18 * k + 5 for k in (1, 2, 3, 4)] == [23, 41, 59, 77]
# ---------- 06-rays-and-polygons
assert points(40) == 9 and points(36) == 10 and points(108) == 10 and points(72) == 5 and 10 * 108 == 3 * 360
assert [t for t in range(12, 121, 6) if 10 * t == 360] == [36]
assert points(150) == 12 and 150 * 12 == 5 * 360 and [points(t) for t in (24, 135, 140, 160)] == [15, 8, 18, 9]
q = cis(1.2, 45); same(geo(cis(1, 10), q, 6) / geo(cis(1, 10), q, 2), -1.2 ** 4); assert round(1.2 ** 4, 2) == 2.07
assert [t for t in range(15, 166, 15) if 4 * t % 360 == 0] == [90] and [t for t in range(15, 166, 15) if 4 * t % 360 == 180] == [45, 135]
a = 2 + 1j; same(geo(a, 1j, 60), 1 - 2j); same(geo(a, 1j, 3), -2 - 1j); same(geo(a, 1j, 2), -1 + 2j); assert 59 == 14 * 4 + 3
same(1 + s3 * 1j, cis(2, 60)); same(geo(3, 1 + s3 * 1j, 7), 192)
# ---------- 07-combined
a1, a5 = -1 + s3 * 1j, -16 - 16 * s3 * 1j; same(a1, cis(2, 120)); same(a5, cis(32, 240)); same(a5 / a1, cis(16, 120))
qs = roots(a5 / a1, 4); isset(qs, [cis(2, 30 + 90 * m) for m in range(4)]); assert [round(arg(a1 * q)) for q in qs] == [150, 240, 330, 60]
q = [q for q in qs if quad(a1 * q) == 4]; assert len(q) == 1; q = q[0]; same(q, -s3 - 1j)
for n in range(1, 20): same(geo(a1, q, n), cis(2 ** n, 210 * n - 90))
assert 210 * 5 - 90 == 960 and every(real(120, 210), 16) == [3, 9, 15] and 210 * 3 - 90 == 540; same(geo(a1, q, 3), -8); assert isclose(abs(geo(a1, q, 9)), 512)
assert first(lambda n: 210 * (n - 1) % 360 == 0, start=2) == 13 and 2 ** 12 == 4096
t = [geo(a1, q, n) for n in range(1, 8)]; assert isclose(tri(t[0], t[1]), 2) and isclose(tri(t[4], t[5]), 512)
print('01-spirals ok')
