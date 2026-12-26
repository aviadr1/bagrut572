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

# ---------- 02-dot-product: every case is also placed in real coordinates
def V(*c): return Matrix([list(c)])
def dot(a, b): return simplify(a.dot(b))
def ln(a): return sqrt(dot(a, a))
def pair(a, b, d): return V(a, 0, 0), V(b * cos(d * pi / 180), b * sqrt(1 - cos(d * pi / 180)**2), 0)
def angle(a, b): return acos(dot(a, b) / ln(a) / ln(b)) * 180 / pi
# 01
for d, want in [(120, -6), (60, 6), (90, 0), (180, -12), (0, 12)]: eq(dot(*pair(4, 3, d)), want, d)
BA, BC = pair(6, 5, 60); eq(dot(-BA, BC), -15); eq(angle(-BA, BC), 120)
eq(acos(R(-6, 12)) * 180 / pi, 120); a, b_ = pair(3, 2, 60); eq(dot(a, a + b_), 12); eq(dot(a, b_), 3)
# 02
a, b_ = pair(5, 3, 60); eq(ln(a + b_), 7); eq(ln(a - b_), sqrt(19)); eq(dot(a, b_), R(15, 2)); eq(ln(sum(pair(5, 3, 90), V(0, 0, 0))), sqrt(34)); eq(ln(sum(pair(5, 3, 0), V(0, 0, 0))), 8); eq(ln(sum(pair(5, 3, 180), V(0, 0, 0))), 2)
assert [d for d in range(0, 181, 15) if abs(N(34 + 30 * cos(d * pi / 180)) - 49) < 1e-9] == [60]
eq((2 * x - 3 * y)**2, 4 * x**2 - 12 * x * y + 9 * y**2)
SA, SB, SC = V(1, -1 / sqrt(3), 2 * sqrt(R(2, 3))), V(4, 0, 0), V(2, 2 * sqrt(3), 0)
assert [ln(SA), ln(SB), ln(SC)] == [2, 4, 4]; assert [dot(SA, SB), dot(SA, SC), dot(SB, SC)] == [4, 0, 8]
KM = (SB + SC - SA) / 2; eq(dot(KM, KM), 11); eq(16 + 16 + 4 + 16 - 8, 44)
a, b_ = pair(4, 1, 120); eq(dot(a, b_), -2); eq(ln(a - 2 * b_), sqrt(28)); assert abs(N(sqrt(28)) - 5.29) < .005 and abs(N(sqrt(20)) - 4.47) < .005
# 03
a, b_ = V(4, 0, 0), V(0, 2, 0); eq(dot(b_ + k * a, b_ - a), 4 - 16 * k); assert solve(4 - 16 * k) == [R(1, 4)]
a = V(4, 0, 0); b_ = V(R(3, 2), sqrt(9 - R(9, 4)), 0); eq(dot(a, b_), 6); assert solve(dot(b_ + k * a, b_ - a)) == [R(3, 10)]
assert solve(9 - 16 * k) == [R(9, 16)] and solve(9 + 6 + 6 * k - 16 * k) == [R(3, 2)] and solve(9 - 6 - 6 * k - 16 * k) == [R(3, 22)]
eq((u + v - w).dot(v - u), 0, "A'C.BD"); eq(2 * 4 * R(1, 2) - 2 * 3 * R(1, 2), 1)
# 04
for p_ in range(-2, 3):
    for q_ in range(-2, 3): eq(dot(V(p_, q_, 1), V(1, 1, 0)), p_ + q_)
