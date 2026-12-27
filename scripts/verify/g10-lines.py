"""Recomputes every answer of g10-lines from the givens of the question, and the numbers of the worked examples in the texts.
Run: uv run --with sympy python scripts/verify/g10-lines.py"""
from sympy import Rational as R, sqrt, solve, symbols, Point, Polygon, Abs, simplify
from _exercises import Checker

x, y, k, t = symbols('x y k t', real=True)
c = Checker('g10-lines')
P = lambda a, b: (R(a), R(b))
sub = lambda a, b: (a[0] - b[0], a[1] - b[1])
d2 = lambda a, b: (a[0] - b[0])**2 + (a[1] - b[1])**2
dist = lambda a, b: sqrt(d2(a, b))
mid = lambda a, b: ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
def area(*p): return Abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2
def slope(a, b): return None if a[0] == b[0] else (b[1] - a[1]) / (b[0] - a[0])
cross = lambda a, b: a[0] * b[1] - a[1] * b[0]
dot = lambda a, b: a[0] * b[0] + a[1] * b[1]
def line(a, b=None, m=None):
    """(m, b) of y = mx + b"""
    m = slope(a, b) if m is None else R(m); return (m, a[1] - m * a[0])
def meet(l1, l2): X = (l2[1] - l1[1]) / (l1[0] - l2[0]); return (X, l1[0] * X + l1[1])
at = lambda l, X: l[0] * X + l[1]
def only(n, i, values, right): c.choice(n, i, [v == right for v in values])   # exactly one option equals the computed answer
def foot(p, l): return meet(l, line(p, m=-1 / l[0]))
def para4(A, B, C): return (A[0] + C[0] - B[0], A[1] + C[1] - B[1])           # D of the parallelogram ABCD

# ===== 1. points and segments =====
B = P(-2, 4); only(1101, 0, [P(4, -2), P(2, 4), P(-2, 4), P(-4, -2)], B); c.choice(1101, 1, [a > 0 > b for a, b in [(4, 2), (-2, 4), (-4, -2), (2, -4)]])
c.num(1102, 5 - -4, 3 - 6)
A, B, C = P(-3, -1), P(4, -1), P(4, 3); D = para4(A, B, C); only(1103, 0, [P(-3, 3), P(3, -3), P(-1, 4), P(-3, -3)], D); c.num(1103, None, 2 * (dist(A, B) + dist(B, C)))
A, B = P(-2, 1), P(6, 1); s1, s2 = area(A, B, P(3, -4)), area(A, B, P(7, -4)); c.num(1104, s1); c.choice(1104, 1, [s2 > s1, s2 == s1, s2 < s1, False])
s = [v for v in solve(area(P(1, -2), P(1, 5), (k, R(0))) - 14, k) if v > 1]; c.num(1105, s[0]); c.ok('1105 one', len(s) == 1)
c.num(1106, area(P(-3, -2), P(4, 0), P(1, 5)))
a, b = -5, -2; c.choice(1151, 0, [a > 0 < b, a < 0 < b, b < 0 < a, a < 0 and b < 0])
c.num(1152, dist(P(2, -7), P(2, 4))); c.num(1153, (4 + 2) * (2 + 3)); c.num(1154, area(P(0, 0), P(6, 0), P(2, -5))); c.num(1155, [v for v in solve((k + 4)**2 - 100, k) if v > 0][0])

c.num(1201, dist(P(2, 1), P(8, 9))); c.num(1202, dist(P(-1, 4), P(3, -2)))
q = [d2(P(*v), P(0, 0)) for v in [(5, -5), (-7, 1), (0, 7), (-6, 4)]]; c.choice(1203, 0, [v == max(q) for v in q])
A, B, C = P(-2, 1), P(2, 3), P(4, -1); a, b, e = d2(A, B), d2(B, C), d2(A, C); c.num(1204, e); r_, iso = a + b == e, a == b; c.choice(1204, 1, [a == b == e, iso and not r_, iso and r_, r_ and not iso])
q = d2(P(-2, 1), P(9, 8)); c.choice(1205, 0, [q < 169, q > 169, q == 169]); c.num(1205, None, -2 + 13)
s = sorted(solve((x - 2)**2 + 9 - 25, x)); c.num(1206, s[1], s[0])
c.num(1207, solve(1 + (y - 6)**2 - 25 - (y - 2)**2, y)[0])
c.num(1251, dist(P(-9, -12), P(0, 0))); c.num(1252, dist(P(1, -2), P(4, 0)))
only(1253, 0, [sqrt(41), sqrt(17), sqrt(61), 9], dist(P(-2, 5), P(3, 1))); c.num(1254, d2(P(1, 1), P(4, 3))); c.num(1255, [v for v in solve(k**2 + 64 - 100, k) if v > 0][0])

c.num(1301, *mid(P(-4, 7), P(10, 1))); c.num(1302, 2 * 1 - 3, 2 * 4 + 2)
A, B = P(2, 3), P(8, 11); c.choice(1303, 0, [mid(A, B) == P(3, 4), (sub(B, A)[0] / 2, sub(B, A)[1] / 2) == P(3, 4), (A[0] + B[0], A[1] + B[1]) == P(3, 4), False])
A, B, C, D = P(-3, 0), P(2, -2), P(5, 3), P(0, 5); same = mid(A, C) == mid(B, D); c.num(1304, mid(A, C)[1]); c.choice(1304, 1, [same, False, not same])
c.num(1305, mid(P(-5, 2), mid(P(-5, 2), P(7, -6)))[0]); c.num(1306, *para4(P(-2, 1), P(3, -1), P(6, 4)))
only(1351, 0, [P(4, 4), P(4, -2), P(8, -4), P(4, -4)], mid(P(0, -6), P(8, 2))); c.num(1352, 2 * 2 + 1); c.num(1353, solve(k - 7, k)[0]); c.num(1354, mid(P(1, 2), P(7, -4))[1])

