"""Numbers and identities quoted in src/content/formulas. Run: uv run --with sympy --with numpy python scripts/verify/formulas.py
near(name, computed, quoted, tol): quoted is what the page says. same(name, a, b): symbolic identity."""
import cmath, math
import numpy as np
import sympy as sp
from math import sqrt, log, exp, pi, sin, cos, tan, asin, acos, atan2, degrees, radians
bad, count = [], 0
def near(name, value, quoted, tol=1e-9):
    global count; count += 1
    if abs(value - quoted) > tol: bad.append(name); print('BAD', name, value, quoted)
def same(name, a, b):
    global count; count += 1
    if sp.simplify(sp.sympify(a) - sp.sympify(b)) != 0: bad.append(name); print('BAD', name, a, b)
cis = lambda d: cmath.rect(1, radians(d))
x, q, n, a, b = sp.symbols('x q n a b', positive=True)

# ---- sequences
near('f-stops 8 steps', sqrt(2) ** 8, 16); near('f 2 to 8', (8 / 2) ** 2, 16); near('a11', 48 * .5 ** 6, .75)
for k, f in enumerate((1.4, 2, 2.8, 4, 5.6, 8, 11, 16), 1): near(f'f-stop {f}', sqrt(2) ** k, f, .35)
near('+50 -50', 100 * 1.5 * .5, 75); near('gm 4 9', sqrt(36), 6); near('16:9 gm', sqrt(4 / 3 * 2.35), 1.77, .005); near('16:9', 16 / 9, 1.78, .005)
near('4:3 on 16:9', (4 / 3) / (16 / 9), .75); near('2.35 on 16:9', (16 / 9) / 2.35, .76, .005)
assert sp.solve(sp.Eq((x + 4) ** 2, x * (x + 16)), x) == [2]
near('27', 1 + 2 * 1 + 2 * 3 + 2 * 9, 27); near('255', sum(2 ** i for i in range(8)), 255)
near('saving', sum(300 * 1.0025 ** i for i in range(60)), 19394, .5); near('624', 4 + 20 + 100 + 500, 624)
near('meter', 18612 - 18240, 372); near('cases', 5260 - 5200, 60)
S = lambda m: 5 * 3 ** m - 5
near('S0', S(0), 0); near('a2', S(2) - S(1), 30); near('S2', S(2), 40)
near('alternating', 1 / (1 + .5), 2 / 3); near('partial 4', 1 - .5 + .25 - .125, .625)
near('perpetuity', (4 / 1.04) / (1 - 1 / 1.04), 100); near('after 100y', 100 / 1.04 ** 100, 2, .03); near('at 2%', 4 / .02, 200)
near('0.2727', .27 / .99, 3 / 11)
same('sum', sum(a * q ** i for i in range(6)), a * (q ** 6 - 1) / (q - 1))
# ---- complex
c = lambda z, w, name, t=1e-9: near(name, abs(z - w), 0, t)
c(1j ** 3, -1j, 'i^3', 1e-12); near('2027 mod 4', 2027 % 4, 3); c(sum(1j ** (k % 4) for k in range(1, 2028)), -1, 'sum i^k', 1e-9); near('stepper', 7.2 / 4, 1.8); near('teeth', 360 / 50, 7.2)
c((3 + 2j) * (3 - 2j), 13, '13'); near('z=4+3i', abs(4 + 3j) ** 2, 25)
near('qam', abs(2.3 + .6j - (3 + 1j)), .81, .005); near('qam2', abs(2.3 + .6j - (1 + 1j)), 1.36, .005)
assert min([complex(u, v) for u in (-3, -1, 1, 3) for v in (-3, -1, 1, 3)], key=lambda w: abs(w - (2.3 + .6j))) == 3 + 1j
c(1j * (4 + 3j), -3 + 4j, 'turn'); near('sqrt50', abs(-7 + 1j) ** 2, 50)
near('robot', degrees(atan2(-3, -3)) % 360, 225); c(2 * cis(120), -1 + sqrt(3) * 1j, '2cis120'); near('53', degrees(atan2(4, 3)), 53, .2)
c((2 + 1j) * (1 + 1j), 1 + 3j, '(2+i)z'); c(.707 * cis(95) / (.5 * cis(-40)), -1 + 1j, 'wifi', .001)
for v, w in ((8 ** .5 * cis(105), -.73 + 2.73j), (8 ** .5 * cis(-15), 2.73 - .73j)): c(v, w, 'equilateral', .005); near('eq side', abs(v - (2 + 2j)), 8 ** .5)
near('Z', abs(3 + 4j), 5); near('I', 230 / 5, 46); near('lag', degrees(atan2(4, 3)), 53.1, .05); assert 1 / 7 < 53.13 / 360 < 1 / 6.5
near('iss 16', 22.9 * 16, 366.4); near('iss 3', 22.9 * 3, 68.7); c((sqrt(3) + 1j) ** 6, -64, '-64')
for d in (30, 150, 270): c((2 * cis(d)) ** 3, 8j, 'root')
near('bolts', 2 * 57.15 * sin(radians(36)), 67.2, .05); near('bolt r', 114.3 / 2, 57.15)
for d in (60, 180, 300): c((2 * cis(d)) ** 3, -8, 'root -8')
poly = lambda m, r=1: m / 2 * r * r * sin(2 * pi / m)
for m, v, t in ((6, 2.598, 5e-4), (12, 3, 1e-12), (96, 3.1394, 5e-5), (192, 3.1410, 5e-5), (3072, 3.14159, 5e-6)): near(f'polygon {m}', poly(m), v, t)
near('hexagon', poly(6, 2), 10.39, .005); near('z^8=16', poly(8, 16 ** .125), 5.66, .005); assert poly(6, 64) > 10000
near('bisector', abs(2 + 1j), abs(2 + 1j - (4 + 2j))); near('2x+y', 2 * 2 + 1, 5)


print(count, 'checks,', len(bad), 'bad'); raise SystemExit(bool(bad))
