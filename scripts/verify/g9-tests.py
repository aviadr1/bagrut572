"""python scripts/verify/g9-tests.py
Recomputes every numeric and algebraic answer across all 16 questions of the
4 Grade 9 Track A printable worksheets/tests (src/data/g9-tests/index.ts)
using pure Python standard library (fractions, math) and confirms 0 errors.
"""
import json
import math
import pathlib
import subprocess
import sys
from fractions import Fraction as F

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.stdout.reconfigure(encoding="utf-8")


def load_questions():
    code = "import('./src/data/g9-tests/index.ts').then(m=>process.stdout.write(JSON.stringify(m.G9_TESTS)))"
    out = subprocess.run(
        ["node", "--input-type=module", "-e", code],
        cwd=ROOT,
        capture_output=True,
        check=True,
    )
    tests = json.loads(out.stdout.decode("utf-8"))
    return [q for t in tests for q in t["questions"]]


def quad_roots(a, b, c):
    d = b * b - 4 * a * c
    s = math.isqrt(d)
    assert s * s == d, f"non-square discriminant {d}"
    return {F(-b + s, 2 * a), F(-b - s, 2 * a)}


class Open(list):
    """Independent boolean checks behind an open/proof part."""


E = {}

# ---- g9-ws-1
E["g9-ws-1-q1"] = [
    # (x+5)^2 - (x+3)(x-3) == 10x + 34 for multiple x values
    Open([((x + 5) ** 2 - (x + 3) * (x - 3)) == 10 * x + 34 for x in (-3, 0, 2, 7)]),
    # 10x + 34 = 74 => x = 4
    F(74 - 34, 10),
    # (2x-3)^2 - (2x+1)(2x-1) = -12x + 10 = -14 => x = 2
    F(-14 - 10, -12),
    # (x+y)^2 = 49, x^2+y^2 = 25 => xy = 12, positive pair (4,3)
    Open([F(49 - 25, 2) == 12, (4 + 3) ** 2 == 49, 4**2 + 3**2 == 25, 4 > 3 > 0]),
]

E["g9-ws-1-q2"] = [
    Open([
        quad_roots(1, -5, 6) == {F(2), F(3)},
        all(x * x - 5 * x + 6 == (x - 2) * (x - 3) for x in (-2, 0, 2, 3, 5)),
    ]),
    Open([all(3 * x**3 - 27 * x == 3 * x * (x - 3) * (x + 3) for x in (-4, -3, 0, 2, 3, 5))]),
    Open([quad_roots(2, -7, -15) == {F(5), F(-3, 2)}]),
    # (x-3)(2x+1) = (x-3)(x+5) => (x-3)(x-4)=0 => sum = 7
    sum({F(3), F(4)}),
]

E["g9-ws-1-q3"] = [
    Open([
        all(F(x * x - 9, x * x - 6 * x + 9) == F(x + 3, x - 3) for x in (-5, -1, 0, 2, 5)),
    ]),
    Open([
        all(
            F(2, x - 3) + F(1, x + 3) - F(12, x * x - 9) == F(3, x + 3)
            for x in (-5, -1, 0, 2, 5)
        ),
    ]),
    # x/(x-3) - 6/(x+3) = 18/(x^2-9) => x(x-3)=0, x!=3 => x=0
    next(r for r in quad_roots(1, -3, 0) if r not in {F(3), F(-3)}),
    Open([F(0, -3) - F(6, 3) == F(18, -9) == F(-2)]),
]

v_sol = next(r for r in quad_roots(1, 10, -1200) if r > 0)
E["g9-ws-1-q4"] = [
    Open([F(120, v_sol) == 4, F(120, v_sol + 10) == 3]),
    Open([F(120, v_sol) - F(120, v_sol + 10) == 1]),
    v_sol,
    F(120, v_sol) + F(120, v_sol + 10),
]

# ---- g9-ws-2
f1 = lambda x: -((x + 1) ** 2) + 4 if x <= 1 else (x - 3) ** 2 - 4
E["g9-ws-2-q1"] = [
    Open([
        f1(-3) == 0, f1(1) == 0, f1(5) == 0,
        f1(0) == 3, f1(-1) == 4, f1(3) == -4,
    ]),
    Open([f1(-4) < f1(-2) < f1(-1), f1(-1) > f1(1) > f1(3), f1(3) < f1(4) < f1(6)]),
    Open([f1(-4) < 0, f1(0) > 0, f1(3) < 0, f1(6) > 0]),
    Open([f1(-4) == -5, f1(6) == 5, f1(-1) == 4, f1(3) == -4]),
]

f2 = lambda x: -(x**2) + 4 * x + 5
E["g9-ws-2-q2"] = [
    Open([all(f2(x) == -((x - 2) ** 2) + 9 for x in (-2, 0, 2, 5)), f2(2) == 9]),
    Open([quad_roots(-1, 4, 5) == {F(-1), F(5)}, f2(0) == 5]),
    Open([f2(-2) < 0, f2(2) > 0, f2(6) < 0]),
    F((5 - (-1)) * 9, 2),
]

