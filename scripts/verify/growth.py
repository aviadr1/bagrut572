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
# practice 21-41 and quiz 42-73
def run(v, f, k):
    """k single steps, each one a multiplication"""
    for _ in range(k): v = v*f
    return v
def steps(v, f, stop):
    k = 0
    while not stop(v): v, k = v*f, k+1
    return k
E1['growth-21'] = [Choice([False, False, all(150*3**(j+1) == 3*150*3**j for j in range(5)), 150*3**3 == 3*150]), run(150, 3, 4)]
E1['growth-22'] = [exp(log(640)+Q(5, 2)*log(Q(1, 2)))]
E1['growth-23'] = [solve(s*Q(5, 4)*Q(5, 4)-5000, s)[0]]
w = solve(run(s, Q(3, 2), 3)-270, s)[0]; E1['growth-24'] = [run(w, Q(3, 2), 5), w]
E1['growth-25'] = [solve(80*(1+s/100)-100, s)[0], solve((1+s/100)*(1-s/100)-Q(91, 100), s)[0]]
E1['growth-26'] = [when(500*Q(104, 100)**t, 700, 8)]
E1['growth-27'] = [when(250*Q(85, 100)**t, 60, 9)]
E1['growth-28'] = [steps(Integer(1), Q(88, 100), lambda v: v < Q(5, 100))]
E1['growth-29'] = [nsolve(12000*Q(1025, 1000)**(-s)-9000, s, 11, prec=30)]
E1['growth-30'] = [run(96, Q(1, 2), 3)]
E1['growth-31'] = [100*(1-nsolve(q**12-Q(1, 2), q, .94, prec=30))]
E1['growth-32'] = [when(exp(-log(2)*t/5730), Q(3, 10), 9900)]
f = 50*exp(log(2)*t/40); E1['growth-33'] = [f.subs(t, 180), when(log(f), log(10000), 300)]
r = [z for z in solve(16200*q**2-13122, q)][0]; E1['growth-34'] = [100*(1-r), 16200/r**2]
r = real_root(1-Q(488, 1000), 3); w = Q(16384, 100)/r**5; E1['growth-35'] = [100*(1-r), w]
E1['growth-36'] = [when(900*Q(3, 2)**t-100*3**t, 0, 3)]
E1['growth-37'] = [when(3000*Q(108, 100)**t/(4000*Q(103, 100)**t), 2, 20)]
E1['growth-38'] = [100*(nsolve(4000*q**6-run(5000, Q(104, 100), 6), q, 1.08, prec=30)-1)]
E1['growth-39'] = [diff(800*Q(105, 100)**t, t).subs(t, 10)]
k = symbols('k', real=True)
E1['growth-40'] = [exp(solve(diff(3000*exp(k*t), t).subs(t, 0)-600, k)[0])]
w = solve(diff(200*exp(k*t), t).subs(t, 0)+24, k)[0]; f = 200*exp(w*t); E1['growth-41'] = [when(f, 100, 5), when(diff(f, t), -6, 11)]
z = [(j, 50*4**j) for j in range(5)]
def fits(g): return all(g(j) == v for j, v in z)
E1['growth-42'] = [Choice([fits(lambda j: 50*4**j), fits(lambda j: 4*50**j), fits(lambda j: 50+4*j), fits(lambda j: 50*j**4)])]
E1['growth-43'] = [run(80, Q(3, 2), 2)]; E1['growth-44'] = [run(600, Q(1, 5), 3)]
f = 40*Q(13, 10)**t; const = lambda g: abs(N(g.subs(t, 1)-g.subs(t, 4))) < 1e-9
E1['growth-45'] = [Choice([const(f.subs(t, t+1)-f), const(f.subs(t, t+1)/f), const(f/t), const(diff(f, t))])]
E1['growth-46'] = [(1000-Q(65, 1000)*1000)/1000]; E1['growth-47'] = [(200+Q(250, 100)*200)/200]
f = 700*Q(1045, 1000)**t; E1['growth-48'] = [100*(f.subs(t, 1)-f.subs(t, 0))/f.subs(t, 0)]
v = Integer(100); v += v*Q(3, 10); v -= v*Q(1, 10); E1['growth-49'] = [v-100]
E1['growth-50'] = [when(Q(107, 100)**t, 3, 16)]
w = when(200*Q(9, 10)**t, 50, 13); E1['growth-51'] = [Choice([abs(N(v-w)) < 1e-6 for v in (log(50)/log(180), log(.25/.9), log(4)/log(.9), log(.25)/log(.9))])]
E1['growth-52'] = [when(1000*Q(92, 100)**t, 400, 10)]; E1['growth-53'] = [steps(Integer(1), Q(106, 100), lambda v: v >= Q(3, 2))]
E1['growth-54'] = [run(1, Q(1, 2), 12//3)]; E1['growth-55'] = [when(Q(9, 10)**t, Q(1, 2), 6)]
E1['growth-56'] = [when(80*exp(log(Q(10, 80))*t/18), 40, 5)]; E1['growth-57'] = [Choice([run(1, 2, 3) == v for v in (6, 8, 3, 30)])]
E1['growth-58'] = [max(solve(60*k**2-540, k))]; E1['growth-59'] = [100*(max(solve(250*k**2-360, k))-1)]
r = real_root(Q(400, 50), 3); E1['growth-60'] = [solve(run(s, r, 2)-50, s)[0]]
w = 100*(1-nsolve(q**4-Q(6, 10), q, .9, prec=30)); E1['growth-61'] = [Choice([abs(w-v) < .05 for v in (10, 8.8, 12, 36)])]
E1['growth-62'] = [when(300*Q(12, 10)**t-100*Q(15, 10)**t, 0, 5)]
w = when(500*Q(8, 10)**t-200*Q(11, 10)**t, 0, 3); E1['growth-63'] = [Choice([abs(N(g.subs(t, w)-v)) < 1e-9 for g, v in ((Q(11, 8)**t, 2.5), (Q(11, 8)**t, .4), (Q(88, 100)**t, 2.5), (Q(3, 10)**t, 2.5))])]
E1['growth-64'] = [when(64*Q(1, 2)**t-2**t, 0, 2.8)]; E1['growth-65'] = [solve(run(s, Q(13, 10), 5)-run(200, Q(11, 10), 5), s)[0]]
E1['growth-66'] = [diff(500*exp(t/25), t).subs(t, 0)]
d = [N(diff(100*Q(7, 10)**t, t).subs(t, j)) for j in (0, 5, 60)]
E1['growth-67'] = [Choice([d[0] < 0 and d[0] == d[1], d[0] < 0 and d[1] < 0 and abs(d[2]) < 1e-6, d[0] > 0, d[0] < 0 and abs(d[1]) > abs(d[0])])]
E1['growth-68'] = [diff(100*2**t, t).subs(t, 3)]; f = 7*Q(12, 10)**t; E1['growth-69'] = [(diff(f, t)/f).subs(t, 2)]
E1['growth-70'] = [run(run(100, 2, 3), Q(1, 2), 2)]; E1['growth-71'] = [run(run(1000, Q(11, 10), 2), Q(9, 10), 2)]
E1['growth-72'] = [4+when((80*Q(1, 2)+60)*Q(1, 2)**(t/4), 25, 7)]
E1['growth-73'] = [[v for v in solve(800*q**4-50*q**8, q) if v.is_real and v > 1][0]]
ok = check(load('src/data/exercises/growth.ts'), E1)
n = lambda v, w, d=0.006: abs(N(v)-w) <= d
table = lambda f, vs, d: all(n(f(j), w, d) for j, w in vs)                       # numbers in the reading pages, unit by unit
avg = lambda f, h: (f(h)-f(0))/h
cult = lambda x: 200*1.5**x
two = lambda x: 500*2**(x/2) if x <= 4 else 2000*.8**(x-4)
SM = lambda x: 100*1.1**x+300*.8**x
smin = nsolve(diff(SM(t), t), 6)
L = {
 'u1': run(2, Q(3, 2), 3) == Q(27, 4) and n(2*1.5**10, 115.33) and 2+10 == 12 and n(2*sqrt(1.5), 2.449, 1e-3) and n(2/1.5, 1.333) and 400*Q(1, 4)*sqrt(Q(1, 4)) == 50 == 400*Q(1, 4)**Q(3, 2)
       and [run(1000, Q(12, 10), j) for j in range(4)] == [1000, 1200, 1440, 1728] and 2*3**2 == 18 and 6**2 == 36,
 'u2': [run(400, Q(105, 100), j) for j in range(4)] == [400, 420, 441, Q(46305, 100)] and Q(46305, 100)-441 == Q(2205, 100) and Q(11, 10)*Q(13, 10) == Q(143, 100) and Q(3, 100) == Q(3, 10)*Q(1, 10)
       and run(2000, Q(105, 100), 3) == Q(231525, 100) and [100, 100*Q(3, 2), 100*Q(3, 2)*Q(8, 10), 100*Q(3, 2)*Q(8, 10)**2] == [100, 150, 120, 96] and Q(5, 4)*Q(8, 10) == 1 and 125/5 == 25,
 'u3': table(lambda j: 800*.88**j, [(5, 422), (7, 327), (8, 288)], .5) and n(log(.88), -.128, 5e-4) and n(log(.375), -.981, 5e-4) and n(log(.375)/log(.88), 7.67) and n(800*.88**(log(.375)/log(.88)), 300, 1e-6)
       and n(log(1.4)/log(1.03), 11.38) and table(lambda j: 1.03**j, [(11, 1.384), (12, 1.426)], 5e-4) and n(log(.01)/log(.65), 10.69) and table(lambda j: .65**j, [(10, .0135), (11, .0088)], 5.1e-5) and 800*Q(88, 100) == 704 and n(log(300)/log(704), .87),
 'u4': [run(160, Q(1, 2), j) for j in range(4)] == [160, 80, 40, 20] and n(160*.5**2.5, 28.3, .05) and n(.5**(1/8), .917, 5e-4) and n(100*(1-.5**(1/8)), 8.3, .05) and n(160*.917**20, 28.3, .05) and Q(1, 2)**5 == Q(1, 32) and 40/5 == 8
       and n(log(.1)/log(.5), 3.32) and n(6*log(.1)/log(.5), 19.9, .05) and n(log(2)/log(1.04), 17.7, .05) and 100/4 == 25 and n(50/6, 8.3, .05) and n(.917**6, .59) and n(.5**(1/6), .891, 5e-4) and n(100*(1-.5**(1/6)), 10.9, .05),
 'u5': run(160, Q(1, 2), 1) == 80 and run(160, Q(1, 2), 3) == 20 and 110-30 == 80 and 110-90 == 20 and 110-120 == -10 and [run(400, Q(3, 2), j) for j in range(6)] == [400, 600, 900, 1350, 2025, Q(30375, 10)] and Q(30375, 10)/900 == Q(3375, 1000)
       and n(1.15**4, 1.749, 5e-4) and n(1.6**.25, 1.1247, 5e-5) and Q(93312, 1000)/432 == Q(216, 1000) == Q(6, 10)**3 and n(93.312*.36, 33.6, .05) and n(2000*.6**8, 33.6, .05) and 2000*Q(6, 10)**3 == 432,
 'u6': [(80*2**j, 10*4**j) for j in range(4)] == [(80, 10), (160, 40), (320, 160), (640, 640)] and n(1.06/.96, 1.104, 5e-4) and n(log(2.5)/log(1.06/.96), 9.25) and n(50*.96**9.25, 34.3, .05) and n(20*1.06**9.25, 34.3, .05)
       and Q(96, 64) == Q(12, 8) == Q(3, 2) and n(log(3)/log(1.09/1.02), 16.55) and n(1.09**16.55, 4.16) and n(1.02**16.55, 1.39) and n(log(2.5)/log(1.1), 9.6, .05) and n(50*.96**9.6, 33.8, .05) and n(20*1.06**9.6, 35, .05),
 'u7': table(lambda h: avg(cult, h), [(1, 100), (.5, 89.9), (.1, 82.8), (.01, 81.3)], .05) and n(200*log(1.5), 81.1, .05) and n(300*log(1.5), 121.6, .05) and n(81.1*1.5, 121.6, .06) and n(log(1.5), .405, 6e-4) and n(log(1.02), .0198, 5e-5) and n(log(.92), -.083, 5e-4)
       and cult(4) == 1012.5 and avg(cult, 4) == 203.125 and n(500*.92**10, 217.2, .06) and n(500*.92**10*log(.92), -18.1, .06) and n(500*.92**10*.08, 17.4, .05) and n(log(2)/.25, 2.77),
 'u8': two(2) == 1000 and two(4) == 2000 and n(two(10.213), 500, .1) and n(log(.25)/log(.8), 6.21) and n(log(.5)/log(.8), 3.11) and n(2000*log(sqrt(2)), 693, .5) and n(2000*log(.8), -446, .5) and n(500*log(sqrt(2)), 173, .5) and (2000-500)/4 == 375
       and n(.75/log(sqrt(2)), 2.164, 6e-4) and n(log(.75/log(sqrt(2)))/log(sqrt(2)), 2.23) and n(-3*log(.8)/log(1.1), 7.024, 6e-4) and n(smin, 6.12) and n(100*log(1.1), 9.5, .05) and n(-300*log(.8), 66.9, .05)
       and SM(0) == 400 and n(SM(6.12), 255.8, .05) and n(SM(12), 334.5, .05) and n(2000*.8**4, 819, .5),
 'open': n(.5**.2, .87, .005) and n(160*.5**(6/5), 70, .5) and 160*Q(1, 2)**3 == 20,
 'misc': n(120000*.85**5, 53245, 1) and n(120000*.85**6, 45258, 1),
}
for k, v in L.items():
    if not v: print('LESSON FAIL', k); ok = False
print('lesson checks', len(L)); sys.exit(not ok)
