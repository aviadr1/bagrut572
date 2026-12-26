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

# ===== 04-de-moivre
def dm(b, n, want): same(expand(b)**n, want, (b, n))
sq3 = 3**.5
# 01-theorem
assert [n for n in range(1, 9) if 40*n == 200] == [5]; dm(cis(20, 3), 4, cis(80, 81)); assert 5*130 % 360 == 290
b = s3 + I; same(b, cis(30, 2)); dm(b, 3, 8*I); dm(b, 6, S(-64)); dm(b, -3, -I/8); dm(b, 12, S(4096)); dm(cis(50, 2), -2, cis(260, R(1, 4)))
dm(-cis(15, 2), 3, cis(225, 8)); same(cis(225, 8), -cis(45, 8)); dm(c(15) - I*s(15), 10, -s3/2 - I/2)
# 02-high-powers
assert 1110 - 3*360 == 30; b = -1 - s3*I; same(b, cis(240, 2)); assert 1680 % 360 == 240 and (1680 - 60) / 360 == 4.5; eq(b**7, -64 - 64*s3*I); eq(b**6, 64)
eq((1 - I)**14, 128*I); eq((-2*I)**7, 128*I); b = -s3 + 3*I; same(b, cis(120, 2*s3)); eq(b**5, -144*s3 - 432*I); eq((2*s3)**5, 288*s3); assert 600 % 360 == 240
b = 1 - I; same(b, cis(-45, s2)); eq((2 - 2*I)**6, 512*I); eq((2 - 2*I)**2, -8*I); eq((-8*I)**3, 512*I); eq((1 + I)**12, -64); same(expand((s3 - I)**4), cis(-120, 16)); same(-64 / expand((s3 - I)**4), 2 - 2*s3*I)
# 03-real-or-imaginary
real = lambda t, N=400: [n for n in range(1, N) if n*t % 180 == 0]; imag = lambda t, N=400: [n for n in range(1, N) if n*t % 180 == 90]
assert real(36)[:2] == [5, 10] and real(48)[:3] == [15, 30, 45] and 15*48 == 720 and imag(54)[:3] == [5, 15, 25] and imag(40) == [] and 8*54 == 432 and 9*54 == 486
assert [n for n in range(1, 400) if n*120 % 360 == 180] == [] and len([n for n in range(1, 51) if 60*n % 360 == 0]) == 8 and len([n for n in range(1, 51) if 60*n % 180 == 0]) == 16
# 04-trig-identities
f = lambda t, n: cis(n*t) + cis(-n*t); same(f(60, 1), 1); same(f(120, 1), -1); same(f(60, 4), -1); same(f(135, 1), -s2); same(f(135, 4), -2); same(f(45, 4), -2)
C_, S_ = symbols('C_ S_', real=True); w = expand((C_ + I*S_)**3); eq(im(w), 3*C_**2*S_ - S_**3); eq(expand(3*(1 - S_**2)*S_ - S_**3), 3*S_ - 4*S_**3)
w = expand((C_ + I*S_)**4); eq(re(w), C_**4 - 6*C_**2*S_**2 + S_**4); eq(im(w), 4*C_**3*S_ - 4*C_*S_**3); eq(expand((z + 1/z)**2), z**2 + 2 + 1/z**2); eq(3*R(1, 3) - 4*R(1, 27), R(23, 27)); eq(1 + R(4, 27), R(31, 27))
# 05-combined
assert [(r_, t) for r_ in (.7, .8, .9, 1, 1.1, 1.2, 1.3) for t in range(0, 360, 5) if abs(r_**3 * complex(cis(3*t).evalf()) - r_ * complex(cis(-t).evalf())) < 1e-9] == [(1, 0), (1, 90), (1, 180), (1, 270)]
for w in (-2 + 2*I, 2 + 2*I, -2 - 2*I, 2 - 2*I): eq(w**3 - (-8) * conjugate(w), 0)
for w in (S(2), S(-2), 2*I, -2*I): eq(w**5 * conjugate(w), 64)
b = cis(30, s3); same(b**2, cis(60, 3)); assert abs(abs(complex((b**2 - b).evalf())) - sq3) < 1e-12
b = cis(20) + cis(80); same(b, cis(50, s3)); same(b**3, cis(150, 3*s3)); same(cis(60) + cis(240), 0)

