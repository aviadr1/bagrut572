"""uv run --with sympy --with numpy python scripts/verify/drills/analytic.py
Points are found by sympy from the definitions (distances, common solutions); tangents by a double root, not by the slope formulas."""
import sympy as sp
from sympy import Rational as Q, sqrt, Eq, Abs, Point, Line, Segment, Polygon
from common import run
A = {}
x, y, t, k = sp.symbols("x y t k", real=True); m = sp.symbols("m", real=True)
P = lambda a, b: Point(sp.nsimplify(a), sp.nsimplify(b)); O = P(0, 0)
one = lambda s: (list(s)[0] if len(list(s)) == 1 else (_ for _ in ()).throw(AssertionError(s)))
D = lambda a, b: a.distance(b)
def solve(e, v=x, c=lambda s: True): return sorted({sp.nsimplify(s) if s.is_Rational else sp.simplify(s) for s in sp.solve(e, v) if s.is_real and c(s)}, key=float)
same = lambda a, b: abs(float(sp.N(a - b))) < 1e-9
def slope_touch(curve, p):
    """Slopes of the lines through p that meet the curve in a double point (curve is quadratic in x,y)."""
    e = sp.expand(curve.subs(y, p.y + m * (x - p.x))); return solve(sp.discriminant(e, x), m)
def tangent(curve, p):
    s = one(slope_touch(curve, p)); return s