c.choice(1401, 0, [False, False, True, False])   # by definition: four equal sides
A, B, C = P(4, 9), P(-5, 1), P(3, -3); c.num(1402, mid(B, C)[0], dist(A, mid(B, C)))
A, B, C = P(-1, 6), P(-3, -2), P(7, 4); d = dist(mid(A, B), mid(A, C)); c.num(1403, d, simplify(dist(B, C) / d))
A, B, C = P(0, 6), P(-5, -1), P(5, 0); a, b, e = d2(A, B), d2(A, C), d2(B, C); c.choice(1404, 0, [a == b, a > b, a < b]); c.choice(1404, 1, [v == max(a, b, e) for v in (a, b, e)])
A, B, C, D = P(-3, 0), P(2, 0), P(5, 4), P(0, 4); c.open(1405, 0, all(dist(*s) == 5 for s in ((A, B), (B, C), (C, D), (D, A)))); q = d2(A, C) == d2(B, D); c.choice(1405, 1, [q, not q, False]); c.num(1405, None, None, area(A, B, C, D))
s = sorted(solve((2 - 1)**2 + ((k + 3) / 2 - 5)**2 - 26, k)); c.num(1406, mid(P(-3, 0), P(7, 3))[0], s[1], s[0])
A, B, C = P(-1, -1), P(2, 3), P(2, -1); c.num(1451, dist(A, B) + dist(B, C) + dist(A, C)); c.choice(1452, 0, [True, False, False, False]); c.num(1453, dist(P(0, 0), mid(P(6, 0), P(0, 8)))); c.num(1454, dist(P(0, 0), mid(P(-3, 2), P(5, 8))))

c.close('KLM', area(P(-3, 1), P(3, -2), P(1, 4)), 15); c.close('ABC base', area(P(-2, -1), P(5, -1), P(1, 3)), 14)
c.ok('ant', dist(P(-1, 1), P(5, 9)) == 10); c.ok('right at B', [d2(P(-3, 0), P(1, 2)), d2(P(1, 2), P(2, 0)), d2(P(-3, 0), P(2, 0))] == [20, 5, 25])
c.ok('y axis 13', sorted(solve(25 + (2 - y)**2 - 169, y)) == [-10, 14])
c.ok('mid text', mid(P(-2, -1), P(6, 3)) == P(2, 1) and mid(P(1, 5), P(7, 1)) == P(4, 3)); c.ok('para text', mid(P(-2, 3), P(5, 1)) == mid(P(4, 5), P(-1, -1)) == (R(3, 2), 2)); c.ok('fourth', para4(P(0, 2), P(3, -1), P(8, 1)) == P(5, 4))
c.ok('almost equilateral', [d2(P(0, 0), P(8, 0)), d2(P(0, 0), P(4, 7)), d2(P(8, 0), P(4, 7))] == [64, 65, 65])
c.ok('median', mid(P(-4, -1), P(4, 1)) == P(0, 0) and dist(P(2, 8), P(0, 0)) == 2 * sqrt(17)); c.ok('midsegment', (dist(P(-3, 2), P(2, 3)), dist(P(-4, -1), P(6, 1))) == (sqrt(26), 2 * sqrt(26)))
q = [P(-1, -2), P(3, 0), P(5, 4), P(1, 2)]; c.ok('rhombus', [d2(q[i], q[(i + 1) % 4]) for i in range(4)] == [20] * 4 and (d2(q[0], q[2]), d2(q[1], q[3])) == (72, 8))

# ===== 2. equation of a line =====
gen = lambda a, b, e: (-R(a) / b, -R(e) / b)          # ax+by+e=0 -> (m, b)
root = lambda l: -R(l[1]) / l[0]
tri = lambda l: Abs(l[1] * root(l)) / 2               # area with the axes
c.num(2101, slope(P(-2, -1), P(2, 5))); m = slope(P(3, 8), P(7, -4)); c.num(2102, m, 8 + m)
q = [R(4), R(1, 2), R(-1, 4), R(-2)]; c.choice(2103, 0, [v == min(q) for v in q])
a, b = slope(P(-4, 7), P(-1, 5)), slope(P(-1, 5), P(5, 1)); c.num(2104, a); c.choice(2104, 1, [a == b, a != b, False])
c.num(2105, solve((-7 - 2) + 3 * (6 - k), k)[0]); c.num(2106, R(16, 28)); c.choice(2106, 1, [R(16, 32) > R(16, 28), R(16, 32) < R(16, 28), False])
s = solve((7 - k) * (k - 3) - 2 * 2, k); c.ok('2107 one', len(s) == 1); c.num(2107, s[0])
c.num(2151, slope(P(1, 3), P(4, 9))); c.choice(2152, 0, [False, False, slope(P(-2, 5), P(-2, 9)) is None, False]); c.num(2153, slope(P(-5, -1), P(3, -7)))
c.choice(2154, 0, [at((R(-1, 2), 3), a) == b for a, b in [(4, 5), (4, 1), (2, -1), (1, 2)]]); c.num(2155, 10 - 6 * R(5, 3))

