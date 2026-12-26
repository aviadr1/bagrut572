"""uv run --with sympy --with numpy python scripts/verify/exp-log.py
Exercises and lesson numbers, computed from the problem data (not from the answers)."""
import sys
import numpy as np
from sympy import *
from exam_common import load, check, Open, Choice
x, t, a, b = symbols('x t a b', real=True)
ln = log
def D(f, n=1): return diff(f, x, n)
def real_roots(e, v=x, dom=None):
    r = [s for s in solve(e, v) if im(N(s)) == 0 or abs(im(N(s))) < 1e-12]
    r = [simplify(s) for s in r if dom is None or dom(N(s))]
    return sorted(set(r), key=lambda s: N(s))
def one(l): assert len(l) == 1, l; return l[0]
def crossings(f, k, lo, hi, n=400001):
    v = lambdify(x, f - k, 'numpy')(np.linspace(lo, hi, n)); return int(np.sum(np.sign(v[1:]) * np.sign(v[:-1]) < 0))
def sgn(f, at): return sign(N(f.subs(x, at)))
pos = lambda s: s > 0
E1 = {}
E1['exp-log-01'] = [D(exp(4*x-3)).subs(x, 1)]
E1['exp-log-02'] = [one(real_roots(2*x-6)), one(real_roots(4**x-32))]
g = 7**x
E1['exp-log-03'] = [Choice(simplify(D(g)-o) == 0 for o in (x*7**(x-1), 7**x, 7**x*ln(7), 7**x/ln(7)))]
f = x*exp(-2*x); r = one(real_roots(D(f))); E1['exp-log-04'] = [r, f.subs(x, r)]
def exproots(poly):  # poly in t = e^x
    return sorted([ln(s) for s in solve(poly, t) if s > 0], key=N)
E1['exp-log-05'] = [exproots(t**2-7*t+12)[-1], one(exproots(t**2-t-6))]
f = 2*exp(x)-x; m = D(f).subs(x, 0); c = f.subs(x, 0); E1['exp-log-06'] = [m, abs(c*(-c/m))/2]
p = one(solve(Eq(exp(t)*(1-t)+exp(t), 0), t)); E1['exp-log-07'] = [p, exp(p)]
s = solve([a*exp(0)-3, (D(a*exp(b*x))).subs(x, 0)-6], [a, b], dict=True)[0]
f = (a*exp(b*x)).subs(s); x0 = ln(2); E1['exp-log-08'] = [s[a], s[b], simplify(f.subs(x, x0)-x0*D(f).subs(x, x0))]
av = one(solve(D(exp(x)+a*exp(-x)).subs(x, 0)+3, a)); f = exp(x)+av*exp(-x)
mn = one(exproots(t**2-av)); A, B = exproots(t**2-5*t+av)
T = lambda q: f.subs(x, q)+D(f).subs(x, q)*(x-q)
cx = one(solve(T(A)-T(B), x))
E1['exp-log-09'] = [av, mn, Open([simplify(f.subs(x, mn)) == 4, D(f, 2).subs(x, mn) > 0]), B-A, simplify(T(A).subs(x, cx))]

E1['exp-log-10'] = [Choice([False if s0 is None else s0 == solveset(6-2*x > 0, x, S.Reals) for s0 in (Interval.open(3, oo), Interval.open(-oo, 3), None, Interval(-oo, 3))])]
E1['exp-log-11'] = [ln(40)/ln(2)-ln(5)/ln(2), ln(27)/ln(9)]
E1['exp-log-12'] = [D(ln(3*x**2+1)).subs(x, 1)]
f = x**2*ln(x); r = exp(Rational(-1, 2)); assert simplify(D(f).subs(x, r)) == 0 and D(f, 2).subs(x, r) > 0
E1['exp-log-13'] = [D(f).subs(x, E), r, f.subs(x, r)]
E1['exp-log-14'] = [one(real_roots(x*(x+2)-24, dom=pos)), nsolve(ln(x)/ln(2)+ln(x)/ln(4)-6, 10)]
dom = solveset(x**2-5*x+6 > 0, x, S.Reals) - FiniteSet(4)
E1['exp-log-15'] = [Choice([dom == Interval.open(2, 3), dom == S.Reals-FiniteSet(4), dom == Union(Interval.open(-oo, 2), Interval.open(3, oo)), dom == Union(Interval.open(-oo, 2), Interval.open(3, 4), Interval.open(4, oo))])]
E1['exp-log-16'] = [nsolve(ln(t)-1-1, t, 7), exp(-2)]
assert abs(N(ln(E**2)+(0-E**2)/E**2-1)) < 1e-12
av = one(solve(D(x**2+a*x+8).subs(x, 2), a)); q = x**2+av*x+8
E1['exp-log-17'] = [av, Open([discriminant(q, x) < 0]), ln(q.subs(x, 2))/ln(2)]
f = ln(x)**2-a*ln(x); av = one(solve(D(f).subs(x, E), a)); f = f.subs(a, av); ip = E**2
assert simplify(D(f, 2).subs(x, ip)) == 0 and sgn(D(f, 2), 7) != sgn(D(f, 2), 8)
E1['exp-log-18'] = [av, max(solve(f, x), key=N), simplify(f.subs(x, E)), ip, simplify(f.subs(x, ip)-ip*D(f).subs(x, ip)), Open([limit(f, x, 0, '+') == oo, limit(f, x, oo) == oo, D(f, 2).subs(x, E) > 0])]

