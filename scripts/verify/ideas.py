"""Numbers quoted in src/content/ideas. Run: uv run python scripts/verify/ideas.py
near(name, computed, quoted, tol): the quoted value is the rounded one printed on the page."""
import cmath, math
from math import sqrt, log, exp, pi, sin, cos, asin, acos, atan2, degrees, radians
bad = []
def near(name, value, quoted, tol):
    ok = abs(value - quoted) <= tol
    if not ok: bad.append(name)
    print('ok ' if ok else 'BAD', name, value, quoted)
cis = lambda d: cmath.rect(1, radians(d))

# ---- sequences
s = 2 ** (1 / 12)
near('semitone', s, 1.0595, 5e-5)
near('mid octave', 440 * sqrt(2), 622.25, .01)
near('fifth', s ** 7, 1.4983, 5e-5)
near('12 fifths', 1.5 ** 12, 129.746, 5e-4)
near('fret 5', 65 / s ** 5, 48.7, .05)
near('fret 7', 65 / s ** 7, 43.4, .05)
near('fret 1', 65 / s, 61.35, .005)
near('30 generations', 2 ** 30, 1.07e9, 5e6)
near('sum generations', 2 ** 31 - 2, 2147483646, 0)
r, n, P = .004, 240, 1_000_000
pay = P * r * (1 + r) ** n / ((1 + r) ** n - 1)
near('mortgage payment', pay, 6490, 1); near('mortgage total', pay * n, 1_558_000, 1000)
b = P
for _ in range(n): b = b * (1 + r) - pay
near('mortgage ends', b, 0, 1e-3)
near('mortgage 1.004^240', 1.004 ** 240, 2.6068, 1e-4)
near('first interest', P * r, 4000, 0)
e = sqrt(25 / 30.5)
near('pingpong speed ratio', e, .905, 5e-4)
t0 = sqrt(2 * .305 / 9.8)
near('pingpong t0', t0, .25, .001)
near('pingpong total', t0 * (1 + e) / (1 - e), 5.0, .06)
near('pingpong total formula', t0 + 2 * t0 * e / (1 - e), t0 * (1 + e) / (1 - e), 1e-12)
near('ball distance h=1 q=.64', 1 + 2 * .64 / .36, 4.56, .005)
near('daily factor half-life 20h', .5 ** (24 / 20), .435, 5e-4)
near('steady 100/(1-q)', 100 / (1 - .435), 177, .1)
near('without loading day 3 share', 1 - .435 ** 3, .918, 5e-4)

# ---- complex
z, w = 2 + 1j, 3 + 2j
near('65 a', abs(z * w - (4 + 7j)), 0, 0); near('65 b', abs(z * w.conjugate() - (8 - 1j)), 0, 0)
near('bombelli', abs((2 + 1j) ** 3 - (2 + 11j)), 0, 0)
a, b_, c, d = 1 + 2j, 5 + 1j, 6 + 4j, 2 + 6j
near('varignon', abs(((b_ + c) / 2 - (a + b_) / 2) - ((c + d) / 2 - (d + a) / 2)), 0, 0)
near('line voltage', abs(230 - 230 * cis(120)), 398.4, .05)
near('three phases', abs(1 + cis(120) + cis(240)), 0, 1e-12)
near('3 and 4 sin', abs(3 + 4j), 5, 0); near('phase', degrees(cmath.phase(3 + 4j)), 53.1, .05)
near('2000 Hz half period', .5 / 2000 * 1000, .25, 0); near('100 Hz half period', .5 / 100 * 1000, 5, 0)
near('sum same phase deg 60', abs(1 + cis(60)), 1.73, .003); near('deg 170', abs(1 + cis(170)), .174, 5e-4)
for n, m, t in ((4, 2.61, 152.6), (10, 1.60, 174.4), (100, 1.05, 179.9)):
    v = 1 + 1j * pi / n
    near(f'euler n={n} modulus', abs(v) ** n, m, .006); near(f'euler n={n} angle', n * degrees(cmath.phase(v)), t, .06)
near('8psk distance', abs(cis(45) - 1), .765, 5e-4); near('16psk', abs(cis(22.5) - 1), .390, 5e-4); near('4psk', abs(1j - 1), 1.414, 5e-4)
x = 2 + 3j
near('roots x^2-4x+13', abs(x * x - 4 * x + 13), 0, 0); near('flipped root', -(5 - 2) ** 2 + 9, 0, 0); near('flipped root2', -(-1 - 2) ** 2 + 9, 0, 0)
near('z^2-z+1', abs(cis(60) ** 2 - cis(60) + 1), 0, 1e-12)
for P in (2, 6, 4 + 2j): near('speakers', abs(P) / abs(P - 3), 2, 1e-12)
near('min on circle 3+4i r2', abs(3 + 4j) - 2, 3, 0)

