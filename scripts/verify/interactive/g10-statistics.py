"""python scripts/verify/interactive/g10-statistics.py
Independent check of the numbers in src/data/interactive/g10-statistics/**. Recomputes from the givens."""
import statistics as st
from fractions import Fraction as F
from itertools import accumulate


def items(values, freq):
    return [v for v, f in zip(values, freq) for _ in range(f)]


def groups(values, width, top):
    return [sum(lo <= v < lo + width for v in values) for lo in range(0, top, width)]


mean = lambda v: F(sum(v)) / len(v)
two = lambda v: round(float(v), 2)

# --- 01-data/01-variables
assert 6 + 4 == 10 and 4471 + 2210 == 6681
# --- 01-data/03-relative-and-cumulative
assert (F(12, 20), F(30, 60), F(8, 20)) == (F(60, 100), F(1, 2), F(40, 100)) and 20 - 12 == 8
d = items([6, 7, 8, 9], [4, 7, 10, 4]); assert sum(v <= 8 for v in d) == 21 and sum(v < 8 for v in d) == 11 and sum(v >= 8 for v in d) == 14 and len(d) == 25
assert 17 - 9 == 8 and 20 - 17 == 3 and F(80, 100) * 5 == 4
# --- 01-data/04-groups
V = [2, 4, 7, 11, 12, 13, 14, 16, 18, 19, 21, 23, 27, 32, 33, 34, 36, 37, 38, 39]
assert len(set(V)) == 20 and groups(V, 10, 40) == [3, 7, 3, 7] and groups(V, 20, 40) == [10, 10] and F(30 + 40, 2) == 35 and 5 + 9 + 6 == 20
# --- 01-data/05-combined
assert 11 + 25 + 31 + 34 == 101 and 34 - 31 == 3 and [b - a for a, b in zip([0, 8, 22, 36], [8, 22, 36, 40])] == [8, 14, 14, 4] and 40 - 22 == 18 and F(8, 40) == F(1, 5)
assert F(35, 100) * 80 == 28 and 16 + 36 + 28 == 80 and F(45, 150) == F(3, 10) and F(60, 240) == F(1, 4)
assert 30 - 48 // 4 == 18 and 48 - 30 == 18 and F(7 + 27, 40) == F(85, 100) and F(21 + 9, 40) == F(3, 4)
print('lesson 1 ok')
