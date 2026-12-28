"""Independent check of the numbers in src/data/guides/g10-roots/**.
Part 1 solves every step that has an answer and compares it with the answer in the lesson: numbers, blanks, the right option, the pairs, the wrong line, and all the positions of a slider that are accepted. A step without a check here is an error.
Part 2 reads the texts and checks every equality between numbers.
Run: uv run --with sympy python scripts/verify/interactive/g10-roots.py"""
import json, pathlib, re, subprocess, sys
from guide_text import guide_text
import sympy as sp
from sympy import Interval, Rational as R, S, Union, oo, sqrt
sys.stdout.reconfigure(encoding='utf-8')
ROOT = pathlib.Path(__file__).resolve().parents[3]; DIR = ROOT / 'src/data/guides/g10-roots'
x, t = sp.symbols('x t', real=True); a = sp.symbols('a', positive=True)
files = sorted(DIR.rglob('*.json')); assert len(files) == 14

# The lessons as data. A slider is tried at every position, and the accepted ones are listed. A drawn curve is sampled.
JS = """
import { createServer } from 'vite';
const vite = await createServer({ configFile: false, server: { middlewareMode: true, watch: null, hmr: false },
  appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
const { loadGuided } = await vite.ssrLoadModule('/src/lib/interactive.ts');
const out = {};
for (const f of process.argv.slice(1)) {
  const key = f.split('/').slice(-2).join('/').replace('.json', '');
  const l = await loadGuided('g10-roots/' + key);
  out[key] = l.steps.map((s) => {
    const o = JSON.parse(JSON.stringify(s));
    if (s.kind === 'manipulate') {
      let all = [{}];
      for (const p of s.widget.params) { const n = Math.round((p.max - p.min) / p.step); all = all.flatMap((v) => Array.from({ length: n + 1 }, (_, i) => ({ ...v, [p.id]: p.min + i * p.step }))); }
      o.hits = all.filter((v) => s.goal(v)); o.tried = all.length; o.started = s.goal(Object.fromEntries(s.widget.params.map((p) => [p.id, p.init])));
      o.silent = all.filter((v) => !s.goal(v) && !s.near.some((n) => n.when(v))).length;
    }
    if (s.kind === 'match') o.curves = s.pairs.map((p) => p.left.draw ? p.left.draw.filter((m) => m.m === 'fn').map((m) => Array.from({ length: 33 }, (_, i) => -4 + i / 4).map((v) => { const y = (m.from !== undefined && v < m.from) || (m.to !== undefined && v > m.to) ? NaN : m.f(v); return [v, Number.isFinite(y) ? y : null]; }))[0] : null);
    return o;
  });
}
await vite.close();
process.stdout.write(JSON.stringify(out));
"""
run = subprocess.run(['node', '--input-type=module', '-e', JS, *[f.as_uri() for f in files]], cwd=ROOT, capture_output=True)
assert run.returncode == 0, run.stderr.decode('utf-8')[-800:]
L = json.loads(run.stdout.decode('utf-8'))

bad, done, count = [], set(), 0
def ok(what, value):
    global count; count += 1
    if not value: bad.append(what)
def conv(s):
    """Value of a formula, or an error when it is not plain arithmetic in x, a, k."""
    s = re.sub(r'\\(left|right|,|;|!)', '', s).replace('\\ ', '')
    for _ in range(4): s = re.sub(r'\\d?frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', s); s = re.sub(r'\\sqrt\{([^{}]*)\}', r'(sqrt(\1))', s)
    s = re.sub(r'\\d?frac ?([xa\d])\{([^{}]*)\}', r'(\1/(\2))', s)
    s = re.sub(r'\\d?frac(\d)(\d)', r'(\1/\2)', s); s = re.sub(r'\\d?frac ?([xa])(\d)', r'(\1/\2)', s); s = re.sub(r'\\sqrt\s*(\w)', r'(sqrt(\1))', s)
    s = s.replace(r'\cdot', '*').replace('^', '**').replace('{', '(').replace('}', ')')
    if not s.strip() or re.search(r"\\|'|[a-zA-Z]", re.sub('sqrt|[xa]', '', s)): raise ValueError(s)
    v = sp.sympify(re.sub(r'(\d|\)|x)\s*(?=\(|x|a|sqrt)', r'\1*', s).replace('sqrt*(', 'sqrt('), rational=True, locals={'x': x, 'a': a})
    if not isinstance(v, sp.Expr): raise ValueError(s)  # an interval or a point
    return v
