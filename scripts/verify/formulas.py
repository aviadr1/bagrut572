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

# complex-sequences
near('44.1kHz phase', 440 * 360 / 44100, 3.59, .005); near('decay', 1000 ** (-1 / 44100), .99984, .00001)
near('5 roots', abs(sum(cis(72 * k) for k in range(5))), 0, 1e-9); near('area ratio', 1.25 ** 6, 3.81, .005)

# exp-log
near('mouse', 70 * .03 ** .75, 5, .1); near('elephant', 70 * 5000 ** .75, 41600, 50); near('mass', 5000 / .03, 167000, 400)
near('8^x', 8 ** (-1 / 6), 2 ** -.5, 1e-9); near('3 dB', 10 * math.log10(2), 3, .02)
near('log2 1000', math.log2(1000), 9.97, .005); same('digits', len(str(2 ** 100)), 31)
near('bits', 12 * math.log2(94), 78.7, .05); near('char', math.log2(94), 6.55, .006); near('digit', math.log2(10), 3.32, .005)
near('chain', math.log2(3) * math.log(4, 3) * math.log(5, 4) * math.log(8, 5), 3, 1e-9)
near('ecoli', 1e6 * math.log(2) / 20, 34657, 1); near('dB 10W', 10 * math.log10(11 / 10), .43, .02); near('dB 100W', 10 * math.log10(1.01), .043, .001); near('4.34', 10 / math.log(10), 4.34, .005)
near('product %', 1.05 * 1.02, 1.071, 1e-9); near('shop', 1.03 * .99, 1.02, .001); near('per head', 1.04 / 1.02, 1.0196, .00005)
near('climb', .6 * 6.5, 3.9, 1e-9); near('zoom', 2.1 ** 2 - 4, .41, 1e-9)
x = 1.0
for q, t in [(.7358, 5e-5), (.6940, 5e-5), (.693148, 1e-6)]: x += (2 - math.exp(x)) / math.exp(x); near('newton', x, q, t)
near('ln1.1', math.log(1.1), .0953, .00005); near('brake 100', (100 / 3.6) ** 2 / 16, 48, .5); near('brake 50', (50 / 3.6) ** 2 / 16, 12, .2)
near('rocket', 3 * math.log(10), 6.9, .05); near('rocket 99', 3 * math.log(100), 13.8, .05)
near('drift', .01 * 60 ** 2 / 2, 18, 1e-9); near('gini', 2 * (.5 - 1 / 3.2), .375, 1e-9); near('bottom half', .5 ** 2.2, .22, .005)
_x = sp.symbols('x', positive=True)
same('2x e^x^2', sp.integrate(2 * _x * sp.exp(_x ** 2), (_x, 0, 1)), sp.E - 1); same('x and x^3', 2 * sp.integrate(_x - _x ** 3, (_x, 0, 1)), sp.Rational(1, 2)); same('lens', sp.integrate(sp.sqrt(_x) - _x ** 2, (_x, 0, 1)), sp.Rational(1, 3))
same('odd harmonics', sp.expand_trig(sp.sin(3 * _x)), 3 * sp.sin(_x) - 4 * sp.sin(_x) ** 3)

# ---- vectors
V = lambda *c: np.array(c, float)
ang = lambda u, v, line=False: degrees(acos((abs(u @ v) if line else u @ v) / np.linalg.norm(u) / np.linalg.norm(v)))
near('bezier mid', abs(.25 * V(0, 0) + .5 * V(2, 4) + .25 * V(6, 1) - V(2.5, 2.25)).max(), 0)
near('panel 10', 1000 * cos(radians(10)), 985, .5); near('k', 3 * 4 * .5 / 9, 2 / 3); near('docs', V(4, 3, 0) @ V(3, 0, 4) / 25, .48); near('m=2', V(2, 2, -1) @ V(3, 2, 10), 0)
near('plot', .5 * sqrt(1016 * 1661 - 574 ** 2), 582.7, .05); near('uu', V(30, 10, 4) @ V(30, 10, 4), 1016); near('vv', V(5, 40, 6) @ V(5, 40, 6), 1661); near('uv', V(30, 10, 4) @ V(5, 40, 6), 574); near('map', .5 * (30 * 40 - 10 * 5), 575)
near('4.5', np.linalg.norm(np.cross(V(1, 2, 2), V(2, 1, -2))) / 2, 4.5)
near('drones', abs(V(0, 0, 10) + 10 * V(3, 4, 0) - V(30, 0, 10) - 8 * V(0, 5, 0)).max(), 0); near('gap', np.linalg.norm(V(30, 0, 10) + 10 * V(0, 5, 0) - V(30, 40, 10)), 10)
near('same line', abs(V(1, 0, 2) + V(2, 4, -2) - V(3, 4, 0)).max(), 0); near('floor', abs(V(1, 2, 6) + 3 * V(1, -1, -2) - V(4, -1, 0)).max(), 0); near('height 10', abs(V(1, 2, 6) - 2 * V(1, -1, -2) - V(-1, 4, 10)).max(), 0)
near('plane -11', V(3, -1, 4) @ V(1, 0, 2), 11); near('plane 3', V(1, 2, -2) @ V(3, 1, 1), 3); near('basket', V(5, 8, 40) @ V(0, -5, 1), 0)
near('methane', ang(V(1, 1, 1), V(1, -1, -1)), 109.47, .005); near('as lines', ang(V(1, 1, 1), V(1, -1, -1), True), 70.53, .005); near('60', ang(V(1, 1, 0), V(0, 1, 1)), 60, 1e-6)
near('winter', 90 - 32.08 - 23.44, 34.5, .05); near('winter shadow', 2 / tan(radians(34.5)), 2.9, .05); near('summer', 90 - 32.08 + 23.44, 81.3, .1); near('summer shadow', 2 / tan(radians(81.3)), .3, .01); near('cube diagonal', degrees(asin(1 / sqrt(3))), 35.26, .005)
nl = V(.02, -.01, 1); near('road', abs(nl @ V(10, 2, -1.9) + 1.73) / np.linalg.norm(nl), .01, .001); near('stone', abs(nl @ V(10, 2, -1.4) + 1.73) / np.linalg.norm(nl), .51, .001)
near('parallel', 6 / 3, 2); near('z=5', abs(2 * 5 - 4) / 3, 2); near('z=-1', abs(-2 - 4) / 3, 2)
near('pipes', 200 / sqrt(101), 19.9, .005); near('AB', np.linalg.norm(V(100, 0, -20)), 102, .1); near('normal', V(0, -1, 10) @ V(0, 10, 1), 0)

