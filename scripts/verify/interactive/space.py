"""Independent check of the numbers in src/data/guides/space/**. Every solid is rebuilt from the givens with
coordinates, every angle and distance is measured there, and each result must appear in the lesson as written.
Run: uv run --with sympy --with numpy python scripts/verify/interactive/space.py"""
import json, pathlib
from guide_text import guide_text
import numpy as np
from math import sqrt, sin, cos, tan, atan, asin, degrees as deg, radians as rad, pi
from sympy import symbols, simplify, sin as Sin, cos as Cos, tan as Tan, trigsimp, sqrt as Sqrt, Rational as R

ROOT = pathlib.Path(__file__).resolve().parents[3] / 'src/data/guides/space'
text, count = '', 0
def unit(name):
    global text, answers, tests, targets
    path = ROOT / f'{name}.json'
    steps = json.loads(path.read_text(encoding='utf8'))['steps']
    behavior = ROOT.parent.parent / 'interactive/space' / f'{name}.ts'
    text = guide_text(path) + (behavior.read_text(encoding='utf8') if behavior.exists() else '')
    answers = [a for s in steps if s['kind'] == 'input' for a in [s['answer'], *s['wrong']]]
    targets = [(p["id"], p["target"]) for s in steps if s["kind"] == "manipulate" for p in s["widget"]["params"]]
    tests = [t for s in steps if s['kind'] == 'manipulate' for rule in [s['goal'], *(n.get('when', {}) for n in s['near'])] for t in rule.get('tests', [])]
def ok(got, want, *seen, tol=1e-6):
    """got is computed here; want is what the lesson says; seen = text that must be in the lesson."""
    global count; count += 1
    assert abs(float(got) - float(want)) < tol, f'{got} != {want} ({seen})'
    for s in seen:
        if s.startswith('value: '):
            assert any(a['value'] == float(s[7:]) for a in answers), s
        elif s.startswith('display: '):
            assert any(a.get('display') == s[9:] for a in answers), s
        elif s.startswith('sqrt('):
            assert any(abs(a['value'] - sqrt(int(s[5:-1]))) < 1e-10 for a in answers), s
        elif s.startswith('target '):
            param, value = s[7:].split(': ')
            assert (param, float(value)) in targets, s
        elif ' === ' in s:
            param, n = s.split(' === ')
            assert dict(param=param, op='eq', value=float(n)) in tests, s
        else:
            assert s in text, f'not in the lesson: {s}'
def d1(got, want, *seen): ok(got, want, *(seen or (f'{want}',)), tol=0.0501)
P = lambda *v: np.array(v, float)
L = lambda a, b: float(np.linalg.norm(b - a))
def ang(a, v, b): x, y = a - v, b - v; return deg(np.arccos(np.clip(x @ y / np.linalg.norm(x) / np.linalg.norm(y), -1, 1)))
def area(a, b, c): return float(np.linalg.norm(np.cross(b - a, c - a)) / 2)
def vol(s, a, b, c): return abs(float(np.dot(s - a, np.cross(b - a, c - a)))) / 6
def nrm(a, b, c): n = np.cross(b - a, c - a); return n / np.linalg.norm(n)
def foot(p, a, b, c): n = nrm(a, b, c); return p - ((p - a) @ n) * n
def on_line(p, a, b): u = (b - a) / L(a, b); return a + ((p - a) @ u) * u
def line_plane(p, q, a, b, c): return deg(asin(abs((q - p) @ nrm(a, b, c)) / L(p, q)))
def planes(t1, t2): return deg(np.arccos(abs(nrm(*t1) @ nrm(*t2))))
def box(a, b, h):
    A, B, C, D = P(0, 0, 0), P(a, 0, 0), P(a, b, 0), P(0, b, 0); return A, B, C, D, *(x + P(0, 0, h) for x in (A, B, C, D))

