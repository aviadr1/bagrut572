"""python scripts/verify/g9-algebra.py
Recomputes every numeric and algebraic answer of src/data/topics/g9-algebra from the givens
using pure Python standard library (fractions, math, numeric polynomial/rational evaluation)
and verifies all 84 exercises pass 100%.
"""
import json
import math
import pathlib
import re
import subprocess
import sys
from fractions import Fraction as F

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.stdout.reconfigure(encoding="utf-8")


def load_exercises():
    code = "import('./src/data/topics/g9-algebra/exercises.ts').then(m=>process.stdout.write(JSON.stringify(m.default)))"
    out = subprocess.run(
        ["node", "--input-type=module", "-e", code],
        cwd=ROOT,
        capture_output=True,
        check=True,
    )
    return {e["id"]: e for e in json.loads(out.stdout.decode("utf-8"))}


EX = load_exercises()
SEEN = set()
BAD = []


def get_part(no, i=0):
    eid = f"g9-algebra-{no:02d}"
    SEEN.add((eid, i))
    return eid, EX[eid]["parts"][i]["answer"]


def check_num(no, want, i=0):
    eid, a = get_part(no, i)
    w = float(want)
    if a["kind"] != "number":
        BAD.append(f"{eid}[{i}] expected number, got {a['kind']}")
        return
    if abs(a["value"] - w) > 1e-9:
        BAD.append(f"{eid}[{i}] value {a['value']} != computed {w}")
    # Also check display parses to the same number
    disp = a["display"].strip()
    try:
        shown = float(F(disp)) if "/" in disp else float(disp)
    except ValueError:
        BAD.append(f"{eid}[{i}] non-clean numeric display: {disp!r}")
        return
    if abs(shown - w) > 1e-9:
        BAD.append(f"{eid}[{i}] display {disp!r} = {shown} != computed {w}")


def tex_to_py(s):
    """Convert simple algebraic LaTeX option into a Python expression in x, a."""
    s = s.strip().strip("$").strip()
    s = s.replace(r"\dfrac", r"\frac").replace(r"\cdot", "*").replace(r"\,", "")
    for _ in range(5):
        s = re.sub(r"\\frac\{([^{}]*)\}\{([^{}]*)\}", r"((\1)/(\2))", s)
    s = s.replace("^", "**")
    s = re.sub(r"\{([^{}]*)\}", r"(\1)", s)
    # Implicit multiplication: 2x, 2(, )x, )(, ax, xa
    s = re.sub(r"(\d)([a-zA-Z(])", r"\1*\2", s)
    s = re.sub(r"([a-zA-Z)])(\()", r"\1*\2", s)
    s = re.sub(r"(\))([a-zA-Z\d])", r"\1*\2", s)
    s = re.sub(r"([a-zA-Z])([a-zA-Z])", r"\1*\2", s)
    return s


def eval_tex(s, x_val, a_val=3.7):
    expr = tex_to_py(s)
    return eval(expr, {"__builtins__": {}}, {"x": x_val, "a": a_val})


def check_alg(no, fn, i=0, extra_check=None):
    """Verify exactly one option equals fn(x, a) across test points (and passes extra_check if given)."""
    eid, ans = get_part(no, i)
    if ans["kind"] != "choice":
        BAD.append(f"{eid}[{i}] expected choice, got {ans['kind']}")
        return
    pts = [(1.3, 2.7), (2.9, -1.4), (-3.7, 4.1), (5.3, 1.9)]
    truths = []
    for opt in ans["options"]:
        ok = True
        try:
            for xv, av in pts:
                got = eval_tex(opt, xv, av)
                want = fn(xv, av)
                if abs(got - want) > 1e-6 * max(1.0, abs(want)):
                    ok = False
                    break
            if ok and extra_check is not None and not extra_check(opt):
                ok = False
        except Exception:
            ok = False
        truths.append(ok)
    matches = [j for j, t in enumerate(truths) if t]
    if matches != [ans["correct"]]:
        BAD.append(f"{eid}[{i}] alg choice mismatch: matches={matches}, correct={ans['correct']}, opts={ans['options']}")