a, b_, c = V(2, 0, 0), V(0, 2, 0), V(1, 1, sqrt(7)); assert dot(a, c) == dot(b_, c) == 2 and ln(c) == 3
OS = c - (a + b_) / 2; assert dot(OS, a) == dot(OS, b_) == 0
c = V(R(1, 2), R(1, 2), 1); assert dot(a, c) == dot(b_, c) == 1 and solve(dot(c - k * (a + b_), a)) == [R(1, 4)] == solve(dot(c - k * (a + b_), b_))
assert (v - u - w).dot(u + v) == (v - u - w).dot(v + w) == (v - u - w).dot(w - u) == 0
# 05
a, b_ = pair(10, 6, 60); eq(dot(a, b_), 30); assert solve(dot(t * a - b_, a)) == [R(3, 10)]; assert abs(N(ln(R(3, 10) * a - b_)) - 5.2) < .01
a, b_ = pair(4, 6, 120); eq(dot(a, b_), -12); assert solve(dot(t * a - b_, a)) == [R(-3, 4)]
SA, SB, SC = V(2, 1, 2), V(3, 0, 0), V(0, 3, 0); assert dot(SA, SB) == 6 and dot(SA, SC) == 3 and dot(SB, SC) == 0
s_ = solve([dot(y * SB + z * SC - SA, SB), dot(y * SB + z * SC - SA, SC)]); assert s_ == {y: R(2, 3), z: R(1, 3)}; eq(s_[y] + s_[z], 1)
# 06
SA, SB, SC = V(2, 0, 0), V(1, sqrt(3), 0), 4 * V(R(1, 2), sqrt(3) / 6, sqrt(R(2, 3)))
assert [ln(SA), ln(SB), ln(SC)] == [2, 2, 4] and [dot(SA, SB), dot(SA, SC), dot(SB, SC)] == [2, 4, 4]
SM = (SA + SB) / 2; eq(ln(SM), sqrt(3)); eq(dot(SC, SM), 4); assert abs(N(angle(SC, SM)) - 54.7) < .05
s_ = solve([dot(x * SA + y * SB - SC, SA), dot(x * SA + y * SB - SC, SB)]); assert s_ == {x: R(2, 3), y: R(2, 3)}
SH = R(2, 3) * (SA + SB); eq(SH, R(4, 3) * SM); eq(dot(SH, SH), R(16, 3)); eq(dot(SC - SH, SC - SH), R(32, 3))
vol = abs(Matrix([SA, SB, SC]).det()) / 6; eq(vol, 4 * sqrt(2) / 3); assert abs(N(vol) - 1.89) < .005
print('02-dot-product ok')

# ---------- 03-lines-and-planes
def normal(a, b): return a.cross(b)
def par(a, b): return simplify(a.cross(b)) == O
def plane(co, *pts):
    """co = (a, b, c, d); every point given lies in the plane."""
    for p_ in pts: eq(dot(V(*co[:3]), p_) + co[3], 0, (co, p_))
def dirs(co, *ds):
    for d_ in ds: eq(dot(V(*co[:3]), d_), 0, (co, d_))
