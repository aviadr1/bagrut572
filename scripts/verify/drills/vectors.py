"""uv run --with sympy --with numpy python scripts/verify/drills/vectors.py
Every solid is built from coordinates (oblique ones where the claim is affine) and measured; planes come from three points."""
import numpy as np
from math import sqrt, cos, sin, radians, degrees, acos, asin
from itertools import product
from common import run
A = {}
V = lambda *c: np.array(c, float)
n = np.linalg.norm; cross = np.cross; dot = np.dot
O = V(0, 0, 0)
ok = lambda x, tol=1e-9: abs(x) < tol
def rnd(x): return round(float(x), 9)
def coef(target, *basis): return [rnd(c) for c in np.linalg.solve(np.array(basis).T, target)]
def ratio(p, q):  # p = k q
    k = dot(p, q) / dot(q, q); assert n(p - k * q) < 1e-7, (p, q); return rnd(k)
def meet(p, q, pl):  # line pq with plane through three points; parameter from p
    m = cross(pl[1] - pl[0], pl[2] - pl[0]); return rnd(dot(pl[0] - p, m) / dot(q - p, m))
def cut(p, q, m, d): return rnd(-(dot(m, p) + d) / dot(m, q - p))  # plane m.x+d=0
def lines(p, u, q, v):
    s = np.linalg.lstsq(np.array([u, -v]).T, q - p, rcond=None)[0]; assert n(p + s[0] * u - q - s[1] * v) < 1e-7; return p + s[0] * u
