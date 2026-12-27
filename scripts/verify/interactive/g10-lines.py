"""Independent check of the numbers in src/data/interactive/g10-lines/**. Recomputes from the givens, not from the lesson files.
Run: uv run --with sympy python scripts/verify/interactive/g10-lines.py"""
from sympy import Rational as R, sqrt, symbols, solve, simplify, tan, atan, pi, deg, expand, N
x, y, k, m, a = symbols('x y k m a', real=True)
count = 0
def eq(got, want, what):
    global count; count += 1
    ok = sorted(got, key=str) == sorted(want, key=str) if isinstance(got, list) else (tuple(got) == tuple(want) if isinstance(got, tuple) else simplify(got - want) == 0)
    assert ok, f'{what}: {got} != {want}'
P = lambda u, v: (R(u), R(v))
d2 = lambda A, B: (A[0] - B[0])**2 + (A[1] - B[1])**2
dist = lambda A, B: sqrt(d2(A, B))
mid = lambda A, B: ((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)
slope = lambda A, B: R(B[1] - A[1]) / R(B[0] - A[0])
area = lambda *p: abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2
def line(A, B=None, s=None): s = slope(A, B) if s is None else R(s); return s, A[1] - s * A[0]
at = lambda l, v: l[0] * v + l[1]
def meet(l, n): v = (R(n[1]) - l[1]) / (R(l[0]) - n[0]); return v, l[0] * v + l[1]
fourth = lambda A, B, C: (A[0] + C[0] - B[0], A[1] + C[1] - B[1])
grid = lambda f, X, Y: [(i, j) for i in range(*X) for j in range(*Y) if f(i, j)]

# === 01-points
eq(dist(P(-4, 3), P(2, 3)), 6, 'length'); eq(fourth(P(-3, -2), P(3, -2), P(3, 2)), P(-3, 2), 'rectangle'); eq(area(P(-1, -2), P(5, -2), P(3, 3)), 15, 'triangle'); eq(area(P(0, 1), P(6, 0), P(2, 5)), 13, 'tilted'); eq(dist(P(-3, 1), P(5, 1)), 8, 'recap')
eq(dist(P(0, 0), P(5, 12)), 13, 'shortcut'); eq(dist(P(-2, 6), P(1, 2)), 5, 'AB'); eq(len(grid(lambda i, j: i * i + j * j == 13, (-5, 6), (-4, 5))), 8, 'eight places'); eq(dist(P(-5, -1), P(3, 5)), 10, 'CD'); eq(R(5 - 3)**2 + (5 - 1)**2, 20, 'wrong CD'); eq(R(45 + 20), 65, 'right at B'); eq(dist(P(1, -3), P(4, 1)), 5, 'EF')
eq(R(1 + 11, 2), 6, 'M=6'); eq(mid(P(-4, 3), P(2, -1)), P(-1, 1), 'M'); eq(mid(P(-7, -2), P(3, 9)), (R(-2), R(7, 2)), 'M'); eq(mid(P(-3, 4), P(7, -6)), P(2, -1), 'B'); eq(mid(P(-3, 4), P(2, -1))[0], R(-1, 2), 'wrong B')
q = [P(0, 1), P(5, 2), P(6, 7), P(1, 6)]; eq(mid(q[0], q[2]), mid(q[1], q[3]), 'parallelogram'); eq(fourth(P(1, 0), P(4, 2), P(3, 6)), P(0, 4), 'D'); eq(mid(P(1, 0), P(3, 6)), P(2, 3), 'mid AC')
A, B, C = P(-3, 2), P(1, 6), P(2, 1); eq([d2(A, B), d2(B, C), d2(A, C)], [32, 26, 26], 'isosceles'); A, B, C = P(3, 7), P(-6, -2), P(2, -8); eq(dist(A, mid(B, C)), 13, 'median'); eq(d2(A, B), 162, 'wrong median')
eq([h for h in range(1, 5) if 2 * h == 4], [2], 'square'); A, B, C = P(0, 0), P(6, 1), P(1, 6); eq([d2(A, B), d2(A, C), d2(B, C)], [37, 37, 50], 'KLN')

# === 02-line-equation
eq(grid(lambda i, j: j - 3 == -2 * (i + 2), (-1, 6), (-4, 5)), [(-1, 1), (0, -1), (1, -3)], 'three points'); eq(slope(P(5, -2), P(-3, 4)), R(-3, 4), 'AB'); eq(solve(slope(P(2, 0), P(8, 1)) * 0 + (k - 1) / 6 - R(1, 2), k), [4], 'k')
eq(slope(P(-1, -4), P(1, 0)), 2, 'PQ'); eq(slope(P(1, 0), P(4, 5)), R(5, 3), 'QR')
eq(at(line(P(2, 7), s=3), 6), 19, 'height'); eq(line(P(-2, 5), s=4), (4, 13), 'order'); eq(line(P(-6, -1), s=R(1, 2)), (R(1, 2), 2), 'choice'); eq(line(P(-2, 3), P(2, 1)), (R(-1, 2), 2), 'm and b')
for l in ((1, -7), (-1, 1)): eq(at(l, 4), -3, 'through (4,-3)')
eq(solve(4 * a - 6 - 2, a), [2], 'a')
eq(line(P(-1, 8), P(3, -4)), (-3, 5), 'two points'); eq(line(P(2, 3), P(6, 1)), (R(-1, 2), 4), 'find'); eq(R(1, 2) * 6 + 2, 5, 'at D'); eq(solve(-3 * x + 12, x), [4], 'axis')
eq(grid(lambda i, j: i + 2 * j == 8, (1, 9), (1, 6)), [(2, 3), (4, 2), (6, 1)], 'shopping'); eq(solve(x + 2 * y - 8, y)[0], 4 - x / 2, 'isolate')
for e, w in ((x - y - 2, x - 2), (x + y + 2, -x - 2), (x + y - 2, 2 - x), (x - 2 * y + 4, x / 2 + 2), (3 * x - 2 * y - 2, R(3, 2) * x - 1), (3 * x - 2 * y - 1, R(3, 2) * x - R(1, 2)), (6 * x - 3 * y + 5, 2 * x + R(5, 3))): eq(solve(e, y)[0], w, 'form')
eq(R(5 * 2 + 2 * -3 - 4), 0, 'on the line')
eq(mid(P(-3, -1), P(5, 1)), P(1, 0), 'M'); eq(line(P(0, 5), P(1, 0)), (-5, 5), 'AM'); eq(R(4 * 5, 2), 10, 'area'); eq(line(P(0, 4), P(5, 0))[0], R(-4, 5), 'slope'); eq(line(P(-2, -1), P(6, 3)), (R(1, 2), 0), 'KL'); eq(mid(P(-2, -1), P(6, 3)), P(2, 1), 'wrong KL'); eq(area(P(0, 0), P(0, 6), P(-3, 0)), 9, 'triangle')

# === 03-two-lines
foot = lambda A, l: meet(l, line(A, s=-1 / R(l[0])))
form = lambda e: solve(e, y)[0]
eq(at((R(-1, 2), 4), 2), 3, 'T'); eq(form(6 * x - 2 * y - 4), 3 * x - 2, 'same'); eq(line(P(2, -3), s=5)[1], -13, 'b'); eq(form(4 * x + 2 * y - 9), R(9, 2) - 2 * x, 'find'); eq(solve(-k / 3 + 4, k), [12], 'k')
eq(grid(lambda i, j: 4 * i + 2 * j == 0 and i * i + j * j == 20, (-5, 6), (-4, 5)), [(-2, 4), (2, -4)], 'quarter turns'); eq(form(2 * x + 7 * y - 14).coeff(x), R(-2, 7), 'choice'); eq(line(P(6, 4), s=R(-2, 3))[1], 8, 'b')
for s, w in ((R(2, 3), 0), (R(-3, 2), 13), (R(3, 2), -5)): eq(line(P(6, 4), s=s)[1], w, 'wrong b')
eq(slope(P(0, 3), P(4, 5)) * slope(P(4, 5), P(6, 0)), R(-5, 4), 'not right')
eq(meet((R(1, 2), 4), (R(-1), -2)), P(-4, 2), 'predict'); eq(meet((R(2), -3), (R(-1), 3)), P(2, 1), 'stop'); s = solve([x - 3 * y + 1, 2 * x + y - 12], [x, y]); eq((s[x], s[y]), P(5, 2), 'order'); eq(meet((R(4), -10), (R(1), -1)), P(3, 2), 'input'); eq(meet((R(1), 2), (R(3), 0)), P(1, 3), 'three'); eq(R(-2 + 6), 4, 'third')
H = foot(P(-1, 6), (R(1, 2), R(3, 2))); eq(H, P(1, 2), 'H'); eq(d2(H, P(-1, 6)), 20, 'PH2'); H = foot(P(4, 5), (R(-2), 3)); eq(H, P(0, 3), 'H'); eq(dist(H, P(4, 5)), 2 * sqrt(5), 'PH'); eq(mid(P(4, 5), P(-4, 1)), H, 'mirror')
H = foot(P(5, 5), (R(1, 2), 0)); eq(H, P(6, 3), 'H'); eq(dist(H, P(5, 5)), sqrt(5), 'PH'); eq(foot(P(15, 1), (R(3), -4)), P(3, 5), 'k')

# === 04-shapes
dt = lambda A, B, C: (A[0] - B[0]) * (C[0] - B[0]) + (A[1] - B[1]) * (C[1] - B[1])
eq(mid(P(-2, 1), P(5, 4)), mid(P(3, 0), P(0, 5)), 'diagonals'); eq(mid(P(-2, 1), P(5, 4)), (R(3, 2), R(5, 2)), 'mid')
eq(grid(lambda i, j: i > 1 and dt((-3, -2), (1, -4), (i, j)) == 0, (0, 6), (-3, 5)), [(2, -2), (3, 0), (4, 2), (5, 4)], 'rectangles'); eq(d2(P(-3, -2), P(1, -4)), d2(P(1, -4), P(3, 0)), 'square')
eq([slope(*v) for v in (((-3, 0), (3, 2)), ((-1, 4), (2, 5)), ((3, 2), (2, 5)), ((-3, 0), (-1, 4)))], [R(1, 3), R(1, 3), -3, 2], 'trapezoid'); eq([dist(P(5, 0), P(8, 4)), dist(P(0, 0), P(3, 4))], [5, 5], 'rhombus')
A, B, C = P(-2, -1), P(1, -2), P(3, 1); eq(fourth(A, B, C), P(0, 2), 'D'); eq(fourth(B, A, C), P(6, 0), 'D'); eq(fourth(A, C, B), P(-4, -4), 'D'); eq(mid(P(-4, 3), P(6, -5)), P(1, -1), 'R'); l = line(P(0, 1), s=-1 / slope((-3, 0), (0, 1))); C = meet(l, (R(1), -7)); eq(C, P(2, -5), 'C'); eq(fourth(P(-3, 0), P(0, 1), C), P(-1, -6), 'D'); eq(fourth(P(1, 1), P(4, 2), P(5, 5)), P(2, 4), 'D')
A, B, C = P(-1, 5), P(-4, -1), P(4, 3); eq(slope(B, C), R(1, 2), 'BC'); eq(line(A, s=-2), (-2, 3), 'height'); eq(slope(A, mid(B, C)), -4, 'median'); E, F = P(1, -2), P(7, 2); eq(line(mid(E, F), s=-1 / slope(E, F)), (R(-3, 2), 6), 'bisector'); eq([d2(P(0, 6), E), d2(P(0, 6), F)], [65, 65], 'same')
eq(slope((0, 1), (8, 5)), R(1, 2), 'BC'); eq(line(P(3, 8), s=-2)[1], 14, 'height'); eq(line(P(3, 8), P(4, 3)), (-5, 23), 'median'); eq((R(2 - 5 + 6, 3), R(9 + 1 - 4, 3)), P(1, 2), 'centroid')
eq(slope((0, 2), (4, 0)) * slope((4, 0), (6, 4)), -1, 'right'); eq([v for v in range(-2, 7) if area(P(-2, 1), P(4, 1), P(v, v - 1)) == 9], [-1, 5], 'area 9'); eq(area(P(-2, 0), P(3, -1), P(1, 4)), R(23, 2), 'box'); eq(R(5, 2) + 5 + 6 + R(23, 2), 25, 'corners'); eq(dt(P(0, 3), P(4, 1), P(7, 7)), 0, 'E'); eq(area(P(0, 3), P(4, 1), P(7, 7)), 15, 'S'); eq(area(P(0, 0), P(6, 2), P(0, 4)), 12, 'constant'); eq(area(P(0, 0), P(6, 2), P(3, 5)), 12, 'constant')
eq(slope((0, 10), (15, 0)), slope((0, 4), (6, 0)), 'parallel'); eq(R(12, 75), R(4, 25), 'areas'); eq(dt(P(0, 0), P(7, 2), P(5, 9)), 0, 'L'); eq(d2(P(7, 2), mid(P(0, 0), P(5, 9))), R(53, 2), 'LM2'); M = mid(P(1, 2), P(7, -1)); eq(line(M, s=2), (2, R(-15, 2)), 'BD'); eq([t for t in (R(1, 2), 1, R(3, 2), 2, R(5, 2), 3) if area(P(1, 2), (M[0] + t, M[1] + 2 * t), P(7, -1), (M[0] - t, M[1] - 2 * t)) == 30], [2], 'rhombus 30')

# === 05-slope-and-angle
from sympy import acos, sin
rd = lambda v: R(round(float(N(v)) * 100), 100)
ac = lambda m: deg(atan(abs(R(m))))
corner = lambda A, B, C: deg(acos(dt(B, A, C) / sqrt(d2(A, B) * d2(A, C))))
hund = lambda s: R(s)
eq([v for v in [R(i, 2) for i in range(-8, 9)] if v < 0 and N(ac(v)) > 70], [-3, R(-7, 2), -4], 'turn'); eq(rd(tan(70 * pi / 180)), hund('2.75'), 'tan 70'); eq(rd(ac(3)), hund('71.57'), 'm=3')
eq([tan(pi / 4), tan(pi / 6), tan(pi / 3)], [1, sqrt(3) / 3, sqrt(3)], 'exact'); eq(rd(ac(R(5, 2))), hund('68.2'), '-5/2'); eq(solve(-sqrt(3) / 3 * x + 2, x), [2 * sqrt(3)], 'root'); eq(form(2 * x - 5 * y + 15), R(2, 5) * x + 3, 'form'); eq(rd(ac(R(2, 5))), hund('21.8'), '0.4')
eq(rd(ac(2) - ac(R(1, 3))), 45, 'predict'); eq(rd(ac(R(5, 3))), hund('59.04'), 'wrong predict'); eq(rd(ac(2) + ac(R(1, 3))), hund('81.87'), 'sum'); eq([d for d in range(-60, 90, 5) if abs(d - 20) == 60], [80, -40], 'turn to 60')
eq([int(float(N(ac(5) + ac(2))) > 90), int(float(N(ac(R(1, 2)) + ac(R(1, 5)))) < 90)], [1, 1], 'match'); eq([rd(ac(4)), rd(ac(R(1, 2))), rd(ac(4) + ac(R(1, 2))), rd(180 - ac(4) - ac(R(1, 2))), rd(ac(4)) - rd(ac(R(1, 2)))], [hund(s) for s in ('75.96', '26.57', '102.53', '77.47', '49.39')], 'blanks')
eq(rd(corner(P(0, 0), P(4, 4), P(1, 5))), hund('33.69'), 'BAC'); eq(rd(ac(5)), hund('78.69'), 'AC'); eq(rd(ac(R(3, 4))), hund('36.87'), 'alpha'); eq(rd(2 * ac(R(3, 4))), hund('73.74'), '2 alpha'); eq(rd(tan(2 * atan(R(3, 4)))), hund('3.43'), 'tan 2 alpha')
A, B, C = P(-1, 1), P(5, 1), P(2, 5); eq([rd(corner(A, B, C)), rd(corner(B, A, C)), rd(corner(C, A, B))], [hund('53.13'), hund('53.13'), hund('73.74')], 'angles'); eq([dist(A, C), dist(B, C), dist(A, B), area(A, B, C)], [5, 5, 6, 12], 'sides'); eq(sin(acos(R(3, 5))), R(4, 5), 'sin A')
A, B, C = P(0, 0), P(8, 4), P(4, 8); eq([d2(A, B), d2(A, C), area(A, B, C)], [80, 80, 24], 'PQR'); eq([rd(corner(A, B, C)), rd(corner(B, A, C)), rd(ac(2))], [hund('36.87'), hund('71.57'), hund('63.43')], 'PQR angles'); eq(R(round(float(N(R(81, 2) * sin(R('36.87') * pi / 180))) * 10), 10), R('24.3'), 'early rounding')
eq(rd(corner(P(0, 0), P(6, 2), P(-3, 6))), hund('98.13'), 'obtuse'); eq(rd(ac(R(1, 3))), hund('18.43'), 'DE')

print(f'g10-lines interactive: {count} numbers, 0 problems')