# 01
eq(V(1, 3, 2) - V(2, 1, 0), V(-1, 2, 2)); eq(V(1, 4, -2) - V(3, -1, 2), V(-2, 5, -4)); eq(ln(V(3, -1, 5) - V(1, 2, -1)), 7)
u1 = V(1, 2, -1); assert [dot(u1, V(*c)) for c in [(3, 0, 1), (2, -1, 0), (0, -1, 1), (-2, -4, 2)]] == [2, 0, -3, -12]; eq(-2 * u1, V(-2, -4, 2))
a, b_ = V(3, 1, 3) - V(1, 0, 1), V(3, 2, 2) - V(1, 0, 1); assert dot(a, b_) == 8 and ln(a) == ln(b_) == 3 and abs(N(angle(a, b_)) - 27.3) < .05
eq(V(2, 0, 1) + V(4, 3, 3) - V(5, 1, 1), V(1, 2, 3)); eq(V(4, 3, 3) - V(-1, 2, 2), V(5, 1, 1))
# 02
eq(V(1, 0, 2) + 2 * V(1, 2, -1), V(3, 4, 0)); L2 = lambda t_: V(2, -1, 3) + t_ * V(2, 3, -1)
eq(L2(1), V(4, 2, 2)); eq(L2(-2), V(-2, -7, 5)); eq(-2 * V(2, 3, -1), V(-4, -6, 2)); eq(L2(R(1, 3)), V(R(8, 3), 0, R(8, 3))); eq(L2(2), V(6, 5, 1))
# 03
eq(V(1, 0, 1) + 2 * V(1, 1, 0) - V(0, 1, 2), V(3, 1, -1)); A_, B_, C_ = V(2, 0, 1), V(3, 2, 1), V(2, 1, 4); P3_ = lambda s_, t_: A_ + s_ * (B_ - A_) + t_ * (C_ - A_)
eq(P3_(-1, 3), V(1, 1, 10)); eq(P3_(2, -1), V(4, 3, -2)); assert par(V(1, -2, 3), V(-2, 4, -6)) and not par(V(1, 2, 3), V(1, 2, 4)) and not par(V(2, 1, 0), V(4, 2, 1))
eq(V(3, 5, 2) - V(1, 1, 0), 2 * (V(2, 3, 1) - V(1, 1, 0))); eq(V(1, 1, 0) + V(1, 2, 1) + V(2, 4, 2), V(4, 7, 3))
# 04
dirs((-1, 1, 1, 0), V(1, 0, 1), V(0, 1, -1)); plane((2, 1, 3, -1), V(1, 2, -1)); plane((2, 5, -1, 1), V(3, -1, 2))
plane((2, 1, -3, 4), V(1, 0, 2), V(2, 1, 3), V(0, 2, 2)); plane((-2, 4, 1, -5), V(0, 1, 1), V(1, 1, 3), V(2, 2, 1)); plane((-2, -4, 1, 3), V(0, 1, 1)); assert -4 - 8 + 1 + 3 != 0
# 05
dirs((1, -2, 2, 0), V(2, 1, 0), V(0, 1, 1)); plane((1, -2, 2, -1), V(3, 1, 0), V(5, 4, 2), V(1, 0, 0))
dirs((-3, 1, -2, 0), V(1, 3, 0), V(0, 2, 1)); plane((-3, 1, -2, 1), V(1, 2, 0), V(2, 7, 1))
dirs((2, -1, 1, 0), V(1, 2, 0), V(0, 1, 1)); plane((2, -1, 1, -4), V(0, -4, 0)); dirs((1, 4, -3, 0), V(-4, 1, 0), V(3, 0, 1)); plane((1, 4, -3, -2), V(2, 0, 0)); eq(dot(V(1, 4, -3), V(3, 0, 0)), 3)
# 06
B, C, C1, D1 = V(2, 0, 0), V(2, 4, 0), V(2, 4, 4), V(0, 4, 4); eq(D1 - C, V(-2, 0, 4)); eq(C1 - B, V(0, 4, 4)); eq(D1, C1 - B)
dirs((2, -1, 1, 0), D1 - C, C1 - B); plane((2, -1, 1, 0), C, D1, O); assert dot(V(2, -1, 1), B) != 0
dirs((0, 1, -1, 0), V(2, 1, 1), V(3, -1, -1)); plane((0, 1, -1, 1), V(0, 1, 2), V(3, 0, 1))
dirs((3, 1, -1, 0), V(1, -1, 2), V(1, -2, 1)); plane((3, 1, -1, -5), V(1, 2, 0), V(2, 0, 1))
dirs((-2, 1, 2, 0), V(1, 0, 1), V(1, 2, 0)); plane((-2, 1, 2, 3), V(2, 1, 0), V(3, 1, 1)); plane((-2, 1, 2, -5), V(5, 5, 5))
# 07
A_, B_, C_ = V(0, 4, 0), V(3, 0, 0), V(-3, 0, 0); assert ln(A_ - B_) == ln(A_ - C_) == 5 and ln(B_ - C_) == 6
D_ = V(-1, sqrt(3), 0); eq(ln(D_), 2); eq(angle(D_, V(4, 0, 0)), 120); eq(D_ + V(4, 0, 0), V(3, sqrt(3), 0)); C_ = V(2, 2 * sqrt(3), 0); eq(ln(C_), 4); eq(ln(C_ - V(4, 0, 0)), 4); eq(ln(V(4, -4, 0)), sqrt(32))
# 08
M_, N_, C1 = V(4, 0, 3), V(0, 4, 3), V(4, 4, 6); eq(N_, C1 - M_); dirs((3, 3, -4, 0), M_, N_); plane((3, 3, -4, 0), O, M_, N_, C1)
X = V(4, 0, 0) + t * V(-4, 4, 6); assert solve(dot(V(3, 3, -4), X)) == [R(1, 2)]; eq(X.subs(t, R(1, 2)), C1 / 2)
assert ln(M_) == ln(N_) == 5 and dot(M_, N_) == 9 and dot(C1, N_ - M_) == 0; eq(ln(M_.cross(N_)), 4 * sqrt(34)); eq(ln(C1) * ln(N_ - M_) / 2, 4 * sqrt(34)); assert abs(N(4 * sqrt(34)) - 23.3) < .05
eq(dot(V(3, 3, -4), V(4, 4, 3)), 12)
print('03-lines-and-planes ok')

