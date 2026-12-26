"""uv run --with sympy --with numpy python scripts/verify/drills/space.py
Every solid is built from coordinates and measured with vectors. Unknown lengths are found by bisection on the given condition.
The figures are checked too: every length that the text gives must have the same ratio in the drawing."""
import re
import numpy as np
from math import sqrt, degrees, asin, acos, sin, radians, tan
from common import run, load
A = {}
V = lambda *c: np.array(c, float); n = np.linalg.norm; cross = np.cross; dot = np.dot
def rnd(x): return round(float(x), 9)
def near(a, b, t=1e-7): return abs(a - b) < t
nor = lambda p, q, r: cross(q - p, r - p)
area = lambda p, q, r: n(nor(p, q, r)) / 2
vol = lambda a, b, c, d: abs(np.linalg.det([b - a, c - a, d - a])) / 6
dist = lambda p, pl: abs(dot(p - pl[0], nor(*pl))) / n(nor(*pl))
dline = lambda p, a, b: n(cross(p - a, b - a)) / n(b - a)
def lpl(p, q, pl): return rnd(degrees(asin(min(1, abs(dot(q - p, nor(*pl))) / n(q - p) / n(nor(*pl))))))
def planes(p, q): return rnd(degrees(acos(min(1, abs(dot(nor(*p), nor(*q))) / n(nor(*p)) / n(nor(*q))))))
def ang(b, a, c): return rnd(degrees(acos(dot(a - b, c - b) / n(a - b) / n(c - b))))
def lines(p, q, r, s): return rnd(degrees(acos(abs(dot(q - p, s - r)) / n(q - p) / n(s - r))))
def root(f, a=1e-6, b=1e3):
    fa = f(a); assert fa * f(b) < 0
    for _ in range(200):
        m = (a + b) / 2
        if fa * f(m) <= 0: b = m
        else: a = m
    return a
def rect(a, b, z=0): return V(0, 0, z), V(a, 0, z), V(a, b, z), V(0, b, z)
def iso(leg, base, z=0): h = sqrt(leg**2 - base**2 / 4); return V(0, 0, z), V(h, -base / 2, z), V(h, base / 2, z)
def tri(c, a, b):  # AB=c, BC=a, CA=b
    x = (b*b + c*c - a*a) / 2 / c; return V(0, 0, 0), V(c, 0, 0), V(x, sqrt(b*b - x*x), 0)
def rightC(ac, bc): return V(ac, 0, 0), V(0, bc, 0), V(0, 0, 0)
def circum(a, b, c):  # equal distances, by linear equations in the base plane
    return V(*np.linalg.solve([2 * (b - a)[:2], 2 * (c - a)[:2]], [dot(b, b) - dot(a, a), dot(c, c) - dot(a, a)]), 0)
up = lambda h: V(0, 0, h); mid = lambda p, q: (p + q) / 2
only = lambda *t: list(t)

P, Q, R, S4 = rect(5, 12); A["d01"] = root(lambda h: lpl(up(h), R, (P, Q, R)) - 30)
t = [[], [], []]
for a, b, h in ((4, 3, 4), (7, 2, 5), (3, 8, 1)):
    P, Q, R, D = rect(a, b); s = up(h); want = planes((s, R, D), (P, Q, R)); t[0].append(ang(R, s, P)); t[1].append(ang(D, s, P)); t[2].append(want); assert near(lpl(s, R, (P, Q, R)), ang(R, s, P))
    t.append((ang(R, s, D), ang(Q, s, P)))
