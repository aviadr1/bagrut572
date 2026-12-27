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

steps = lambda v: [b - a for a, b in zip(v, v[1:])]
# --- 02-graphs/01-bars
assert two(F(35, 31)) == 1.13 and 35 - 30 == 5 * (31 - 30) and [s for s in range(31) if 35 - s == 2 * (31 - s)] == [27] and 11 + 7 + 4 == 22
assert F(40, 100) * 35 == 14 and F(40, 100) * 20 == 8 and 35 - 20 == 15
# --- 02-graphs/02-pie
assert F(360, 10) == 36 and F(15, 50) * 360 == 108 and F(360, 50) == F(72, 10) and F(2, 5) * 360 == 144 and F(1, 20) * 360 == 18 and F(80, 360) * 90 == 20 and F(80, 100) * 90 == 72
# --- 02-graphs/03-histogram
f = [3, 8, 12, 6, 1]; assert sum(f) == 30 and sum(f[2:]) == 19 and sum(f[:2]) == 11 and sum(f[1:]) == 27 and sum(f[3:]) == 7
d = [3, 5, 9, 11, 12, 14, 15, 16, 18, 19, 21, 22, 24, 28, 31, 35]; assert len(d) == 16 and [w for w in (5, 10, 20) if max(groups(d, w, 40)) == 7] == [10] and groups(d, 10, 40) == [3, 7, 4, 2]
# --- 02-graphs/04-line-graph
assert steps([20, 28, 34, 38, 40]) == [8, 6, 4, 2] and steps([10, 14, 20, 26])[-1] == 6 and [y for y in range(16, 37) if 0 < y - 26 < 6] == [27, 28, 29, 30, 31] and steps([40, 52, 58, 49, 49]) == [12, 6, -9, 0]
# --- 02-graphs/05-choose-display
assert 18 + 15 + 7 == 40 and F(15, 40) * 360 == 135 and F(1500, 40) == F(375, 10) and 90 + 70 + 40 == 200 and max(18, 15, 7) < 20
print('lesson 2 ok')

med = lambda v: F(st.median(v))
# --- 03-center/01-mean
assert [(m, g) for m in range(6) for g in range(5) if 9 - m - g == 2 + m == 4 + g] == [(3, 1)] and mean([1, 2, 3, 10]) == 4 and mean(items([6, 7, 8], [2, 5, 3])) == F(71, 10) and two(F(71, 3)) == 23.67
assert mean(items([70, 80, 90], [4, 5, 1])) == 77 and round(770 / 3) == 257 and mean([10, 18, 13, 19]) == 15 and mean([10, 18, 13, 14]) == F(1375, 100)
# --- 03-center/02-weighted-and-grouped
assert F(40 * 70 + 60 * 90, 100) == 82 and [p for p in range(0, 101, 5) if 70 * (100 - p) + 90 * p == 7500] == [25] and F(25 * 70 + 75 * 90, 100) == 85 and F(10 * 8 + 40 * 13, 50) == 12
assert F(5 * 1 + 15 * 3, 20) == F(5, 2) and F(2 * 9 + 6, 3) == 8 and F(9 + 2 * 6, 3) == 7
# --- 03-center/03-mode-and-median
assert med([7, 3, 12, 5, 3, 9, 8]) == 7 and med([21, 17, 25, 19, 17, 30]) == 20 and len(items(range(4), [4, 6, 10, 5])) == 25 and med(items(range(4), [4, 6, 10, 5])) == 2
d = [1, 1, 1, 4, 6, 8, 14]; assert (st.mode(d), med(d), mean(d)) == (1, 4, 5)
# --- 03-center/04-change-the-data
V = [2, 3, 3, 5, 7]; assert mean(V) == 4 and [(k, a) for k in range(1, 4) for a in range(8) if mean([k * v + a for v in V]) == 11 and med([k * v + a for v in V]) == 9] == [(2, 3)]
assert F(11, 10) * 50 == 55 and mean([80] * 4 + [0]) == 64 and [mean([30] * 10 + [x]) for x in (30, 41, 19)] == [30, 31, 29]
# --- 03-center/05-which-measure
d = [40, 42, 45, 45, 48, 260]; assert (med(d), mean(d)) == (45, 80); d = [20, 70, 80, 88, 92]; assert (med(d), mean(d)) == (80, 70); d = [1, 1, 1, 9]; assert mean(d) == 3 and 25 * 6 == 150
print('lesson 3 ok')
