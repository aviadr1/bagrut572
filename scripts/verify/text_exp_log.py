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
