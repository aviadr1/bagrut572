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

print(f'g10-lines interactive: {count} numbers, 0 problems')
