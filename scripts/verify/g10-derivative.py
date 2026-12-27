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

# ===== 02 rules =====
c.num(211, d(x**5, 2), d(4*x**3, -1)); f = 2*x**3 - 4*x**2 + 7*x - 9; c.choice(212, 0, [same(d(f), e) for e in (6*x**2 - 8*x - 2, 2*x**2 - 4*x + 7, 6*x**2 - 8*x + 7*x, 6*x**2 - 8*x + 7)]); c.num(212, None, d(f, 1))
c.choice(213, 0, [same(d(e), 6*x**2 - 1) for e in (6*x**3 - x, 2*x**3 - x + 8, 2*x**3 - 1, 3*x**2 - x)])
c.num(214, d((x - 3)*(x + 5), 4), d((2*x - 1)**2, 2))
f = a*x**3 - 4*x + 1; A = zeros(d(f, 1) - 5, a)[0]; g = d(f.subs(a, A)); c.num(215, A, [v for v in zeros(g) if v > 0][0], len(zeros(d(f.subs(a, -3)))))
c.num('q211', d(x**7, 1)); c.choice('q212', 0, [False, d(3*x + 8) == 3, False, False]); c.num('q213', d(x**4 - 2*x**3 + x, 2)); c.choice('q214', 0, [same(d(x**2*(x - 6)), e) for e in (2*x, 2*x*(x - 6), 3*x**2 - 12*x, 3*x**2 - 6*x)])
c.choice(221, 0, [same(d(x**2*(x + 4)), e) for e in (2*x*(x + 4) + x**2, 2*x, 2*x*(x + 4)*x**2, 2*x + 1)])
f = (3*x - 1)*(x**2 + 2); c.num(222, d(f, 1)); c.choice(222, 1, [same(d(f), e) for e in (9*x**2 + 6, 6*x, 9*x**2 - 2*x + 6, 3*x**2 - 2*x + 6)])
f = (x - 1)*(x**2 - 2*x - 2); c.choice(223, 0, [same(d(f), e) for e in (2*x*(x - 1), 3*x*(x - 2), 3*x*(x + 2), (x - 1)*(2*x - 2))]); c.num(223, None, [v for v in zeros(d(f)) if v > 0][0])
c.num(224, -1*4 + 3*5); c.num(225, d(x**3*(2*x - 5), 1), d((x**2 + 3*x + 1)*(x**2 - 3*x + 1), 1)); c.num(226, zeros(d((x + a)*(x**2 + 1), 1) - 8, a)[0])
c.choice('q221', 0, [False, False, False, True]); c.num('q222', d((x + 2)*(x - 7), 3)); c.num('q223', 6*5 + 0*9); c.choice('q224', 0, [same(d(x**2*x**3), e) for e in (5*x**4, 6*x**3, 6*x**5, 2*x + 3*x**2)])
f = (5*x - 2)**4; c.num(231, d(5*x - 2)); c.choice(231, 1, [same(d(f), e) for e in (4*(5*x - 2)**3, 20*(5*x - 2)**4, 20*(5*x - 2)**3, 500)])
c.num(232, d((3*x - 4)**5, 1), d((1 - 2*x)**3, 1)); f = (x**2 - 3*x + 1)**4; c.num(233, d(f, 0), d(f, 3)); c.num(234, zeros(d((2*x - 5)**2) - 12)[0])
f = (x**2 - 4)**3; z = zeros(d(f)); e = Q(1, 10); flip = [v for v in z if d(f, v - e)*d(f, v + e) < 0]; c.num(235, len(z), flip[0]); c.ok('235 one flip', len(flip) == 1); c.choice(235, 2, [False, False, False, d(f, 2 - e) > 0 and d(f, 2 + e) > 0])
c.choice('q231', 0, [same(d((x + 7)**6), e) for e in (6*(x + 7)**5, 6*x**5, 42*(x + 7)**5, 6*(x + 7)**6)]); c.num('q232', d((4*x - 3)**2, 1)); c.num('q233', sp.simplify(d((3*x + 1)**4)/(4*(3*x + 1)**3))); c.num('q234', d((x**2 + x)**3, 1))
c.choice(241, 0, [False, True, False, False]); c.num(242, d(3*(2 - x)**4 + 5*x, 1)); f = x*(x - 6)**2; c.choice(243, 0, [same(d(f), e) for e in (2*(x - 6), (x - 6)*(2*x + 1), 3*(x - 6)**2*(x - 2), 3*(x - 6)*(x - 2))]); c.num(243, None, min(zeros(d(f))))
c.num(244, [v for v in zeros(d(x*(x + 2)**4)) if v != -2][0])
f = (x - 1)**2*(x + 3)**2; c.num(245, sp.expand((x - 1)*(x + 3)).subs(x, 0), d(f, 0), None, sum(zeros(d(f)))); c.open(245, 2, same(d(f), 4*(x - 1)*(x + 3)*(x + 1))); c.ok('245', len(zeros(d(f))) == 3 and same(f, (x**2 + 2*x - 3)**2))
f = x*(x - a)**3; c.open(246, 0, same(d(f), (x - a)**2*(4*x - a))); s = [v for v in zeros(d(f, 2), a) if f.subs({x: 2, a: v}) != 0]; c.num(246, None, s[0], d(f, 6).subs(a, s[0])); c.ok('246 one', len(s) == 1)
c.choice('q241', 0, [False, False, True, False]); c.num('q242', d(x*(x - 1)**3, 2)); g = (x - 5)**3 + 3*x*(x - 5)**2; c.choice('q243', 0, [same(g, e) for e in ((x - 5)**2*(3*x + 1), (x - 5)**2*(4*x - 5), (x - 5)**3*(3*x + 1), (x - 5)**2*(3*x - 5))]); c.num('q244', d(x**2 + (2*x - 3)**4, 2))
# texts
c.close('1.01^4', (1.01**4 - 1)/.01, 4.06, .001); f = 2*x**3 - 5*x**2 + 4*x - 7; c.ok('poly', same(d(f), 6*x**2 - 10*x + 4) and d(f, 2) == 8); c.ok('open', same(d((x - 2)*(x + 6)), 2*x + 4)); c.ok('a=2', d(2*x**2 + 3*x, 2) == 11)
c.ok('product', same(d((x**2 + 1)*(3*x - 2)), 9*x**2 - 4*x + 3) and -2*3 + 4*5 == 14)
c.ok('chain', same(d((2*x + 1)**2), 8*x + 4) and Q(302, 100)**2 == Q(91204, 10000)); c.ok('chain2', d((5*x - 3)**4, 1) == 160 and same(d((x**2 - 1)**3), 6*x*(x**2 - 1)**2)); c.close('1.02^3', 1.02**3, 1.0612, 1e-4)
f = x**2*(x - 3)**3; c.ok('comb', same(d(f), x*(x - 3)**2*(5*x - 6)) and zeros(d(f)) == [0, Q(6, 5), 3]); c.close('low', f.subs(x, Q(6, 5)), -8.398, .001); c.ok('two ways', same(d((x - 1)**2*(x + 1)**2), 4*x*(x**2 - 1)))
f = x*(2*x - 5)**3; c.ok('alone', same(d(f), (2*x - 5)**2*(8*x - 5)) and d(f, 2) == 11); c.ok('mist', same((x - 4)**3 + 3*x*(x - 4)**2, (x - 4)**2*(4*x - 4))); c.ok('screen', 1*4 + 10*(-1) == -6)