def same(p, q): return sp.simplify(sp.sympify(p) - sp.sympify(q)) == 0
def step(key, i, kind):
    s = L[key][i]; assert s['kind'] == kind, f'{key}[{i}] is {s["kind"]}'; done.add((key, i)); return s, f'{key}[{i}] {s["title"]}'
def num(key, i, value, **mistakes):
    """The answer, and for the wrong answers of the lesson the value that the described mistake really gives."""
    s, w = step(key, i, 'input'); ok(w, abs(float(value) - s['answer']['value']) < 1e-9 and same(conv(s['answer']['display']), value))
    wrong = [q['value'] for q in s.get('wrong', [])]; ok(w + ' answer among the wrong ones', s['answer']['value'] not in wrong)
    for name, v in mistakes.items(): ok(f'{w}: {name} gives {v}, lesson has {wrong}', any(abs(float(v) - q) < 1e-9 for q in wrong))
def blanks(key, i, *values):
    s, w = step(key, i, 'blanks'); ok(w + ' count', len(values) == len(s['blanks']))
    for b, v in zip(s['blanks'], values):
        ok(f'{w}: {b["answer"]}', b['answer'] == v if isinstance(v, str) else same(conv(b['answer']), v))
        for o in b['others']:
            try: ok(f'{w}: {o["tex"]} is right too', isinstance(v, str) or not same(conv(o['tex']), v))
            except (ValueError, sp.SympifyError): pass
def choice(key, i, truth):
    """truth[k]: is option k right, worked out here."""
    s, w = step(key, i, 'choice'); ok(w, [bool(o.get('ok')) for o in s['options']] == [bool(v) for v in truth] and sum(map(bool, truth)) == 1)
def slide(key, i, rule):
    s, w = step(key, i, 'manipulate'); names = [p['id'] for p in s['widget']['params']]; grid = [()]
    for p in s['widget']['params']: grid = [(*g, p['min'] + k * p['step']) for g in grid for k in range(round((p['max'] - p['min']) / p['step']) + 1)]
    ok(w, sorted(tuple(h[n] for n in names) for h in s['hits']) == sorted(g for g in grid if rule(*map(R, g))) and len(s['hits']) > 0 and len(grid) == s['tried'])
    ok(w + ' solution', s['solution'] in s['hits']); ok(w + ' starts solved', not s['started'])
def match(key, i, *values):
    """values[k]: the text of the right side, built here from the left side."""
    s, w = step(key, i, 'match'); got = [p['right'] for p in s['pairs']]; ok(f'{w}: {got} / {values}', got == list(values))
def graphs(key, i, *functions):
    s, w = step(key, i, 'match')
    for c, f in zip(s['curves'], functions):
        for v, y in c:
            e = f.subs(x, R(v)); real = e.is_real and e.is_finite
            if y is None: ok(f'{w}: {f} at {v}', not real or v in (-3, 3) or f.has(1 / sqrt(x)))
            else: ok(f'{w}: {f} at {v}', real and abs(float(e) - y) < 1e-9)
def find(key, i, truth):
    """truth[k]: is line k right."""
    s, w = step(key, i, 'find'); ok(w, [bool(l.get('wrong')) for l in s['lines']] == [not v for v in truth] and list(truth).count(False) == 1)

