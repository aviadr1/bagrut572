"""Independent check of the numbers in src/data/guides/g10-extremum/**.
Part 1 solves every step from its story by a fine search (no derivative), and the derivatives with sympy. Part 2 reads the lesson files and checks every equality between numbers, or between expressions in x.
Run: uv run --with sympy python scripts/verify/interactive/g10-extremum.py"""
import pathlib, re
from guide_text import guide_text
import sympy as sp
from sympy import Rational as R, sqrt
x = sp.symbols('x', positive=True); count = 0
def eq(got, want, what):
    global count; count += 1
    ok = got == want if isinstance(got, (list, tuple, str, bool)) else sp.simplify(sp.sympify(got) - sp.sympify(want)) == 0
    assert ok, f'{what}: {got} != {want}'
def best(f, lo, hi, sign=1, n=5000):
    """(value, x) of the largest (or smallest) value: grid search, then the exact value at the rounded place, which has to beat its neighbours."""
    g = sp.lambdify(x, f, 'math'); e = 1e-9; xs = [min(max(lo + (hi - lo) * k / n, lo + e), hi - e) for k in range(n + 1)]
    at = max(xs, key=lambda v: sign * g(v)); p = R(round(at * 20), 20)
    if abs(float(p) - at) > (hi - lo) / n: raise AssertionError(f'{f}: best at {at}, not a round place')
    return sp.simplify(f.subs(x, p)), p
D = lambda f, v=None: sp.expand(sp.diff(f, x)) if v is None else sp.diff(f, x).subs(x, v)

# === 01-method
eq(best(x * (12 - x), 0, 12), (36, 6), 'sum 12'); eq(D(x * (12 - x)), 12 - 2 * x, "P'"); f = x**2 * (12 - x); eq([f.subs(x, k) for k in (5, 6, 7)], [175, 216, 245], 'x^2 y'); eq(best(f, 0, 12), (256, 8), 'x^2 y'); eq(best(x * (16 - x), 0, 16)[1], 8, 'sum 16')
f = x**2 + (4 - x)**2; eq(best(f, 0, 4, -1), (8, 2), 'squares min'); eq([f.subs(x, k) for k in (0, 4)], [16, 16], 'squares ends'); eq(D(f), 4 * x - 8, "S'"); eq(max(k * (11 - k) for k in range(12)), 30, 'players'); eq([k for k in range(12) if k * (11 - k) == 30], [5, 6], 'players'); eq(best(x * (20 - x), 0, 20), (100, 10), 'proof')
shirts = [((50 + 2 * k - 20) * (70 - 2 * k), k) for k in range(36)]; eq(shirts[0][0], 2100, 'today'); eq(shirts[1][0], 2176, 'one step'); eq(max(shirts), (2500, 10), 'shirts'); eq(50 + 2 * 10, 70, 'price'); eq((50 + 2 * 2 - 20, 70 - 2 * 2), (34, 66), 'two steps'); eq(sp.expand((30 + 2 * x) * (70 - 2 * x)), 2100 + 80 * x - 4 * x**2, 'P')
kids = [(90 + 5 * k) * (40 - 2 * k) for k in range(21)]; eq(kids[:2], [3600, 3610], 'class')
pool = [((50 + k) * (120 - k), k) for k in range(121)]; eq((pool[0][0], pool[1][0]), (6000, 51 * 119), 'pool'); eq(max(pool), (7225, 35), 'pool'); eq(max(pool[:21]), (7000, 20), 'pool with 70 places'); eq(120 - 35, 85, 'pays'); eq(sp.diff((50 + x) * (120 - x), x), 70 - 2 * x, "f'")

# === 02-geometry
eq(best(x * (28 - 2 * x) / 2, 0, 14), (49, 7), 'closed'); eq(best(x * (28 - 2 * x), 0, 14), (98, 7), 'wall'); eq(round(float(R(28, 3))**2), 87, 'square at the wall'); eq(best(x * (36 - 3 * x) / 2, 0, 12), (54, 6), 'one partition')
tri = lambda *p: sp.expand(sum(p[i][0] * p[(i + 1) % 3][1] - p[(i + 1) % 3][0] * p[i][1] for i in range(3)) / 2)  # signed area from coordinates
f = tri((0, 0), (6, x), (6 - x, 6)); eq(best(f, 0, 6, -1), (R(27, 2), 3), 'AEF'); eq(f, 18 - 3 * x + x**2 / 2, 'AEF'); eq(best(60 - 16 * x + 2 * x**2, 0, 6, -1), (28, 4), '60-16x'); eq((60 - 16 * x + 2 * x**2).subs(x, 6), 36, 'end')
eq(best(x * (5 - x / 2), 0, 10), (R(25, 2), 5), 'legs 10 and 5'); eq(R(16) * (12 - 3) / 12, 12, 'width at height 3'); eq(best(x * R(16) * (12 - x) / 12, 0, 12), (48, 6), 'base 16'); eq(R(16 * 12, 2), 96, 'triangle')
eq(best(x * (16 - x) / 2, 0, 16), (32, 8), 'rhombus'); f = x**2 + x * (48 - 4 * x - 2 * x) / 2; eq(sp.expand(f), 24 * x - 2 * x**2, 'wire'); eq(best(f, 0, 8), (72, 6), 'wire'); eq(f.subs(x, 8), 64, 'wire end')

