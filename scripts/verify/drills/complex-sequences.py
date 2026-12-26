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
run("complex-sequences", A)
