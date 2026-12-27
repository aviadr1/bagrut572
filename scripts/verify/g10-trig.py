"""Recomputes every answer of the topic g10-trig from the question, mostly with coordinates instead of the ratio used in the solution.

uv run --with sympy python scripts/verify/g10-trig.py
A rounded answer must be shown with two digits, and its tolerance must accept the shown value.
"""
import re
from math import acos, asin, atan, atan2, cos, degrees, hypot, isclose, pi, radians, sin, sqrt, tan
from _exercises import latex_value, load

EX = load("g10-trig")
seen, bad = set(), []
S, C, T = (lambda d: sin(radians(d))), (lambda d: cos(radians(d))), (lambda d: tan(radians(d)))


def value(s):
    """latex_value, also for \\frac5{13} and \\frac34."""
    s = s.replace("dfrac", "frac"); s = re.sub(r"\\frac(\d)", r"\\frac{\1}", s); s = re.sub(r"\\frac(\{(?:[^{}]|\{[^{}]*\})*\})(\d)", r"\\frac\1{\2}", s)
    return latex_value(re.sub(r"\\sqrt(\d)", r"\\sqrt{\1}", s))
def ray(o, r, d): return (o[0] + r * C(d), o[1] + r * S(d))
def dist(p, q): return hypot(p[0] - q[0], p[1] - q[1])
def ang(a, o, b):
    """The angle AOB in degrees."""
    d = degrees(atan2(a[1] - o[1], a[0] - o[0]) - atan2(b[1] - o[1], b[0] - o[0])) % 360
    return min(d, 360 - d)
def area(*p): return abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2
def solve(f, lo, hi):
    """The zero of f between lo and hi, by halving."""
    a = f(lo)
    for _ in range(200):
        m = (lo + hi) / 2
        if (f(m) > 0) == (a > 0): lo = m
        else: hi = m
    return lo


def part(no, i):
    eid = f"g10-trig-{no:04d}"; seen.add((eid, i)); return eid, EX[eid]["parts"][i]["answer"]
def num(no, *values):
    for i, v in enumerate(values):
        if v is None: continue
        eid, a = part(no, i)
        if a["kind"] != "number": bad.append(f"{eid}[{i}] is {a['kind']}"); continue
        shown = value(a["display"]); tol = a.get("tol", 0)
        if not isclose(a["value"], v, rel_tol=1e-9, abs_tol=1e-9): bad.append(f"{eid}[{i}] value {a['value']} but computed {v}")
        if tol:
            if abs(shown - v) > 0.00501 or tol < 0.02: bad.append(f"{eid}[{i}] shows {a['display']}, computed {v}, tol {tol}")
            if tol > max(0.1, 0.002 * abs(v)): bad.append(f"{eid}[{i}] tolerance {tol} is too wide")
        elif not isclose(shown, v, rel_tol=1e-9, abs_tol=1e-9): bad.append(f"{eid}[{i}] shows {a['display']} = {shown}, computed {v}")
def choice(no, i, *truths):
    eid, a = part(no, i); truths = [bool(t) for t in truths]
    if a["kind"] != "choice" or len(a["options"]) != len(truths) or [j for j, t in enumerate(truths) if t] != [a["correct"]]: bad.append(f"{eid}[{i}] choice {truths} but {a}")
def shown(no, i, *claims):
    eid, a = part(no, i)
    if a["kind"] != "open" or not claims or not all(claims): bad.append(f"{eid}[{i}] claims {claims}")
def ok(name, claim):
    if not claim: bad.append(name)
near = lambda a, b, t=1e-9: abs(a - b) <= t