# ---------- 01-angles-in-solids/01-line-and-base
unit('01-angles-in-solids/01-line-and-base')
A, B, C, D, A1, B1, C1, D1 = box(12, 16, 15)
walk = lambda t: P(12, t, 0) if t <= 16 else P(28 - t, 16, 0)
best = min(range(29), key=lambda t: ang(C1, A, walk(t)))
ok(best, 16, 't === 16'); d1(ang(C1, A, C), 36.9); d1(ang(C1, A, B), 61.3); d1(ang(C1, A, D), 50.2); d1(line_plane(A, C1, A, B, C), 36.9)
ok(L(A, C), 20); ok(L(A, C1), 25); ok(12 + 16, 28); ok(L(A, C)**2, 400)
A, B, C, D = P(-4.5, -6, 0), P(4.5, -6, 0), P(4.5, 6, 0), P(-4.5, 6, 0); S, O = P(0, 0, 10), P(0, 0, 0)
assert L(A, B) == 9 and L(B, C) == 12
ok(line_plane(S, C, A, B, C), 53.1301, 'value: 53.1301', tol=1e-4); ok(ang(O, S, C), 36.8699, 'value: 36.8699', tol=1e-4); ok(L(O, C), 7.5)
ok(deg(atan(10 / 15)), 33.6901, 'value: 33.6901', tol=1e-4); ok(deg(atan(10 / 6)), 59.0362, 'value: 59.0362', tol=1e-4); ok(deg(atan(10 / 4.5)), 65.7723, 'value: 65.7723', tol=1e-4)
A, B, C, S = P(0, 0, 0), P(15, 0, 0), P(15, 20, 0), P(0, 0, 10)
ok(L(A, C), 25); d1(ang(A, S, C), 68.2); d1(line_plane(S, C, A, B, C), 21.8)

# ---------- 02-line-and-side-face
unit('01-angles-in-solids/02-line-and-side-face')
A, B, C, D, A1, B1, C1, D1 = box(8, 5, 12)
ok(L(foot(A, B, C, C1), B), 0); ok(L(B, C1), 13); ok(L(A, C)**2, 89); d1(line_plane(A, C1, B, C, C1), 31.6); d1(line_plane(A, C1, A, B, C), 51.8)
ok((A1 - B) @ (C - B), 0, "גם $BA'$ מאונך"); assert abs((A1 - B) @ (B1 - B)) > 1
A, B, C, D = P(0, 0, 0), P(7, 0, 0), P(7, 6, 0), P(0, 6, 0); S = P(0, 0, 8)
ok((D - C) @ (D - A), 0); ok((D - C) @ (S - A), 0); d1(ang(C, A, D), 49.4)
ok(line_plane(S, C, S, A, D), 34.9920, 'value: 34.9920', tol=1e-4); ok(L(S, D), 10); ok(90 - 34.9920, 55.0080, 'value: 55.0080', tol=1e-4)
ok(deg(atan(7 / 8)), 41.1859, 'value: 41.1859', tol=1e-4); ok(deg(atan(7 / 6)), 49.3987, 'value: 49.3987', tol=1e-4); ok(line_plane(S, C, A, B, C), 40.9489, 'value: 40.9489', tol=1e-3)
A, B, C = P(0, 0, 0), P(15, -8, 0), P(15, 8, 0); B1 = B + P(0, 0, 6); M = (B + C) / 2
ok(L(A, B), 17); ok(L(A, C), 17); ok(L(B, C), 16); ok(L(foot(A, B, C, B1), M), 0); ok(L(A, M), 15); ok(L(M, B1), 10); d1(line_plane(A, B1, B, C, B1), 56.3); ok(17**2 - 16**2, 33)

