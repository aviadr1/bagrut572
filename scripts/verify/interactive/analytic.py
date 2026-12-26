"""Independent check of the numbers in src/data/interactive/analytic/**. Recomputes from the givens, not from the lesson files."""
from sympy import Rational as R, symbols, solve, simplify, sqrt, Point, Line, Circle, Abs, expand, diff, Eq, S, solveset, Interval
x, y, m, n, a, b, c, p, t, k = symbols('x y m n a b c p t k', real=True)
def eq(got, want, what):
    ok = sorted(got, key=str) == sorted(want, key=str) if isinstance(got, (list, set)) else simplify(got - want) == 0
    assert ok, f'{what}: {got} != {want}'
def dist(P, l): return simplify(Abs(l.subs({x: P[0], y: P[1]}, simultaneous=True)) / sqrt(l.coeff(x)**2 + l.coeff(y)**2))
def slope(P, Q): return R(Q[1] - P[1]) / R(Q[0] - P[0])
def common(e1, e2): return [(s[x], s[y]) for s in solve([e1, e2], [x, y], dict=True) if s[x].is_real and s[y].is_real]
def only_goals(cond, rng, want, what): eq([v for v in rng if cond(v)], want, what)
def tangent_par(p_, P):   # by the derivative of x = y^2 / 2p, not by the formula of the lesson
    s = 1 / diff(y**2 / (2 * p_), y).subs(y, P[1]); return s, P[1] - s * P[0]

# === 01-line-and-circle
# 01-line-equation
only_goals(lambda q: 3 * q[0] + q[1] == 0 and q != (0, 0), [(i, j) for i in range(-4, 5) for j in range(-4, 5)], [(-1, 3), (1, -3)], 'perpendicular arrows')
eq(R(2, 5) * R(-5, 2), -1, 'blank 2'); eq(-4 * R(1, 4), -1, 'blank 3'); eq(R(1, 3) * -3, -1, 'blank 1'); eq(-R(2, 5) * R(2, 5), -R(4, 25), 'wrong blank')
A, B, C = (2, 6), (-3, 1), (5, -3)
eq(slope(B, C), -R(1, 2), 'BC'); eq(A[1] - 2 * A[0], 2, 'n')
for s, v in ((-R(1, 2), 7), (-2, 10), (R(1, 2), 5)): eq(A[1] - s * A[0], v, f'wrong slope {s}')
eq(A[0] - 2 * A[1], -10, 'swapped')
H = Line(Point(*B), Point(*C)).projection(Point(*A)); assert H == Point(-1, 0)
eq(-R(1, 2) * B[0] - R(1, 2), B[1], 'BC line'); eq(-R(1, 3) * 4 - R(2, 3), -2, 'option through the point')
P, Q = (-4, 1), (2, 9); M = Point(*P).midpoint(Point(*Q)); assert M == Point(-1, 5); eq(slope(P, Q), R(4, 3), 'PQ')
eq(M.y + R(3, 4) * M.x, R(17, 4), 'bisector'); eq(P[1] + R(3, 4) * P[0], -2, 'wrong line through P')

# 02-point-line-distance
l = 4 * x + 3 * y - 9
assert Line(Point(0, 3), Point(R(9, 4), 0)).projection(Point(4, 6)) == Point(0, 3); eq(dist((4, 6), l), 5, 'd'); eq(l.subs({x: 4, y: 6}), 25, 'P'); eq(dist((0, 0), l), R(9, 5), 'O')
only_goals(lambda i: (Point(4, 6).distance(Point(R(i, 2), 3 - R(2, 3) * i))) <= 5, range(-6, 9), [0], 'closest H')
eq(dist((4, -5), 5 * x - 12 * y + 24), 8, 'explicit line')
eq(R(20 + 60 + 2, 13), R(82, 13), 'w1'); eq(Abs(R(20 - 60 + 24, 13)), R(16, 13), 'w2'); eq(Abs(R(5, 12) * 4 + 5 + 2), R(26, 3), 'vertical')
eq(solve(Eq(Abs(4 * 1 - 3 * 3 + c) / 5, 2), c), [15, -5], 'c')
eq(dist((0, R(7, 12)), 10 * x + 24 * y + 38), 2, 'parallels'); eq(R(26, 13), 2, 'after halving')
eq(dist((2, -1), 4 * x + 3 * y + 25), 6, 'chord d'); eq(2 * sqrt(100 - 36), 16, 'chord')
P1, P2 = common((x - 2)**2 + (y + 1)**2 - 100, 4 * x + 3 * y + 25); eq(sqrt((P1[0] - P2[0])**2 + (P1[1] - P2[1])**2), 16, 'chord by points')

