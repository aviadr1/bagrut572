"""Independent check of the numbers in src/data/interactive/exp-log/**. Recomputes from the givens, unit by unit."""
from sympy import *
from sympy import sign as sign_f
x, t, k, m = symbols('x t k m', real=True); a, b = symbols('a b', real=True)
def eq(got, want, what=''):
    if isinstance(want, (list, set, tuple)): got, want = [sorted(map(sympify, v), key=lambda z: N(z)) for v in (got, want)]; assert len(got) == len(want) and all(simplify(g - w) == 0 for g, w in zip(got, want)), f'{what}: {got} != {want}'
    else: assert simplify(sympify(got) - sympify(want)) == 0, f'{what}: {got} != {want}'
def near(got, want, tol=0.006): assert abs(float(N(got)) - want) <= tol, f'{N(got)} is not about {want}'
def sols(e, dom=S.Reals, v=x): return list(solveset(e, v, dom))
def sign(e, at, v=x): return sign_(N(e.subs(v, at)))
sign_ = lambda z: int(sign_f(z))
def ext(f, at, kind):  # a sign change of f', not only f' = 0
    d = diff(f, x); eq(d.subs(x, at), 0, 'critical'); h = Rational(1, 100)
    assert (sign(d, at - h), sign(d, at + h)) == {'max': (1, -1), 'min': (-1, 1)}[kind], f'{f} at {at} is not a {kind}'
def area(f, lo, hi): return integrate(f, (x, lo, hi))
Q = Rational; pos = Interval.open(0, oo)

# --- 01-exponential/01-equations
eq(25**Q(3, 2), 125); eq(sols(t**2 - 8*t + 15, v=t), [3, 5]); near(2*E, 5.44); near(exp(2), 7.39); eq(5**5, 3125)
eq(sols(t**2 - 4*t - 12, v=t), [-2, 6]); near(log(6), 1.79); eq(4 - 8 - 12, -16)
eq(sols(t**2 - 9*t + 14, v=t), [2, 7]); eq(sols(t**2 + t - 20, v=t), [-5, 4]); eq(sols(t**2 + 7*t + 10, v=t), [-5, -2])
eq(sols(t**2 + 4*t - 21, v=t), [-7, 3]); eq(exp(log(3)) + 4, 21*exp(-log(3)))
# --- 01-exponential/02-derivative
best = min((Q(j, 10) for j in range(15, 41)), key=lambda c: abs(N(log(c)) - 1)); eq(best, Q(27, 10)); near(log(2.7), .993, 5e-4); near(log(2.8), 1.03, 5e-4); near(log(2), .693, 5e-4); near(log(3), 1.099, 5e-4)
eq(diff(exp(5*x + 2), x), 5*exp(5*x + 2)); eq(diff(exp(1 - x**2), x), -2*x*exp(1 - x**2)); eq(diff(4*exp(-3*x), x).subs(x, 0), -12)
eq(diff(3**x, x), 3**x*log(3)); near(exp(3), 20.1, .05)
g = diff(x**3*exp(2*x), x); eq(g, x**2*exp(2*x)*(3 + 2*x)); eq(sols(3 + 2*x), [-Q(3, 2)])
# --- 01-exponential/03-tangent
eq(sols(exp(t)*(t + 1) - exp(t), v=t), [0]); eq(exp(0)*(-1 - 0) + 1, 0, 'tangent at 0 through P')
f = 3 + exp(-x); eq(f.subs(x, 0), 4); eq(diff(f, x).subs(x, 0), -1)
f = exp(x/2); eq(diff(f, x).subs(x, 2), E/2); eq(f.subs(x, 2), E/2*2)
f = exp(x) - 2*x; eq(diff(f, x).subs(x, log(5)), 3); eq(f.subs(x, log(5)), 5 - 2*log(5)); near(5 - 2*log(5), 1.78)
# --- 01-exponential/04-combined
f = (a*x + b)*exp(-x); s = solve([f.subs(x, 0) + 2, diff(f, x).subs(x, 2)], [a, b]); eq(s[a], 2); eq(s[b], -2)
f = f.subs(s); eq(diff(f, x), exp(-x)*(4 - 2*x)); ext(f, 2, 'max'); eq(f.subs(x, 2), 2/E**2); near(2/E**2, .27); eq(diff(f, x).subs(x, 0), 4)
eq(sols(2*x - 2), [1]); c = diff(f, x).subs(x, 1); eq(c, 2/E); eq(1*c/2, 1/E); eq(sols(k - 3 - 1, v=k), [4])
# slider rule in the picture: the critical point is 1 - b/a with height a e^(b/a - 1)
F = (a*x + b)*exp(-x); eq(diff(F, x).subs(x, 1 - b/a), 0); eq(F.subs(x, 1 - b/a), a*exp(b/a - 1))

