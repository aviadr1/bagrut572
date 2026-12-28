"""uv run --with sympy --with numpy python scripts/verify/mock-exams.py
Each question is solved again from its text: coordinates, intersections, root finding, brute-force sums and numeric integrals.
Where the written solution uses a shortcut (a formula, similarity, symmetry), this script uses another route."""
import sys
from sympy import *
from exam_common import load, check, Open, Choice
x, y, t, k, s, T, m = symbols('x y t k s T m', real=True)
p_ = symbols('p', positive=True)
Q, I_ = Rational, I
pt = lambda *c: Matrix(c)
def close(a, b, d=1e-9): return abs(complex(N(a, 20)) - complex(N(b, 20))) <= d
def ang(u, v): return acos(Abs(u.dot(v)) / (u.norm() * v.norm())) * 180 / pi          # between lines
def line_plane(u, nrm): return 90 - ang(u, nrm)
def tri(*P):
    """area from side lengths (Heron)"""
    a, b, c = [(P[i] - P[(i + 1) % 3]).norm() for i in range(3)]; h = (a + b + c) / 2
    return sqrt(h * (h - a) * (h - b) * (h - c))
def shoelace(P):
    P = [(re(z), im(z)) for z in P] if not isinstance(P[0], (tuple, Matrix)) else P
    return Abs(sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P)))) / 2
def vol(A, B, C, D): return Abs(Matrix.hstack(B - A, C - A, D - A).det()) / 6
def area(f, a, b):
    """numeric area between a graph and the x axis"""
    return Integral(Abs(f), (x, a, b)).evalf(20)
def signs(f, pts): return [int(sign(N(f.subs(x, v)))) for v in pts]
def count_roots(f, a, b, step=Q(1, 97)):
    """sign changes of f on a grid"""
    g, c, prev, v = lambdify(x, f, 'math'), 0, None, float(a)
    while v < b:
        z = g(v); c += prev is not None and prev * z < 0; prev = z; v += float(step)
    return c
def sample(curve, loc, to_mid, xs):
    """points of `curve` mapped by to_mid lie on `loc`"""
    ok = []
    for v in xs:
        for yy in solve(curve.subs(x, v), y):
            if yy.is_real:
                X, Y = to_mid(v, yy); ok.append(close(loc.subs({x: X, y: Y}), 0))
    return len(ok) >= 4 and all(ok)
def tangent(curve, P):
    """tangent line expression from implicit differentiation"""
    sub = {x: P[0], y: P[1]}
    return diff(curve, x).subs(sub) * (x - P[0]) + diff(curve, y).subs(sub) * (y - P[1])
def roots_of(w, n): return [Abs(w) ** Q(1, n) * exp(I_ * (arg(w) + 2 * pi * j) / n) for j in range(n)]
E = {}

# ---- exam 1
ell = x**2 / 25 + y**2 / 9 - 1
f2 = max(solve(sqrt((0 - s)**2 + 9) * 2 - 10, s)); F1, F2 = pt(-f2, 0), pt(f2, 0)      # (0,3) is on the ellipse, sum of distances 10
Y = max(solve(ell.subs(x, f2), y)); A, B = pt(f2, Y), pt(f2, -Y)
par = y**2 - 16 * x; pf = Q(16, 4)                                                    # y^2 = 4cx, focus c
P = pt(f2, sqrt(16 * f2)); tan1 = tangent(par, P)
E['mock-1-q1'] = [f2, (A - B).norm(), (F1 - A).norm() + (A - B).norm() + (B - F1).norm(),
  Open([sample(ell, (x - 2)**2 / Q(25, 4) + y**2 / Q(9, 4) - 1, lambda a, b: ((a + f2) / 2, b / 2), [-4, -1, 0, 3])]),
  solve(tan1.subs(y, 0), x)[0] if pf == f2 else None]
