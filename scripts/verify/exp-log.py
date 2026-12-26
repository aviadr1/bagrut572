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
# ---------- short items ----------
def P(k, *v): E1[f'exp-log-{k}'] = list(v)
def Q(k, v): E1[f'exp-log-q{k:02d}'] = [v]
def ext(f, dom=None, kind=None):
    r = [s for s in solve(D(f), x) if s.is_real is not False and (dom is None or dom(N(s)))]
    if kind: r = [s for s in r if (N(D(f, 2).subs(x, s)) < 0) == (kind == 'max') and N(D(f, 2).subs(x, s)) != 0]
    return one(r)
def anti(f, opts): return Choice(simplify(D(o)-f) == 0 for o in opts)
def tg(f, at): return expand(f.subs(x, at)+D(f).subs(x, at)*(x-at))
Rat = Rational
P(51, one(exproots(t**2-4*t))); P(52, max(ln(s)/ln(2) for s in solve(t**2-10*t+16, t)))
Q(1, one(solve(3**(x+1)-27, x))); Q(2, len(exproots(t**2+3*t-10))); Q(3, ln(real_root(8, 3)))
P(53, D(exp(x**2)).subs(x, 1)); Q(4, D(x*exp(x)).subs(x, 0)); Q(6, D(exp(-x)).subs(x, 0))
Q(5, Choice(simplify(D(2**(3*x))-o) == 0 for o in (3*2**(3*x), 3*2**(3*x)*ln(2), 3*x*2**(3*x-1), 2**(3*x)*ln(2))))
P(54, one(solve(tg(exp(3*x), 0), x))); P(55, one(solve(D(exp(x)+2*x)-7, x)))
Q(7, D(exp(x)+x).subs(x, 0)); Q(8, tg(exp(x), 2).subs(x, 0)); Q(9, one(solve(exp(t)-t*exp(t), t)))
P(56, one(solve(D((x+a)*exp(x)).subs(x, 1), a))); al = symbols('al', positive=True); P(57, one(solve(D(al**x).subs(x, 0)-2, al)))
Q(10, one(solve(D(a*exp(x)-x).subs(x, 0), a))); Q(11, one(solve(D(exp(a*x)+3).subs(x, 0)-5, a))); Q(12, one(real_roots(D(exp(2*x)-6*exp(x)))))
P(58, one(solve(ln(x)-2, x))); P(59, one(solve(ln(x)-1, x)))
dm = solveset(x**2-9 > 0, x, S.Reals)
Q(13, Choice([dm == Interval.open(3, oo), dm == Interval.open(-3, 3), dm == Union(Interval.open(-oo, -3), Interval.open(3, oo)), dm == S.Reals-FiniteSet(3, -3)]))
Q(14, solveset(5*x+10 > 0, x, S.Reals).inf); Q(15, ln(81)/ln(3))
P(60, exp(2*ln(3)+ln(4))); P(61, max([exp(s) for s in solve(t**2-5*t+6, t)], key=N)); Q(16, ln(exp(3))+ln(1)); Q(17, Rat(2)**-1)
v = Rat(-3); Q(18, Choice([False, N(ln(Abs(v))**2-ln(v**2)) == 0, False, abs(N(2*ln(Abs(v))-ln(v**2))) < 1e-12]))
P(62, simplify(D(ln((x+1)/(x+3))).subs(x, 0))); Q(19, D(ln(4*x)).subs(x, 2)); Q(21, D(x**3*ln(x)).subs(x, 1))
Q(20, Choice(simplify(D(ln(x)/ln(5))-o) == 0 for o in (1/(x*ln(5)), ln(5)/x, 1/(5*x), 5/x)))
P(63, one(solve(D(ln(x**2+a)).subs(x, 1)-Rat(1, 2), a))); P(64, one(solve(D(a*ln(x)-x**2).subs(x, 2), a)))
Q(22, one(solve(D(ln(x)-a*x).subs(x, 4), a))); f = ln(x**2+2*x+2); Q(23, simplify(f.subs(x, ext(f)))); Q(24, ext(ln(x)-2*x))
P(65, solveset(x-3 > 0, x, S.Reals).inf); f = (2*exp(x)+1)/(exp(x)+4); P(66, limit(f, x, -oo), limit(f, x, oo))
Q(25, limit(2-exp(-x), x, oo)); w = limit(x**2*exp(x), x, -oo); Q(26, Choice([w == oo, w == 0, w == -oo, w == 1])); Q(27, one(solve(ln(x)-1, x)))
P(67, ext(x-ln(x))); P(68, ext(x**2*exp(x), kind='max')); f = ln(x)/x**2; r = ext(f, pos, 'max'); P(69, r, simplify(f.subs(x, r)))
Q(28, ext(exp(x)-2*x)); f = x*exp(-x); c2 = D(f, 2).subs(x, 1); assert D(f).subs(x, 1) == 0; Q(29, Choice([c2 < 0, c2 > 0, False, False])); Q(30, one(real_roots(D((x-5)*exp(-x)))))
P(70, limit(exp(x)-3, x, -oo)); P(71, crossings(x*exp(-x), .2, -5, 60)); f = x**2*exp(x); m = f.subs(x, ext(f, kind='max')); P(72, m)
assert crossings(f, .3, -40, 5) == 3 and crossings(f, .6, -40, 5) == 1
Q(31, crossings(ln(x), -7, 1e-6, 50)); Q(32, crossings(x**2-4*x+7, 5, -30, 30)); Q(33, crossings(ln(x)/x, 1, 1e-6, 500))
P(73, one(real_roots(exp(x)-2))); P(74, -ln(5)); Q(35, len({N(exp(s)) for s in (3, -3)})); Q(36, (exp(Abs(x))-3).subs(x, -ln(4)))
Q(34, Choice(simplify(o+o.subs(x, -x)) == 0 for o in (exp(x)+exp(-x), ln(x**2+1), exp(x)-exp(-x), exp(x))))
P(75, Choice(simplify(o-exp(x).subs(x, x-3)) == 0 for o in (exp(x)+3, exp(x-3), exp(x+3), exp(3*x)))); P(76, -2*-1)
P(77, simplify(expand_log(ln(5*x)-ln(x), force=True)), simplify(exp(x-1)/exp(x)))
Q(37, one(solve(3*x-6, x))); Q(38, 4-7); Q(39, one(solve(-x-5, x)))
f = (x-a)*exp(-x); av = one(solve(D(f).subs(x, 3), a)); P(78, av, ln(f.subs(a, av).subs(x, 3)))
Q(40, one(solve(D((x+a)*exp(x)).subs(x, 4), a))); Q(41, ln(E)); Q(42, Rat(1, 4))
P(79, I(exp(x), 0, ln(5))); P(80, I(8/(4*x+1), 0, 1)); Q(43, I(1/x, 1, E**2)); Q(45, I(2**x, 0, 1)); y = symbols('y', positive=True)
Q(44, anti(exp(5*x), (exp(5*x)/5, 5*exp(5*x), exp(5*x), exp(5*x+1)/(5*x+1))))
P(81, mp.quad(lambda s: (2*s+1)*mp.exp(s*s+s), [0, 1])); P(82, I(expand(exp(x)*(exp(x)+1)**2), 0, ln(2)))
Q(46, anti(2*x/(x**2+4), (ln(2*x), x**2/(x**2+4), 2*ln(x**2+4), ln(x**2+4)))); Q(47, I(ln(x)/x, 1, E**2)); Q(48, x**2*exp(x**3)/D(exp(x**3)))
P(83, I(1/x, 2, 6)); Q(49, I(exp(x), 0, 1)); Q(50, I(exp(x)-1, 0, ln(3))); Q(51, abs(-3))
P(84, I(x*exp(x), 0, 1)); P(85, one(solve(2*ln(y)-6, y))); Q(52, one(solve(exp(t)-1-9, t))); Q(53, 7/I(1/x, 1, E)); Q(54, I(exp(x)-exp(-x), -3, 3))
fp = (x+4)*exp(x); r = one(real_roots(fp)); assert D(fp).subs(x, r) > 0; P(86, r)
fp = x**2*exp(x); P(87, 0 if sgn(fp, -.1) == sgn(fp, .1) and real_roots(fp) == [0] else 1)
fp = 3-x; Q(55, Choice([False, sgn(fp, 2) > 0 > sgn(fp, 4), False, False])); fp = 5-(x-1)**2; Q(56, Choice([False, False, D(fp).subs(x, 1) == 0 and sgn(D(fp), 0) > 0 > sgn(D(fp), 2), False]))
fp = (x-1)*(x-6)/x; Q(57, one([r for r in solve(fp, x) if D(fp).subs(x, r) < 0]))
P(88, 11-2); P(89, 1+I(exp(2*x), 0, ln(3))); Q(58, 4+I(2/x, 1, E)); Q(59, 3-7); Q(60, I(expand(D(x*exp(x))), 0, 1))
P(90, ln(exp(3)), ln(exp(3))-ln(E)); Q(61, exp(0)); Q(62, ln(10)-ln(2)); f = x**2-1; g = D(f)*exp(f); Q(63, Choice([solve(g, x) == solve(D(f), x), solve(g, x) == solve(f, x), False, False]))
r, v = best(t*exp(-3*t), 0, 20, 'max', .2); P(91, r); r, v = best(-t*ln(t), 0, 1, 'max', .3); P(92, v); r, v = best(t+4*exp(-t), 0, 20, 'min', 1); P(93, v)
Q(64, best(t**2*exp(-t), 0, 40, 'max', 1.5)[0]); Q(65, best(8*t*exp(-2*t), 0, 20, 'max', .4)[1]); Q(66, Choice([False, False, True, False]))
P(94, best(exp(t)-t, -5, 5, 'min', .2)[1]); P(95, best(exp(t)+9*exp(-t), -5, 8, 'min', 1)[1])
Q(67, best(t**2-2*ln(t), 0, 9, 'min', 1.3)[0]); Q(68, best(exp(2*t)-2*t, -5, 5, 'min', .1)[1]); Q(69, best(2*t-ln(t), 0, 9, 'min', .4)[0])
P(96, 3/best(t*exp(-t), 0, 40, 'max', .8)[1])
def arg(S0, lo, hi, pickf): gr = np.linspace(lo, hi, 30001); return Rat(str(round(float(gr[pickf(lambdify(t, S0, 'numpy')(gr))]), 9)))
Q(70, arg(t*exp(-t), 2, 5, np.argmax)); Q(71, one(solve(diff(t*exp(-a*t), t).subs(t, 5), a))); Q(72, arg((t+1)**2*exp(-t), 0, 3, np.argmin))
# ---------- 1/f, ln in the denominator, given primitives, integrals without computing ----------
P(97, limit(1/(4+exp(-x)), x, oo)); f = exp(x)-5; P(98, one(solve(f, x)), limit(1/f, x, -oo))
g = exp(x)/x**2; P(99, g.subs(x, ext(g)), Choice([False, limit(g, x, 0, '+') == oo == limit(g, x, 0, '-'), False, False]))
f = (x+1)*(x-3); assert f.subs(x, 1) == -4; P(100, len(solve(f, x)), 1/f.subs(x, 1), len(real_roots(f+1)), len(real_roots(f+8)))
Q(73, len(solve((x-1)*(x-6)*exp(x), x))); Q(74, Choice([False, False, False, limit(1/(1/(x-3)), x, 3) == 0]))
s = sgn(D(exp(-x)), 1); Q(75, Choice([False, s < 0, False, False])); Q(76, one(solve((x-3)*exp(x), x)))
P(101, one(solve(ln(x)+1, x))); f = x**2/ln(x); r = one(real_roots(D(f), dom=pos)); assert sgn(D(f), 1.5) < 0 < sgn(D(f), 1.8); P(102, r, f.subs(x, r))
f = exp(2/x)+3; P(103, limit(f, x, oo), limit(f, x, 0, '-')); f = ln(x)/(ln(x)-2); P(104, one(solve(ln(x)-2, x)), limit(f, x, oo), limit(f, x, 0, '+'), len(solve(numer(together(simplify(D(f)))), x)))
f = x*exp(1/x); P(105, one(real_roots(D(f))), crossings(f, 2, .02, 200) + crossings(f, 2, -200, -.002))
Q(77, Choice([False, False, True, False])); f = 1/ln(x)**2; Q(78, Choice([limit(f, x, 1, '+') == oo == limit(f, x, 1, '-'), False, False, False])); Q(79, limit(5*exp(1/x), x, oo)); Q(80, limit(1/ln(x), x, 0, '+'))
def turns(f): v = lambdify(x, D(f), 'numpy')(np.linspace(-12.0031, 5.0017, 200000)); return int(np.sum(v[1:]*v[:-1] < 0))
assert turns(x**4*exp(x)) == 2 and turns(x**5*exp(x)) == 1; P(118, turns(x**2*exp(x)), turns(x**3*exp(x)))
assert turns((x**2+.95)*exp(x)) == 2 and turns((x**2+1.05)*exp(x)) == 0; P(119, one(solve(discriminant(x**2+2*x+a, x), a)), turns((x**2+1)*exp(x)))
v = np.linspace(-6.003, 6.001, 200000); d = np.diff(np.abs(v)*np.exp(-np.abs(v))); P(120, int(np.sum(d[1:]*d[:-1] < 0)), exp(-1))
P(109, 4*exp(2)); P(106, mp.quad(lambda s: 1/(s*mp.log(s)), [mp.e, mp.e**2, mp.e**3])); P(107, I(2*x*ln(x), 1, E))
s = solve(Poly(expand(D((a*x+b)*exp(x))/exp(x)-(3*x+1)), x).coeffs(), [a, b], dict=True)[0]; P(108, s[a], s[b], I(expand((3*x+1)*exp(x)), 0, 1))
Q(81, Choice(simplify(D(x*ln(x)-x)-o) == 0 for o in (1/x, ln(x), x*ln(x), ln(x)-1))); Q(82, anti(1/(x*ln(x)), (ln(x*ln(x)), ln(x)**2/2, ln(ln(x)), 1/ln(x)))); Q(83, I(2*ln(x)/x, 1, E**3))
h = Rat(12, 5); P(110, I(h+0*x, 2, 7)); P(111, I(x**3-x+3, -4, 4)); P(112, 2*2, 2*5)
i1, j1 = N(I(exp(-x), 0, 1)), mp.quad(lambda s: mp.exp(-s*s), [0, 1]); P(113, Choice([i1 < j1 < 1, j1 < i1 < 1, 1 < i1 < j1, False])); P(114, Rat(10, 2)-2)
s = N(I(ln(x), Rat(1, 3), 1)); Q(84, Choice([s > 0, s < 0, s == 0, False])); Q(85, 2*4); i1, j1 = N(I(ln(x), 1, 2)), N(I(ln(x)**2, 1, 2)); Q(86, Choice([i1 > j1, i1 < j1, i1 == j1, False]))
P(115, mp.quad(lambda s: abs(3/s), [-6, -2])); P(116, mp.quad(lambda s: abs(mp.exp(s)-2), [0, mp.log(2), mp.log(4)])); P(117, 6/mp.quad(lambda s: abs(1/s), [-mp.e**2, -1])); Q(87, exp(2))