eqs = lambda xs: all(near(x, y) for x, y in zip(xs, t[2]))
A["d02"] = [eqs(t[0]), eqs(t[1]) and not eqs(t[0]), eqs([x[0] for x in t[3:]]), eqs([x[1] for x in t[3:]])]
w = set()
for a in (1, 9, 30): P, Q, R, D = rect(a, 7 * sqrt(3)); w.add(round(planes((up(7), R, D), (P, Q, R)), 6))
assert len(w) == 1; A["d03"] = w.pop()
P, Q, R, D = rect(5, 9); c = {np.sign(planes((up(h), Q, R), (P, Q, R)) - planes((up(h), R, D), (P, Q, R))) for h in (.1, 1, 3, 10, 200)}
A["d04"] = [c == {1}, c == {-1}, c == {0}, len(c) > 1]
tr = [tri(6, 7, 5), tri(9, 8, 4), tri(5, 12, 13)]; o = [circum(*x) for x in tr]
for x, y in zip(tr, o): assert len({round(lpl(y + up(3), p, x), 6) for p in x}) == 1
insc = lambda x, y: len({round(dline(y, x[i], x[(i+1) % 3]), 6) for i in range(3)}) == 1
A["d05"] = [all(insc(x, y) for x, y in zip(tr, o)), all(any(near(dline(y, x[i], x[(i+1) % 3]), 0) for i in range(3)) for x, y in zip(tr, o)), all(near(n(y - x[0]), n(y - x[1])) and near(n(y - x[0]), n(y - x[2])) for x, y in zip(tr, o)), all(near(n(y - sum(x) / 3), 0) for x, y in zip(tr, o))]
x = iso(10, 12); A["d06"] = n(circum(*x) - x[0])
def cone(x, angle): o = circum(*x); return root(lambda h: lpl(o + up(h), x[0], x) - angle)
def scaled(x, R): k = R / n(circum(*x) - x[0]); return [k * p for p in x]
w = {round(cone(scaled(x, 5), 60), 6) for x in tr}; assert len(w) == 1; A["d07"] = cone(scaled(tr[0], 5), 60)
A["d08"] = cone(tri(6, 6, 6), 45)
x = rightC(8, 15); A["d09"] = n(circum(*x) - x[2])
def byedge(x, e): return sqrt(e * e - n(circum(*x) - x[0]) ** 2)
w = {round(byedge(rightC(16 * sin(radians(g)), 16 * sin(radians(90 - g))), 10), 7) for g in (20, 45, 70)}; assert len(w) == 1; A["d10"] = w.pop()
x = rightC(10, 7); A["d11"] = n(mid(x[0], x[1]) - mid(x[1], x[2]))
w = {round(planes((circum(*x) + up(4 * sqrt(3)), x[1], x[2]), x), 6) for x in (rightC(8, 5), rightC(8, 13))}; assert len(w) == 1; A["d12"] = w.pop()
P, Q, R = tri(6, 7, 5); perp = lambda s: near(planes((s, P, Q), (P, Q, R)), 90); tilt = V(3, 2, 4)  # SA=SB, tilted face, its altitude is perpendicular to AB
long = tri(9, 5, 6); assert near(n(tilt - P), n(tilt - Q)) and near(dot(tilt - mid(P, Q), Q - P), 0)
A["d13"] = [perp(tilt), near(planes((V(4, 2, 4), long[0], long[1]), long), 90), perp(tilt), all(perp(V(q, 0, 4)) for q in (1, 2, 5))]
P, Q, R, D = rect(5, 12); A["d14"] = dline(P, Q, D)
P, Q, R, D = rect(6, 8); A["d15"] = planes((up(4.8), Q, D), (P, Q, R)); assert n(mid(Q, D) - P) == 5
w = set()
for a in (2, 5, 8): P, Q, R, D = rect(a, 5); s = up(sqrt(75 - a * a)); assert near(n(s - Q), 5 * sqrt(3)); w.add(round(lpl(s, R, (s, P, Q)), 6))
assert len(w) == 1; A["d16"] = w.pop()
P, Q, R, D = rect(5, 7); A["d17"] = root(lambda h: planes((up(h), Q, R), (P, Q, R)) - 60)
P, Q, R, D = rect(6, 6); A["d18"] = dline(P, Q, D)
P, Q, R, D = rect(8, 8); A["d19"] = root(lambda h: planes((up(h), Q, D), (P, Q, R)) - 30)
P, Q, R, D = rect(3, 3); A["d20"] = lpl(up(3 * sqrt(6)), R, (P, Q, R))
P, Q, R, D = rect(4, 4); h = up(4 * sqrt(2)); A["d21"] = lpl(P, R + h, (P, Q, Q + h))
x = rightC(9, 12); per = sum(n(x[i] - x[i-1]) for i in range(3)); S = area(*x); A["d22"] = per * 10
A["d23"] = [near(v, 2 * S + per * 10) for v in (414, 468, 360, 540)]; assert near(S, 54); A["d24"] = S * root(lambda h: per * h - 180)
x = tri(10, 21, 17); k = dline(x[0], x[1], x[2]); A["d25"] = k; A["d26"] = root(lambda h: planes((up(h), x[1], x[2]), x) - 60); A["d27"] = area(up(6), x[1], x[2])
isr = lambda p, q, r: any(near(ang(a, b, c), 90, 1e-6) for a, b, c in ((p, q, r), (q, p, r), (r, p, q)))
f = [[isr(up(h), p, q) for p, q in ((x[0], x[1]), (x[0], x[2]), (x[1], x[2]))] for x in (tri(6, 7, 5), tri(8, 8, 8), tri(7, 5, 6)) for h in (.5, 2, 5, 20)]
A["d28"] = [all(y == w for y in f) for w in ([1, 1, 0], [1, 1, 1], [0, 0, 1], [0, 0, 0])]
def reg(a, b, h): x = rect(a, b); return *x, mid(x[0], x[2]) + up(h)
A["d29"] = root(lambda h: (lambda x: lpl(x[4], x[0], x[:3]) - 45)(reg(10, 24, h)))
x = reg(14, 10, 1); A["d30"] = dline(mid(x[0], x[2]), x[1], x[2])
w = set()
for a in (2, 6, 12): h = sqrt(100 - a*a/4 - 25); x = reg(a, 10, h); assert near(n(x[4] - x[0]), 10); w.add(round(lines(x[4], x[0], x[1], x[2]), 6))
assert len(w) == 1; A["d31"] = w.pop(); x = reg(6, 8, 4); A["d32"] = area(x[4], x[1], x[2])
x = iso(17, 16); A["d33"] = root(lambda h: planes((up(h), x[1], x[2]), x) - 45); w = [iso(sqrt(225 + b*b/4), b) for b in (4, 16)]; assert near(dist(up(8), (up(8), w[0][1], w[0][2])), 0)
ds = [dist(V(0, 0, 0), (up(8), y[1], y[2])) for y in w]; assert near(*ds); A["d34"] = ds[0]
M = mid(x[1], x[2]); u = up(8); H = u + dot(-u, M - u) / dot(M - u, M - u) * (M - u); BC = x[2] - x[1]
assert near(dot(H, M - u), 0) and near(dist(V(0, 0, 0), (u, x[1], x[2])), n(H))
A["d35"] = [near(dot(BC, M), 0) and near(dot(BC, u), 0) and near(dot(BC, H), 0), near(n(H - mid(u, M)), 0), near(n(u), n(M)), near(dot(BC, M - u), 0) and near(abs(dot(BC, nor(u, x[1], x[2]))), n(BC) * n(nor(u, x[1], x[2])))]
w = set()
for m in (3, 7, 8): h = sqrt(75 - m*m); x = iso(sqrt(m*m + 25), 10); M = mid(x[1], x[2]); w.add(round(lpl(up(h), x[1], (up(h), x[0], M)), 6))
assert len(w) == 1; A["d36"] = w.pop()
P, Q, R, D = rect(5, 9); A["d37"] = vol(up(2), P, Q, D); P, Q, R, D = rect(3 * sqrt(2), 3 * sqrt(2)); A["d38"] = area(up(sqrt(7)), Q, D)
rows = []
for a, b, h in ((5, 6, 4), (2, 3, 7), (9, 4, 1)):
    P, Q, R, D = rect(a, b); u = up(h); d = dist(P, (u, Q, D)); s, S = area(P, Q, D), area(u, Q, D); rows.append([near(s*h, S*d/3), near(s*n(u-Q), S*d), near(s*h/3, S*d/3), near(s*d/3, S*h/3)])