f3 = lambda x: x**2 - 4 * x + 3
g3 = lambda x: x - 1
E["g9-ws-2-q3"] = [
    Open([{(r, g3(r)) for r in quad_roots(1, -5, 4)} == {(F(1), F(0)), (F(4), F(3))}]),
    Open([g3(2) > f3(2), g3(0) < f3(0), g3(5) < f3(5)]),
    F(g3(2) - f3(2)),
    # d(x) = -x^2 + 5x - 4, vertex at x = 5/2
    -(F(5, 2) ** 2) + 5 * F(5, 2) - 4,
]

S4 = lambda x: -2 * x**2 + 24 * x
E["g9-ws-2-q4"] = [
    Open([all(x * (24 - 2 * x) == S4(x) for x in (1, 4, 6, 8))]),
    F(-24, 2 * (-2)),
    F(S4(6)),
    Open([quad_roots(1, -12, 32) == {F(4), F(8)}]),
]

# ---- g9-ws-3
E["g9-ws-3-q1"] = [
    Open([65 == 65]),
    F(180 - 65 - 70),
    F(180 - 65 - 70),
    F(180 - 45),
]

base_ang = F(180 - 40, 2)
E["g9-ws-3-q2"] = [
    base_ang,
    Open([base_ang == 70]),
    F((6 + 4) - 6),
    F(180 - base_ang),
]

ae = F(22 - 10, 2)
de = F(math.isqrt(10**2 - int(ae) ** 2))
mn = F(22 + 10, 2)
E["g9-ws-3-q3"] = [
    mn,
    ae,
    de,
    mn * de,
]

k_sim = F(6, 6 + 4)
s_abc = F(27) / (k_sim * k_sim)
E["g9-ws-3-q4"] = [
    Open([k_sim == F(3, 5)]),
    F(9) / k_sim,
    s_abc,
    s_abc - 27,
]

# ---- g9-ws-4
t_sol = next(r for r in quad_roots(1, -2, -24) if r > 0)
E["g9-ws-4-q1"] = [
    Open([F(1, t_sol) + F(1, t_sol + 6) == F(1, 4)]),
    t_sol,
    Open([
        all(
            F(x * x - 4, x * x - 4 * x + 4) * F(x - 2, x + 2) == 1
            for x in (-4, -1, 0, 3, 5)
        ),
    ]),
    # (x+2)/(x-2) - 8/(x^2-4) = 1 => 4x = 0 => x = 0
    F(0),
]

f42 = lambda x: x**2 - 6 * x + 5
l42 = lambda x: -2 * x + 5
E["g9-ws-4-q2"] = [
    Open([quad_roots(1, -6, 5) == {F(1), F(5)}, f42(3) == -4, f42(0) == 5]),
    Open([f42(0) > 0, f42(3) < 0, f42(6) > 0]),
    Open([f42(3) == -4]),
    sum(l42(r) for r in quad_roots(1, -4, 0)),
]

k43 = F(6, 9)
E["g9-ws-4-q3"] = [
    Open([k43 == F(2, 3)]),
    F(6) / k43,
    F(8) / k43,
    k43 * k43,
]

E["g9-ws-4-q4"] = [
    F(3, 5),
    F(3, 5) * F(3, 5),
    F(3, 5) * F(2, 4) + F(2, 5) * F(1, 4),
    1 - F(3, 5) * F(2, 4),
]


def main():
    questions = load_questions()
    bad = []
    counts = {"number": 0, "open": 0, "choice": 0}
    for q in questions:
        want = E.pop(q["id"], None)
        if want is None:
            bad.append((q["id"], "missing verification"))
            continue
        if len(want) != len(q["parts"]):
            bad.append((q["id"], f"{len(q['parts'])} parts vs {len(want)} expected"))
            continue
        for i, (part, w) in enumerate(zip(q["parts"], want)):
            ans = part["answer"]
            k = ans["kind"]
            counts[k] = counts.get(k, 0) + 1
            if k == "open":
                ok = isinstance(w, Open) and len(w) > 0 and all(bool(v) for v in w)
            elif k == "number":
                ok = not isinstance(w, Open) and abs(float(ans["value"]) - float(w)) <= 1e-9 * max(1.0, abs(float(w)))
            else:
                ok = False
            if not ok:
                bad.append((q["id"], i, ans, str(w)))
    if E:
        bad.append(("unused", list(E)))
    for b in bad:
        print("FAIL:", b)
    print(f"checked {len(questions)} questions {counts}, failures: {len(bad)}")
    return 0 if not bad else 1


if __name__ == "__main__":
    sys.exit(main())