# 03-circle-equation
g = [(i, j) for i in range(-5, 8) for j in range(-5, 8) if (i - 1)**2 + (j - 1)**2 == 25 and i != 1 and j != 1]; assert len(g) == 8 and (4, 5) in g
eq(expand((x + 5)**2 + (y - 3)**2 - 16), expand(x**2 + y**2 + 10 * x - 6 * y + 18), 'completion'); eq(-18 + 25 + 9, 16, 'R2')
eq(expand(3 * ((x - 1)**2 + (y + 4)**2 - 36)), expand(3 * x**2 + 3 * y**2 - 6 * x + 24 * y - 57), 'coefficient 3')
eq(57 + 9 + 144, 210, 'undivided'); eq(57 + 1 + 16, 74, '57 undivided')
eq(expand((x - 2)**2 + (y + 7)**2 + 5), expand(x**2 + y**2 - 4 * x + 14 * y + 58), 'not a circle')

# 04-tangent-at-point
K, T = (-1, 1), (3, 3); eq((T[0] - K[0])**2 + (T[1] - K[1])**2, 20, 'on circle'); eq(slope(K, T), R(1, 2), 'KT')
circ = (x + 1)**2 + (y - 1)**2 - 20
eq(solve(expand(circ.subs(y, 3 + m * (x - 3))).as_poly(x).discriminant(), m), [-2], 'tangent slope'); eq(3 + 2 * 3, 9, 'n'); eq(3 - 6, -3, 'wrong n'); eq(1 - 2, -1, 'n through K')
eq((6 - 2)**2 + (-2 + 3)**2, 17, 'T on circle'); eq(expand(4 * (x - 2) + (y + 3) - 17), 4 * x + y - 22, 'formula'); eq(4 * 6 - 2, 22, 'through T'); eq(slope((2, -3), (6, -2)), R(1, 4), 'radius')
eq((4 - 1)**2 + (1 - 2)**2, 10, 'P outside'); eq(solve(3 * (x - 1) - (y - 2) - 8, y)[0], 3 * x - 9, 'wrong line')
eq(solve(Eq(Abs(n - 2) / sqrt(10), sqrt(10)), n), [12, -8], 'given slope'); assert len(common(x**2 + (y - 2)**2 - 10, y - 3 * x + 8)) == 1
assert len(common((x - 2)**2 + (y - 5)**2 - 9, x - 5)) == 1
eq(3**2 + 2**2, 13, 'T'); eq(slope((0, 1), (3, 3)), R(2, 3), 'r'); eq(3 + R(9, 2), R(15, 2), 'n'); eq(R(15, 2) / R(3, 2), 5, 'x cut'); eq(R(5) * R(15, 2) / 2, R(75, 4), 'area')

# 05-tangent-from-point
def tangents(P, K, r2): return solve(expand((K[1] - P[1] - m * (K[0] - P[0]))**2 - r2 * (m**2 + 1)), m)
eq(tangents((0, 1), (3, 2), 5), [2, -R(1, 2)], 'slopes'); eq(expand((3 * m - 1)**2 - 5 * (m**2 + 1)), 2 * (2 * m**2 - 3 * m - 2), 'quadratic')
q = 2 * m**2 - 3 * m - 2; eq(q.subs(m, R(1, 2)), -3, 'w'); eq(q.subs(m, -2), 12, 'w')
eq(tangents((4, 6), (2, 1), 4), [R(21, 20)], 'one slope'); assert len(common((x - 2)**2 + (y - 1)**2 - 4, x - 4)) == 1
eq((9 - 1)**2 + (-1 - 3)**2, 80, 'PK2'); eq(sqrt(80 - 16), 8, 'PT')
eq(tangents((-1, 7), (0, 0), 25), [R(4, 3), -R(3, 4)], 'find'); eq(solve(49 + m**2 - 25 * (m**2 + 1), m), [1, -1], 'wrong branch'); eq(expand(25 * (m**2 + 1) - (7 + m)**2), 2 * (12 * m**2 - 7 * m - 12), 'fixed')
eq(tangents((2, 6), (-1, 0), 9), [R(3, 4)], 'order'); eq(expand((6 - 3 * m)**2), 9 * m**2 - 36 * m + 36, 'square'); eq(6 - R(3, 2), R(9, 2), 'n'); eq(2 - (-1), 3, 'vertical')