l = line(P(2, 1), m=3); c.num(2201, l[1], at(l, 10)); only(2202, 0, [(-2, 10), (-2, 4), (-2, 2), (-2, -2)], line(P(-3, 4), m=-2))
c.choice(2203, 0, [False, True, False, False]); c.num(2203, None, 7 * 2)
l = line(P(8, -1), m=R(-3, 4)); c.num(2204, l[1], solve(at(l, x) - 2, x)[0]); c.num(2205, solve(5 * k - 3 * k + 1 + 7, k)[0]); c.choice(2205, 1, [simplify(k * a - 3 * k + 1 - b) == 0 for a, b in [(1, 3), (-3, 1), (3, 1), (0, 1)]])
c.num(2206, solve(2 * k + 3 * k - 5, k)[0])
c.choice(2251, 0, [m == 2 and u == 4 and v == -6 for m, u, v in [(2, 4, -6), (2, 4, 6), (2, -4, -6), (2, -6, 4)]]); c.num(2252, line(P(1, 1), m=4)[1]); c.num(2253, at((-3, 1), -2)); c.choice(2254, 0, [False, True, False, False]); c.num(2255, R(5 - 9, 6))

l = line(P(1, -1), P(3, 7)); c.num(2301, l[0]); only(2301, 1, [(4, -1), (4, 3), (4, -5), (4, 5)], l)
l = line(P(-4, 3), P(6, -2)); c.num(2302, l[1], root(l)); c.choice(2303, 0, [True, False, False, False]); c.num(2303, None, slope(P(5, -3), P(-1, 4)))
l = line(P(2, 19), P(10, 7)); c.num(2304, *l); c.num(2305, R(6, 4), 2 - 6 * R(3, 2)); l = line(P(1, 6), m=-2); c.num(2306, root(l)); c.ok('2306', l[1] == 2 * root(l))
only(2351, 0, [(3, 2), (2, 2), (2, 8), (R(1, 2), 2)], line(P(0, 2), P(3, 8))); c.num(2352, root((5, -20))); c.num(2353, line(P(-2, 9), P(2, 1))[1]); c.choice(2354, 0, [True, False, False, False])
c.num(2355, solve(at(line(P(1, 1), P(3, 7)), k) - 10, k)[0])

c.num(2401, *gen(4, -2, 6)); f = lambda a, b: 5 * a + 3 * b - 1; c.choice(2402, 0, [f(*v) == 0 for v in [(1, 2), (0, -1), (2, -3), (-1, 3)]]); c.num(2402, None, solve(f(k, 7), k)[0]); c.ok('2402 rest', [f(1, 2), f(0, -1), f(-1, 3)] == [10, -4, 3])
only(2403, 0, [gen(2, -3, -5), gen(3, -2, -15), gen(2, 3, -15), gen(2, -3, -15)], (R(2, 3), -5)); a = solve(-k / 4 - R(3, 2), k)[0]; c.num(2404, a, root(gen(a, 4, -12)))
c.choice(2405, 0, [False, True, False, False]); s = [i for i in range(1, 11) for j in range(1, 17) if 40 * i + 25 * j == 400]; c.ok('2405 one', len(s) == 1); c.num(2405, None, s[0])
c.num(2406, solve(k + 3, k)[0], solve(-(k - 2) - 4 * (k + 3), k)[0])
c.num(2451, gen(1, 5, -20)[1]); c.num(2452, gen(3, 6, -1)[0]); c.choice(2453, 0, [f(0, 3) == 0 == f(3, 0) for f in (lambda a, b: a - b + 3, lambda a, b: a + b + 3, lambda a, b: a + b - 3, lambda a, b: a - b - 3)])
q = [gen(1, -2, 4), gen(2, -4, 8), (R(1, 2), 2), gen(-1, 2, 4)]; c.choice(2454, 0, [q.count(v) == 1 for v in q]); c.num(2455, solve(6 - k - 9, k)[0])

M = mid(P(-2, 1), P(4, 9)); c.choice(2501, 0, [False, True, False, False]); c.num(2501, None, slope(M, P(3, -1)))
only(2502, 0, [(-2, 8), (-2, 6), (2, 4), (R(-1, 2), R(13, 2))], line(P(1, 6), P(5, -2))); c.num(2502, None, line(P(-3, 2), P(1, 6))[1])
l = gen(3, 4, -24); c.num(2503, tri(l), sqrt(l[1]**2 + root(l)**2)); s = [k for k in solve(36 / (2 * Abs(x)) - 9, x)]; c.num(2504, max(s), min(s))
A, B, C = P(1, 7), P(-3, -1), P(7, 1); M = mid(B, C); c.num(2505, slope(A, M)); c.open(2505, 1, area(A, B, M) == area(A, M, C))
A, B, bc = P(-4, 0), P(2, 9), (R(-3, 2), 12); C = (root(bc), R(0)); ab = line(A, B); c.ok('2506 B', at(bc, 2) == 9); c.num(2506, C[0]); only(2506, 1, [(R(3, 2), 12), (R(2, 3), R(8, 3)), (R(3, 2), 6), (R(9, 2), 0)], ab)
q = sorted([d2(A, B), d2(B, C), d2(A, C)]); c.choice(2506, 2, [len(set(q)) == 2, len(set(q)) == 1, q[0] + q[1] == q[2], len(set(q)) == 3]); c.num(2506, None, None, None, area((R(0), ab[1]), (R(0), bc[1]), B))
A, B = P(6, 0), P(0, 8); c.ok('2507', mid(A, B) == P(3, 4)); c.num(2507, 6, slope(A, B), dist(P(3, 4), P(0, 0)))
c.choice(2551, 0, [False, True, False, False]); c.num(2552, tri((-2, 10))); c.num(2553, slope(P(0, 0), mid(P(1, 5), P(7, 3)))); c.num(2554, [v for v in solve(k * 2 * k / 2 - 16, k) if v > 0][0])

