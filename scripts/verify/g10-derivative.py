"""Recomputes every answer of the topic g10-derivative from the givens, and the numbers of its lesson texts.
uv run --with sympy python scripts/verify/g10-derivative.py"""
import sympy as sp
from _exercises import Checker
x, h, a, b, k, m, t = sp.symbols('x h a b k m t', real=True)
Q = sp.Rational
c = Checker('g10-derivative')
def avg(f, p, q): return (f.subs(x, q) - f.subs(x, p)) / (sp.sympify(q) - p)
def d(f, at=None): g = sp.diff(f, x); return g if at is None else g.subs(x, at)
def by_def(f, at=x): return sp.limit(sp.simplify((f.subs(x, at + h) - f.subs(x, at)) / h), h, 0)
def zeros(e, v=x): return sorted(sp.solveset(e, v, sp.S.Reals), key=float)
def through(p, q): return Q(q[1] - p[1], q[0] - p[0])
def same(e, g): return sp.simplify(e - g) == 0

# ===== 01 rate of change =====
c.num(111, Q(50 - 20, 2), Q(80 - 50, 3))
c.num(112, avg(x**2 + 2*x, 1, 4))
c.num(113, avg(5 - 2*x, -3, 4)); c.choice(113, 1, [False, len({avg(5 - 2*x, p, p + w) for p in range(-3, 4) for w in range(1, 5)}) == 1, False, False])
c.num(114, Q(10 - 5) / (1 - Q(1, 3))); c.close('first part 15', 5 / (1/3), 15)
c.num(115, [v for v in zeros(x**2 - 6*x + 5) if v != 1][0]); c.ok('f(1)=-5', (x**2 - 6*x).subs(x, 1) == -5)
c.num('q111', Q(19 - 7, 4)); c.choice('q112', 0, [False, False, 4*2 == 2*2**2 and d(2*x**2, 2) > 4, False])
c.num('q113', avg(x**3, 1, 3)); c.choice('q114', 0, [False, False, False, True])
f = x**2/2 + 1; c.num(121, d(f, 2)); c.ok('121 line', all((2*x - 1).subs(x, u) == v for u, v in [(1, 1), (2, f.subs(x, 2)), (3, 5)]))
f = x**2 - x; c.num(122, avg(f, 2, Q(21, 10)), d(f, 2)); c.ok('122', avg(f, 2, Q(201, 100)) == Q(301, 100) and avg(f, Q(19, 10), 2) == Q(29, 10))
f = x**3 - 3*x; c.choice(123, 0, [d(f, v) < 0 for v in (-Q(16, 10), -Q(3, 10), 1, Q(19, 10))]); c.close('A', f.subs(x, -1.6), .704); c.close('B', f.subs(x, -.3), .873); c.close('D', f.subs(x, 1.9), 1.159)
c.num(124, d(x**3, 1)); c.ok('124', avg(x**3, 1, Q(11, 10)) == Q(331, 100) and avg(x**3, 1, Q(101, 100)) == Q(30301, 10000))
f = x**2 - 4*x; c.num(125, zeros(d(f) - 4)[0]); c.ok('125', d(f, 0) == -4 and avg(f, 4, Q(401, 100)) == Q(401, 100))
f = x**2/4 - 2*x + 6; c.num('q121', d(f, 2)); c.ok('q121', f.subs(x, 2) == 3 and same(5 - x, d(f, 2)*(x - 2) + 3))
c.num('q122', 4); c.choice('q123', 0, [True, False, False, False]); c.num('q124', d(x**2, -5)); c.ok('q124', d(x**2, 5) == 10)
f = x**2 + 1; right = (f.subs(x, 2 + h) - f.subs(x, 2))/h
c.choice(131, 0, [same(e, right) for e in (((2+h)**2+1)/h, (5+h-5)/h, ((2+h)**2+1-5)/h, ((2+h)**2+1-5)/(2+h))])
c.num(132, avg(x**2, 5, Q(51, 10)), by_def(x**2, 5))
c.num(133, by_def(3*x**2, 2)); c.ok('133', avg(3*x**2, 2, Q(201, 100)) == Q(1203, 100))
c.choice(134, 0, [same(by_def(x**2 - 5*x), e) for e in (2*x - 5, 2*x, 2*x + h - 5, x - 5)])
c.num(135, by_def(x**3, 2)); c.ok('135', sp.expand((x + h)**3) == x**3 + 3*x**2*h + 3*x*h**2 + h**3 and same(by_def(x**3), 3*x**2))
c.num('q131', sp.limit(7 - 2*h, h, 0)); c.choice('q132', 0, [False, True, False, False]); c.num('q133', by_def(2*x**2 + x, 1)); c.choice('q134', 0, [False, False, False, sp.limit((x**2 + h**2 - x**2)/h, h, 0) == 0])
c.choice(141, 0, [True, False, False, False])
f = 3*x - x**3; A, B, C = d(f, -Q(3, 2)), d(f, 0), d(f, 1); c.choice(142, 0, [A < B < C, C < B < A, A < C < B, B < C < A]); c.ok('142 heights', f.subs(x, -Q(3, 2)) == -Q(9, 8) and f.subs(x, 1) == 2)
c.choice(143, 0, [False, False, False, True]); c.num(144, 20 + 3*Q(1, 10))
f = x**2/2 - 2*x + 3; c.num(145, f.subs(x, 4), d(f, 4), d(f, 0), zeros(d(f))[0], avg(f, 0, 4)); c.ok('145', same(3 - 2*x, d(f, 0)*x + f.subs(x, 0)) and same(2*x - 5, d(f, 4)*(x - 4) + 3) and zeros(3 - 2*x - 2*x + 5) == [2])
f = x**2 - 4*x + 1; c.open(146, 0, same(by_def(f), 2*x - 4)); c.num(146, None, zeros(by_def(f))[0], zeros(by_def(f) - 6)[0], f.subs(x, 5)); c.ok('146', f.subs(x, 2) == -3)
c.choice('q141', 0, [False, True, False, False]); c.num('q142', through((2, 5), (4, 1))); c.choice('q143', 0, [False, False, True, False]); c.num('q144', 4 - 2*Q(2, 10))
# texts
c.ok('tanks', avg(x**2, 1, 4) == 5 and avg(x**2, 2, 3) == 5); c.ok('temperature', Q(12, 4) == 3 and Q(-6, 12) == -Q(1, 2)); f = x**2 - 4*x; c.ok('ex', avg(f, 1, 5) == 2 and avg(f, 0, 4) == 0 and f.subs(x, 2) == -4)
c.ok('table 3', [avg(x**2, 3, v) for v in (4, Q(7, 2), Q(31, 10), Q(301, 100), Q(299, 100))] == [7, Q(13, 2), Q(61, 10), Q(601, 100), Q(599, 100)])
f = x**2/2 - 3*x + Q(13, 2); c.ok('drawn tangent', d(f, 1) == -2 and f.subs(x, 1) == 4); f = x**2 + x; c.ok('x2+x', avg(f, 1, Q(11, 10)) == Q(31, 10) and avg(f, 1, Q(101, 100)) == Q(301, 100) and avg(f, Q(9, 10), 1) == Q(29, 10))
c.ok('tangent of cube', zeros(x**3 - 3*x + 2) == [-2, 1]); f = x**2 + 3*x; c.ok('def', same(by_def(f), 2*x + 3) and avg(f, 1, Q(101, 100)) == Q(501, 100)); c.ok('def2', same(by_def(2*x**2 - 5), 4*x))
f = (x - 2)**2/2 + 1; c.ok('graph', f.subs(x, 4) == 3 and d(f, 4) == 2 and d(f, 2) == 0); f = 5 - (x - 2)**2; c.ok('ABC', f.subs(x, Q(1, 2)) == Q(11, 4) == f.subs(x, Q(7, 2)))
#NEXT
c.done()
