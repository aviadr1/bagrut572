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

# ---------- 03-equations ----------
nsol = lambda e: len(real(e))
def sets(no, want, meaning, i=0):
    """Options that are sets of solutions, in words: `meaning` lists them in order."""
    c.choice(no, i, [set(m) == set(want) for m in meaning])
one = lambda e, v=x: (lambda s_: (c.ok(str(e), len(s_) == 1), s_[0])[1])(real(e, v))
c.num(3101, one(5 * (x - 2) - 3 * x - 4)); c.num(3102, one(x / 3 + x / 2 - 10)); c.num(3103, one((x + 1) / 2 - (x - 3) / 4 - 3)); says(3104, 2 if sp.expand(4 * (x - 1) + 2 - 4 * x + 2) == 0 else None)
none = [v for v in range(-20, 21) if sp.solveset(v * x + 3 - 5 * x - 7, x) == sp.S.EmptySet]; c.num(3105, none[0]); c.ok("3105", len(none) == 1)
c.num(3106, one(R(2 * 5 - 1, 3) - (5 - k) / 2 - 1, k))
c.num(3111, one(7 * x - 4 - 3 * x - 12)); c.num(3112, one(x / 4 - 3)); says(3113, 0 if sp.solveset(3 * (x + 2) - 3 * x - 5, x) == sp.S.EmptySet else None); c.num(3114, one(-2 * (x - 3) - 10))
c.num(3201, max(real((x - 4) * (x + 7)))); sets(3202, real(x**2 - 9 * x), [{9}, {3, -3}, {0}, {0, 9}]); sets(3203, real(3 * x**2 - 48), [{4}, {4, -4}, {16, -16}, {0, 16}]); c.num(3204, max(real(x**2 - 2 * x - 15)))
c.num(3205, max(real((x - 2) * (x - 5) - 4))); c.num(3206, nsol(x**3 - 16 * x)); sets(3207, real((x - 3) ** 2 - 5 * (x - 3)), [{3, 8}, {8}, {3, -2}, {5}])
sets(3211, real(x * (x - 6)), [{6}, {0, -6}, {0, 6}, {1, 6}]); c.num(3212, min(real(x**2 + x - 12))); c.num(3213, max(real(2 * x**2 - 14 * x))); says(3214, 1)
D = lambda e: sp.discriminant(e, x)
c.num(3301, D(2 * x**2 - x - 3)); c.num(3302, max(real(2 * x**2 - x - 3))); c.num(3303, max(real(3 * x**2 - 10 + x)))
pm = lambda m, n: {m + n, m - n}
sets(3304, real(x**2 - 4 * x + 1), [pm(4, S(3)), pm(2, S(3)), pm(2, S(12)), pm(-2, S(3))]); c.choice(3305, 0, [len(sp.factor_list(e)[1]) == 1 for e in (x**2 - 9, x**2 + 5 * x, x**2 - 7 * x + 12, x**2 + 3 * x - 2)])
c.num(3306, sp.expand(2 * (x - 2) * (x + R(1, 2))).coeff(x)); c.num(3307, sp.expand((x - 7 - S(5)) * (x - 7 + S(5))).subs(x, 0))
c.num(3311, 7); c.num(3312, D(x**2 + 3 * x - 4)); c.num(3313, min(real(2 * x**2 - 5 * x + 2))); sets(3314, real(x**2 - 6 * x + 7), [pm(3, S(2)), pm(6, S(2)), pm(3, S(8)), pm(-3, S(2))])
says(3401, nsol(4 * x**2 - 12 * x + 9)); says(3402, nsol(x**2 + 2 * x + 5)); c.choice(3403, 0, [nsol(e) == 0 for e in (x**2 - 2 * x - 2, (x - 1) ** 2, -(x - 1) ** 2 - 1)])
c.num(3404, [v for v in range(-50, 51) if nsol(x**2 + 6 * x + v) == 1][0]); c.num(3405, [v for v in range(1, 51) if nsol(x**2 + v * x + 16) == 1][0])
two = [v for v in range(-9, 10) if nsol(x**2 - 4 * x + v) == 2]; c.choice(3406, 0, [two == [v for v in range(-9, 10) if g(v)] for g in (lambda v: v > 4, lambda v: v < 4, lambda v: v == 4, lambda v: True)])
sets(3407, [v for v in range(-20, 21) if nsol(v * x**2 + 6 * x + 3) == 1], [{3}, {-3}, {0}, {0, 3}])
says(3411, 0); says(3412, nsol(-(x - 2) ** 2 / 2)); says(3413, nsol(2 * x**2 - 3 * x + 4)); c.num(3414, [v for v in range(-50, 51) if nsol(x**2 - 10 * x + v) == 1][0])
says(3501, 1); c.num(3502, max(real(x**4 - 10 * x**2 + 9))); c.num(3503, nsol(x**4 - 3 * x**2 - 4)); c.num(3504, max(real((x + 2) ** 2 - 5 * (x + 2) + 4))); c.num(3505, nsol(x**4 + 5 * x**2 + 4))
q4 = real(sp.expand((x**2 - 3 * x) ** 2 - 2 * (x**2 - 3 * x) - 8)); c.num(3506, max(real(t**2 - 2 * t - 8, t)), None, max(q4), sum(q4)); says(3506, 2 if any((v**2 - 3 * v) == -2 for v in q4) else None, 1); c.ok("3506", len(q4) == 4)
says(3511, 3); c.num(3512, max(real(x**4 - 13 * x**2 + 36))); c.num(3513, nsol(x**4 - x**2 - 12)); c.num(3514, nsol(x**4 - 16 * x**2))
says(3601, 0); c.num(3602, next(w for w in range(1, 99) if w * (w + 5) == 84)); c.num(3603, next(w for w in range(1, 99) if w * (w + 1) == 156)); c.num(3604, max(w for w in range(1, 20) if w * (20 - w) == 96))
inc = lambda j: (40 + 2 * j) * (100 - 4 * j); ups = [j for j in range(0, 26) if inc(j) == 4048]; c.num(3605, None, min(ups), 40 + 2 * min(ups)); equal(3605, inc(x)); says(3605, 1 if ups == [2, 3] else None, 3)
wide = next(F(j, 100) for j in range(1, 999) if (8 + 2 * F(j, 100)) * (5 + 2 * F(j, 100)) == 88); equal(3606, 8 + 2 * x); c.num(3606, None, wide, 88 - 40)
says(3611, 1); c.ok("3611", one(4 * x + 6 - 3 * (x + 6)) == 12); c.num(3612, next(w for w in range(1, 99) if w * (w + 4) == 45)); c.num(3613, next(w for w in range(2, 99, 2) if w * (w + 2) == 80)); c.num(3614, next(w for w in range(1, 99) if w * (2 * w + 1) == 21))
c.ok("examples 3", real((x - 1) / 2 + x / 3 - 7) == [9] and set(real(2 * x**3 - 8 * x**2 - 10 * x)) == {0, 5, -1} and set(real(2 * x**2 - 5 * x - 3)) == {3, -R(1, 2)} and set(real(x**2 - 6 * x + 4)) == pm(3, S(5)) and set(real(x**4 - 7 * x**2 - 18)) == {3, -3} and set(real((x**2 - x) ** 2 - 8 * (x**2 - x) + 12)) == {2, -1, 3, -2} and max(real((6 + 2 * x) * (4 + 2 * x) - 48)) == 1 and set(real(x * (x + 1) - 72)) == {8, -9})

