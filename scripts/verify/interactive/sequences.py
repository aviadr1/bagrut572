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