A["d39"] = [all(c) for c in zip(*rows)]
x = iso(13, 10); A["d40"] = vol(up(4), *x); ds = [dist(x[2], (up(h), x[0], x[1])) for h in (1, 6, 20)]; assert near(ds[0], ds[1]) and near(ds[1], ds[2]); A["d41"] = ds[0]
A["d42"] = dist(x[0], (up(9), x[1], x[2]))
rows = []
for x in (tri(6, 7, 5), tri(9, 8, 4), iso(13, 10)):
    s = up(5); m = nor(s, x[0], x[1]); F = x[2] - dot(x[2] - s, m) / dot(m, m) * m; on = [near(dline(F, *l), 0) for l in ((s, x[0]), (x[0], x[1]), (s, x[1]))]; rows.append(on + [not any(on)])
A["d43"] = [all(c) for c in zip(*rows)]
x = rightC(1, 1); A["d44"] = n(mid(x[0], x[1]) - x[2]); A["d45"] = root(lambda a: vol(up(2 * a), *rightC(a, a)) - 9)
w = {round(planes((circum(*x) + up(a * sqrt(3) / 2), x[1], x[2]), x), 6) for a in (1, 4, 9) for x in [rightC(a, a)]}; assert len(w) == 1; A["d46"] = w.pop()
q = []
for x, s in ((rightC(6, 6), V(3, 3, 6)), (tri(6, 7, 5), V(1, 4, 3))): q.append(dist(x[0], (s, x[1], x[2])) / dist(mid(x[0], x[1]), (s, x[1], x[2])))
A["d47"] = [all(near(v, k) for v in q) for k in (1, 2, .5, sqrt(2))]
G = [(c, g) for c in (1, 3) for g in (20, 35, 50, 75)]; sn = lambda g: sin(radians(g)); tn = lambda g: tan(radians(g)); base = lambda c, g: rightC(c * sn(90 - g), c * sn(g))
A["d48"] = [all(near(area(*base(c, g)), f(c, g)) for c, g in G) for f in (lambda c, g: c*c/4*sn(2*g), lambda c, g: c*c/2*sn(2*g), lambda c, g: c*c/2*sn(g), lambda c, g: c*c/2*tn(g))]
A["d49"] = [all(near(cone(base(c, 25), g), f(c, g)) for c, g in G) for f in (lambda c, g: c*tn(g), lambda c, g: c/2*sn(g), lambda c, g: c/2/tn(g), lambda c, g: c/2*tn(g))]
sol = lambda v: {g for g in range(1, 90) if near(sn(2 * g), v)}; A["d50"] = min(sol(sqrt(3) / 2)); assert sum(sol(sqrt(3) / 2)) == 90
A["d51"] = [sol(.5) == s for s in ({15}, {15, 75}, {30}, {15, 165})]
rows = []
for a, b, h in ((5, 4, 4), (2, 7, 3)):
    P, Q, R, D = rect(a, b); u = up(h); g = lpl(u, R, (Q, R, R + u)); rows.append([near(ang(R, u, e), g) for e in (Q, R + u, Q + u, P)])