# ---------- 04-relations-and-angles
def close(a, b, tol=.06): assert abs(float(N(a)) - b) < tol, (N(a), b)
def lineangle(a, b): return acos(abs(dot(a, b)) / ln(a) / ln(b)) * 180 / pi
def common(a, b, *p): return solve(list(a - b), p, dict=True)
# 01
eq(V(-4, 2, -2), -2 * V(2, -1, 1)); eq(V(1, 2, 3) + 2 * V(2, -1, 1), V(5, 0, 5))
l1, l2 = V(2, 0, 1) + t * V(1, 1, 2), V(5, 1, 8) + s * V(1, -1, 3); assert common(l1, l2, t, s) == [{t: 2, s: -1}]; eq(l1.subs(t, 2), V(4, 2, 5))
assert common(l1, l2 + V(0, 0, 1), t, s) == [] and common(l1[:, :2], l2[:, :2], t, s) == [{t: 2, s: -1}]
assert common(V(4 - 4 * t, 4 * t, 0), V(4 * s, 4 * s, 3), t, s) == []
# 02
plane((1, 2, 2, -2), V(-1, R(5, 2), -1), V(4, 0, -1), V(1, R(-5, 2), 3), V(-4, 0, 3), V(0, 0, 1)); assert solve(dot(V(2, 0, k), V(1, 2, 2))) == [-1] and dot(V(1, 2, 2), V(0, 0, 3)) != 2; assert simplify(solve(dot(V(2 * t, 0, 3 + k * t), V(1, 2, 2)) - 2, t)[0] + 2 / (1 + k)) == 0
X = V(1 + 2 * t, 2 - t, t); assert solve(sum(X) - 7) == [2]; eq(X.subs(t, 2), V(5, 0, 2)); eq(dot(V(1, -2, 1), V(3, 2, 1)), 0)
X = V(1, m, 2) + t * V(k, 1, -1); from sympy import Poly
assert solve(Poly(X.dot(V(2, 1, 3)) - 9, t).coeffs(), [k, m]) in ({k: 1, m: 1}, [{k: 1, m: 1}], [(1, 1)])
dirs((1, 1, 1, 0), V(1, 1, -2)); plane((1, 1, 1, -4), V(3, 1, 0))
# 03
eq(2 * V(1, 2, -2), V(2, 4, -4)); eq(2 * V(0, 1, -2), V(0, 2, -4)); eq(dot(V(0, 1, -2), V(0, 2, 1)), 0); assert dot(V(0, 1, -2), V(0, 1, 2)) != 0 and not par(V(0, 1, -2), V(0, 1, 2))
for co in [(1, 1, -1, -3), (1, -1, 3, -1)]: plane(co, V(2, 1, 0)); dirs(co, V(-1, 2, 1))
eq(-3 * V(2, -3, 1), V(-6, 9, -3)); assert 4 * -3 == -12
for co in [(1, 1, 1, -2), (2, 1, -1, -1)]: plane(co, V(-1, 3, 0)); dirs(co, V(2, -3, 1))
# 04
a, b_ = V(1, 2, 2), V(2, -2, -1); assert dot(a, b_) == -4 and ln(a) == ln(b_) == 3; close(lineangle(a, b_), 63.6); close(angle(a, b_), 116.4); close(90 - lineangle(a, b_), 26.4)
a, b_ = V(2, 2, 1), V(2, 0, -1); eq(dot(a, b_), 3); eq(ln(a) * ln(b_), 3 * sqrt(5)); close(lineangle(a, b_), 63.4)
eq(angle(V(1, 1, 0), V(-1, 0, 1)), 120); eq(lineangle(V(1, 1, 0), V(-1, 0, 1)), 60)
# 05
eq(90 - lineangle(V(2, 1, -2), V(1, 1, 0)), 45); a, b_ = V(1, 2, 2), V(2, 1, 2); eq(dot(a, b_), 8); close(90 - lineangle(a, b_), 62.7); close(lineangle(a, b_), 27.3)
a = V(3, 4, 12); eq(ln(a), 13); close(90 - lineangle(a, V(0, 0, 1)), 67.4); close(90 - lineangle(a, V(0, 1, 0)), 17.9); from sympy import atan
close(atan(R(12, 5)) * 180 / pi, 67.4)
# 06
B, C, S = V(2, 0, 0), V(0, 2, 0), V(0, 0, sqrt(6)); plane((sqrt(6), sqrt(6), 2, -2 * sqrt(6)), B, C, S); n1 = V(sqrt(6), sqrt(6), 2); eq(ln(n1), 4); eq(lineangle(n1, V(0, 0, 1)), 60)
X = on(B, C, k); eq(X.dot(C - B), 8 * k - 4); vals = {j: float(N(atan(sqrt(6) / ln(X.subs(k, R(j, 10)))))) for j in range(11)}; assert max(vals, key=vals.get) == 5; close(vals[5] * 180 / 3.14159265, 60)
close(lineangle(V(2, -1, 2), V(1, 2, 2)), 63.6); close(atan(3 / (3 * sqrt(2))) * 180 / pi, 35.3)
A_, B, C, S = V(-1, -1, 0), V(1, -1, 0), V(1, 1, 0), V(0, 0, 1); dirs((0, -1, 1, 0), B - A_, S - A_); dirs((1, 0, 1, 0), C - B, S - B); eq(lineangle(V(0, -1, 1), V(1, 0, 1)), 60); eq(lineangle(V(1, 0, 1), V(0, 0, 1)), 45)
SB = S - B; perp = lambda w_: w_ - SB * dot(w_, SB) / dot(SB, SB); eq(angle(perp(A_ - B), perp(C - B)), 120, 'inside')
# 07
h = symbols('h', positive=True); eq(V(-2, 4, h).dot(V(2, 2, -h)), 4 - h**2); assert solve(4 - h**2) == [2]
eq(V(2, 0, h).dot(V(0, 2, h)), h**2); assert solve(h**2 - R(4, 5) * (4 + h**2)) == [4]; assert solve(h / sqrt(8 + h**2) - 1 / sqrt(2)) == [2 * sqrt(2)]
for k_ in (0, -4): eq(lineangle(V(1, 1, 0), V(k_, 1, 1)), 60)
assert set(solve(4 * (k + 1)**2 - 2 * (k**2 + 2))) == {0, -4}
# 08
A_, B, C, D, S = O, V(2, 0, 0), V(2, 2, 0), V(0, 2, 0), V(0, 0, 2); M_ = (S + B) / 2; NN = V(0, 0, 1); eq(M_, V(1, 0, 1)); CM, SD = M_ - C, D - S; eq(CM, V(-1, -2, 1)); eq(SD, V(0, 2, -2))
assert common(C + t * CM, S + s * SD, t, s) == [] and common((C + t * CM)[:, :2], (S + s * SD)[:, :2], t, s) == [{t: 2, s: -1}]; eq((S - SD)[2], 4)
eq(lineangle(CM, SD), 30); plane((0, 1, 2, -2), C, D, M_, NN); close(lineangle(V(0, 1, 2), V(0, 0, 1)), 26.6); close(atan(R(1, 2)) * 180 / pi, 26.6); assert par(NN - M_, D - C) and dot(D - C, NN - D) == 0
print('04-relations-and-angles ok')