def foot(p, a, b): return Line(a, b).projection(p)
def circ(cx, cy, r2): return (x - cx) ** 2 + (y - cy) ** 2 - r2
area = lambda *p: Abs(Polygon(*p).area)
par = lambda p2: y**2 - p2 * x   # y^2 = p2 x
yi = lambda s, p: p.y - s * p.x; xi = lambda s, p: p.x - p.y / s
# line and circle
A["d01"] = Line(P(0, -3), P(5, 0)).perpendicular_line(O).slope; A["d02"] = foot(P(7, 1), O, P(1, 3)).x; A["d03"] = D(P(4, -1), P(1, 5))
A["d04"] = Line(P(-1, 2), P(3, 10)).perpendicular_line(P(9, 4)).slope
a, b, c = P(0, 5), P(2, -3), P(6, 3); Md = b.midpoint(c)
def med(*pts): return [Line(*q).contains(Md) and Line(*q).contains(a) for q in pts]
A["d05"] = med((a, foot(a, b, c)), (a, Md), (a.midpoint(b), a.midpoint(c)), (Md, Md + (c - b).rotate(sp.pi / 2))); A["d06"] = Line(a, Md).slope
A["d07"] = Line(P(0, 0), P(1, 2)).perpendicular_line(O).slope
ns = solve(sp.discriminant(sp.expand(circ(3, 0, 20).subs(y, 7 * x + k)), x), k); A["d08"] = sp.simplify((ns[1] - ns[0]) / sqrt(50)); A["d09"] = one(solve(sp.discriminant(sp.expand(circ(0, 0, 18).subs(y, x + k)), x), k, lambda s: s > 0))
def touches(l, cen, R): return same(l.distance(cen), R)
p = P(5, 8); cen = P(2, 1); T = [touches(Line(p, p + P(0, 1)), cen, 3), touches(Line(p, p + P(1, 0)), cen, 3), touches(Line(P(2, 0), P(2, 1)), cen, 3)]; A["d10"] = T + [len(slope_touch(circ(2, 1, 9), p)) == 2 or not any(T)]; assert len(slope_touch(circ(2, 1, 9), p)) == 1
A["d11"] = area(P(13, 0), P(Q(25, 13), Q(60, 13)), O, P(Q(25, 13), -Q(60, 13))); assert D(P(13, 0), P(Q(25, 13), Q(60, 13))) == 12 and D(O, P(Q(25, 13), Q(60, 13))) == 5
A["d12"] = one(slope_touch(circ(0, 0, 9), P(3, 9)))
def common_pts(c1, c2): return [s for s in sp.solve([c1, c2], [x, y]) if all(v.is_real for v in s)]
rr = [r for r in range(1, 40) if len(common_pts(circ(0, 0, 169), circ(3, 4, r * r))) == 1]; assert rr == [8, 18]; A["d13"] = min(rr); S = {r for r in rr}; R_, d_ = 13, 5
A["d14"] = [S == {R_ - d_}, S == {R_ + d_, d_ - R_}, S == {d_}, S == {R_ - d_, R_ + d_}]; A["d15"] = one(common_pts(circ(0, 0, 225), circ(-3, 4, 100)))[0]
A["d16"] = one(solve(sp.expand(t**2 + (t + 2)**2 - (t - 6)**2 - (t + 2)**2), t)); p = P(6, 8); A["d17"] = yi(tangent(circ(0, 0, 100), p), p)
b1, cn = P(3, 1), None; cn = P(1, 2); o2 = P(3, 1); o3 = P(2, 4)  # on circle centre (1,2), r^2=5
l1, l2 = Line(o2, o2 + (o2 - cn).rotate(sp.pi / 2)), Line(o3, o3 + (o3 - cn).rotate(sp.pi / 2)); Tt = l1.intersection(l2)[0]
A["d18"] = [Line(o2, o3).contains(Tt), Line(cn, o2).contains(Tt), Segment(o2, o3).perpendicular_bisector().contains(Tt), Line(cn, o3).contains(Tt)]
A["d19"] = one(solve(circ(5, -2, 29).subs(y, 0), x, lambda s: s != 0)); A["d20"] = tangent(circ(5, -2, 29), O)
s1, s2_ = tangent(circ(4, 3, 25), O), tangent(circ(4, 3, 25), P(8, 0)); A["d21"] = s1 * one(solve(s1 * x - s2_ * (x - 8)))
A["d22"] = one(solve(sp.discriminant(sp.expand(circ(t, 0, t**2).subs(y, (4 * x + 6) / 3)), x), t, lambda s: s > 0)); A["d23"] = one(common_pts(circ(5, 0, 25), 3 * x - 4 * y + 10))[0]
xx = one(solve(circ(0, 9, 169).subs(y, 4), x, lambda s: s > 0)); A["d24"] = xx  # line y=0, centres (0,9) and (xx,4)
r = sp.symbols("r", positive=True); A["d25"] = one({s[r] for s in sp.solve([(3 - r)**2 + k**2 - r**2, (9 - r)**2 + k**2 - r**2], [r, k], dict=True)}); A["d26"] = one(solve(25 + t**2 - 169, t, lambda s: s > 0))
cen = P(5, 7); assert touches(Line(O, P(0, 1)), cen, 5); f = circ(5, 7, 25); sl = one(slope_touch(f, P(0, -5))); bx = one(solve(f.subs(y, sl * x - 5))); A["d27"] = sp.simplify(D(P(0, -5), Point(bx, sl * bx - 5)))
# parabola
A["d28"] = tangent(par(36), P(1, 6)); p = P(9, 12); A["d29"] = yi(tangent(par(16), p), p); p = P(3, 6); A["d30"] = xi(-1 / tangent(par(12), p), p)
A["d31"] = D(Point(4, sqrt(80)), P(5, 0))
cs = []
for x0, p2 in ((9, 16), (2, 8), (1, 4), (25, 4)):
    p = Point(x0, sqrt(p2 * x0)); T = Point(xi(tangent(par(p2), p), p), 0); F = Point(Q(p2, 4), 0); f1, f2, f3 = D(F, T), D(F, p), D(p, T); cs.append((same(f3**2 + f2**2, f1**2), same(f1, f2), same(f1, f2) and same(f2, f3), same(f3, f2)))