E1['exp-log-19'] = [limit(5+3*exp(-x), x, oo)]
f = x*(exp(x)-exp(-x)); ev, od = simplify(f.subs(x, -x)-f) == 0, simplify(f.subs(x, -x)+f) == 0
E1['exp-log-20'] = [Choice([ev, od, not ev and not od])]
f = (x-4)*exp(x); r = one(real_roots(D(f))); L, Rr = limit(f, x, -oo) == 0, limit(f, x, oo) == 0
E1['exp-log-21'] = [r, f.subs(x, r), one(real_roots(D(f, 2))), Choice([L and not Rr, Rr and not L, L and Rr, not L and not Rr])]
f = x*ln(x); r = one(real_roots(D(f))); E1['exp-log-22'] = [f.subs(x, r), crossings(f, -0.2, 1e-9, 5)]
p, q, k = 2, 5, 1; xm = one(solve(x+1-p, x)); E1['exp-log-23'] = [xm, 3*q-2, 3*k-2, Rational(p, 2)]
f = (exp(x)+1)/(exp(x)-3); E1['exp-log-24'] = [one(real_roots(exp(x)-3)), limit(f, x, -oo), limit(f, x, oo)]
f = x**2*exp(-a*x); av = one(solve(simplify(D(f).subs(x, 4)*exp(4*a)), a)); f = f.subs(a, av)
assert D(f, 2).subs(x, 4) < 0
E1['exp-log-25'] = [av, f.subs(x, 4), crossings(f, 1, -10, 60)]
g = Abs(ln(x)-1); r3 = [exp(3), exp(-1)]; assert all(simplify(g.subs(x, v)) == 2 for v in r3)
E1['exp-log-26'] = [E, max(r3, key=N), min(r3, key=N), Choice([False, D(ln(x)-1).subs(x, E) != D(1-ln(x)).subs(x, E), False, False])]
f = (exp(x)-a)/exp(2*x); av = one(solve(D(f).subs(x, ln(6)), a)); f = f.subs(a, av)
ip = ln(12); assert abs(N(D(f, 2).subs(x, ip))) < 1e-12 and sgn(D(f, 2), 2.4) != sgn(D(f, 2), 2.6) and D(f, 2).subs(x, ln(6)) < 0
z = one(real_roots(exp(x)-av))
E1['exp-log-27'] = [av, z, simplify(f.subs(x, ln(6))), ip, Choice([False, sgn(f, .5) > 0, sgn(f, z+.01) > 0 and sgn(f, z-.01) < 0 and sgn(f, 9) > 0, sgn(f, 9) <= 0]), ln(f.subs(x, ln(6)))]
f = (1+a*ln(x))/x; av = one(solve(D(f).subs(x, 1), a)); f = f.subs(a, av); z = one(solve(f, x)); ip = one(solve(numer(together(D(f, 2))), x))
two = lambda k0: crossings(f, k0, 0.05, 400) == 2
E1['exp-log-28'] = [av, z, ip, Choice([two(.5) and two(-1), two(.5) and two(.05) and two(.95) and not two(-.5) and not two(1.5), two(1.5), two(-1)]), integrate(expand((1+ln(x))/x), (x, z, 1)), f.subs(x, 1)-3]