# ---------- 03-three-perpendiculars
unit('01-angles-in-solids/03-three-perpendiculars')
A, B, C, S = P(0, 0, 0), P(6, -3, 0), P(6, 8, 0), P(0, 0, 8)
K = on_line(A, B, C); ok(L(B, K), 3, 'p === 3'); ok(ang(A, K, C), 90); ok(ang(S, K, C), 90); assert ang(A, B, C) < 90
ok(L(A, K), 6); ok(L(S, K), 10); ok(L(B, C), 11); ok(area(S, B, C), 55, "display: 55"); ok(11 * 8 / 2, 44, 'value: 44'); ok(area(A, B, C), 33, 'value: 33'); ok(11 * 14 / 2, 77, 'value: 77'); ok(11 * 10, 110)
for p in range(11): assert (ang(A, P(6, -3 + p, 0), C) < 89.9) == (p < 3) and (ang(A, P(6, -3 + p, 0), C) > 90.1) == (p > 3)
A, B, C, D, S = P(0, 0, 0), P(6, 0, 0), P(6, 8, 0), P(0, 8, 0), P(0, 0, 15)
for t in ((S, A, B), (S, B, C), (S, D, C), (S, A, D)): ok(ang(*t), 90)
ok(area(S, C, D), 51, "display: 51"); ok(L(S, D), 17); ok(6 * 15 / 2, 45, 'value: 45'); ok(8 * 17 / 2, 68, 'value: 68'); ok(6 * 8 / 2, 24)
A, S = P(0, 0, 0), P(0, 0, 12); B, C = P(5, -12, 0), P(5, 12, 0); ok(L(A, B), 13); ok(L(B, C), 24); K = (B + C) / 2; ok(L(A, K), 5); ok(L(S, K), 13); ok(area(S, B, C), 156, '$156$')
x = (49 + 64 - 81) / 16; A = P(0, 0, 0); h = sqrt(49 - x * x); B, C, S = P(h, 0, 0), P(h, 8, 0), P(0, x, 24); A = P(0, x, 0)
ok(L(A, B), 7); ok(L(A, C), 9); K = (B + C) / 2; ok(L(A, K), 7); ok(L(S, K), 25); ok(L(B, on_line(A, B, C)), 2, 'במרחק $2$'); assert abs(ang(A, K, C) - 90) > 1

# ---------- 04-angle-between-planes
unit('01-angles-in-solids/04-angle-between-planes')
A, B, C, D = P(-8, -6, 0), P(8, -6, 0), P(8, 6, 0), P(-8, 6, 0); S, O = P(0, 0, 6), P(0, 0, 0); q = lambda t: P(8, -6 + t, 0)
ok(L(A, B), 16); ok(L(B, C), 12); d1(planes((S, B, C), (A, B, C)), 36.9); ok(planes((S, C, D), (A, B, C)), 45); ok(max(range(12), key=lambda t: ang(S, q(t), O)), 6); ok(ang(O, q(6), C), 90)
d1(line_plane(S, B, A, B, C), 31, r'\angle SPO=31^\circ'); ok(deg(atan(.6)), 30.9638, 'value: 30.9638', tol=1e-4); ok(L(O, C), 10); ok(deg(atan(6 / 12)), 26.5651, 'value: 26.5651', tol=1e-4)
n = nrm(S, B, C); n = n * np.sign(n[0]); ok(n[0], .6, '0.6 * Math.cos(e)'); ok(n[2], .8); ok(n[1], 0)
A, B, C = P(0, 0, 0), P(12, -9, 0), P(12, 16, 0); K, M = on_line(A, B, C), (B + C) / 2
ok(L(A, B), 15); ok(L(A, C), 20); ok(ang(B, A, C), 90); ok(L(B, C), 25); ok(L(K, P(12, 0, 0)), 0); ok(L(M, P(12, 3.5, 0)), 0); ok(L(A, K), 12); ok(L(A, M), 12.5)
A1 = P(0, 0, 8); d1(planes((A1, B, C), (A, B, C)), 33.7); assert ang(A1, K, A) > max(ang(A1, B, A), ang(A1, M, A))
ok(planes((P(0, 0, 12 * sqrt(3)), B, C), (A, B, C)), 60, r'display: 12\sqrt{3}'); d1(12 * sqrt(3), 20.8)
A, B, C, D, S = P(0, 0, 0), P(15, 0, 0), P(15, 20, 0), P(0, 20, 0), P(0, 0, 12); O = C / 2
ok(L(B, D), 25); ok(L(A, O), 12.5); d1(ang(S, O, A), 43.8); assert abs(ang(A, O, B) - 90) > 1; ok(L(A, on_line(A, B, D)), 12); ok(planes((S, B, D), (A, B, D)), 45)

# ---------- 05-foot-of-height
unit('01-angles-in-solids/05-foot-of-height')
A, B, C, O, S = P(-8, -4, 0), P(8, -4, 0), P(4, 4, 0), P(0, -3, 0), P(0, -3, 4)
for X in (A, B, C): ok(L(O, X)**2, 65); ok(L(S, X), 9)
assert max(ang(A, B, C), ang(B, C, A), ang(C, A, B)) < 90; g = (A + B + C) / 3; assert 1 <= g[0] <= 3 and -2 <= g[1] <= -1
for x in range(-6, 7):
    for y in range(-4, 4):
        l = [L(P(x, y, 4), X) for X in (A, B, C)]; assert (max(l) - min(l) < 1e-9) == ((x, y) == (0, -3))