def check_choice_idx(no, expected_idx, i=0):
    eid, ans = get_part(no, i)
    if ans["kind"] != "choice" or ans["correct"] != expected_idx:
        BAD.append(f"{eid}[{i}] choice mismatch: got {ans.get('correct')}, expected {expected_idx}")


def solve_quad(qa, qb, qc):
    disc = qb * qb - 4 * qa * qc
    if disc < 0:
        return []
    if disc == 0:
        return [F(-qb, 2 * qa)]
    sq = math.isqrt(disc)
    if sq * sq == disc:
        return sorted([F(-qb - sq, 2 * qa), F(-qb + sq, 2 * qa)])
    return sorted([(-qb - math.sqrt(disc)) / (2 * qa), (-qb + math.sqrt(disc)) / (2 * qa)])


# ---------- Lesson 1: 01-short-and-equations (01..28) ----------
# 01-expand-and-short
check_alg(1, lambda x, a: (x + 6) ** 2)
check_alg(2, lambda x, a: (3 * x - 4) ** 2)
check_num(3, 41 * 39)
check_num(4, ((2 * 1 + 5) ** 2 - (2 * 1 - 5) ** 2))  # coeff of x in kx
check_alg(5, lambda x, a: (2 * x + 7) * (2 * x - 7))
check_num(6, -3 + 8)  # coeff of x in (x+4)(2x-3)
check_num(7, 53**2 - 47**2)

# 02-equations-short
check_num(8, F(27 - 9, 6))
check_num(9, F(4 - 20, -8))
check_num(10, F(7 - 6, 1))
check_num(11, F(10 - 2, 2))
check_num(12, F(-15 - 25, -10))
check_num(13, F(10 + 3, 6 - 5))
# (x+2)^2 - x(x+4) = 4 != 9 -> no solution (index 0)
assert all((xv + 2) ** 2 - xv * (xv + 4) == 4 for xv in (-5, 0, 7))
check_choice_idx(14, 0)

# 03-quadratic-equations
check_num(15, max(solve_quad(3, -15, 0)))
check_num(16, max(solve_quad(1, -5, -6)))
check_num(17, max(solve_quad(2, -7, 3)))
check_num(18, F((-8) ** 2, 4 * 1))
assert set(solve_quad(2, -2, -12)) == {3, -2}
check_choice_idx(19, 2)
check_num(20, (-2) ** 2 - 4 * 3 * (-1))
check_num(21, len(solve_quad(1, 4, 7)))

# 04-systems-and-powers
check_num(22, max(solve_quad(1, -4, 3)))
x23 = max(solve_quad(1, -2, -3))
check_num(23, x23 + (2 * x23 + 4))
check_num(24, (F(2) ** 7 * F(2) ** (-3)) / ((F(2) ** 2) ** 2) * F(2) ** 3)
check_num(25, F(1) + F(1, 4) * 12 - F(1, 3) * 6)
check_alg(26, lambda x, a: (a**3) ** 4 / a**5)
check_num(27, F(1, 3) ** (-2))
x28 = solve_quad(1, -4, 4)[0]
check_num(28, x28**2)

# ---------- Lesson 2: 02-factoring (29..56) ----------
# 01-common-factor
check_alg(29, lambda x, a: 12 * x**2 - 18 * x, extra_check=lambda o: "6x(" in o)
check_num(30, F(3, 3))
check_alg(31, lambda x, a: x * (a - 3) + 5 * (3 - a))
check_alg(32, lambda x, a: x**3 + 2 * x**2 - 5 * x - 10)
check_num(33, math.gcd(24, 36))
check_num(34, 43 * 17 - 43 * 7)
check_alg(35, lambda x, a: a * (x + 4) - 2 * (x + 4))

