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

# ===== 03-polar-form
def cis(t, r=1): return r * (cos(pi * R(t) / 180) + I * sin(pi * R(t) / 180))
def arg(w):
    """Exact argument in [0, 360) of a number with a special angle; picked numerically and confirmed exactly by the caller."""
    a = im(expand(w, complex=True)), re(expand(w, complex=True)); import math; return round(math.degrees(math.atan2(float(a[0]), float(a[1]))) % 360, 6) % 360
def same(a, b, what=''): assert abs(complex((a - b).evalf() if hasattr(a - b, 'evalf') else a - b)) < 1e-10, (what, a, b)
s3, s2 = sqrt(3), sqrt(2)
# 01-to-polar
assert arg(-2 + 2*I) == 135 and [arg(w) for w in (2 + 2*s3*I, -2 + 2*s3*I, -2 - 2*s3*I, 2 - 2*s3*I)] == [60, 120, 240, 300]
same(-2*s3 - 2*I, cis(210, 4)); same(-6*I, cis(270, 6)); same(3 - s3*I, cis(330, 2*s3)); eq((2*s3)**2, 12); eq(s3 / 3, 1 / s3)
# 02-to-algebraic
assert [t for t in range(0, 360, 15) if abs(cos(pi*t/180) + R(1, 2)).evalf() < 1e-9 and sin(pi*t/180) < 0] == [240]; same(cis(240), -R(1, 2) - s3/2*I)
same(cis(210, 8), -4*s3 - 4*I); same(cis(135, 6*s2), -6 + 6*I); same(cis(0, 3) + cis(90, 4), 3 + 4*I)
same(cis(60, 4) + cis(180, 4), -2 + 2*s3*I); same(cis(120, 4), -2 + 2*s3*I); same(cis(240, 8), -4 - 4*s3*I); eq(1 - R(64, 289), R(225, 289)); eq(R(15, 17)**2, R(225, 289))
# 03-product-and-quotient
same(cis(40, R(3, 2)) * cis(60, 2), cis(100, 3)); same(cis(70, 4) * cis(50, 3), -6 + 6*s3*I); same(1 + I, cis(45, s2)); assert (25 - 160) % 360 == 225 and 25 + 160 == 185
same(cis(40, 6) / cis(100, 3), 1 - s3*I); same(cis(60, 2), 1 + s3*I); same(cis(50, 2) * cis(310, R(1, 2)), 1); same((1 + s3*I) * (-2 + 2*I), cis(195, 4*s2)); assert arg(1 + s3*I) + arg(-2 + 2*I) == 195
# 04-special-forms
c, s = lambda t: cos(pi*t/180), lambda t: sin(pi*t/180)
same(-cis(35), cis(215)); same(c(70) - I*s(70), cis(290)); same(s(15) + I*c(15), cis(75)); same(-cis(10), cis(190)); same(c(10) - I*s(10), cis(350)); same(s(10) + I*c(10), cis(80)); same(-s(10) + I*c(10), cis(100))
same(-4 * (c(25) - I*s(25)), cis(155, 4)); same(-cis(10, 2) * cis(50, 3), cis(240, 6)); same(cis(240, 6), -cis(60, 6)); same(-(s(35) + I*c(35)), cis(235))
# 05-rotation-by-angle
def equi(a, b, q): L = [abs(complex(v.evalf())) for v in (a - b, b - q, q - a)]; assert max(L) - min(L) < 1e-10, (a, b, q)
O = S(0); equi(O, cis(20, 3), cis(80, 3)); equi(O, cis(20, 3), cis(320, 3)); equi(O, 4*I, -2*s3 + 2*I); equi(O, 4*I, 2*s3 + 2*I); same(4*I*cis(60), -2*s3 + 2*I)
equi(S(-1), S(5), 2 + 3*s3*I); equi(S(-1), S(5), 2 - 3*s3*I); same(cis(60, 6), 3 + 3*s3*I); equi(cis(10, 2), cis(130, 2), cis(250, 2)); equi(S(1), S(3), 2 + s3*I); same(3 * cis(60), R(3, 2) + 3*s3/2*I)
# 06-ratio-and-angle
assert [t for t in range(0, 360, 5) if abs(cos(pi*(t - 25)/180).evalf()) < 1e-9] == [115, 295]
eq((4 + 2*I) * (1 - 3*I), 10 - 10*I); same(1 - I, cis(315, s2)); assert solve(re(expand((X + 4*I) * (2 + 5*I))), X) == [10] and solve(im(expand((X + 4*I) * (2 + 5*I))), X) == [-R(8, 5)]
eq(I * (2 - 5*I), 5 + 2*I); A, B, C = 4 + 2*I, 1 + I, -1 + 7*I; eq(C - B, -2 + 6*I); eq(A - B, 3 + I); eq((-2 + 6*I) * (3 - I), 20*I)
A, B, C = 1 + I, 2 + 3*I, 4 + 7*I; eq((2 + 3*I) * (1 - I), 5 + I); eq(C - A, 3 * (B - A)); eq(B - A, 1 + 2*I)
# 07-inverse-quadrilateral
same(1 / cis(40, 2), cis(320, R(1, 2))); same(1 / (1 + 3*I), (1 - 3*I) / 10); same(1 / (1 - 3*I), (1 + 3*I) / 10)
def quad(w):
    v = [complex(w.evalf())]; v += [1 / v[0], -v[0], -1 / v[0]]; return abs(sum((v[j].conjugate() * v[(j + 1) % 4]).imag for j in range(4))) / 2, v
def sides(v): return [abs(v[j] - v[(j + 1) % 4]) for j in range(4)]
L = sides(quad(cis(45, 2))[1]); assert max(L) - min(L) < 1e-12
v = quad(cis(25))[1]; assert abs(((v[1] - v[0]) * (v[2] - v[1]).conjugate()).real) < 1e-12 and abs(sides(v)[0] - sides(v)[1]) > .1
assert abs(quad(cis(30, 7))[0] - 3**.5) < 1e-12 and abs(quad(cis(30, 100))[0] - 3**.5) < 1e-12 and abs(quad(cis(20, 3))[0] - 1.29) < .005
# 08-combined
def tri(a, b): return abs((complex(a.evalf()).conjugate() * complex(b.evalf())).imag) / 2
assert abs(tri(cis(17, 3), cis(107, 5)) - 7.5) < 1e-12 and abs(tri(cis(35, 4), cis(155, 7)) - 7 * 3**.5) < 1e-12 and abs(abs(complex((cis(25, 3) - cis(85, 8)).evalf())) - 7) < 1e-12
assert [t for t in range(10, 180, 10) if abs(abs(complex((1 + cis(t)).evalf())) - 1) < 1e-12] == [120]; assert abs(abs(complex((1 - cis(60)).evalf())) - 1) < 1e-12
same(1 + cis(100), cis(50, 2*c(50))); same(cis(10) + cis(70), cis(40, s3)); same(1 + cis(240), cis(300)); same(1 + cis(240), 2*c(120)*cis(120)); same(cis(300), R(1, 2) - s3/2*I)
print('ok')
