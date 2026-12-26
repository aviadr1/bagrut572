"""uv run --with sympy --with numpy python scripts/verify/growth.py   Values come from simulation or root finding on the problem data."""
import sys
from sympy import *
from exam_common import load, check, Choice
t, q, s = symbols('t q s', positive=True)
Q = Rational
def when(f, target, guess): return nsolve(f-target, t, guess, prec=30)
E1 = {}
E1['growth-01'] = [Q(112, 100), Q(965, 1000)]
v = Integer(3000)
for _ in range(5): v += v*Q(8, 100)
E1['growth-02'] = [v]
f = 250*Q(7, 10)**t; r = f.subs(t, 1)/f.subs(t, 0)
E1['growth-03'] = [Choice([1-r == Q(70, 100), 1-r == Q(30, 100), f.subs(t, 0)-f.subs(t, 1) == Q(7, 10), r-1 == Q(70, 100)])]
E1['growth-04'] = [solve(s*Q(3, 2)**4-810, s)[0]]
E1['growth-05'] = [100*(1-real_root(Q(270, 640), 3))]
E1['growth-06'] = [when(Q(103, 100)**t, 2, 20)]
r = [z for z in solve(480*q**4-7680, q) if z.is_real][0]; E1['growth-07'] = [r, 480/r**3]
E1['growth-08'] = [100*exp(20*log(Q(1, 2))/8)]
f = 120000*Q(85, 100)**t; k = 0
while f.subs(t, k) >= 50000: k += 1
E1['growth-09'] = [when(f, 50000, 5), k]
E1['growth-10'] = [Q(12, 10)*Q(8, 10)]
f = 5000*Q(9, 10)**t; d = diff(f, t); E1['growth-11'] = [d.subs(t, 0), when(d, d.subs(t, 0)/2, 6)]
E1['growth-12'] = [when(1200*Q(104, 100)**t-800*Q(107, 100)**t, 0, 14)]
A, B = 80*Q(1, 2)**(t/3), 20*Q(1, 2)**(t/6); w = when(A-B, 0, 11); E1['growth-13'] = [w, A.subs(t, w)]
E1['growth-14'] = [100*(nsolve(q**5-Q(13, 10), q, 1.1, prec=30)-1)]
m = Integer(400)
for _ in range(6): m *= Q(82, 100)
m += 400; E1['growth-15'] = [m, when(m*Q(82, 100)**t, 100, 8)]
f = 64*Q(3, 2)**t; av = (f.subs(t, 3)-f.subs(t, 0))/3; E1['growth-16'] = [av, when(diff(f, t), av, 1.5)]
r = real_root(Q(3456, 2000), 3); f = 2000*r**t; E1['growth-17'] = [100*(r-1), when(f, 5000, 5), diff(f, t).subs(t, 3), when(3456*Q(9, 10)**t, 2000, 5)]
f = Q(3, 4)**(t/10); m0 = 27/f.subs(t, 30); E1['growth-18'] = [100*(1-f.subs(t, 1)), when(f, Q(1, 2), 24), m0, m0*diff(f, t).subs(t, 30)]
D5, Y5 = 10000*Q(106, 100)**5, 10000*Q(103, 100)**5
E1['growth-19'] = [Y5, D5-Y5, 5+when(D5*Q(106, 100)**t-Y5*Q(109, 100)**t, 0, 5)]
r = [z for z in solve(900*q**4-100*q**8, q) if z.is_real and z > 1][0]; f, g = 900*r**t, 100*r**(2*t)
E1['growth-20'] = [r, f.subs(t, 4), 100*(r**2-1), when(log(g/f), log(9), 7), diff(g, t).subs(t, 4)/diff(f, t).subs(t, 4)]
ok = check(load('src/data/exercises/growth.ts'), E1)
n = lambda v, w, d=0.006: abs(N(v)-w) <= d
L = {
 'ex1': n(8000*1.05**6, 10721, .5) and n(log(2)/log(1.05), 14.2, .05),
 'ex2': 400*Q(3, 2)**2 == 900 and 400*Q(3, 2)**5 == Q(30375, 10),
 'ex3': n(.5**(1/6), .8909, 1e-4) and n(6*log(.1)/log(.5), 19.9, .05) and n(log(.1)/log(.5), 3.32),
 'ex4': n(log(2.5)/log(1.06/.96), 9.25) and n(50*.96**9.247, 34.28, .01) and n(20*1.06**9.247, 34.28, .01),
 'ex5': n(log(.25)/log(.8), 6.21) and n(1000*log(2), 693, .5) and n(2000*log(.8), -446, .5) and n(.75/log(sqrt(2)), 2.164, 6e-4) and n(log(.75/log(sqrt(2)))/log(sqrt(2)), 2.23),
 'misc': n(120000*.85**5, 53245, 1) and n(120000*.85**6, 45258, 1),
}
for k, v in L.items():
    if not v: print('LESSON FAIL', k); ok = False
print('lesson checks', len(L)); sys.exit(not ok)