c.ok('slope text', slope(P(-2, 5), P(4, -7)) == -2 and slope(P(-3, -1), P(1, 1)) == slope(P(1, 1), P(9, 5)) == R(1, 2) and slope(P(1, 4), P(5, -2)) == R(-3, 2))
c.ok('point text', line(P(3, 5), m=2) == (2, -1) and at((2, -1), 10) == 19 and line(P(-4, 1), m=-3) == (-3, -11) and line(P(6, -2), m=R(2, 3)) == (R(2, 3), -6) and at((-3, 4), 3) == -5)
l = line(P(-6, 5), P(2, -1)); c.ok('two points text', line(P(1, 2), P(4, 8)) == (2, 0) and l == (R(-3, 4), R(1, 2)) and root(l) == R(2, 3) and line(P(1, 2), m=5) == (5, -3))
c.ok('forms text', gen(2, 3, -12) == (R(-2, 3), 4) and gen(3, -4, 8) == (R(3, 4), 2) == line(P(0, 2), P(4, 5)) and gen(2, 5, -15) == (R(-2, 5), 3) and gen(-10, 2, -7)[0] == 5)
c.ok('combined text', line(P(0, 6), P(4, 0)) == (R(-3, 2), 6) and tri((R(-3, 2), 6)) == 12 and line(P(-2, 3), P(4, 6)) == (R(1, 2), 4) and line(P(-2, 3), P(4, -3)) == (-1, 1) and line(P(-3, -1), mid(P(1, 8), P(5, 2))) == (1, 2) and tri((1, 2)) == 2)

# ===== 3. two lines =====
perp = lambda p, l: line(p, m=-1 / R(l[0]))
rel = lambda l, n: 'same' if l == n else 'parallel' if l[0] == n[0] else 'right' if l[0] * n[0] == -1 else 'cross'
c.choice(3101, 0, [rel((4, -7), v) == 'parallel' for v in [(-4, -7), (7, -4), (4, 1), (R(1, 4), -7)]]); q = rel((4, -7), gen(8, -2, -14)); c.choice(3101, 1, [q == 'parallel', q == 'same', q in ('right', 'cross')])
l = line(P(-1, 4), m=3); c.num(3102, l[1], solve(at(l, x) + 5, x)[0]); c.choice(3103, 0, [False, False, False, True]); c.num(3103, None, gen(2, 3, 0)[0])
v = solve(k / 4 - R(3, 2), k)[0]; c.num(3104, v, root(gen(v, -4, 8))); c.ok('3104', rel(gen(v, -4, 8), (R(3, 2), -1)) == 'parallel')
A, B, C = P(1, 5), P(-2, -1), P(4, 1); l = line(A, m=slope(B, C)); D = (R(-5), at(l, -5)); c.num(3105, l[0], D[1]); a, b = area(D, B, C), area(A, B, C); c.choice(3105, 2, [a > b, a == b, a < b])
v = solve(k + 1 - 7 + k, k)[0]; c.num(3106, v); q = rel((v + 1, R(3)), (7 - v, v)); c.choice(3106, 1, [q == 'same', q == 'parallel', False])
c.num(3151, R(-2, 5)); only(3152, 0, [(2, -3), (2, -7), (2, 1), (-2, 9)], line(P(4, 1), m=2)); q = rel(gen(3, -1, 1), gen(6, -2, 5)); c.choice(3153, 0, [q == 'parallel', q == 'same', q in ('cross', 'right')]); c.num(3154, solve(2 * k - 5 + 1, k)[0])

c.num(3201, -1 / R(5, 2), -1 / R(-2, 5)); l = perp(P(6, 5), (-3, 4)); c.num(3202, *l); c.choice(3203, 0, [True, False, False, False]); c.num(3203, None, perp(P(-4, 7), gen(1, 2, -1))[1])
A, B, C = P(-2, 3), P(4, 1), P(1, -5); q = slope(A, B) * slope(B, C); c.num(3204, q); c.choice(3204, 1, [False, False, q != -1, False])
v = solve((k - 4) / (3 - 5) * R(1, 2) + 1, k)[0]; c.num(3205, v, area(P(1, 2), P(5, 4), (R(3), v))); c.num(3206, [v for v in solve(dot((-2, -k), (8, -k)), k) if v > 0][0])
c.num(3251, R(1, 4)); c.choice(3252, 0, [rel((R(3, 4), 2), v) == 'right' for v in [(R(-3, 4), 0), (R(4, 3), 1), (R(3, 4), -2), (R(-4, 3), 5)]]); c.choice(3253, 0, [False, True, False, False]); c.num(3254, R(-1, 2))
A, B, C = P(0, 0), P(3, 1), P(1, 7); q = [dot(sub(u, w), sub(v, w)) == 0 for w, u, v in ((A, B, C), (B, A, C), (C, A, B))]; c.choice(3255, 0, q + [not any(q)])

