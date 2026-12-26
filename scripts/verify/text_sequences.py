"""Numbers quoted in the lesson text of sequences. uv run --with sympy python scripts/verify/text_sequences.py"""
import sympy as sp
R = sp.Rational
x, q, n, t = sp.symbols('x q n t')
geo = lambda a, r, k: [a * r**i for i in range(k)]
def eq(a, b, what=''): assert sp.simplify(sp.sympify(a) - sp.sympify(b)) == 0, (a, b, what)
def lst(a, b): assert [sp.nsimplify(v) for v in a] == [sp.nsimplify(v) for v in b], (a, b)

# 01-basics/01
lst(geo(4, 3, 4), [4, 12, 36, 108]); lst([12 - 4, 36 - 12, 108 - 36], [8, 24, 72])
eq(R(28, 20), R(392, 280)); lst(geo(8, R(-1, 2), 4), [8, -4, 2, -1])
# 02
lst(geo(3, 2, 7), [3, 6, 12, 24, 48, 96, 192]); assert len(str(3 * 2**99)) == 31
eq(geo(5, -2, 7)[5], -160); eq(geo(5, -2, 7)[6], 320); eq(3 * 2**9, 1536); eq(48 * 32, 1536); eq(geo(3, 2, 9)[8], 768)
# 03
lst(geo(3, 2, 6), [3, 6, 12, 24, 48, 96]); lst(geo(-162, R(-1, 3), 5), [-162, 54, -18, 6, -2]); lst(geo(2, 3, 4), [2, 6, 18, 54]); lst(geo(-2, -3, 4), [-2, 6, -18, 54]); eq(20 * R(1, 2)**3, R(5, 2))
# 04
s = geo(4, 2, 4); assert (s[0] + s[2], s[1] + s[3]) == (20, 40); s = geo(1, 2, 4); assert (s[0] + s[2], s[1] + s[3]) == (5, 10)
s = geo(3, 3, 3); assert (s[1] - s[0], s[2] - s[0], s[2] - s[1]) == (6, 24, 18)
assert set(sp.solve(6 / q + 6 + 6 * q - 26, q)) == {3, R(1, 3)}
# 05
assert set(sp.solve(x**2 - 36, x)) == {6, -6}; eq(R(-6, 4), R(9, -6)); assert sp.solve((x + 6)**2 - x * (x + 18), x) == [6]; assert set(sp.solve(4 * x**2 - x**3, x)) == {0, 4}
# 06
f = lambda k: 2**k + (k - 1) * (k - 2) * (k - 3); lst([f(k) for k in range(1, 5)], [2, 4, 8, 22])
g = lambda k: R((k + 1) * 2**(k + 1), k * 2**k); lst([g(1), g(2), g(100)], [4, 3, R(202, 100)])
h = lambda k: 5 * R(3)**(2 * k - 1); lst([h(k) for k in (1, 2)], [15, 135]); assert all(h(k + 1) / h(k) == 9 and h(k) == 15 * 9**(k - 1) for k in range(1, 20))
# 07
s = geo(2, 3, 3); assert s[0] * s[2] == 36 and s[0] + s[2] == 20; assert [s[0] * 3, s[1] * 9] == [6, 54]
s = geo(R(16), R(1, 2), 14); assert sum(s[:3]) == 28 and s[0] * s[1] * s[2] == 512 and s[10] == R(1, 64) and next(i + 1 for i, v in enumerate(s) if v < R(1, 100)) == 12 and s[11] == R(1, 128)
# complex/04-de-moivre, units 1 and 2
I, s3 = sp.I, sp.sqrt(3); cis = lambda d: sp.cos(sp.pi * d / 180) + I * sp.sin(sp.pi * d / 180)
c = lambda a, b: abs(complex(sp.N(a) - sp.N(b))) < 1e-12 or (_ for _ in ()).throw(AssertionError((a, b)))
c((2 * cis(40))**3, 8 * cis(120)); c((1 + s3 * I)**2, -2 + 2 * s3 * I); c((1 + s3 * I)**3, -8); c((3 * cis(70))**-3, cis(150) / 27); c((cis(-20))**6, -R(1, 2) - s3 / 2 * I)
c((1 + I)**20, -1024); c((-s3 + I)**-5, s3 / 64 - I / 64); c((1 + s3 * I)**6 / (1 - I)**8, 4); c((1 - I)**2, -2 * I); c(sp.sqrt(2)**7, 8 * sp.sqrt(2))
print('sequences 01, de Moivre 1-2: ok')
