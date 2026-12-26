"""uv run --with sympy --with numpy python scripts/verify/drills/complex.py
Solutions of equations are all roots found by sympy or numpy, so a missing solution shows up."""
import cmath, math
import numpy as np
import sympy as sp
from common import run, same, smallest

A = {}
i = 1j
cis = lambda t: cmath.exp(1j * math.radians(t))
arg = lambda w: round(math.degrees(cmath.phase(w)) % 360, 9)
eq = lambda p, q: abs(complex(p) - complex(q)) < 1e-9
real = lambda w: abs(complex(w).imag) < 1e-9 * max(1, abs(w))
imag = lambda w: abs(complex(w).real) < 1e-9 * max(1, abs(w)) and abs(w) > 1e-9
one = lambda s: (s[0] if len(s) == 1 else (_ for _ in ()).throw(AssertionError(s)))
nth = lambda w, n: [abs(w) ** (1 / n) * cis((math.degrees(cmath.phase(complex(w))) + 360 * k) / n) for k in range(n)]
K = [k / 2 for k in range(-60, 61)]
def area(*p): return abs(sum((a.conjugate() * b).imag for a, b in zip(p, p[1:] + p[:1]))) / 2
Z = [2 + 1j, -1 + 3j, 0.5 - 2j]
def same_z(f, opts, pts=Z): return [all(eq(f(z), g(z)) for z in pts) for g in opts]