c.num(3301, *meet((R(2), -1), (R(-1), 8))); on = lambda a, b, e: lambda v: a * v[0] + b * v[1] + e == 0; f, g = on(1, 2, -4), on(3, -1, -19); c.choice(3302, 0, [f(v) and g(v) for v in [(-1, 6), (6, 1), (6, -1), (4, 0)]])
many = {'parallel': 0, 'cross': 1, 'right': 1, 'same': 2}; c.choice(3303, 0, [many[rel((5, -2), gen(10, -2, 7))] == i for i in range(3)]); c.choice(3303, 1, [many[rel((5, -2), (-5, -2))] == i for i in range(3)])
M = meet((R(1), 4), (R(-2), 1)); c.num(3304, (M[1] - 6) / M[0]); c.num(3305, meet((R(8), 30), (R(14), 0))[0], 14 * 7 - (8 * 7 + 30)); f, g, h = (R(1), 3), (R(-1), 7), (R(0), 1); c.num(3306, area(meet(f, g), meet(g, h), meet(f, h)))
c.num(3351, meet((R(3), 0), (R(1), 4))[1]); c.choice(3352, 0, [a + b == 5 and a - b == 1 for a, b in [(3, 2), (2, 3), (4, 1), (5, 4)]]); c.choice(3353, 0, [False, True, False, False]); M = meet((R(1), 0), (R(-1), 6)); c.num(3354, M[1] - 2 * M[0])

q = rel(gen(2, -5, 10), gen(5, 2, -1)); c.choice(3401, 0, [q == v for v in ('parallel', 'same', 'cross', 'right')]); H = foot(P(5, 0), (R(2), 0)); c.num(3402, H[0], dist(H, P(5, 0))); c.num(3403, 4 + 2, 5 + 3)
Q = P(-1, 7); H = foot(Q, (R(1, 3), 4)); c.num(3404, H[0]); only(3404, 1, [P(-1, -7), P(1, 1), P(1, 7), (R(-1, 2), R(11, 2))], (2 * H[0] - Q[0], 2 * H[1] - Q[1])); H = foot(P(6, 8), (R(-1), 6)); c.num(3405, H[0], round(100 * dist(H, P(6, 8))))
l = (R(3, 4), 2); H = (R(6), at(l, 6)); kk = at(perp(H, l), 3); Q = (R(3), kk); c.num(3406, H[1], kk, dist(Q, H), area((R(0), R(2)), Q, H)); c.ok('3406 above', kk > at(l, 3))
f, g = (R(2), 1), (R(-1, 2), 6); M = meet(f, g); c.num(3407, g[0], M[1], area(M, P(0, 1), P(0, 6))); c.open(3407, 3, foot(P(0, 6), f) == M)
c.choice(3451, 0, [False, False, True, False]); c.num(3452, dist(P(1, 9), P(9, 3))); c.num(3453, 2 * 5 - 2); c.num(3454, foot(P(0, 0), (R(-1), 8))[0])

c.ok('parallel text', line(P(3, 1), m=-2) == (-2, 7) and gen(2, -4, 6) == (R(1, 2), R(3, 2)) and gen(-6, 2, -3) == (3, R(3, 2)))
c.ok('perp text', perp(P(4, -1), (R(2, 3), 1)) == (R(-3, 2), 5) and (slope(P(-3, 2), P(1, -1)), slope(P(1, -1), P(7, 7))) == (R(-3, 4), R(4, 3)))
c.ok('meet text', meet((R(10), 50), (R(15), 20)) == (6, 110) and meet((R(1), 1), (R(-1, 2), 4)) == (2, 3) and meet(gen(2, 3, -6), gen(1, -1, -8)) == (6, -2) and meet((R(3), -5), (R(-1), 3)) == (2, 1) and 2 * 2 + 5 - 9 == 0)
H = foot(P(2, 5), (R(1, 2), -1)); c.ok('distance text', H == (4, 1) and dist(H, P(2, 5)) == 2 * sqrt(5) and at(perp(P(3, 4), (R(2), -2)), -5) == 8 and area(P(-5, 8), P(3, 4), P(1, 0)) == 20)

# ===== 4. shapes =====
right = lambda u, v, w: dot(sub(u, v), sub(w, v)) == 0
def kind(A, B, C, D):
    if mid(A, C) == mid(B, D): r_, e = right(A, B, C), d2(A, B) == d2(B, C); return 'square' if r_ and e else 'rectangle' if r_ else 'rhombus' if e else 'parallelogram'
    return 'trapezoid' if (cross(sub(B, A), sub(C, D)) == 0) != (cross(sub(C, B), sub(D, A)) == 0) else 'other'
q = [P(-3, 1), P(2, -1), P(5, 3), P(0, 5)]; c.num(4101, mid(q[0], q[2])[0]); c.choice(4101, 1, [kind(*q) == 'parallelogram', kind(*q) == 'other', False])
q = [P(-1, -2), P(3, 0), P(2, 2), P(-2, 0)]; c.num(4102, slope(*q[:2]) * slope(*q[1:3])); c.choice(4102, 1, [kind(*q) == v for v in ('rhombus', 'rectangle', 'square', 'parallelogram')])
q = [P(-2, 1), P(1, -3), P(6, -3), P(3, 1)]; c.num(4103, dist(*q[:2])); c.choice(4103, 1, [kind(*q) == v for v in ('square', 'rectangle', 'rhombus', 'trapezoid')])
A, B, C, D = q = [P(-2, -1), P(4, 2), P(2, 6), P(-2, 4)]; ab, bc = cross(sub(B, A), sub(C, D)) == 0, cross(sub(C, B), sub(D, A)) == 0; c.choice(4104, 0, [ab and not bc, bc and not ab, ab and bc, not (ab or bc)]); c.num(4104, None, sum(right(q[i - 1], q[i], q[(i + 1) % 4]) for i in range(4)))
A, C, D = P(0, 0), P(6, 5), P(2, 3); B = para4(D, A, C); B = (A[0] + C[0] - D[0], A[1] + C[1] - D[1]); c.num(4105, B[1]); c.ok('4105', B[0] == 4); c.choice(4105, 1, [d2(A, B) == d2(A, D), d2(A, B) != d2(A, D)])
c.open(4106, 0, kind(P(-3, 0), P(0, -4), P(4, -1), P(1, 3)) == 'square'); c.choice(4151, 0, [False, False, True, False]); c.num(4152, -1 / R(3, 5)); c.choice(4153, 0, [False, True, False, False])
q = [P(-2, -1), P(4, 1), P(3, 3), P(0, 2)]; c.choice(4154, 0, [kind(*q) == v for v in ('parallelogram', 'rectangle', 'rhombus', 'trapezoid')])