C, A, B = P(-7.5, -4, 0), P(7.5, -4, 0), P(-7.5, 4, 0); ok(L(A, B), 17)
for x in np.arange(-6.5, 4):
    for y in range(-3, 3):
        s = [L(P(x, y, 0), on_line(P(x, y, 0), *e)) for e in ((A, B), (B, C), (C, A))]; ins = 8 * (x + 7.5) + 15 * (y + 4) < 120
        ok(abs(120 - 8 * (x + 7.5) - 15 * (y + 4)) / 17, s[0]); assert (ins and max(s) - min(s) < 1e-9) == (x == -4.5 and y == -1)
S = P(-4.5, -1, 3)
for e in ((A, B), (B, C), (C, A)): ok(planes((S, *e), (A, B, C)), 45)
C, B, A, O, S = P(0, 0, 0), P(0, 16, 0), P(12, 0, 0), P(6, 8, 0), P(6, 8, 24)
for X in (A, B, C): ok(L(S, X), 26)
ok(L(O, A), 10); ok(26**2 - 20**2, 276, 'sqrt(276)'); ok((12 + 16 - 20) / 2, 4); ok(676 - 16, 660, 'sqrt(660)'); ok(676 - 144, 532, 'sqrt(532)'); ok(planes((S, A, B), (A, B, C)), 90)
ok(sqrt(100 - 36), 8); ok(10 * 10 * 12 / (4 * 48), 6.25, '=6.25$'); ok(sqrt(16.25**2 - 6.25**2), 15); ok(sqrt(16.25**2 - (16 / 3)**2), 15.35, '15.35', tol=.005); ok(16 / 3, 5.33, '5.33', tol=.005)
ok(10**2 + 24**2, 26**2); ok(2 * 120 / 60, 4); ok(4 * tan(pi / 3), 4 * sqrt(3)); ok(4 * sqrt(3), 6.93, '6.93', tol=.005)

# ---------- 06-exam-angles
unit('01-angles-in-solids/06-exam-angles')
A, B, C, D, S, H, N = P(-8, 0, 0), P(8, 0, 0), P(8, 6, 0), P(-8, 6, 0), P(0, 0, 15), P(0, 0, 0), P(0, 6, 0)
ok(L(S, A), 17); ok(L(S, B), 17); ok(L(A, B), 16); ok(L(H, C), 10); ok(17**2 - 16**2, 33); ok(L(A, C)**2, 292); ok(planes((S, A, B), (A, B, C)), 90)
ok(line_plane(S, C, A, B, C), ang(S, C, H)); d1(ang(S, C, H), 56.3); ok(planes((S, C, D), (A, B, C)), ang(S, N, H)); ok(ang(S, N, H), 68.1986, 'value: 68.1986', tol=1e-4)
ok(planes((S, B, C), (A, B, C)), ang(S, B, H)); ok(ang(S, B, H), 61.9275, 'value: 61.9275', tol=1e-4); ok(line_plane(S, C, S, A, B), ang(C, S, B)); ok(ang(C, S, B), 19.4400, 'value: 19.4400', tol=1e-4)
ok(ang(N, S, H), 21.8014, 'value: 21.8014', tol=1e-4); ok(deg(atan(5)), 78.6901, 'value: 78.6901', tol=1e-4); ok(ang(S, C, H), 56.3099, 'value: 56.3099', tol=1e-4); ok(ang(S, C, B), 70.56, 'value: 70.5600', tol=1e-4); ok(deg(asin(6 / 17)), 20.6673, 'value: 20.6673', tol=1e-4); ok(ang(S, B, C), 90)