# ===== 05-roots
def zn(n, w, want):
    """The set of all solutions of z^n = w (numeric, from the givens) is `want`."""
    import cmath; w = complex(S(w).evalf()); r_, a_ = abs(w)**(1/n), cmath.phase(w); got = [r_ * cmath.exp(1j * (a_ + 2 * cmath.pi * j) / n) for j in range(n)]; W = [complex(S(v).evalf()) for v in want]
    assert len(W) == n and all(min(abs(g - v) for v in W) < 1e-9 for g in got) and all(min(abs(g - v) for g in got) < 1e-9 for v in W), (n, w)
# 01-nth-roots
zn(3, I, [cis(30), cis(150), cis(270)]); assert 3*90 == 270 and 3*270 == 90 + 720; zn(4, cis(200, 81), [cis(t, 3) for t in (50, 140, 230, 320)]); zn(3, cis(60, 27), [cis(t, 3) for t in (20, 140, 260)])
zn(3, -125, [S(-5), R(5, 2) + 5*s3/2*I, R(5, 2) - 5*s3/2*I]); same(cis(240, 5)**3, 125); zn(5, -1, [cis(t) for t in (36, 108, 180, 252, 324)])
# 02-regular-polygon
import math
def pa(n, r_): P = [(r_*math.cos(2*math.pi*j/n), r_*math.sin(2*math.pi*j/n)) for j in range(n)]; return abs(sum(P[j][0]*P[(j+1) % n][1] - P[(j+1) % n][0]*P[j][1] for j in range(n)))/2, math.dist(P[0], P[1])
near_ = lambda a, b: abs(a - b) < 1e-9
assert [n for n in range(3, 13) if near_(pa(n, 1)[1], 1)] == [6] and near_(pa(4, 1)[1], 2**.5) and near_(pa(8, 2)[0], 8*2**.5) and 2**8 == 256 and near_(pa(3, 2)[1], 2*3**.5)
assert near_(pa(4, 324**.25)[1], 6) and near_(pa(3, 4)[0], 12*3**.5) and near_(pa(3, 4)[1], 4*3**.5) and [(n, h/2) for n in range(3, 13) for h in range(2, 7) if near_(pa(n, h/2)[0], 12)] == [(12, 2)]
zn(3, 8*I, [cis(30, 2), cis(150, 2), cis(270, 2)])
# 03-polygon-to-equation
zn(9, -1, [cis(20 + 40*j) for j in range(9)]); eq((1 - I)**6, 8*I); eq((3*I)**4, 81); eq((3*I)**3, -27*I); eq((3*I)**6, -729); eq((3*I)**8, 6561)
assert [n for n in range(3, 40) if near_(pa(n, 5)[1], 5*2**.5)] == [4] and near_(pa(3, 5)[1], 5*3**.5); eq((2*I)**5, 32*I); assert [n for n in range(3, 25) if n % 4 == 0 and n % 6 == 0] == [12, 24]
# 04-roots-of-unity
assert [m_ for m_ in range(1, 17) if m_ % 8 == 3] == [3, 11] and 20 % 6 == 2 and 33 % 6 == 3 and 42 % 6 == 0; eq(I*(3 + 2*I), -2 + 3*I); eq(I*(-2 + 3*I), -3 - 2*I); eq(I*(-3 - 2*I), 2 - 3*I); eq((3 + 2*I)**2, 5 + 12*I); eq((3 + 2*I)**4, -119 + 120*I)
assert [n for n in range(3, 11) if abs(complex((1 + cis(R(360, n)) + cis(R(720, n))).evalf())) < 1e-9] == [3]; o = cis(120); same(expand((1 - o + o**2)**5), -32*o**2); eq(1 + I - 1 - I + 1, 1)
# 05-sum-and-product
eq(sum(solve((z - 1 - 2*I)**3 - 1, z)), 3 + 6*I); eq(expand(2*(-2)*2*I*(-2*I)), -16)
def sp(n, w, c_=0):
    from sympy import Poly; q = Poly(expand((z - c_)**n - w), z).all_coeffs(); return expand(-q[1]), expand((-1)**n * q[-1])
assert sp(7, 5*I) == (0, 5*I) and sp(6, 5*I)[1] == -5*I and expand(sp(7, 5, I)[0] - 7*I) == 0 and sp(6, 1, 2)[0] - 3 == 9 and sp(4, -7, -1)[0] == -4 and sp(4, -7 + I)[0] == 0
# 06-combined
for w in (S(0), S(-1), cis(60), cis(300)): same(expand(w**2), -conjugate(w))
roots((z + I)**4 - (z - I)**4, [0, 1, -1]); eq((1 + I)*(1 + I), 2*I); roots(z + I - I*(z - I), [1]); roots(z + I + I*(z - I), [-1]); assert solve((z**4 - 1)/(z**2 + 1), z) == [-1, 1]
assert len(set(solve(z**6 - 8*z**3, z))) == 4
for j in range(10): same(expand(cis(36*j, 2)**7), 16*conjugate(cis(36*j, 2))**3)

