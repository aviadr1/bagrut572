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

print(count, 'checks,', len(bad), 'bad'); raise SystemExit(bool(bad))