# --- 02-logarithmic/01-domain
near(log(10**6), 13.8, .05); eq(log(32, 2), 5); eq(log(Q(1, 9), 3), -2)
eq(max(j for j in range(-2, 7) if 8 - 2*j > 0), 3); eq(8 - 2*(-2), 12)
assert solveset(x**2 - 2*x - 8 > 0, x, S.Reals) == Union(Interval.open(-oo, -2), Interval.open(4, oo))
eq(2 - log(E**2 + 1 - 1), 0); near(E**2 + 1, 8.39); eq(len([j for j in range(-20, 20) if j - 2 > 0 and 9 - j > 0]), 6)
# --- 02-logarithmic/02-rules-and-equations
near(log(2) + log(3), 1.792, 1e-3); near(log(5), 1.609, 1e-3); eq(exp(log(2) + log(3)), 6); eq(log(12) - log(4), log(3)); near(log(12)/log(4), 1.79)
eq(3*log(2), log(8)); eq(log(36)/2, log(6)); eq(-log(4), log(Q(1, 4)))
eq(sols(x*(x - 2) - 8), [-2, 4]); eq(sols(x**2 + 4*x - 21), [-7, 3]); eq(expand_log(log(21), force=True, factor=True), log(3) + log(7))
eq(sols(t**2 - 2*t - 8, v=t), [-2, 4]); near(exp(-2), .135, 1e-3); eq(log(81, 3) + log(81, 9), 6); eq(log(81, 9), 2)
# --- 02-logarithmic/03-derivative
eq(diff(log(x), x).subs(x, 4), Q(1, 4)); near(exp(4), 54.6, .05); eq(diff(log(6*x), x), 1/x)
eq(diff(log(x**2 + 3*x), x).subs(x, 1), Q(5, 4)); X = symbols('X', positive=True)
eq(diff(log(X**3), X), 3/X); eq(diff(log(X)**2, X), 2*log(X)/X); eq(diff(log(X)/log(2), X), 1/(X*log(2)))
eq(diff(log((x - 2)**3/x), x), 3/(x - 2) - 1/x)
f = x**4*log(x); eq(diff(f, x), x**3*(4*log(x) + 1)); ext(f, exp(-Q(1, 4)), 'min'); near(exp(-.25), .78)
# --- 02-logarithmic/04-combined
u = x**2 - 6*x + a; eq(discriminant(u, x), 36 - 4*a); eq(u.subs(x, 3), a - 9)
s = solve(diff(log(u), x).subs(x, 5) - Q(1, 2), a); eq(s, [13]); eq(1/(Q(7) - 5), Q(1, 2)); f = log(u.subs(a, 13)); ext(f, 3, 'min'); eq(f.subs(x, 3), log(4)); near(log(4), 1.39)
d2 = together(diff(f, x, 2)); eq(numer(d2), -2*(x - 1)*(x - 5)); assert [sign(d2, v) for v in (0, 3, 6)] == [-1, 1, -1]; eq([f.subs(x, 1), f.subs(x, 5)], [log(8)]*2)
eq(discriminant(x**2 - 6*x + 13, x), -16); eq(discriminant(x**2 - 6*x + 12, x), -12); assert 1 < N(log(4)) < 3