A, B, C = pt(1, 0, 2), pt(3, 1, 0), pt(2, 3, 1); nr = (B - A).cross(C - A)
S1 = [A + v * nr for v in solve((s * nr.dot(nr))**2 - 900, s)]; S1 = [v for v in S1 if v[0] > 0]; assert len(S1) == 1; S1 = S1[0]
d2 = ((S1 + t * (A - S1)) - (B + s * (C - B))); d2 = d2.dot(d2); mn = solve([diff(d2, t), diff(d2, s)], [t, s])
E['mock-1-q2'] = [Open([v[0] + v[2] - 3 == 0 for v in (A, B, C)]), tri(A, B, C), S1[2] if vol(A, B, C, S1) == 5 else None, line_plane(S1 - B, nr), sqrt(d2.subs(mn))]
a1, a2 = 1 + sqrt(3) * I_, 4 * I_; q = radsimp(a2 / a1); an = lambda j: expand(a1 * q**(j - 1))
fr = next(j for j in range(1, 30) if im(an(j)) == 0)
E['mock-1-q3'] = [q, an(fr), next(j for j in range(1, 20) if simplify(shoelace([Integer(0), an(j), an(j + 1)]) - 2048) == 0),
  nsimplify(sum(1 / Abs(N(an(j), 30)) for j in range(1, 90)), rational=True, tolerance=1e-15),
  shoelace([N(z, 25) for z in roots_of(simplify(an(5)), 5)])]
qa = max(solve(40 * s**2 - Q(576, 10), s)); fa, fb = 40 * qa**t, 200 * Q(9, 10)**t
E['mock-1-q4'] = [100 * (qa - 1), nsolve(fa - 80, 4, prec=30), nsolve(fa - fb, 5, prec=30), diff(fa, t).subs(t, 2), nsolve(diff(fa + fb, t), 4, prec=30)]
assert all((fa + fb).subs(t, v) > (fa + fb).subs(t, E['mock-1-q4'][4]) for v in (0, 3, 3.6, 3.8, 5, 9))
g = 4 * exp(x) / (exp(x) + 1)**2
E['mock-1-q5'] = [Open([simplify(g.subs(x, -x) - g) == 0]), 4 if close(max(N(g.subs(x, v * .05)) for v in range(-99, 99)), 1) else None,
  Choice([False, False, limit(g, x, oo) == 0 and limit(g, x, -oo) == 0, limit(g, x, oo) != 0]), nsolve(g - Q(1, 2), 1.7, prec=30), area(g, 0, log(3))]

# ---- exam 2
par = y**2 - 12 * x; F, A = pt(3, 0), pt(3, 6); tl = tangent(par, A); Tt = pt(0, solve(tl.subs(x, 0), y)[0])
foot = solve([tl, Matrix([diff(tl, y), -diff(tl, x)]).dot(pt(x, y) - F)], [x, y]); foot = pt(foot[x], foot[y])
E['mock-2-q1'] = [Tt[1], (foot - F).dot(foot - F), Open([foot == Tt]), shoelace([tuple(A), tuple(F), tuple(Tt)]),
  Open([sample(par, y**2 - 6 * x + 9, lambda a, b: ((a + 3) / 2, b / 2), [1, 3, 5, 12])])]
h = tan(40 * pi / 180); A, B, C = pt(0, 0, 0), pt(1, 0, 0), pt(Q(1, 2), sqrt(3) / 2, 0); up = pt(0, 0, h); A_, B_, C_ = A + up, B + up, C + up
E['mock-2-q2'] = [Open([close(line_plane(B_ - A, pt(0, 0, 1)), 40), close((B_ - A).norm(), 1 / cos(40 * pi / 180)), close(N(h), .839, 1e-3), close(N(1 / cos(40 * pi / 180)), 1.305, 1e-3)]),
  line_plane(B_ - A, (C - A).cross(up)), ang((B_ - A).cross(C_ - A), pt(0, 0, 1)), (500 / (tri(A, B, C) * h))**Q(1, 3)]