AREA_C, AREA_K = 2.8293, 0.1916
# ---------- graphs: the drawn expressions, in the order of the options ----------
P(121, Choice(simplify(D(x*exp(-x))-o) == 0 for o in ((x-1)*exp(-x), exp(-x), (1-x)*exp(-x), -x*exp(-x))))
fp = (x**2-2*x-3)*exp(-x/2)/2; r = solve(fp, x); P(122, one([s for s in r if D(fp).subs(x, s) < 0]), one([s for s in r if D(fp).subs(x, s) > 0]), len(solve(D(fp), x)))
drawn = lambda s: AREA_C*(2-s)*mp.exp(-AREA_K*s); assert abs(mp.quad(drawn, [0, 2])-5) < .01 and abs(mp.quad(drawn, [2, 4])+3) < .01; P(123, 1+5, 1+5-3)
P(124, Choice(simplify(1/(exp(x)-2)-o) == 0 for o in (exp(-x)-2, 1/(exp(x)-2), 1/(2-exp(x)), 2-exp(x))))
P(125, Choice(simplify(ln(x+2)-o) == 0 for o in (ln(x-2), ln(x)+2, -ln(x), ln(x+2)))); P(126, Choice(simplify(exp(Abs(x))-2-o) == 0 for o in (exp(Abs(x))-2, Abs(exp(x)-2), exp(-x)-2, 2-exp(x))))