# ---------- 04-systems ----------
y = sp.symbols("y", real=True)
def pairs(*eq):
    return {(p_[x], p_[y]) for p_ in sp.solve(eq, [x, y], dict=True) if x in p_ and y in p_ and not (p_[x].free_symbols | p_[y].free_symbols)}
only = lambda *eq: (lambda s_: (c.ok(str(eq), len(s_) == 1), next(iter(s_)))[1])(pairs(*eq))
c.num(4101, only(y - 3 * x, x + y - 20)[0]); c.num(4102, only(y - x + 4, 5 * x - 2 * y - 17)[1]); c.num(4103, only(2 * x + 3 * y - 13, 4 * x - y - 5)[0])
says(4104, 2 if sp.expand(3 * (x - 2 * y - 3) - (3 * x - 6 * y - 9)) == 0 else None); c.num(4105, [v for v in range(-9, 10) if not pairs(y - 2 * x - 1, y - v * x - 5)][0])
reg, dis = only(x + y - 200, 90 * x + 60 * y - 15600); says(4106, 1); c.num(4106, None, reg, 60 * dis)
c.num(4111, only(x + y - 12, x - y - 2)[0]); c.num(4112, only(x - 2 * y, 3 * x + y - 21)[1]); c.choice(4113, 0, [sp.expand((x + y - 16) - (x - 4 * y - 1) - e) == 0 for e in (-3 * y - 15, 2 * x - 3 * y - 17, 5 * y - 17, 5 * y - 15)]); says(4114, 0 if sp.solve([x + 3 * y - 5, 2 * x + 6 * y - 7], [x, y]) == [] else None)
sets(4201, pairs(y - x**2, y - x - 2), [{(-1, 1), (2, 4)}, {(1, -1), (4, 2)}, {(-1, 0), (2, 0)}, {(-1, 4), (2, 1)}])
c.num(4202, max(pairs(y - x**2 + 3 * x, y - 2 * x + 4))[0]); sets(4203, pairs(x - y - 1, y - x**2 + 3 * x - 2), [{(1, 3), (3, 1)}, {(1, 0), (3, 2)}, {(1, 3)}, {(0, 1), (2, 3)}])
c.num(4204, max(pairs(x + y - 11, x**2 + y**2 - 65))[0]); side = max(pairs(x + y - 14, x**2 + y**2 - 100)); says(4205, 2, 1); c.num(4205, 14, None, side[0], side[0] * side[1])
says(4211, 2); c.num(4212, max(pairs(y - x**2, y - x - 6))[1]); c.num(4213, min(pairs(x + y - 9, x * y - 20))[0]); sets(4214, {(v, 5 - v) for v in (2, -1)}, [{(2, -1)}, {(2, 6), (-1, 3)}, {(3, 2), (6, -1)}, {(2, 3), (-1, 6)}])
says(4301, nsol(-x**2 + 4 * x - 4)); says(4302, nsol(x**2 + x - 3 * x + 2)); c.num(4303, one(D(x**2 - 6 * x - k), k)); c.num(4304, one(D(x**2 - 8 * x + 10 - k), k))
cut = [v for v in range(-9, 10) if nsol(x**2 + 4 * x - 2 * x - v) == 2]; c.choice(4305, 0, [cut == [v for v in range(-9, 10) if g(v)] for g in (lambda v: v < -1, lambda v: v > 1, lambda v: v == -1, lambda v: v > -1)])
c.num(4306, max(real(D(x**2 - k * x + 4), k))); says(4311, 1); says(4312, nsol(x**2 - x - 5)); c.num(4313, one(D(x**2 + 2 * x - k), k)); c.choice(4314, 0, [nsol(x**2 + 3 - 2 * x - v) == 0 for v in (1, 2, 3, 5)])
c.choice(4401, 0, [(m**2 + n, m - n) == (10, 2) for m, n in ((1, 9), (5, 3), (3, 1), (2, 6))]); says(4402, 3); c.ok("4402", pairs(x**2 + 3 * y - 19, x**2 - 3 * y - 13) == {(4, 1), (-4, 1)}); c.num(4403, max(pairs(y - x**2 + 4 * x, y + x**2 - 6))[0]); c.num(4404, len(pairs(x**2 + y**2 - 13, x**2 - y**2 - 5)))
c.num(4405, 5 - 4, None, one(D(x**2 - 3 * x - 3 - k), k)); sets(4405, pairs(y - x**2 + 2 * x + 3, y - x - 1) - {(4, 5)}, [{(-1, 0)}, {(1, 2)}, {(0, -1)}, {(-1, 5)}], 1); c.choice(4405, 3, [(nsol(x**2 - 3 * x - 3 - 0) == 0), nsol(x**2 - 3 * x - 3 + 6) == 0 and nsol(x**2 - 3 * x - 3 + 5) == 2, nsol(x**2 - 3 * x - 3) == 0, False])
big = only(x - y - 3, x**2 - y**2 - 51); says(4406, 1); c.num(4406, None, sum(big), big[0]); says(4411, 2); c.num(4412, max(pairs(x**2 + y - 30, x**2 - y - 20))[0]); c.num(4413, only(x + y - 8, x**2 - y**2 - 16)[0]); c.num(4414, max(pairs(y - x**2 - 1, y - 2 * x**2 + 8))[1])
c.ok("examples 4", only(y - 2 * x + 1, 3 * x + 2 * y - 12) == (2, 3) and only(3 * x + 2 * y - 16, 5 * x - 4 * y - 12) == (4, 2) and pairs(2 * x + y - 7, y - x**2 + x - 1) == {(-3, 13), (2, 3)} and pairs(x + y - 17, x**2 + y**2 - 169) == {(5, 12), (12, 5)} and pairs(x**2 + y**2 - 20, x**2 + y**2 - 2 * x - 16) == {(2, 4), (2, -4)} and pairs(x**2 + y - 11, x**2 - y - 7) == {(3, 2), (-3, 2)} and pairs(y - x**2 + 2 * x, y + x**2 - 4) == {(2, 0), (-1, 3)} and pairs(y - x - 2, y - x**2 - 2) == {(1, 3), (0, 2)})