# ---- 1. why the ratio is fixed
P, Q, R = (.9, 3.1), (2.3, .6), (6.6, 3)
ok("0101 right angle", near(ang(P, Q, R), 90, 1.5))
choice(101, 0, 0, 1, 0); choice(101, 1, 1, 0, 0)
num(102, 5 / 13, 12 / 13, 5 / 12); num(103, 8 / 17, 8 * 51 / 17)
num(104, 21 / 20); a = atan(20 / 21); b = pi / 2 - a
choice(104, 1, *[near(sin(a), v) for v in (sin(b), tan(b), cos(b), cos(a))])
num(105, 12 / sqrt(20**2 - 12**2)); choice(106, 0, 0, 0, 0, 1)
choice(151, 0, 1, 0, 0, 0); choice(152, 0, 0, 1, 0, 0); num(153, 7 / hypot(7, 24)); num(154, 9 / 41)
# ---- 2. a side
num(201, ray((0, 0), 12, 35)[1]); num(202, 9 * S(40) / C(40)); num(203, solve(lambda x: x * S(28) - 7, 1, 99))
num(204, solve(lambda x: x * C(52) - 10, 1, 99), sqrt(solve(lambda x: x * C(52) - 10, 1, 99) ** 2 - 100))
B = ray((0, 0), 20, 33); num(205, 20 + B[0] + B[1], area((0, 0), (B[0], 0), B)); num(206, 1.5 + ray((0, 0), 40, 55)[1])
num(207, 12 * (T(58) - T(50)))
choice(251, 0, 0, 1, 0, 0)
x = solve(lambda x: 5 / x - T(64), .1, 99); choice(252, 0, *[near(x, v) for v in (5 * T(64), 5 / S(64), 5 / T(64), 5 * C(64))])
num(253, 15 * S(28)); num(254, 4.5 / C(18))
# ---- 3. an angle
num(301, solve(lambda t: S(t) - .42, 0, 90), solve(lambda t: T(t) - 2.5, 0, 89)); num(302, ang((8, 0), (0, 0), (8, 5)))
h = sqrt(121 - 36); num(303, ang((6, 0), (0, 0), (6, h)), ang((0, 0), (6, h), (6, 0)))
num(304, ang((12, 0), (0, 0), (12, 5)), ang((0, 0), (12, 5), (12, 0))); num(305, ang((100, 0), (0, 0), (100, 12)), 100 * T(16))
a, b = atan(.8), asin(.8); choice(306, 0, a > b + 1e-9, b > a + 1e-9, near(a, b), 0)
choice(351, 0, 9 > 7, 9 < 7, 0, 0); num(352, solve(lambda t: S(t) - 4 / 9, 0, 90))
ok("0353 radians", round(acos(.6), 2) == .93); choice(353, 0, 0, 0, 0, 1); choice(354, 0, 0, 0, 1, 0)
# ---- 4. combined
choice(401, 0, 1, 0, 0, 0); choice(401, 1, 0, 0, 1, 0); num(402, 24, ang((24, 0), (0, 0), (24, 7)), ang((0, 0), (24, 7), (24, 0)))
A = ray((0, 0), 10, 40); Cx = (A[0] + A[1] / T(62), 0); num(403, dist(A, Cx), Cx[0]); ok("0403 angle", near(ang(A, Cx, (0, 0)), 62))
A, c = (0, 0), (15, 0); D = ray(A, 15 * C(35), 35); t = degrees(acos(9 / 15)); B = ray(A, 9, -t)
ok("0404 right angles", near(ang(A, D, c), 90) and near(ang(A, B, c), 90)); num(404, dist(c, D), ang(B, A, D))
num(405, degrees(acos(5 / 13)))
CD, CB = 8 / T(58), 8 / T(34); A = (0, 8); num(406, CD, CB - CD, ang((CB, 0), A, (CD, 0)), area(A, (CD, 0), (CB, 0)))
num(407, 30 / T(35), 30 / T(20) - 30 / T(35), ang((0, 30), (30, 0), (0, 0)))
choice(451, 0, 0, 1, 0, 0); num(452, degrees(atan(9 / 40))); num(453, degrees(atan(6 * T(50) / 4)))
d = 250 * S(3) / S(40) - 250 * .05 / S(40); choice(454, 0, 0, d < 0, d > .8, 0)

