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

print('\nFAILED: ' + ', '.join(bad) if bad else '\nall good')
raise SystemExit(bool(bad))