# 02-short-formulas
check_alg(36, lambda x, a: 9 * x**2 - 16)
check_alg(37, lambda x, a: 4 * x**2 - 20 * x + 25)
check_num(38, 2 * 4 * 3)
check_alg(39, lambda x, a: (x + 5) ** 2 - 16)
# x^2 + 25 has no real roots -> index 2
assert len(solve_quad(1, 0, 25)) == 0
check_choice_idx(40, 2)
check_alg(41, lambda x, a: x**2 + 14 * x + 49)
check_num(42, 75**2 - 25**2)

# 03-trinomial
check_alg(43, lambda x, a: x**2 + 9 * x + 20)
check_alg(44, lambda x, a: x**2 - 3 * x - 18)
check_alg(45, lambda x, a: 2 * x**2 + 5 * x - 3)
check_num(46, F(6, 3))  # (-3)*(-k) = 6 => k = 2; also -2 - 9 = -11
assert (-3) * (-2) == 6 and (-2) + (-9) == -11
check_alg(47, lambda x, a: x**2 - 8 * x + 15)
check_num(48, 6 + (-2))
check_alg(49, lambda x, a: 3 * x**2 + 7 * x + 2)

# 04-combined
check_alg(50, lambda x, a: 3 * x**2 - 75, extra_check=lambda o: "(x-5)(x+5)" in o)
check_alg(51, lambda x, a: 2 * x**3 - 10 * x**2 + 12 * x, extra_check=lambda o: "(x-2)(x-3)" in o)
check_num(52, max([0] + solve_quad(1, -4, -12)))
check_num(53, sum([-3, 3]))  # real roots of x^4 - 81 = 0
check_alg(54, lambda x, a: 5 * x**3 - 20 * x, extra_check=lambda o: "(x-2)(x+2)" in o)
check_num(55, len({0, -3, 3}))
check_num(56, min([-2, -3, 3]))

# ---------- Lesson 3: 03-fractions (57..84) ----------
# 01-domain-and-simplify
assert set(solve_quad(1, 0, -16)) == {-4, 4}
check_choice_idx(57, 1)
check_alg(58, lambda x, a: (x**2 - 9) / (x**2 + 3 * x))
check_alg(59, lambda x, a: (x**2 - 5 * x + 6) / (x**2 - 4))
check_num(60, -4)
assert all(abs((4 * xv - 12) / (3 - xv) - (-4)) < 1e-9 for xv in (-2, 0, 5))
check_num(61, F(10, 2))
check_alg(62, lambda x, a: (x**2 + 6 * x + 9) / (x**2 - 9))
check_num(63, len({0, -2, 2}))

# 02-operations
check_alg(64, lambda x, a: ((x**2 - 16) / (3 * x)) * ((6 * x) / (x + 4)))
check_alg(65, lambda x, a: ((x**2 - 9) / (x + 2)) / ((x - 3) / (2 * x + 4)))
check_alg(66, lambda x, a: x / (x - 1) - 1 / (x**2 - 1))
check_num(67, 5)
assert all(abs(5 * xv / (xv - 2) + 10 / (2 - xv) - 5) < 1e-9 for xv in (-3, 0, 7))
check_alg(68, lambda x, a: (x - 3) * (x + 3))
check_alg(69, lambda x, a: 2 / x + 3 / (x + 1))
check_num(70, 6)
assert all(abs(((3 * xv - 6) / (xv + 5)) * ((2 * xv + 10) / (xv - 2)) - 6) < 1e-9 for xv in (-1, 0, 4))

# 03-fraction-equations
check_num(71, F(22, 2))
assert F(3, 11 - 2) == F(5, 11 + 4)
sol72 = [v for v in solve_quad(1, 6, -27) if v not in (3, -3)]
check_num(72, sol72[0])
assert F(-9, -9 - 3) + F(3, -9 + 3) == F(18, (-9) ** 2 - 9)
sol73 = [v for v in solve_quad(1, 0, -25) if v > 0]
check_num(73, sol73[0])
assert F(12, 5 - 1) - F(12, 5 + 1) == 1
sol74 = [v for v in [4] if v != 4]
check_num(74, len(sol74))
check_num(75, F(12, 6))
assert F(4, 2 - 1) + F(2, 2 + 1) == F(14, 2**2 - 1)
sol76 = [v for v in solve_quad(1, 0, -25) if v != 5]
check_num(76, sol76[0])
check_num(77, F(12, 3))
assert F(4 + 6, 4) == F(5, 2)