# --- 03-investigation/01-asymptotes
near(4/exp(2), .54); near(25/exp(5), .17); near(400/exp(20)*10**7, 8.2, .1); near(100/exp(10), .005, 1e-3); near(exp(10), 22026, 1)
f = (4*exp(x) + 10)/(exp(x) - 5); eq(limit(f, x, -oo), -2); eq(limit(f, x, oo), 4); assert limit(f, x, log(5), '+') == oo; near(4*exp(8), 11924, 1); eq(4*5 + 10, 30); near(log(5), 1.61)
h = (exp(2*x) - 1)/(exp(x) - 1); eq(limit(h, x, 0), 2); near(h.subs(x, .01), 2.01); near(h.subs(x, -.01), 1.99)
eq(limit(x*exp(x), x, -oo), 0); assert limit(exp(x)/x**2, x, oo) == oo; eq(limit(5 - log(x)/x, x, oo), 5); near(log(.001), -6.9, .02)
g = 1 + 3*x*exp(-x); eq(limit(g, x, oo), 1); assert limit(g, x, -oo) == -oo; near(g.subs(x, -5), -2225, 1)
# --- 03-investigation/02-extrema
f = 2*x**2*exp(-x); eq(diff(f, x), 2*x*exp(-x)*(2 - x)); ext(f, 0, 'min'); ext(f, 2, 'max'); eq(f.subs(x, 2), 8/E**2); near(8/E**2, 1.08)
kk = (x - 3)**2*exp(x); assert sign(kk, 2) == sign(kk, 4) == 1
g = log(x)/x**3; eq(diff(g, x), (1 - 3*log(x))/x**4); ext(g, exp(Q(1, 3)), 'max'); eq(g.subs(x, exp(Q(1, 3))), 1/(3*E))
h = x*exp(-x/2); eq(diff(h, x), exp(-x/2)*(1 - x/2)); eq(diff(h, x, 2), exp(-x/2)*(x/4 - 1)); assert sign(diff(h, x, 2), 3) == -1 and sign(diff(h, x, 2), 5) == 1
p = (x**2 - 3*x + 3)*exp(x); eq(diff(p, x), exp(x)*(x**2 - x)); ext(p, 0, 'max'); ext(p, 1, 'min'); eq(p.subs(x, 0), 3); eq(p.subs(x, 1), E)
# --- 03-investigation/03-sketch
f = (x - 1)**2*exp(x); eq(f.subs(x, 0), 1); eq(f.subs(x, 2), E**2); eq(diff(f, x), exp(x)*(x - 1)*(x + 1)); ext(f, -1, 'max'); ext(f, 1, 'min'); eq(f.subs(x, -1), 4/E); near(4/E, 1.47)
eq(limit(f, x, -oo), 0); near(f.subs(x, -10), .0055, 1e-4)
import numpy as np
def count(fun, height, lo, hi): v = fun(np.linspace(lo, hi, 400001)) - height; return int(np.sum(np.sign(v[1:])*np.sign(v[:-1]) < 0))
F = lambda z: (z - 1)**2*np.exp(z); assert [count(F, c, -40, 5) for c in (-1, 5, 1/np.e, 1)] == [0, 1, 3, 3]; assert [count(F, 4/np.e + c, -40, 5) for c in (-1e-3, 1e-3)] == [3, 1]
g = x - 2*log(x); ext(g, 2, 'min'); near(g.subs(x, 2), .61); G = lambda z: z - 2*np.log(z); assert [count(G, c, 1e-6, 50) for c in (0, 1)] == [0, 2]; near(2*log(2), 1.39)
# --- 03-investigation/04-symmetry-and-absolute
f = x*exp(x**2); eq(f.subs(x, -x), -f); h = (exp(x) - 1)/(exp(x) + 1); eq(h.subs(x, -x) + h, 0); near(h.subs(x, 1), .46)
eq(abs(exp(0) - 3), 2); eq([abs(exp(log(v)) - 3) for v in (2, 4)], [1, 1]); near(log(2), .69)
m1 = log(x) - 2; eq(m1.subs(x, E**2), 0); near(E**2, 7.39); eq(diff(m1, x), 1/x); eq(diff(-m1, x), -1/x)

