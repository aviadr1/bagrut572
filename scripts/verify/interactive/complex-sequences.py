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

def S(a, q, n): return sum(geo(a, q, k) for k in range(1, n + 1))
def P(a, q, n):
    p = 1
    for k in range(1, n + 1): p *= geo(a, q, k)
    return p
# ---------- 02-sums/01-finite-sum
a, q = 2, -1 + 1j; assert [geo(a, q, n) for n in range(1, 5)] == [2, -2 + 2j, -4j, 4 + 4j]; same(S(a, q, 3), -2j); same(S(a, q, 4), 4 + 2j); same(q ** 4, -4); same(-10 * (-2 - 1j) / 5, 4 + 2j); assert 4 * 135 == 540
same(cis(2, 60) - 1, s3 * 1j); q = -1 - 1j; same(S(1, q, 8), -6 + 3j); same(q ** 8, 16); assert arg(q) == 225 and 8 * 225 == 5 * 360; same(16 / (q - 1), -6.4 + 3.2j); same(15 * (-2 - 1j) / 5, -6 - 3j)
q = -3j; same(S(1, q, 4), -8 + 24j); same(q ** 4, 81); same(80 * (1 + 3j) / 10, 8 + 24j); assert 4 * 270 == 1080
# ---------- 02-zero-sum
zero = lambda t, n: abs(S(1, cis(1, t), n)) < 1e-9
assert zero(20, 18) and [t for t in range(0, 181, 15) if zero(t, 8)] == [45, 90, 135, 180] and S(1, 1, 8) == 8
assert sum(zero(36 * k, 10) for k in range(10)) == 9 and [36 * k for k in range(10) if zero(36 * k, 10) and not zero(36 * k, 5) and not zero(36 * k, 2) and 90 <= 36 * k <= 180] == [108]
assert zero(144, 5) and zero(72, 5) and zero(180, 2) and zero(80, 9) and 9 * 80 == 720
a, q = 2 - 1j, cis(1, 72); same(S(a, q, 30), 0); same(S(a, q, 21), a); same(S(a, q, 12), a + a * q); same(S(a, q, 99), -geo(a, q, 5))
# ---------- 03-infinite-sum
a, q = 13, 2j / 3; same(S(a, q, 200), 9 + 6j); same(39 * (3 + 2j) / 13, 9 + 6j); same(round(S(a, q, 5).real, 1) + 1j * round(S(a, q, 5).imag, 1), 9.8 + 4.8j); assert round(abs(geo(a, q, 6)), 1) == 1.7 and round(abs(geo(a, q, 7)), 1) == 1.1
assert isclose(abs(-0.8 + 0.7j) ** 2, 1.13) and round(sqrt(1.13), 2) == 1.06
same(1 / (1 + 0.5j), 0.8 - 0.4j); same(S(1, 0.2 + 0.4j, 200), 1 + 0.5j)
q = 0.6 - 0.3j; same(S(4 + 3j, q, 300), 10); assert isclose(abs(q) ** 2, 0.45)
q = -1j / 3; same(S(1, q, 100), (9 - 3j) / 10); same(geo(1, q, 3), -1 / 9); same(geo(1, q, 4), 1j / 27); same(1 / (1 + 1 / 9), 0.9)
same(1 - cis(1, 60), cis(1, -60)); same(1 / (1 - cis(1, 60)), cis(1, 60))
# ---------- 04-find-n
q = s3 + 1j; same(q, cis(2, 30)); same(geo(1, q, 7), -64)
assert arg(geo(1, cis(1.2, 45), 6)) == 225
assert [n for n in range(1, 80) if abs(geo(1, cis(1, 50), n) - cis(1, 200)) < 1e-9] == [5, 41, 77]
a, q = 5, -1 + 1j; assert [n for n in range(1, 40) if abs(S(a, q, n) - (10 - 15j)) < 1e-9] == [6]; same((10 - 15j) / 5, 2 - 3j); same(1 + (2 - 3j) * (-2 + 1j), 8j); same(q ** 6, 8j); assert 6 * 135 == 810 and 810 % 360 == 90
a, q = 3, 1 - 1j; assert [n for n in range(1, 40) if abs(S(a, q, n) - 45j) < 1e-9] == [8]; same(q ** 8, 16); assert 8 * 315 == 7 * 360
same(geo(2, 1 + 1j, 9), 32); assert not [n for n in range(1, 60) if abs(geo(2, 1 + 1j, n) + 32) < 1e-6]
# ---------- 05-product
q = cis(2, 30) ** 0.5; same(geo(cis(1, 10), q, 3), cis(2, 40)); same(geo(cis(1, 10), q, 5), cis(4, 70)); same(cis(1, 10) * cis(4, 70), cis(2, 40) ** 2)
for q in (2j, cis(1.3, 77), -0.4 + 1j): same(P((1 + 1j) / q ** 2, q, 5), -4 - 4j)
same((1 + 1j) ** 4, -4); a, q = 1 - 1j, cis(s2, 30); same(P(a, q, 4), 32); same(a ** 4, -4); same(q ** 6, -8); assert sum(range(7)) == 21 and sum(range(8)) == 28 and sum(range(6)) == 15
a, q = 1.3 - 0.7j, cis(1.2, 40); t = lambda n: geo(a, q, n); same(t(1) * t(9), t(5) ** 2); same(t(2) * t(3) * t(4), t(3) ** 3); same(P(a, q, 7), t(4) ** 7); same(t(2) * t(4), t(1) * t(5))
same(P(2, 1j, 6), -64j); same(P(2, 1j, 4), -16); same(2 * 1j ** 15, -2j)
# ---------- 06-combined
g1, g2 = 8 + 4j, -2 - 1j; same(g2 / g1, -0.25); sols = [(q, g1 / (1 + q)) for q in roots(g2 / g1 + 0j, 2)]
for q, a in sols: same(a + a * q, g1); same(geo(a, q, 3) + geo(a, q, 4), g2); assert isclose(abs(a), 8) and isclose(abs(geo(a, q, 3)), 2)
q, a = next(s for s in sols if s[0].imag > 0); same(q, 0.5j); same(a, 8); same(next(s for s in sols if s[0].imag < 0)[1], (24 + 32j) / 5)
T = a / (1 - q); same(T, (32 + 16j) / 5); same(S(a, q, 200), T); same(S(a, q, 4), 6 + 3j); same(g1 * (1 + q ** 4), 8.5 + 4.25j); assert isclose(abs(T), 16 * sqrt(5) / 5) and round(abs(T), 2) == 7.16
assert first(lambda n: abs(T - S(a, q, n)) < 0.01) == 10
b, p = 1.1 - 0.3j, 0.5 + 0.6j; same(S(b, p, 6) / S(b, p, 3), 1 + p ** 3); same(S(b, p, 4) / S(b, p, 2), 1 + p ** 2); same(b / (1 - p) - S(b, p, 5), p ** 5 * b / (1 - p))
print('02-sums ok')