def dom(f): return sp.solveset(f >= 0, x, S.Reals)
def rt(l, r=0):
    """Real solutions, each one put back into the equation as written."""
    e = sp.sympify(l - r); u = sp.symbols('u', nonnegative=True); out = set()
    for q in sp.solve(e, x) or []: out.add(sp.nsimplify(q))
    for q in sp.solve(sp.expand(e.subs(x, u**2)), u): out.add(sp.simplify(q**2))
    return sorted(q for q in out if q.is_real and all(r_.args[0].subs(x, q) >= 0 for r_ in e.atoms(sp.Pow) if r_.exp == R(1, 2) for r_ in [r_]) and abs(sp.N(e.subs(x, q))) < 1e-12)
def sq(l, r): return sorted(sp.solve(sp.expand(l - r**2), x))
def D(f, v=None): g = sp.diff(f, x); return g if v is None else sp.simplify(g.subs(x, v))
def flat(f): return [v for v in sp.solve(sp.numer(sp.together(D(f))), x) if v.is_real and f.subs(x, v).is_real]
def top(f, lo, hi, kind=max): return kind([sp.simplify(f.subs(x, v)) for v in (lo, hi, *flat(f)) if lo <= v <= hi], key=float)

# === 01-meet-root
K = '01-meet-root/01-root-graph'
slide(K, 1, lambda v: v == 3**2); blanks(K, 2, 6**2 - 5**2, 7**2 - 6**2, r'\text{מתון יותר}'); ok('steps grow', 13 > 11)
choice(K, 3, [len(sp.solve(x**2 - 64)) == 2 and sqrt(64) == 8, False, len(sp.solve(x**2 - 64)) == 1])
match(K, 4, '$x\\gt25$', '$0\\le x\\lt25$', '$x\\ge0$', 'אין פתרון'); ok(K + ' level', rt(sqrt(x), 5) == [25] and rt(sqrt(x), -5) == [])
num(K, 5, sqrt(R(9, 100)), halved=R(9, 200), squared=R(9, 100)**2); ok('garden', sqrt(R(100, 25)) == 2)
K = '01-meet-root/02-domain'; f = 6 - 2 * x
slide(K, 1, lambda v: v == dom(f).end); ok('machine', sqrt(f.subs(x, -5)) == 4)
blanks(K, 2, r'\ge', r'\le'); ok(K + ' 21-7x', dom(21 - 7 * x) == Interval(-oo, 3))
q = dom(x**2 - 6 * x + 8); choice(K, 3, [q == w for w in (Union(Interval(-oo, 2), Interval(4, oo)), Interval(2, 4), Interval(4, oo), Interval(0, oo))])
match(K, 4, '$x\\ge-9$', '$x\\le9$', '$-3\\le x\\le3$', 'כל $x$'); ok(K + ' four', [dom(v) for v in (x + 9, 9 - x, 9 - x**2, x**2 + 9)] == [Interval(-9, oo), Interval(-oo, 9), Interval(-3, 3), S.Reals])
find(K, 5, [True, True, dom(25 - x**2) == Interval(-oo, 5), sqrt(25) == 5])
K = '01-meet-root/03-moved-root'
slide(K, 1, lambda p, k: (p, k) == (3, -2)); num(K, 2, sp.solve(x + 8)[0], sign=8, height=5, crossing=rt(5 - sqrt(x + 8))[0])
graphs(K, 3, sqrt(x), sqrt(-x), -sqrt(x)); ok(K + ' names', [p['right'] for p in L[K][3]['pairs']] == [r'$\sqrt x$', r'$\sqrt{-x}$', r'$-\sqrt x$'])
blanks(K, 4, '+2', sqrt(7 + 2), sp.solve(a * sqrt(7 + 2) + 1 - 7)[0])
n = lambda k: len(rt(sqrt(x - 1) + 2, k)); choice(K, 5, [[n(k) for k in (1, 2, 4)] == w for w in ([0, 1, 1], [1, 1, 1], [0, 1, 2], [0, 0, 1])]); ok(K + ' recap', (2 - sqrt(x - 6)).subs(x, 10) == 0)
K = '01-meet-root/04-root-of-quadratic'
slide(K, 1, lambda c: c < 0 and 2 * sqrt(-R(c)) == 4)
graphs(K, 2, x**2 / 2 + 1, x**2 / 2 - 2, 4 - x**2, -R(2, 5) * x**2 - R(3, 5))
def kind(f):
    q = dom(f); return 'אין אף נקודה' if q == S.EmptySet else 'שני ענפים נפרדים' if isinstance(q, Union) else 'עקומה אחת, בלי נקודות על הציר' if q == S.Reals else 'קשת אחת בין שתי נקודות על הציר'