# 04-word-problems
check_num(78, [v for v in solve_quad(1, 5, -300) if v > 0][0])
assert F(60, 15) - F(60, 20) == 1
check_num(79, [v for v in solve_quad(1, -2, -80) if v > 2][0])
assert F(120, 8) - F(120, 10) == 3
check_num(80, F(1, F(1, 6) + F(1, 12)))
check_num(81, F(10 - 6, 3 - 2))
assert F(4 + 2, 4 + 5) == F(2, 3)
assert F(120, 40) - F(120, 60) == 1
check_choice_idx(82, 1)
check_num(83, F(1, F(1, 3) + F(1, 6)))
check_num(84, [v for v in solve_quad(1, 2, -24) if v > 0][0])
assert F(240, 4) - F(240, 6) == 20

# ---------- Enriched Track A multi-step (85..90) ----------
# 85: A(x) = (x^2 - 7x + 12) / (x^2 - 9) = (x - 4) / (x + 3) for x != +-3
assert set(solve_quad(1, 0, -9)) == {-3, 3}
check_choice_idx(85, 1, 0)
check_num(85, 4, 1)
check_num(85, 11, 2)
assert F(11 - 4, 11 + 3) == F(1, 2)

# 86: B(x) = ((x+2)/(x-2) - (x-2)/(x+2)) : (4x/(x^2-4)) = 2 for x != -2, 0, 2
check_num(86, len({-2, 0, 2}), 0)
check_num(86, 2, 1)
assert all(abs((((xv + 2) / (xv - 2) - (xv - 2) / (xv + 2)) / (4 * xv / (xv**2 - 4))) - 2) < 1e-9 for xv in (-5, 1, 3.5))

# 87: (x+2)/(x-2) - 16/(x^2-4) = 2/(x+2) -> x^2 + 2x - 8 = 0 -> x = 2 (extraneous), x = -4 (valid)
roots87 = solve_quad(1, 2, -8)
assert set(roots87) == {-4, 2}
check_num(87, 2, 0)
check_num(87, -4, 1)
assert F(-4 + 2, -4 - 2) - F(16, (-4) ** 2 - 4) == F(2, -4 + 2)

# 88: 36/(x-6) - 36/x = 1 -> x^2 - 6x - 216 = 0 -> x = 18; total time = 36/18 + 36/12 = 5
v88 = [v for v in solve_quad(1, -6, -216) if v > 6][0]
check_num(88, v88, 0)
check_num(88, F(36, v88) + F(36, v88 - 6), 1)

# 89: 1/(x-6) + 1/x = 1/4 -> x^2 - 14x + 24 = 0 -> x = 12 (B), x-6 = 6 (A)
b89 = [v for v in solve_quad(1, -14, 24) if v > 6][0]
check_num(89, b89 - 6, 0)
check_num(89, b89, 1)
assert F(1, b89 - 6) + F(1, b89) == F(1, 4)

# 90: (x+4)(96/x - 2) = 96 -> x^2 + 4x - 192 = 0 -> x = 12, w = 8, P = 40
x90 = [v for v in solve_quad(1, 4, -192) if v > 0][0]
w90 = F(96, x90)
assert (x90 + 4) * (w90 - 2) == 96
check_num(90, x90, 0)
check_num(90, 2 * (x90 + w90), 1)

# Verify every single exercise and part was checked
missing = [
    (eid, i)
    for eid, ex in EX.items()
    for i in range(len(ex["parts"]))
    if (eid, i) not in SEEN
]
if missing:
    BAD.append(f"Unchecked parts: {missing}")

if len(EX) != 90:
    BAD.append(f"Expected 90 exercises, found {len(EX)}")

if BAD:
    for msg in BAD:
        print("FAIL:", msg)
    sys.exit(1)

print(f"OK: verified all {len(SEEN)} exercise parts across {len(EX)} exercises in g9-algebra.")