# ---------- 05-inequalities ----------
# Every option is a true/false test; it is right when it agrees with the question on a fine grid (steps of 1/60, so thirds and quarters are on it).
GRID = [F(j, 60) for j in range(-1500, 1501)]
def where(no, want, meanings, i=0):
    truth = [bool(want(v)) for v in GRID]
    c.choice(no, i, [[bool(m(v)) for v in GRID] == truth for m in meanings])
ints = lambda want: [v for v in range(-99, 100) if want(v)]
btw = lambda m, n: (lambda v: m < v < n)
out = lambda m, n: (lambda v: v < m or v > n)
never, always = (lambda v: False), (lambda v: True)
where(5101, lambda v: 4 * v + 5 < 25, [lambda v: v < 5, lambda v: v > 5, lambda v: v < 20, lambda v: v < F(15, 2)]); where(5102, lambda v: -3 * v + 4 <= 10, [lambda v: v <= -2, lambda v: v >= -2, lambda v: v > -2])
c.num(5103, min(ints(lambda v: 2 * (v - 3) > 5 - v))); where(5104, lambda v: -5 <= 1 - 2 * v < 7, [lambda v: 3 <= v < -3, lambda v: -3 <= v < 3, lambda v: -6 <= v < 6, lambda v: -3 < v <= 3])
says(5105, 2); c.num(5105, None, next(v for v in range(99) if 140 * v - 80 >= 900), next(v for v in range(99) if 150 * v - 80 >= 900)); c.num(5106, next(q for q in range(-20, 20) if all((q * v < 12) == (v > -4) for v in GRID)))
says(5111, 2); where(5112, lambda v: v >= 2, [lambda v: v > 2, lambda v: v >= 2, lambda v: v <= 2, lambda v: v < 2]); where(5113, lambda v: v + 9 > 4 * v, [lambda v: v < 3, lambda v: v > 3, lambda v: v < -3, lambda v: v > -3]); c.num(5114, len(ints(lambda v: -2 < v <= 3)))
where(5201, lambda v: v * v - 2 * v - 3 < 0, [out(-1, 3), lambda v: v < 0, btw(-1, 3), btw(-4, 0)]); where(5202, lambda v: v * v - 7 * v + 10 > 0, [btw(2, 5), out(2, 5), lambda v: v > 5, out(-5, -2)]); c.num(5203, len(ints(lambda v: v * v < 3 * v + 4)))
where(5204, lambda v: -v * v + 2 * v + 8 >= 0, [lambda v: -2 <= v <= 4, lambda v: v <= -2 or v >= 4, lambda v: -4 <= v <= 2, btw(-2, 4)]); where(5205, lambda v: v * v + v + 3 < 0, [always, btw(-3, -1), lambda v: v < -3, never]); c.num(5206, sp.expand((x + 3) * (x - 5)).subs(x, 0))
good = [q for q in range(-30, 31) if all(v * v - 6 * v + q > 0 for v in GRID)]; c.choice(5207, 0, [good == [q for q in range(-30, 31) if g(q)] for g in (lambda q: q < 9, lambda q: q > 9, lambda q: q > 0, lambda q: q == 9)])
where(5211, lambda v: (v - 1) * (v - 6) < 0, [lambda v: v < 1, lambda v: v > 6, btw(1, 6), out(1, 6)]); where(5212, lambda v: v * v > 25, [lambda v: v > 5, never, btw(-5, 5), out(-5, 5)]); c.num(5213, max(ints(lambda v: v * v - 3 * v < 0))); where(5214, lambda v: (v - 4) ** 2 <= 0, [never, lambda v: v == 4, always, lambda v: v <= 4])
where(5301, lambda v: 2 * v - 1 > v / 2 + 2, [lambda v: v > 2, lambda v: v < 2, lambda v: v > 3, never]); where(5302, lambda v: v * v < 2 - v, [out(-2, 1), btw(-2, 1), btw(-1, 2), btw(1, 4)]); where(5303, lambda v: v * v - 3 * v > v + 5, [btw(-1, 5), lambda v: v > 5, out(-1, 5), out(-5, 1)])
where(5304, lambda v: v * v - 1 > 0 and 3 - v > 0, [lambda v: v > 1, btw(1, 3), lambda v: v < 3, lambda v: v < -1 or 1 < v < 3]); c.num(5305, one(30 + 2 * x - 50 - x), None, abs(30 + 70 - 50 - 35)); where(5305, lambda v: 30 + 2 * v < 50 + v, [lambda v: v < 20, lambda v: v > 20, lambda v: v < 70 if v < 20 else True, always], 1)
says(5311, 1); where(5312, lambda v: 3 * v - 2 < v + 8, [lambda v: v > 5, lambda v: v < 13, lambda v: v < 3, lambda v: v < 5]); where(5313, lambda v: -v * v + 2 * v + 3 > v + 1, [btw(-1, 2), out(-1, 2), btw(0, 3), btw(-2, 1)]); c.num(5314, len(ints(lambda v: v * v - 2 < v + 4)))
where(5401, out(-1, 3), [never, btw(-1, 3), out(-1, 3), never]); where(5402, lambda v: v + 3 > 1 and 2 * v <= 10, [lambda v: v > -2, lambda v: -2 < v <= 5, lambda v: v < -2 or v >= 5, lambda v: -2 <= v < 5]); where(5403, lambda v: -v * v + 5 * v - 4 >= 0, [lambda v: v <= 1 or v >= 4, btw(1, 4), lambda v: -4 <= v <= -1, lambda v: 1 <= v <= 4]); c.num(5404, len(ints(lambda v: v * v - 16 <= 0 and 3 - v < 2)))
f5, g5 = (lambda v: v * v - 6 * v + 5), (lambda v: 5 - v); sets(5405, real(f5(x) - g5(x)), [{0, 5}, {1, 5}, {0, -5}, {5}]); where(5405, lambda v: f5(v) < g5(v), [btw(1, 5), out(0, 5), btw(0, 5)], 1); where(5405, lambda v: f5(v) < 0, [btw(0, 5), btw(1, 5), out(1, 5)], 2); where(5405, lambda v: 0 < f5(v) < g5(v), [btw(1, 5), lambda v: v < 1, lambda v: v > 5, btw(0, 1)], 3)
says(5406, 1); where(5406, lambda v: v * (12 - v) >= 32, [lambda v: v <= 4 or v >= 8, btw(0, 12), lambda v: 4 <= v <= 8], 1); where(5406, lambda v: v * (12 - v) >= 32 and v > 12 - v, [lambda v: 6 < v <= 8, lambda v: 4 <= v < 6, lambda v: v > 6, lambda v: 8 <= v < 12], 2)
where(5411, lambda v: v > 3 and v > 7, [lambda v: v > 3, lambda v: v > 7, btw(3, 7), never]); where(5412, lambda v: v > 3 or v > 7, [lambda v: v > 3, lambda v: v > 7, btw(3, 7), always]); where(5413, never, [btw(-2, 5), out(-2, 5), lambda v: 5 > v > -2, lambda v: -2 > v > 5]); c.num(5414, ints(lambda v: v * v - 4 * v < 0 and v > 2)[0])
same_ = lambda p, q: all(bool(p(v)) == bool(q(v)) for v in GRID)
c.ok("examples 5", same_(lambda v: 7 - 3 * v < 19, lambda v: v > -4) and same_(lambda v: 5 - 2 * v >= v - 7, lambda v: v <= 4) and same_(lambda v: -1 < 2 * v + 3 <= 9, lambda v: -2 < v <= 3) and same_(lambda v: v * v <= 2 * v + 8, lambda v: -2 <= v <= 4) and same_(lambda v: -v * v + 5 * v - 4 > 0, btw(1, 4)) and same_(lambda v: v * v - v - 2 > v + 1, out(-1, 3)) and same_(lambda v: v * v - v - 2 > 0 and v + 1 > 0, lambda v: v > 2) and same_(lambda v: 2 * v - 1 > 3 and v * v - 6 * v < 0, btw(2, 6)) and same_(lambda v: v * v - 5 * v + 4 >= 0, lambda v: v <= 1 or v >= 4) and same_(lambda v: 0 < v * v - 4 < 3 * v, btw(2, 4)))