# ---------- 02-areas-and-volumes/01-prism
unit('02-areas-and-volumes/01-prism')
ok(sqrt(64 + 225), 17); ok(8 + 15 + 17, 40); ok(40 * 9, 360); ok(60 * 9, 540); ok(360 + 120, 480, "display: 480"); ok(360 + 60, 420); ok(360 + 240, 600)
ok(sqrt(169 - 25), 12); ok(60 * 20, 1200, "display: 1200"); ok(10 * 13 / 2 * 20, 1300, 'value: 1300'); ok(10 * 12 * 20, 2400); ok(200 * 12 / 3, 800); ok(1200 / 3, 400)
A, B, C = P(0, -5, 0), P(0, 5, 0), P(0, 0, 12); ok(L(A, C), 13); ok(L(B, C), 13)
ok(2 * 36 + 24 * 5, 192); ok(36 * 5, 180); ok(192 / 24, 8); ok((192 - 36) / 24, 6.5)
ok(12 * 10 / 2, 60); ok(32 * 5 + 120, 280); ok(12 * 8 / 2, 48); ok(160 + 96, 256)

# ---------- 02-pyramid
unit('02-areas-and-volumes/02-pyramid')
S, O, B, C = P(0, 0, 7), P(0, 0, 0), P(6, -6, 0), P(6, 6, 0); M = (B + C) / 2
ok(L(S, C), 11); ok(L(S, M)**2, 85); ok(144 * 7 / 3, 336, "display: 336"); ok(144 * sqrt(85) / 3, 48 * sqrt(85)); ok(144 * 11 / 3, 528); ok(12 * 7 / 3, 28); ok(L(O, C), 6 * sqrt(2)); ang(S, M, C)
A, B, C, D, S = P(-10, -7, 0), P(10, -7, 0), P(10, 7, 0), P(-10, 7, 0), P(0, 0, 24)
ok(L(A, B), 20); ok(L(B, C), 14); ok(L(S, (B + C) / 2), 26); ok(L(S, (A + B) / 2), 25); ok(L(S, C)**2, 725); ok(L(O, C)**2, 149)
lat = area(S, A, B) + area(S, B, C) + area(S, C, D) + area(S, D, A); ok(lat, 864, "display: 864"); ok(20 * 26 + 14 * 25, 870); ok(lat / 2, 432); ok(34 * 24, 816); ok(lat * 2, 1728); ok(lat + 280, 1144); ok(2 * vol(S, A, B, C), 2240); ok(2 * area(S, A, B), 500)
ok(4 * 30 * 17 / 2, 1020); ok(900 * 17 / 3, 5100); ok(sqrt(17**2 - 15**2), 8); ok(900 * 8 / 3, 2400)

# ---------- 03-trig-in-the-base
unit('02-areas-and-volumes/03-trig-in-the-base')
ok(35 * sin(rad(30)), 17.5); ok(35 * sin(rad(45)), 24.75, '24.75', tol=.005)
A, B, C = P(0, 0, 0), P(15, 0, 0), P(8 * cos(pi / 3), 8 * sin(pi / 3), 0)
ok(L(B, C), 13, "display: 13"); ok(area(A, B, C), 30 * sqrt(3)); ok(ang(B, A, C), 60); assert max(ang(A, B, C), ang(B, C, A)) < 90
ok(sqrt(289), 17); ok(sqrt(49), 7); ok(289 + 120, 409, 'sqrt(409)'); ok(36 * 4, 144); ok(area(A, B, C) * 4, 120 * sqrt(3))
at = lambda t: P(10 * cos(rad(t)), 10 * sin(rad(t)), 0); B, C = at(210), at(330)
for t in range(0, 181, 5): ok(ang(B, at(t), C), 60); ok(ang(at(t), B, C), (t + 30) / 2)
ok(ang(at(30), C, B), 90); ok(ang(at(150), B, C), 90); ok(L(at(30), B), 20); ok(L(B, C) / sin(pi / 3), 20)
ok(8 * sqrt(3) / sin(pi / 3), 16); ok(sqrt(289 - 64), 15); ok(289 - 256, 33, 'sqrt(33)'); ok(289 - 48, 241, 'sqrt(241)'); ok(289 - 192, 97, 'sqrt(97)')
d1(15 * 13 / 2 * sin(pi / 3), 84.4); d1(15 * 13 / 2 * sin(pi / 3) * 2, 168.9); d1(60 * sqrt(3), 103.9); ok(30 * sqrt(3) * 6 / 3, 60 * sqrt(3))