# ===== 06-equations
# 01-complex-quadratic
hit = [(a, b) for a in range(3) for b in range(-2, 3) if expand((1 + I)**2 - (a + b*I)**2 - (3 - 2*I)) == 0]; assert hit == [(1, 2)]; roots(z**2 - 2*(1 + I)*z + 3 - 2*I, [2 + 3*I, -I])
roots(z**2 - 6*z + 34, [3 + 5*I, 3 - 5*I]); roots(z**2 - 2*I*z + 8, [4*I, -2*I]); eq((4 + I)**2 - 4*(5 - I), -5 + 12*I); eq((2 + 3*I)**2, -5 + 12*I)
for w in (3 + 2*I, 1 - I): eq(w**2 - (4 + I)*w + 5 - I, 0)
roots(z**2 - 2*I*z - 5, [2 + I, -2 + I]); eq((I + sqrt(6))*(I - sqrt(6)), -7); roots(z**2 + 4*z + 29, [-2 + 5*I, -2 - 5*I]); roots(z**2 - 7*z + 10, [2, 5]); roots(z**2 - I*z + 6, [3*I, -2*I]); roots(I*z**2 - 4*z - 3*I, [-I, -3*I])
# 02-conjugate-equations
cj = lambda w: conjugate(w)
eq(conj_eq(lambda w: w + 2*cj(w), 6 - 2*I), 2 + 2*I); eq(conj_eq(lambda w: w + 2*cj(w), 9 + 4*I), 3 - 4*I); eq(conj_eq(lambda w: 2*w + cj(w), 3 + 5*I), 1 + 5*I)
def allc(f_, want):
    e = expand(f_(X + I*Y)); s_ = solve([re(e), im(e)], [X, Y], dict=True); g = {simplify(q[X] + I*q[Y]) for q in s_ if q[X].is_real and q[Y].is_real}; assert g == {simplify(expand(S(w))) for w in want}, g
allc(lambda w: w*cj(w) - 3*w - 4 + 6*I, [2*I, 3 + 2*I]); allc(lambda w: w**2 + 6*cj(w) + 5, [-1, -5, 3 + 4*s2*I, 3 - 4*s2*I]); allc(lambda w: w*cj(w) + 2*I*w - 12 - 6*I, [3 + 3*I, 3 - I])
assert len(solve(X**2 + 1 - X - 6, X)) == 2; assert solve(X**2 - X - 5, X)[0].is_real
# 03-modulus-equations
ab = lambda w: abs(complex(S(w).evalf()))
assert hits(lambda a, b: near_(a + math.hypot(a, b), 2) and b == 4, range(-4, 5), range(6)) == [(-3, 4)] and 5 + ab(5 + 12*I) == 18 and -3 - ab(-3 + 4*I) == -8
for w in (S(0), S(3), S(-3), 3*I, -3*I): eq(w**3, 9*conjugate(w))
b = cis(45, 2); same(expand(b**2) * 2, 8*I); same(b, s2 + s2*I); eq((3 + 4*I)*5, 15 + 20*I)
# 04-substitution
roots(z**4 + 5*z**2 - 36, [2, -2, 3*I, -3*I]); roots(z**8 - 17*z**4 + 16, [1, -1, I, -I, 2, -2, 2*I, -2*I]); roots(z**2 + 26*z - 27, [1, -27]); zn(3, -27, [cis(60, 3), S(-3), cis(300, 3)])
roots(z**4 - 6*z**2 - 16, [2*s2, -2*s2, s2*I, -s2*I]); roots(z**2 + 3*z - 4, [1, -4]); roots(z**5 + z**3 - 12*z, [0, s3, -s3, 2*I, -2*I]); roots((z**2 + 4*z)**2 + 13*(z**2 + 4*z) + 40, [-2 + I, -2 - I, -2 + 2*I, -2 - 2*I])
# 05-conjugate-roots
assert hits(lambda a, b: b == -2 and im(expand((1 + 2*I)*(a + b*I))) == 0, range(-3, 4), range(-3, 4)) == [(1, -2)]; eq(expand((z**2 - 6*z + 10)*(z - 2)), z**3 - 8*z**2 + 22*z - 20); eq((3 - I)**3 - 8*(3 - I)**2 + 22*(3 - I) - 20, 0)
roots(z**2 - 3*I*z - 2, [2*I, I]); roots(z**4 - 2*z**3 + 6*z**2 - 8*z + 8, [2*I, -2*I, 1 + I, 1 - I])
for w, q in ((5*I, z**2 + 25), (4 + 3*I, z**2 - 8*z + 25), (-4 + 3*I, z**2 + 8*z + 25), (3 - 4*I, z**2 - 6*z + 25)): roots(q, [w, conjugate(w)])
# 06-combined
roots(1 + z + z**2 + z**3, [I, -1, -I]); v = solve(sum(z**j for j in range(6)), z); assert len(v) == 5 and simplify(sum(v)) == -1; roots(1 - z + z**2 - z**3, [1, I, -I])
roots(z**2 - 2*k*z + 2*k**2, [k + k*I, k - k*I]); eq((1 + I)**2 / 2, I); assert near_(tri(3*s2*(1 + I), 3*s2*(1 - I)), 18); roots(z**2 + 4*z + 16, [-2 + 2*s3*I, -2 - 2*s3*I]); same(cis(120, 4), -2 + 2*s3*I); roots(z**2 - 6*z + 25, [3 + 4*I, 3 - 4*I])