c.num(4201, *para4(P(-4, 1), P(-1, -2), P(5, 0))); q = [P(1, 4), P(-1, 0), P(3, -2)]; only(4202, 0, [P(-3, 6), P(1, -6), P(3, 2), P(5, 2)], para4(*q)); c.num(4202, None, area(*q, para4(*q))); c.ok('4202', kind(*q, para4(*q)) == 'square')
c.num(4203, 2 * 2 + 1, 2 * 1 - 4); c.ok('4203', kind(P(-1, 3), P(4, 4), P(5, -1), P(0, -2)) in ('rhombus', 'square'))
A, B = P(-2, 2), P(1, -4); C = meet(perp(B, line(A, B)), (R(0), 2)); c.num(4204, C[0], para4(A, B, C)[1]); A, B, D = P(1, 2), P(4, 3), P(-2, -1); u = sub(B, A); c.num(4205, D[0] + 2 * u[0])
A, B, C = P(-1, 2), P(3, 4), P(2, -1); q = [para4(B, A, C), para4(A, B, C), para4(A, C, B)]; c.choice(4206, 0, [v not in q for v in [P(6, 1), P(4, 1), P(0, 7), P(-2, -3)]]); c.num(4206, None, area(*q) / area(A, B, C)); c.ok('4206', area(A, B, C) == 9)
only(4251, 0, [P(2, 3), P(12, 5), P(-2, -3), P(3, 2)], para4(P(0, 0), P(5, 1), P(7, 4))); c.choice(4252, 0, [False, False, False, True]); c.num(4253, 1 + 6 + 2); c.num(4254, perp(P(2, 0), line(P(0, 3), P(2, 0)))[1])

med = lambda A, B, C: line(A, mid(B, C)); alt = lambda A, B, C: perp(A, line(B, C)); bis = lambda B, C: perp(mid(B, C), line(B, C))
c.choice(4301, 0, [False, True, False]); c.choice(4301, 1, [False, False, True]); A, B, C = P(3, 7), P(-3, 2), P(1, -4); v = [(R(2), 1), (R(2, 3), 5), (R(2, 3), R(-1, 3)), (R(5, 6), R(9, 2))]; only(4302, 0, v, med(A, B, C)); c.ok('4302 others', v[1:] == [alt(A, B, C), bis(B, C), line(A, B)])
A, B, C = P(1, 7), P(-4, -2), P(6, 3); c.num(4303, alt(A, B, C)[1], bis(B, C)[1]); c.choice(4304, 0, [False, False, True, False]); v = bis(P(-2, 1), P(4, 5))[1]; c.num(4304, None, v); c.ok('4304', d2((0, v), P(-2, 1)) == d2((0, v), P(4, 5)))
A, B, C = P(-1, 8), P(-5, -2), P(9, 0); g = meet(med(A, B, C), med(B, A, C)); c.num(4305, g[0], dist(A, g) / dist(g, mid(B, C))); c.ok('4305', med(A, B, C) == (-3, 5) and med(B, A, C) == (R(2, 3), R(4, 3)))
c.num(4306, at(perp(P(-1, -1), (R(-4), 16)), 7)); c.ok('4306', at((-4, 16), 2) == 8)
c.num(4351, 3); only(4352, 0, [P(2, -3), P(5, 1), P(3, 4), P(0, 0)], mid(P(2, -3), P(8, 5))); c.num(4353, med(P(0, 7), P(1, 2), P(5, -4))[0]); A, B, C = P(2, 5), P(0, 0), P(6, 2); l = (R(-3), 11); c.choice(4354, 0, [l == alt(A, B, C), l == med(A, B, C), l == bis(B, C), l == line(A, C)])

c.num(4401, area(P(3, 5), P(-2, 0), P(7, 0))); A, B, C = P(0, 1), P(6, 3), P(4, 9); c.choice(4402, 0, [right(B, A, C), right(A, B, C), right(A, C, B), False]); c.num(4402, None, area(A, B, C)); c.num(4403, area(P(-4, -1), P(3, -3), P(1, 4)))
A, B, C = P(0, 6), (root((R(-3, 4), 6)), R(0)), P(0, -2); c.num(4404, area(A, B, C), 2 * area(A, B, C) / dist(A, B))
s = sorted(solve(8 * Abs(2 * x + 1 + 2) / 2 - 20, x)); c.num(4405, s[1], s[0]); v = [t for t in solve(6 * k / 2 - 15, k)][0]; D = (R(3), v + R(1, 3) * 3); c.num(4406, v, area(P(0, 0), P(6, 2), D))
c.num(4451, area(P(2, -1), P(2, 5), P(7, 3))); h = 2 * R(12) / 8; c.choice(4452, 0, [v == {4 + h, 4 - h} for v in [{7}, {3, -3}, {7, 1}, {R(11, 2), R(5, 2)}]]); c.num(4453, sqrt(18) * sqrt(8) / 2); c.choice(4454, 0, [False, False, False, True]); c.num(4455, area(P(0, 0), P(5, 1), P(2, 4)))