# --- 03-investigation/05-transformations
f = 3*x*exp(1 - x); ext(f, 1, 'max'); eq(f.subs(x, 1), 3); g = f.subs(x, x - 2) - 2; ext(g, 3, 'max'); eq(g.subs(x, 3), 1); ext(f.subs(x, 2*x), Q(1, 2), 'max')
g = 2*f.subs(x, x + 4) - 1; ext(g, -3, 'max'); eq(g.subs(x, -3), 5); eq(4 - 2*5, -6)
f = 6*x/2*exp(1 - x/2); ext(f, 2, 'max'); eq(f.subs(x, 2), 6)  # a function with maximum (2, 6)
for new, at in ((f + 2, (2, 8)), (f.subs(x, x + 2), (0, 6)), (f.subs(x, 2*x), (1, 6)), (2*f, (2, 12))): ext(new, at[0], 'max'); eq(new.subs(x, at[0]), at[1])
h = -f.subs(x, -x); ext(h, -2, 'min'); eq(h.subs(x, -2), -6); g = 3*f.subs(x, 2*x - 4) - 1; ext(g, 3, 'max'); eq(g.subs(x, 3), 17); eq(3*1 - 1, 2)
# --- 03-investigation/06-reciprocal
f = 2*(3 - x)*exp(x - 2); ext(f, 2, 'max'); eq(f.subs(x, 2), 2); ext(1/f, 2, 'min'); assert limit(1/f, x, 3, '-') == oo and limit(1/f, x, 3, '+') == -oo and limit(1/f, x, -oo) == oo; eq(limit(1/f, x, oo), 0); assert N(f.subs(x, 10)) < 0
grid = [Q(j, 4) for j in range(0, 12)]; eq(min(grid, key=lambda v: N(1/f.subs(x, v))), 2)
f = x*exp(x); ext(f, -1, 'min'); eq(f.subs(x, -1), -1/E); ext(1/f, -1, 'max'); eq(1/f.subs(x, -1), -E); near(-E, -2.72)
f = 1/(exp(x) - 1); near(f.subs(x, -1), -1.58); near(f.subs(x, 1), .58); assert sign(diff(f, x), -1) == sign(diff(f, x), 1) == -1
f = 1/(log(x) + 1); eq(limit(f, x, 0, '+'), 0); eq(limit(f, x, oo), 0); assert limit(f, x, 1/E, '+') == oo
# --- 03-investigation/07-log-in-denominator
f = x**3/log(x); grid = [Q(j, 10) for j in range(1, 20) if j != 10]; eq(min(grid, key=lambda v: N(f.subs(x, v))), Q(9, 10)); near(f.subs(x, .9), -6.92); near(f.subs(x, 1.1), 14, .04); near(log(.9), -.105, 1e-3)
eq(limit(f, x, 0, '+'), 0); assert limit(f, x, 1, '-') == -oo and limit(f, x, 1, '+') == oo; near(f.subs(x, .1)*1000, -.43, .01); near(f.subs(x, .01)*10**7, -2.2, .05); assert all(N(f.subs(x, v)) > 0 for v in grid if v > 1)
eq(diff(f, x), x**2*(3*log(x) - 1)/log(x)**2); c = exp(Q(1, 3)); ext(f, c, 'min'); eq(f.subs(x, c), 3*E); near(c, 1.40); assert sign(diff(f, x), .5) == sign(diff(f, x), 1.2) == -1
g = exp(-1/x); eq(limit(g, x, 0, '+'), 0); assert limit(g, x, 0, '-') == oo; eq(limit(g, x, oo), 1); eq(limit(g, x, -oo), 1); near(exp(-10)*10**5, 4.54, .05)
# --- 03-investigation/08-combined
F = (a - x)*exp(x/2); eq(diff(F, x), exp(x/2)*(a - 2 - x)/2); eq(solve(diff(F, x).subs(x, 2), a), [4]); f = F.subs(a, 4); ext(f, 2, 'max'); eq(f.subs(x, 2), 2*E); near(2*E, 5.44)
eq(limit(f, x, -oo), 0); assert limit(f, x, oo) == -oo; eq(f.subs(x, -1), 5*exp(-Q(1, 2))); assert sign(f, 5) == -1; g = log(f); ext(g, 2, 'max'); near(1 + log(2), 1.69); eq(N(g.subs(x, 2) - 1 - log(2), 30).round(20), 0)
assert limit(log(4 - x) + x/2, x, 4, '-') == -oo and limit(1/f, x, 4, '-') == oo; eq(limit(exp(f), x, 4), 1)