# 06-two-circles
def state(d, r1, r2): s, f = r1 + r2, abs(r1 - r2); return 'out' if d > s else 'touch out' if d == s else 'cut' if d > f else 'touch in' if d == f else 'in'
only_goals(lambda i: len(common(x**2 + y**2 - 16, (x - R(i, 2))**2 + y**2 - 4)) == 1, range(1, 19), [4, 12], 'one common point')
assert [state(d, 5, 2) for d in (8, 7, 5, 3, 1)] == ['out', 'touch out', 'cut', 'touch in', 'in']
eq(sqrt((7 - 1)**2 + (6 + 2)**2), 10, 'd')
for r in (7, 13): assert len(common((x - 1)**2 + (y + 2)**2 - 9, (x - 7)**2 + (y - 6)**2 - r**2)) == 1
eq(common(x**2 + y**2 - 13, x**2 + y**2 - 8 * x - 8 * y + 27), [(2, 3), (3, 2)], 'common'); eq(R(13 - 27, 8), -R(7, 4), 'wrong sum')
eq(-1 / slope((-2, 1), (4, 4)), -2, 'chord slope'); assert state(sqrt(45), 4, 4) == 'cut'
assert state(sqrt(3**2 + 4**2), 2, 3) == 'touch out' and len(common(x**2 + y**2 - 4, (x - 3)**2 + (y - 4)**2 - 9)) == 1

# 07-circle-from-conditions
d2 = lambda P, Q: (P[0] - Q[0])**2 + (P[1] - Q[1])**2
only_goals(lambda q: d2(q, (1, 1)) == d2(q, (5, 3)), [(i, j) for i in range(7) for j in range(-2, 7)], [(1, 6), (2, 4), (3, 2), (4, 0), (5, -2)], 'centres')
eq(solve(d2((a, a + 2), (1, 1)) - d2((a, a + 2), (5, 3)), a), [2], 'a'); eq(d2((2, 4), (1, 1)), 10, 'R2'); eq(d2((2, 4), (5, 3)), 10, 'R2')
eq(solve(d2((k, -k), (8, -1)) - k**2, k), [5, 13], 'R'); eq(expand(d2((k, -k), (8, -1)) - k**2), k**2 - 18 * k + 65, 'quadratic')
eq(solve(Eq(Abs(17 * k - 60) / 13, k), k), [15, 2], 'line and axes')

# 08-combined
K, T, P, Q = (1, 2), (4, 6), (0, 9), (-3, 5); circ = (x - 1)**2 + (y - 2)**2 - 25
eq(d2(K, T), 25, 'T'); eq(slope(K, T), R(4, 3), 'KT'); eq(6 + R(3, 4) * 4, 9, 'b'); eq(6 - 3, 3, 'w'); eq(6 - R(16, 3), R(2, 3), 'w'); eq(6 + R(16, 3), R(34, 3), 'w')
eq(tangents(P, K, 25), [R(4, 3), -R(3, 4)], 'both tangents'); assert common(circ, y - R(4, 3) * x - 9) == [Q]
eq(d2(P, T), 25, 'PT'); eq(d2(P, Q), 25, 'PS'); eq(d2(P, K), 50, 'PK'); eq(d2(T, Q), 50, 'TS'); assert slope(P, T) * slope(P, Q) == -1
C4 = Circle(Point(*P), Point(*T), Point(*K)); assert C4.center == Point(R(1, 2), R(11, 2)) and C4.encloses_point(Point(*Q)) is False and simplify(C4.center.distance(Point(*Q)) - C4.radius) == 0