# ---- 5. the angle grows
SOME = [d / 2 for d in range(1, 180)]  # angles to test a general claim on
def always(f): return all(f(d) for d in SOME)
def never(f): return not any(f(d) for d in SOME)
def three(f): return (always(f), not always(f) and not never(f), never(f))
choice(501, 0, S(20) > S(70), S(70) > S(20), 0); choice(501, 1, C(20) > C(70), C(70) > C(20), 0); choice(501, 2, near(S(20), S(70)), near(S(20), C(20)), near(S(20), C(70)))
num(502, 3 * S(90) + 2 * C(0) - 4 * S(0), (T(45) - C(90)) / (2 * S(90)))
s, c, t = S(50), C(50), T(50); choice(503, 0, s < c < t, t < s < c, c < t < s, c < s < t)
shown(504, 0, near(C(90), 0), T(89) > 57, T(89.9) > 570, T(89.99) > 5700)
num(505, 6 * S(25), S(50) / S(25))
choice(506, 0, *three(lambda d: S(d) > C(d) + 1e-12)); choice(506, 1, *three(lambda d: T(d) > S(d))); choice(506, 2, *three(lambda d: S(d) + C(d) < 1))
up = lambda f: all(f(d + .5) > f(d) for d in SOME[:-1]); down = lambda f: all(f(d + .5) < f(d) for d in SOME[:-1])
choice(551, 0, up(S) and up(C) and up(T), down(S) and up(C), up(S) and up(T) and down(C), 0); choice(552, 0, near(C(90), 0), near(C(90), 1), near(C(90), 90), 0)
choice(553, 0, *[near(S(37), v) for v in (C(37), C(53), S(53), S(74))]); choice(554, 0, near(S(60), 2 * S(30)), C(10) < C(80), T(30) > 1, S(89) < 1)
# ---- 6. special angles
num(601, S(30) + C(60), T(60) ** 2, S(45) * C(45)); num(602, 14 * S(30), sqrt(14**2 - (14 * S(30)) ** 2)); num(603, 12 / sqrt(2), 12 * 12 / 2)
num(604, dist(ray((0, 0), 8, 60), (4, 0)), area((0, 0), (8, 0), ray((0, 0), 8, 60))); c = 6 / S(60); num(605, c, sqrt(c * c - 36))
num(606, degrees(acos(6 / (4 * sqrt(3)))), solve(lambda b: 2 * S(b) * C(60) - sqrt(2) / 2, 0, 90))
choice(651, 0, *[near(v, .5) for v in (S(60), C(60), T(45), C(30))]); num(652, hypot(5 * sqrt(2), 5 * sqrt(2)))
choice(653, 0, *[near(T(d), sqrt(3) / 3) for d in (30, 45, 60, 33)]); num(654, area((0, 0), (4 * C(60), 0), ray((0, 0), 4, 60)))
# ---- 7. identities
num(701, solve(lambda d: C(d) - S(25), 0, 90), C(18) / S(72)); a = asin(8 / 17); num(702, cos(a), tan(a)); a = atan(2); num(703, cos(a), sin(a))
shown(704, 0, always(lambda d: near((S(d) + C(d)) ** 2, 1 + 2 * S(d) * C(d))))
f = lambda d: (1 - C(d) ** 2) / (S(d) * C(d)); choice(705, 0, *[always(lambda d: near(f(d), g(d), 1e-7)) for g in (S, lambda d: 1 / T(d), T, lambda d: 1 - T(d))])
num(705, None, S(20) ** 2 + S(70) ** 2, T(20) * T(70)); a = solve(lambda d: C(d) - 2 * S(d), 0, 90); num(706, T(a), S(a) ** 2)
choice(751, 0, *[near(S(48) ** 2 + C(48) ** 2, v) for v in (1, S(96), 48)], 0); num(752, sin(acos(.8))); num(753, T(degrees(asin(12 / 13))))
choice(754, 0, *[always(g) for g in (lambda d: near(S(d) + C(d), 1), lambda d: near(S(90 - d), S(d)), lambda d: near(T(d), S(d) * C(d)), lambda d: near(1 - S(d) ** 2, C(d) ** 2))])
# ---- 8. combined
choice(801, 0, *[near(10 * S(60), v, 1e-12) for v in (8.66, 5 * sqrt(3), 8.6602540, 5 * 1.732)])
P, Q, R = (0, 0), (12, 0), ray((0, 0), 12 * C(30), 30); num(802, dist(P, Q) + dist(Q, R) + dist(P, R), R[1])
a = 7; A = area((0, 0), (a, 0), ray((0, 0), a, 60)); h = 2 * A / a
choice(803, 0, *[near(h, v) for v in (a / 2, a * sqrt(3), a * sqrt(3) / 2, a * a * sqrt(3) / 4)]); choice(803, 1, *[near(A, v) for v in (a * a * sqrt(3) / 4, a * a * sqrt(3) / 2, a * sqrt(3) / 4, a * a / 2)])
num(803, None, None, solve(lambda a: area((0, 0), (a, 0), ray((0, 0), a, 60)) - 9 * sqrt(3), 0, 99))
A = ray((0, 0), 8, 30); K = (A[0] + A[1], 0); ok("0804 angle", near(ang(A, K, (0, 0)), 45)); num(804, dist(A, K), K[0])
def bisect(a): A, K, B = (0, a), (0, 0), (a * T(60), 0); D = (a * T(30), 0); ok("0805 bisector", near(ang(K, A, D), ang(D, A, B))); return A, B, D
A, B, D = bisect(5); shown(805, 0, near(dist(B, D), 2 * D[0])); choice(805, 1, *[near(D[0], v) for v in (5 * sqrt(3), 5 * sqrt(3) / 3, 2.5, 5 * sqrt(3) / 2)])
A, B, D = bisect(6); num(805, None, None, area(A, B, D))
A, B = (0, 0), (12, 0); K = ray(A, sqrt(144 - 16), degrees(asin(1 / 3))); ok("0806 right", near(ang(A, K, B), 90)); num(806, dist(B, K), dist(A, K), K[1])
choice(851, 0, 0, not near(6 * S(60), 3 * sqrt(3)), not near(3 * sqrt(3), 5.2), 0); num(852, solve(lambda a: a * S(60) - 5 * sqrt(3), 0, 99)); num(853, 20 / sin(acos(.6))); num(854, 4 * S(60) + 2 * T(60))

# ---- report
for eid, e in EX.items():
    for i in range(len(e["parts"])):
        if (eid, i) not in seen: bad.append(f"{eid}[{i}] is not checked")
print(f"{len(EX)} exercises, {len(seen)} answers checked")
print("\n".join(bad) if bad else "ok")
raise SystemExit(1 if bad else 0)