# --- 04-integrals/01-basic
eq(diff(exp(4*x)/4, x), exp(4*x)); eq(diff(4*exp(4*x), x), 16*exp(4*x)); eq(diff(-3*exp(-2*x), x), 6*exp(-2*x)); eq(diff(5**x/log(5), x), 5**x); eq(diff(log(3*x + 2)/3, x), 1/(3*x + 2))
eq(expand_log(area(3/x, -8, -2) + 3*log(4), force=True), 0); near(-3*log(4), -4.16); eq(diff(-1/(2*x**2), x), x**-3); eq(diff(3*x + 2*log(x + 1), x), (3*x + 5)/(x + 1)); eq(diff(-2*log(1 - 2*x), x), 4/(1 - 2*x)); eq(area(4*exp(2*x), 0, log(2)), 6)
# --- 04-integrals/02-inner-derivative
eq(diff(exp(x**4)/4, x), x**3*exp(x**4)); eq(diff(Q(3, 2)*log(x**2 + 4), x), 3*x/(x**2 + 4)); v = area(3*x/(x**2 + 4), 0, 2); near(v, float(1.5*log(2)), 1e-9); near(v, 1.04)
eq(diff(log(x)**5/5, x), log(x)**4/x); eq(diff(-exp(1/x), x), exp(1/x)/x**2); eq((log(x)**5/5).subs(x, E), Q(1, 5)); eq(diff(log(x)**3, x), 3*log(x)**2/x); assert simplify(diff(log(x**2 + 1)/(2*x), x) - 1/(x**2 + 1)) != 0
# --- 04-integrals/03-area
eq(sols(x**2 - 5*x + 4), [1, 4]); v = area(5 - x - 4/x, 1, 4); near(v, float(7.5 - 4*log(4)), 1e-9); near(v, 1.95); f = exp(x) - 4; v = -area(f, 0, log(4)); eq(v, 4*log(4) - 3); near(v, 2.55)
w = area(f, log(4), log(8)); near(w, float(4 - 4*log(2)), 1e-9); near(v + w, float(4*log(2) + 1), 1e-9); near(v + w, 3.77); near(area(f, 0, log(8)), -1.32); near(7 - 4*log(8), -1.32); eq(-1/(3 - S(2)) + 1/(1 - S(2)), -2); assert limit((x - 2)**-2, x, 2) == oo
# --- 04-integrals/04-given-primitive
F = (x**2 - 2*x + 2)*exp(x); eq(diff(F, x), x**2*exp(x)); eq(F.subs(x, 1) - F.subs(x, 0), E - 2); near(E - 2, .72); X = symbols('X', positive=True)
eq(diff(X**3*log(X), X), 3*X**2*log(X) + X**2); eq(diff(X**3*log(X)/3 - X**3/9, X), X**2*log(X)); eq(diff(X**3*log(X)/3, X), X**2*log(X) + X**2/3); eq(diff(X**3*log(X) - X**3/3, X), 3*X**2*log(X))
g = simplify(diff((a*x + b)*exp(-x), x)*exp(x)); eq(g, a - b - a*x); s = solve(Poly(g - x, x).coeffs(), [a, b]); eq([s[a], s[b]], [-1, -1]); eq(area(x*exp(-x), 0, 1), 1 - 2/E); near(1 - 2/E, .26)
F = X*log(X)**2 - 2*X*log(X) + 2*X; eq(diff(F, X), log(X)**2); eq(F.subs(X, E), E); eq(F.subs(X, 1), 2)
# --- 04-integrals/05-without-computing
f = x*exp(x**2); assert N(area(f, -1.2, 1)) < 0; eq(area(f, -1, 1), 0); near(1/E, .37); near(2/E, .74); near(area(exp(-x**2), -1, 1), 1.49); assert .3 < N(1/E) < .4
A, B = N(area(exp(-x), 1, 2)), N(area(exp(-x**2), 1, 2)); assert A > B; eq(area(f + 5, -2, 2), 20)
f = x*Q(14, 9); eq(area(f, 0, 3), 7); eq([area(f + 1, 0, 3), area(f.subs(x, x - 2), 2, 5), area(2*f, 0, 3), area(f, 3, 0)], [10, 7, 14, -7]); f = x - Q(1, 2); eq(area(f, 0, 4), 6); eq(area(f + 1, 0, 4), 10); assert f.subs(x, 0) < 0
# --- 04-integrals/06-combined
eq(area(4/x, 1, 3), 4*log(3)); eq(expand_log(area(4/x, 3, 9), force=True), 4*log(3)); eq(expand_log(area(6/(3*x + 1), 0, 2), force=True), 2*log(7)); eq(expand_log(log(49), force=True), 2*log(7))
eq(expand_log(-area(1/x, -4, -1), force=True), expand_log(log(4), force=True)); eq(area(6*x*exp(x**2), 0, 1), 3*(E - 1)); near(3*(E - 1), 5.15)
f = 4*x/(x**2 + 1); eq(area(f, 0, 2), 2*log(5)); eq(-area(f, -2, 0), 2*log(5)); eq(area(exp(2*x), 0, log(5)), 12); near(log(5), 1.61)