A["d32"] = [all(c_) for c_ in zip(*cs)]
p = P(8, 8); A["d33"] = area(P(2, 0), p, Point(xi(tangent(par(8), p), p), 0)); A["d34"] = D(Point(7, sqrt(56)), P(2, 0))
A["d35"] = one(solve(circ(5, 4, 25).subs(y, 0), x, lambda s: s != 2)); s = solve(circ(6, 8, 100).subs(y, 0)); A["d36"] = s[1] - s[0]
q = one(solve((1 + t**2) - (2 * t)**2, t, lambda s: s > 0)); A["d37"] = q; A["d38"] = one(solve((x / sqrt(3))**2 - 4 * x, x, lambda s: s != 0))
a, b = P(9, 6), P(9, -6); T = Point(xi(tangent(par(4), a), a), 0); assert xi(tangent(par(4), b), b) == T.x; A["d39"] = area(T, a, b)
sa = tangent(par(12), P(12, 12)); A["d40"] = one([v for v in range(-20, 0) if tangent(par(12), Point(Q(v * v, 12), v)) * sa == -1])
def tmeet(p2, y1, y2):
    p, q = Point(Q(y1**2) / p2, y1), Point(Q(y2**2) / p2, y2); s, u = tangent(par(p2), p), tangent(par(p2), q); return one(solve(s * (x - p.x) + p.y - u * (x - q.x) - q.y))
v = [tmeet(12, 12, -3), tmeet(12, 6, -6), tmeet(12, 4, -9)]; A["d41"] = [False, all(z == -3 for z in v), all(z == 0 for z in v), all(z == 3 for z in v)]; A["d42"] = tmeet(8, 8, 4)
A["d43"] = one([s for s in range(1, 30) if same(area(O, P(s, 0), Point(Q(s, 2), s * sqrt(3) / 2)), 9 * sqrt(3))])
def fpt(p):
    pt = Point(1, sqrt(2 * p)); T = Point(xi(tangent(par(2 * p), pt), pt), 0); F = Point(Q(p, 2), 0); return same(D(F, pt), D(F, T)) and same(D(F, T), D(pt, T))
A["d44"] = one([p for p in range(1, 20) if fpt(p)]); A["d45"] = area(P(7, 0), P(2, 4), P(-3, 0), P(2, -4))
def chord(p2, s):
    F = Point(Q(p2, 4), 0); xs = solve(sp.expand((s * (x - F.x))**2 - p2 * x)); return [Point(v, s * (v - F.x)) for v in xs]