c.choice(4501, 0, [False, False, True, False]); q = [P(-2, 1), P(4, -1), P(6, 5)]; D = para4(*q); c.num(4502, D[1], slope(q[0], q[1]) * slope(q[1], q[2]), area(*q, D)); c.num(4503, sqrt(R(1, 16)), 48 - R(48, 16)); c.ok('4503', area(P(0, 0), P(12, 0), P(0, 8)) == 48 and slope(P(0, 2), P(3, 0)) == slope(P(0, 8), P(12, 0)))
B, C = P(-2, 1), P(6, 5); A = (R(0), bis(B, C)[1]); M = mid(B, C); c.open(4504, 0, d2(A, B) == d2(A, C)); c.num(4504, None, A[1], area(A, B, C), 2 * M[0] - A[0])
A, B, D = P(-3, -2), P(7, 3), P(-1, 4); ab = line(A, B); de = perp(D, line(A, D)); E = meet(ab, de); c.num(4505, line(D, m=ab[0])[1], de[0], E[0], area(A, D, E))
v = [t for t in solve(k**2 / 4 + 9 - 25, k) if t > 0][0]; A, B = P(0, 6), (v, R(0)); H = foot(P(0, 0), line(A, B)); c.num(4506, v, -1 / slope(A, B), dist(H, P(0, 0)), dist(A, B) / dist(P(0, 3), (v / 2, R(0))))
c.choice(4551, 0, [R(3, 7) * v == -1 for v in (R(-233, 100), R(-7, 3), R(-43, 100), R(7, 3))]); c.num(4552, 9); A, B, C = P(-1, 2), P(3, 8), P(6, 6); c.ok('4553', right(A, B, C)); c.num(4553, d2(B, mid(A, C))); only(4554, 0, [(R(1, 2), 2), (-2, 3), (2, -1), (-2, 7)], bis(P(0, 2), P(4, 4)))

c.ok('which text', [kind(P(*u), P(*v), P(*w), P(*z)) for u, v, w, z in [((-3, -1), (2, -2), (4, 2), (-1, 3)), ((-2, 0), (2, -2), (4, 2), (0, 4)), ((-4, 0), (4, 4), (1, 5), (-3, 3))]] == ['parallelogram', 'square', 'trapezoid'])
A, B = P(-1, 1), P(3, 3); C = (root(perp(B, line(A, B))), R(0)); c.ok('vertex text', para4(P(-3, 0), P(1, -2), P(4, 1)) == (0, 3) and C == (R(9, 2), 0) and para4(A, B, C) == (R(1, 2), -2) and [para4(P(4, 1), P(0, 0), P(1, 3)), para4(P(0, 0), P(4, 1), P(1, 3)), para4(P(0, 0), P(1, 3), P(4, 1))] == [(5, 4), (-3, 2), (3, -2)])
A, B, C = P(1, 6), P(-3, 0), P(5, -2); c.ok('special text', alt(A, B, C) == (4, 2) and bis(B, C) == (4, -5) and mid(B, C) == (1, -1) and med(B, A, C) == (R(1, 3), 1) and (d2(A, B), d2(A, C)) == (52, 80) and foot(A, line(B, C))[0] < 1 and foot(P(2, 7), line(P(-2, -1), P(4, 1))) == (4, 1))
c.ok('area text', area(P(2, 6), P(-3, 1), P(5, 1)) == 20 and area(P(0, 5), P(-4, 0), P(6, -1)) == 27 and at(line(P(-4, 0), P(6, -1)), 0) == R(-2, 5) and area(P(1, 2), P(7, 2), P(3, 6)) == area(P(1, 2), P(7, 2), P(-5, -2)) == 12 and area(P(-1, 2), P(3, 5), P(5, -1)) == 15)
A, B, C = P(-1, 5), P(-5, -3), P(7, 1); M = mid(B, C); c.ok('full question text', right(B, A, C) and M == (1, -1) and d2(A, M) == 40 and d2(B, C) == 160 and kind(A, B, P(3, -7), C) == 'square' and area(A, B, P(3, -7), C) == 80)

# ===== 5. slope and angle =====
from sympy import acos, atan, tan, sin, cos, pi, deg, rad, N
acute = lambda m: deg(atan(Abs(R(m))))                 # acute angle with the x axis, in degrees
r2 = lambda v, d=2: round(float(N(v, 20)), d)
corner = lambda A, B, C: deg(acos((lambda u, v: dot(u, v) / sqrt(dot(u, u) * dot(v, v)))(sub(B, A), sub(C, A))))   # angle at A from the scalar product, not from slopes
def between(a, b): v = Abs(deg(atan(R(a))) - deg(atan(R(b)))); return min(v, 180 - v, key=lambda t: float(N(t)))
trig = lambda d: tan(rad(d))
c.num(5101, acute(1)); c.choice(5101, 1, [m < 0 and acute(m) == 45 for m in (1, -3, -1, 0)])
c.num(5102, 5, r2(corner(P(1, 0), P(4, 5), P(4, 0)))); c.num(5103, gen(7, -2, 6)[0], r2(acute(gen(7, -2, 6)[0]))); c.num(5104, r2(trig(4)), r2(R(6, 10) / trig(4))); c.ok('5104 rounding', r2(R(60, 7)) == 8.57)
c.choice(5105, 0, [l == (trig(60), -3) for l in [(sqrt(3), -3), (60, -3), (sqrt(3) / 3, -3), (-sqrt(3), -3)]]); c.num(5105, None, 3 / trig(60))
l = line(P(-2, 5), P(4, 1)); c.num(5106, r2(acute(l[0]))); c.ok('5106 line', l == (R(-2, 3), R(11, 3)) and l[0] < 0); c.choice(5106, 1, [False, True, False, False])
s = -trig(60); c.choice(5107, 0, [v == s for v in (sqrt(3), -sqrt(3) / 3, -60, -sqrt(3))]); c.num(5107, None, -3 * s, r2(3 * (-3 * s) / 2))
c.num(5151, r2(acute(R(1, 4)))); c.choice(5152, 0, [N(acute(m)) > 45 for m in (R(9, 10), R(-1, 2), R(-6, 5), 1)]); c.choice(5153, 0, [v == -trig(30) for v in (sqrt(3) / 3, -sqrt(3) / 3, -sqrt(3), -R(1, 2))]); c.ok('5154', r2(acute(R(-3, 2))) == 56.31); c.choice(5154, 0, [True, False, False, False])