circ = expand(((x - 4)**2 + y**2) - 4 * ((x - 1)**2 + y**2)); R1 = max(solve(circ.subs(y, 0), x)); w4 = [N(z, 25) for z in roots_of(-8 + 8 * sqrt(3) * I_, 4)]
w = [z for z in w4 if re(z) > 0 and im(z) > 0]; assert len(w) == 1; w = w[0]
assert all(simplify(circ.subs({x: R1 * cos(v), y: R1 * sin(v)})) == 0 for v in (1, 2, 3)) and all(close(circ.subs({x: re(z), y: im(z)}), 0) and close(z**4, -8 + 8 * sqrt(3) * I_) for z in w4)
E['mock-2-q3'] = [R1, w, shoelace(w4), next(j for j in range(1, 40) if abs(im(w**j)) < 1e-9 and re(w**j) < 0), shoelace([z * (1 + I_) for z in w4])]
d = (x**2 - 4) * exp(-x); f = -(x**2 + 2 * x - 2) * exp(-x); cr = solve(d, x); d2 = [v for v in solve(diff(d, x), x)]
E['mock-2-q4'] = [next(v for v in cr if diff(d, x).subs(x, v) < 0), Open([simplify(diff(f, x) - d) == 0, limit(f, x, oo) == 0]), area(d, -2, 2), count_roots(f - 1, -6, 30), max(d2, key=N)]
assert signs(diff(d, x), [-2, 0, 5]) == [1, -1, 1] or signs(diff(d, x), [-2, 0, 5]) == [-1, 1, -1]
a = symbols('a', real=True); u = symbols('u', real=True)
F_ = lambda v: x * (log(x) - v)**2
ca = [v for v in (Q(j, 2) for j in range(-8, 13)) if simplify(diff(F_(v), x).subs(x, exp(2))) == 0 and N(diff(F_(v), x, 2).subs(x, exp(2))) > 0]; assert len(ca) == 1
f = F_(ca[0]); g_ = f.subs(x, exp(u)); cu = solve(diff(g_, u), u); mx = next(v for v in cu if N(diff(f, x, 2).subs(x, exp(v))) < 0)
cnt = lambda c: count_roots(f - c, 1e-6, 40, Q(1, 997))
E['mock-2-q5'] = [ca[0], f.subs(x, exp(mx)), nsolve(diff(f, x, 2), 2.5, prec=30),
  Choice([cnt(5) == 3, cnt(1) == cnt(Q(39, 10)) == cnt(Q(1, 20)) == 3 and cnt(5) == 1, False, cnt(-1) == 3]), area(diff(f, x), 1, exp(1)),
  Open([limit(f, x, 0, '+') == 0, limit(f, x, oo) == oo, close(f.subs(x, exp(1)), exp(1)), N(diff(f, x, 2).subs(x, 2)) < 0, N(diff(f, x, 2).subs(x, 3)) > 0])]

# ---- exam 3
hyp = x**2 / 9 - y**2 / 16 - 1; f3 = sqrt(9 + 16)
hy = max(solve(hyp.subs(x, 6), y)); assert close(sqrt((6 + f3)**2 + hy**2) - sqrt((6 - f3)**2 + hy**2), 6)
F = pt(f3, 0); as1 = y - Q(4, 3) * x; assert limit(sqrt(16 * (x**2 / 9 - 1)) - Q(4, 3) * x, x, oo) == 0
dd = (x - 5)**2 + y**2; X1 = solve(diff(dd.subs(y, Q(4, 3) * x), x), x)[0]; T1 = pt(X1, Q(4, 3) * X1); T2 = pt(X1, -T1[1])
E['mock-3-q1'] = [f3, (T1 - F).norm(), T1[0], shoelace([(0, 0), tuple(T1), tuple(F), tuple(T2)]),
  Open([sample(hyp, x**2 / Q(9, 4) - y**2 / 4 - 1, lambda a, b: (a / 2, b / 2), [-5, 4, 7])])]
A, B, C, D, S = pt(0, 0, 0), pt(4, 0, 0), pt(4, 3, 0), pt(0, 3, 0), pt(0, 0, 6); M = (S + C) / 2; Nn = S + k * (B - S); np_ = (B - S).cross(D - S)
E['mock-3-q2'] = [Open([M == (B + D + S) / 2]), solve((Nn - A).dot(B - S), k)[0], ang(M - A, D - S), vol(A, B, C, S) + vol(A, C, D, S), Abs((A - S).dot(np_)) / np_.norm()]
q = (1 + I_) / 2; an = lambda j: expand(16 * q**(j - 1)); O = Integer(0); far = [N(16 * q**j, 30) for j in range(0, 260)]
tris = lambda j: [Abs(z) for z in (an(j), an(j + 1), an(j + 1) - an(j))]
E['mock-3-q3'] = [an(5), Open([simplify(tris(1)[1] - tris(1)[2]) == 0, simplify(tris(1)[1]**2 + tris(1)[2]**2 - tris(1)[0]**2) == 0] + [close(tris(j)[i] / tris(1)[i], tris(j)[0] / tris(1)[0]) for j in range(2, 7) for i in (1, 2)]),
  sum(shoelace([O, far[j], far[j + 1]]) for j in range(250)), sum(Abs(far[j + 1] - far[j]) for j in range(250)), next(j + 1 for j, z in enumerate(far) if Abs(z) < 0.01)]