s = one(solve(sp.Poly(sp.expand((m * (x - 2))**2 - 8 * x), x).all_coeffs()[1] + 11 * m**2, m, lambda s: s > 0)); c = chord(8, s); assert same(c[0].x + c[1].x, 11); A["d46"] = sp.N(D(*c), 20)
s = one(solve(20 * m**2 / 1 - 12 * (1 + m**2), m, lambda s: s > 0)); c = chord(12, s); assert same(sp.N(D(*c)), 20); A["d47"] = (c[0].x + c[1].x) / 2 + 3
a, b = P(12, 12), P(Q(3, 4), -3); assert Line(a, b).contains(P(3, 0)); A["d48"] = area(O, a, b)
# ellipse
fit = lambda pts: one(sp.solve([(p.x**2 * t + p.y**2 * k - 1) for p in pts], [t, k], dict=True))
s = fit([P(8, 0), Point(4 * sqrt(2), 4 * sqrt(2) / 2)]); A["d49"] = 1 / s[k]; tri = [P(1, 2), P(7, 3), P(4, Q(25, 2))]; z = 30 / area(*tri); tri = [Point(p.x, p.y * z) for p in tri]; A["d50"] = area(*[Point(p.x, p.y * Q(2, 5)) for p in tri])
s = fit([P(0, 2), Point(3 * sqrt(2), sqrt(2))]); A["d51"] = 2 * sqrt(1 / s[t] - 1 / s[k]); A["d52"] = P(3, -6).y / 3
pts = [Point(v, Q(12 - 2 * v, 3) / 2) for v in (0, 1, 6)]; A["d53"] = [all(e.subs({x: p.x, y: p.y}) == 0 for p in pts) for e in (2*x + Q(3, 2)*y - 12, 4*x + 3*y - 12, 2*x + 6*y - 12, 2*x + 3*y - 6)]
A["d54"] = Line(P(0, 0), P(4, -3 * Q(2, 3))).slope; A["d55"] = sqrt(40 - 24)
def ell(a2, b2, extra): return [Point(*s) for s in sp.solve([x**2 / sp.Integer(a2) + y**2 / sp.Integer(b2) - 1, extra], [x, y]) if s[0].is_real and s[1].is_real]
p = ell(30, 14, x**2 + y**2 - 16)[0]; A["d56"] = sp.N(D(p, P(4, 0)) * D(p, P(-4, 0)), 20); p = P(4, 2); s = tangent(circ(0, 0, 20), p); A["d57"] = Abs(yi(s, p) * xi(s, p)) / 2
A["d58"] = 2 * sqrt(25 - 16); A["d59"] = one({p.x for p in ell(4, 3, y**2 - 4 * x)}); p = Point(2, sqrt(24)); A["d60"] = 14 - D(p, P(3, 0))
A["d61"] = one([c_ for c_ in range(1, 20) if area(P(c_, 0), P(0, c_), P(-c_, 0), P(0, -c_)) == 50]); A["d62"] = max(sp.N(area(P(5, 0), P(-5, 0), Point(5 * sp.cos(sp.pi * j / 12), 3 * sp.sin(sp.pi * j / 12)))) for j in range(1, 12)); A["d63"] = one(solve(2 * x + x - 12))
# hyperbola
A["d64"] = (36 - 20) - 7; s = sp.solve([x + y - 14, x - y - 6], [x, y]); A["d65"] = s[x] * s[y]; A["d66"] = sp.deg(sp.acos(Q(36 + 16 - 28, 48)))
s = [z for z in sp.solve([x**2 + y**2 - 100, x - y - 4], [x, y]) if z[0] > 0 and z[1] > 0]; A["d67"] = sp.simplify(one(s)[0] * one(s)[1]); s = [z for z in sp.solve([x**2 + y**2 - 100, x * y - 48], [x, y]) if z[0] > z[1] > 0]; d1, d2 = one(s); A["d69"] = d1 + d2
px = one(solve(sp.expand((x + 5)**2 - (x - 5)**2 - d1**2 + d2**2))); A["d68"] = sqrt(d1**2 - (px + 5)**2)
A["d70"] = one([a_ for a_ in range(1, 10) if same(Q(4, 3) * a_, sqrt(100 - a_**2))]); A["d71"] = sp.simplify(Line(O, P(8, 5)).distance(Point(sqrt(89), 0))); A["d72"] = area(O, P(5, 2), P(5, -2))
# loci
e = x**2 + 4 * y**2 + 6 * x - 8 * y - 3; cx, cy = one(solve(sp.diff(e, x))), one(solve(sp.diff(e, y), y)); A["d73"] = cx; s = solve(e.subs(y, cy)); A["d74"] = s[1] - s[0]; u = solve(e.subs(x, cx), y); A["d75"] = cx + sqrt(((s[1] - s[0]) / 2)**2 - ((u[1] - u[0]) / 2)**2)
G = [(i, j) for i in range(-5, 6) for j in range(-5, 6)]; L_ = {g for g in G if abs(g[0]) == abs(g[1])}; A["d76"] = [L_ == {g for g in G if g[1] == g[0]}, L_ == {(0, 0)}, L_ == {g for g in G if g[0]**2 + g[1]**2 == 25}, L_ == {g for g in G if g[1] in (g[0], -g[0])}]
s = solve(25 * m**2 - (4 - 3 * m)**2, m); A["d77"] = one([z for z in s if z > 0]); assert -2 in s; A["d78"] = one(solve(x / 2 - 4))
A["d79"] = one({sp.simplify((v / 2)**2 / ((v**2 / 12 + 3) / 2 - Q(3, 2))) for v in (sp.Integer(6), sp.Integer(-5), sp.Integer(12))})
ks = set()
for s in (1, 2, Q(-1, 3)): c = chord(4, sp.sympify(s)); N = c[0].midpoint(c[1]); ks.add(sp.simplify(N.y**2 / (N.x - 1)))
A["d80"] = one(ks); A["d81"] = one(solve(sp.discriminant(sp.expand((x + k)**2 - 8 * (x - 1)), x), k))
rt = lambda A_, B_, p: sp.simplify((A_ - p).dot(B_ - p)) == 0
u = sp.symbols("u", real=True); hh = solve(sp.expand(x * (x - 10) + y**2).subs(x, 5), y); A["d82"] = 10 * hh[1] / 2; ms = [Point(2 + 3 * sp.cos(z), 3 * sp.sin(z)).midpoint(P(6, 0)) for z in (0, sp.pi)]; A["d83"] = ms[0].midpoint(ms[1]).x; A["d84"] = one([z for z in [sqrt(j) for j in range(1, 40)] if rt(P(-2, 0), P(6, 0), Point(0, z))])
# circles through B inside a big one: centre M on ray, |MA| = R - |MB|
def Ms(A_, B_, R, ang):
    M = A_ + Point(t * sp.cos(ang), t * sp.sin(ang)); s = one(solve(sp.expand((M.x - B_.x)**2 + (M.y - B_.y)**2 - (R - t)**2), t)); return Point(M.x.subs(t, s), M.y.subs(t, s))
