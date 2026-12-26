"""Numbers quoted in the lesson text of exp-log. uv run --with sympy python scripts/verify/text_exp_log.py"""
import math
from sympy import *
x, t, a, b, k = symbols('x t a b k', real=True); R = Rational
ln = log
def eq(u, v): assert simplify(sympify(u) - sympify(v)) == 0 or abs(N(sympify(u) - sympify(v))) < 1e-12, (u, v)
def near(u, v, e=.005): assert abs(float(N(u)) - v) < e, (float(N(u)), v)
D = lambda f, n=1: diff(f, x, n)
at = lambda f, v: sympify(f).subs(x, v)
def tangent(f, x0): return expand(at(D(f), x0) * (x - x0) + at(f, x0))
def turns(f, x0, d=R(1, 10)):  # '-+' = minimum
    return ''.join('+' if N(at(D(f), x0 + s * d)) > 0 else '-' for s in (-1, 1))
# 01-exponential
eq(8**R(2, 3), 4); near(exp(-10), .000045, 1e-6); f = exp(2*x) - 5*exp(x) + 6; eq(at(f, ln(2)), 0); eq(at(f, ln(3)), 0); eq(at(exp(x) + 2 - 8*exp(-x), ln(2)), 0)
for v in (1, 2): eq(4**v - 6 * 2**v + 8, 0)
near((2**.001 - 1) / .001, .693, .001); near((3**.001 - 1) / .001, 1.099, .001); near(ln(2), .693, .001)
eq(D(exp(3*x - 1)), 3*exp(3*x - 1)); eq(D(5**(2*x)), 2*ln(5)*5**(2*x)); eq(D(x**2*exp(x)), exp(x)*(x**2 + 2*x)); eq(D(exp(x)/x), exp(x)*(x - 1)/x**2)
near(exp(R(2, 100)), 1.0202, 1e-4); eq(tangent(exp(2*x), 0), 2*x + 1); eq(tangent(exp(2*x), R(1, 2)), 2*E*x); eq(tangent(exp(x), ln(3)), 3*(x - ln(3)) + 3); eq(tangent(exp(x), 2), exp(2)*(x - 1))
f = exp(2*x) - 4*exp(x); eq(at(D(f), 0), -2); eq(at(D(f), ln(2)), 0); eq(at(f, ln(2)), -4); assert turns(f, ln(2)) == '-+'; eq(at(f, ln(4)), 0); T = tangent(f, ln(4)); eq(at(D(f), ln(4)), 16); near(abs(at(T, 0)) * ln(4) / 2, 15.37); eq(abs(at(T, 0)) * ln(4) / 2, 8*ln(4)**2)
f = exp(x) + 4*exp(-x); eq(at(f, 0), 5); eq(at(D(f), ln(2)), 0); eq(at(f, ln(2)), 4); assert turns(f, ln(2)) == '-+'
# 02-logarithmic
near(ln(R(1, 2)), -.69); near(ln(2) + ln(3), 1.792, .001); eq(ln(32)/ln(2), 5); eq(ln(64)/ln(8), 2); eq(ln(5) + ln(2), ln(10)); eq(ln(8)/ln(2) + ln(8)/ln(8), 4)
near(ln(R(11, 10)), .095, .001); near(ln(R(101, 100)), .00995, 1e-5); eq(D(ln(x**2 + 1)), 2*x/(x**2 + 1)); eq(D(x*ln(x)), ln(x) + 1); eq(D(ln(x - 1) - ln(x + 1)), 2/(x**2 - 1)); eq(tangent(ln(x), E), x/E); eq(tangent(exp(x), 1), E*x)
f = ln(x**2 - 4*x + 5); eq(at(D(f), 3), 1); assert turns(f, 2) == '-+' and at(f, 2) == 0; eq(D(f, 2), -2*(x - 1)*(x - 3)/(x**2 - 4*x + 5)**2); eq(at(f, 1), ln(2)); eq(at(f, 3), ln(2))
f = ln(x) + 2/x; eq(at(D(f), 2), 0); assert turns(f, 2) == '-+'; near(at(f, 2), 1.69)
print('exp-log 01-02: ok')
# 03-investigation
near(exp(5), 148, 1); near(exp(10), 22026, 1); near(exp(20)/1e6, 485, 1); near((6/5)**5, 2.5, .02); near((21/20)**5, 1.28, .01)
near(ln(100)/100, .046, .001); near(-10*exp(-10), -.00045, 1e-5); near(ln(R(1, 100))*100, -460, 1); near((exp(R(1, 100)) - 1)*100, 1.005, .001)
f = x*exp(x); [near(at(f, v), w) for v, w in ((-3, -.15), (-2, -.27), (-1, -.37))]; assert turns(f, -1) == '-+'; eq(D(f, 2), exp(x)*(x + 2))
f = ln(x)/x; eq(D(f), (1 - ln(x))/x**2); eq(D(f, 2), (2*ln(x) - 3)/x**3); assert turns(f, E) == '+-'; near(exp(1.5), 4.48)
f = (x**2 - 3)*exp(-x); eq(D(f), -exp(-x)*(x - 3)*(x + 1)); assert turns(f, -1) == '-+' and turns(f, 3) == '+-'; eq(at(f, -1), -2*E); eq(at(f, 3), 6*exp(-3)); near(6*exp(-3), .299, .001)
def crossings(f, k, lo, hi, n=40000):
    g = lambdify(x, f - k, 'math'); v = [g(lo + (hi - lo)*i/n) for i in range(n + 1)]; return sum(p*q < 0 for p, q in zip(v, v[1:]))