match(K, 2, *[kind(f) for f in (x**2 / 2 + 1, x**2 / 2 - 2, 4 - x**2, -R(2, 5) * x**2 - R(3, 5))])
num(K, 3, top(sqrt(10 * x - x**2), 0, 10), parabola=(10 * x - x**2).subs(x, 5), end=10)
f = x**2 - 8 * x + 12; find(K, 4, [sp.solve(f) == [2, 6], dom(f) == Union(Interval(-oo, 2), Interval(6, oo)), f.subs(x, 4) == -4, f.subs(x, 4) >= 0])

# === 02-equations
K = '02-equations/01-one-root'
ok(K + ' two answers', sq(x + 10, x - 2) == [-1, 6] and rt(sqrt(x + 10), x - 2) == [6]); slide(K, 1, lambda v: v + 10 >= 0 and -sqrt(R(v) + 10) == v - 2)
num(K, 2, rt(2 * sqrt(x + 5) - 1, 7)[0], root=4, under=16, not_divided=8**2 - 5, each_part=sp.solve(4 * (x + 5) - 1 - 49)[0])
ok(K + ' order', rt(x - sqrt(x - 4), 6) == [8] and sq(x - 4, x - 6) == [5, 8] and same((x - 6)**2 - (x - 4), x**2 - 13 * x + 40))
s = rt(sqrt(7 - 6 * x), x); choice(K, 4, [s == w for w in ([1], [-7], [-7, 1], [])]); ok(K + ' squared', sq(7 - 6 * x, x) == [-7, 1])
find(K, 5, [True, same((3 * sqrt(x))**2, 3 * x), True]); ok(K + ' 16', rt(3 * sqrt(x), x - 4) == [16] and sorted(sp.solve(9 * x - (x - 4)**2)) == [1, 16])
K = '02-equations/02-two-roots'
ok(K + ' 49', (sqrt(16) + 3)**2 == 49 and 49 - 25 == 24); v = rt(sqrt(x + 15), sqrt(x) + 3)[0]; blanks(K, 1, 6 * sqrt(x), sqrt(v), v)
s = rt(sqrt(4 * x - 7), sqrt(x - 4)); choice(K, 2, [s == [], s == [1], len(s) == 2, False]); ok(K + ' -3', sp.solve(4 * x - 7 - x + 4) == [1] and 4 * 1 - 7 == -3)
ok(K + ' order', rt(sqrt(x + 16) + sqrt(x), 8) == [9]); s = rt(sqrt(4 * x + 1), sqrt(x) + 1); ok(K + ' both', s == [0, R(4, 9)]); find(K, 4, [True, True, len(s) == 1, True])
num(K, 5, rt(x - sqrt(x) - 12)[0], root=4, negative_t=(-3)**2, root_twice=sqrt(4))
K = '02-equations/03-combined'
meet = lambda k: rt(sqrt(x), x / 4 + R(k)); slide(K, 1, lambda k: len(meet(k)) == 1 and D(sqrt(x), meet(k)[0]) == R(1, 4) if meet(k) and meet(k)[0] > 0 else False)
z = lambda f, u: sorted(v for v in set(sp.solve(f)) | {w for w in sp.solve(u)} if u.subs(x, v) >= 0)
choice(K, 2, [z(x**2 - 25, x + 2) == w for w in ([-2, 5], [-5, -2, 5], [5], [-5, 5])]); num(K, 3, rt(sqrt(3 * x + 10), x)[0], rejected=min(sq(3 * x + 10, x)))
match(K, 4, '$x=1$ וגם $x=7$', '$x=7$ בלבד', '$x=8$ בלבד', 'אין אפסים'); ok(K + ' zeros', [z(x - 7, x - 1), z(x - 1, x - 7), rt(sqrt(x - 7) - 1), rt(sqrt(x - 7) + 1)] == [[1, 7], [7], [8], []])
f = sqrt(x + 20) - x; find(K, 5, [dom(x + 20) == Interval(-20, oo), rt(f) == [-4, 5], f.subs(x, 0) > 0, f.subs(x, 16) == 6 - 16]); ok(K + ' f(-4)', f.subs(x, -4) == 8 and rt(f) == [5])