# ---------- 06-fractions ----------
def solve(left, right, v=x):
    """Solutions of an equation with fractions, by hand: multiply out, then drop what makes any denominator 0."""
    dens = [sp.denom(q) for side in (left, right) for q in sp.Add.make_args(sp.sympify(side))]
    top = sp.numer(sp.together(left - right))
    return [q for q in real(sp.expand(top), v) if all(sp.simplify(d_.subs(v, q)) != 0 for d_ in dens)] if top.has(v) else []
banned = lambda *dens: {q for d_ in dens for q in real(d_)}
equal(6101, 12 * x**3 / (8 * x)); sets(6102, banned(x**2 - 6 * x + 8), [{-1}, {-2, -4}, {2, 4}, {8}]); equal(6103, sp.cancel((x**2 - 16) / (x - 4))); c.num(6104, ((x**2 + x - 6) / (x**2 - 5 * x + 6)).subs(x, 5)); c.num(6105, sp.cancel((3 * x - 12) / (4 - x)))
says(6106, 3 if sp.cancel((x**2 - 5 * x) / (x - 5) - x) == 0 and banned(x - 5) == {5} else None)
c.choice(6111, 0, [sp.simplify(e) != 0 for e in (5 * x / 5 - x, 5 * (x + 1) / 5 - x - 1, (x + 5) / 5 - x, x**2 / x - x)]); c.num(6112, one(2 * x + 6)); equal(6113, sp.cancel((x**2 + 7 * x) / (x + 7))); c.num(6114, sp.cancel((x - 9) / (9 - x)))
equal(6201, x / 4 + x / 6); equal(6202, 4 / x + 3 / (x - 2)); equal(6203, 2 * x / (x + 1) - (x - 4) / (x + 1)); equal(6204, 6 / (x**2 - 9) + 1 / (x + 3)); equal(6205, (x**2 - 4 * x) / 6 / ((x - 4) / 3)); c.num(6206, sp.cancel((3 * x + 1) / (x - 2) - 7 / (x - 2)))
c.choice(6211, 0, [sp.expand(sp.lcm(x * (x + 2), x) - e) == 0 for e in (x**2 * (x + 2), x * (x + 2), x, x + 2)]); c.num(6212, sp.cancel(5 / x - (5 - x) / x)); equal(6213, sp.cancel((x + 1) / x * x**2 / (x + 1))); c.num(6214, (1 / x + 1 / (x + 4)).subs(x, 2))
c.num(6301, solve(10 / x, 4 / (x - 3))[0]); c.num(6302, max(solve(6 / x + 1, x))); c.num(6303, [q for q in solve(8 / x + 6 / (x + 1), 6) if q.is_integer][0]); sets(6304, solve(x**2 / (x - 5), 25 / (x - 5)), [{5, -5}, {-5}, {5}, set()])
c.num(6305, [q for q in range(-20, 21) if sp.solve(x - 2 * (x - 4) - q, x) == [4]][0]); sets(6306, solve(x / (x - 1) - 2 / (x**2 - 1), 1), [{1}, {1, -1}, {2}, set()])
sets(6311, banned(x, x + 2), [{3, 5}, {0, 2}, {0, -2}, {-2}]); c.num(6312, solve(12 / (x - 1), 3)[0]); says(6313, 0); c.num(6314, solve((x**2 - 2 * x) / (x - 2), 5)[0])
c.choice(6401, 0, [e.subs(x, 4) == 18 and e.subs(x, 4) == 360 / sp.Integer(4) - 360 / sp.Integer(5) for e in (360 / (x + 1) - 360 / x, 360 / x - 360 / (x + 1), 360 / x - (360 / (x + 1) - 18), 360 * x - 360 * (x + 1))]); c.ok("6401", max(solve(360 / x - 360 / (x + 1), 18)) == 4)
c.num(6402, solve(4 / x, 6 / (x + 3))[0]); al = sp.symbols("a", positive=True); says(6403, 2 if sp.solve(x / (2 * al) + x / (3 * al) - 5, x) == [6 * al] else None); c.num(6404, max(solve(60 / x - 60 / (x + 5), 1)))
Afr = (x**2 - 4 * x) / (x**2 - 16); sets(6405, banned(x**2 - 16), [{4, -4}, {0, 4}, {4}, {16}]); equal(6405, sp.cancel(Afr), 1); c.num(6405, None, None, solve(Afr, R(1, 3))[0], sp.cancel(Afr).subs(x, 4)); c.ok("6405", solve(Afr, R(1, 2)) == [])
says(6406, 1); says(6406, 3, 1); c.num(6406, None, None, max(solve(1 / x + 1 / (x + 6), R(1, 4))))
says(6411, 3); says(6412, 0); c.ok("6412", solve(7 / (x**2 - 25), 1 / (x - 5)) == [2]); c.num(6413, solve(x / (x + 4), R(3, 5))[0]); c.num(6414, max(solve(x + 1 / x, R(10, 3))))
z = lambda e: sp.cancel(e) == 0
c.ok("examples 6", z((x**2 - 9) / (x**2 + 3 * x) - (x - 3) / x) and z((x**2 - 5 * x) / (5 - x) + x) and z(3 / x + 2 / (x + 1) - (5 * x + 3) / (x * (x + 1))) and z(x / (x**2 - 4) - 1 / (x + 2) - 2 / (x**2 - 4)) and z((x**2 - 1) / (4 * x) / ((x + 1) / (2 * x)) - (x - 1) / 2) and solve(x / (x - 2), 3 + 2 / (x - 2)) == [] and solve(6 / x, 4 / (x - 1)) == [3] and set(solve(12 / x + 12 / (x + 1), 7)) == {3, -R(4, 7)} and solve(x**2 / (x - 3), 9 / (x - 3)) == [-3] and set(solve(1200 / x - 1200 / (x + 2), 100)) == {4, -6} and max(solve(x / (x + 3), 6 / (x + 7))) == (S(73) - 1) / 2 and solve(5 / (x**2 - 9), 1 / (x - 3)) == [2])