c.num(5201, r2(between(0, R(5, 2)))); c.choice(5201, 1, [False, True, False]); c.num(5202, r2(acute(2)), r2(between(2, R(1, 2)))); c.num(5203, r2(acute(3) + acute(2)), r2(between(3, -2)))
c.num(5204, r2(90 - acute(R(-3, 4)))); c.choice(5204, 1, [False, False, True, False])
q = [P(-2, -1), P(3, 0), P(1, 5)]; c.num(5205, *[r2(corner(q[i], q[i - 1], q[i - 2])) for i in range(3)])
v = tan(2 * atan(R(1, 3))); h = tan(atan(R(12, 5)) / 2); c.num(5206, r2(v), r2(v * 3), r2(h)); c.ok('5206', r2(tan(2 * atan(R(1, 3)))) == .75 and r2(h, 9) == r2(R(2, 3), 9))
c.num(5207, 180 - 90 - 28); c.open(5207, 1, abs(float(N(trig(28) * trig(62) - 1))) < 1e-12)
c.num(5251, between(0, -1)); c.choice(5252, 0, [abs(float(N(deg(v) - between(5, 2)))) < 1e-9 for v in (atan(3), atan(5) + atan(2), atan(5) - atan(2), atan(R(5, 2)))]); c.num(5253, 35 + 40); c.num(5254, 180 - 62 - 71); c.num(5255, r2(corner(P(0, 0), P(5, 1), P(2, 6))))

A, B, C = P(-1, 0), P(3, 2), P(1, 6); c.ok('5301', right(A, B, C) and d2(A, B) == d2(B, C)); c.choice(5301, 0, [False, True, False, False]); c.num(5301, None, r2(corner(A, B, C)))
q = [P(0, 0), P(7, 1), P(3, 6)]; c.num(5302, *[r2(corner(q[i], q[i - 1], q[i - 2])) for i in range(3)])
A, B, C = P(-2, 0), P(4, 2), P(0, 4); c.num(5303, r2(corner(A, B, C)), area(A, B, C), 6 * 4 - area(A, B, C)); h = 2 * R(20) / 8; C = (h / trig(45), h); c.num(5304, C[1], C[0], r2(corner(P(8, 0), P(0, 0), C)))
q = [P(-2, -1), P(2, 0), P(3, 4), P(-1, 3)]; c.open(5305, 0, [d2(q[i], q[i - 1]) for i in range(4)] == [17] * 4); c.num(5305, None, r2(corner(q[0], q[1], q[3])), area(*q))
A, B = P(-2, 0), P(7, 0); C = meet(line(A, m=1), line(B, m=-2)); c.num(5306, C[0], r2(corner(C, A, B)), area(A, B, C), area(mid(A, C), mid(B, C), C))
A, B, C = P(-4, 1), P(4, 5), P(1, 11); c.open(5307, 0, slope(A, B) * slope(B, C) == -1); c.num(5307, None, simplify(dist(B, C) / dist(A, B)), r2(corner(A, B, C)), d2(B, mid(A, C))); c.ok('5307 slopes', r2(acute(slope(A, C)) - acute(slope(A, B))) == 36.87)
c.choice(5351, 0, [False, False, False, True]); c.num(5352, R(6 * 5, 2) * sin(rad(30))); c.num(5353, sqrt(50) * sqrt(32) / 2); c.num(5354, r2(corner(P(1, 4), P(-2, 0), P(5, 0))))

c.ok('tangent text', [r2(v) for v in (acute(R(1, 12)), acute(-2), acute(R(-3, 4)))] == [4.76, 63.43, 36.87] and gen(3, 4, -8) == (R(-3, 4), 2) and (trig(30), trig(45), trig(60)) == (sqrt(3) / 3, 1, sqrt(3)))
c.ok('between text', [r2(v) for v in (between(3, 1), acute(3), acute(2) + acute(-1), between(2, -1), corner(P(1, 1), P(5, 3), P(3, 7)), 2 * acute(R(1, 2)))] == [26.57, 71.57, 108.43, 71.57, 45, 53.13] and r2(tan(2 * atan(R(1, 2))), 9) == r2(R(4, 3), 9))
A, B, C = P(0, 1), P(6, 4), P(2, 7); c.ok('triangle text', [r2(corner(*t), 3) for t in ((A, B, C), (B, A, C), (C, A, B))] == [45, 63.435, 71.565] and area(A, B, C) == 15 and (d2(A, B), d2(A, C)) == (45, 40) and r2(6.7 * 6.3 * .71 / 2) == 14.98)
A, B, C = P(-2, 0), P(4, 2), P(0, 6); c.ok('KLN text', d2(A, B) == d2(A, C) == 40 and r2(corner(A, B, C)) == 53.13 and r2(corner(B, A, C)) == 63.43 and area(A, B, C) == 16 and mid(B, C) == (2, 4) and d2(A, mid(B, C)) == 32 == d2(B, C))

c.done()