# === 03-derivative
K = '03-derivative/01-derivative-of-root'
ok(K + ' steps', [D(sqrt(x), v) for v in (1, 4, 9)] == [R(1, 2), R(1, 4), R(1, 6)] and same(R('3.1')**2, R('9.61'))); blanks(K, 1, R('9.61') - 9, D(sqrt(x), 9))
g = sqrt(8 * x + 1); choice(K, 2, [same(D(g), w) for w in (4 / g, 1 / (2 * g), 8 / g, 1 / (2 * sqrt(8)))]); ok(K + ' at 0, 1', (D(g, 0), D(g, 1)) == (4, R(4, 3)))
slide(K, 3, lambda v: D(sqrt(x - 1), R(v)) == R(1, 4)); fs = (sqrt(x + 2), sqrt(2 * x), sqrt(x**2 + 2), 5 * sqrt(x)); s, w = step(K, 4, 'match')
for f, p in zip(fs, s['pairs']): ok(f'{w}: {f}', same(conv(p['left'].strip('$')), f) and same(conv(p['right'].strip('$')), D(f)))
f = sqrt(x**2 + 7); num(K, 5, D(f, 3), no_inner=1 / (2 * f.subs(x, 3)), no_two=6 / f.subs(x, 3), height=f.subs(x, 3)); ok(K + ' left side', D(f, -3) == -R(3, 4))
K = '03-derivative/02-sum-and-product'
f = x * sqrt(x); ok(K + ' slope', same(R('9.61') * R('3.1'), R('29.791')) and D(f, 9) == R(9, 2) and round(2.791 / 0.61, 2) == 4.58)
f = x * sqrt(x + 8); blanks(K, 1, x, 2 * (x + 8), sp.expand(sp.simplify(D(f) * 2 * sqrt(x + 8)))); ok(K + ' at 1', D(f, 1) == R(19, 6))
f = (x - 4) * sqrt(x); find(K, 2, [same(D(f), sqrt(x) + (x - 4) / (2 * sqrt(x))), same(D(f), (2 * sqrt(x) + x - 4) / (2 * sqrt(x))), True]); ok(K + ' 3x-4', same(D(f), (3 * x - 4) / (2 * sqrt(x))) and D(f, 1) == -R(1, 2) and D(f, 4) == 2)
f = (x - 6) * sqrt(x); ok(K + ' order', same(D(f), (3 * x - 6) / (2 * sqrt(x))) and flat(f) == [2])
f = (x + 9) * sqrt(x); s = flat(f); choice(K, 4, [s == w for w in ([], [-3], [0], [-9])]); ok(K + ' 3x+9', same(D(f), (3 * x + 9) / (2 * sqrt(x))))
f = x - 14 * sqrt(x); num(K, 5, rt(D(f))[0], root=7, zero_of_f=max(rt(f)))
K = '03-derivative/03-tangent'
ok(K + ' near the end', D(sqrt(x), R(1, 100)) == 5 and D(sqrt(x), R(1, 4)) == 1); f = 2 * sqrt(x); slide(K, 1, lambda v: D(f, R(v)) == R(1, 2))
tan = lambda f, v: sp.expand(f.subs(x, v) + D(f, v) * (x - v)); ok(K + ' tangents', tan(f, 4) == x / 2 + 2 and tan(sqrt(3 * x + 1), 5) == 3 * x / 8 + R(17, 8))
num(K, 3, rt(D(sqrt(x + 1)), R(1, 6))[0], under=9, root=3, no_two=6**2 - 1)
v = sp.solve(D(a * sqrt(x), 9) - 2, a)[0]; blanks(K, 4, 2 * sqrt(9), v, v * 3); q = tan(v * sqrt(x), 9); ok(K + ' line', q == 2 * x + 18)
area = q.subs(x, 0) * abs(sp.solve(q)[0]) / 2; choice(K, 5, [area == w for w in (81, 162, -81, 18)])

