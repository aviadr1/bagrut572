"""Independent check of the numbers in src/data/interactive/vectors/**. Recomputes from the givens.
Points are rows of coefficients of the basis u, v, w; metric questions use a Gram matrix or real coordinates."""
from sympy import Matrix, Rational as R, symbols, solve, simplify, sqrt, cos, pi, acos, deg, N, Eq
k, m, n, s, t, q, x, y, z = symbols('k m n s t q x y z')
u, v, w = (Matrix([[int(i == j) for i in range(3)]]) for j in range(3)); O = u * 0
def eq(got, want, what=''):
    d = got - want if hasattr(got, 'shape') else Matrix([[got - want]])
    assert simplify(d) == d * 0, f'{what}: {got} != {want}'
def meet(a, b, *p):
    """Solves a = b coefficient by coefficient."""
    sol = solve(list(a - b), p, dict=True); assert len(sol) == 1, sol; return [sol[0][i] for i in p]
def on(a, b, r): return a + (b - a) * r                       # the point at part r of ab
def box(): return dict(A=O, B=u, C=u + v, D=v, A1=w, B1=u + w, C1=u + v + w, D1=v + w)

# ---------- 01-geometric-vectors
# 01
U, V = Matrix([[2, 1]]), Matrix([[-1, 2]]); eq(2 * U - V, Matrix([[5, 0]]), 'T')
assert solve(list(x * U + y * V - Matrix([[5, 0]])), [x, y]) == {x: 2, y: -1}
K, L, M_ = u, v, w; eq(L - K + M_ - L, M_ - K); eq((L - K) - (M_ - K), L - M_, 'KL-KM=ML'); eq((L - K) + (M_ - L) + (K - M_), O)
X = u + v; eq(4 * (X - v), X + 3 * u - v, 'equation'); eq(4 * (X - v), 4 * u); eq(O - v + u, u - v, 'DB')
# 02
b = box(); eq(b['B1'] - b['D'], u - v + w, "DB'"); eq(b['C1'] - b['B1'], v); eq(b['B'] - b['C'], -v); eq(b['C'] - b['D'], u); eq(b['D'] + u + w, b['C1'], 'stop at C1'); eq(b['D'] - v + w, b['A1'], 'stop at A1')
p = dict(A=O, B=u, C=v, A1=w, B1=u + w, C1=v + w)
eq(p['C1'] - p['B'], -u + v + w); eq(p['C1'] - p['B1'], v - u); eq(p['B'] - p['A1'], u - w); eq(p['A1'] - p['C'], w - v); eq(p['B1'] - p['C'], u - v + w)
eq(w - u, -u + w, 'BS'); eq(w - (u + v), w - u - v, 'CS')
# 03 (S or O is the origin: u = OA, v = OB)
eq(on(O, v, R(1, 4)), v / 4); assert R(9, 3) == 3 and R(3, 9) == R(1, 3) and R(4, 8) == R(1, 2)
for a_, b_, cu, cv in [(3, 1, R(1, 4), R(3, 4)), (1, 2, R(2, 3), R(1, 3)), (2, 1, R(1, 3), R(2, 3)), (1, 1, R(1, 2), R(1, 2)), (4, 1, R(1, 5), R(4, 5)), (5, 2, R(2, 7), R(5, 7))]:
    P = on(u, v, R(a_, a_ + b_)); eq(P, cu * u + cv * v, (a_, b_)); eq((P - u) * b_, (v - P) * a_)
eq(on(u, v, R(2, 3)) - w / 2, u / 3 + 2 * v / 3 - w / 2, 'KD')
# 04
eq(-2 * Matrix([[2, 1]]), Matrix([[-4, -2]])); kk = R(-6, 4); assert kk * -2 == 3 and kk * 8 == -12 and 8 - 10 == -2 and 8 / kk == R(-16, 3)
eq(v / 3 - u / 3, (v - u) / 3); AE, AF = u + v / 2, v + 2 * u; eq(AF, 2 * AE); eq(on(O, AF, R(1, 2)), AE)
# 05
D, E = R(3, 4) * u, v / 2; assert meet(on(u, E, t), on(v, D, s), t, s) == [R(2, 5), R(4, 5)]
eq(on(u, E, R(2, 5)), R(3, 5) * u + R(1, 5) * v); eq(on(u, E, t), (1 - t) * u + t / 2 * v); eq(on(v, D, s), R(3, 4) * s * u + (1 - s) * v)
assert solve(1 - t - R(3, 4) * t) == [R(4, 7)] and solve(t / 2 - 1 + t) == [R(2, 3)]
assert R(2, 5) / R(3, 5) == R(2, 3) and R(4, 5) / R(1, 5) == 4
assert meet(t * (u + v / 2), on(u, v, s), t, s) == [R(2, 3), R(1, 3)]
# 06
K, D, A1 = u / 2, v, w; M_ = on(b['B'], b['C1'], R(1, 2)); eq(M_, u + v / 2 + w / 2)
plane = K + s * (D - K) + q * (A1 - K); eq(plane, (R(1, 2) - s / 2 - q / 2) * u + s * v + q * w)
assert meet(k * M_, plane, k, s, q) == [R(1, 3), R(1, 6), R(1, 6)]; eq(K + (D - K) / 2 + (A1 - K) / 2, on(D, A1, R(1, 2)), 'Q')
assert solve(k - R(1, 2) + k) == [R(1, 4)] and solve(k - R(1, 2) - k / 2) == [1]
eq(b['D1'] - b['B'], -u + v + w); pl = s * b['C'] + q * b['B1']
assert meet(u + k * (v + w - u), pl, k, s, q)[0] == R(1, 3) and meet(k * (v + w - u), pl, k, s, q)[0] == 0
# 07
C, S = u + v, w; M_ = on(S, C, R(1, 3)); eq(M_, u / 3 + v / 3 + 2 * w / 3); eq(C - S, u + v - w)
sol = meet(on(S, u, k), s * v + q * M_, k, s, q); assert sol == [R(1, 3), R(-1, 3), 1]
NN = on(S, u, R(1, 3)); eq(NN, u / 3 + 2 * w / 3); eq(M_ - NN, v / 3)
sol = solve(list(on(S, u, k) - s * v - q * on(S, C, m)), [k, s, q], dict=True)[0]; assert simplify(sol[k] - m) == 0
eq(on(S, C, m) - on(S, u, m), m * v)
print('01-geometric-vectors ok')
