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
# 02-finite-sum
S = lambda a, r, k: sum(geo(sp.nsimplify(a), sp.nsimplify(r), k))
assert (S(1, 2, 4), S(1, 2, 5), S(1, 3, 4), S(3, 2, 10), S(1, -3, 6), S(64, R(1, 2), 6)) == (15, 31, 40, 3069, -182, 126); assert 3 * 2**9 == 1536
assert S(5, 2, 9) == 2555 and next(k for k in range(1, 50) if S(5, 2, k) > 10**6) == 18 and 2**17 == 131072 and 2**18 == 262144
assert geo(2, 3, 7)[-1] == 1458 and S(2, 3, 7) == 2186 and (1458 * 3 - 2) / 2 == 2186
assert S(64, R(1, 2), 7) == 127 and S(64, R(1, 2), 8) == R(255, 2)
assert sum(geo(1, 2, 8)[4:]) == 240 and sum(geo(1, 2, 12)[4:]) == 4080 and S(1, 2, 12) == 4095 and sum(geo(3, 2, 10)[-4:]) == 2880 and S(3, 2, 6) == 189 and geo(3, 2, 7)[6] == 192
assert S(2, 3, 3) == 26 and geo(2, 3, 7)[4:] == [162, 486, 1458] and sum(geo(2, 3, 7)[4:]) == 2106
assert (S(1, 2, 3), S(1, 2, 6)) == (7, 63); assert (S(-3, -2, 2), S(-3, -2, 4)) == (3, 15) == (S(1, 2, 2), S(1, 2, 4)); assert S(2, -4, 3) == 26
terms = lambda F, k: [F(1)] + [F(j) - F(j - 1) for j in range(2, k + 1)]
assert terms(lambda k: 4 * 3**k - 4, 4) == [8, 24, 72, 216]; assert terms(lambda k: 4 * 3**k - 1, 3) == [11, 24, 72]; assert terms(lambda k: 5 * 2**k - 5, 3) == [5, 10, 20]; assert terms(lambda k: 5 * 2**k + 1, 3) == [11, 10, 20]
w = geo(R(2), R(3, 2), 8); assert all(sum(w[:k]) == 3 * w[k - 1] - 4 for k in range(1, 9))
assert (S(2, 3, 2), S(2, 3, 4), S(2, 3, 8), S(2, 3, 3), sum(geo(2, 3, 8)[3:])) == (8, 80, 6560, 26, 6534); assert next(k for k in range(1, 50) if S(2, 3, k) > 50000) == 10
bal, hist = 0.0, []
for _ in range(24): bal = (bal + 500) * 1.005; hist.append(bal)
assert abs(hist[11] - 6198.6) < .05 and round(hist[18]) == 9990 and hist[19] >= 10000
import math; assert abs(math.log(1.0995) / math.log(1.005) - 19.02) < .01
# 03-infinite-sum
INF = lambda a, r: (sp.nsimplify(a) / (1 - sp.nsimplify(r))) if abs(sp.nsimplify(r)) < 1 else 1 / 0
run = lambda t: [sum(t[:k + 1]) for k in range(len(t))]
near = lambda v, w, e=.005: abs(float(v) - w) < e or (_ for _ in ()).throw(AssertionError((float(v), w)))
near(.5**10, .00098, 1e-5); near(.5**100 * 1e31, 8, .2); near(.9**10, .35); near(.9**100, .000027, 1e-6); near(1.1**10, 2.59); near(1.1**100, 13781, .5); assert .9**7 < .5
assert run(geo(9, R(-1, 3), 3)) == [9, 6, 7]; assert run(geo(1, -2, 4)) == [1, -1, 3, -5]; assert run(geo(8, R(1, 2), 5)) == [8, 12, 14, 15, R(31, 2)]; near(run(geo(9, R(1, 3), 4))[3], 13.33)
assert INF(9, R(1, 3)) == R(27, 2) and INF(8, R(1, 2)) == 16 and INF(9, R(-1, 3)) == R(27, 4) and INF(R(36, 100), R(1, 100)) == R(4, 11) and INF(R(9, 10), R(1, 10)) == 1
for r, v in ((.1, 11.1), (.9, 100), (.99, 1000), (-.5, 6.67)): near(INF(10, r), v, .05)
assert INF(12, R(1, 4)) == 16 and sp.solve(16 * (1 - q) * q - 4, q) == [R(1, 2)] and len(sp.solve(16 * (1 - q) * q - 3, q)) == 2 and all(abs(v) < 1 for v in sp.solve(16 * (1 - q) * q - 3, q))
assert INF(6, R(1, 2)) == 12 and INF(36, R(1, 4)) == 48; assert set(sp.solve(9 * (1 - q) * q + 4, q)) == {R(4, 3), R(-1, 3)}; assert INF(12, R(-1, 3)) == 9 and 12 * R(-1, 3) == -4; near(run(geo(12, R(-1, 3), 3))[2], 9.33)
assert INF(1, R(1, 2)) == 2; assert INF(12, R(1, 4)) - 12 == 4; assert next(k for k in range(1, 40) if R(16, 2**k) < R(1, 100)) == 11
SX = lambda v: INF(1, (sp.nsimplify(v) - 1) / 2); assert SX(R(5, 2)) == 4 and sp.solve(2 / (3 - x) - R(1, 4), x) == [-5]; assert run(geo(1, -3, 3)) == [1, -2, 7]; assert INF(1, R(2, 4)) == 2
P4 = 32 / (1 - 1 / sp.sqrt(2)); eq(P4, 64 + 32 * sp.sqrt(2)); near(P4, 109.25); near(32 / 2**.5, 22.6, .05); assert INF(64, R(1, 2)) == 128
assert INF(8, R(1, 2)) == 16 == INF(24, R(-1, 2)) and INF(64, R(1, 4)) == R(256, 3)
# 04-recursion-and-subsequences
u = geo(1, 3, 6); assert sum(u[::2]) == 91 and sum(u[1::2]) == 273; u = geo(2, 3, 8); assert sum(u[::2]) == 1640 and sum(u[1::2]) == 4920 and sum(u) == 6560
assert INF(24, R(1, 3)) == 36 and INF(8, R(1, 9)) == 9; u = geo(1, 2, 5); assert (sum(u[::2]), sum(u[1::2])) == (21, 10)
assert sum(R(1, v) for v in geo(1, 2, 6)) == R(63, 32) and sum(geo(2, -3, 5)) == 122 and INF(6, R(1, 2)) == 12 and INF(6, R(-1, 2)) == 4
def rec(a, f, k):
    out = [sp.nsimplify(a)]
    while len(out) < k: out.append(f(out[-1]))
    return out
u = rec(1, lambda a: 3 * a + 4, 6); assert u[:4] == [1, 7, 25, 79] and [v + 2 for v in u] == geo(3, 3, 6)
u = rec(5, lambda a: 2 * a - 3, 10); assert u == [2**k + 3 for k in range(1, 11)] and sum(u) == 2076; u = rec(1, lambda a: a / (a + 2), 8); assert u == [R(1, 2**k - 1) for k in range(1, 9)]
debt = rec(1000, lambda a: R(11, 10) * a - 150, 14); assert debt[1] == 950 and all(debt[k - 1] == 1500 - 500 * R(11, 10)**(k - 1) for k in range(1, 15)) and debt[11] > 0 > debt[12]; near(debt[11], 73, .6); near(debt[11] * R(11, 10), 81, .6); near(math.log(3) / math.log(1.1), 11.53)
u = [R(1)]
for k in range(1, 10): u.append(3 * 4**k / u[-1])
assert u[:5] == [1, 12, 4, 48, 16] and sum(u) == 4433 and sum(u[::2]) == 341
print('sequences, de Moivre 1-2: ok')