A["d52"] = [all(c) for c in zip(*rows)]
A["d53"] = root(lambda a: (lambda x: dline(x[4], x[1], x[2]))(reg(a, a, 8)) - 10); x = reg(6, 6, sqrt(25 - 18)); assert near(n(x[4] - x[0]), 5)
A["d54"] = [near(4 * area(x[4], x[0], x[1]), v) for v in (60, 84, 24, 48)]
x = tri(6, 7, 5); s = V(2, 1, 5); sec = lambda k: [s + k * (p - s) for p in x]; k = sqrt(75 / area(*x)); A["d55"] = area(*sec(2 / 5)) * k * k
P1 = x[0] + .75 * (s - x[0]); A["d56"] = [near(n(s - P1) / n(s - x[0]), v) for v in (1/3, 1/4, 1/16, 1/64)]

def figures():
    from common import latex_value
    for ex in load("space"):
        fig = ex["parts"][0].get("figure")
        if not fig: continue
        pts = {k: V(*p) for k, p in fig["points"].items()}; ks = []
        for chain in re.findall(r"\$([^$]*)\$", ex["parts"][0]["prompt"]):
            m = re.fullmatch(r"((?:[A-Z]'?[A-Z]'?=)+)([^a-zA-Z=]*(?:\\sqrt[^=]*)?)", chain)
            if not m or not m[2]: continue
            for pq in re.findall(r"([A-Z]'?)([A-Z]'?)=", m[1]):
                if all(p in pts for p in pq): ks.append(n(pts[pq[0]] - pts[pq[1]]) / latex_value(m[2])[0].real)
        yield f"figure {ex['id']} {ks}", all(near(k, ks[0], 1e-6) for k in ks)
run("space", A, list(figures()))