# ---------- 05-distances
def val(co, p_): return dot(V(*co[:3]), p_) + co[3]
def pdist(co, p_): return abs(val(co, p_)) / ln(V(*co[:3]))
def foot(p_, a_, u_): return a_ + u_ * dot(p_ - a_, u_) / dot(u_, u_)
def ldist(p_, a_, u_): return simplify(ln(foot(p_, a_, u_) - p_))
def skew(a_, u_, b_, w_): return simplify(abs(dot(b_ - a_, u_.cross(w_))) / ln(u_.cross(w_)))
def vol(a_, b_, c_, d_): return abs(Matrix.vstack(b_ - a_, c_ - a_, d_ - a_).det()) / 6
# 01
P = V(3, 1, 4); co = (1, 2, 2, -4); H = V(2, -1, 2); plane(co, H); dirs(co, V(2, -1, 0), V(0, 1, -1)); eq(pdist(co, P), 3); QP = P - H - q * V(2, -1, 0); eq(QP, V(1 - 2 * q, 2 + q, 2)); eq(QP.dot(QP), 9 + 5 * q**2); eq(P - H, V(1, 2, 2))
eq(pdist((6, 2, -3, 5), V(1, 2, -2)), 3); eq(val((6, 2, -3, 5), V(1, 2, -2)), 21); eq(pdist((0, 0, 1, -2), V(0, 0, 4)), 2); eq(pdist((0, 0, 5, -10), V(0, 0, 4)), 2)
eq(pdist((2, 1, 2, -4), V(3, 4, 0)), 2); assert pdist((2, 1, 2, -4), V(3, 4, 1)) != pdist((2, 1, -2, -4), V(3, 4, 1))
assert [k_ for k_ in range(-20, 21) if pdist((1, -2, -2, 1), V(k_, 1, 1)) == 1] == [0, 6]; eq(3 + R(1, 3) * (-6 - 3), 0)
# 02
def refl(co, p_): tt = -R(val(co, p_)) / dot(V(*co[:3]), V(*co[:3])); return tt, p_ + tt * V(*co[:3]), p_ + 2 * tt * V(*co[:3])
assert refl((1, 1, 1, -3), V(4, 3, 2)) == (-2, V(2, 1, 0), V(0, -1, -2)); assert refl((2, 3, -1, 0), V(1, 5, 3)) == (-1, V(-1, 2, 4), V(-3, -1, 5))
eq(val((2, 3, -1, 0), V(1, 5, 3)), 14); eq(val((2, 3, -1, 0), V(-3, -1, 5)), -14); assert refl((1, 1, -2, -3), V(1, 2, 3))[2] == V(3, 4, -1); eq(val((1, 1, -2, -3), V(1, 2, 3)), -6)
assert refl((1, 1, 1, -3), V(0, 0, 6)) == (-1, V(-1, -1, 5), V(-2, -2, 4)); pp = V(-3, -1, 5) - V(1, 5, 3); eq(dot(pp, pp), 56); eq(pdist((2, 3, -1, 0), V(1, 5, 3)), sqrt(14))
# 03
eq(foot(V(0, 5, 2), V(0, 1, 3), V(1, 1, 0)), V(2, 3, 3)); eq(ldist(V(0, 5, 2), V(0, 1, 3), V(1, 1, 0)), 3); eq(foot(V(4, 4, -1), V(1, 2, 0), V(2, 0, 1)), V(3, 2, 1)); eq(ldist(V(4, 4, -1), V(1, 2, 0), V(2, 0, 1)), 3)
PH = V(1, 1 + t, 1 + 2 * t) - V(3, 0, 1); assert solve(PH.dot(V(0, 1, 2))) == [R(-1, 5)] and solve(PH.dot(V(1, 1, 1))) == [R(1, 3)]
eq(foot(V(1, 12, 7), O, V(4, 0, 3)), V(4, 0, 3)); eq(ln(V(4, 0, 3) - V(1, 12, 7)), 13)
# 04
assert [d_ for d_ in range(-9, 10) if R(abs(d_), 3) == 2] == [-6, 6]; eq(pdist((2, 3, 6, 9), V(R(5, 2), 0, 0)), 2); plane((2, 3, 6, -5), V(R(5, 2), 0, 0)); eq(2 * V(2, 3, 6), V(4, 6, 12))
dirs((2, 3, 6, 0), V(3, -2, 0)); eq(pdist((2, 3, 6, -5), V(0, 2, 1)), 1); eq(pdist((2, 3, 6, -5), V(3, 0, 1)), 1); eq(pdist((1, 1, 1, -7), V(1, 0, 0)), 6 / sqrt(3))
for d_ in (19, -11): eq(pdist((2, -1, 2, d_), V(-2, 0, 0)), 5)
# 05
eq(skew(V(0, 2, 0), V(1, 0, 0), V(3, 0, 3), V(0, 1, 0)), 3); eq(skew(V(1, 0, 1), V(2, -1, 0), V(2, 3, 2), V(0, 1, -1)), 3); dirs((1, 2, 2, 0), V(2, -1, 0), V(0, 1, -1)); plane((1, 2, 2, -3), V(1, 0, 1)); eq(val((1, 2, 2, -3), V(2, 3, 2)), 9); eq(ln(V(1, 3, 1)), sqrt(11))
eq(skew(O, V(3, 0, 3), V(3, 0, 0), V(0, 3, 3)), sqrt(3)); eq(skew(O, V(0, 0, 1), V(2, 0, 0), V(0, 1, 0)), 2); eq(skew(O, V(0, 0, 1), V(2, 0, 0), V(-1, 1, 0)), sqrt(2)); eq(skew(V(2, 0, 0), V(-1, 1, 0), V(0, 0, 5), V(1, 1, 0)), 5)
eq(skew(V(0, 0, 1), V(1, 0, 0), V(0, 2, 4), V(0, 1, 1)), 1 / sqrt(2)); eq(val((0, 1, -1, 1), V(0, 2, 4)), -1); plane((0, 1, -1, 1), V(0, 0, 1), V(1, 0, 1))
# 06
A_, B, C, S = O, V(4, 0, 0), V(1, 4, 0), V(R(3, 5), 1, R(22, 5)); eq(vol(on(S, C, R(3, 4)), A_, B, C) / vol(S, A_, B, C), R(1, 4)); eq(vol(on(S, C, R(1, 4)), A_, B, C) / vol(S, A_, B, C), R(3, 4))
eq(vol(on(S, A_, R(2, 3)), on(S, B, R(3, 4)), on(S, C, R(1, 2)), S) / vol(S, A_, B, C), R(1, 4))
a, b_, c = V(6, 0, 0), V(0, 6, 0), V(0, 0, 6); eq(vol(O, a, b_, c), 36); eq(ln(a - b_), 6 * sqrt(2)); eq(ln((b_ - a).cross(c - a)) / 2, 18 * sqrt(3)); eq(pdist((1, 1, 1, -6), O), 2 * sqrt(3)); assert R(3 * 14, 6) == 7
D = A_ + C - B; eq(vol(on(S, C, R(1, 2)), B, C, D) / (2 * vol(S, A_, B, C)), R(1, 4))
# 07
F = dict(SAB=(0, 2, -1, 0), SBC=(2, 0, -1, 0), SAC=(2, 2, 1, -12), ABC=(0, 0, 1, 0)); T = dict(A=V(6, 0, 0), B=O, C=V(0, 6, 0), S=V(2, 2, 4))
for name, co in F.items():
    for v_, p_ in T.items(): assert (val(co, p_) == 0) == (v_ in name), (name, v_)
eq(vol(*T.values()), 24); assert refl((1, 2, 2, -1), V(3, 3, 5))[:2] == (-2, V(1, -1, 1)); eq(pdist((1, 2, 2, -1), V(3, 3, 5)), 6); eq(V(1, 1, 4) + 2 * V(1, 0, -2), V(3, 1, 0))
# 08
A_, B, C, D, S = O, V(3, 0, 0), V(3, 3, 0), V(0, 3, 0), V(0, 0, 6); co = (2, 2, 1, -6); plane(co, S, B, D); eq(pdist(co, A_), 2); eq(pdist(co, C), 2); eq(vol(S, A_, B, D), 9); eq(ln((B - S).cross(D - S)) / 2, R(27, 2))
eq(skew(B, D - B, S, C - S), sqrt(3)); plane((1, 1, 1, -3), B, D); eq(val((1, 1, 1, -3), C), 3); eq(ldist(A_, S, B - S), 6 / sqrt(5)); close(6 / sqrt(5), 2.68, .005); plane((0, 2, 1, -6), S, C, D); eq(pdist((0, 2, 1, -6), A_), 6 / sqrt(5))
print('05-distances ok')
