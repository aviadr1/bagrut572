"""uv run --with sympy --with numpy python scripts/verify/drills/complex-sequences.py
Terms are multiplied out one by one; equations for q are solved with all their roots."""
import cmath, math
import numpy as np
from common import run, smallest

A = {}
i = 1j
cis = lambda t: cmath.exp(1j * math.radians(t))
arg = lambda w: round(math.degrees(cmath.phase(complex(w))) % 360, 6) % 360
eq = lambda p, q: abs(complex(p) - complex(q)) < 1e-8 * max(1, abs(q))
real = lambda w: abs(complex(w).imag) < 1e-8 * max(1, abs(w))
imag = lambda w: abs(complex(w).real) < 1e-8 * max(1, abs(w)) and abs(w) > 1e-9
def one(s):
    s = list(s); assert len(s) == 1, s; return s[0]
def seq(a, q, n):
    out = [complex(a)]
    while len(out) < n: out.append(out[-1] * q)
    return out
def nth(w, n):
    r = [abs(w) ** (1 / n) * cis((math.degrees(cmath.phase(complex(w))) + 360 * k) / n) for k in range(n)]
    assert all(eq(z**n, w) for z in r); return r
quad = lambda w: None if real(w) or imag(w) else 1 + int(arg(w) // 90)
def distinct(q):
    pts = []
    for z in seq(1, q, 400):
        if not any(eq(z, p) for p in pts): pts.append(z)
    return pts
def area(*p): return abs(sum((a.conjugate() * b).imag for a, b in zip(p, p[1:] + p[:1]))) / 2
f = lambda n: 5 * 3 ** (n - 1) * cis(40 * n + 10); A["d01"] = arg(f(1))
f = lambda n: 4 * 0.5**n * cis(25 * n); assert eq(f(2) / f(1), f(6) / f(5)); A["d02"] = abs(f(2) / f(1))
f = lambda n: 2**n * cis(70 * n - 30); t = arg(f(4) / f(3)); A["d03"] = [t == v for v in (40, 70, 330, 100)]
A["d04"] = len(nth(5j / 2, 6)); A["d05"] = one(q for q in nth(-16, 4) if quad(q) == 4); A["d06"] = sum(nth(32j, 5))
g = seq(2 + i, 1.1 - 0.7j, 40); A["d07"] = [eq(g[8] / g[3], (1.1 - 0.7j) ** k) for k in (13, 36, 5, 6)]
A["d08"] = one(q for q in nth(-8, 3) if q.imag > 1e-9); A["d09"] = one(q for q in nth(-64, 6) if imag(q) and q.imag > 0)
A["d10"] = (-8 + 8j) / (1 + 1j); A["d11"] = one(q for q in nth(8j, 3) if quad(q) == 1)
G = [seq(3 - i, q, 8) for q in nth(8j, 3)]; same = lambda h: all(all(eq(h(G[0][k]), h(g[k])) for g in G) for k in range(8))
A["d12"] = [same(abs), same(lambda z: z), same(arg), not same(abs) and same(lambda z: z)]
A["d13"] = one(z for z in nth(2j, 2) if quad(z) == 1); A["d14"] = one(q for q in nth((-4 + 4j) / (1 + 1j), 2) if quad(q) == 3)
q = 1.3 * cis(50); u, v = seq(2 / q, q, 8), seq(2 / -q, -q, 8); E = lambda s, k: all(eq(u[j], s * v[j]) for j in range(k, 8, 2))
A["d15"] = [E(1, 0) and E(1, 1), E(1, 0) and E(-1, 1), E(-1, 0) and E(-1, 1), E(-1, 0) and E(1, 1)]
A["d16"] = one(np.roots([1 + 1j, -4j]))
g = seq(cis(20), cis(40), 12); A["d17"] = [all(eq(g[n - 1], cis(h(n))) for n in range(1, 13)) for h in (lambda n: 40 * n + 20, lambda n: 60 * n, lambda n: 40 * n - 20, lambda n: 800 * (n - 1))]
first = lambda g, ok, start=0: next(k + 1 for k, z in enumerate(g) if k >= start and ok(z))
A["d18"] = first(seq(cis(30), cis(50), 50), real); A["d19"] = sum(map(real, seq(1, cis(20), 18)))
A["d20"] = (1 - 1j) ** 8; w = math.sqrt(3) + i; A["d21"] = w**6; A["d22"] = sum(real(w**n) for n in range(1, 25))
A["d23"] = min(t for t in range(1, 360) if 360 // math.gcd(t, 360) == 8); assert len(distinct(cis(45))) == 8
A["d24"] = [len(distinct(cis(t))) == 8 for t in (90, 135, 120, 80)]; A["d25"] = area(*[2 * z for z in distinct(cis(30))])
A["d26"] = one(t / 2 for t in range(1, 180) if real(z := cis(-40) * cis(t)) and z.real > 0); A["d27"] = len(distinct(cis(24)))
A["d28"] = first(seq(2 * cis(-30), cis(15), 60), imag)
A["d29"] = one(q for q in nth(-4, 4) if quad(q) == 3); A["d30"] = first(seq(2, 1.2 * cis(150), 60), lambda z: real(z) and z.real > 0, 1)
A["d31"] = smallest(lambda n: 3 * 2 ** (n - 1) > 500)
g = seq(1 + 2j, 1.2 * cis(40), 9); tri = [(arg(b / a), round(abs(b) / abs(a), 9)) for a, b in zip(g, g[1:])]; ar = {round(area(0j, a, b), 6) for a, b in zip(g, g[1:])}
A["d32"] = [len(ar) == 1, len(set(tri)) == 1 and tri[0] == (40, 1.2), len({round(abs(z), 6) for z in g}) == 1, False]
A["d33"] = min(arg(q) for q in nth(-16 / (2 * cis(60)), 3)); A["d34"] = one(t for t in (40, 160, 280) if quad(cis(100) / cis(t) ** 2) == 1)
A["d35"] = sum(abs(z) for z in seq(3, 2 * cis(17), 6))
A["d36"] = one(q for q in nth(-1, 3) if quad(q) == 1); g = seq(1 + i, cis(72), 2028); A["d37"] = first(g, lambda z: abs(z - g[-1]) < 1e-6)
A["d38"] = sum(real(z * cis(30)) or imag(z * cis(30)) for z in distinct(cis(30))); A["d39"] = seq(5, cis(60), 4)[3]
g = seq(1, 3, 6); A["d40"] = round(math.log(abs(np.prod(g)), 3), 9)
P = [np.prod(seq(cis(3), cis(6), n)) for n in range(1, 12)]; A["d41"] = [all(eq(P[n - 1], cis(h(n))) for n in range(1, 12)) for h in (lambda n: 3 * n * n, lambda n: 6 * n - 3, lambda n: 3 * n, lambda n: 6 * n * n)]
A["d42"] = smallest(lambda n: real(cis(5 * n * n)))
q = A["d43"] = one(q for q in nth(-12 / 3, 2) if q.imag > 0); a = 3 / (1 + q); g = seq(a, q, 4); assert eq(g[0] + g[1], 3) and eq(g[2] + g[3], -12)
A["d44"] = one(np.roots([1 + 2j, -5])); q = nth(-2, 2)[0]; A["d45"] = sum(seq(3 / (1 + q), q, 8))
Q = np.roots([1, 1, 1]); A["d46"] = len(np.roots([1, 1, 1, 1])); A["d47"] = one(4 * q for q in Q if quad(4 * q) == 3)
A["d48"] = sum(seq(5, cis(120), 20)); A["d49"] = area(*seq(4, cis(120), 3)); A["d50"] = np.prod(seq(1 + i, cis(120), 3))
A["d51"] = sum(seq(4, -i / 2, 200)); g = seq(6, i / 3, 60); T = [area(0j, a, b) for a, b in zip(g, g[1:])]; A["d52"], A["d53"], A["d54"] = T[0], T[1] / T[0], sum(T)
A["d55"] = smallest(lambda n: 5 * 0.5 ** (n - 1) < 0.01)
def same2(h):
    out = []
    for a, q in ((2 + i, 0.7 - 1j), (-1 + 3j, 1.2j)): out.append(eq(seq(a, q, 4)[3] * complex(a).conjugate(), h(a, q)))
    return all(out)
A["d56"] = [same2(h) for h in (lambda a, q: a * a * q**3, lambda a, q: q**3, lambda a, q: abs(a) * q**3, lambda a, q: abs(a) ** 2 * q**3)]
A["d57"] = sum(eq(cis(3 * t), i) for t in range(1, 180)); A["d58"] = sum(seq(2, i, 23))
q = A["d59"] = one(q for q in nth((3 + 6j) / 3 - 1, 2) if quad(q) == 1); assert eq(sum(seq(3 / (1 + q), q, 4)), 3 + 6j)
A["d60"] = one(np.roots([2 + i, -5])); A["d61"] = 5 / (1 + (-1 - 1j)); A["d62"] = one(n for n in range(1, 60) if eq(sum(seq(1, 1 + i, n)), 5j)); A["d63"] = sum(abs(z) ** 2 for z in seq(1, 1 + i, 6))
A["d64"] = [False, False, eq(abs(i), 1) and eq(sum(seq(1, i, 5)), 1) and eq(sum(seq(1, i, 4)), 0), not abs(i / 2) < 1]
q = 0.8 + 0.8j; A["d65"] = [abs(q) < 1, abs(q) > 1 and eq(abs(q), math.sqrt(1.28)), abs(q) < 1, not abs(q) > 1]
def order(w, n): return sorted(nth(w, n), key=lambda z: arg(z) if arg(z) < 359.9999 else 0)
def near(w, zs): return min(abs(w - z) for z in zs) < 1e-6
def lost(big, small):  # solutions of z^n=w that do not solve the polynomial
    return one([z for z in big if abs(np.polyval(small, z)) > 1e-6])
A["d66"] = arg(order(-64, 6)[0]); g = order(3 - 5j, 9); A["d67"] = arg(g[3] / g[2]); A["d68"] = seq(1 + 2j, i, 3)[2]
z0 = 0.7 - 0.3j; ti = [16, 8 * z0, 4 * z0**2, 2 * z0**3, z0**4]; A["d69"] = [all(eq(b, a * q) for a, b in zip(ti, ti[1:])) for q in (2 * z0, z0 / 2, z0, 0.5)]
A["d70"] = one(sorted({round(abs(z), 7) for z in np.roots([1, 2, 4, 8, 16])})); A["d71"] = lost(nth(81, 4), [1, 3, 9, 27])
ti = [z0**3, i * z0**2, -z0, -i]; A["d72"] = [all(eq(b, a * q) for a, b in zip(ti, ti[1:])) for q in (i * z0, z0 / i, -i / z0, i / z0)]
A["d73"] = lost(nth(1, 4), [1, i, -1, -i]); A["d74"] = one([z for z in np.roots([1, i, -1, -i]) if imag(z)])
A["d75"] = arg(seq(cis(-20), cis(40), 4)[3]); A["d76"] = area(*[3 * cis(30 * k) for k in range(12)]); A["d77"] = np.prod([1 + i] * 12)
A["d78"] = one([n for n in range(5, 60) if eq(2 * cis(360 / n) ** 4, -2)]); A["d79"] = sum(seq(2, cis(60), 14)); A["d80"] = np.prod([2j] * 5)
g = seq(1.7, cis(45), 2026); A["d81"] = one([k for k in range(1, 9) if abs(g[-1] - g[k - 1]) < 1e-6])
g = seq(1 + i, cis(33), 3); A["d82"] = abs((g[1] / 9) / (g[0] / 3)); A["d83"] = sum(seq(i, i / 2, 200)); A["d84"] = sum(seq(3, i, 2025))
A["d85"] = one(sorted({round(abs(q / 3j), 9) for q in nth(1, 5)})); A["d85"] = 1 / 3 if abs(A["d85"] - 1 / 3) < 1e-8 else None; A["d86"] = one(np.roots([3j, -1]))
A["d87"] = round(min(arg(z) for z in np.roots([-1, i, 1])), 6); A["d88"] = sum(np.roots([1, -3j, 2, 1 - i, 5]))
A["d89"] = one([n for n in range(3, 400) if eq(area(0j, 4, 4 * cis(360 / n)), 4 * math.sqrt(2))])
T = []
for w in (1, 5 - 2j):
    g = seq(nth(w, 9)[0], cis(40), 9); a, b, c0 = g[0], g[3], g[6]; e = sorted((abs(a - b), abs(b - c0), abs(a - c0))); T.append((eq(e[0]**2 + e[1]**2, e[2]**2), eq(e[0], e[2]), eq(e[0], e[1]) and not eq(e[1], e[2])))
A["d90"] = [all(t[0] for t in T), all(t[1] for t in T), all(t[2] for t in T), T[0] != T[1]]; A["d91"] = (2j * cis(120)) ** 3
pts = [3 * cis(t) - 1 + 2j for t in range(0, 360, 25)]; A["d92"] = [all(eq(f(z), r0) for z in pts) for f, r0 in ((lambda z: abs(z - 1 + 2j), 3), (abs, 3), (lambda z: abs(z + 1 - 2j), 9), (lambda z: abs(z + 1 - 2j), 3))]
A["d93"] = sum(z + 1 + i for z in nth(4 - 7j, 5)); A["d94"] = sum(abs(z + 3j) ** 2 for z in nth(16, 4)); A["d95"] = 2j * (2j / (1 + i))
g = seq(1, 3 * cis(50), 4); assert eq(area(0j, g[2], g[3]) / area(0j, g[0], g[1]), 81); A["d96"] = round((405 / 5) ** 0.25, 9)
A["d97"] = sum(eq(area(0j, 2, 2 * cis(t)), 2) for t in range(360))
def tri2(h): return all(eq(area(0j, a, a * r0 * cis(t)), h(abs(a), r0, math.radians(t))) for a, r0, t in ((2 + i, 1.7, 50), (3j, 0.6, 130)))
A["d98"] = [tri2(h) for h in (lambda a, q, t: a * q * math.sin(t) / 2, lambda a, q, t: a*a*q*q * math.sin(t) / 2, lambda a, q, t: a*a*q * math.sin(t) / 2, lambda a, q, t: a*a*q * math.cos(t) / 2)]
A["d99"] = arg((2 * cis(40)) ** 3); g = seq(2 + 3j, 1 - i, 4); A["d100"] = (g[1] * g[2]) / (g[0] * g[1])
def geo(g): return all(eq(g[k] ** 2, g[k - 1] * g[k + 1]) for k in range(1, len(g) - 1))
g = seq(2 + i, 1 - 2j, 5); A["d101"] = [geo(x) for x in ([z + 1 for z in g], [a + b for a, b in zip(g, g[1:])], [k * z for k, z in enumerate(g, 1)], [z + z * z for z in g])]
z = 2 * cis(35); A["d102"] = arg(z / z.conjugate()); A["d103"] = abs(z * z.conjugate() ** 2); A["d104"] = one([z for z in [k / 2 * cis(t) for k in range(1, 20) for t in range(0, 360, 10)] if abs(z * z.conjugate() ** 2 - 27j) < 1e-6])
A["d105"] = one([z for z in np.roots([1, -(3 + i), 2 + 2j]) if abs(z - 2) > 1e-6]); A["d106"] = one(np.roots([1 - i, -(3 + i)]))
g = seq(1, 1 + 2j, 4); ar = [area(0j, a, b) for a, b in zip(g, g[1:])]; A["d107"] = 3 * sum(ar) / ar[0]
A["d108"] = one([q for q in [math.sqrt(2) * cis(t) for t in range(0, 360)] if real((1 + i) * q) and ((1 + i) * q).real > 0])
A["d109"] = first(seq(math.sqrt(3) - i, 1.1 * cis(30), 40), lambda z: real(z) and z.real < 0); g = seq(1 + 3j, 3 + i, 3); A["d110"] = area(0j, g[1], g[2]) / area(0j, g[0], g[1])
def ndist(zs):
    out = []
    for z in zs:
        if not out or min(abs(z - o) for o in out) > 1e-6: out.append(z)
    return len(out)
A["d111"] = ndist([z * z for z in seq(1 + 2j, cis(45), 50)]); A["d112"] = ndist([z * z for z in nth(2 - 3j, 9)])
g = seq(1 + 2j, cis(30), 40); A["d113"] = one([k for k in range(1, 13) if abs(sum(g) - sum(g[:k])) < 1e-6])
A["d114"] = max((4 + 3j + 10 * cmath.exp(1j * (math.atan2(3, 4) + math.radians(t))) for t in range(360)), key=abs)
A["d115"] = one([z for z in nth(i / 8, 3) if imag(z)]); A["d116"] = sum(abs(z) ** 2 for z in seq(6 * cis(12), cis(70) / 2, 200)); g = seq(4 * cis(20), 0.75j, 400); A["d117"] = abs(g[0] - g[1])
A["d118"] = len(range(6, -1, -1)); A["d119"] = sum(z for z in nth(-27, 3) if abs(z + 3) > 1e-6); A["d120"] = max(abs(2 * 3 * cis(t) + i - i) for t in range(0, 360, 7))
g = [arg(z) for z in seq(cis(7), cis(14), 6)]; A["d121"] = [all(abs(g[n - 1] - h(n) * 7) < 1e-6 for n in range(1, 7)) for h in (lambda n: 3 ** (n - 1), lambda n: n, lambda n: 2 * n + 1, lambda n: 2 * n - 1)]
A["d122"] = sum(abs(sum(seq(1, cis(2 * t / 2), 6))) < 1e-9 for t in range(1, 180)); q = 1.3 * cis(17); A["d123"] = np.prod([cis(36) * q ** k for k in range(-2, 3)])
A["d124"] = seq(8, (1 + i) / 2, 3)[2]; A["d125"] = sum(seq(5, i / 2, 200)); g = seq(4 * cis(20), 0.75j, 400); A["d126"] = sum(abs(a - b) for a, b in zip(g, g[1:]))
run("complex-sequences", A)