def poly(cs, z): return sum(c * z ** (len(cs) - 1 - k) for k, c in enumerate(cs))
def tri3(A, B, C): return tri(B - A, C - A)
# ---------- 03-roots-as-sequence/01-solutions-as-terms
isset(roots(512 + 0j, 9), [geo(2, cis(1, 40), n) for n in range(1, 10)])
assert [n for n in range(3, 15) if isclose(15 + 2 * 360 / n, 87)] == [10] and isclose(15 + 360 / 5, 87)
assert isclose(abs(roots(32 + 0j, 5)[0]), 2) and isclose(abs(roots(243j, 5)[0]), 3)
a, q = 1 + 3j, cis(1, 45); same(geo(a, q, 43), -3 + 1j); same(geo(a, q, 4), -2 * s2 - s2 * 1j); same(geo(a, q, 2), -s2 + 2 * s2 * 1j); same(geo(a, q, 5), -1 - 3j); same(geo(a, cis(1, -45), 43), 3 - 1j); same(geo(a, q, 41), a)
a, q = 1.2 + 0.7j, cis(1, 30)
for idx in ([1, 5, 9], [1, 4, 7, 10], [1, 7], [1, 3, 5, 7, 9, 11]):
    z = [geo(a, q, n) for n in idx]; [same(x ** len(idx), z[0] ** len(idx)) for x in z]
