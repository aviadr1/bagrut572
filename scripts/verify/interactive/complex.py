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

# ===== 02-gauss-plane
def area(a, b, c): u, v = expand(b - a), expand(c - a); return Abs(im(expand(conjugate(u) * v))) / 2
def d2(a, b): return expand((a - b) * conjugate(a - b))
def rot(p, c, w): return expand(c + w * (p - c))
G = lambda n, lo=None: range(-n if lo is None else lo, n + 1)
# 01-points-and-vectors
eq((-1 + 3*I) - (2 + I), -3 + 2*I); eq((-1 + 3*I) + (2 + I), 1 + 4*I); eq((-1 + 2*I) - (4 - I), -5 + 3*I); eq((-1 + 2*I) + (4 - I), 3 + I)
A, B = -3 - I, 1 + 3*I; eq((A + B) / 2, -1 + I); eq(A + B, -2 + 2*I); eq((B - A) / 2, 2 + 2*I)
A, B, C = -3 + I, 1 - I, 4 + 2*I; roots(B - A - (C - z), [4*I]); eq((A + C) / 2, (1 + 3*I) / 2); eq((B + 4*I) / 2, (1 + 3*I) / 2); eq(A + B + C, 2 + 2*I)
roots((-3 + I + z) / 2 - (1 - 2*I), [5 - 5*I]); eq((-3 + I + 1 - 2*I) / 2, -1 - I / 2); eq((1 - 2*I) - (-3 + I), 4 - 3*I)
A, B, C = 1 + I, 4 + 2*I, 6 + 5*I; roots(B - A - (C - z), [3 + 4*I]); eq(C + B - A, 9 + 6*I); eq(9 + 6*I - A, 8 + 5*I); eq(3 + 4*I - A, 2 + 3*I); eq(C - B, 2 + 3*I)
# 02-distance
assert len(hits(lambda a, b: a*a + b*b == 25 and a*b, G(5), G(5))) == 8 and all(abs(a) + abs(b) != 5 for a, b in hits(lambda a, b: a*a + b*b == 25 and a*b, G(5), G(5)))
eq(Abs((2 - 3*I) - (-4 + 5*I)), 10); eq((2 - 3*I) - (-4 + 5*I), 6 - 8*I); eq((2 - 3*I) + (-4 + 5*I), -2 + 2*I)
A, B, C = 1 + I, 4 + 2*I, -1 + 7*I; assert [d2(A, B), d2(A, C), d2(B, C)] == [10, 40, 50]; eq(area(A, B, C), 10); eq(C - B, -5 + 5*I); eq(C - A, -2 + 6*I)
eq(Abs(expand((3 + 4*I) * (1 + I)**2)), 10); eq((3 + 4*I) * (1 + I)**2, -8 + 6*I); eq((5 - I) - (2 + 3*I), 3 - 4*I); eq(Abs(3 - 4*I), 5)
# 03-conjugate-symmetry
w = -4 + 3*I; eq(-conjugate(w), 4 + 3*I); w = -3 + 2*I; eq(conjugate(w), -3 - 2*I); eq(-w, 3 - 2*I); eq(-conjugate(w), 3 + 2*I)
eq(area(0, X + I*Y, X - I*Y)**2, X**2 * Y**2); assert solve([4*x + 4*y - 36, x - 2*y], [x, y]) == {x: 6, y: 3}
assert [t for t in range(5, 90, 5) if abs(2 * 3 * sin(pi * t / 180) - 3) < 1e-9] == [30]; eq(2 * 45, 90)
assert sorted(hits(lambda a, b: a*a + b*b == 34 and a*b == 15, range(1, 9), range(1, 9))) == [(3, 5), (5, 3)]
# 04-areas
assert set(b for a, b in hits(lambda a, b: area(0, S(4), a + b*I) == 6, G(4), G(4))) == {-3, 3}
eq(area(0, 5 + 2*I, 1 + 4*I), 9); eq(R(5*4 + 1*2, 2), 11)
A, B, C = -2 - I, S(2), -1 + 3*I; eq(area(A, B, C), R(15, 2)); eq(area(0, B, C), 3); eq(R(16 + 1, 2), R(17, 2)); eq(C - A, 1 + 4*I); eq(B - A, 4 + I); eq(area(B, C, A), R(15, 2))
Q = [S(0), 4 + I, 5 + 5*I, 1 + 3*I]; eq(area(*Q[:3]), R(15, 2)); eq(area(Q[0], Q[2], Q[3]), 5); eq(area(Q[0], Q[1], Q[3]), R(11, 2))
shoelace = sum(im(expand(conjugate(Q[j]) * Q[(j + 1) % 4])) for j in range(4)) / 2; eq(shoelace, R(25, 2))
assert solve(im(expand(conjugate((4 + I) - 2) * (8 + X*I - 2))), X) == [3]; assert solve(im(expand(conjugate(4 + I) * (8 + X*I))), X) == [2]
# 05-rotation-by-i
eq(rot(3 + 2*I, 1 + I, I), 3*I); eq(rot(3 + 2*I, 1 + I, -I), 2 - I); eq(I * (3 + 2*I), -2 + 3*I); eq(I * (2 + I), -1 + 2*I); eq(-1 + 2*I - (1 + I), -2 + I)
eq(-I * (4 - 3*I), -3 - 4*I); eq(I * (4 - 3*I), 3 + 4*I)
A, B = -1 - 2*I, 2 - I; eq(rot(B, A, I), -2 + I); eq(rot(B, A, -I), -5*I); eq(B + I * (B - A), 1 + 2*I); eq(d2(-2 + I, 1 + 2*I), 10)
assert solve(re(expand((-1 + X*I - 1) * conjugate(3 + I - 1))), X) == [4]; assert solve(im(expand((-2 + X*I) * conjugate(2 + I))), X) == [-1]
A, B = S(2), 5 + I; eq(rot(B, A, I), 1 + 3*I); eq(rot(B, A, I) + B - A, 4 + 4*I); eq(-1 + 3*I + 3 + I, 2 + 4*I)
# 06-combined
eq(d2(0, 3 + I), 10); eq(I * (z + I*z/2), I*z - z/2); eq((I*z + z/2) - z, I*z - z/2); eq((z + z + I*z) / 2, z + I*z/2); eq((z + I*z + I*z) / 2, I*z + z/2)
eq(25 / d2(0, 1 + I/2), 20); eq(d2(0, 1 + I/2), R(5, 4)); eq((5 / R(3, 2))**2, R(100, 9))
A, B = 3 + I, S(1); eq(rot(A, B, -I), 2 - 2*I); eq(rot(A, B, I), 2*I); eq(-I * (2 + I), 1 - 2*I)
roots(z + I*z - (4 + 2*I), [3 - I]); eq((4 + 2*I) * (1 - I), 6 - 2*I); eq(d2(0, 4 + 2*I), 20); eq(d2(0, 3 - I), 10)
print('ok')