# ===== 03 tangent =====
def tan(f, p): return sp.expand(f.subs(x, p) + d(f, p)*(x - p))
def lines(got, opts): return [same(got, o) for o in opts]
def at0(e): return e.subs(x, 0)
def meet(u, v): return sp.solve(u - v, x)[0]
f = x**2 + 3*x; c.num(311, f.subs(x, 2), d(f, 2)); c.choice(312, 0, lines(tan(x**2, 3), [9*x - 21, 6*x, 6*x - 9, 6*x + 9])); f = x**3 - 5*x + 4; T = tan(f, 0); c.num(313, d(f, 0), sp.solve(T, x)[0]); c.ok('313', f.subs(x, 1) == 0)
f = x**2 - 6*x + 5; z = zeros(f); c.num(314, at0(tan(f, z[1])), at0(tan(f, z[0])))
f = (x - 4)**2; T = tan(f, 2); c.open(315, 0, same(T, -4*x + 12)); c.num(315, None, at0(T)*sp.solve(T, x)[0]/2, zeros(f)[0] - sp.solve(T, x)[0])
c.choice('q311', 0, lines(-2 + 3*(x - 4), [-2*x + 11, 3*x - 14, 3*x - 2, 3*x + 10])); c.num('q312', at0(tan(x**3, -1))); c.choice('q313', 0, lines(tan(2*x**2 - x, 1), [x + 2, 3*x + 1, 3*x - 1, 3*x - 2])); c.choice('q314', 0, [d(x**2 + 1, 2) == 4 and (x**2 + 1).subs(x, 2) == 5, False, False, False])
f = x**2 - 8*x + 3; z = zeros(d(f))[0]; c.num(321, z, f.subs(x, z)); f = x**2 + x; c.num(322, f.subs(x, zeros(d(f) - 7)[0])); f = x**3 - 12*x; z = zeros(d(f) - 15); c.num(323, len(z), f.subs(x, z[1]))
f = x**2 - 2*x + 5; z = zeros(d(f) - 4)[0]; c.num(324, z, at0(tan(f, z)), zeros(d(f)*(-Q(1, 2)) + 1)[0]); f = x**3 - 2*x; lo = d(f, 0); c.num(325, lo, None, lo); c.open(325, 1, zeros(d(f) + 5) == [] and sp.minimum(d(f), x) == -2); c.ok('325', [len(zeros(d(f) - v)) for v in (-3, -2, -1)] == [0, 1, 2])
c.num('q321', zeros(d(3*x**2 - 12*x + 1))[0]); c.choice('q322', 0, [False, [(v, v**3) for v in zeros(3*x**2 - 12)] == [(-2, -8), (2, 8)], False, False]); c.choice('q323', 0, [False, False, d(5 - 3*x) == -3, False]); c.num('q324', zeros(d(x**2 + 6*x)*Q(1, 4) + 1)[0])
c.choice(331, 0, [False, True, False, False]); v = (3*x + 1).subs(x, 2); c.choice(331, 1, [False, v == 3, v == 1, v == 7])
c.num(332, zeros(d(x**2 + b*x + 1, 3) - 2, b)[0]); c.num(333, zeros(d(a*x**3 - 6*x, 1), a)[0]); v = (4*x - 1).subs(x, 2); c.num(334, v, zeros(4 + a - v, a)[0], None); c.choice(334, 2, [d(x**2 + a) == 2*x, False, False, False])
f = a*x**2 + b*x; L = 5*x - 8; e1, e2 = f.subs(x, 2) - L.subs(x, 2), d(f, 2) - 5; s = sp.solve([e1, e2], [a, b]); c.open(335, 0, same(e1, 4*a + 2*b - 2) and same(e2, 4*a + b - 5)); c.num(335, None, s[b], s[a])
c.num('q331', zeros(d(x**2 + b*x, 1), b)[0]); c.num('q332', (2*x + 1).subs(x, 3)); c.choice('q333', 0, [False, False, True, False]); c.num('q334', zeros(d(x**3 + a*x, 1) - 5, a)[0])
c.choice(341, 0, lines(tan(x**2 + 2*x, 1), [3*x, 4*x + 1, sp.Integer(3), 4*x - 1])); f = x**2 - 2*x; u, v = tan(f, 0), tan(f, 4); X = meet(u, v); c.num(342, X, u.subs(x, X)); f = x**3 - 6*x**2 + 9*x; X = [v for v in zeros(d(f) - d(f, 0)) if v][0]; c.num(343, X, at0(tan(f, X)))
f = 4 - x**2; u, v = tan(f, 1), tan(f, -1); X = meet(u, v); c.num(344, (sp.solve(u, x)[0] - sp.solve(v, x)[0])*u.subs(x, X)/2)
f = x**2 - 6*x + 8; u, v = tan(f, 2), tan(f, 5); X = meet(u, v); c.open(345, 0, same(u, -2*x + 4)); c.num(345, None, at0(v), X, abs(at0(u) - at0(v))*X/2)
f = x**3 - 3*x**2; u = tan(f, 3); B = [v for v in zeros(d(f) - 9) if v != 3][0]; c.num(346, at0(u), B, at0(tan(f, B)) - at0(u), None); c.choice(346, 3, [False, d(f, 1)*9 != -1, False, False])
c.num('q341', meet(tan(x**2, 1), tan(x**2, 3))); c.choice('q342', 0, [False, False, d(x**2, 1)*d(x**2, -1) == -4, False]); c.num('q343', [v for v in zeros(3*x**2 - 12) if v != 2][0]); X = zeros(2*x - 4)[0]; c.num('q344', 4*X - X**2)
# texts
c.ok('t1', same(tan(x**2 - 4*x + 5, 3), 2*x - 4) and same(tan(x**3 - 4*x, 2), 8*x - 16) and same(tan(4 - x**2, 1), -2*x + 5)); f = x**3 - 3*x**2 + 1; c.ok('t2', zeros(d(f) - 9) == [-1, 3] and same(tan(f, 3), 9*x - 26) and same(tan(f, -1), 9*x + 6) and same(tan(x**2 + 3*x, 2), 7*x - 4))
c.ok('t3', same(tan(x**2 + 3*x, 2), 7*x - 4) and (x**2 + Q(3, 2)*x).subs(x, 2) == 7 and same(tan(2*x**2 + x, 1), 5*x - 2) and d(x**3 - 12*x, 2) == 0); f = x**2 - 4*x; u, v = tan(f, 1), tan(f, 4); c.ok('t4', same(u, -2*x - 1) and same(v, 4*x - 16) and meet(u, v) == Q(5, 2) and u.subs(x, Q(5, 2)) == -6 and Q(15)*Q(5, 2)/2 == Q(75, 4) and same(tan(x**2 + 4, 1), 2*x + 3)); f = x**3 - 3*x; c.ok('t5', same(tan(f, 2), 9*x - 16) and same(tan(f, -2), 9*x + 16))
c.ok('ideas', same(tan(x**2, a), 2*a*x - a**2) and same(sp.expand(x**3 - tan(x**3, a)), sp.expand((x - a)**2*(x + 2*a)))); nw = lambda v: v - (v**2 - 2)/(2*v); c.ok('newton', nw(Q(3, 2)) == Q(17, 12)); c.close('newton2', float(nw(Q(17, 12))), 1.414216, 1e-6)

