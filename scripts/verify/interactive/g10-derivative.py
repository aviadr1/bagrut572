"""Independent check of the numbers in src/data/interactive/g10-derivative/**. Recomputes from the givens, unit by unit.
uv run --with sympy python scripts/verify/interactive/g10-derivative.py"""
from sympy import *
x, h, a, b, k, m, t = symbols('x h a b k m t', real=True); Q = Rational
def eq(got, want, what=''): assert simplify(sympify(got) - sympify(want)) == 0, f'{what}: {got} != {want}'
def allq(got, want): assert len(got) == len(want), (got, want); [eq(g, w) for g, w in zip(got, want)]
def avg(f, p, q): return (f.subs(x, q) - f.subs(x, p)) / (sympify(q) - p)
def d(f, at=None): g = diff(f, x); return g if at is None else g.subs(x, at)
def zeros(e, v=x): return sorted(solveset(e, v, S.Reals), key=float)
def quo(f, at=x): return simplify((f.subs(x, at + h) - f.subs(x, at)) / h)
def ext(f, at, kind):
    e = Q(1, 100); assert d(f, at) == 0; s = (sign(d(f, at - e)), sign(d(f, at + e))); assert s == {'max': (1, -1), 'min': (-1, 1), 'none+': (1, 1), 'none-': (-1, -1)}[kind], (f, at, kind)