assert [crossings(f, v, -3, 40) for v in (.15, .29, .31, -1)] == [3, 3, 1, 2]
assert [crossings(ln(x)/x, v, .05, 200) for v in (.4, .2, -.5)] == [0, 2, 1]; assert [crossings(x*exp(x), v, -30, 3) for v in (-.5, -.2, .5)] == [0, 2, 1]
f = ln((2 + x)/(2 - x)); eq(at(f, 1), ln(3)); eq(at(f, -1), -ln(3)); near(exp(2), 7.39)
f = x/ln(x); near(at(f, .99), -98.5, .1); near(at(f, 1.01), 101.5, .1); near(at(f, .001), -.00014, 1e-5); eq(D(f), (ln(x) - 1)/ln(x)**2); assert turns(f, E) == '-+'; near(1/ln(10**6), .07)
near(ln(6) - 3, -1.21); f = (x**2 - 3)*exp(-x); assert crossings(ln(f), -2, 1.7321, 40) == 2
eq(expand((x - 1)**2 + 2), x**2 - 2*x + 3)
# 04-integrals
I = lambda f, u, v: integrate(f, (x, u, v))
def prim(F, f): eq(D(F), f)
prim(exp(2*x)/2 + 3**x/ln(3), exp(2*x) + 3**x); prim(2*ln(2*x - 1), 4/(2*x - 1)); prim(x - ln(x + 1), x/(x + 1)); prim(exp(x) + 2*x - exp(-x), (exp(x) + 1)**2/exp(x)); prim(2*ln(2*x + 1), 4/(2*x + 1)); near(2*ln(3), 2.20)
prim(exp(x**2)/2, x*exp(x**2)); prim(ln(x**2 + 3*x + 5), (2*x + 3)/(x**2 + 3*x + 5)); prim(ln(x)**2/2, ln(x)/x); prim(ln(exp(x) + 1), exp(x)/(exp(x) + 1)); eq(ln(4) - ln(2), ln(2)); near(E - 1, 1.72)
eq(D(exp(x**2)/(2*x)), exp(x**2) - exp(x**2)/(2*x**2))
near(I(exp(x) - 2, 0, ln(3)), -.197, .001); eq(-I(exp(x) - 2, 0, ln(2)), 2*ln(2) - 1); eq(I(exp(x) - 2, ln(2), ln(3)), 1 - 2*ln(R(3, 2))); near(2*ln(2) - 1, .386, .001); near(1 - 2*ln(R(3, 2)), .189, .001); near(2*ln(2) - 2*ln(R(3, 2)), .575, .001)
eq(I(exp(2 - x) - exp(x), 0, 1), (E - 1)**2); near((E - 1)**2, 2.95); near((exp(2) - 1)/2, 3.2, .01); eq(-I(ln(x)/x, 1/E, 1), R(1, 2))
prim(x*ln(x) - x, ln(x)); eq(I(ln(x), 1, E), 1); eq(I(x*exp(x), 0, 1), 1); prim(ln(ln(x)), 1/(x*ln(x))); prim((x/2 - R(1, 4))*exp(2*x), x*exp(2*x))
near(Integral(exp(x**2), (x, 0, 1)).evalf(), 1.46); eq(I(exp(x) - exp(-x) + 3, -1, 1), 6); eq(I(x, -1, 2), R(3, 2))
prim(3*ln(2*x + 1), 6/(2*x + 1)); near(3*ln(5), 4.828, .001); eq(ln(9), 2*ln(3)); eq(I(ln(x)/x, 1, E), R(1, 2)); eq(I(ln(x)/x, E, E**2), R(3, 2)); eq(I(exp(x), 0, ln(R(5, 2))), R(3, 2)); near(ln(2.5), .92); near(ln(4)/2, .69)
print('exp-log 03-04: ok')
# 05-derivative-graphs, 06-optimization
eq(D((3 - x)*exp(x)), (2 - x)*exp(x)); eq(D((2 - x)*exp(x)), (1 - x)*exp(x)); f = (3 - x)*exp(x); eq(at(f, 2) - at(f, 0), exp(2) - 3); near(exp(2) - 3, 4.39); assert 2*50 + 80 == 180
eq(D((x - 1)**2*exp(x)), (x - 1)*(x + 1)*exp(x)); near(exp(2) - 1, 6.39)
f = ln(x)**3/3 - ln(x)**2 + 2; eq(D(f), ln(x)*(ln(x) - 2)/x); assert turns(f, 1) == '+-' and turns(f, E**2) == '-+'; eq(at(f, E**2), R(2, 3)); assert crossings(f, 1, .05, 100) == 3
S = x*exp(-x); eq(D(S), exp(-x)*(1 - x)); [near(at(S, v), w, .001) for v, w in ((.25, .195), (1, .368), (3, .149))]
S = x*ln(6/x); eq(simplify(D(S).subs(x, 6/E)), 0); near(at(S, 6/E), 2.21); assert turns(S, 6/E) == '+-'
d = x**2 - ln(x); eq(at(d, 1), 1); near(at(d, 2), 3.31); near(at(d, .1), 2.31); eq(at(D(d), 1/sqrt(2)), 0); near(at(d, 1/sqrt(2)), .847, .001); eq(at(d, 1/sqrt(2)), R(1, 2) + ln(2)/2)
eq(expand((exp(x) - 1)**2 + 2), exp(2*x) - 2*exp(x) + 3); near(exp(-1) - 1, -.63); near(exp(-2) - 1 + 2, 1.14)
T = tangent(exp(-x), t); eq(T.subs(x, t + 1), 0); S = (x + 1)**2*exp(-x)/2; eq(T.subs(x, 0)*(t + 1)/2, at(S, t)); eq(D(S), exp(-x)*(x + 1)*(1 - x)/2); near(at(S, 1), .736, .001); eq(at(S, 0), R(1, 2)); near(at(S, 2), .609, .001)
print('exp-log 05-06: ok')
# added examples and the figure of f and ln f
near(2/E + 1, 1.74); prim(-3*ln(5 - x), 3/(5 - x)); prim((exp(x) + 1)**4/4, exp(x)*(exp(x) + 1)**3); prim((x**2*ln(x) - x**2/2)/2, x*ln(x)); eq(I(x*ln(x), 1, E), (E**2 + 1)/4); near((E**2 + 1)/4, 2.10)
eq(D(x*exp(2*x)/2), x*exp(2*x) + exp(2*x)/2); eq(ln((-E**2)**2), 4)
f = (x**2 - 3)*exp(-x); eq(at(f, sqrt(3)), 0); eq(at(f, -sqrt(3)), 0); assert at(f, 0) < 0 and turns(ln(f), 3) == '+-' and N(at(ln(f), 1.7321)) < -9 and N(at(ln(f), -1.7321)) < -6
D2 = (1 - x)*exp(-x); assert at(D2, .5) > 0 and at(D(D2), .5) < 0  # the simulation: f' falls while f still rises
print('exp-log additions: ok')