isset(roots(81j, 4), [cis(3, 22.5 + 90 * k) for k in range(4)])
# ---------- 02-sum-and-product
def prod(zs):
    p = 1
    for z in zs: p *= z
    return p
same(sum(roots(5 - 2j, 7)), 0); assert round(29 ** (1 / 14), 2) == 1.27 and round(degrees(atan2(-2, 5)) / 7, 1) == -3.1
z = roots((2 + 5j) ** 6, 6); same(sum(z) - (2 + 5j), -2 - 5j)
for w, n, want in ((9, 2, -9), (8, 3, 8), (16, 4, -16), (-27, 3, -27), (4 - 7j, 10, -4 + 7j)): same(prod(roots(complex(w), n)), want)
same(sum(z + 2 + 1j for z in roots(1 + 2j, 3)), 6 + 3j); same(cis(1, 60) + cis(1, 120), s3 * 1j)
# ---------- 03-polynomial-by-sum
def solves(cs, zs): assert len(zs) == len(cs) - 1; [same(poly(cs, z), 0) for z in zs]
solves([1, -3, 9, -27], [3, 3j, -3j]); assert poly([1, -3, 9, -27], -3) == -108
for z in (0.3 + 1j, 2 - 1j): same(poly([1, -3, 9, -27], z), (z ** 4 - 81) / (z + 3)); same(poly([1, 3j, -9, -27j, 81], z), (z ** 5 - 243j) / (z - 3j)); same(poly([1] * 6, z), (z ** 6 - 1) / (z - 1))
def ratios(cs): return [cs[k + 1] / cs[k] for k in range(len(cs) - 1)]
assert [len(set(ratios(c))) == 1 for c in ([1, 4, 16, 64], [1, 4, 8, 16], [1, 1, 4, 4], [1, -4, -16, 64])] == [True, False, False, False]
same((3j) ** 5, 243j); isset(roots(243j, 5), [cis(3, 18 + 72 * k) for k in range(5)]); solves([1, 3j, -9, -27j, 81], [cis(3, t) for t in (18, 162, 234, 306)]); assert abs(poly([1, 3j, -9, -27j, 81], 3j)) > 1
# ---------- 04-combined
q = cis(1, 40); same(geo(2, q, 4), -1 + s3 * 1j); assert [n for n in range(4, 15) if isclose(3 * 360 / n, 120)] == [9]; same(geo(2, cis(1, 30), 5), cis(2, 120)); same(geo(2, cis(1, 60), 3), cis(2, 120))
assert 2 ** 9 == 512; same(S(2, q, 9), 0); same(S(2, q, 100), 2); same(geo(2, q, 9), cis(2, 320)); [same(geo(2, q, n) ** 3, 8) for n in (1, 4, 7)]
v = [geo(2, q, n) for n in range(1, 10)]; A = sum(tri(v[k], v[(k + 1) % 9]) for k in range(9)); assert isclose(A, 18 * sin(radians(40))) and round(A, 2) == 11.57 and round(4 * pi, 2) == 12.57
b = [z + 3 for z in v]; same(sum(b), 27); assert abs(b[1] / b[0] - b[2] / b[1]) > 0.1 and isclose(abs(b[3]), sqrt(7)) and b[0] == 5
solves([2 ** k for k in range(9)], v[1:])
print('03-roots-as-sequence ok')