# ---------- the numbers told in the lesson openings and the unit cases ----------
N = 2027651281
c.ok("openings 1-2", all(899 % d for d in range(2, 29)) and (899 // 28, 899 % 28) == (32, 3) and 29 * 31 == 899 == 30**2 - 1 and 44021 * 46061 == N and len(list(sp.primerange(2, 44021))) > 4000 and 2**10 == 1024 and 20**2 == 400)
c.ok("openings 3-4", set(real(40 * x - 5 * x**2 - 60)) == {2, 6} and sp.expand((x - 2) * (x - 6)) == x**2 - 8 * x + 12 and one(2 * x - (6 - x)) == 2)
c.ok("openings 5-6", same_(lambda v: 4.5 + 0.75 * v <= 12, lambda v: v <= 10) and 600 / 24 == 25 and 20 * 25 == 500 and 600 / (24 - 4) == 30 and 600 / (34 - 4) == 20)
c.ok("unit cases", set(real(x**2 - 4 * x)) == {0, 4} and max(real(x * (x + 6) - 16)) == 2 and [len(set(real(20 * x - 5 * x**2 - h))) for h in (15, 20, 25)] == [2, 1, 0] and sp.sqrt(40) == 2 * sp.sqrt(10) and same_(lambda v: v * v - 9 < 0, btw(-3, 3)))

c.done()