P(127, Choice(simplify(D(o)-3*x*exp(-x)) == 0 for o in (3*(1-x)*exp(-x), 2-3*(x+1)*exp(-x), 3*(x+1)*exp(-x)-1, 3*x*exp(-x)))); Q(88, Choice(simplify(D(exp(x)-x)-o) == 0 for o in (exp(x)-1, 1-exp(x), exp(x), exp(x)+1)))

# ---------- full questions, level 4 ----------
def roots_n(f, k, lo, hi): return crossings(f, k, lo, hi, 800001)
T0 = symbols('T0', positive=True)
f = 4**x-2**(x+3)+a; av = one(solve(f.subs(x, 0)-5, a)); pt = (T0**2-8*T0+av); r = [ln(s)/ln(2) for s in solve(pt, T0)]; f = f.subs(a, av)
cnt = [roots_n(f, k, -40, 8) for k in (-5, -3.9, 4.5, 6, 11.9, 13)]; assert cnt == [0, 2, 2, 2, 2, 1]
kv = one(solve((pt-b).subs(T0, 0)-2**3, b)); w = solve(pt-kv, T0); assert len(w) == 2 and simplify(w[0]*w[1]) == 8
P(128, av, max(r, key=N), best(4**t-2**(t+3)+av, -5, 6, 'min', 1.8)[1], Choice([False, True, False, False]), kv)
f = exp(x)/(x**2+a); ds = [exp(x)/(2*x), exp(x)*(x**2+2*x+a)/(x**2+a)**2, exp(x)*(x**2-2*x+a)/(x**2+a)**2, exp(x)*(x**2-2*x+a)/(x**2+a)]
tn = lambda v: roots_n(D(f).subs(a, v), 0, -6.0123, 7.0071)
av = one(solve(D(f).subs(x, Rat(3, 2)), a)); g = f.subs(a, av); cr = solve(numer(together(D(g)))/exp(x), x); mx = one([c for c in cr if D(g, 2).subs(x, c) < 0])
nx = [tn(v) for v in (Rat(1, 2), Rat(9, 10), 1, Rat(11, 10), 4)]; assert nx == [2, 2, 0, 0, 0]
P(129, Choice(simplify(D(f)-o) == 0 for o in ds), Choice([False, False, False, True]), av, simplify(g.subs(x, mx)), roots_n(g, 1.6, -20, 12))
ap = symbols('ap', positive=True); f = exp(ap*x); tt = one(solve(tg(f, t).subs(x, 0), t)); av = one(solve(simplify(D(f).subs(x, tt))-3*E, ap)); f = f.subs(ap, av); g = -f.subs(x, -x); h = f-3*E*x; s0 = Rat(1, 3)
meets = lambda m: roots_n(f-m*x, 0, -8, 4)+roots_n(g-m*x, 0, -4, 8)
assert [meets(m) > 0 for m in (-1, -.2, 0, .5, 8, 8.3)] == [True, True, False, False, False, True]
P(130, Choice(simplify(tt-o) == 0 for o in (ap, 1/ap, Integer(1), E/ap)), av, Open([D(h).subs(x, s0) == 0, h.subs(x, s0) == 0, simplify(D(h, 2)-9*exp(3*x)) == 0]), Open([simplify(tg(g, -s0)-3*E*x) == 0, g.subs(x, -s0) == -E]), Choice([True, False, False, False]))
f = (x**2+a*x+a)*exp(-x); c0 = one(solve(diff(f, a), x)); assert diff(f.subs(x, c0), a) == 0
av = one(solve(D(f).subs(x, 5), a)); g = f.subs(a, av); assert D(g, 2).subs(x, 5) < 0 < D(g, 2).subs(x, 0) and g.subs(x, 0) == -3
assert [roots_n(g, k, -3, 60) for k in (-2, -.1, .02, .04, .05)] == [2, 2, 3, 3, 1]
P(131, f.subs(x, c0), Open([simplify(D(f)-x*(2-a-x)*exp(-x)) == 0, simplify(D(f.subs(a, 2))+x**2*exp(-x)) == 0]), av, g.subs(x, 5), Choice([False, False, True, False]))
av = one([v for v in solve(limit((exp(x)-ap)**3, x, -oo)+8, ap)]); f = (exp(x)-av)**3; u = [v for v in solve(factor(D(f, 2).subs(exp(x), t)), t) if v > 0]
ip = one([ln(v) for v in u if D(f).subs(x, ln(v)) != 0]); s3 = solve(expand(3*t*(t-2)**2-3), t); assert len(s3) == 3 and all(v > 0 for v in s3)
assert [roots_n(Abs(f), k, -30, 3) for k in (.5, 4, 7.9, 8.1, 12)] == [2, 2, 2, 1, 1]
P(132, av, Open([simplify(D(f)-3*exp(x)*(exp(x)-2)**2) == 0, D(f).subs(x, ln(2)) == 0]), ip, N(sum(ln(v) for v in s3)).round(12), Choice([False, True, False, False]))
f = lambda v: x**2+v*x+16; av = one(solve(f(a).subs(x, 2), a)); assert solve(f(av), x) == [2, 8]
allx = lambda v: solveset(f(v) > 0, x, S.Reals) == S.Reals
assert [allx(v) for v in (-9, -8, -7, 7, 8, 9)] == [False, False, True, True, False, False]
rr = solve(f(av)-9, x); okf = [r for r in rr if N(f(av).subs(x, r)) > 0]; okg = [r for r in rr if N(r) > 8]
P(133, Choice([False, False, True, False]), av, max(solve(f(av)-1, x), key=N), Open([expand(f(av).subs(x, 5+t)-f(av).subs(x, 5-t)) == 0]), one(okg)); assert len(okf) == 2
X = symbols('X', positive=True); f = ln(X)*(ln(ap)-ln(X)); av = one(solve(f.subs(X, E)-3, ap)); f = f.subs(ap, av); r = solve(t*(4-t)+5, t)
in3 = [N(f.subs(X, v)) > 3 for v in (1.5, 2.5, 3, 15, 20, 21)]; assert in3 == [False, False, True, True, True, False]
P(134, av, Open([simplify(expand(f-4+(ln(X)-2)**2)) == 0]), exp(max(r)), simplify(expand_log(f.subs(X, av/X)-f)) == 0 and exp(sum(solve(t*(4-t)-1, t))), Choice([False, False, False, True]))
f = 4*ln(x)-x**2+a*x; av = one(solve(D(f).subs(x, 4), a)); f = f.subs(a, av); assert solve(D(f), x) and D(f, 2).subs(x, 4) < 0
s0 = one([v for v in solve(D(f)-7, x) if v > 0]); k0 = simplify(tg(f, s0).subs(x, 0))
P(135, av, simplify(f.subs(x, 4)), Open([simplify(D(f, 2)+4/x**2+2) == 0, limit(D(f), x, 0, '+') == oo, limit(D(f), x, oo) == -oo]), k0, Open([abs(best(k0+t**2-4*ln(t), 1e-6, 9, 'min', 1.4)[1]) < 1e-9]))
f = ln(X+ap/X); av = one(solve(D(ln(x+a/x)).subs(x, 3), a)); f = f.subs(ap, av); assert N(diff(f, X, 2).subs(X, 3)) > 0
r = solve(X+av/X-10, X); r2 = solve(X+av/X-13, X)
P(136, av, f.subs(X, 3), r[0]*r[1] if simplify(r[0]*r[1]-r2[0]*r2[1]) == 0 else None, Open([simplify((X+av/X)/X-1-9/X**2) == 0]), one(solve(av/X**2-Rat(1, 100), X)))
s = solve([ln(X)-ap*X**2, 1/X-2*ap*X], [X, ap], dict=True); s = one(s); x0, av = s[X], s[ap]
nm = lambda v: roots_n(ln(x)-v*x**2, 0, 1e-3, 60); c = N(1/(2*E))
assert [nm(v) for v in (.02, .1, float(c)-.002, float(c)+.002, .3, .45)] == [2, 2, 2, 0, 0, 0]
r = [v for v in (nsolve(ln(t)-t**2/E**2, t, g) for g in (1.2, 2.7))]; assert abs(r[1]-N(E)) < 1e-12 and r[0] < r[1]-1
P(137, x0, av, simplify(tg(ln(x), x0).subs(x, 0)), Open([abs(best(t**2/(2*E)-ln(t), 1e-6, 9, 'min', 1.6)[1]) < 1e-9]), Choice([True, False, False, False]), E)
f = exp(x)-ap*x; xm = one(solve(D(f), x)); mv = simplify(f.subs(x, xm)); f2 = f.subs(ap, 2)
def zeros(v): return roots_n(f.subs(ap, v), 0, -9.0123, 9)
assert [zeros(v) for v in (.5, 2, 2.7, 2.75, 4)] == [0, 0, 0, 2, 2]; fe = f.subs(ap, E); assert simplify(fe.subs(x, 1)) == 0 and D(fe, 2).subs(x, 1) > 0
P(138, Choice(simplify(mv-o) == 0 for o in (ap-ln(ap), ap*(1-ln(ap)), 1-ln(ap), ln(ap))), Choice([False, False, False, True]), 1/best(exp(t)-2*t, -5, 5, 'min', .6)[1], roots_n(1/f2, 1, -9.01, 9),
  Choice([all(limit(o, x, 1, d) == oo for d in '+-') and all(simplify(o.subs(x, v)*fe.subs(x, v)-1) == 0 for v in (0, 3)) for o in (1/(exp(x)-E), fe, 1/fe, 1/(E*x-exp(x)))]))
