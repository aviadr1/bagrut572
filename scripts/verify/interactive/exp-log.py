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
eq(sols(t - 1 - 1, v=t), [2]); eq(exp(t).subs(t, 2) * (1 - 2) + exp(2), 0, 'tangent at 2 through P'); near(exp(2), 7.39)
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
f = x**2*log(x); eq(diff(f, x), x*(2*log(x) + 1)); ext(f, exp(-Q(1, 2)), 'min'); near(exp(-.5), .61)
# --- 02-logarithmic/04-combined
u = x**2 - 6*x + a; eq(discriminant(u, x), 36 - 4*a); eq(u.subs(x, 3), a - 9)
s = solve(diff(log(u), x).subs(x, 5) - Q(1, 2), a); eq(s, [13]); eq(1/(Q(7) - 5), Q(1, 2)); f = log(u.subs(a, 13)); ext(f, 3, 'min'); eq(f.subs(x, 3), log(4)); near(log(4), 1.39)
d2 = together(diff(f, x, 2)); eq(numer(d2), -2*(x - 1)*(x - 5)); assert [sign(d2, v) for v in (0, 3, 6)] == [-1, 1, -1]; eq([f.subs(x, 1), f.subs(x, 5)], [log(8)]*2)
eq(discriminant(x**2 - 6*x + 13, x), -16); eq(discriminant(x**2 - 6*x + 12, x), -12); assert 1 < N(log(4)) < 3

# --- 03-investigation/01-asymptotes
near(4/exp(2), .54); near(25/exp(5), .17); near(400/exp(20)*10**7, 8.2, .1); near(100/exp(10), .005, 1e-3); near(exp(10), 22026, 1)
f = (4*exp(x) + 6)/(exp(x) - 3); eq(limit(f, x, -oo), -2); eq(limit(f, x, oo), 4); assert limit(f, x, log(3), '+') == oo; near(4*exp(8), 11924, 1); eq(4*3 + 6, 18); near(log(3), 1.10)
h = (exp(2*x) - 1)/(exp(x) - 1); eq(limit(h, x, 0), 2); near(h.subs(x, .01), 2.01); near(h.subs(x, -.01), 1.99)
eq(limit(x*exp(x), x, -oo), 0); assert limit(exp(x)/x**2, x, oo) == oo; eq(limit(5 - log(x)/x, x, oo), 5); near(log(.001), -6.9, .02)
g = 1 + 3*x*exp(-x); eq(limit(g, x, oo), 1); assert limit(g, x, -oo) == -oo; near(g.subs(x, -5), -2225, 1)
# --- 03-investigation/02-extrema
f = 2*x**2*exp(-x); eq(diff(f, x), 2*x*exp(-x)*(2 - x)); ext(f, 0, 'min'); ext(f, 2, 'max'); eq(f.subs(x, 2), 8/E**2); near(8/E**2, 1.08)
kk = (x - 3)**2*exp(x); assert sign(kk, 2) == sign(kk, 4) == 1
g = log(x)/x**2; eq(diff(g, x), (1 - 2*log(x))/x**3); ext(g, exp(Q(1, 2)), 'max'); eq(g.subs(x, exp(Q(1, 2))), 1/(2*E))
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
m1 = log(x) - 1; eq(m1.subs(x, E), 0); eq(diff(m1, x), 1/x); eq(diff(-m1, x), -1/x)
print('exp-log ok')
