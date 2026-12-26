"""Independent check of the numbers in src/data/interactive/sequences/**. Recomputes from the givens."""
from sympy import Rational as R, symbols, solve, real_roots, Poly, simplify, sqrt
q, x, n = symbols('q x n')
def real(expr): return sorted(set(real_roots(Poly(expr, q))))
def geo(a, r, k): return [a * r**i for i in range(k)]
def eq(got, want, what):
    assert simplify(got - want) == 0 if not isinstance(got, list) else got == want, f'{what}: {got} != {want}'

# --- 01-basics/03-two-terms
assert real(18 * q**3 - 486) == [3]
eq(R(18, 9), 2, 'a1'); eq(geo(2, 3, 6), [2, 6, 18, 54, 162, 486], 'sequence'); eq(R(18, 27), R(2, 3), 'wrong a1'); eq(18 * 9, 162, 'wrong a1'); eq(486 - 18, 468, 'difference'); eq(18 - 2 * 3, 12, 'subtracted')
assert real(10 * q**2 - 40) == [-2, 2]; eq(geo(-5, -2, 4), [-5, 10, -20, 40], 'negative'); eq(geo(5, 2, 4)[1::2], [10, 40], 'positive')
assert [real(q**3 - 8), real(q**2 - 16), real(q**3 + 8), real(q**4 - 16)] == [[2], [-4, 4], [-2], [-2, 2]]
assert real(12 * q**2 - 48) == [-2, 2]; eq(geo(3, 2, 5), [3, 6, 12, 24, 48], 'ordered')
assert real(5 * q**4 - 80) == [-2, 2]
for r in (2, -2): s = geo(R(5) / r, r, 6); assert s[1] == 5 and s[5] == 80
print('ok')

# --- 01-basics/01-find-ratio
eq(geo(2, 3, 4), [2, 6, 18, 54], 'next'); eq(geo(4, R(3, 2), 3), [4, 6, 9], 'q=1.5'); assert R(9, 4) == R(225, 100)
assert R(30, 12) == R(75, 30) == R(5, 2) and 12 * R(2, 5) == R(24, 5)
assert R(-10, 20) == R(5, -10) == R(-1, 2) and 5 * R(-1, 2) == R(-5, 2)
assert (R(10, 50), R(-6, 3), R(-6, -2), R(72, 36), 36 * 3) == (R(1, 5), -2, 3, 2, 108)
assert R(36, 48) == R(27, 36) == R(3, 4) and 27 * R(3, 4) == R(81, 4) and 27 / R(3, 4) == 36
# --- 01-basics/02-general-term
s = geo(6, 2, 10); assert s[2] == 24 and s[1] == 12 and s[7] == 768 and s[6] == 384 and 6 * 2**8 == 1536 and 6 * 2 * 7 == 84
assert geo(5, 2, 7)[-1] == 320 and geo(5, 2, 3)[2] == 20
s = geo(2, 3, 9); assert [i + 1 for i, v in enumerate(s) if v > 1000][0] == 7 and s[5] == 486 and s[6] == 1458
assert geo(3, -2, 5)[-1] == 48
# --- 01-basics/04-system
A = symbols('A')
def sys2(e1, e2): return sorted(((r[A], r[q]) for r in solve([e1, e2], [A, q], dict=True) if r[A].is_real and r[q].is_real), key=str)
assert sys2(A + A * q**2 - 10, A * q + A * q**3 - 30) == [(1, 3)]
eq((A * q + A * q**3 - 30) - (A + A * q**2 - 10), A * (q - 1) * (1 + q**2) - 20, 'subtracting')
assert (2, 5) in sys2(A * q - A - 8, A * q**2 - A - 48) and geo(2, 5, 3) == [2, 10, 50]
assert set(sys2(A + A * q + A * q**2 - 21, A * q - 6)) == {(3, 2), (12, R(1, 2))}; eq(6 + 6 * q + 6 * q**2 - 21 * q, 3 * (2 * q**2 - 5 * q + 2), 'quadratic')
# --- 01-basics/05-middle-term
assert solve((x + 4)**2 - x * (x + 12), x) == [4] and set(solve((3 * x)**2 - x * 2 * x**2, x)) == {0, R(9, 2)} and 2 * R(9, 2)**2 == R(81, 2)
assert set(solve(x**2 - 2 * (x + 4), x)) == {4, -2} and 12**2 == 8 * 18
# --- 01-basics/06-prove-geometric
eq([(k * k - k + 2) // 2 for k in (1, 2, 3, 4)], [1, 2, 4, 7], 'not geometric')
def ratio(a): return simplify(a.subs(n, n + 1) / a)
from sympy import Integer as I
n = symbols('n', positive=True, integer=True)
eq(ratio(4 * I(3)**(2 * n + 1)), 9, 'ratio'); eq(ratio(5 * n * I(2)**n), 2 * (n + 1) / n, 'ratio'); assert [2 * (k + 1) / k for k in (1, 2)] == [4, 3]
assert [ratio(2 * I(7)**(n - 1)), ratio(I(5)**(2 * n)), ratio(I(2)**(3 - n))] == [7, 25, R(1, 2)]; assert [k * 3**k for k in (1, 2, 3)] == [3, 18, 81] and R(81, 18) == R(9, 2)
# --- 01-basics/07-combined
assert set(solve(x**2 - 20 * x + 64, x)) == {4, 16}; s = geo(4, 2, 10); assert s[1] == 8 and s[2] == 16 and s[9] == 2048
eq(ratio(4 * I(2)**(n - 1) * I(5)**n), 10, 'b'); eq(geo(-2, 3, 5), [-2, -6, -18, -54, -162], 'falling')
print('lesson 1 ok')