f = 1/(ln(x)**2-a*ln(x)); av = one(solve(D(f).subs(x, E), a)); f = f.subs(a, av); assert D(f, 2).subs(x, E) < 0
ds = [v for v in solve(ln(x)**2-av*ln(x), x)]; assert set(ds) == {Integer(1), exp(2)}
assert [limit(f, x, *w) for w in ((1, '-'), (1, '+'), (exp(2), '-'), (exp(2), '+'))] == [oo, -oo, -oo, oo] and limit(1/f, x, oo) == oo
br = lambda k: roots_n(f, k, 1e-7, .9999)+roots_n(f, k, 1.0001, 7.3885)+roots_n(f, k, 7.3895, 3000)
assert [br(k) for k in (-3, -1.1, -.9, -.2, .5)] == [2, 2, 0, 0, 2]
P(139, av, Choice([False, False, False, True]), 1/limit(1/f, x, 0, '+'), f.subs(x, E), Choice([True, False, False, False]), exp(max(solve(t**2-2*t-3, t))))
f = x**2-a*ln(x**2); av = one(solve(D(f).subs(x, 2), a)); g = f.subs(a, av); mn = simplify(g.subs(x, 2)); assert D(g, 2).subs(x, 2) > 0
nz = lambda h, k: roots_n(h, k, .001, 30)+roots_n(h, k, -30, -.001); kk = float(-mn)
assert nz(Abs(g), kk-.01) == 8 and nz(Abs(g), kk+.01) == 4 and nz(g, kk) == 4
P(140, Open([simplify(f.subs(x, -x)-f) == 0]), av, mn, nz(g, 0), -mn)
f = x*exp(1-x); ip = one(real_roots(D(f, 2))); s = solve([1+b-3, a+c0*0-3], [a, b], dict=True)[0]; g = s[a]*f.subs(x, x-s[b])+2
assert g.subs(x, 3) == 5 and D(g).subs(x, 3) == 0 and limit(g, x, oo) == 2; i2 = one(real_roots(D(g, 2)))
assert [roots_n(g, k, -2, 60) for k in (.5, 1.9, 2.1, 4.9, 5.1)] == [1, 1, 2, 2, 0]
P(141, f.subs(x, ip), s[b]+2, s[a], g.subs(x, i2), Choice([False, True, False, False]), roots_n(f.subs(x, Abs(x)), .5, -40.01, 40))
f = exp(ap*x)/(x-1); av = one(solve(simplify(D(f).subs(x, Rat(3, 2))*exp(-ap*Rat(3, 2))), ap)); f = f.subs(ap, av); mv = simplify(f.subs(x, Rat(3, 2)))
br = lambda k: roots_n(f, k, -30, .99999)+roots_n(f, k, 1.00001, 12); kk = float(mv)
assert [br(k) for k in (-5, -.01, .01, kk-.1, kk+.1, 90)] == [1, 1, 0, 0, 2, 2]
h = 1/f; P(142, av, mv, Choice([False, False, True, False]), 0 if f.subs(x, 0) == -1 and br(-1) == 1 else None, expand_log(ln(mv), force=True), Choice([limit(h, x, 1) in (oo, -oo), D(h, 2).subs(x, Rat(3, 2)) > 0, h.subs(x, 0) > 0, limit(h, x, 1) == 0 and D(h, 2).subs(x, Rat(3, 2)) < 0]))
Qd = lambda f, lo, hi: mp.quad(lambdify(x, f, 'mpmath'), [N(lo), N(hi)])
close = lambda u, v: abs(N(u)-N(v)) < 1e-10
f, g = exp(x), a-4*exp(-x); av = one(solve(f.subs(x, 0)-g.subs(x, 0), a)); h = g.subs(a, av)-f; r = exproots(t**2-av*t+4); assert r[0] == 0 and N(h.subs(x, .5)) > 0
only = [v for v in solve(discriminant(t**2-a*t+4, t), a) if any(s > 0 for s in solve(t**2-v*t+4, t))]
P(143, av, r[1], Qd(h, *r), Open([close(2*Qd(h, 0, ln(2)), Qd(h, *r))]), one(only))
f = (x**2-1)*exp(-x); c = symbols('c'); s = one(solve(Poly(expand(simplify((D((a*x**2+b*x+c)*exp(-x))-f)*exp(x))), x).coeffs(), [a, b, c], dict=True)); F = (s[a]*x**2+s[b]*x+s[c])*exp(-x)
P(144, Choice(simplify(F-o) == 0 for o in ((x+1)**2*exp(-x), -(x-1)**2*exp(-x), -(x+1)**2*exp(-x), -(x**2-1)*exp(-x))), Qd(-f, -1, 1), Open([close(Qd(f, -1, v), -(v+1)**2*N(exp(-v))) for v in (.5, 3, 8)]), Open([Qd(f, 1, v) < N(4/E) for v in (2, 5, 20)]+[close(Qd(f, 1, 60), 4/E)]), Qd(f, 0, 3))
f = exp(-x**2); S0 = Qd(f, 0, 1); pk = lambda v, *o: Choice(close(v, w) for w in o)
P(145, pk(Qd(1-f, -1, 1), 2-S0, 2-2*S0, 1-S0, 2*S0-1), pk(Qd(exp(2*x-x**2), 1, 2), S0, 2*S0, S0/N(E), N(E)*S0), pk(Qd(exp(-4*x**2), 0, .5), S0/2, S0, 2*S0, S0/4),
  Open([1-N(exp(-1)) < S0 < 1, solveset(x-x**2 > 0, x, S.Reals) == Interval.open(0, 1)]), pk(Qd(2*x**2*f, 0, 1), S0, N(1/E)-S0, S0-N(1/E), 1-S0))
