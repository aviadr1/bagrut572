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

c.done()