# ===== 07-loci
ab = lambda w: abs(complex(S(w).evalf())); grid = lambda f_, xs, ys: [(a, b) for a in xs for b in ys if f_(complex(a, b))]
def on_circle(cond, c_, r_, n=48):
    """Every point of the circle c_, r_ satisfies cond (a function that should be 0), and nearby points do not."""
    import cmath; c_ = complex(S(c_).evalf()); r_ = float(r_)
    for j in range(n):
        u = cmath.exp(2j*cmath.pi*(j + .3)/n); assert abs(cond(c_ + r_*u)) < 1e-9 and abs(cond(c_ + 1.01*r_*u)) > 1e-6
# 01-circle
assert set(grid(lambda w: near_(abs(w + 2 - 1j), 3), range(-5, 6), range(-4, 5))) == {(1, 1), (-5, 1), (-2, 4), (-2, -2)}
on_circle(lambda w: abs(3*w - 6 + 9j) - 12, 2 - 3*I, 4); on_circle(lambda w: abs(w - 4 + 5j) - 2, 4 - 5*I, 2); on_circle(lambda w: abs(2*w - 8) - 6, 4, 3); on_circle(lambda w: abs(w)**2 - 6*w.real - 7, 3, 4); on_circle(lambda w: abs(1j*w - 2) - 3, -2*I, 3); assert ab(5 - 12*I) == 13
# 02-perpendicular-bisector
eq_ = lambda w, a, b: near_(abs(w - a), abs(w - b))
for a in range(-9, 9): assert eq_(complex(a, 2 - 2*a), -1 - 1j, 3 + 1j) and eq_(complex(a, a), 5, 5j) and eq_(complex(a, -3*a - 8), 2j, -6)
assert eq_(3 + 1j, 0, 6) and eq_(3 + 1j, 0, 2 + 4j) and near_(abs(3 + 1j), 10**.5) and eq_(-8j, 2j, -6) and eq_(2, -1 + 2j, 4 + 3j) and near_(abs(2 + 1 - 2j), 13**.5) and abs(-1) < abs(-1 - 6) and abs(2) < abs(2 + 6)
# 03-lines-and-rays
A_ = lambda w: round(math.degrees(math.atan2(w.imag, w.real)) % 360, 6)
assert set(grid(lambda w: w != 1 + 1j and A_(w - 1 - 1j) == 135, range(-4, 5), range(-3, 4))) == {(0, 2), (-1, 3)}
eq(re(expand((2 + I)*(X + Y*I))), 2*X - Y); eq((2 + I)*(-4*I), 4 - 8*I); assert A_(-3 - 3j) == 225 and A_(complex(6, 2*3**.5)) == 30 and A_(complex(1, 3**.5)) == 60 and A_(complex(-1, 3**.5)) == 120
# 04-apollonius-circle
on_circle(lambda w: abs(w - 5) - 2*abs(w + 1), -3, 4); assert set(grid(lambda w: near_(abs(w - 5), 2*abs(w + 1)), range(-7, 6), range(0, 7))) == {(1, 0), (-7, 0), (-3, 4)}
on_circle(lambda w: abs(w - 5) - 3*abs(w + 1), R(1, 2)/2 - 2, R(9, 4)); on_circle(lambda w: abs(w - 9) - 2*abs(w), -3, 6); on_circle(lambda w: abs(w - 4j) - 3*abs(w), -I/2, R(3, 2)); on_circle(lambda w: abs(w) - 2*abs(w - 6), 8, 4)
on_circle(lambda w: w.real**2 + (w.imag - 4)**2 - 3*abs(w)**2, -2*I, 12**.5)
# 05-conics
assert set(grid(lambda w: near_(abs(w - 4) + abs(w + 4), 10), range(-5, 6), range(0, 5))) == {(5, 0), (-5, 0), (0, 3)}
for j in range(1, 40):
    t = j / 7; C, Z = math.cos(t), math.sin(t); H, K = math.cosh(t/3), math.sinh(t/3)
    assert near_(abs(complex(5*C, 3*Z) - 4) + abs(complex(5*C, 3*Z) + 4), 10) and near_(abs(complex(4 + 5*C, 4*Z) - 1) + abs(complex(4 + 5*C, 4*Z) - 7), 10) and near_(abs(complex(8*C, 10*Z) - 6j) + abs(complex(8*C, 10*Z) + 6j), 20)
    assert abs(abs(abs(complex(5*H, 12*K) - 13) - abs(complex(5*H, 12*K) + 13)) - 10) < 1e-8 and abs(abs(complex(t*t/12, t) - 3) - (t*t/12 + 3)) < 1e-9
