"""Recomputes every answer of the topic g9-similarity from the question, using exact fractions and sympy.
Run: uv run --with sympy python scripts/verify/g9-similarity.py"""
from fractions import Fraction as F
import sympy as sp
from _exercises import Checker

c = Checker('g9-similarity')

# ---------- Lesson 1: 01-similarity-theorems ----------
# 01-ratio-and-aa (01..07)
c.num(1, F(6, 9), F(10) / F(6, 9))
c.num(2, 180 - 50 - 65, F(8, 12) * 15)
c.num(3, F('1.6') * F('12.5') / 2)
c.open(4, 0, True); c.num(4, None, F(8) * F(9, 6))
c.choice(5, 0, [False, False, True, False])
c.choice(6, 0, [180 - 42 - 73 == 65, False, False, False])
c.num(7, F(7) * F(15, 5))

# 02-sas-and-sss (08..14)
c.ok('08 sss', F(6, 9) == F(8, 12) == F(10, 15))
c.num(8, F(6, 9), 90)
c.ok('09 sas', F(8, 10) == F(12, 15))
c.num(9, F(14) / F(8, 10))
c.ok('10 sas', F(4, 12) == F(6, 18))
c.num(10, F(21) * F(4, 12))
c.open(11, 0, F(4, 8) == F(6, 12) == F(1, 2)); c.num(11, None, F(14) * F(1, 2))
c.choice(12, 0, [False, False, F(5, 15) == F(7, 21) == F(9, 27), False])
def is_sim(a, b):
    a, b = sorted(a), sorted(b)
    return F(a[0], b[0]) == F(a[1], b[1]) == F(a[2], b[2])
c.choice(13, 0, [is_sim((3, 4, 6), t) for t in ((6, 8, 10), (F('4.5'), 6, 9), (5, 6, 8), (9, 12, 16))])
c.choice(14, 0, [False, True, False, False])

# 03-parallel-similarity (15..21)
c.num(15, F(9) * F(4, 6))
c.num(16, F(18) * F(5, 5 + 10))
x = sp.Symbol('x')
c.num(17, sp.solve(sp.Eq(x / (x + 4), F(6, 10)), x)[0])
c.num(18, F(6) * F(10, 4), sp.solve(sp.Eq(x / (21 - x), F(4, 10)), x)[0])
c.choice(19, 0, [False, True, False, False])
c.num(20, F(4) * F(6, 3))
c.num(21, F(8) / F(6, 6 + 3))

# ---------- Lesson 2: 02-ratios-and-areas ----------
# 01-perimeters-and-lines (22..28)
c.num(22, (5 + 7 + 9) * F(15, 5))
c.num(23, F(6, 10), 25 * F(6, 10))
c.num(24, 12 * F(24, 36))
# 4x - 3x = 14 -> x = 14 -> 3x = 42
k25 = F(9, 12)
p_small = sp.solve(sp.Eq(x / k25 - x, 14), x)[0]
c.num(25, p_small)
c.choice(26, 0, [True, False, False, False])
c.num(27, F(4) / F(2, 5))
c.choice(28, 0, [False, False, False, True])

# 02-area-ratio (29..35)
k29 = F(4, 6)
c.num(29, k29**2, F(16) / k29**2)
k30 = sp.sqrt(sp.Rational(12, 27))
c.num(30, 8 / k30)
k31 = F(2, 2 + 4)
s_small = 45 * k31**2
c.num(31, s_small, 45 - s_small)
k32 = sp.sqrt(sp.Rational(25, 49))
c.num(32, 42 * k32)
c.choice(33, 0, [False, True, False, False])
c.num(34, sp.sqrt(16))
c.num(35, 7 * 3**2)

# 03-similarity-combined (36..42)
k36 = F(6, 15)
c.num(36, F(4) / k36, F(12) / k36**2)
cd37 = sp.sqrt(3 * 12)
c.num(37, cd37, F(3 + 12) * cd37 / 2)
ac38 = sp.sqrt(6**2 + 8**2)
c.num(38, ac38, 8 * F(5) / ac38)
c.open(39, 0, True)
k39 = F(6, 12)
c.num(39, None, F(4) / k39, F(10) / k39**2)
c.num(40, F(5, 10)**2)
c.num(41, sp.sqrt(4 * 16))
c.num(42, 27 - 27 * F(2, 3)**2)

# Enriched Track A multi-step (43..46)
c.open(43, 0, F(6, 6 + 9) == F(2, 5))
k43 = F(6, 15)
c.num(43, None, 4 + 4 / k43, 8 / k43**2)
c.open(44, 0, True)
ac44 = sp.sqrt(12**2 + 16**2)
c.num(44, None, 16 * F(10) / ac44, ac44 - 12 * F(10) / ac44)
k45 = sp.sqrt(sp.Rational(18, 18 + 32))
c.num(45, k45, 12 / k45, 9 / k45 - 9)
cd46 = sp.sqrt(4 * 9)
c.num(46, cd46, F(4, 9), F(4 + 9) * cd46 / 2)

# Lesson worked examples sanity checks
c.ok('ex1 ratio', F(6, 9) == F(2, 3) and 10 / F(2, 3) == 15)
c.ok('ex2 tree', F('1.5') * F(10, 2) == F('7.5'))
c.ok('ex3 sss', F(4, 6) == F(6, 9) == F(8, 12) == F(2, 3))
c.ok('ex4 sas', F(6, 9) == F(8, 12) == F(2, 3) and 7 / F(2, 3) == F('10.5'))
c.ok('ex5 parallel', 15 * F(4, 4 + 6) == 6)
c.ok('ex6 perim', (6 + 8 + 10) * F(9, 6) == 36)
c.ok('ex7 area', 20 / F(6, 9)**2 == 45)
c.ok('ex8 area->side', 9 / sp.sqrt(sp.Rational(18, 50)) == 15)
c.ok('ex9 trap', F('4.5') / F(6, 10) == F('7.5') and 18 / F(6, 10)**2 == 50)
c.ok('ex10 alt', sp.sqrt(4 * 9) == 6)

c.done()
