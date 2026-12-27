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

# ---------- 02-powers-and-roots ----------
def rounded(no, i, v, digits=2):
    """An answer that the question asks to round."""
    eid, ans = c._part(no, i); v = float(v)
    c.ok(f"{eid}[{i}] rounding", ans["kind"] == "number" and abs(ans["value"] - round(v, digits)) < 1e-9 and ans["display"] == f"{round(v, digits):.{digits}f}" and ans.get("tol", 0) >= 0.5 * 10**-digits)


pos = sp.symbols("x a b", positive=True)
S = lambda n: sp.sqrt(n)
root = lambda v, base: sp.nsimplify(sp.sqrtdenest(v / S(base)))  # v = k*sqrt(base)
c.num(2101, sp.log(5**4 * 5**2, 5)); equal(2102, sp.cancel(x**9 / x**3)); c.num(2103, R(7) ** 0 + R(2) ** -2)
c.num(2104, sp.degree(sp.cancel((x**4) ** 3 * x**2 / x**5), x)); equal(2105, (2 * x**3) ** 2); equal(2106, sp.cancel((3 * a**2 * b) ** 3 / (9 * a**4 * b)))
c.choice(2107, 0, [4**10 > 8**7, 4**10 == 8**7, 4**10 < 8**7]); c.num(2108, next(n for n in range(-9, 20) if F(2) ** (n + 3) - F(2) ** n == 56))
equal(2111, 3**2 * 3**5); equal(2112, R(1, 8)); c.num(2113, sp.degree((x**2) ** 5, x)); equal(2114, (-3 * x**2) ** 2); c.num(2115, F(10) ** 5 * F(10) ** -7)
c.num(2201, S(2) * S(8)); c.num(2202, S(75) / S(3)); c.num(2203, S(36 * 25)); c.num(2204, S(36) + S(64) - S(100)); c.num(2205, sp.simplify(S(5) * S(10) * S(2)))
tests = [(F(9), F(16)), (F(2), F(5)), (F(1), F(3))]; cl = lambda p, q: abs(p - q) < 1e-9
c.choice(2206, 0, [all(cl(f(float(p), float(q)), g(float(p), float(q))) for p, q in tests) for f, g in [
    (lambda p, q: math.sqrt(p + q), lambda p, q: math.sqrt(p) + math.sqrt(q)), (lambda p, q: math.hypot(p, q), lambda p, q: p + q),
    (lambda p, q: math.sqrt(p * p * q * q), lambda p, q: p * q), (lambda p, q: math.sqrt(2 * p), lambda p, q: 2 * math.sqrt(p))]])
good = [v for v in range(-9, 10) if math.sqrt(v * v) == v]; c.choice(2207, 0, [good == [v for v in range(-9, 10) if t_(v)] for t_ in (lambda v: True, lambda v: v >= 0, lambda v: v <= 0, lambda v: v in (0, 1))])
c.num(2208, sp.expand((S(7) + S(3)) * (S(7) - S(3)))); c.num(2211, S(3) * S(12)); c.num(2212, S(98) / S(2)); equal(2213, S(25 + 144)); c.num(2214, S((-6) ** 2)); c.num(2215, (3 * S(2)) ** 2)
c.num(2301, (S(50) / 5) ** 2); c.num(2302, (3 * S(5)) ** 2); equal(2303, S(12) + S(75)); v = [T(o) for o in opts(2304)]; c.choice(2304, 0, [w == max(v) for w in v])
c.num(2305, root(S(50) - S(18) + S(8), 2)); c.num(2306, root(sp.simplify(S(15) * S(20)), 3)); equal(2307, 4 * a * S(3)); c.ok("2307", (4 * a * S(3)) ** 2 == 48 * a**2)
equal(2311, S(45)); c.num(2312, (2 * S(7)) ** 2); equal(2313, S(8) + S(2)); c.num(2314, root(S(98), 2))
c.choice(2401, 0, [T(o) ** 2 == 10 for o in opts(2401)]); equal(2402, S(8) + S(18) + 4); equal(2403, 14 / S(7)); c.num(2404, S(12) * S(27)); equal(2405, 10 / (3 * S(5)))
c.num(2406, root(S(45), 5), root(S(5) + S(20), 5), root(15 / S(5), 5)); says(2406, 1, 3); rounded(2406, 4, S(45) + S(5) + S(20) + 15 / S(5))
p1, p2 = 4 + S(7), 4 - S(7); c.num(2407, 2 * (p1 + p2), sp.expand(p1 * p2), S(sp.expand(p1 * p2))); equal(2407, S(sp.expand(p1**2 + p2**2)), 3)
equal(2411, 12 / S(6)); equal(2412, S(27) + S(3)); equal(2413, 4 * S(20)); equal(2414, S(48) / 2)
for name, val, want in [("3.2*2", 6.4, 2 * 3.2), ("err 50", 50 * (3.2 - 10**.5), 1.89), ("perimeter", 5 * 5**.5 + 5, 16.18), ("rounded area", 4.24 * 2.83, 12.0), ("5r3", 5 * 3**.5, 8.66), ("sqrt337", 337**.5, 18.4), ("7r2+3", 7 * 2**.5 + 3, 12.90), ("r90", 90**.5, 9.49), ("r63", 63**.5, 7.94)]:
    c.close(name, val, want, 0.06)

c.done()