# === 02-parabola
# 01-definition: y^2 = 4x from the distances
eq(expand((x + 1)**2 - (x - 1)**2), 4 * x, 'definition')
eq([(i, j) for i in range(-2, 8) for j in range(-5, 6) if j and (i - 1)**2 + j**2 == (i + 1)**2], [(1, 2), (1, -2), (4, 4), (4, -4)], 'grid points')
eq(slope((0, 0), (1, 2)), 2, 's'); eq(slope((1, 2), (4, 4)), R(2, 3), 's'); assert (4, 4) in common((x - 1)**2 + y**2 - 25, x - 4)
def focus(coef): return R(coef) / 4   # from x = y^2/coef: distance to (f,0) equals distance to x=-f
f = focus(14); eq(expand((x + f)**2 - (x - f)**2), 14 * x, 'focus 14'); eq(sqrt((5 - f)**2 + 14 * 5), R(17, 2), 'PF'); eq((5 - f)**2 + 70, R(289, 4), '72.25')
f = focus(22); eq([s for s in solve((x - f)**2 + 22 * x - 225, x) if s > 0], [R(19, 2)], 'find'); eq(22 * R(19, 2), 209, 'y2')
# 02-find-p
eq(solve(25 - 2 * p * R(5, 2), p), [5], 'p'); eq(solve(4 - 2 * p * 2, p), [1], 'match'); assert [2 * 4, 2 * 2] == [8, 4]
f = p / 2; eq([v for v in solve((4 - f)**2 + 2 * p * 4 - R(21, 2)**2, p) if v > 0], [13], 'PF=10.5')
eq([v for v in solve(((36 / (2 * p)) - p / 2)**2 + 36 - R(13, 2)**2, p) if v > 0], [4, 9], 'two parabolas'); eq(R(36, 8), R(9, 2), 'x0'); eq(R(36, 18), 2, 'x0')
eq(14 * 7, 98, 'y2'); eq(7 * sqrt(2), sqrt(98), 'y'); eq(focus(14), R(7, 2), 'check')
# 03-tangent-at-point
s, q0 = tangent_par(1, (2, 2)); eq(-q0 / s, -2, 'T'); s, q0 = tangent_par(1, (R(9, 2), 3)); eq(s, R(1, 3), 'slope'); eq(-q0 / s, -R(9, 2), 'T')
sl = 2 / (2 - t); eq(((-t)**2 / 2 - t) * sl, -t, 'second point on the line')
assert tangent_par(7, (R(7, 2), 7)) == (1, R(7, 2)); eq(14 * R(7, 2), 49, 'on'); eq(14 * 7, 98, 'w')
assert tangent_par(5, (10, -10))[0] == -R(1, 2) and 10 * 10 == 100
assert tangent_par(10, (R(5, 4), 5)) == (2, R(5, 2)) and 20 * R(5, 4) == 25
eq(solve(5 * y - 20 * (x + R(5, 4)), y)[0], 4 * x + 5, 'wrong tangent')
assert tangent_par(R(9, 2), (4, -6)) == (-R(3, 4), -3) and 9 * 4 == 36; eq(R(4 * 3, 2), 6, 'area')
# 04-parabola-and-line
q = expand((x - 4)**2 - 6 * x); eq(q, x**2 - 14 * x + 16, 'sub'); rt = solve(q, x); eq(rt, [7 - sqrt(33), 7 + sqrt(33)], 'roots'); eq(sum(rt) / 2, 7, 'xM'); eq(sqrt(6 * 7), sqrt(42), 'w')
eq(simplify((rt[1] - rt[0]) * sqrt(2)), 2 * sqrt(66), 'AB'); assert abs(float(2 * sqrt(66)) - 16.25) < 0.005
def chord(sl): r_ = solve(expand((sl * (x - R(3, 2)))**2 - 6 * x), x); return simplify(sum(r_)), simplify(Abs(r_[1] - r_[0]) * sqrt(1 + sl**2))
eq(expand((2 * x - 3)**2 - 6 * x), 4 * x**2 - 18 * x + 9, 'sub 2'); assert chord(2) == (R(9, 2), R(15, 2))
import math
for d in range(45, 136, 5):
    if d == 90: continue
    sm, ln = chord(R(math.tan(math.radians(d))).limit_denominator(10**6)); assert abs(float(ln - sm) - 3) < 1e-6 and float(ln) > 6 and abs(float(ln) - 6 / math.sin(math.radians(d))**2) < 1e-3
# 05-parabola-and-circle
eq(sqrt((4 - 1)**2 + 4**2), 5, 'PF'); eq(4 + 1, 5, 'to directrix')
f = focus(16); eq(f, 4, 'f'); eq(sorted(common((x - 4)**2 + y**2 - 81, y**2 - 16 * x)), sorted([(5, 4 * sqrt(5)), (5, -4 * sqrt(5))]), 'centre at focus')
cnt = {r: len(common((x - 5)**2 + y**2 - R(r)**2, y**2 - 4 * x)) for r in (3, 4, R(9, 2), 5, R(11, 2), 6, 7)}
assert list(cnt.values()) == [0, 2, 4, 3, 2, 2, 2], cnt
assert set(common((x - 5)**2 + y**2 - 25, y**2 - 4 * x)) == {(0, 0), (6, 2 * sqrt(6)), (6, -2 * sqrt(6))}
eq(solve(x**2 + 6 * x - 40, x), [4, -10], 'x'); eq(16 - 24, -8, 'w'); eq(common((x - 7)**2 + y**2 - 33, y**2 - 6 * x), [(4, 2 * sqrt(6)), (4, -2 * sqrt(6))], 'double')
# 06-combined
eq(solve(400 - 2 * p * 20, p), [10], 'p'); s, q0 = tangent_par(10, (20, 20)); assert (s, q0) == (R(1, 2), 10); eq(-q0 / s, -20, 'T')
F = (5, 0); eq(sqrt(d2(F, (20, 20))), 25, 'PF'); eq(5 + 20, 25, 'FT'); eq(R(25 * 20, 2), 250, 'S'); eq(R(25 * 25, 2), R(625, 2), 'w'); eq(slope(F, (0, 10)) * s, -1, 'FM')
for yb in range(-20, 0):
    s2, q2 = tangent_par(10, (R(yb * yb, 20), yb)); X = (q2 - q0) / (s - s2); eq(X, yb, 'N x'); eq(s * X + q0, R(20 + yb, 2), 'N y'); assert (s * s2 == -1) == (yb == -5)