qa = nsolve(s**4 - Q(8, 10), .95, prec=30); qb = nsolve(s**20 - Q(1, 2), .96, prec=30); fa, fb = 500 * qa**t, 300 * qb**t; eq = nsolve(fa - fb, 24, prec=30)
E['mock-3-q4'] = [100 * (1 - qa), nsolve(fa - 250, 12, prec=30), nsolve(fa - 100, 28, prec=30), eq, (diff(fa, t) / diff(fb, t)).subs(t, eq)]
av = solve((4 + s) - 3 * (4 - s), s)[0]; f = log((x + av) / (x - av)); R_ = (x + av) / (x - av); defd = lambda v: v != 2 and N(R_.subs(x, v)) > 0
G = (x + 2) * log(x + 2) - (x - 2) * log(x - 2); pts = [Q(j, 3) for j in range(-15, 16)]
E['mock-3-q5'] = [av, Choice([all(defd(v) == c(v) for v in pts) for c in (lambda v: v < -2 or v > 2, lambda v: -2 < v < 2, lambda v: v > 2, lambda v: abs(v) != 2)]),
  Open([all(close((f + f.subs(x, -x)).subs(x, v), 0) for v in (3, 5, -7)), all(N(diff(f, x).subs(x, v)) < 0 for v in (-9, -3, -2.1, 2.1, 3, 50)), simplify(diff(f, x) + 4 / (x**2 - 4)) == 0]),
  diff(f, x).subs(x, 4), area(f, 3, 4) if close(diff(G, x).subs(x, 3.3), f.subs(x, 3.3)) else None, limit(R_, x, oo) if limit(R_, x, oo) == limit(R_, x, -oo) else None]

# ---- exam 4
loc = expand((x + 4)**2 + y**2 - 9 * ((x - 4)**2 + y**2)); xs = solve(loc.subs(y, 0), x); rad = (max(xs) - min(xs)) / 2; assert sum(xs) / 2 == 5 and close(loc.subs({x: 5, y: rad}), 0)
sl = symbols('sl', positive=True); quad = Poly(expand((x - 5)**2 + (sl * x)**2 - rad**2), x); sl0 = solve(quad.discriminant(), sl)[0]; X = solve(((x - 5)**2 + (sl0 * x)**2 - rad**2), x)[0]; Tt = pt(X, sl0 * X)
lc = []
for r_ in (Q(1, 2), 2, 5, 11):                                   # circles tangent to x=-2 (radius r_) at centre distance r_+3 from (5,0)
    for z in solve((r_ - 2 - 5)**2 + y**2 - (r_ + 3)**2, y): lc.append(z.is_real and simplify(z**2 - 20 * (r_ - 2)) == 0)