# ===== 04 investigation =====
e = Q(1, 100)
def ups(f, lo=-50, hi=50):
    '''[(from, to, sign of f')] between the zeros of the derivative.'''
    z = [lo] + zeros(d(f)) + [hi]; return [(p, q, sp.sign(d(f, (p + q)/2))) for p, q in zip(z, z[1:])]
def ext(f):
    '''[(x, y, max/min)] by the change of sign, without a second derivative.'''
    out = []
    for v in zeros(d(f)):
        s = (sp.sign(d(f, v - e)), sp.sign(d(f, v + e)))
        if s[0] != s[1]: out.append((v, f.subs(x, v), 'max' if s[0] > 0 else 'min'))
    return out
def cnt(f, v=0): return len(zeros(f - v)) if (f - v).is_polynomial() and sp.degree(f - v, x) < 3 else len(set(sp.Poly(f - v, x).real_roots()))
def rng(f, lo, hi): v = [f.subs(x, t) for t in [lo, hi] + [z for z in zeros(d(f)) if lo < z < hi]]; return max(v), min(v)
f = x**2 - 10*x + 7; c.num(411, zeros(d(f))[0]); c.choice(411, 1, [False, d(f, 6) > 0 and d(f, 4) < 0, False, False]); u = ups(x**3 - 12*x + 4); c.choice(412, 0, [False, False, u[1] == (-2, 2, -1) and u[0][2] == u[2][2] == 1, False])
f = x**3 - 3*x; c.choice(413, 0, [ups(f)[1] == (-1, 1, -1), False, False, False]); c.choice(413, 1, [False, False, False, f.subs(x, Q(3, 2)) < 0 < d(f, Q(3, 2))]); f = x**3 + 6*x - 2; c.num(414, len(zeros(d(f)))); c.choice(414, 1, [False, False, ups(f)[0][2] == 1, False]); c.ok('414', f.subs(x, 0) < 0)
f = 3*x**4 - 4*x**3 - 12*x**2; c.num(415, max(zeros(d(f))), d(f, 1)); c.choice(415, 2, [False, [(p, q) for p, q, s in ups(f) if s > 0] == [(-1, 0), (2, 50)], False, False]); c.ok('415', [d(f, v) for v in (-2, -Q(1, 2), 1, 3)] == [-96, Q(15, 2), -24, 144])
c.choice('q411', 0, [zeros(2*x + 8) == [-4], False, False, False]); c.choice('q412', 0, [False]*3 + [True]); c.choice('q413', 0, [False, False, d(6*x - x**2, 2) > 0 > d(6*x - x**2, 4), False]); c.choice('q414', 0, [False, ((x - 1)*(x - 6)).subs(x, 2) == -4, False, False])
E = ext(x**2 - 6*x + 11)[0]; c.num(421, E[0], E[1], None); c.choice(421, 2, [E[2] == 'min', E[2] == 'max', False]); E = ext(x**3 - 3*x + 5); c.num(422, E[0][1], E[1][1]); c.ok('422', E[0][2] == 'max' and E[1][2] == 'min')
g = (x - 2)**2*(x - 5); c.choice(423, 0, [False, False, [g.subs(x, v) for v in (1, 3, 6)] == [-4, -2, 16], False]); E = ext(x**4 - 18*x**2 + 20); c.num(424, len(E), E[1][1], E[0][1]); c.ok('424', [v[2] for v in E] == ['min', 'max', 'min'] and E[0][1] == E[2][1])
f = x**4 - 8*x**3; E = ext(f); c.num(425, len(zeros(d(f))), len(E), E[0][1], None); c.choice(425, 3, [False, d(f, -1) == -28 and d(f, 1) == -20, False, False]); c.ok('425', d(f, 7) == 196 and E[0][2] == 'min')
c.choice('q421', 0, [False, True, False, False]); c.num('q422', [v[0] for v in ext(x**3 - 27*x) if v[2] == 'min'][0]); c.choice('q423', 0, [False]*3 + [True]); c.num('q424', [v[1] for v in ext(2*x**3 - 9*x**2 + 12*x) if v[2] == 'max'][0])
want = [(-1, 2, 'max'), (1, -2, 'min')]; c.choice(431, 0, [ext(g) == want and cnt(g) == 3 for g in (3*x - x**3, x**2 - 2, x**3 - 3*x, x**3/2 - Q(3, 2)*x + Q(9, 5))]); E = ext(x**3/2 - Q(3, 2)*x + Q(9, 5)); c.ok('431 d', E[0][1] > 0 and E[1][1] > 0 and [v[0] for v in E] == [-1, 1])
f = x**3 - 6*x**2; E = ext(f); c.num(432, max(zeros(f)), E[1][1]); c.choice(432, 2, [False, f.subs(x, -e) < 0 and f.subs(x, e) < 0 and f.subs(x, 6 - e) < 0 < f.subs(x, 6 + e), False, False]); f = x**4 - 2*x**2; E = ext(f); c.num(433, len(zeros(f)), E[0][1], None); c.open(433, 2, E == [(-1, -1, 'min'), (0, 0, 'max'), (1, -1, 'min')])
f = x**3 - 3*x**2 - 1; E = ext(f); c.num(434, E[0][1], cnt(f), cnt(f + 3)); c.ok('434', E[1][:2] == (2, -5)); f = x**2*(x - 3)**2; E = ext(f); c.num(435, len(E), E[1][1], 0); c.ok('435', E[1][2] == 'max' and zeros(f) == [0, 3])
c.num('q431', cnt((x - 2)**2 - 1)); c.choice('q432', 0, [True, False, False, False]); f = x**3 - 3*x**2 + 4; c.ok('q433', ext(f) == [(0, 4, 'max'), (2, 0, 'min')]); c.num('q433', cnt(f)); f = x**3 - 6*x**2 + 9*x - 6; c.ok('q434', ext(f) == [(1, -2, 'max'), (3, -6, 'min')]); c.num('q434', cnt(f))
f = x**3/4 - 3*x**2/4; M = rng(f, -2, 4); c.num(441, M[0], M[1]); c.choice(441, 2, [False, ext(f)[0] == (0, 0, 'max'), False, False]); c.ok('441', ext(f)[1] == (2, -1, 'min') and f.subs(x, 4) == 4 and f.subs(x, -2) == -5); c.num(442, *rng(x**2 - 6*x + 10, 2, 6)); f = x**3 - 12*x; c.num(443, *rng(f, -3, 5)); c.choice(443, 2, [False, False, d(f, -3) == 15, False])
M = rng(x**3 + x, -1, 2); c.num(444, M[0] - M[1]); f = x**3 - 3*x; c.num(445, rng(f, -2, 3)[0], rng(f, -2, Q(3, 2))[0], [v for v in zeros(f - 2) if v > 1][0]); c.num('q441', rng(x**2 - 2*x, 0, 3)[0]); c.num('q442', rng(10 - x**2, -1, 3)[1]); c.num('q443', 2); c.choice('q444', 0, [False]*3 + [[v for v in (1, 8) if 0 <= v <= 5] == [1]])
c.num(451, cnt(f, 1), cnt(f, 3)); f = x**3 - 12*x; c.choice(452, 0, [sorted(v[1] for v in ext(f)) == [-16, 16] and cnt(f, 15) == 3 and cnt(f, 17) == 1, False, False, cnt(f, 16) == 3]); c.num(452, None, cnt(f, 16), cnt(f, 20)); f = x**4 - 8*x**2; c.num(453, [v for v in (-16, -7, 0, 3) if cnt(f, v) == 3][0], cnt(f, -16), cnt(f, -7))
E = ext(2*x**3 - 3*x**2 - 12*x); c.num(454, E[0][1], E[1][1]); f = x**3 - 6*x**2 + 9*x; E = ext(f); c.num(455, E[0][1], cnt(f, 2), max(E[0][1], E[1][1])); c.choice(455, 3, [cnt(f, 2) == 1, cnt(f, 4) == 1, cnt(f, 5) == cnt(f, -1) == 1 and cnt(f, 4) == cnt(f, 0) == 2, False])
f = x**3 - 3*x**2 + 5; c.ok('q451', [v[1] for v in ext(f)] == [5, 1]); c.num('q451', cnt(f, 3)); c.num('q452', cnt(f, 5)); c.num('q453', ext(x**2 - 2*x - 3)[0][1]); c.num('q454', cnt(x**4 - 2*x**2, -Q(1, 2)))
f = 5 - (x - 2)**2; E = ext(sp.expand(f.subs(x, x - 3) + 1))[0]; c.num(461, E[0], E[1]); E = ext(sp.expand(-((x - 4)**2 - 3)))[0]; c.choice(462, 0, [E == (4, 3, 'min'), False, E == (4, 3, 'max'), False]); f = 2*x**3 - 6*x**2; c.num(463, ext(f)[1][1], None, cnt(f, -3)); c.choice(463, 1, [False, f.subs(x, -1) < 0 and f.subs(x, 1) < 0 and f.subs(x, 0) == 0 and f.subs(x, 4) > 0, False, False])
A = zeros(d(x**3 + a*x**2, 2), a)[0]; f = x**3 + A*x**2; c.num(464, A, f.subs(x, 2), None); E = [v for v in ext(-f) if v[2] == 'max'][0]; c.choice(464, 2, [False, False, False, E[:2] == (2, 4)])
f = x**3 - 3*x**2 - 9*x; g = sp.expand(f.subs(x, x + 1) - 5); c.num(465, ext(f)[0][1], cnt(f, -20), ext(g)[0][0], cnt(g)); c.ok('465', ext(f)[1][1] == -27 and ext(g)[0][1] == 0)
f = x**2 - 4*x; ab = lambda v: cnt(f, v) + (cnt(f, -v) if v else 0); c.num(466, -ext(f)[0][1], len(zeros(f)), ab(4)); c.choice(466, 3, [ab(0) == ab(5) == 2 and ab(1) == 4, False, False, False])
c.num('q461', -1 - 2); c.choice('q462', 0, [False, True, False, False]); c.num('q463', zeros(d(x**3 + a*x, 1), a)[0]); c.choice('q464', 0, [False]*3 + [abs(-9) == 9])
# texts
f = x**3 - 6*x**2 + 9*x; c.ok('i1', [d(f, v) for v in (0, 2, 4)] == [9, -3, 9] and ext(f) == [(1, 4, 'max'), (3, 0, 'min')]); f = x**4 - 2*x**2; c.ok('i1b', [d(f, v) for v in (-2, -Q(1, 2), Q(1, 2), 2)] == [-24, Q(3, 2), -Q(3, 2), 24]); c.ok('i1c', (x**2 - 6*x + 5).subs(x, 4) == -3); f = x**4 - 4*x**3; c.ok('i2', [d(f, v) for v in (-1, 1, 4)] == [-16, -8, 64] and ext(f) == [(3, -27, 'min')])
f = x**3 - 3*x**2; c.ok('i3', ext(f) == [(0, 0, 'max'), (2, -4, 'min')] and [d(f, v) for v in (-1, 1, 3, 4)] == [9, -3, 9, 24] and [f.subs(x, v) for v in (-1, 0, 2, 4)] == [-4, 0, -4, 16]); g = x**4 - 8*x**2; c.ok('i3b', ext(g) == [(-2, -16, 'min'), (0, 0, 'max'), (2, -16, 'min')] and d(g, 1) == -12 and d(g, 3) == 60); g = x**3 - 3*x + 1; c.ok('i3c', [v[1] for v in ext(g)] == [3, -1] and cnt(g) == 3)
c.ok('i4', [(6*x - x**2).subs(x, v) for v in (1, 3, 4, 6)] == [5, 9, 8, 0]); c.ok('i5', [cnt(f, v) for v in (2, 5, 0, -2, -4, -5)] == [1, 1, 2, 3, 2, 1] and [v[1] for v in ext(2*x**3 - 6*x)] == [4, -4]); c.close('i5 pts', float((f).subs(x, 3.196)), 2, .01); c.close('i5 pt2', float(f.subs(x, 2.732)), -2, .01)
f = x**3 - 3*x; c.ok('i6', ext(sp.expand(f.subs(x, x - 2) + 3)) == [(1, 5, 'max'), (3, 1, 'min')] and ext(1 - (x**3 - 12*x)) == [(-2, -15, 'min'), (2, 17, 'max')])