# === 03-ellipse
def el(a2, b2): return x**2 / R(a2) + y**2 / R(b2) - 1
def on(P, e, what): eq(e.subs({x: P[0], y: P[1]}, simultaneous=True), 0, what)
def summ(P, c_): return sqrt((P[0] + c_)**2 + R(P[1])**2) + sqrt((P[0] - c_)**2 + R(P[1])**2)
def from_sum(c_, L):   # x^2, y^2 coefficients of the locus d1 + d2 = L, without the canonical formula
    u, v = expand((x + c_)**2 + y**2), expand((x - c_)**2 + y**2); return expand((R(L)**2 - u - v)**2 - 4 * u * v)   # zero on the locus
def same(e, a2, b2, what): assert simplify(e / (el(a2, b2) * e.subs({x: 0, y: 0}) / -1)) == 1, what
# 01-definition
eq(sqrt(R(81 + 144)), 15, '15'); eq(sqrt(R(25 + 144)), 13, '13')
for P in ((2, 12), (7, R(21, 2)), (11, R(15, 2)), (13, R(9, 2)), (14, 0)): eq(summ(P, 7), 28, 'string 28')
same(from_sum(7, 28), 196, 147, '147'); same(from_sum(2, 28), 196, 192, '192'); same(from_sum(5, 26), 169, 144, 'top 12'); same(from_sum(12, 26), 169, 25, 'top 5')
eq(sqrt(R(17**2 - 8**2)), 15, 'b'); eq(289 + 64, 353, 'w'); same(from_sum(20, 50), 625, 225, 'perimeter 90'); eq(solve(2 * m + 4 - 18, m), [7], 'm')
# 02-canonical-equation
on((7, 0), el(49, 9), 'e'); on((0, 3), el(49, 9), 'e'); same(5 * x**2 + 9 * y**2 - 405, 81, 45, 'tidy'); same(from_sum(6, 18), 81, 45, 'c = 6')
on((6, 5), el(81, 45), 'P'); eq(summ((6, 5), 6), 18, 'P sum'); assert abs(126**.5 - 11.225) < 1e-3
for b2, c_ in ((99, 1), (84, 4), (51, 7), (19, 9)): same(from_sum(c_, 20), 100, b2, f'c {c_}')
d1 = 9 + R(2, 3) * x; eq(expand((x + 6)**2 - (x - 6)**2), 24 * x, '24x'); eq(expand(d1**2 - (18 - d1)**2), 24 * x, 'd1'); eq(expand((x + 6)**2 + y**2 - d1**2), expand(R(5, 9) * x**2 + y**2 - 45), 'derived')
same(7 * x**2 + 16 * y**2 - 448, 64, 28, 'find'); same(from_sum(6, 16), 64, 28, 'foci 6')
# 03-find-equation
eq(summ((6, 9), 6), 24, 'L'); same(from_sum(6, 24), 144, 108, 'e'); on((6, 9), el(144, 108), 'P'); same(from_sum(5, 12), 36, 11, 'c5')
eq(solve(R(36, 100) + 16 / t - 1, t), [25], 'b2'); eq(R(1600, 64), 25, 'b2'); eq(sqrt(16 * R(64, 100)), R(16, 5), 'w')
s_ = solve([4 * m + 9 * n - 1, 36 * m + n - 1], [m, n]); eq(s_[m], R(1, 40), 'u'); eq(s_[n], R(1, 10), 'v'); same(from_sum(3, 16), 64, 55, 'find')
# 04-focal-triangle
same(from_sum(7, 18), 81, 32, 'e')
def area(a_, c_, cos): # solve for the product by the law of cosines
    q_ = solve(4 * c_**2 - (4 * a_**2 - 2 * t) + 2 * t * cos, t)[0]; return q_, simplify(q_ * sqrt(1 - cos**2) / 2)