# ---------- 04-from-angle-to-volume
unit('02-areas-and-volumes/04-from-angle-to-volume')
B, C, D, O, S = P(7, -7, 0), P(7, 7, 0), P(-7, 7, 0), P(0, 0, 0), P(0, 0, 7)
ok(planes((S, B, C), (B, C, D)), 45); d1(line_plane(S, C, B, C, D), 35.3); d1(7 * sqrt(2), 9.9); assert abs(ang(P(0, 0, 10), C, O) - 45) < .5
a = symbols('a', positive=True); t30, t60 = 1 / Sqrt(3), Sqrt(3)
assert simplify(a * Sqrt(2) / 2 * t60 - a * Sqrt(6) / 2) == 0 and simplify(a * Sqrt(2) / 2 * t30 - a * Sqrt(6) / 6) == 0 and simplify(a**2 * a * Sqrt(6) / 6 / 3 - a**3 * Sqrt(6) / 18) == 0
ok(12**3 / 18, 96); ok(12**3, 1728); ok(1728 / 3, 576)
x, S, B, C = 1, P(0, 0, tan(pi / 3) / 2), P(.5, -.5, 0), P(.5, .5, 0); ok(L(S, (B + C) / 2), 1); ok(4 * area(S, B, C), 2); ok(4 * area(S, B, C) + 1, 3)
B, C, S, D = P(5, -12, 0), P(5, 12, 0), P(0, 0, 5 * sqrt(3)), P(-5, 12, 0)
ok(planes((S, B, C), (B, C, D)), 60); ok(2 * vol(S, B, C, D), 400 * sqrt(3)); d1(400 * sqrt(3), 692.8); ok(240 * 12 / 3, 960); ok(240 * 13 / 3, 1040); ok(240 * 5, 1200); ok(240 * 5 / sqrt(3) / 3, 400 / sqrt(3)); ok(L(P(0, 0, 0), C), 13)
d1(100 * 5 * sqrt(3) / 3, 288.7); ok(5 * sqrt(2) * sqrt(3), 5 * sqrt(6)); d1(500 * sqrt(6) / 3, 408.2); ok(500 * sqrt(6) / 3 / (500 * sqrt(3) / 3), sqrt(2))

# ---------- 05-letters-and-angles
unit('02-areas-and-volumes/05-letters-and-angles')
ok(10 * sin(rad(45)), 7.07, '7.07', tol=.005); ok(10 * cos(rad(60)), 5); ok(10 * sin(rad(60)), 8.66, '8.66', tol=.005)
al, be, c, d, b = symbols('alpha beta c d b', positive=True)
assert simplify((d * Cos(be))**2 / 2 * d * Sin(be) - d**3 * Cos(be)**2 * Sin(be) / 2) == 0
side = 1; h = sqrt(2); ok(sqrt(2 + h * h), 2); ok(side * side * h, .5 * 8 * .5 * sqrt(2) / 2); ok(ang(P(1, 1, h), P(0, 0, 0), P(1, 1, 0)), 45); ok(.5 * 2 * .5 * sqrt(2) / 2, sqrt(2) / 4)
for x, y, cc in ((.5, .7, 3), (1.1, .4, 2)):   # numeric rebuild of the two-angle pyramid
    A, C, B = P(0, 0, 0), P(cc * cos(x), 0, 0), P(cc * cos(x), cc * sin(x), 0); S = P(0, 0, L(A, C) * tan(y))
    ok(L(A, B), cc); ok(ang(A, C, B), 90); ok(planes((S, B, C), (A, B, C)), deg(y)); V = cc**3 / 6 * sin(x) * cos(x)**2 * tan(y); ok(vol(S, A, B, C), V); ok(V, cc**3 / 12 * sin(2 * x) * cos(x) * tan(y)); ok(cos(x)**2 * tan(x), sin(x) * cos(x))
    A, B, S = P(0, 0, 0), P(cc * cos(y), 0, 0), P(0, 0, cc * sin(y)); C = B + P(0, L(A, B), 0); ok(L(S, B), cc); ok(ang(S, B, A), deg(y)); ok(vol(S, A, B, C), cc**3 / 6 * cos(y)**2 * sin(y))

