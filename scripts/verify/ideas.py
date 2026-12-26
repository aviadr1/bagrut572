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

print('\nFAILED: ' + ', '.join(bad) if bad else '\nall good')
raise SystemExit(bool(bad))