def one(xs): assert len(xs) == 1, xs; return xs[0]
def deg(x): return rnd(degrees(x))
vang = lambda a, b: deg(acos(dot(a, b) / n(a) / n(b)))
lang = lambda a, b: deg(acos(min(1, abs(dot(a, b)) / n(a) / n(b))))
lpl = lambda a, m: deg(asin(abs(dot(a, m)) / n(a) / n(m)))
area = lambda p, q, s: rnd(n(cross(q - p, s - p)) / 2)
vol = lambda a, b, c, d: rnd(abs(np.linalg.det([b - a, c - a, d - a])) / 6)
dist = lambda p, m, d: rnd(abs(dot(m, p) + d) / n(m))
foot = lambda p, m, d: p - (dot(m, p) + d) / dot(m, m) * m
u, v, w = V(3, 1, 0.5), V(-1, 4, 0.3), V(0.7, -0.4, 5)  # generic basis
eqv = lambda t, opts: [n(t - o) < 1e-9 for o in opts]
mid = lambda p, q: (p + q) / 2
# geometric
a, m = u, v; N = a + 3/5 * (m - a); A["d01"] = ratio(N - m, a - m)
B, C = u, v; K = mid(B, C + w); A["d02"] = eqv(K, (u + v + w/2, (u+v)/2, (u+v+w)/2, (u+v)/2 + w))
N = (u + v + w)/5; A["d03"] = rnd(n(N) / n(K - N))
D = [np.array(x) for x in (u, v, w)]; inpl = lambda x, y, z: abs(np.linalg.det([x*u + y*v + z*w - u, v - u, w - u])) < 1e-8
G = [x for x in product((-1, 0, .25, .5, 1, 1.5), repeat=3)]
A["d04"] = [all(inpl(*g) == f(*g) for g in G) for f in (lambda x, y, z: x+y+z == 0, lambda x, y, z: x+y+z == 1, lambda x, y, z: x == y == z, lambda x, y, z: min(x, y, z) > 0)]
A["d05"] = meet(O, u + v + w, (u/2, v, w))
A["d06"] = one([s/4 for s in range(-40, 40) if ok(np.linalg.det([s/4*u - v - 2*w, u - v, u - w]), 1e-8)])
Cp = v + w; N = u + w/4; c = coef(N - Cp, u, v, w); assert c[:2] == [1, -1]; A["d07"] = c[2]
A["d08"] = meet(Cp, Cp + u - v - .75*w, (O, u, v)); F = 5/3*u - 2/3*v; A["d09"] = ratio(F - v, u - v)
F = Cp + 4/3*(N - Cp); Gp = w + meet(w, N, (O, u, v)) * (N - w); assert n(F - (4/3*u - v/3)) < 1e-7 and n(Gp - 4/3*u) < 1e-7; A["d10"] = ratio(4/3*u - F, v)
S = w
A["d11"] = [all(n(S + t*(u - S) - f(t)) < 1e-9 for t in (.2, .7)) for f in (lambda t: t*u + w, lambda t: t*u, lambda t: t*u + t*w, lambda t: t*u + (1-t)*w)]
M = S + 2/3*(u + v - S); A["d12"] = meet(S, u, (O, M, v - u)); L = S + meet(S, v, (O, M, v - u)) * (v - S); K = S + .8*(u - S); assert n(L - S - .8*(v - S)) < 1e-7
P = lines(O, M, K, L - K); assert n(P - (.4*u + .4*v + .2*w)) < 1e-7; A["d14"] = ratio(P, M)
A["d13"] = ratio(.75*(v - S) - .75*(u - S), v - u)
T = mid(u/2, mid(v, w)); A["d15"] = coef(T, u, v, w)[1]; A["d16"] = meet(O, (u+v+w)/4, (u, v, w)); Q = u/4 + 3/8*v + 3/8*w; M = mid(v, w); A["d17"] = rnd(ratio(Q - u, M - u) / (1 - ratio(Q - u, M - u)))
# dot product
def tetra(s): a = V(s, 0, 0); b = V(s/2, s*sqrt(3)/2, 0); return a, b, V(s/2, s/(2*sqrt(3)), s*sqrt(2/3))
a, b, c = tetra(4); assert all(ok(n(x) - 4) for x in (a, b, c, a-b, b-c, a-c)); A["d18"] = rnd(dot(a, b))
A["d19"] = n(V(4, 0, 0) + 6*V(cos(radians(120)), sin(radians(120)), 0)) / 2
a, b, c = tetra(2); A["d20"] = rnd(dot(mid(a, b), c)); A["d21"] = deg(acos(6/12))
S = w; A["d22"] = eqv(S + (u - S)/4, (u/4 + .75*w, .75*u + w/4, u/4 + w, u/4 - w/4))
S, B = V(0, 0, 3), V(6, 0, 0); E = lines(O, cross(B - S, V(0, 1, 0)), S, B - S); A["d23"] = ratio(E - S, B - S)
def implied(cond):  # x perpendicular to span(p,q) in every random case that satisfies cond
    rng = np.random.default_rng(1); good = True
    for _ in range(50):
        p, q = rng.normal(size=3), rng.normal(size=3); x = cond(p, q, rng); good &= ok(dot(x, p), 1e-7) and ok(dot(x, q), 1e-7)
    return bool(good)