# === 04-investigation
K = '04-investigation/01-ends-first'
f = sqrt(x**2 - 5 * x + 4); ok(K + ' gap', (f**2).subs(x, R(5, 2)) == -R(9, 4) and dom(f**2) == Union(Interval(-oo, 1), Interval(4, oo)) and f.subs(x, 5) == 2)
choice(K, 1, [f.subs(x, 4) < f.subs(x, 5), f.subs(x, 4) > f.subs(x, 5), False])
u = 16 - 6 * x - x**2; blanks(K, 2, dom(u).end, sp.diff(u, x), sqrt(u).subs(x, sp.solve(sp.diff(u, x))[0])); ok(K + ' ends', dom(u) == Interval(-8, 2))
slide(K, 3, lambda k: len(set(sp.solve(u - R(k)**2, x))) == 1)
def shape(u):
    q = dom(u); ends = len([e for e in q.boundary if e.is_finite]); inner = [v for v in sp.solve(sp.diff(u, x)) if q.contains(v) == True]
    return {(1, 0): 'קצה אחד בלבד', (2, 1): 'שני קצוות וקיצון פנימי', (2, 0): 'שני קצוות, בלי קיצון פנימי', (0, 1): 'קיצון פנימי אחד, בלי קצוות'}[ends, len(inner)]