# ---- complex sequences
near('pendulum 25 cm', 2 * pi * sqrt(.25 / 9.8), 1.0, .005)
q = .95 * cis(30)
near('0.95^12', .95 ** 12, .54, .005)
near('recursion p', 2 * .95 * cos(radians(30)), 1.645, 5e-4); near('recursion r2', .95 ** 2, .9025, 0)
xs = [(q ** n).real for n in range(9)]
near('shadow recursion', max(abs(xs[n + 2] - (1.9 * cos(radians(30)) * xs[n + 1] - .9025 * xs[n])) for n in range(7)), 0, 1e-12)
near('nautilus per quarter', 3.38 ** .25, 1.356, 5e-4); near('golden per turn', ((1 + sqrt(5)) / 2) ** 4, 6.85, .005)
for lam, deg in ((450, 16.3), (532, 19.4), (650, 24.0)): near(f'CD {lam}', degrees(asin(lam / 1600)), deg, .06)
near('1000 arrows', abs(sum(cis(.36 * k) for k in range(1000))), 0, 1e-9)
near('10 arrows', abs(sum(cis(.36 * k) for k in range(10))), 9.998, 1e-3)
S = 1 / (1 - .9 * cis(60)); near('centre x', S.real, .604, 5e-4); near('centre y', S.imag, .857, 5e-4)
near('sum -> centre', abs(sum((.9 * cis(60)) ** k for k in range(400)) - S), 0, 1e-12)
near('wheel 3 rev', 3 / 24 * 360, 45, 0); near('wheel 2.9', 2.9 / 24 * 360 - 45, -1.5, 1e-9); near('apparent rev/s', 1.5 * 24 / 360, .1, 1e-12)
near('100 hours', 100 % 12, 4, 0)
near('fifths visit all', len({7 * k % 12 for k in range(12)}), 12, 0); near('4-steps visit', len({4 * k % 12 for k in range(12)}), 3, 0)
t = [3, 8]
for _ in range(10): t.append(t[-1] - t[-2])
near('period 6', sum(abs(t[i] - t[i + 6]) for i in range(6)), 0, 0); print(t)
near('q for period 6', abs(cis(60) ** 2 - cis(60) + 1), 0, 1e-12)

# ---- exp-log
near('pond 1%', 30 - log(100) / log(2), 23.36, .005)
for a, k in ((2, .693), (3, 1.099)): near(f'slope {a}^x at 0', (a ** 1e-6 - 1) / 1e-6, k, 5e-4)
for n, v in ((1, 2), (4, 2.44), (12, 2.61), (365, 2.715)): near(f'compound {n}', (1 + 1 / n) ** n, v, .005)
for a, k in ((2, .69), (10, 2.30), (100, 4.61), (1e6, 13.8)): near(f'ln {a}', log(a), k, .02)
near('log10 2', math.log10(2), .301, 5e-5); near('9..10', 1 - math.log10(9), .046, 5e-4)
near('powers of 2 first 10', sum(str(2 ** k)[0] == '1' for k in range(10)), 3, 0); near('powers of 2 first 100', sum(str(2 ** k)[0] == '1' for k in range(100)), 30, 1); print(sum(str(2 ** k)[0] == '1' for k in range(100)))
near('e^pi', exp(pi), 23.14, .005); near('pi^e', pi ** math.e, 22.46, .005)
near('ln x/x at 2 and 4', log(2) / 2 - log(4) / 4, 0, 1e-15)
near('ln x / x at 100', log(100) / 100, .046, 5e-4); near('at 1000', log(1000) / 1000, .0069, 5e-5)
lo, hi = 200, 2000
for _ in range(80):
    m = (lo + hi) / 2
    if m - 100 * log(m) < 0: lo = m
    else: hi = m
near('e^x beats x^100', lo, 647, 1)
near('te^-t at 1', exp(-1), .368, 5e-4)
near('4 books', sum(1 / (2 * k) for k in range(1, 5)), 1.04, .005); near('3 books', sum(1 / (2 * k) for k in range(1, 4)), .917, 5e-4)
H = lambda n: sum(1 / k for k in range(1, n + 1))
near('H100', H(100), 5.19, .005); near('ln100', log(100), 4.61, .006); near('H100-ln', H(100) - log(100), .58, .005)
near('books for 10', exp(20 - .5772156649), 272_400_000, 3e5)
f = lambda x: 1 / x
near('left 4', sum(f(1 + k / 4) / 4 for k in range(4)), .76, .005); near('right 4', sum(f(1 + k / 4) / 4 for k in range(1, 5)), .63, .005); near('avg', (.7595 + .6345) / 2, .697, 5e-4)
near('drive 90kmh 10s', 90 / 3.6 * 10, 250, 1e-9)
near('prices', 100 * 1.1 * 1.05, 115.5, 1e-9)
near('accel err', .01 * 60 ** 2 / 2, 18, 1e-9); near('accel err 10 min', .01 * 600 ** 2 / 2, 1800, 1e-9)
sec = lambda n, r: 1 / n if r == 0 else r / n * sum(1 / k for k in range(r, n))
for r, v in ((0, .1), (2, .366), (3, .399), (4, .398), (5, .373)): near(f'secretary 10 skip {r}', sec(10, r), v, 6e-4)
g = lambda x: -x * log(x)
near('g(.3)', g(.3), .361, 5e-4); near('g(1/e)', g(1 / math.e), .368, 5e-4); near('g(.45)', g(.45), .359, 5e-4)
# ---- growth
near('dice half', log(.5) / log(5 / 6), 3.8, .005); near('100 dice 4 throws', 100 * (5 / 6) ** 4, 48, .3); near('100 dice 8', 100 * (5 / 6) ** 8, 23, .3)
near('otzi', .5 ** (5300 / 5730), .527, 5e-4); near('otzi age', 5730 * log(.527) / log(.5), 5295, 2)
near('70/2', log(2) / log(1.02), 35, .01); near('70/7', log(2) / log(1.07), 10.2, .05); near('100 at 7', log(2)/log(1.10), 7.3, .05)
near('ecoli', 2 ** 144 * 1e-15 / 5.97e24, 3700, 60)
near('ten half lives', .5 ** 10, .001, 3e-5)
near('drop -20 +20', .8 * 1.2, .96, 1e-12); near('50000 years', .5 ** (50000 / 5730), .0024, 5e-5)