# ---------- 04-exam-strategy/01-recognise
assert 128 / 2 == 64 and 2 ** 8 == 256 and len(roots(-1 + 0j, 8)) == 8 and (-1) ** 8 == 1
for q in (2 + 1j, 2 - 1j): same(q ** 2, 4 * q - 5)
# ---------- 02-areas
def T(a, q, n): return tri(geo(a, q, n), geo(a, q, n + 1))
assert isclose(T(2, cis(2, 50), 2) / T(2, cis(2, 50), 1), 4) and isclose(T(2, cis(1.5, 80), 2) / T(2, cis(1.5, 80), 1), 2.25)
a, q = 2, cis(3, 30); assert [round(T(a, q, n), 6) for n in (1, 2, 3)] == [3, 27, 243]
a, q = cis(1, 13), cis(s2, 70); assert isclose(tri3(*[geo(a, q, n) for n in (4, 5, 6)]) / tri3(*[geo(a, q, n) for n in (1, 2, 3)]), 8)
assert isclose(sum(T(6, 1j / 3, n) for n in range(1, 60)), 27 / 4) and isclose(6 / (1 + 1 / 9), 5.4) and isclose(6 / (1 - 1 / 3), 9)
q = cis(2, 60); assert isclose(T(1, q, 1), s3 / 2) and isclose(T(1, q, 2), 2 * s3) and isclose(tri(1, q ** 2), s3) and isclose(tri3(1, q, q ** 2), 3 * s3 / 2) and isclose(tri3(q, q ** 2, q ** 3), 6 * s3)
# ---------- 03-derived-sequences
assert [round(1.2 ** (2 * k), 2) for k in range(3)] == [1, 1.44, 2.07]
a, q = 1.4 - 0.3j, 3j
for f, want in ((lambda z: z * z.conjugate(), 9), (lambda z: z.conjugate(), -3j), (lambda z: z * z, -9), (lambda z: z / abs(z), 1j)): [same(f(geo(a, q, n + 1)) / f(geo(a, q, n)), want) for n in (1, 2, 5)]
assert points(120) == 3 and points(60) == 6 and points(180) == 2 and [t for t in range(20, 181, 20) if points(t) == 3] == [120]
a, q = 1 - 3j, (1 + 2j) / 5; assert isclose(sum(abs(geo(a, q, n)) ** 2 for n in range(1, 80)), 12.5) and isclose(abs(q) ** 2, 0.2)
q = 2 + 1j; same(1 + 3, 4); same(q + 3, 5 + 1j); same(q ** 2 + 3, 6 + 4j); assert [(q ** k).real for k in range(4)] == [1, 2, 3, 2]
assert [round(abs(geo(2, 1 + 1j, n)) ** 2) for n in (1, 2, 3)] == [4, 8, 16]
# ---------- 04-loci-and-parameters
for t in range(0, 360, 23): assert isclose(abs((2j + cis(1, t)) * -2j - 4), 2)
m = s3; assert abs((5 * (1 + m * 1j) ** 3).imag) < 1e-9; m = 1 / s3; assert abs(((1 + m * 1j) ** 3).real) < 1e-9 and 3 * 45 == 135
for m in (2, -2): same((m - 2j) ** 2, -4 * m * 1j); same((m - 2j) ** 4, -64)
near = min((abs(6 + 8j + cis(5, t / 100)), t) for t in range(36000)); assert abs(near[0] - 5) < 1e-6
assert all(isclose(abs(z - (6 + 8j)), 5) for z in (3 + 4j, 9 + 12j, 1 + 8j, 6 + 3j)); assert isclose(abs(1 + 8j), sqrt(65)) and round(abs(6 + 3j), 1) == 6.7
# ---------- 05-full-questions
a1, a4 = cis(8, 20), cis(1, 200); same(a4 / a1, -1 / 8); qs = roots(a4 / a1, 3); assert sorted(round(arg(a1 * q)) for q in qs) == [80, 200, 320]
q = next(q for q in qs if quad(a1 * q) == 4); same(q, cis(0.5, 300))
for n in range(1, 30): same(geo(a1, q, n), cis(2.0 ** (4 - n), 300 * n - 280)); assert (300 * n - 280) % 180
assert isclose(T(a1, q, 1), 8 * s3) and isclose(sum(T(a1, q, n) for n in range(1, 60)), 32 * s3 / 3); same(S(a1, q, 6), 63 / 64 * a1 / (1 - q))
print('04-exam-strategy ok')
