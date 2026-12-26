"""Independent check of the numbers in src/data/interactive/complex/**. Recomputes from the givens."""
from sympy import I, Rational as R, symbols, solve, expand, conjugate, simplify, sqrt, Abs, re, im, cos, sin, pi, solveset, S
from itertools import product
x, y, z, k, m = symbols('x y z k m'); X, Y = symbols('X Y', real=True)
def eq(got, want, what=''): assert simplify(expand(got) - want, rational=True) == 0, f'{what}: {got} != {want}'
def roots(expr, want, v=z): assert {simplify(expand(s)) for s in solve(expr, v)} == {simplify(w) for w in want}, (expr, solve(expr, v))
def conj_eq(left, right):
    """Solves an equation with z and its conjugate from the real and imaginary parts."""
    e = expand(left(X + I * Y) - right); s = solve([re(e), im(e)], [X, Y], dict=True); assert len(s) == 1; return s[0][X] + I * s[0][Y]
def hits(goal, *ranges): return [p for p in product(*ranges) if goal(*p)]

# ===== 01-algebraic-form
# 01-powers-of-i
eq(I**7, -I); eq(I**11, -I); eq(I**3, -I); eq(I**4, 1); eq(I**5, I); eq(I**45, I); assert divmod(45, 4) == (11, 1)
eq(I**62, -1); eq(I**175, -I); eq(I**300, 1); eq(I**1009, I); assert [n % 4 for n in (62, 175, 300, 1009)] == [2, 3, 0, 1]
eq(I**-5, -I); eq(I**-1, -I); assert [n for n in range(1, 9) if I**n == I**-5] == [3, 7]
eq(sqrt(-16) * sqrt(-25), -20); eq(sum(I**n for n in range(1, 22)), I); eq(sum(I**n for n in range(1, 21)), 0); eq(I**2030, -1)
# 02-add-multiply
eq((1 + 3*I) - (-2 + I), 3 + 2*I); eq((2 + 5*I) * (3 + I), 1 + 17*I); eq(I * (3 + 2*I), -2 + 3*I); eq((4 - I) * (2 + 3*I), 11 + 10*I)
eq((8 + 12*x - 2*x - 3*x**2).subs(x**2, 1).subs(x, I), 5 + 10*I, 'i^2=1'); eq(4*2 + (-1)*3*I, 8 - 3*I, 'part by part')
eq((1 + 3*I)**2, -8 + 6*I); eq((3 + I)**2, 8 + 6*I); eq((3 + I)**4, 28 + 96*I)
z1 = 1 + 3*I; eq(z1**2 - 2*z1, -10); eq(-8 + 6*I - 2 + 6*I, -10 + 12*I); eq(-8 + 6*I + 2*z1, -6 + 12*I); eq(10 + 6*I - 2*z1, 8)
eq((5 - 2*I) * (1 - 4*I), -3 - 22*I); eq((5 - 2*I) * (1 - 4*I) - (2 - 3*I), -5 - 19*I); eq(-3 - 22*I - 2 - 3*I, -5 - 25*I)
# 03-division
assert set(hits(lambda a, b: (a or b) and im(expand((3 + 2*I) * (a + b*I))) == 0, range(-4, 5), range(-3, 4))) == {(3, -2), (-3, 2)}
eq((3 + 2*I) * (3 - 2*I), 13); eq((3 + 2*I) * (-3 + 2*I), -13); eq((3 + 2*I)**2, 5 + 12*I)
roots((3 + 2*I) * z - (11 - 10*I), [1 - 4*I]); eq((11 - 10*I) * (3 - 2*I), 13 - 52*I); eq(33 - 22*I - 30*I + 20, 53 - 52*I); eq(R(52, 13), 4)
roots(I * z - (1 + 3*I), [3 - I]); eq(1 / I, -I); eq(I * (1 + 3*I), -3 + I)
roots((2 - I) * z - 3*I - (4 - 10*I), [3 - 2*I]); eq((4 - 7*I) * (2 + I), 15 - 10*I)
eq((5 + I) * (2 + 3*I), 7 + 17*I); roots((2 - 3*I) * z - (5 + I), [R(7, 13) + R(17, 13) * I])
roots(10 - (3 + I) * (z - 1), [4 - I]); eq((3 + I) * (3 - I), 10); eq(10 * (3 + I) + 1, 31 + 10*I)
# 04-equate-parts
assert solve([2*x - 1 - 3, 3 - y - 2], [x, y]) == {x: 2, y: 1}
eq(conj_eq(lambda w: w + 2*I * conjugate(w), 1 + 5*I), 3 - I); eq(2*I * (3 + I), -2 + 6*I)
assert solve([x - 2*y - 1, 2*x + y - 5], [x, y]) == {x: R(11, 5), y: R(3, 5)}
roots(k**2 + k - 6, [2, -3], k); assert [j**2 + j - 6 for j in range(-4, 4)] == [6, 0, -4, -6, -6, -4, 0, 6]; eq(-3 - 2, -5)
eq((m + 4*I) * (1 - I), (m + 4) + (4 - m) * I); eq((4 + 4*I) * (1 - I), 8); eq((-4 + 4*I) * (1 - I), 8*I)
eq(conj_eq(lambda w: w - 3 * conjugate(w), -8 + 4*I), 4 + I); roots(-2*z - (-8 + 4*I), [4 - 2*I])
# 05-square-root
roots(z**2 - (-3 + 4*I), [1 + 2*I, -1 - 2*I]); eq((1 - 2*I)**2, -3 - 4*I); eq((-1 + 2*I)**2, -3 - 4*I)
assert set(hits(lambda a, b: a*a - b*b == -3 and a*b == 2, range(-2, 3), range(-2, 3))) == {(1, 2), (-1, -2)}
roots(z**2 - (16 + 30*I), [5 + 3*I, -5 - 3*I]); eq((5 - 3*I)**2, 16 - 30*I); assert 16**2 + 30**2 == 1156 == 34**2 and (16 + 34) / 2 == 25 and (34 - 16) / 2 == 9
roots(z**2 - (12 - 16*I), [4 - 2*I, -4 + 2*I]); assert 144 + 256 == 20**2 and 20 + 12 == 32 and 20 - 12 == 8
roots(z**2 + 18*I, [3 - 3*I, -3 + 3*I]); eq((3 + 3*I)**2, 18*I)
roots((z - 2*I)**2 - (-32 + 24*I), [2 + 8*I, -2 - 4*I]); assert 1024 + 576 == 40**2 and 40 - 32 == 8 and 40 + 32 == 72
eq(((2 + 8*I) + (-2 - 4*I)) / 2, 2*I, 'midpoint')
# 06-combined
sol = [s for s in solve([X**2 + Y**2 - 34, 2*X + 6], [X, Y]) if s[1] > 0]; assert sol == [(-3, 5)]
z2 = 1 - 2*I; eq(Abs(z2)**2, 5); eq(z2**2, -3 - 4*I); eq(z2 + conjugate(z2), 2); eq(z2 - conjugate(z2), -4*I)
for t in (0, 20, 50, 130, 200, 333): u = complex(cos(pi * t / 180) + I * sin(pi * t / 180)); assert abs((u / (1 + u * u)).imag) < 1e-9 and abs(1 / u - u.conjugate()) < 1e-12
eq(R(1, 1 + 1), R(1, 2)); eq((3 - I)**2, 8 - 6*I); eq((3 - I) / (3 + I) * 1, R(4, 5) - R(3, 5) * I); eq(R(4, 5)**2 + R(3, 5)**2, 1)
roots(z**2 / I - (-24 - 7*I), [4 - 3*I, -4 + 3*I]); eq(I * (-24 - 7*I), 7 - 24*I); eq((-24 - 7*I) / I, -7 + 24*I); eq((3 + 4*I)**2, -7 + 24*I)
print('ok')