# --- 05-derivative-graphs/01-read-derivative
d = (5 - x)*exp(x/2 - 1); eq(diff(d, x), exp(x/2 - 1)*(3 - x)/2); ext(d, 3, 'max'); assert sign(d, 4) == 1 and sign(d, 6) == -1; eq(d.subs(x, 4), E); near(E, 2.72); grid = [Q(j, 2) for j in range(13)]; F = integrate(d, x); eq(max(grid, key=lambda v: N(F.subs(x, v))), 5)
p = (x - 1)*(x - 5)/2; ext(p, 3, 'min'); eq(p.subs(x, 3), -2); assert [sign(p, v) for v in (0, 3, 6)] == [1, -1, 1]
q = (x - 1)**2*(x - 5)*exp(x); assert [sign(q, v) for v in (0, 2, 4, 6)] == [-1, -1, -1, 1]
# --- 05-derivative-graphs/02-area-under-derivative
h = Q(9, 16)*x*(4 - x); eq(area(h, 0, 4), 6); eq(3 + 6, 9); f = 5*x*exp(-x); eq(area(diff(f, x), 0, 1), 5/E); near(5/E, 1.84); assert sign(diff(f, x), .5) == 1; eq(area(f, 0, 1), 5 - 10/E); eq(diff(f, x).subs(x, 0), 5)
eq((2*log(x) - 1).subs(x, 1), -1); f = 3*exp(2*x) + 2; eq(diff(f, x), 6*exp(2*x)); eq(f.subs(x, 0), 5); eq(f.subs(x, log(2)), 14); eq(area(6*exp(2*x), 0, log(2)), 9); eq((6*exp(2*x) - 1).subs(x, log(2)), 23)
L_, R_ = 9 - Q(5, 4)*(x - 2)**2, 9 - Q(3, 8)*(x - 2)**2; eq([L_.subs(x, 0), L_.subs(x, 2), R_.subs(x, 6)], [4, 9, 3]); eq(area(diff(L_, x), 0, 2) - area(diff(R_, x), 2, 6), 11); eq(area(diff(L_, x), 0, 2) + area(diff(R_, x), 2, 6), -1)
f = 2*log(4*x + 1) + 3; eq(diff(f, x), 8/(4*x + 1)); eq(f.subs(x, 0), 3)
# --- 05-derivative-graphs/03-combined
L_, R_ = 2 - (x - 3)**2/9, 2 - (x - 3)**2/2; eq([L_.subs(x, 0), L_.subs(x, 3), R_.subs(x, 5)], [1, 2, 0]); A, B = area(diff(L_, x)*exp(L_), 0, 3), area(diff(R_, x)*exp(R_), 3, 5); near(A, float(E**2 - E), 1e-9); near(A, 4.67); near(B, float(1 - E**2), 1e-9); near(A - B, float(2*E**2 - E - 1), 1e-9); near(A - B, 11.06)
u = Function('u')(x)
for got, want in ((exp(u), u.diff(x)*exp(u)), (log(u), u.diff(x)/u), (u**2, 2*u*u.diff(x)), (1/u, -u.diff(x)/u**2)): eq(diff(got, x), want)
f = log(X) - log(X)**2/2 + 2; eq(diff(f, X), (1 - log(X))/X); ext(f.subs(X, x), E, 'max'); eq(f.subs(X, E), Q(5, 2)); eq(len(sols(t - t**2/2 + 2, v=t)), 2); assert limit(f, X, 0, '+') == -oo and limit(f, X, oo) == -oo