assert abs(3 + 6j - 3) == 6
# 06-extreme-modulus
pt = lambda c_, r_, t: c_ + r_*complex(math.cos(math.radians(t)), math.sin(math.radians(t)))
assert min(range(0, 360, 5), key=lambda t: abs(pt(4 + 4j, 2, t))) == 225 and max(range(0, 360, 5), key=lambda t: abs(pt(4 + 4j, 2, t))) == 45 and abs(4*2**.5 - 2 - 3.66) < .005
ext = lambda c_, r_, w=0: tuple(round(g(abs(pt(c_, r_, t/50) - w) for t in range(18000)), 4) for g in (min, max))
assert ext(5 - 12j, 4) == (9, 17) and ext(2, 1, -2 + 3j) == (4, 6) and ext(2j, 6) == (4, 8) and ext(8 + 6j, 5) == (5, 15) and ext(3 - 4j, 5)[0] < .001 and abs(3 - 4j) == 5 and ext(3, 4)[0] == 1 and ext(5, 3)[0] == 2 and abs(4 + 3j - 8 - 6j) == 5
assert min(range(0, 360, 10), key=lambda t: A_(pt(4j, 2, t))) == 330 and max(range(0, 360, 10), key=lambda t: A_(pt(4j, 2, t))) == 210 and abs(pt(4j, 2, 330) - complex(3**.5, 3)) < 1e-12 and near_(A_(complex(3**.5, 3)), 60)
# 07-combined
for t in range(0, 360, 7): u = pt(0, 1, t); assert near_(abs(2j*u - 1 + 1j + 1 - 1j), 2) and near_(abs(1j*(2 + u) - 2j), 1) and near_(abs(1/(3 + u) - 3/8), 1/8) and (t % 180 == 0 or near_(((2*u + 2)/(2*u - 2)).real, 0))
for u, w in ((1, -1 + 3j), (1j, -3 + 1j), (-1, -1 - 1j)): assert 2j*u - 1 + 1j == w
hit = [(a, b, q_) for a in range(-3, 4) for b in range(-3, 4) for q_ in range(1, 5) if all(near_(abs(w - complex(a, b)), q_) for w in (-1 + 3j, -3 + 1j, -1 - 1j))]; assert hit == [(-1, 1, 2)]
eq(re(expand((X + I*Y + 2)*(X - I*Y - 2))), X**2 + Y**2 - 4); eq(im(expand((X + I*Y + 2)*(X - I*Y - 2))), -4*Y)
def meet(c_, r_): return len([1 for s_ in solve([X**2 + Y**2 - 4, (X - c_)**2 + Y**2 - r_**2], [X, Y]) if all(v.is_real for v in s_)])
assert [meet(5, 3), meet(5, 1), meet(3, 2)] == [1, 0, 2]
print('ok')