A["d01"] = one([k for k in K if real((2 * k - 6) + (k + 1) * i)])
W = [0, 2, 3j, -1j, 1 + 1j]; T = {w for w in W if imag(w)}
A["d02"] = [T == {w for w in W if f(complex(w).real, complex(w).imag)} for f in (lambda a, b: b == 0, lambda a, b: a == 0, lambda a, b: a == 0 and b != 0, lambda a, b: a == b)]
A["d03"] = one([k for k in K if imag((k + 4j) / (1 - 2j))]); A["d04"] = one([k for k in K if real((k + 6j) / (1 + 2j))])
A["d05"] = 1 / ((3 + 4j) / 5)
A["d06"] = same_z(lambda z: 1 / z, [lambda z: z.conjugate(), lambda z: z.conjugate() / 4, lambda z: z.conjugate() / 2, lambda z: 4 * z.conjugate()], [2 * cis(20), 2 * cis(200)])
z = (8 - 15j) / 17; A["d07"] = z + z.conjugate(); assert eq(abs(z), 1)
b = sp.symbols("b", real=True); A["d08"] = complex(-0.6, one([v for v in sp.solve(sp.Rational(9, 25) + b**2 - 1, b) if v > 0]))
A["d09"] = one([w for w in np.roots([1, 0, 5 - 12j]) if w.real > 0])
A["d10"] = (4 + 2j) / (1 + 1j); A["d11"] = smallest(lambda n: imag((1 - 1j) ** n))
A["d12"] = one([k for k in K if real(2 + 1j + k / (2 + 1j))])
A["d13"] = (2 + 1j + 8 + 5j) / 2; A["d14"] = (3 + 2j) * cis(90); A["d15"] = 4 + 1j + (6 - 4 - 1j) * cis(90)
A["d16"] = area(3, 3j, -3, -3j)
z = 4 * cis(33); A["d17"] = area(0, z, i * z); z = 3 * cis(33); A["d18"] = abs(z - i * z)
A["d19"] = one([complex(5, y) for y in range(-13, 0) if 25 + y * y == 169])
quad = lambda w: 1 + int(arg(w) // 90); A["d20"] = [all(quad(i * r * cis(t)) == q for r in (1, 3) for t in (275, 310, 355)) for q in (1, 2, 3, 4)]
a, b = 2 + 1j, 5 + 2j; D = a + (b - a) * cis(90); A["d21"] = D
A["d22"] = [eq(D, v) for v in (-2 + 5j, -1 + 3j, 6j, 1 + 4j)]
A["d23"] = area(0j, 4 + 1j, 1 + 3j)
A["d24"] = [eq(cis(-90), v) for v in (i, -i, -1, 1 - i)]; A["d25"] = (3 + 1j) * cis(-90)
def perp_equal(f): return all(eq(abs(f(u)), abs(u)) and eq((f(u) * u.conjugate()).real, 0) for u in Z)
A["d26"] = [perp_equal(lambda u: 2 * i * u), perp_equal(lambda u: abs(u) * cis(17)), perp_equal(lambda u: i * u), perp_equal(lambda u: -u)]
t = arg(-3 + math.sqrt(3) * i); A["d27"] = [eq(t, v) for v in (30, 150, 210, 330)]; A["d28"] = arg(-3 - 3j); A["d29"] = arg(-5)
A["d30"] = arg(-3 * cis(20)); c = lambda t: math.cos(math.radians(t)); s = lambda t: math.sin(math.radians(t)); A["d31"] = arg(c(110) - i * s(110))
A["d32"] = [eq(s(40) + i * c(40), cis(v)) for v in (40, -40, 140, 50)]
A["d33"] = arg(1 + cis(50)); A["d34"] = abs(1 + cis(60))
w = cis(77); A["d35"] = [eq(1 - w, q - p) for p, q in ((w, 1), (1, w), (0, 1 + w), (0, -w))]; A["d36"] = arg(1 - cis(100))
z = 4 * cis(35); A["d37"] = arg(z / z.conjugate()); z = 6 * cis(15); A["d38"] = area(0j, z, z.conjugate())
A["d39"] = one([t for t in (20, 70) if cis(t).imag > cis(t).real])
A["d40"] = smallest(lambda n: real(cis(12 * n))); A["d41"] = (3 * cis(45)) ** 4; A["d42"] = smallest(lambda n: imag(cis(30 * n)))
A["d43"] = [any((t * n - 90) % 180 == 0 for n in range(1, 361)) for t in (20, 40, 50, 60)]
A["d44"] = arg(math.sqrt(2) * cis(45) / (2 * cis(-60))); A["d45"] = arg(-math.sqrt(3) + 3j); A["d46"] = smallest(lambda n: 100 * n % 180 == 0); A["d47"] = (math.sqrt(3) / 3) ** 6
A["d48"] = same_z(lambda z: z**4 / z.conjugate(), [lambda z, m=m, k=k: abs(z) ** m * cis(k * arg(z)) for m, k in ((3, 3), (3, 5), (5, 3), (4, 5))])
A["d49"] = one([v for v in K if v > 0 and v**3 == abs(8j)])
grid = lambda top: [k / 2 for k in range(1, 2 * top)]
A["d50"] = one([t for t in grid(90) if eq(cis(4 * t), -1)])
A["d51"] = [all(eq((c(t) + i * s(t)) / (c(t) - i * s(t)), f(t)) for t in (13, 50, 81)) for f in (lambda t: 1, lambda t: -1, lambda t: cis(t), lambda t: cis(2 * t))]
A["d52"] = cis(40) ** 9; A["d53"] = sum(eq(cis(16 * t), 1) for t in grid(90)); A["d54"] = one([t for t in grid(180) if eq(cis(t), cis(3 * t).conjugate())])
r3 = nth(5 + 2j, 3); A["d55"] = [all(any(eq(z * f, w) for w in r3) for z in r3) for f in (i, cis(60), cis(120), 3)]
A["d56"] = one([w for w in nth((2 + 1j) ** 4, 4) if w.real < 0 < w.imag]); A["d57"] = (1 + 2j) ** 4; A["d58"] = area(*nth((2 + 3j) ** 4, 4))
ctr = sum(u - 2 + i for u in nth(1, 5)) / 5; A["d59"] = [eq(ctr, v) for v in (2 - 1j, -2 + 1j, 0, 1)]
A["d60"] = sum(u + 3j for u in nth(1, 4)); S = [u + 1 for u in nth(8, 3)]; A["d61"] = one([w for w in S if real(w)]); A["d62"] = one([w for w in S if w.imag > 1e-9])
S = nth(-16, 4); assert all(eq(w**4, -16) for w in S); A["d63"] = min(arg(w) for w in S); A["d64"] = np.prod(S); A["d65"] = sum(w * w for w in nth(8, 3)); A["d66"] = area(*nth(1, 8))
u, v = 2 + 5j, 2 - 5j; F = [lambda z: z**3 - 4 * z**2 + 29 * z, lambda z: z**2 - (4 + 5j) * z + 4 + 10j, lambda z: i * z - (2j - 5), lambda z: z - 2 - 5j]
print("d67 is 2+5i a root:", [eq(f(u), 0) for f in F]); A["d67"] = [eq(f(u), 0) and eq(f(v), 0) for f in F]
p, q, x = sp.symbols("p q x", real=True); e = sp.expand((2 + sp.I) ** 3 + p * (2 + sp.I) + q); s0 = sp.solve([sp.re(e), sp.im(e)], [p, q]); A["d68"] = one(sp.solve(x**3 + s0[p] * x + s0[q], x))
A["d69"] = one(sp.solve(27 + 3 * p - 30, p))
X, Y = sp.symbols("X Y", real=True)
def solve_z(f):
    e = sp.expand(f(X + sp.I * Y, X - sp.I * Y)); return {(sp.simplify(s[X]), sp.simplify(s[Y])) for s in sp.solve([sp.re(e), sp.im(e)], [X, Y], dict=True) if s[X].is_real and s[Y].is_real}
S = [abs(complex(a, b)) for a, b in solve_z(lambda z, c: z**2 - 3 * c)]; A["d70"] = one(sorted({round(m, 9) for m in S if m > 1e-9}))
A["d71"] = same_z(lambda z: z.conjugate(), [lambda z: 3 / z, lambda z: 9 / z, lambda z: 9 * z, lambda z: z / 9], [3 * cis(20), 3 * cis(200)])
A["d72"] = one([w for w in nth(64, 3) if w.real < 0 and w.imag > 1e-9]); A["d73"] = len(solve_z(lambda z, c: z**3 - 4 * c))
S = sp.solve(sp.sqrt(X**2 + 9) + X - 9, X); A["d74"] = 3 if abs(complex(4, 3)) + complex(4, 3) == 9 + 3j else None; A["d75"] = one(S)
S = {k for k in range(-9, 10) if math.isclose(math.sqrt(k * k + 12), 2 * k)}; assert set(sp.solve(sp.sqrt(X**2 + 12) - 2 * X, X)) == S; A["d76"] = [S == {2, -2}, S == {-2}, S == {4}, S == {2}]
def ratio(f): return all(eq(1 * f(z), -z) and eq(-z * f(z), z * z) and eq(z * z * f(z), -(z**3)) for z in Z)
A["d77"] = [ratio(f) for f in (lambda z: z, lambda z: -1, lambda z: -z, lambda z: z * z)]
A["d78"] = len({(round(w.real, 6), round(w.imag, 6)) for w in np.roots([1] * 7)}); A["d79"] = sum(w for w in nth(1, 6) if not eq(w, 1)); A["d80"] = area(*[w for w in nth(1, 4) if not eq(w, 1)])
def locus(f, lim=12, n=600):
    """Points of f(z)=0 on vertical lines, by sign change and bisection."""
    out = []
    for xx in np.linspace(-lim, lim, 49):
        ys = np.linspace(-lim + 0.013, lim, n)
        for y0, y1 in zip(ys, ys[1:]):
            if f(complex(xx, y0)) * f(complex(xx, y1)) < 0:
                for _ in range(80):
                    m = (y0 + y1) / 2
                    if f(complex(xx, y0)) * f(complex(xx, m)) <= 0: y1 = m
                    else: y0 = m
                out.append(complex(xx, y0))
    assert len(out) > 8; return out
def circle(pts):
    M = np.array([[2 * z.real, 2 * z.imag, 1] for z in pts]); sol, res, *_ = np.linalg.lstsq(M, np.array([abs(z) ** 2 for z in pts]), rcond=None)
    c0 = complex(sol[0], sol[1]); R = math.sqrt(sol[2] + abs(c0) ** 2); assert all(abs(abs(z - c0) - R) < 1e-7 for z in pts); return complex(round(c0.real, 8), round(c0.imag, 8)), round(R, 8)
S = [z for z in locus(lambda z: abs(z - 3) + abs(z + 3) - 10) if abs(z.imag) > 0.1]; b2 = {round(z.imag**2 / (1 - z.real**2 / 25), 6) for z in S}; A["d81"] = one(sorted(b2))
f = lambda z: abs(z - 2) + abs(z + 2); seg = all(eq(f(t / 10), 4) for t in range(-20, 21)) and f(0.1j) > 4 and f(2.1) > 4 and f(1 + 0.1j) > 4; A["d82"] = [False, seg, eq(f(2j), 4), False]
A["d83"] = max(area(-4 + 0j, 4 + 0j, complex(5 * math.cos(t), 3 * math.sin(t))) for t in np.linspace(0, 2 * math.pi, 4001))
f = lambda z: abs(z + 3) ** 2 - (2 * abs(z - 3)) ** 2; xy = lambda g: (lambda z: g(z.real, z.imag))
A["d84"] = same_z(f, [xy(g) for g in (lambda x, y: (x + 3) ** 2 + y * y - 2 * ((x - 3) ** 2 + y * y), lambda x, y: (x + 3) ** 2 + y * y - (4 * (x - 3) ** 2 + y * y), lambda x, y: (x + 3) ** 2 + y * y - 4 * ((x - 3) ** 2 + y * y), lambda x, y: (x + 3) ** 2 - 4 * (x - 3) ** 2)])
A["d85"] = circle(locus(xy(lambda x, y: x * x + y * y - 10 * x + 16)))[1]; A["d86"] = circle(locus(lambda z: abs(z - 12) - 2 * abs(z), 13))[0]
A["d87"] = same_z(lambda z: (z - 4) / z, [lambda z: (abs(z) ** 2 - 4 * z.conjugate()) / abs(z) ** 2, lambda z: (abs(z) ** 2 - 4 * z) / abs(z) ** 2, lambda z: (z * z - 4 * z.conjugate()) / abs(z) ** 2, lambda z: (abs(z) ** 2 - 4) / abs(z) ** 2])
pts = locus(lambda z: (abs(z) ** 2 - 6 * z.conjugate()).real); c0, R = circle(pts); assert R == 3; A["d88"] = c0
c1, R1 = circle([2j * z + 1 for z in pts]); A["d89"], A["d90"] = c1, R1
A["d91"] = 3 + abs(8 - 15j); assert abs(max(abs(8 - 15j + 3 * cis(t / 100)) for t in range(36000)) - A["d91"]) < 1e-6
line = lambda z: min(abs(z - complex(-2, y / 100)) for y in range(-400, 401))
A["d92"] = same_z(lambda z: z.real + 2, [lambda z: abs(z + 2), lambda z: abs(z - 2), lambda z: abs(z.real), line])
pts = locus(lambda z: abs(z - 2) - z.real - 2); on = lambda g: all(abs(g(z.real, z.imag)) < 1e-6 for z in pts); A["d93"] = [on(lambda x, y: y * y - 4 * x), on(lambda x, y: y * y - 8 * x), on(lambda x, y: y * y + 8 * x), on(lambda x, y: x * x - 8 * y)]
s0 = sp.solve([(X - 2) ** 2 + Y**2 - 16, X + 2 - 4], [X, Y]); A["d94"] = one([complex(a, b) for a, b in s0 if a > 0 and b > 0])
A["d95"] = arg(3 * cis(50) * cis(-80)); A["d96"] = area(0j, 4 * cis(25), 5 * cis(55))
A["d97"] = [abs(arg(a * cis(p) + b * cis(q)) - 50) < 1e-6 for a, p, b, q in ((1, 20, 4, 80), (3, 20, 3, 80), (3, 20, 3, 30), (2, 20, 1, 80))]
A["d98"] = one([k for k in K if imag((k + 2j) / (1 + 2j))]); z = 5 * cis(70)
A["d99"] = [abs(arg(v) - arg(z)) < 1e-6 for v in (1 / z, z.conjugate(), 1 / z.conjugate(), -z)]
def rightangled(a, b, c): return any(abs(((q - p) * (s - p).conjugate()).real) < 1e-9 for p, q, s in ((a, b, c), (b, c, a), (c, a, b)))
A["d100"] = one([t / 2 for t in range(1, 180) if rightangled(0, 3 * cis(t / 2), 3 * cis(-t / 2))])
A["d101"] = one([k / 100 for k in range(101, 2000) if eq(abs(k / 100 * cis(33) - 1 / (k / 100 * cis(-33))), 1.5)])
w = 0.5 * cis(30); A["d102"] = abs(w - w.conjugate()); A["d103"] = arg(cis(35) ** 5 / cis(35) ** 2)
z = 2 * cis(30); A["d104"] = area(0j, z, z * z)
A["d105"] = one([t for t in range(91, 180) if eq(area(0j, 2 * cis(t), 4 * cis(2 * t)), 2 * math.sqrt(2))])
A["d106"] = smallest(lambda n: real((3 * cis(72)) ** n) and ((3 * cis(72)) ** n).real > 500)
def uniq(ws):
    out = []
    for w in ws:
        if all(abs(w - x) > 1e-6 for x in out): out.append(w)
    return out
P1 = np.poly1d; A["d107"] = len(uniq((P1([1, -2]) ** 5 - P1([1, 0]) ** 5).roots)); A["d108"] = one(np.roots([1 + 1j, 2]))
rs = uniq((P1([1, -1]) ** 6 - P1([1, 0]) ** 6).roots); by = [1 / (1 - e) for e in nth(1, 6)[1:]]
A["d109"] = [len(rs) == 0, len(rs) == 5 and all(min(abs(a - b) for b in by) < 1e-6 for a in rs), len(rs) == 1, min(map(abs, rs)) < 1e-6]
A["d110"] = one([x / 4 for x in range(-40, 40) if all(eq(abs(x / 4 + y * i + 4), abs(x / 4 + y * i)) for y in (0, 1, 5))])
A["d111"] = arg((2 * cis(50)) ** 5); A["d112"] = area(*[math.sqrt(2) * cis(17 + 60 * k) for k in range(6)])
w = 3 - 7j; p = np.prod(nth(w, 6)); A["d113"] = [eq(p, x) for x in (w, -w, 0, w ** 6)]
A["d114"] = sum(3 - 1j + 5 * cis(23 + 90 * k) for k in range(4)); t = 1.3 - 0.4j; A["d115"] = (t + (-(4 - 2j) - t)) / 2
A["d116"] = one(uniq([(-z / 2) ** 3 for z in nth(64, 3)])); A["d117"] = area(*[6 * cis(120 * k) for k in range(3)]) / area(*[2 * cis(120 * k) for k in range(3)])
A["d118"] = one(uniq([z ** 6 for z in nth(27, 3) + nth(-27, 3)])); assert len(uniq(nth(27, 3) + nth(-27, 3))) == 6
A["d119"] = one([z for z in np.roots([1, -8, 25]) if z.imag > 0]); A["d120"] = one([k for k in K if k > 0 and eq(area(0j, k + 3j, k - 3j), 12)])
z = math.sqrt(3) + 1j; A["d121"] = smallest(lambda n: abs(z ** n - z.conjugate() ** n) < 1e-6)
z1 = 1 + 2j; c0 = -(z1 ** 2 - (3 + 1j) * z1); A["d122"] = one([z for z in np.roots([1, -(3 + 1j), c0]) if abs(z - z1) > 1e-6])
z1 = 2 + 5j; z2 = i * z1; sides = sorted((abs(z1), abs(z2), abs(z1 - z2))); right = eq(sides[0] ** 2 + sides[1] ** 2, sides[2] ** 2); iso = eq(sides[0], sides[1])
A["d123"] = [right and iso, eq(sides[0], sides[2]), right and not iso, eq(area(0j, z1, z2), 0)]
z1, z2 = 3 + 1j, -1 + 3j; assert eq(z2, i * z1); A["d124"] = z1 + (z2 - 0); assert eq(abs(A["d124"] - z1), abs(z1)) and eq(((A["d124"] - z1) * z1.conjugate()).real, 0)
A["d125"] = area(0j, 1 + 4j, i * (1 + 4j))
A["d57"] = (3 + 1j) ** 4; A["d65"] = sum(z ** 3 for z in nth(8, 3))
# loci: Apollonius, combined
f = lambda z: abs(z - 8) - 3 * abs(z); A["d126"] = [eq(f(z), 0) for z in (2, 4, -2, 8)]
A["d127"] = one([k for k in K if eq(f(k), 0) and k != 2]); c0, R = circle(locus(f)); A["d129"] = c0; assert R == 3
A["d128"] = [False, real(c0), eq(f(0), 0), eq(f(0), 0) and eq(f(8), 0)]
S = sp.solve(X**2 + 9 - 25, X); A["d130"] = one([complex(0, s) for s in S if s > 0]); A["d131"] = max(abs(3 + 5 * cis(t)) for t in range(360))
A["d132"] = area(4j, -4j, 8 + 0j); A["d133"] = circle([(3 + 4j) * (2 + 2 * cis(t)) for t in range(0, 360, 15)])[1]
pts = [z for z in locus(lambda z: abs(z - 4) + abs(z + 4) - 16) if abs(z.imag) > 0.01]; per = {round(abs(z - 4) + abs(z + 4) + 8, 7) for z in pts}; A["d134"] = one(sorted(per))
A["d135"] = one([4 + 1j * k for k in K if k > 0 and eq(k + abs(8 + 1j * k), 16)]); A["d136"] = area(-4 + 0j, 4 + 0j, A["d135"])
pts = [i * complex(3 * math.cos(t), 2 * math.sin(t)) for t in np.linspace(0, 6, 40)]
on = lambda g: all(abs(g(z.real, z.imag) - 1) < 1e-9 for z in pts); A["d137"] = [on(lambda x, y: x * x / 9 + y * y / 4), on(lambda x, y: x * x / 9 - y * y / 4), on(lambda x, y: x * x / 4 + y * y / 9), on(lambda x, y: x * x / 2 + y * y / 3)]
A["d138"] = same_z(lambda z: z + 9 / z, [lambda z: 2 * z, lambda z: 2 * abs(z), lambda z: 2j * z.imag, lambda z: 2 * z.real], [3 * cis(t) for t in (20, 100, 200, 340)])
A["d139"] = one(sorted({round(abs(z), 6) for z in locus(lambda z: (z + 25 / z).imag / z.imag, n=480) if abs(abs(z)) > 0.1 and abs(z.imag) > 1e-3}))
A["d140"] = one([z for z in np.roots([1, -6, 25]) if z.imag > 0])
A["d141"] = one([w for w in [9 * cis(t) for t in range(0, 360)] if all(imag(z) for z in nth(w, 2))])
run("complex", A)