b0 = symbols('b0'); b0 = solve(Poly((Tt[1] / Tt[0] * x + b0)**2 - 20 * x, x).discriminant(), b0)[0]     # parallel line that touches y^2=20x
E['mock-4-q1'] = [rad, Tt.norm(), Tt[0], Open(lc + [len(lc) >= 5]), Abs(b0) / sqrt(1 + (Tt[1] / Tt[0])**2)]
nr = pt(2, -1, 2); pl = lambda P: nr.dot(P) - 6; A = pt(5, 0, 7); H = A + solve(pl(A + s * nr), s)[0] * nr; dr = pt(-1, 1, 0); B = A + solve(pl(A + s * dr), s)[0] * dr
c1, c2, c3 = symbols('c1 c2 c3', real=True); C = pt(c1, c2, c3)
sol = [z for z in solve([pl(C), (C - H).dot(B - H), Matrix.hstack(H - A, B - A, C - A).det()**2 - (36 * 6)**2], [c1, c2, c3], dict=True) if z[c1] > 0]; assert len(sol) == 1; C = C.subs(sol[0])
E['mock-4-q2'] = [(A - H).norm(), H[2], line_plane(dr, nr), C[0], ang((B - A).cross(C - A), nr)]
w6 = [2 * (cos(pi * j / 6) + I_ * sin(pi * j / 6)) for j in (1, 3, 5, 7, 9, 11)]; assert all(expand(z**6) == -64 for z in w6)
E['mock-4-q3'] = [w6[0], simplify(sum(w6)) if all(close(w6[j + 1] / w6[j], w6[1] / w6[0]) for j in range(5)) else None, simplify(sum(w6[:3])), shoelace(w6), sum(expand(w6[0]**j) for j in (3, 6, 9, 12))]
F_ = lambda v: (x + v)**2 * exp(-x); ca = [v for v in range(-6, 7) if diff(F_(v), x).subs(x, 0) == 0 and diff(F_(v), x, 2).subs(x, 0) < 0]; assert ca == [2]
f = F_(2); cnt = lambda c: count_roots(f - c, -6, 40); G = -(x**2 + 6 * x + 10) * exp(-x)
E['mock-4-q4'] = [2, max(solve(simplify(diff(f, x, 2) * exp(x)), x)), Choice([cnt(1) == cnt(3.9) == cnt(.1) == 3, cnt(5) == 3, False, cnt(1) == 3 and cnt(5) == 3]),
  area(f, -2, 0) if simplify(diff(G, x) - f) == 0 else None, Choice([f.subs(x, -2) > 0, f.subs(x, -3) <= 0, f.subs(x, -2) == 0 and all(f.subs(x, v) > 0 for v in (-9, -3, -1, 0, 4)), f.subs(x, -1) <= 0])]
xm = nsolve(diff(x / log(x), x), 2.6, prec=30); av = 2 * exp(1) / (xm / log(xm)); f = 2 * x / log(x); inf = nsolve(diff(f, x, 2), 7, prec=30); assert all(N(f.subs(x, v)) > N(f.subs(x, xm)) for v in (1.5, 2.5, 3, 9))
E['mock-4-q5'] = [Choice([False, False, False, True]), av, inf, count_roots(f - 10, 1.001, 200) + count_roots(f - 10, .001, .999), f.subs(x, inf) - inf * diff(f, x).subs(x, inf), area(1 / f, 1, exp(1))]

# ---- exam 5
ci = (x - 4)**2 + (y - 3)**2 - 25; A = pt(max(solve(ci.subs(y, 0), x)), 0); B = pt(0, max(solve(ci.subs(x, 0), y))); to = tangent(ci, (0, 0))
aa, bb = A[0], B[1]; c5 = symbols('c5', positive=True); foc = solve(2 * sqrt(c5**2 + bb**2) - 2 * aa, c5)[0]
E['mock-5-q1'] = [Open([(A - B).norm() == 10, ci.subs(x, 0).subs(y, 0) == 0]), solve(to.subs(x, 1), y)[0], foc, max(solve((x**2 / aa**2 + y**2 / bb**2 - 1).subs(y, Q(3, 4) * x), x)),
  Open([sample(ci, (x - 2)**2 + (y - Q(3, 2))**2 - Q(25, 4), lambda a, b: (a / 2, b / 2), [-1, 1, 4, 8])])]