# --- 01/01
eq((8*x).subs(x, 4), (2*x**2).subs(x, 4)); eq(avg(2*x**2, 3, 4), 14); eq(avg(2*x**2, 1, 4), 10); eq((2*x**2).subs(x, 1), 2)
f = x**2 + 1; eq(avg(f, 2, 5), 7); allq([f.subs(x, 5), f.subs(x, 2), f.subs(x, 3)], [26, 5, 10])
f = x**2 - 4*x + 5; eq(f.subs(x, 1), 2); assert zeros(f - 2) == [1, 3]; eq(f.subs(x, 2), 1)
g = 10 - x**2; allq([g.subs(x, -1), g.subs(x, 3), avg(g, -1, 3)], [9, 1, -2])
# --- 01/02
f = x**2; allq([avg(f, 2, 2 + Q(v, 10)) for v in (15, 10, 5, 1)], [Q(55, 10), 5, Q(45, 10), Q(41, 10)])
f = x**2/4 - x/2 + 2; allq([d(f, 2), f.subs(x, 2), Q(3 - 1, 4)], [Q(1, 2), 2, Q(1, 2)]); assert zeros(x**3 - 3*x + 2) == [-2, 1]
eq(d(1 - x**2, Q(1, 2)), -1); eq((1 - x**2).subs(x, Q(1, 2)), Q(3, 4))
# --- 01/03
eq(quo(x**2, 4), 8 + h); eq(quo(x**2 + 7*x), 2*x + h + 7); eq(quo(5*x**2), 10*x + 5*h)
# --- 01/04
eq(120 - 15*Q(2, 10), 117); f = 8 - (x - 3)**2/2; assert zeros(d(f) - 2) == [1]; allq([f.subs(x, 1), f.subs(x, 5), d(f, 5)], [6, 6, -2]); eq(d(f), 3 - x); eq(-4*Q(1, 10), -Q(2, 5))
# --- 02/01
f = 3*x**4 - x**2 + 6*x + 2; eq(d(f), 12*x**3 - 2*x + 6); allq([d(f, -1), f.subs(x, -1)], [-4, -2]); eq(d(x*(x**2 + 6)), 3*x**2 + 6); eq(d(a*x**2 + 8, 3), 6*a); eq(d(x**3 - 4, 1), 3)
# --- 02/02
assert [(p, q) for p in range(5) for q in range(5) if 5*p + 3*q == 19] == [(2, 3)]; f = (2*x + 3)*(x**2 - 5); allq([d(f, 1), f.subs(x, 1)], [2, -20]); f = (x - 1)*(x**2 - 5*x - 5); eq(d(f), 3*x*(x - 4)); eq(expand((x - 1)*(2*x - 5)), 2*x**2 - 7*x + 5); eq(3*(-1) + 2*6, 9)
# --- 02/03
eq(d((1 + 4*x)**5), 20*(1 + 4*x)**4); eq(d((4*x + 1)**3), 12*(4*x + 1)**2); assert abs(1.04**3 - 1.125) < 1e-3 and abs((1.04**3 - 1)/.01 - 12.5) < .05; eq(d((x**2 + 2*x)**4), 4*(x**2 + 2*x)**3*(2*x + 2)); f = (3 - x)**4; allq([d(f, 1), f.subs(x, 1)], [-32, 16]); ext((x - 2)**3 + 1, 2, 'none+')
# --- 02/04
f = x*(x - 4)**3; eq(d(f), 4*(x - 4)**2*(x - 1)); eq(d(f, 0), -64); eq(((x - 4)**2*(1 + 3*x)).subs(x, 0), 16); eq(d(x**2*(x + 5)**2), 2*x*(x + 5)*(2*x + 5)); eq(5*x**4*(x - 7)**2 + 2*x**5*(x - 7), 7*x**4*(x - 7)*(x - 5)); f = x**3*(x + 1)**2; eq(d(f), x**2*(x + 1)*(5*x + 3)); assert zeros(d(f)) == [-1, -Q(3, 5), 0]
# --- 03/01
tan = lambda f, p: expand(f.subs(x, p) + d(f, p)*(x - p))
eq(tan(x**2, 4), 8*x - 16); eq(tan(x**2 - 3*x, -1), -5*x - 1); eq(tan(x**3 - x, 2), 11*x - 16); eq(tan(x**2 - 2*x + 4, 1), 3)
# --- 03/02
assert zeros(d(x**3 - 3*x) - 9) == [-2, 2]; allq([(x**3 - 3*x).subs(x, 2), d(x**3 - 3*x, 0)], [2, -3]); f = x**2 - 5*x + 2; assert zeros(d(f) - 3) == [4]; eq(tan(f, 4), 3*x - 14); assert zeros(d(x**3 + 4*x) - 1) == [] and zeros(2*x - 100) == [50]
# --- 03/03
eq((3*x + 4).subs(x, 1), 7); eq(10 - 4*2, 2); assert zeros(d(x**3 + a*x**2, 1) - 9, a) == [3]; assert zeros((x**2 + b*x).subs(x, 3) - 15, b) == [2]; assert solve([a + b - 6, 2*a + b - 4], [a, b]) == {a: -2, b: 8}; eq(tan(-2*x**2 + 8*x, 1), 4*x + 2)
# --- 03/04
eq(tan(x**2, 6), 12*x - 36); f = x**2 - 2*x; u, v = tan(f, -1), tan(f, 3); eq(u, -4*x - 1); eq(v, 4*x - 9); assert solve(u - v, x) == [1]; eq(u.subs(x, 1), -5); eq(f.subs(x, 1), -1); eq(Q(8*1, 2), 4); eq(d(x**2/2, 2)*d(x**2/2, -Q(1, 2)), -1); eq(tan(x**2 + 4, 3), 6*x - 5)
def roots(f, v): return len(set(Poly(f - v, x).real_roots()))
# --- 04/01
f = x**3/3 - x**2 - 3*x + 3; allq([f.subs(x, 0), d(f, 0)], [3, -3]); assert zeros(d(f)) == [-1, 3]; f = x**3 - 3*x**2 - 24*x; eq(d(f), 3*(x - 4)*(x + 2)); allq([d(f, 0), d(f, -3), d(f, 5)], [-24, 21, 21]); f = x**2 - 8*x; allq([d(f, 0), f.subs(x, 5), d(f, 5)], [-8, -15, 2]); ext(12*x - x**2, 6, 'max')
# --- 04/02
g = (x - 1)*(x + 3); allq([g.subs(x, v) for v in (-4, 0, 2)], [5, -3, 5]); f = x**3 - 9*x**2 + 24*x; eq(d(f), 3*(x - 2)*(x - 4)); ext(f, 2, 'max'); ext(f, 4, 'min'); allq([f.subs(x, 2), f.subs(x, 4), d(f, 3), d(f, 5)], [20, 16, -3, 9]); f = 3*x**4 - 8*x**3; eq(d(f), 12*x**2*(x - 2)); ext(f, 0, 'none-'); ext(f, 2, 'min'); allq([f.subs(x, 2), d(f, -1), d(f, 1)], [-16, -36, -12])
# --- 04/03
f = x**3 + 3*x**2; assert zeros(f) == [-3, 0]; eq(d(f), 3*x*(x + 2)); eq(d(f, -1), -3); ext(f, -2, 'max'); ext(f, 0, 'min'); allq([f.subs(x, -2), f.subs(x, -1)], [4, 2]); assert roots(f, 5) == 1
# --- 04/04
f = x**2 - 4*x; allq([f.subs(x, v) for v in (0, 2, 4, 5)], [0, -4, 0, 5]); f = x**3 - 27*x; allq([f.subs(x, v) for v in (-4, -3, 3, 4)], [44, 54, -54, -44]); eq(d(f, -4), 21); f = x**2 - 10*x; allq([f.subs(x, v) for v in (1, 4, 5)], [-9, -24, -25]); f = 8*x - x**2; allq([f.subs(x, v) for v in (2, 4, 7)], [12, 16, 7])
# --- 04/05
f = x**3 - 3*x; assert [roots(f, v) for v in (100, 2, -2, Q(1, 2), 3)] == [1, 2, 2, 3, 1]; f = x**3 - 27*x; assert [roots(f, v) for v in (60, 54, 0, -54, -60)] == [1, 2, 3, 2, 1]; assert roots(x**2 + 6*x, -9) == 1; f = 8*x**2 - x**4; assert [roots(f, v) for v in (0, 16, 8, -3)] == [3, 2, 4, 2]
# --- 04/06
f = x**3 - 12*x; g = expand(f.subs(x, x - 1) + 4); ext(g, -1, 'max'); ext(g, 3, 'min'); allq([g.subs(x, -1), g.subs(x, 3)], [20, -12]); assert zeros(d(x**3 + a*x**2, 4), a) == [-6]; ext(x**3 - 6*x**2, 4, 'min'); f = x**2 - 6*x + 5; assert zeros(f) == [1, 5]; eq(f.subs(x, 3), -4)
# --- 05/01
f = x**3/3 + x**2 - 3*x; allq([d(f, v) for v in (-3, -1, 1)], [0, -4, 0]); ext(f, -3, 'max'); ext(f, 1, 'min'); assert zeros(d(d(f))) == [-1]; eq(d(x - x**2/2), 1 - x); eq(d(x + x**2/2), x + 1); eq(d(x - x**3/3), 1 - x**2); ext(x - x**3/3, 1, 'max')
# --- 05/02
g = (x + 3)*(1 - x); allq([g.subs(x, v) for v in (-3, 0, 1, -1)], [0, 3, 0, 4]); assert zeros(d(g)) == [-1]; f = -x**3/3 - x**2 + 3*x; eq(d(f), g); ext(f, -3, 'min'); ext(f, 1, 'max')
# --- 05/03
f = 6*x - x**2 - 1; allq([d(f, 2), f.subs(x, 2), d(f, 4), d(f, 5)], [2, 7, -2, -4]); assert zeros(d(f) - 4) == [1]; eq(tan(f, 2), 2*x + 3); ext(f, 3, 'max'); assert f.subs(x, 3) > 7; g = expand(f.subs(x, x + 4) - 1); ext(g, -1, 'max'); eq(d(g, -1), 0)
#NEXT
print('guided lessons of g10-derivative: all numbers agree')
