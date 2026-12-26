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
print('ok')