# ---- analytic
near('ramp', 100 / 12, 8.3, .05); near('stairs', 51 * 12, 612); near('push', 90 / 12, 7.5)
near('corner', abs(V(6, 4) @ V(-4, 6)), 0); near('pinch', np.hypot(120, 160), 200); near('pinch 2', np.hypot(240, 320), 400)
near('lattice', sum(i * i + j * j == 25 for i in range(-5, 6) for j in range(-5, 6)), 12)
near('seesaw', 20 * 4 / 80, 1); near('B', abs((2 * V(1, 2) + 3 * V(6, 7)) / 5 - V(4, 5)).max(), 0)
near('course', (3 * 10 - 4 * 6 + 2) / 5, 1.6); near('course later', (3 * 14 - 4 * 10 + 2) / 5, .8); near('m=3/4', 5 * .75 / sqrt(.75 ** 2 + 1), 3)
near('sling', 4 * pi, 12.6, .05); near('gears', 2 * 20 / 2 + 2 * 40 / 2, 60)
near('dish', 45 ** 2 / 18 / 2, 56.25); near('trough', 200 * tan(radians(1)), 3.5, .02)
near('roof', 10 / cos(radians(35)), 12.2, .01); near('nails', 2 * sqrt(6.1 ** 2 - 25), 7, .02); near('bed', 6 + 2 * sqrt(5), 10.47, .005)
near('root', sqrt(1 - 9 / 900), .995, .0005); near('b', sqrt(25 - 2.25), 4.77, .005); near('bearing', degrees(atan2(sqrt(22.75), 1.5)), 72.5, .05)
# tangent of y^2 = 4x at (9/4, 3) as a perpendicular bisector of F and D
near('fold', V(2, -3) @ V(2.25, 1.5), 0); near('fold x', -2.25 + 0, -9 / 4)

# ---- growth
near('moore', 2300 * 2 ** 25 / 1e9, 77, .3); near('33 million', 2 ** 25 / 1e6, 33.5, .1); near('sqrt2', sqrt(2), 1.414, .001); near('car', .85 ** 4, .522, .0005)
t2 = lambda p: log(2) / log(1 + p / 100)
near('8%', t2(8), 9.01, .005); near('3%', t2(3), 23.4, .06); near('50%', t2(50), 1.71, .005); near('ln 1.02', log(1.02), .0198, .00005)
near('Tc', .5 ** 4, .0625); near('per hour', .5 ** (1 / 6), .891, .0005); near('cube root', 1.331 ** (1 / 3), 1.1, 1e-9); near('1.1103^3', 1.1103 ** 3, 1.369, .0005); near('50/16', 50 / 2 ** 2, 12.5)
isa = lambda h: 1013.25 * (1 - .0065 * h / 288.15) ** 5.2559
near('isa 1000', isa(1000), 899, .5); near('isa 5500', isa(5500), 505, .7); near('q km', 899 / 1013, .887, .0006); near('predicted', 1013 * .887 ** 5.5, 524, .6); near('4%', 524 / 505, 1.04, .003)
near('ln1.05', log(1.05), .0488, .00005); near('ln.95', -log(.95), .0513, .00005); near('ln1.01', log(1.01), .00995, .00001); near('ln1.5', log(1.5), .405, .0005)
sec = 1600 * 365.25 * 86400; near('seconds', sec / 1e10, 5.05, .005); near('lambda', log(2) / sec * 1e11, 1.37, .005); near('atoms', 6.02e23 / 226 / 1e21, 2.66, .005); near('curie', log(2) / sec * 6.022e23 / 226 / 1e10, 3.7, .05)

# ---- space
near('10 sin 60', 10 * sin(radians(60)), 8.66, .001); near('stone', 150 * 2, 300)
near('giza', 230.3 ** 2 * 146.6 / 3 / 1e6, 2.6, .02); near('7/8', 1 - .5 ** 3, .875); near('corner cut', 18 * 6 / 3 / 216, 1 / 6)
near('suitcase', sqrt(5025), 70.9, .02); near('side', np.hypot(55, 40), 68, .05); near('closet', np.hypot(2.4, .6), 2.47, .005)
near('pipes stack', 9 * 8.66 + 10, 88, .1); near('field', .5 * 80 * 50 * sin(radians(40)), 1286, .5)
near('hill', 100 * sin(radians(65)) / sin(radians(45)), 128, .2); near('elbow cos', -1100 / 2400, -.458, .0005); near('elbow', degrees(acos(-1100 / 2400)), 117, .4); near('too far', (2500 - 6400) / 2400, -1.625)
near('half volume', .5 ** (1 / 3), .79, .005); near('ice', 6 * 16, 96); near('ice 8', 8 * 6 * 4, 192); near('plane kg', .4 * 50 ** 3, 50000)


print(count, 'checks,', len(bad), 'bad'); raise SystemExit(bool(bad))