# ---- vectors
near('swim time', 100 / math.cos(math.asin(.5)), 115, .6)
near('noon june', 90 - 32 + 23.44, 81.4, .05); near('noon dec', 90 - 32 - 23.44, 34.6, .05)
near('sun ratio', math.sin(math.radians(81.44)) / math.sin(math.radians(34.56)), 1.74, .005); near('sin june', math.sin(math.radians(81.44)), .99, .002); near('sin dec', math.sin(math.radians(34.56)), .57, .003)
near('taste N I', 5 / (3 * math.sqrt(3)), .96, .003); near('taste N M', -6 / (3 * math.sqrt(5)), -.89, .005)
near('planes closest', math.hypot(-30 + 15 * 7 / 3, 40 - 15 * 7 / 3), 7.1, .05); near('5 NM km', 5 * 1.852, 9.3, .05); near('B at crossing', 40 / 15, 2.67, .005)
near('diag edge skew', 1 / math.sqrt(2), .71, .005); near('moon', 2 * 384400 / 299792, 2.56, .01)
# ---- analytic
near('horizon eye', math.sqrt(2 * 6371000 * 1.7) / 1000, 4.65, .01); near('horizon 100', math.sqrt(2 * 6371000 * 100) / 1000, 35.7, .05); near('exact 100', math.sqrt((6371000 + 100) ** 2 - 6371000 ** 2) / 1000, 35.7, .05)
near('dish focus', 40 ** 2 / (4 * 10), 40, 1e-9)
near('earth b/a', math.sqrt(1 - .0167 ** 2), .99986, 1e-6); near('earth far/near', 1.0167 / .9833, 1.034, 5e-5)
near('halley b/a', math.sqrt(1 - .967 ** 2), .25, .006); near('halley ratio', 35.14 / .593, 59, .5)
near('hyper b', math.sqrt(50 ** 2 - 17 ** 2), 47, .05); near('hyper angle', math.degrees(math.acos(.34)), 70.1, .05); near('asym angle', math.degrees(math.atan(math.sqrt(2211) / 17)), 70.1, .05); near('ears ms', .2 / 340 * 1000, .59, .003)
# ---- space
near('path on hill', math.degrees(math.asin(.5 * .5)), 14.5, .05); near('cube diag', math.degrees(math.atan(1 / math.sqrt(2))), 35.3, .05); near('cube diag to edge', math.degrees(math.acos(1 / math.sqrt(3))), 54.7, .05)
near('half volume height', .5 ** (1 / 3), .794, 5e-4); near('great pyramid', 230.3 ** 2 * 146.6 / 3, 2.59e6, 5e3); near('papyrus', 6 / 3 * (4 + 8 + 16), 56, 1e-9); near('papyrus by subtraction', 16 * 12 / 3 - 4 * 6 / 3, 56, 1e-9)
near('half height glass', .5 ** 3, .125, 0); near('3/4 height', .75 ** 3, .42, .003)

# ---- exp-log/01-exponential, the story of e
from math import log1p
year = lambda n: exp(n * log1p(1 / n))
for n, q, t in ((1, 2, 1e-9), (2, 2.25, 1e-9), (4, 2.44, .005), (12, 2.61, .005), (365, 2.7146, 5e-5), (31536000, 2.7183, 5e-5)): near(f'bank {n}', year(n), q, t)
near('second split adds', year(4) - year(2), .19, .005); near('missing from 3', 3 - year(31536000), .28, .005)
for h, q in ((.1, .718), (.01, .696), (.001, .693)): near(f'(2^h-1)/h {h}', (2 ** h - 1) / h, q, 5e-4)
for n, q in ((10, .125), (100, .013), (1000, .001)): near(f'steps gap {n}', math.e - year(n), q, 6e-4)
near('k of 2', log(2), .693, 5e-4); near('k of 3', log(3), 1.099, 5e-4); near('slope at height 4', 4 * log(2), 2.77, .005)
near('tangent of e^3x', 1 - exp(3) / (3 * exp(3)), 2 / 3, 1e-9)

print('\nFAILED: ' + ', '.join(bad) if bad else '\nall good')
raise SystemExit(bool(bad))