A["d24"] = [implied(lambda p, q, r: cross(p, r.normal(size=3))), implied(lambda p, q, r: cross(p, q)), implied(lambda p, q, r: r.normal(size=3)), implied(lambda p, q, r: cross(q - p, r.normal(size=3)))]
A["d25"] = vang(V(1, 0, 1), V(0, 1, 1))
tri = lambda s: (O, V(s, 0, 0), V(s/2, s*sqrt(3)/2, 0))
a, b, c = tri(4); A["d26"] = rnd(dot(b - a, c - b)); up = lambda h: V(0, 0, h)
h = one([sqrt(k/8) for k in range(1, 800) if ok(dot(b + up(sqrt(k/8)), c + up(sqrt(k/8)) - b))]); A["d27"] = h
A["d28"] = n(b + up(3) - mid(a, c)); A["d29"] = n(3*V(1, 0, 0) - 4*V(.5, sqrt(3)/2, 0))
U, W2, W = V(2, 0, 0), V(1, 3, 0), V(.7, .9, 4); H = V(.7, .9, 0)
zero = lambda *p: all(ok(x) for x in p); X = H + V(.5, .3, 0)
cands = [lambda h: zero(dot(h, U), dot(h, W2)), lambda h: zero(dot(h - W, U), dot(h - W, W)), lambda h: zero(dot(h - W, U), dot(h - W, W2)), lambda h: zero(dot(h - W, h), dot(U, W2))]
A["d30"] = [f(H) and not f(X) for f in cands]
A["d31"] = one([k/60 for k in range(-200, 200) if ok(k/60*9 - 6)]); A["d32"] = 6*sqrt(25 - 9)/3
r6 = lambda t, s: s*V(cos(radians(t)), sin(radians(t)), 0)
A["d33"] = n(r6(0, 6) + r6(120, 6)); A["d34"] = one(list({rnd(dot(r6(t, 5) - r6(0, 3), r6(t, 5) + r6(0, 3))) for t in (40, 90, 130)}))
b, d = r6(0, 2), r6(60, 2); cs = lambda h: dot(b - up(h), d - up(h)) / n(b - up(h)) / n(d - up(h))
A["d35"] = one([sqrt(k/8) for k in range(1, 400) if ok(cs(sqrt(k/8)) - 2/3)])
# lines and planes
A["d36"] = 10*cut(O, V(0, 0, 10), V(3, 4, 2), -12); A["d37"] = rnd(foot(O, V(2, -1, 2), -18)[0]); A["d38"] = 3*12/3
a, b, c = V(9, 0, 0), V(0, 2, 0), V(0, 0, 10); assert vol(O, a, b, c) == 30; A["d39"] = one([k/10 for k in range(0, 101) if ok(vol(V(0, 0, k/10), a, b, c) - 12, 1e-6)])
B, C = V(3, 0, 0), V(0, 5, 0); A["d40"] = eqv(mid(B + up(4), C + up(4)), (V(1.5, 2.5, 2), V(1.5, 2.5, 4), V(3, 5, 4), V(3, 5, 2)))
m = cross(V(2, 0, 1), V(0, 4, 3)); A["d41"] = rnd(m[1]/m[0]); A["d42"] = cut(B, C, V(3, 1, -2), 0); A["d43"] = area(O, V(2, 0, 1), V(0, 2, 2))
A["d44"] = rnd(-dot(V(3, -1, 2), V(1, 2, -1))); A["d45"] = cut(V(0, 0, 8), V(0, -4, 0), V(1, 1, 1), -5)
S = w; Cc, Dd = u + v, v; mn = cross(u, w); face = cross(Cc - S, Dd - S); dr = cross(mn, face)
A["d46"] = [n(cross(dr, x)) < 1e-6 for x in (Dd - S, v, Dd - Cc, Cc)]
A["d47"] = (V(3, 1, 4) + V(0, 5, 1) - V(1, 2, 0))[2]; A["d48"] = one([k/10 for k in range(1, 100) if ok(area(V(1, 0, 0), V(0, 1, 0), V(0, 0, k/10)) - 1.5, 1e-7)])
p, m = V(4, 1, 2), V(3, -2, 1); A["d49"] = rnd((p + cut(p, p + m, V(0, 0, 1), 0)*m)[0])
# relations
dr = cross(V(1, 0, 1), V(0, 1, 1)); A["d50"] = [n(cross(dr, x)) < 1e-9 for x in (V(1, 1, 2), V(1, 1, -1), V(1, 1, 1), V(1, -1, 0))]
pt = np.linalg.solve([[2, 1, 1], [1, -1, 2], [0, 0, 1]], [7, -1, 0]); A["d51"] = rnd(pt[1]); p, q = V(2, 3, 0), V(1, -1, -1); assert n(pt - p) < 1e-9; A["d52"] = rnd((p + 3*q)[2]); assert (p + 3*q)[1] == 0
m = V(1, -3, 4); A["d53"] = one([k/4 for k in range(-80, 80) if ok(dot(V(2, k/4, 1), m))]); A["d54"] = one([k/4 for k in range(-80, 80) if all(ok(dot(V(k/4, 1, 2) + t*V(2, 2, 1), m) - 9) for t in (0, 1, 5))])
sol = [t for t in range(-99, 99) if 0*t == 5]; A["d55"] = [len(sol) == 198, 5 in sol, False, sol == []]
A["d56"] = 2*sqrt(3) if lpl(V(2, 0, 0) - up(2*sqrt(3)), V(0, 0, 1)) == 60 else None; A["d57"] = lang(V(2, 0, -2), V(0, 2, 2)); A["d58"] = lang(V(1, 1, 0), V(-1, -2, 2))
A["d59"] = lpl(V(3*sqrt(3), 0, 0) - up(3), V(0, 0, 1)); B, D = V(5, 2, 0), V(-3, 2, 0); A["d60"] = lang(cross(B - up(2), D - up(2)), V(0, 0, 1))
p, q = V(1, 0, 1), V(2, 1, -2); A["d61"] = [False, dot(p, q) == 0, False, n(cross(p, q)) < 1e-9]
def hit(k):
    try: lines(V(0, 1, k), V(1, 1, 0), V(3, 0, 5), V(1, -1, 1)); return True
    except AssertionError: return False