I = lambda f, lo, hi: simplify(integrate(f, (x, lo, hi)))
E1['exp-log-29'] = [I(exp(2*x), 0, 1)]
E1['exp-log-30'] = [I(3/x, 1, 4), I(3**x, 0, 2)]
E1['exp-log-31'] = [I(2*x/(x**2+1), 0, 2), I(x*exp(-x**2), 0, 1)]
E1['exp-log-32'] = [I(ln(x)**2/x, 1, E)]
E1['exp-log-33'] = [I(4-exp(x), 0, ln(4))]
E1['exp-log-34'] = [I((x+5)/(x+2), 0, 4)]
F = 1-exp(-t); E1['exp-log-35'] = [one(solve(F-Rational(3, 4), t)), one(solve(F-Rational(3, 8), t))]
assert simplify(I(exp(-x), 0, t)-F) == 0
f = a*exp(x)/(exp(x)+2); av = one(solve(f.subs(x, 0)-2, a)); f = f.subs(a, av)
G = lambdify(x, 6-f, 'mpmath'); import mpmath as mp
E1['exp-log-36'] = [av, Open([simplify(D(f)-12*exp(x)/(exp(x)+2)**2) == 0, limit(f, x, -oo) == 0, limit(f, x, oo) == 6]), mp.quad(lambdify(x, f, 'mpmath'), [0, mp.log(4)]), mp.findroot(lambda T0: mp.quad(G, [0, T0])-6*mp.log(2), 1.2)]
f = a*x*exp(-x**2); av = one(solve(D(f).subs(x, 0)-4, a)); f = f.subs(a, av); r = max(real_roots(D(f)), key=N)
E1['exp-log-37'] = [av, Open([simplify(f+f.subs(x, -x)) == 0]), r, max(solve(I(f, 0, t)-Rational(3, 2), t), key=N), I(f-4*x/E, 0, 1), I(f, -2, 2)]

s0 = -x  # sample: f' = -x on (-2,-1): positive and decreasing
rising, up = True, D(s0) > 0
E1['exp-log-38'] = [Choice([not rising and not up, not rising and up, rising and not up, rising and up])]
fp = (x-3)*exp(x); E1['exp-log-39'] = [one(real_roots(fp)), one(real_roots(D(fp)))]
E1['exp-log-40'] = [abs(-2-5)]
E1['exp-log-41'] = [3+I(4/(2*x+1), 0, 4)]
# explicit f with the stated data: f = exp((x-3)^2/4), f(3)=1, f(5)=e
f = exp((x-3)**2/4); assert f.subs(x, 5) == E
E1['exp-log-42'] = [ln(f.subs(x, 3)), Choice([D(1/f, 2).subs(x, 3) < 0, D(1/f, 2).subs(x, 3) > 0, False, False]), I(simplify(D(f)/f), 3, 5)]
fp = exp(2*x)-5*exp(x)+4; ex = exproots(t**2-5*t+4); f = integrate(fp, x); f = f-f.subs(x, 0)
E1['exp-log-43'] = [one([e for e in ex if N(D(fp).subs(x, e)) > 0]), one(exproots(2*t**2-5*t)), f.subs(x, ln(4)), -I(fp, 0, ln(4)), 1+crossings(f, 0, 0.3, 6)+crossings(f, 0, -20, -0.01)]
# explicit even f with the stated data
c = ln(ln(8)/ln(3))/4; f = ln(8)*exp(-c*x**2); assert abs(N(f.subs(x, 2)-ln(3))) < 1e-12
h = exp(f); g = D(f)*h; ar = abs(mp.quad(lambdify(x, g, 'mpmath'), [0, 2]))
E1['exp-log-44'] = [h.subs(x, 0), exp(limit(f, x, oo)), Choice([simplify(g-g.subs(x, -x)) == 0, simplify(g+g.subs(x, -x)) == 0, False]), ar, 2*ar]

def best(S, lo, hi, kind, guess):
    r = nsolve(diff(S, t), t, guess); v = N(S.subs(t, r)); gr = np.linspace(lo, hi, 20001)[1:-1]; w = lambdify(t, S, 'numpy')(gr)
    assert (v >= w.max()-1e-9) if kind == 'max' else (v <= w.min()+1e-9), (S, r); return r, S.subs(t, r)
r, v = best(6*t*exp(-t/2), 0, 40, 'max', 1.5); E1['exp-log-45'] = [r, v]
r, v = best(t-ln(t), 0, 40, 'min', 1.2); E1['exp-log-46'] = [v]
r, v = best(2*t*exp(-t**2/8), 0, 40, 'max', 1.5); E1['exp-log-47'] = [Open([exp(-(-x)**2/8) == exp(-x**2/8)]), 2*r, v]
r, v = best(exp(t)-2*t, -5, 10, 'min', .5); E1['exp-log-48'] = [v]
r, v = best(t-t*ln(t), 0, 10, 'max', 1.2); E1['exp-log-49'] = [Open([simplify((exp(x)-t*x).subs(x, ln(t))-(t-t*ln(t))) == 0]), r]
Tn = x/t+ln(t)-1; xi = solve(Tn, x)[0]; yi = Tn.subs(x, 0); SS = simplify(abs(1)*xi*(-yi)/2)
r, v = best(SS, 0, float(E), 'max', .4); E1['exp-log-50'] = [Open([simplify(xi-t*(1-ln(t))) == 0, simplify(yi-ln(t)+1) == 0]), SS.subs(t, 1), r, v]
ok = check(load('src/data/exercises/exp-log.ts'), E1)