assert area(9, 7, R(0)) == (64, 32); eq(R(32 * 2, 14), R(32, 7), 'h')
P = common(el(81, 32), x**2 + y**2 - 49); X = max(float(q_[0]) for q_ in P); assert abs(X - 5.3) < 0.01 and all(abs(abs(q_[1]) - R(32, 7)) < 1e-12 for q_ in P)
mm = solve(t**2 - 18 * t + 64, t); assert abs(float(mm[1]) - 13.12) < 0.005 and abs(float(mm[0]) - 4.88) < 0.005
assert abs(2 * math.degrees(math.atan(4 / 84**.5)) - 47) < 0.5 and abs(4 * 84**.5 - 36.7) < 0.05
same(from_sum(8, 18), 81, 17, 'e'); assert area(9, 8, -R(1, 2)) == (68, 17 * sqrt(3)); assert 8 / 17**.5 > 3**.5
same(from_sum(7, 26), 169, 120, 'e'); eq(R(256 + 100 - 196, 320), R(1, 2), 'cos'); assert 13 - 7 <= 10 <= 16 <= 13 + 7
assert area(8, 6, R(0)) == (56, 28) and 36 >= 28
# 05-stretch-and-shift
e = expand(x**2 + (R(5, 4) * y)**2 - 100); same(e, 100, 64, 'press'); on((8, R(24, 5)), e, 'T'); eq(100 * R(25, 16), R(625, 4), 'w'); eq((R(4, 5) * 8)**2, R(1024, 25), '40.96')
same(from_sum(6, 20), 100, 64, 'c 6'); eq(35 * R(4, 5), 28, 'S'); eq(35 * R(16, 25), R(112, 5), 'w'); eq(R(35 * 5, 4), R(175, 4), 'w')
same(from_sum(3, 8), 16, 7, 'c 3'); same(x**2 + 9 * y**2 - 36, 36, 4, 'k 1/3')
# 06-combined
e = el(100, 64); cnt = {r_: len(common(e, (x - 6)**2 + y**2 - r_**2)) for r_ in (2, 3, 4, 7, 9, 15, 16, 17, 18)}; assert list(cnt.values()) == [0, 0, 1, 2, 2, 2, 1, 0, 0], cnt
assert set(common(e, (x - 6)**2 + y**2 - 49)) == {(5, 4 * sqrt(3)), (5, -4 * sqrt(3))}; eq(sqrt(R(11**2 + 48)), 13, 'PF1')
assert {q_[0] for q_ in common(e, y**2 - 24 * x)} == {R(5, 2)}; eq(focus(24), 6, 'f'); eq(R(12 * 8, 2), 48, 'S'); on((6, R(32, 5)), e, 'above focus')
# === 04-hyperbola
def hy(a2, b2): return x**2 / R(a2) - y**2 / R(b2) - 1
def gap(P, c_): return simplify(Abs(sqrt((P[0] + c_)**2 + R(P[1])**2) - sqrt((P[0] - c_)**2 + R(P[1])**2)))
def same_h(e, a2, b2, what): assert simplify(e / (hy(a2, b2) * e.subs({x: 0, y: 0}) / -1)) == 1, what
# 01-definition (from_sum squares twice, so it also holds for a constant difference)
eq(gap((8, 12), 8), 8, 'gap'); eq(gap((4, 0), 8), 8, 'vertex'); same_h(from_sum(8, 8), 16, 48, '48'); eq(gap((5, 0), 13), 10, 'a'); eq(gap((10, 0), 13), 20, 'w'); same_h(from_sum(13, 10), 25, 144, '144')
eq(6 + 14, 20, 'left'); assert 9 - 7 <= 6
for d2_, ok in ((18, True), (6, False)): assert (12 + d2_ >= 20 and abs(12 - d2_) == 6) == ok
# 02-canonical-equation
eq(solve(R(1, 25) - k**2 / 16, k), [-R(4, 5), R(4, 5)], 'k'); assert all((R(1, 25) - R(i, 10)**2 / 16 > 0) == (i < 8) for i in range(21))
on((13, R(48, 5)), hy(25, 16), 'P'); eq(R(52, 5) - R(48, 5), R(4, 5), 'gap'); same_h(9 * x**2 - 16 * y**2 - 576, 64, 36, 'tidy'); same_h(from_sum(10, 16), 64, 36, 'c 10'); assert abs(28**.5 - 5.2915) < 1e-4
for a2, b2, s_ in ((4, 36, 3), (36, 4, R(1, 3)), (49, 49, 1), (100, 25, R(1, 2)), (49, 9, R(3, 7))): eq(simplify((x**2 / R(a2) - (s_ * x)**2 / b2)), 0, 'asymptote')
d1 = R(3, 2) * x + 4; eq(expand(d1**2 - (d1 - 8)**2), 24 * x, 'd1'); eq(expand(d1**2 - (x + 6)**2 - y**2), expand(R(5, 4) * x**2 - y**2 - 20), 'derived'); same_h(R(5, 4) * x**2 - y**2 - 20, 16, 20, 'e'); same_h(from_sum(6, 8), 16, 20, 'c')
same_h(from_sum(sqrt(58), 14), 49, 9, 'find')
# 03-find-equation
on((5, 8), hy(9, 36), 'T'); same_h(from_sum(15, 24), 144, 81, 'c 15'); eq(R(9, 12), R(3, 4), 'slope'); on((5, 4), hy(9, 9), 'P'); assert abs(float(sqrt(16 / R(34, 9))) - 2.0580) < 1e-3
eq(gap((12, 7), 12), 18, '2a'); same_h(from_sum(12, 18), 81, 63, 'e'); on((12, 7), hy(81, 63), 'P'); on((6, 2), hy(27, 12), 'P'); eq(R(12, 27), R(4, 9), 'ratio'); eq(4 / R(2, 3), 6, 'w'); eq(solve(2 * t - 64, t), [32], 'a2')
# 04-combined
h4 = 4 * x**2 - y**2 - 36; same_h(h4, 9, 36, 'h')
for i in range(-8, 9):
    n_ = len(common(h4, y - R(i, 2) * x - 6)); assert n_ == (1 if abs(i) == 4 else 2 if abs(i) < 4 or abs(i) == 5 else 0), (i, n_)