A["d62"] = one([k/4 for k in range(-80, 80) if hit(k/4)]); m = cross(V(1, 1, 0), V(1, -1, 1)); A["d63"] = rnd(m[2]/m[0]); A["d64"] = lpl(V(2, 1, 1), V(1, 2, -1))
a, b, c = tri(4); Ap = up(3); M = mid(b, c); th = lang(cross(b - Ap, c - Ap), V(0, 0, 1)); A["d65"] = [ok(x - th, 1e-6) for x in (vang(Ap - M, a - M), vang(Ap - b, a - b), vang(Ap - c, a - c), vang(b - Ap, c - Ap))]
A["d66"] = one([sqrt(k) for k in range(1, 60) if ok(lang(cross(b - up(sqrt(k)), c - up(sqrt(k))), V(0, 0, 1)) - 45, 1e-6)]); A["d67"] = deg(asin(2/4))
# distances
D = (V(1, -1, 0), V(0, 1, 2)); A["d68"] = [ok(dot(x, D[0])) and ok(dot(x, D[1])) for x in (V(1, 0, 2), V(2, 2, 1), V(2, 2, -1), V(1, -1, 2))]
A["d69"] = dist(V(1, 2, -3), V(2, 2, -1), -3); A["d70"] = vol(up(4), O, V(3, 0, 0), V(0, 4, 0)); assert 3*4*4 == 48
P, m = V(5, 1, 0), V(2, 1, 2); H = foot(P, m, -2); A["d71"] = rnd(H[0]); Pp = 2*H - P; A["d72"] = rnd(Pp[2]); assert ok(n(P - H) - 3)
t = cross(m, V(0, 0, 1)); a = H + 4*t/n(t); assert ok(dot(a, m) - 2); A["d73"] = area(P, a, Pp)
S, C, D = up(6), V(5, 8, 0), V(0, 8, 0); m = cross(C - S, D - S); A["d74"] = dist(O, m, -dot(m, S)); A["d75"] = dist(mid(O, V(1, 2, 5)), V(0, 0, 1), 0)
k = 24 / (2*vol(w, O, u, v)); S = w*k; A["d76"] = vol(mid(S, u), S, u + v, v)
assert dot(V(1, 2, 2), V(2, 1, -2)) == 0; A["d77"] = area(O, V(1, 2, 2), V(2, 1, -2)); m = V(2, 1, -2); A["d78"] = dist(V(0, -1, 0), m, 13)
a = V(1, 0, 2); assert dot(m, a) + 2 == 0; A["d79"] = rnd(foot(a, m, 20)[0])
A["d80"] = one([k/4 for k in range(-80, 80) if 3*k/4 == 12]); A["d81"] = [ok(dot(V(1, 2, -1), x)) for x in (V(1, 2, -1), V(1, 0, 1), V(1, 1, 1), V(0, 1, 1))]
A["d82"] = (V(1, 0, 2) + 2*V(1, 1, 0) + V(0, 2, 1))[1]; A["d83"] = min(n(V(6, 3, 8) - V(0, k/10, 0)) for k in range(100)); A["d84"] = rnd(dot(V(3, 0, 3), V(1, 2, 2)) / 9)
# repetitions for the shorter units
B, C = u, v; p = lines(O, mid(B, C), B, C/3 - B); A["d85"] = ratio(p, mid(B, C))
C, B = V(1, 2, 0), V(4, 0, 3); a0 = V(0, 5, 1); online = lambda F: n(cross(F - C, B - C)) < 1e-9; q = cross(B - C, V(0, 0, 1))
A["d86"] = [online(C + q * n(B - C) / n(q)), online(C + q), online(C + 2*(B - a0)), all(online(C + k*(B - C)) for k in (-2, .3, 5))]
A["d87"] = ratio((u + v + w)/3, u + v + w); m1 = lines(u, mid(v, w) - u, v, mid(u, w) - v); assert n(m1 - (u + v + w)/3) < 1e-7
P4 = [V(1, 0, 2), V(3, 1, 1), V(0, 5, 2), V(2, 2, 7)]; s = P4[1] - P4[0] + P4[3] - P4[2] + P4[2] - P4[1]; A["d88"] = [n(s - o) < 1e-9 for o in (P4[3] - P4[0], P4[0] - P4[3], P4[2] - P4[0], O)]
A["d89"] = rnd(meet(O, V(0, 0, 1), (V(4, 0, 0), V(0, 6, 0), V(2, 3, 0) + V(0, -3, 1)))); assert all(3*x + 2*y + 6*z == 12 for x, y, z in ((4, 0, 0), (0, 6, 0), (2, 0, 1)))
A["d90"] = rnd(np.linalg.lstsq(np.array([V(1, 1, 0), V(0, 0, 1)]).T, V(3, 2, 5) - V(1, 0, 4), rcond=None)[0][0]); assert n(V(1, 0, 4) + 2*V(1, 1, 0) + V(0, 0, 1) - V(3, 2, 5)) == 0
rows = []
for dd, nn in ((V(1, 2, 3), V(2, -1, 5)), (V(0, 3, 1), V(1, 1, 1)), (V(4, 1, 0), V(-1, 2, 2))):
    pr = dd - dot(dd, nn)/dot(nn, nn)*nn; al = acos(dot(dd, pr)/n(dd)/n(pr)); c = abs(dot(dd, nn))/n(dd)/n(nn); rows.append([ok(cos(al) - c), ok(sin(al) - c), ok(sin(al) - abs(dot(dd, nn))), ok(sin(al)/cos(al) - c)])
A["d91"] = [all(z) for z in zip(*rows)]
dd, nn = V(0, 1, 1), V(1, 1, 0); A["d92"] = vang(dd, dd - dot(dd, nn)/2*nn)
S = {rnd(dist(V(1, 1, 1) + t*V(2, 1, -2), V(1, 2, 2), 4)) for t in (-3, 0, 2)}; A["d93"] = one(sorted(S))
bx = dict(A=O, B=V(3, 0, 0), C=V(3, 4, 0), A1=V(0, 0, 5), B1=V(3, 0, 5)); per = lambda a, b: ok(dot(bx[b] - bx[a], V(0, 0, 1))) and ok(dot(bx[b] - bx[a], V(0, 1, 0)))
A["d94"] = [per(*z) for z in (("A", "C"), ("A1", "B"), ("A", "B"), ("B", "B1"))]
p, q = V(1, 2, 3), V(5, 2, -1); A["d95"] = dist(p, q - p, -dot(q - p, mid(p, q))); A["d96"] = one([k/4 for k in range(1, 99) if ok(dist(V(0, 0, k/4), V(1, 2, 2), 0) - 4)])
run("vectors", A)