# ---------- 06-distance-by-volume
unit('02-areas-and-volumes/06-distance-by-volume')
A, B, C, S = P(0, 0, 0), P(2, 0, 0), P(0, 4, 0), P(0, 0, 6); ok(vol(S, A, B, C), 8)
ok(area(A, B, C), 4); ok(area(S, A, B), 6); ok(area(S, A, C), 12); ok(area(S, B, C), 14); F = foot(A, S, B, C); ok(L(A, F), 12 / 7); ok(12 / 7, 1.71, '1.71', tol=.005)
A, B, C, S = P(0, 0, 0), P(9, 0, 0), P(9, 10, 0), P(0, 0, 12)
ok(vol(S, A, B, C), 180, "display: 180"); ok(45 * 12, 540); ok(90 * 12 / 3, 360); ok(90 * 12, 1080); ok(ang(S, B, C), 90); ok(L(S, B), 15); ok(area(S, B, C), 75); ok(180 / 75, 2.4); ok(60 / 75, .8)
F = foot(A, S, B, C); ok(L(A, F), 7.2); ok(L(B, F), 5.4, 'target f: 5.4'); ok(L(F, on_line(F, S, B)), 0)
A, B, C, D, A1, *_ = box(8, 12, 4); ok(area(A1, B, D), 56); ok(L(A, foot(A, A1, B, D)), 24 / 7); ok(vol(A1, A, B, D), 64); ok(3 * 128 / 56, 48 / 7); ok(3 * 384 / 56, 144 / 7); ok(64 / 56, 8 / 7); ok(24 / 7, 3.43, '3.43', tol=.005)
A, B, C, S = P(0, 0, 0), P(15, -8, 0), P(15, 8, 0), P(0, 0, 8); K = P(15, 0, 0)
ok(L(A, B), 17); ok(vol(S, A, B, C), 320); ok(L(S, B), 18.79, '18.79', tol=.005); d1(8 * L(S, B), 150.3); ok(960 / (8 * L(S, B)), 6.39, '6.39', tol=.005); ok(L(S, K), 17); ok(area(S, B, C), 136); ok(L(A, foot(A, S, B, C)), 7.06, '7.06', tol=.005)

# ---------- 07-similar-solids
unit('02-areas-and-volumes/07-similar-solids')
ks = [round(.1 + .05 * i, 2) for i in range(18)]; ok(min(ks, key=lambda k: abs(k**3 - .5)), .8, 'k === 0.8'); ok(.8**3, .512, '51.2'); ok(.5**3, .125); d1(100 * .7**2, 49, 'k === 0.7')
ok(320 * R(27, 64), 135); ok(320 - 135, 185, "display: 185"); ok(320 * R(7, 16), 140); ok(320 * R(1, 64), 5); ok(320 / 4, 80)
ok(R(2, 5)**2, R(4, 25)); ok(R(2, 5)**3, R(8, 125)); ok(1 - R(8, 125), R(117, 125)); ok(20 - 20 * R(3, 5), 8, "display: 8"); ok(20 * R(9, 25), 7.2); ok(20 - 7.2, 12.8)
ok(256 / 64, 4); ok(256 * R(27, 64), 108); ok(256 - 108, 148)

# ---------- 08-exam-volumes
unit('02-areas-and-volumes/08-exam-volumes')
A, B, C = P(0, 0, 0), P(15, -8, 0), P(15, 8, 0); A1 = P(0, 0, 5 * sqrt(3)); M = P(15, 0, 0)
ok(L(A, B), 17); ok(L(B, C), 16); ok(planes((A1, B, C), (A, B, C)), 30); ok(ang(A1, M, A), 30); V = area(A, B, C) * L(A, A1); ok(V, 600 * sqrt(3)); ok(vol(A1, A, B, C), 200 * sqrt(3)); ok(136 * 5, 680); ok(240 * 5, 1200)
ok(L(A1, M), 10 * sqrt(3)); ok(area(A1, B, C), 80 * sqrt(3)); ok(L(A, foot(A, A1, B, C)), 7.5); ok(15 * sin(pi / 6), 7.5); ok(4800 / 600, 8); ok(7.5 * 2, 15, "display: 15"); ok(8 * 7.5, 60); ok(3 * V / (80 * sqrt(3)), 22.5)
B1, C1 = B + A1, C + A1; ok(vol(A1, B, C, C1) + vol(A1, B, C1, B1), 400 * sqrt(3)); ok(L(foot(A, A1, B, C), on_line(A, A1, M)), 0)
print('ok', count, 'checks')