eq(common(h4, y - 2 * x - 6), [(-3, 0)], 'one'); same_h(from_sum(6, 6), 9, 27, 'c 6'); eq(focus(24), 6, 'f'); assert abs(2 * 18**.5 - 8.485) < 1e-3
assert set(common(hy(9, 27), y**2 - 24 * x)) == {(9, 6 * sqrt(6)), (9, -6 * sqrt(6))}; eq(expand(9 * hy(9, 27).subs(y**2, 24 * x)), x**2 - 8 * x - 9, 'q')
eq(sqrt(R(15**2 + 216)), 21, 'PF1'); eq(sqrt(R(3**2 + 216)), 15, 'PF2'); same_h(from_sum(13, 10), 25, 144, 'e'); eq(R(676 - 100, 4), 144, 'S'); eq(R(776, 4), 194, 'w')
P = common(hy(25, 144), x**2 + y**2 - 169); assert all(simplify(13 * Abs(q_[1])) == 144 for q_ in P) and len(P) == 4
# === 05-loci
def sqd(P): return (x - P[0])**2 + (y - P[1])**2
def prop(e, f, what): q_ = simplify(e / f); assert not q_.free_symbols and q_ != 0, f'{what}: {q_}'
circ = lambda h, d, r2: (x - h)**2 + (y - d)**2 - r2
# 01-condition-to-equation
A, B = (-3, 0), (3, 0); e = expand(sqd(A) - 4 * sqd(B)); prop(e, circ(5, 0, 16), 'ratio 2'); eq(e, expand(-(3 * x**2 + 3 * y**2 - 30 * x + 27)), 'line')
for P in ((1, 0), (9, 0), (5, 4), (R(37, 5), R(16, 5)), (R(13, 5), R(16, 5))): on(P, e, 'P')
eq(expand(sqd(A) - sqd(B)), 12 * x, 'difference'); prop(expand(sqd((-5, 0)) + sqd((1, 0)) - 90), circ(-2, 0, 36), 'sum'); assert abs(32**.5 - 5.6569) < 1e-4 and abs(45**.5 - 6.7082) < 1e-4
prop(expand(sqd((0, 0)) - 4 * sqd((0, 6))), circ(0, 8, 16), 'find'); eq(expand(4 * x**2 + (y - 6)**2 - x**2 - y**2), 3 * x**2 - 12 * y + 36, 'wrong line')
# 02-recognise-curve
sh = lambda e_, h, d: e_.subs({x: x - h, y: y - d}, simultaneous=True)
prop(expand(3 * x**2 + 4 * y**2 - 12 * x + 8 * y - 32), expand(sh(el(16, 12), 2, -1)), 'ellipse'); prop(expand(y**2 - 6 * y - 12 * x + 33), expand((y - 3)**2 - 12 * (x - 2)), 'parabola'); eq(2 + focus(12), 5, 'focus')
for c_, r2 in ((6, -2), (4, 0), (-6, 10)): eq(expand(x**2 + y**2 - 4 * x + c_ - circ(2, 0, r2)), 0, 'circle?')
prop(expand(4 * x**2 - y**2 + 2 * y - 17), expand(sh(hy(4, 16), 0, 1)), 'hyperbola'); on((2, 1), 4 * x**2 - y**2 + 2 * y - 17, 'vertex')
for e_ in (3 * x**2 + 3 * y**2 - 6 * x - 9, 2 * x**2 + 5 * y**2 + 4 * x - 8, x**2 - 3 * y**2 + 6 * y - 1): assert any(q_.is_real for q_ in solve(e_.subs(y, 0), x)), 'not empty'
# 03-by-definition
eq(summ((0, 3), 4), 10, 'M'); same(from_sum(4, 10), 25, 9, 'e'); eq(gap((4, 0), 6), 8, 'vertex'); eq(4 - (-6) - 8, 6 - 4, 'touch'); prop(expand((x - 5)**2 + y**2 - (x + 5)**2), y**2 - 20 * x, 'parabola')
q_ = solve(expand((x - 5)**2 + y**2 - (x + 2 + 3)**2), y**2)[0]; eq(q_, 20 * x, 'R + 3')
# 04-tangents-and-bisectors
eq(sqrt(d2((0, 0), (4, 3)) - 16), 3, 'PT'); eq(sqrt(d2((1, -2), (6, 3)) - 14), 6, 'PT'); assert abs(50**.5 - 7.0711) < 1e-4 and abs((25 + 1 - 14)**.5 - 3.4641) < 1e-4
assert {simplify(q_[1]**2) for q_ in common(circ(0, 0, 16), circ(8, 0, 32))} == {7}
def dd(P, l): return simplify(l.subs({x: P[0], y: P[1]}, simultaneous=True)**2 / (l.coeff(x)**2 + l.coeff(y)**2))
def bis(l1, l2, m_, n_): return simplify(dd((t, m_ * t + n_), l1) - dd((t, m_ * t + n_), l2)) == 0
only_goals(lambda i: bis(2 * x - y, x - 2 * y, R(i, 2), 0), range(-6, 7), [-2, 2], 'bisectors')
assert bis(3 * x - 4 * y + 8, x + 0 * y, -R(1, 2), 2) and bis(3 * x - 4 * y + 8, x + 0 * y, 2, 2); eq(64 + 36, 100, 'PK2')
# 05-moving-point
def shrink(e_, A_, k_): return expand(e_.subs({x: A_[0] + (x - A_[0]) / k_, y: A_[1] + (y - A_[1]) / k_}, simultaneous=True))   # the point goes from A to A + k(P - A)
prop(shrink(circ(0, 0, 16), (8, 4), R(1, 2)), circ(4, 2, 4), 'mid'); prop(shrink(circ(-4, 0, 144), (8, 0), R(1, 4)), circ(5, 0, 9), 'quarter'); prop(shrink(y**2 - 12 * x, (-4, 0), R(1, 2)), y**2 - 6 * (x + 2), 'parabola'); prop(shrink(circ(0, 0, 9), (2, 1), -1), circ(4, 2, 9), 'reflection')
# 06-two-moving-points
P = (6 * R(4, 5), 8 * R(1, 5)); assert P == (R(24, 5), R(8, 5)); on(P, el(64, 4), 'P'); on((8 * R(4, 5), R(6, 5)), el(64, 4), 'P2'); eq(expand((R(5, 4) * x)**2 + (5 * y)**2 - 100 - 100 * el(64, 4)), 0, 'e'); assert P[1] > 2 - P[0] / 4
for m_ in (2, R(1, 2), -3):
    q_ = solve([y - m_ * (x + 3), y - (x - 3) / m_], [x, y]); eq(q_[x]**2 - q_[y]**2, 9, 'hyperbola')
