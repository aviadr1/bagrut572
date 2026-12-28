"""Recomputes every answer of the topic g9-probability from the question, by exact enumeration or exact fractions.
Run: uv run --with sympy python scripts/verify/g9-probability.py"""
from fractions import Fraction as F
from itertools import product
from _exercises import Checker

c = Checker('g9-probability')
D = range(1, 7)
dice2 = list(product(D, D))

def P(space, ok):
    space = list(space)
    return F(sum(1 for w in space if ok(w)), len(space))

def draw2(a, b, back=False):
    n = a + b
    if back:
        return {
            ('A', 'A'): F(a, n) * F(a, n),
            ('A', 'B'): F(a, n) * F(b, n),
            ('B', 'A'): F(b, n) * F(a, n),
            ('B', 'B'): F(b, n) * F(b, n),
        }
    return {
        ('A', 'A'): F(a, n) * F(a - 1, n - 1),
        ('A', 'B'): F(a, n) * F(b, n - 1),
        ('B', 'A'): F(b, n) * F(a, n - 1),
        ('B', 'B'): F(b, n) * F(b - 1, n - 1),
    }

# ---------- 01-basic-and-complement (01..07) ----------
c.num(1, P(D, lambda x: x < 5), P(D, lambda x: x % 2 == 1))
R15 = range(1, 16)
c.num(2, P(R15, lambda x: x % 4 == 0), P(R15, lambda x: x % 4 != 0))
p_green = 1 - F(3, 5)
c.num(3, p_green, F(10) / p_green)
k4 = [k for k in range(1, 50) if F(6 + k, 16 + k) == F(1, 2)][0]
c.num(4, k4)
c.choice(5, 0, [not (0 <= v <= 1) for v in (0, 1, F(3, 8), F(9, 7))])
c.num(6, 1 - F('0.32'))
c.num(7, 1 - F(4, 5 + 4 + 3))

# ---------- 02-table-and-tree (08..14) ----------
c.num(8, P(dice2, lambda w: sum(w) == 7), P(dice2, lambda w: w[0] == w[1]))
t9 = draw2(3, 2, back=True)
c.num(9, t9[('A', 'A')], t9[('A', 'B')] + t9[('B', 'A')])
cd = list(product('HT', D))
c.num(10, len(cd), P(cd, lambda w: w[0] == 'H' and w[1] > 4))
c.num(11, 1 - F('0.3') * F('0.3'))
c.num(12, P(dice2, lambda w: sum(w) == 11))
c.num(13, F(6, 10) * F(6, 10))
coins2 = list(product('HT', repeat=2))
p14 = P(coins2, lambda w: w[0] == w[1])
c.choice(14, 0, [p14 == v for v in (F(1, 4), F(1, 2), F(2, 3), F(3, 4))])

# ---------- 03-without-replacement (15..21) ----------
t15 = draw2(3, 5, back=False)
c.num(15, t15[('A', 'A')], t15[('A', 'A')] + t15[('B', 'B')])
t16 = draw2(4, 6, back=False)
c.num(16, t16[('A', 'B')] + t16[('B', 'A')], 1 - t16[('B', 'B')])
t17 = draw2(5, 4, back=False)
c.num(17, t17[('A', 'A')], t17[('A', 'B')] + t17[('B', 'A')])
x18 = [x for x in range(1, 30) if F(4, 4 + x) * F(3, 3 + x) == F(2, 7)][0]
c.num(18, x18)
c.num(19, F(4, 7))
t20 = draw2(3, 3, back=False)
c.num(20, t20[('A', 'A')])
t21 = draw2(4, 2, back=False)
c.num(21, 1 - t21[('B', 'B')])

# Enriched Track A multi-step (22..23)
t22 = draw2(5, 3, back=True)
c.num(22, t22[('A', 'A')] + t22[('B', 'B')], 1 - t22[('A', 'A')], t22[('A', 'B')])
t23 = draw2(6, 4, back=False)
c.num(23, t23[('A', 'A')], t23[('A', 'B')] + t23[('B', 'A')], 1 - t23[('B', 'B')])

# Lesson worked examples sanity checks
c.ok('ex1 dice', P(D, lambda x: x > 4) == F(1, 3) and P(D, lambda x: x % 3 != 0) == F(2, 3))
c.ok('ex2 bag', F(9, 24) == 1 - F(5, 8))
c.ok('ex3 sum 9', P(dice2, lambda w: sum(w) == 9) == F(1, 9))
t_ex4 = draw2(3, 5, back=True)
c.ok('ex4 tree back', t_ex4[('A', 'A')] == F(9, 64) and t_ex4[('A', 'B')] + t_ex4[('B', 'A')] == F(15, 32))
t_ex5 = draw2(4, 6, back=False)
c.ok('ex5 no back', t_ex5[('A', 'A')] == F(2, 15) and 1 - t_ex5[('B', 'B')] == F(2, 3))
c.ok('ex6 unknown', F(3, 7) * F(2, 6) == F(1, 7))

c.done()
