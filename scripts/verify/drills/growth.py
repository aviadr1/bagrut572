"""uv run --with sympy --with numpy python scripts/verify/drills/growth.py
Step by step simulation of the process and bisection; derivatives are finite differences."""
from math import log, exp, isclose
from common import run
A = {}
def solve(g, a=-100, b=200):
    N = 30000; xs = [a + (b - a) * (k + .137) / N for k in range(N)]
    c = [(p, q) for p, q in zip(xs, xs[1:]) if g(p) * g(q) <= 0]; assert len(c) == 1, c
    p, q = c[0]
    for _ in range(100):
        m = (p + q) / 2
        if g(p) * g(m) <= 0: q = m
        else: p = m
    m = (p + q) / 2
    return round(m) if abs(m - round(m)) < 1e-9 else m
def d(f, t, h=1e-4): return (f(t - 2*h) - 8*f(t - h) + 8*f(t + h) - f(t + 2*h)) / (12*h)
def steps(x, *factors):
    for f in factors: x *= f
    return x
r = lambda v: round(v, 7)
pct = lambda ratio, n: r(100 * (solve(lambda q: q**n - ratio, .01, 10) - 1))
eqv = lambda v, opts: [isclose(v, o) for o in opts]
A["d01"] = pct(1331/1000, 3); A["d02"] = solve(lambda t: 2000*1.1**t - 3000)
A["d03"] = [abs(d(lambda t: 400*1.25**t, 0) - o) < 1e-5 for o in (100, 500, 400*log(1.25), log(500))]
A["d04"] = [all(isclose(steps(1000, 1.1, 1.1, *[.95]*t), f(t)) for t in range(6)) for f in (lambda t: 1000*.95**t, lambda t: 1210*.95**t, lambda t: 1210*1.05**-t, lambda t: 1000*1.1**t*.95**t)]
A["d05"] = 1 - .3; A["d06"] = -pct(1 - .5904, 4)
q = .8**(1/5); A["d07"] = solve(lambda t: q**t - .5); A["d08"] = r(54/.6/.6/.6)
A["d09"] = r(steps(5000, 1.1, 1.1, 1.2))
B = lambda t: 1.02**min(t, 3) * 1.12**max(t - 3, 0)
t0 = solve(lambda t: 1.08**t - B(t), 3.01, 60)
A["d10"] = [abs(f(t0)) < 1e-7 for f in (lambda t: 1.08**t - 1.02**3*1.12**t, lambda t: 1.08**t - 1.02**3*1.12**(t-3), lambda t: 1.08**(t-3) - 1.02**3*1.12**(t-3), lambda t: 1.08**t - 1.02**3 - 1.12**(t-3))]
A["d11"] = solve(lambda t: 1200*1.05**t - 1000*1.1**t); A["d12"] = 5 + 4.2
Q = 1.3; A["d13"] = eqv(steps(1, *[Q*Q]*4), (Q**6, Q**8, Q**16, 4*Q*Q))
A["d14"] = solve(lambda q: 800*q**3 - 100*q**6, 1.0001, 9); A["d15"] = (4 - 1)*100
A["d16"] = solve(lambda t: 100*4**t - 8*400*2**t, -10, 20)
A["d17"] = r(d(lambda t: 8**t, 0)/d(lambda t: 2**t, 0))
A["d18"] = [all(isclose(f(3*k), .5**k) for k in range(4)) for f in (lambda t: .5**(t/3), lambda t: .5**(3*t), lambda t: .5**t/3, lambda t: (.5/3)**t)]
A["d19"] = solve(lambda t: 40*.5**(t/2) - 10*.5**(t/4), 0, 100)
a, b = (lambda t: 100*.5**(t/3)), (lambda t: 10*.5**(t/6))
A["d20"] = [a(200) > b(200), b(200) > a(200), isclose(a(200)/b(200), 10), isclose(a(200), b(200))]
f = lambda t: 50*3**t; A["d21"] = (f(2) - f(0))/2
A["d22"] = solve(lambda t: d(lambda u: 100*2**u, t) - 800*log(2), 0, 10)
T = []
for q in (1.1, 2, 5):
    f = lambda t: 7*q**t; m = (f(3) - f(0))/3; lo, hi = d(f, 0), d(f, 3); T.append((m < lo, m > hi, lo < m < hi, isclose(m, lo)))
A["d23"] = [all(c) for c in zip(*T)]
A["d24"] = solve(lambda s: d(lambda t: 50*exp(s*t), 0) + 10, -3, 3); A["d24"] = r(A["d24"])
A["d25"] = solve(lambda t: exp(-.2*t) - .5); A["d26"] = r(d(lambda t: 20*exp(-12/80*t), 0))
A["d27"] = r(steps(200, .8, .8) + 100)
def body(s): # two doses, each followed separately
    return 200*.8**(2+s) + 100*.8**s
A["d28"] = [all(isclose(body(s), f(s)) for s in (0, 1, 2.5)) for f in (lambda s: 128*.8**s+100, lambda s: 200*.8**s+100, lambda s: 228*.8**(s+2), lambda s: 228*.8**s)]
A["d29"] = solve(lambda t: 250*.8**t - 128); A["d30"] = solve(lambda t: 3*2**t - 96)
P = [k/7 for k in range(-70, 300)]; S = {t for t in P if .9**t < .2}
A["d31"] = [S == {t for t in P if g(t)} for g in (lambda t: t < log(.2)/log(.9), lambda t: t > log(.2)/log(.9), lambda t: t > log(.9)/log(.2), lambda t: t > log(.2/.9))]
g = lambda t: 80*1.5**t; A["d32"] = g(7)/g(5)
run("growth", A)