assert solve([y - (x + 3), y - (x - 3)], [x, y]) == []
# 07-excluded-points
g = [(i, j) for i in range(-8, 9) for j in range(-6, 8) if (i + 5) * (i - 5) + j * j == 0]; assert all(i * i + j * j == 25 for i, j in g) and (3, 4) in g
prop(expand((x + 2) * (x - 4) + (y - 1) * (y - 9)), circ(1, 5, 25), 'diameter'); assert abs(68**.5 / 2 - 4.1231) < 1e-4
M = (2, 2); eq(M[0] * (M[0] - 4) + M[1]**2, 0, 'OMD'); s14 = sqrt(14); eq(expand((2 - s14)**2 + (2 + s14)**2), 36, 'ends of the chord'); eq((2 - s14) + (2 + s14), 4, 'x+y=4 through D')
# 08-combined
for xm, rr in ((13, 8), (-13, 18)): eq(abs(xm - 5), rr, 'R'); eq(26 - rr, abs(xm + 5), 'touch')
same(from_sum(5, 26), 169, 144, 'e'); prop(shrink(el(169, 144), (5, 0), R(1, 2)), expand((2 * x - 5)**2 / 169 + 4 * y**2 / 144 - 1), 'N'); eq(R(9 - 4, 2), R(5, 2), 'centre')
eq(solve(100 + t**2 - (26 - t)**2, t), [R(144, 13)], 'R'); on((5, R(144, 13)), el(169, 144), 'above B'); prop(shrink(hy(4, 21), (0, 0), R(1, 2)), x**2 - 4 * y**2 / 21 - 1, 'half')
eq(solve(expand(circ(0, 0, 16) - circ(8, 0, 32)), x), [3], 'equal tangents')
print('ok')