hh = symbols('hh', positive=True); A, B, C, D = pt(-4, -3, 0), pt(4, -3, 0), pt(4, 3, 0), pt(-4, 3, 0); hz = solve(16 + 9 + hh**2 - 169, hh)[0]; S = pt(0, 0, hz); zz = pt(0, 0, 1)
cross3 = lambda v: (B - pt(0, 0, v)).cross(C - pt(0, 0, v)); half = ang((B - S).cross(C - S), zz) / 2
E['mock-5-q2'] = [vol(A, B, C, S) + vol(A, C, D, S), line_plane(S - A, zz), half * 2, line_plane((S + C) / 2 - A, zz), 48 * nsolve(ang(cross3(s), zz) - half, 3, prec=30) / 3]
qs = [v for v in solve(4 * symbols('Z')**2 + 16) if im(4 * v) > 0]; q = qs[0]; an = lambda j: 4 * q**(j - 1); odd = 0; nn = 0
while odd != 820 and nn < 50: nn += 1; odd += an(2 * nn - 1)
E['mock-5-q3'] = [q, Open([all(im(an(j)) == 0 for j in range(1, 20, 2)), all(re(an(j)) == 0 for j in range(2, 20, 2))]), shoelace([an(j) for j in range(1, 5)]), sum(an(j) for j in range(1, 9)), nn]
sv, car = 20000 * Q(105, 100)**t, 90000 * Q(88, 100)**t; eq = nsolve(log(sv / car), 8, prec=30)
E['mock-5-q4'] = [100 * (1 - car.subs(t, 3) / 90000), eq, car.subs(t, eq), diff(car, t).subs(t, 0), 100 * (nsolve(20000 * s**6 - car.subs(t, 6), 1.1, prec=30) - 1)]
hx = exp(2 * x) - 4 * exp(x) + 5; f = log(hx); xm = nsolve(diff(f, x), .7, prec=30)
E['mock-5-q5'] = [hx.subs(x, -oo) if limit(f, x, -oo) == log(5) else None, Open([expand(hx - (exp(x) - 2)**2 - 1) == 0]), xm, count_roots(f - 2, -40, 20), area(diff(f, x), 0, log(2)), area(hx, 0, log(2))]

# ---- exam 6
par6 = y**2 - 16 * x; F6 = pt(4, 0); A6 = pt(4, max(solve(par6.subs(x, 4), y))); tl6 = tangent(par6, A6)
ell6 = (x - 2)**2 / 25 + y**2 / 21 - 1; y_int6 = [v for v in solve(ell6.subs(x, 0), y)]
E['mock-6-q1'] = [-Q(16, 4), solve(tl6.subs(y, 0), x)[0], (A6 - F6).norm(),
  Open([all(close(sqrt((2 + 5 * cos(v) - 4)**2 + 21 * sin(v)**2) + sqrt((2 + 5 * cos(v))**2 + 21 * sin(v)**2), 10) for v in (0, 0.7, 1.8, 3.1))]),
  max(y_int6) - min(y_int6)]
A, B, C, D = pt(0, 0, 0), pt(6, 0, 0), pt(6, 6, 0), pt(0, 6, 0); hs = symbols('hs', positive=True)
hv = solve((pt(3, 3, hs) - A).dot(pt(3, 3, hs) - A) - 34, hs)[0]; S6 = pt(3, 3, hv); n6 = (C - B).cross(S6 - B); M6 = (S6 + C) / 2
kv = solve(vol(A, B, D, pt(3, 3, s)) - Q(3, 8) * (36 * hv / 3), s); kv = [v for v in kv if v > 0][0]
E['mock-6-q2'] = [hv, Open([n6.dot(P - B) == 0 for P in (B, C, S6)] + [4 * P[0] + 3 * P[2] - 24 == 0 for P in (B, C, S6)]),
  Abs((A - B).dot(n6)) / n6.norm(), line_plane(M6 - A, pt(0, 0, 1)), kv]
r4 = roots_of(-16, 4); q6 = [z for z in r4 if re(N(z)) > 0 and im(N(z)) > 0][0]; an6 = lambda j: expand(2 * q6**(j - 1))
E['mock-6-q3'] = [q6, shoelace([N(z, 25) for z in r4]), next(j for j in range(2, 30) if abs(im(N(an6(j), 25))) < 1e-12 and re(N(an6(j), 25)) > 0),
  shoelace([N(an6(j), 25) for j in (1, 3, 5, 7)]), sum(expand(an6(2 * j - 1)) for j in range(1, 6))]
F6_ = lambda v: (exp(2 * x) + v) / (exp(x) + 1); a6 = solve(diff(F6_(s), x).subs(x, 0), s)[0]; f6 = F6_(a6)
cnt6 = lambda c: count_roots(f6 - c, -20, 10)
E['mock-6-q4'] = [a6, limit(f6, x, -oo), f6.subs(x, 0),
  Choice([cnt6(4) == 2, cnt6(2.5) == 2 and cnt6(3.5) == 1 and cnt6(1.5) == 0, cnt6(1) == 2, cnt6(3) == 2]),
  area(3 - f6, 0, log(3))]