# ---------- key numbers in the lessons ----------
q = lambda v, w, d=0.006: abs(N(v)-w) <= d
L = {
 'e table': all(q((B**0.001-1)/0.001, w, 6e-5) for B, w in ((2, .6934), (2.5, .9167), (3, 1.0992))),
 '1.ex4': (lambda f: q(D(f).subs(x, 0), -2) and q(f.subs(x, ln(2)), -4) and q(D(f).subs(x, ln(4)), 16) and q(8*ln(4)**2, 15.37))(exp(2*x)-4*exp(x)),
 '1.ex3': abs(N(2*exp(2*x)*x-exp(2*x)).subs(x, .5)) < 1e-9,
 'log2 10': q(ln(10)/ln(2), 3.3219, 1e-4),
 '2.ex4': (lambda f: D(f).subs(x, 3) == 1 and f.subs(x, 2) == 0 and all(simplify(D(f, 2).subs(x, v)) == 0 and f.subs(x, v) == ln(2) for v in (1, 3)))(ln(x**2-4*x+5)),
 'growth table': all(q(ln(v)/v, w, 6e-5) for v, w in ((5, .3219), (10, .2303), (100, .04605))) and q(5/exp(5), .03369, 1e-5) and q(10/exp(10), .000454, 1e-6) and q(100/exp(100)*10**42, 3.7, .05),
 '3.ex2': (lambda f: q(D(f).subs(x, E), 0) and simplify(D(f, 2).subs(x, exp(Rational(3, 2)))) == 0 and q(1.5/exp(1.5), .335, 6e-4))(ln(x)/x),
 '3.ex4': (lambda f: solve(D(f), x) == [-1, 3] and f.subs(x, -1) == -2*E and crossings(f, .1, -3, 40) == 3 and crossings(f, 0, -3, 40) == 2 and q(ln(6)-3, -1.21))((x**2-3)*exp(-x)),
 '4.integrals': all(simplify(D(F0)-f0) == 0 for F0, f0 in ((x-ln(x+1), x/(x+1)), (exp(x)+2*x-exp(-x), (exp(x)+1)**2/exp(x)), (exp(x**2)/2, x*exp(x**2)), (x*ln(x)-x, ln(x)), (ln(x)**2/2, ln(x)/x))),
 '4.ex2d': q(integrate(exp(x)/(exp(x)+1), (x, 0, ln(3))), ln(2), 1e-9),
 '4.ex3': simplify(I(exp(2-x)-exp(x), 0, 1)-(E-1)**2) == 0 and q((E-1)**2, 2.95),
 '4.ex4': simplify(I(6/(2*x+1), 0, 2)-3*ln(5)) == 0,
 '4.ex5': [I(ln(x)/x, 1, E), I(ln(x)/x, E, E**2), I(ln(x)/x, 1/E, 1)] == [Rational(1, 2), Rational(3, 2), -Rational(1, 2)],
 '5.ex1': simplify(D((3-x)*exp(x))-(2-x)*exp(x)) == 0 and q(E**2-3, 4.39),
 '5.ex4': (lambda f: simplify(D(f)-ln(x)*(ln(x)-2)/x) == 0 and f.subs(x, 1) == 2 and simplify(f.subs(x, E**2)) == Rational(2, 3) and crossings(f, 1, .01, 60) == 3)(ln(x)**3/3-ln(x)**2+2),
 '6.open': all(q(v*exp(-v), w, 6e-4) for v, w in ((.25, .195), (1, .368), (3, .149))),
 '6.ex2': q(best(t**2-ln(t), 0, 9, 'min', .6)[1], .847, 6e-4),
 '6.ex3': (lambda f: solve(D(f), x) == [2] and simplify(f.subs(x, 2)) == 2)(x*(ln(2*E)-ln(x))),
 '6.ex4': (lambda r: q(r[0], 1, 1e-9) and q(r[1], 2/E, 1e-9))(best((t+1)**2*exp(-t)/2, 0, 30, 'max', .8)) and q(9/(2*E**2), .609, 6e-4),
}
for k, v in L.items():
    if not v: print('LESSON FAIL', k); ok = False
print('lesson checks', len(L)); sys.exit(not ok)