# --- 06-optimization/01-objective
T = 9*x*exp(-x/3); eq(diff(T, x), 9*exp(-x/3)*(1 - x/3)); ext(T, 3, 'max'); eq(T.subs(x, 3), 27/E); near(27/E, 9.93); near(T.subs(x, 2.5), 9.78); near(T.subs(x, 3.5), 9.81); assert N(T.subs(x, 8)) < 6; eq(2*3 + 2*9*exp(-1), 6 + 18/E)
T = x*4*x*exp(-x/2)/2; eq(diff(T, x), x*exp(-x/2)*(4 - x)); ext(T, 4, 'max'); eq(T.subs(x, 4), 32/E**2); near(32/E**2, 4.33); ext(x*exp(-4*x), Q(1, 4), 'max')
# --- 06-optimization/02-distance
d = x**2 + 4 - 8*log(x); ext(d, 2, 'min'); eq(d.subs(x, 2), 8 - 8*log(2)); near(8 - 8*log(2), 2.45); near(d.subs(x, 1.5), 3.01); near(d.subs(x, 2.5), 2.92); near(d.subs(x, 3), 4.21); near(8*log(2), 5.55); eq([2*2, Q(8, 2)], [4, 4])
d = exp(x) - 5*x; ext(d, log(5), 'min'); near(d.subs(x, log(5)), -3.05); eq(d.subs(x, 0), 1); d = 4*x - exp(x); ext(d, log(4), 'max'); near(d.subs(x, log(4)), 1.55); near(d.subs(x, .3574), 0, 1e-3); near(d.subs(x, 2.1533), 0, 1e-3)
# --- 06-optimization/03-combined
f = exp(-x/2); tan = diff(f, x).subs(x, t)*(x - t) + f.subs(x, t); eq(tan.subs(x, t + 2), 0); eq(tan.subs(x, 0), (t + 2)*exp(-t/2)/2)
T = (x + 2)**2*exp(-x/2)/4; eq(T.subs(x, t), (t + 2)*tan.subs(x, 0)/2); eq(diff(T, x), exp(-x/2)*(x + 2)*(2 - x)/8); ext(T, 2, 'max'); eq(T.subs(x, 2), 4/E)
for v, w in ((2, 1.47), (1.5, 1.45), (2.5, 1.45), (3, 1.39), (6, .80)): near(T.subs(x, v), w)
T = a*x*exp(-x/2); eq(diff(T, x), a*exp(-x/2)*(1 - x/2)); eq(T.subs(x, 2).subs(a, 5), 10/E)
# --- review fixes: 03-sketch second solution, 01-basic sum of the values
g = x - 2*log(x); eq(g.subs(x, 1), 1); near(nsolve(g - 1, x, 3.5), 3.51); eq(expand_log(3*log(2) + 3*log(8) - 3*log(16), force=True), 0)
print('exp-log ok')
