"""uv run --with sympy python scripts/verify/g10-algebra.py
Recomputes every answer of src/data/topics/g10-algebra from the givens: by solving, by brute force or by comparing expressions,
not by copying the solutions. Formulas of the options are read from the exercises themselves and compared with sympy."""
import itertools, math
from fractions import Fraction as F

import sympy as sp
from _exercises import Checker
from g10_algebra_tex import T, same

c = Checker("g10-algebra")
x, y, a, b, k, t = sp.symbols("x y a b k t")
R = sp.Rational


def opts(no, i=0):
    return c.ex[f"g10-algebra-{no}"]["parts"][i]["answer"]["options"]


def value(o):
    try:
        return T(o)
    except Exception:
        return None


def equal(no, want, i=0):
    """Exactly one option equals `want`."""
    want = T(want) if isinstance(want, str) else want
    c.choice(no, i, [value(o) is not None and same(value(o), want) for o in opts(no, i)])


def full(no, want, i=0):
    """Exactly one option equals `want` and every factor of it is irreducible, with no common number left inside brackets."""
    def ok(o):
        if not same(o, want):
            return False
        for br in __import__("re").findall(r"\(([^()]*)\)", o.replace(r"\big", "")):
            cont, fac = sp.factor_list(T(br))
            if abs(cont) != 1 or len(fac) != 1 or fac[0][1] != 1:
                return False
        return True
    c.choice(no, i, [ok(o) for o in opts(no, i)])


def says(no, right, i=0):
    """Options in words: `right` is computed here, and is the place of the option."""
    c.choice(no, i, [j == right for j in range(len(opts(no, i)))])


real = lambda e, v=x: sorted(sp.solveset(e, v, sp.S.Reals))

# ---------- 01-factoring ----------
c.num(1101, math.gcd(12, 18)); equal(1102, "10x+15"); c.num(1103, sp.cancel((6 * x**2 + 2 * x) / (2 * x)) - 3 * x)
full(1104, "8x^2-12x"); full(1105, "15a^2b-10ab^2"); equal(1106, "x(x-4)+3(x-4)")
s = sp.solve(sp.Poly(sp.expand((6 * x**2 + k * x) - t * x * (2 * x - 5)), x).coeffs(), [k, t], dict=True); c.num(1107, s[0][k])
c.num(1111, math.gcd(14, 21)); equal(1112, "x^2+x"); c.num(1113, 37 * 12 - 37 * 2); equal(1114, sp.cancel((-6 * x**2 + 9 * x) / (-3 * x)))
equal(1201, "(x-5)^2"); equal(1202, "(x+4)(x-4)"); full(1203, "4x^2-25"); equal(1204, "x^2+12x+36")
c.num(1205, next(v for v in sp.solve(sp.discriminant(9 * x**2 + k * x + 16, x), k) if v > 0)); equal(1206, (x + 3) ** 2 - x**2)
c.num(1207, 51 * 49); c.num(1208, sp.expand((2 * x + 3) ** 2 - (2 * x - 3) ** 2).coeff(x))
equal(1211, "(x+7)^2"); equal(1212, "x^2-49"); c.num(1213, 103**2 - 97**2); equal(1214, "x^2-10x+25")
c.choice(1215, 0, [len(sp.factor_list(T(o))[1]) == 1 and sp.factor_list(T(o))[1][0][1] == 1 for o in opts(1215)])
pairs = lambda s, m: [(p, q) for p in range(-200, 201) for q in range(p, 201) if p + q == s and p * q == m]
c.num(1301, max(pairs(7, 12)[0])); equal(1302, "x^2+8x+15"); equal(1303, "x^2-9x+20"); equal(1304, "x^2-3x-10"); equal(1305, "2x^2+5x-3")
c.num(1306, sp.solve(sp.Poly(sp.expand((x - 2) * (3 * x - k) - (3 * x**2 - 10 * x + 8)), x).coeffs(), k)[k])
c.num(1307, len({p + q for p in range(-12, 13) for q in range(-12, 13) if p * q == 12}))
equal(1311, "x^2-5x+6"); equal(1312, "x^2+2x-15"); c.num(1313, sp.expand((x + 7) * (x - 2)).coeff(x))
c.choice(1314, 0, [T(o).coeff(x) == 7 and p * q == 12 for o, (p, q) in zip(opts(1314), [(4, 3), (5, 2), (6, 1), (9, -2)])])
says(1401, 2 if sp.factor(25 * x**2 - 9) == (5 * x - 3) * (5 * x + 3) else None); full(1402, "3x^2-27"); full(1403, "2x^3-18x"); full(1404, "x^3-6x^2+9x")
c.num(1405, max(real(x**4 - 16)))
P = x**3 + 2 * x**2 - 15 * x; full(1406, P, 0); c.num(1406, None, P.subs(x, 2), len(real(P))); says(1406, 0 if all(P.subs(x, 3 + R(j, 7)) > 0 for j in range(1, 99)) else None, 3)
side = sp.cancel((2 * x**2 + 7 * x + 3) / (x + 3)); equal(1407, side); c.num(1407, None, sp.expand(2 * (side + x + 3) - 6 * x), 2 * 49 + 7 * 7 + 3)
says(1411, 3 if sp.gcd_list([4, 20, 24]) == 4 else None); full(1412, "5x^2-5"); full(1413, "x^3-x^2-6x"); c.num(1414, max(real(7 * x**3 - 28 * x)))

c.done()