f = ln(x)**2/x; cr = solve(D(f), x); mx = one([v for v in cr if N(D(f, 2).subs(x, v)) < 0]); kv = simplify(f.subs(x, mx)*mx); xs = [exp(v) for v in solve(t**2-kv, t)]; lo = one([v for v in xs if v != mx])
P(146, mx, kv, lo, Qd((kv/x-f), lo, 1)+Qd((kv/x-f), 1, mx), one([exp(v) for v in solve(2*t**3/3-18, t) if v.is_real])); assert close(Qd(f, exp(-3), 1)+Qd(f, 1, exp(3)), 18)
f = (exp(x)-a*exp(-x))/(exp(x)+a*exp(-x)); av = one(solve(numer(f).subs(x, ln(2)), a)); f = f.subs(a, av); assert limit(f, x, oo) == 1 and limit(f, x, -oo) == -1
tt = mp.findroot(lambda v: Qd(1-f, ln(2), v)-mp.log(mp.mpf(8)/5), 1.2)
P(147, av, Open([simplify(D(f)-1+f**2) == 0]), Qd(-f, 0, ln(2)), Qd(f**2, 0, ln(2)), tt)
d1 = x**2*(x+a)*exp(x); av = one(solve(d1.subs(x, -2), a)); d1 = d1.subs(a, av); infl = [v for v in solve(D(d1), x) if sgn(D(d1), v-Rat(1, 100)) != sgn(D(d1), v+Rat(1, 100))]; assert len(infl) == 3
c = symbols('c'); cv = one(solve(simplify((D((x**3-x**2+2*x+c)*exp(x))-d1)*exp(-x)), c)); f = (x**3-x**2+2*x+cv)*exp(x)+3; assert limit(f, x, -oo) == 3 and sgn(d1, -3) < 0 < sgn(d1, -1)
P(148, av, Open([sgn(d1, -.1) > 0, sgn(d1, .1) > 0, 0 in infl]), min(infl), Choice(simplify(D(o)-d1) == 0 for o in (3-4*x**2*exp(x), 3+(x**3-x**2+2*x-2)*exp(x), 3-(x**3-x**2+2*x-2)*exp(x), x**2*(x+2)*exp(x))), cv, f.subs(x, 0))
dr = lambda s: mp.mpf('0.6961')*(s+2)*(s-1)*mp.exp(-mp.mpf('0.4127')*s); fd = lambda s: 3+mp.quad(dr, [-2, 1, s] if s > 1 else [-2, s])
f1, f5 = 3-4, 3-4+7; assert abs(fd(1)-f1) < 1e-3 and abs(fd(5)-f5) < 1e-3 and abs(mp.quad(lambda s: dr(s)/(fd(s)+2), [-2, 1, 5])-mp.log(1.6)) < 1e-3
P(149, f1, max(3, f5), sum(u*v < 0 for u, v in ((3, f1), (f1, f5))), ln(f1+2), ln(Rat(f5+2, 3+2)), ln(3+2)-ln(f1+2)+ln(f5+2)-ln(f1+2)); assert abs(mp.quad(lambda s: abs(dr(s)/(fd(s)+2)), [-2, 1, 5])-mp.log(40)) < 1e-3
av = one(solve((x-5+ap/x).subs(x, sqrt(ap))+1, ap)); assert abs(best(t-5+av/t, .1, 9, 'min', 1.8)[1]+1) < 1e-9; d1 = x-5+av/x; z = sorted(solve(d1, x)); F = integrate(d1, x); f = F-F.subs(x, 1)+Rat(1, 2)
P(150, av, Open([z == [1, 4], limit(d1, x, 0, '+') == oo, d1.subs(x, 2) == -1]), one([v for v in z if D(d1).subs(x, v) < 0]), Qd(-d1, *z), simplify(f.subs(x, 4)), roots_n(f, 0, 1e-4, 40))
d1 = 2*x*(x**2-a)*exp(-x**2); av = one(solve(d1.subs(x, sqrt(2)), a)); d1 = d1.subs(a, av); mx = one([v for v in solve(d1, x) if N(D(d1).subs(x, v)) < 0])
s = one(solve(Poly(expand(simplify((D((a*x**2+b)*exp(-x**2))-d1)*exp(x**2))), x).coeffs(), [a, b], dict=True)); f = (s[a]*x**2+s[b])*exp(-x**2)+3; m0, M0 = float(f.subs(x, sqrt(2))), float(f.subs(x, mx))
assert [roots_n(f, k, -8.01, 8) for k in (m0-.01, m0+.01, 2.99, 3.1, M0-.01, M0+.01)] == [0, 4, 4, 2, 2, 0]
P(151, av, mx, Open([simplify(d1.subs(x, -x)+d1) == 0, simplify(f.subs(x, -x)-f) == 0]), f.subs(x, mx), Qd(-d1, 0, sqrt(2)), Choice([False, False, False, True]))
d1 = ln(x**2+1)-ln(ap); av = one(solve(d1.subs(x, 2), ap)); d1 = d1.subs(ap, av); G = lambda v: Qd(d1, 0, v) if v else 0; S0 = -Qd(d1, -2, 2); w = float(G(-2)); gr = [G(v)-w for v in np.arange(-6.05, 9, .1)]
turn = lambda m: roots_n(d1+m, 0, -9.003, 9)
assert [turn(m) for m in (-.5, .5, 1.6, 1.62, 3)] == [2, 2, 2, 0, 0] and sum(u*v < 0 for u, v in zip(gr, gr[1:])) in (1, 2, 3) and all(v < 0 for v, p0 in zip(gr, np.arange(-6.05, 9, .1)) if p0 < 2) and gr[-1] > 0
P(152, av, one([v for v in solve(x**2+1-av, x) if D(d1).subs(x, v) < 0]), Choice(close(G(2), o) for o in (S0/2, -S0, -S0/2, 0)), Open([S0 < 4*N(ln(av))]), 1+sum(u < 0 < v for u, v in zip(gr, gr[1:])), Choice([True, False, False, False]))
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
 'units': one(solve(8**x-4, x)) == Rational(2, 3) and exproots(t**2+2*t-8) == [ln(2)] and simplify(ln(8)/ln(2)+ln(8)/ln(8)) == 4 and I(ln(x), 1, E) == 1 and q(best(t*(ln(6)-ln(t)), 0, 6, 'max', 2)[1], 2.21) and q(best(exp(2*t)-2*exp(t)+3, -5, 5, 'min', .1)[1], 2, 1e-9),
 '6.open': all(q(v*exp(-v), w, 6e-4) for v, w in ((.25, .195), (1, .368), (3, .149))),
 '6.ex2': q(best(t**2-ln(t), 0, 9, 'min', .6)[1], .847, 6e-4),
 '6.ex3': (lambda f: solve(D(f), x) == [2] and simplify(f.subs(x, 2)) == 2)(x*(ln(2*E)-ln(x))),
 '6.ex4': (lambda r: q(r[0], 1, 1e-9) and q(r[1], 2/E, 1e-9))(best((t+1)**2*exp(-t)/2, 0, 30, 'max', .8)) and q(9/(2*E**2), .609, 6e-4),
}
for k, v in L.items():
    if not v: print('LESSON FAIL', k); ok = False
print('lesson checks', len(L)); sys.exit(not ok)