# ===== 05 graph of f and graph of f' ===== (F: one function with the given derivative and value, only to check the answers)
def F(g, at=0, val=0): u = sp.integrate(g, x); return sp.expand(u - u.subs(x, at) + val)
def turn(g):
    '''[(x, max/min)] from the graph of the derivative.'''
    return [(v, 'max' if g.subs(x, v - e) > 0 else 'min') for v in zeros(g) if g.subs(x, v - e)*g.subs(x, v + e) < 0]
f = x**3/6 - 2*x; c.choice(511, 0, [d(f, v) > 0 for v in (-3, 0, 2)]); c.choice(511, 1, [d(f, v) == 0 for v in (-3, 0, 2)]); c.ok('511', [f.subs(x, v) for v in (-3, 0, 2)] == [Q(3, 2), 0, -Q(8, 3)])
f = 3 - (x - 1)**2; c.choice(512, 0, [same(d(f), g) for g in (2*x - 2, f, -2*x - 2, 2 - 2*x)]); f = x**3/3 - x**2; c.num(513, len(zeros(d(f)))); c.open(513, 1, same(d(f), x**2 - 2*x) and [v[:2] for v in ext(f)] == [(0, 0), (2, -Q(4, 3))])
f = Q(2, 5)*x**4 - 2*x**2 + 1; c.num(514, sp.degree(d(f), x), len(turn(d(f)))); c.choice(514, 2, [False, d(f, -2) < 0 and len(ext(f)) == 3, False]); f = x**3 - 2*x; c.choice(515, 0, [False, False, same(d(f), d(f + 2)), False]); c.num(515, None, -3)
c.choice('q511', 0, [False, True, False, False]); c.choice('q512', 0, [turn(x + 3) == [(-3, 'min')], False, False, False]); c.choice('q513', 0, [False, False, sp.degree(d(a*x**2 + b*x), x) == 1, False]); c.num('q514', d(7 - 2*x, 5)); c.ok('q514', (7 - 2*x).subs(x, 5) == -3)
c.choice(521, 0, [False, (x - 3).subs(x, 4) > 0 > (x - 3).subs(x, 2), False, False]); c.choice(521, 1, [turn(x - 3) == [(3, 'min')], False, False]); g = (x + 1)*(x - 2); T = turn(g); c.num(522, [v for v, s in T if s == 'max'][0], [v for v, s in T if s == 'min'][0]); c.choice(522, 2, [False, False, False, g.subs(x, Q(1, 2)) < 0]); c.ok('522', zeros(d(g)) == [Q(1, 2)])
g = x**2*(x - 3)/2; T = turn(g); c.num(523, len(T)); c.choice(523, 1, [T == [(3, 'min')], False]); u = F(g); c.choice(523, 2, [u.subs(x, -1) > u.subs(x, 1), False, False, False]); g = (x - 1)*(x - 5)/2; u = F(g); c.choice(524, 0, [False, False, u.subs(x, 2) > u.subs(x, 4), False]); c.num(524, None, min((1, 5, 6), key=lambda v: u.subs(x, v))); c.ok('524', g.subs(x, 2) == g.subs(x, 4))
g = 4 - x**2; u = F(g); T = turn(g); c.choice(525, 0, [False, g.subs(x, 0) > 0 > g.subs(x, 3) and g.subs(x, -3) < 0, False, False]); c.num(525, None, [v for v, s in T if s == 'min'][0], max(cnt(u, v) for v in range(-7, 8))); c.open(525, 3, same(u, 4*x - x**3/3) and [v[0] for v in ext(u)] == [-2, 2])
c.choice('q521', 0, [True, False, False, False]); c.choice('q522', 0, [False, turn(4 - x) == [(4, 'max')], False, False]); c.choice('q523', 0, [False]*3 + [turn((x - 2)**2) == []]); c.choice('q524', 0, [v < 5 for v in (2, 5, 7, 9)])
f, g = x**4/4 - x**2, x**3 - 2*x; c.choice(531, 0, [same(d(f), g), same(d(g), f)]); c.num(531, None, g.subs(x, 1)); c.ok('531', len(ext(f)) == 3 and len(ext(g)) == 2); u = F(2*x - 1, 2, 5); L = tan(u, 2); c.num(532, d(L).subs(x, 0), L.subs(x, 0), zeros(d(u) + 3)[0])
u = F(x**2 - 3, -1, 4); L = tan(u, -1); c.ok('533', same(L, 2 - 2*x)); c.num(533, zeros(L)[0], len(zeros(d(u) - 1))); g = x*(x - 4)/2; u = F(g, 0, 3); w = sp.expand(u.subs(x, x - 1) + 2); E, W = ext(u), ext(w); c.num(534, E[0][1], W[0][1], W[1][0]); c.ok('534', E[0][2] == W[0][2] == 'max' and W[0][0] == 1)
u = F(3 - 3*x**2, 1, 5); c.ok('535', u.subs(x, -1) == 1); E = ext(u); w = sp.expand(u.subs(x, x + 2) - 5); W = ext(w); c.choice(535, 0, [E[1] == (1, 5, 'max'), False, False, False]); c.num(535, None, cnt(u, 3), W[0][0], cnt(w)); c.ok('535b', W[0][2] == 'min' and min(sp.Poly(w, x).real_roots()) < W[0][0])
g = (x - 1)**2*(x + 2); u = F(g, 0, 1); c.num(536, len(turn(g)), g.subs(x, 0), cnt(u, 1), d(-u, 0)); c.ok('536', turn(g) == [(-2, 'min')] and u.subs(x, -2) < 1 and same(tan(u, 0), 2*x + 1))
c.num('q531', (4 + 2*(x - 3)).subs(x, 0)); c.choice('q532', 0, [False, False, True, False]); u = F(4*x, 1, 3); c.num('q533', d(sp.expand(u.subs(x, x - 3) + 7), 4)); c.num('q534', 2 - 5)
# texts
c.ok('g1', same(d(x**3/3 - 4*x), x**2 - 4) and ext(x**3/3 - 4*x) == [(-2, Q(16, 3), 'max'), (2, -Q(16, 3), 'min')]); g = (x + 2)*(x - 1); u = F(g); c.ok('g2', turn(g) == [(-2, 'max'), (1, 'min')] and g.subs(x, 2) == 4 and zeros(d(g)) == [-Q(1, 2)] and u.subs(x, -1) > u.subs(x, 0) and u.subs(x, 2) < u.subs(x, 3) and turn(x**2*(3 - x)) == [(3, 'max')])
u = F(2*x - 4, 3, 1); w = sp.expand(u.subs(x, x - 2) + 3); c.ok('g3', same(tan(u, 3), 2*x - 5) and ext(w)[0][0] == 4 and ext(w)[0][2] == 'min' and d(w, 5) == 2 and u.subs(x, 4) > 1 > u.subs(x, 2)); f = x**3/3 - x; c.ok('g3b', same(d(f), x**2 - 1) and f.subs(x, -e) > 0 > f.subs(x, e))
# ===== the stories of the openings: a car at x^2 m after x s, a cube tank, a hike, an elevator, a bucket, a marble track =====
f = x**2; c.ok('story car', [avg(f, 3, v) for v in (4, Q(31, 10), Q(301, 100))] == [7, Q(61, 10), Q(601, 100)] and by_def(f, 3) == 6)
c.ok('story tank', Q(102, 100)**3 == Q(1061208, 10**6) and d(x**3, 1) * Q(2, 100) * 1000 == 60)
f = x**3 - 6*x**2 + 9*x; c.ok('story hike', [f.subs(x, v) for v in (0, 1, 2, 3, 4)] == [0, 4, 2, 0, 4] and ext(f) == [(1, 4, 'max'), (3, 0, 'min')])
k = sp.symbols('k'); c.ok('story bucket', through((2, 5), (3, 2)) == -3 and (11 - 3*x).subs(x, Q(21, 10)) == 5 - Q(3, 10))
f = x**2 - 4*x + 5; c.ok('story marble', same(tan(f, 3), 2*x - 4) and tan(f, 3).subs(x, 4) == 4)
f = x**2 - 4*x; c.ok('story saw', zeros(d(f) - 2) == [3]); c.ok('story design', sp.solve(d(x**2 + k*x, 2) - 7, k) == [3])
u, w = tan(f, 1), tan(f, 4); c.ok('story marbles meet', meet(u, w) == Q(5, 2) and u.subs(x, Q(5, 2)) == -6)
c.ok('story submarine', 200 * 10 == 2000 and 100 * 5 == 500 and 2000 - 500 == 1500); c.ok('story one layer', Q(2, 100) * 1000 == 20)
c.ok('story dough', d((6 + 2*x)*(4 + 3*x), 0) == 26)
#NEXT
c.done()