Mm = [Ms(P(-4, 0), P(4, 0), 12, z) for z in (sp.pi / 2, sp.pi / 3, sp.pi)]; dd = [(sp.N(D(z, P(-4, 0))), sp.N(D(z, P(4, 0)))) for z in Mm]
A["d85"] = [all(same(f(*z), 0) for z in dd) for f in (lambda a, b: a + b - 12, lambda a, b: a - b - 12, lambda a, b: a + b - 24, lambda a, b: a - b)]
A["d86"] = one({sp.nsimplify(round(float(z.y**2 / (1 - z.x**2 / 36)), 9)) for z in Mm[:2]}); A["d87"] = min(sp.N(D(Point(5 * sp.cos(sp.pi * j / 20), 4 * sp.sin(sp.pi * j / 20)), P(3, 0))) for j in range(40))
A["d88"] = sqrt(D(P(7, 1), P(3, -2))**2 - 9); A["d89"] = one(solve((x - 3)**2 - 5 - x**2)); fx = one([z for z in [Q(j, 2) for j in range(3, 20)] if all(same(D(Point(v**2 / 12 + 1, v), Point(z, 0)), v**2 / 12 + 1 - (2 - z)) for v in (sp.Integer(1), sp.Integer(6), sp.Integer(12)))]); A["d90"] = fx
A["d91"] = one({(r_ + 6) - (r_ + 2) for r_ in (1, 3, 10)})
def ext(R1, R2, c_, r_): s = [z for z in sp.solve([(x + c_)**2 + y**2 - (R1 + r_)**2, (x - c_)**2 + y**2 - (R2 + r_)**2], [x, y]) if z[1].is_real and z[1] > 0]; return one(s)
A["d92"] = one({sp.simplify(z[1]**2 / (z[0]**2 - 1)) for z in (ext(5, 3, 4, 5), ext(5, 3, 4, 9))}); z = ext(6, 2, 5, 5)[0], ext(6, 2, 5, 9)[0]; A["d93"] = [all(v < 0 for v in z), all(v > 0 for v in z), min(z) < 0 < max(z), False]
# basic
A["d94"] = Line(P(-2, 7), P(4, -5)).intersection(Line(O, P(0, 1)))[0].y; A["d95"] = Line(P(Q(5, 3), 0), P(0, Q(5, 4))).distance(P(0, 5)); e = x**2 + y**2 - 4 * x + 10 * y + 4; s = solve(e.subs(y, -5)); A["d96"] = (s[1] - s[0]) / 2
n_ = len(common_pts(circ(0, 0, 64), circ(4, 0, 9))); A["d97"] = [n_ == 0 and 4 > 8, n_ == 1, n_ == 2, n_ == 0 and 4 + 3 < 8]
def focus(p2): return one([Q(j, 4) for j in range(1, 60) if all(same(D(Point(v**2 / sp.Integer(p2), v), Point(Q(j, 4), 0)), v**2 / sp.Integer(p2) + Q(j, 4)) for v in (sp.Integer(1), sp.Integer(5), sp.Integer(9)))])
A["d98"] = focus(10); A["d99"] = one(solve(16 - 2 * k * 2, k)); A["d100"] = len(sp.solve([y - 2, par(8)], [x, y])); ys = [sum(solve((y**2 / 12 * 2 + k_) - y, y)) / 2 for k_ in (0, 1, -3)]; A["d101"] = one(set(ys)); A["d102"] = one({z[0] for z in common_pts(circ(0, 0, 27), par(6))})
A["d103"] = 2 * 7 - 5; e = lambda X_: 9 * X_**2 - 144; A["d104"] = sqrt(solve(9 * x**2 - 144)[1]**2 - solve(16 * y**2 - 144, y)[1]**2); v = Q(9, 25) + Q(4, 9); A["d105"] = [v < 1, v == 1, v > 1, (3, 2) in ((4, 0), (-4, 0))]
A["d106"] = D(P(0, 6), P(8, 0)); A["d107"] = one(solve(Q(16, 25) + Q(81, 25) / k - 1, k)); mx = max(abs(float(D(Point(i, j), P(-5, 0)) - D(Point(i, j), P(5, 0)))) for i in range(-12, 13, 3) for j in range(-6, 7, 3)); A["d108"] = [False, False, False, mx < 10 + 1e-9]
A["d109"] = sp.limit(sqrt((4 * x**2 - 100) / 25) / x, x, sp.oo); A["d110"] = sqrt(13**2 - 5**2); A["d111"] = one(solve((x - 4)**2 - (x + 2)**2)); A["d112"] = one({P(2, j).midpoint(P(6, 0)).x for j in (-3, 0, 8)})
A["d113"] = [all(f(z * z, 2 * z) == 0 for z in (1, 2, -3)) for f in (lambda a, b: b - 2 * a, lambda a, b: b * b - 4 * a, lambda a, b: a * a - 4 * b, lambda a, b: b * b - 2 * a)]
a, b = P(0, 0), P(6, 0); c = a.midpoint(b); A["d114"] = [D(c, a) != D(c, b), D(c, a) == D(a, b), Point.is_collinear(a, b, c), not Segment(a, b).perpendicular_bisector().contains(c)]
# repetitions for the combined units
T_ = P(10, 0); c = [P(s[x], s[y]) for s in sp.solve([circ(0, 0, 36), circ(5, 0, 25)], [x, y], dict=True)]; assert len(c) == 2 and all(same(D(q, T_), 8) for q in c); A["d115"] = area(O, c[0], T_, c[1])
vals = set()
for r_ in (3, 4, 6):  # centres on the ray through a contact point: distance from (-3,0) equals 10 - distance from (3,0)
    for th in (Q(3, 5), Q(-4, 5), Q(5, 13)):
        sn_ = sqrt(1 - th**2); q = sp.Symbol("q", positive=True); s = [z for z in sp.solve((3 + q*th + 3)**2 + (q*sn_)**2 - (10 - q)**2, q) if 0 < z < 10]
        cen = P(3 + s[0]*th, s[0]*sn_); assert same(D(cen, P(3, 0)) + D(cen, P(-3, 0)), 10); vals.add(sp.simplify(D(cen, P(3, 0)) + D(cen, P(-3, 0))))
A["d116"] = one(vals)
run("analytic", {k_: (v_ if isinstance(v_, (list, tuple)) else complex(sp.N(v_, 20))) for k_, v_ in A.items()})