f6b = log(x**2 + 3) - x / 2; cr6 = solve(diff(f6b, x), x); xmin6 = [v for v in cr6 if diff(f6b, x, 2).subs(x, v) > 0][0]
infl6 = [v for v in solve(diff(f6b, x, 2), x) if v > 0][0]
E['mock-6-q5'] = [Open([all(v**2 + 3 > 0 for v in (-10, 0, 10))]), xmin6, area(diff(f6b, x), 1, 3), infl6,
  Choice([all((N(diff(f6b, x).subs(x, v)) > 0) == (1 < v < 3) for v in (-2, 0, 1.5, 2, 2.9, 4)), False, False, False])]

# ---- exam 7
b2_7 = solve(Q(9, 25) + Q(32, 10)**2 / s - 1, s)[0]
ell7 = x**2 / 25 + y**2 / b2_7 - 1; c7 = sqrt(25 - b2_7); r7 = Abs(4 * 5) / sqrt(16 + 9)
E['mock-7-q1'] = [b2_7, 2 * c7, Open([sample(ell7, (x - Q(3, 2))**2 / Q(25, 4) + y**2 / 4 - 1, lambda a, b: ((a + c7) / 2, b / 2), [-4, -1, 0, 3])]),
  r7, 2 * (sqrt(25 - r7**2) * r7 / 2)]
A7, B7, C7, D7 = pt(0, 0, 0), pt(4, 0, 0), pt(4, 6, 0), pt(0, 6, 0)
Bp7, Cp7 = pt(4, 0, 3), pt(4, 6, 3); M7 = (Bp7 + Cp7) / 2; n7 = (Bp7 - A7).cross(D7 - A7)
E['mock-7-q2'] = [Open([M7 == B7 + (D7 - A7) / 2 + pt(0, 0, 3)]),
  Open([n7.dot(P - A7) == 0 for P in (A7, Bp7, D7)] + [3 * P[0] - 4 * P[2] == 0 for P in (A7, Bp7, D7)]),
  Open([n7.dot(M7 - A7) == 0]), Abs((B7 - A7).dot(n7)) / n7.norm(), line_plane(C7 - A7, n7)]
a1_7 = 4 * (cos(pi / 4) + I_ * sin(pi / 4)); r3_7 = roots_of(Q(1, 8), 3)
q7 = [z for z in r3_7 if 0 < arg(N(z)) < pi][0]
E['mock-7-q3'] = [Open([re(a1_7) * re(1 / a1_7) + im(a1_7) * im(1 / a1_7) == 0]),
  shoelace([N(z, 25) for z in (a1_7, 1 / a1_7, -a1_7, -1 / a1_7)]), q7,
  nsimplify(sum(Abs(N(a1_7 * q7**(j - 1), 30)) for j in range(1, 120)), rational=True, tolerance=1e-12),
  sum(shoelace([Integer(0), N(a1_7 * q7**(j - 1), 25), N(a1_7 * q7**j, 25)]) for j in range(1, 120))]
f7a = x**2 * (log(x) - 1); xm7 = solve(diff(f7a, x), x)[0]; g7a = 1 / f7a
E['mock-7-q4'] = [Choice([True, False, False, False]), xm7, [v for v in solve(f7a, x) if v > 0][0],
  g7a.subs(x, xm7), nsolve(integrate(diff(f7a, x), (x, xm7, s)) - exp(1) / 2, 2.7, prec=30)]
f7b = exp(2 * x) - 5 * exp(x) + 2 * x; cr7 = solve(diff(f7b, x), x)
mx7 = [v for v in cr7 if diff(f7b, x, 2).subs(x, v) < 0][0]
E['mock-7-q5'] = [Choice([True, False, False, False]), mx7, solve(diff(f7b, x, 2), x)[0],
  area(diff(f7b, x), min(cr7, key=N), max(cr7, key=N)),
  Choice([False, all((N(diff(f7b, x).subs(x, v)) > 0) == (v < -log(2) or v > log(2)) for v in (-2, -1, 0, 0.5, 1, 2)), False, False])]
for i, w in E.items():
    assert None not in w, f'{i}: a consistency condition failed at part {w.index(None) + 1}'
exams = load('src/data/mock-exams.ts', 'MOCK_EXAMS')
sys.exit(not check([q for e in exams for q in e['questions']], E))