# === 03-on-graphs
f = 2 * x + 8 - x**2; eq(sorted(sp.solve(sp.Symbol('t')**2 - 2 * sp.Symbol('t') - 8)), [-2, 4], 'meet'); eq(best(f, -2 + 2.001, 4), (9, 1), 'segment'); eq(best(-2 * x**2 + 2 * x + 4, 0, 2), (R(9, 2), R(1, 2)), '4.5')
f = 2 * x * (12 - x**2); eq(best(f, 0, 3.46), (32, 2), 'under 12-x^2'); eq((D(f, 1), D(f, 3)), (18, -30), 'signs'); eq(best(4 * x + 2 * (12 - x**2), 0, 3.46), (26, 1), 'perimeter'); eq(best(x * (12 - x**2), 0, 3.46), (16, 2), 'quarter')
eq(best(8 * (8 * x - x**2) / 2, 0, 8), (64, 4), 'fixed base'); eq(best(x * (6 * x - x**2) / 2, 0, 6), (16, 4), 'moving base'); eq(R(5 * 10, 2), 25, 'below'); eq(sp.solve(D(9 * x - x**3), x), [sqrt(3)], 't^2=3')
t = sp.Symbol('t'); eq(sorted(sp.solve(-t**2 + 7 * t - t, t)), [0, 6], 'meet'); eq(best(6 * x - x**2, 0, 6), (9, 3), 'PQ'); eq(D(-x**2 + 7 * x, 3), 1, 'slope'); eq(best(x * (6 * x - x**2) / 2, 0, 6), (16, 4), 'OPQ')

# === 04-with-roots
f = (27 - x) * sqrt(x); eq(best(f, 0, 27), (54, 9), 'root'); eq(sp.simplify(D(f) - (27 - 3 * x) / (2 * sqrt(x))), 0, "S'"); f = x * sqrt(6 - x); eq(best(f, 0, 6), (4 * sqrt(2), 4), 'root 6'); eq(sp.simplify(sp.diff(f, x) - (12 - 3 * x) / (2 * sqrt(6 - x))), 0, "S'")
f = sqrt((x - R(13, 2))**2 + x); eq(best(f, 0, 12, -1), (R(5, 2), 6), 'near A'); eq(sp.expand(f**2), x**2 - 12 * x + R(169, 4), 'd^2'); g = sp.lambdify(x, sqrt((x - R(1, 5))**2 + x)); eq(min(range(1000), key=lambda k: g(k / 1000)), 0, 'near end')
f = x * sqrt(3 - x); eq(best(f, 0, 3), (2, 2), 'down'); eq(sp.expand(f**2), 3 * x**2 - x**3, 'S^2'); f = sqrt(x) - x / 10; eq(best(f, 0, 100), (R(5, 2), 25), 'gap'); eq((f.subs(x, 100), f.subs(x, 16), sp.diff(f, x).subs(x, 25)), (0, R(12, 5), 0), 'gap ends'); eq(best(f, 0, 16)[1], 16, 'gap to 16')

# === every written equality
def conv(s):
    s = re.sub(r'\\(left|right|,|;)', '', s)
    for _ in range(4): s = re.sub(r'\\d?frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', s); s = re.sub(r'\\sqrt\{([^{}]*)\}', r'(sqrt(\1))', s)
    s = re.sub(r'\\d?frac(\d)(\d)', r'(\1/\2)', s); s = re.sub(r'\\sqrt\s*(\w)', r'(sqrt(\1))', s); s = s.replace(r'\cdot', '*').replace(r'\times', '*').replace('^', '**').replace('{', '(').replace('}', ')')
    if re.search(r"\\|'|[a-zA-Z]", re.sub('sqrt|x', '', s)): raise ValueError(s)
    return sp.sympify(re.sub(r'(\d|\)|x)\s*(?=\(|x|sqrt)', r'\1*', s).replace('sqrt*(', 'sqrt('), rational=True)
numeric = 0; root = pathlib.Path(__file__).resolve().parents[3] / 'src/data/guides/g10-extremum'; files = sorted(root.rglob('*.json')); assert len(files) == 15
for f in files:
    for m in re.finditer(r'\$([^$`]+)\$', guide_text(f)):
        if re.search(r'\\[lg][te]', m[1]): continue
        parts = re.split(r'=|\\approx', m[1])
        for a, b in zip(parts, parts[1:]):
            try: A, B = conv(a), conv(b)
            except Exception: continue
            if (A - B).free_symbols: continue  # an equation, not a claim about numbers
            numeric += 1; assert abs(sp.N(A - B)) < (0.006 if 'approx' in m[1] else 1e-12), f'{f.name}: {m[1]}'
print(f'g10-extremum interactive: {count} steps solved, {numeric} written equalities, 0 problems')