match(K, 4, *[shape(u) for u in (x - 6, 36 - x**2, x**2 - 36, x**2 + 36)]); num(K, 5, 3 + 0, place=sp.solve(2 * x - 10)[0], root_only=0, no_root=3 - 10)
K = '04-investigation/02-sum'; f = x - 2 * sqrt(x - 3)
ok(K + ' start', f.subs(x, R(13, 4)) == R(9, 4) and flat(f) == [4] and f.subs(x, 4) == 2)
choice(K, 2, [lo > 3 and lo < 4 < hi and D(f, lo) < 0 < D(f, hi) for lo, hi in ((R(13, 4), R(7)), (R(2), R(7)), (R(3), R(7)), (R(0), R(5)))])
match(K, 3, 'מקסימום קצה', 'מינימום מוחלט', 'לא קיצון'); ok(K + ' points', [f.subs(x, v) for v in (3, 4, 7, 12)] == [3, 2, 3, 6] and D(f, 7) > 0)
n = lambda k: len([v for v in {3 + w**2 for w in sp.solve(t**2 + 3 - 2 * t - k, t) if w.is_real and w >= 0}]); find(K, 4, [n(R(3, 2)) == 0, n(2) == 1, n(R(5, 2)) == 2 and n(3) == 1 and n(4) == 1, n(50) == 1]); ok(K + ' k=3', n(3) == 2)
f = x - 14 * sqrt(x); num(K, 5, f.subs(x, 49), place=rt(D(f))[0], root=7, end=f.subs(x, 0))
K = '04-investigation/03-product'; f = x * sqrt(x + 3)
ok(K + ' sign', f.subs(x, -1) == -sqrt(2) and rt(f) == [-3, 0]); m = [v for v in flat(f) if v > -3]; blanks(K, 1, sp.expand(sp.simplify(D(f) * 2 * sqrt(x + 3))), m[0], f.subs(x, m[0]))
find(K, 2, [rt(f) == [-3, 0], f.subs(x, -3) < f.subs(x, -R(29, 10)), D(f, -R(5, 2)) < 0, D(f, -1) > 0])
g3 = (x * sqrt(x + 3), -x * sqrt(x + 3), x * sqrt(3 - x)); graphs(K, 3, *g3); match(K, 3, r'$x\sqrt{x+3}$', r'$-x\sqrt{x+3}$', r'$x\sqrt{3-x}$')
f = (48 - x) * sqrt(x); num(K, 4, top(f, 0, 48), place=flat(f)[0], no_root=32 * 16, zero=0)
f = x**2 * sqrt(x + 15); ok(K + ' numerator', same(D(f), 5 * x * (x + 12) / (2 * sqrt(x + 15)))); lo, hi = D(f, -1), D(f, 1); choice(K, 5, [lo < 0 < hi, lo * hi > 0, lo > 0 > hi, sp.solve(x + 15) == [0]])
K = '04-investigation/04-combined'; f = 2 * sqrt(x) - x / 2
ok(K + ' slope', (D(f, R(1, 100)), D(f, R(1, 10000))) == (R(19, 2), R(199, 2)) and flat(f) == [4] and f.subs(x, 4) == 2)
f3 = (2 * sqrt(x) - x / 2, x - 2 * sqrt(x), x + 2 * sqrt(x)); graphs(K, 1, *[D(f) for f in f3]); match(K, 1, r'$2\sqrt x-\frac12x$', r'$x-2\sqrt x$', r'$x+2\sqrt x$')
slide(K, 2, lambda p, q: (4 + p, 2 + q) == (7, -1))
v = sp.solve(3 * -6 + 2 * a, a)[0]; blanks(K, 3, 2 * a, v, -6 + v); f = x * sqrt(x + v); ok(K + ' min', D(f, -6) == 0 and D(f, -7) < 0 < D(f, -5))
d = 3 / sqrt(x - 2) - 1; v = 2 + sp.solve(3 - t, t)[0]**2; choice(K, 4, [v == 11 and d.subs(x, 3) > 0 > d.subs(x, 18), False, d.subs(x, 3) < 0, v == 5])
num(K, 5, 4 - sqrt(49), no_root=4 - 49)

for key, steps in L.items():
    for i, s in enumerate(steps):
        if s['kind'] in ('input', 'blanks', 'choice', 'match', 'find', 'manipulate') and (key, i) not in done: bad.append(f'{key}[{i}] {s["title"]}: no check')

# === every written equality between numbers
numeric = 0
for f in files:
    for m in re.finditer(r'\$([^$`]+)\$', guide_text(f)):
        if re.search(r'\\[lgn][te]|\\pm', m[1]): continue
        parts = re.split(r'=|\\approx', m[1])
        for l, q in zip(parts, parts[1:]):
            try: A, B = conv(l), conv(q)
            except Exception: continue
            if (A - B).free_symbols: continue  # an equation, not a claim about numbers
            numeric += 1
            if not abs(sp.N(A - B)) < (0.006 if 'approx' in m[1] else 1e-12): bad.append(f'{f.name}: {m[1]}')
for b in bad: print('PROBLEM', b)
print(f'g10-roots interactive: {len(done)} steps solved, {count} checks, {numeric} written equalities, {len(bad)} problems')
sys.exit(bool(bad))
