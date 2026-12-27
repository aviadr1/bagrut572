"""python scripts/verify/interactive/g10-probability.py
Independent check of the numbers in src/data/interactive/g10-probability/**. Recomputes from the givens; experiments are listed in full, not simulated."""
from fractions import Fraction as F
from itertools import permutations, product
from math import isclose

D = range(1, 7)
P = lambda space, ok: F(sum(map(ok, space)), len(space))
d = lambda s: F(s)  # a decimal, exactly
def tree(*path):
    out = F(1)
    for p in path: out *= F(p)
    return out

# --- 01-events
two = list(product(D, D))
assert max(range(2, 13), key=lambda s: P(two, lambda t: sum(t) == s)) == 7 and sum(sum(t) == 4 for t in two) == 3 and P(two, lambda t: sum(t) == 4) == F(1, 12)
kids = list(product('bg', repeat=2)); assert P(kids, lambda k: len(set(k)) == 2) == F(2, 4) and P(kids, lambda k: k[0] == k[1]) == F(1, 2)
assert 9 / F(3, 8) == 24
coins = list(product('HT', repeat=4)); assert len(coins) == 16 and P(coins, lambda c: 'H' in c) == F(15, 16) == 1 - F(1, 16) and F(15, 16) > d('0.9')
assert P(two, lambda t: max(t) > 4) == F(20, 36) == F(5, 9) and 1 - d('0.3') == d('0.7')
# a group of 60 and a group of 50 out of 100: B starts at s
unions = {s: len(set(range(60)) | set(range(s, s + 50))) for s in range(0, 51)}
assert [s for s in unions if unions[s] == 90] == [40] and 60 + 50 - 20 == 90
overlaps = {60 + 50 - u for u in unions.values()}; assert (min(overlaps), max(overlaps)) == (10, 50)
assert d('0.6') + d('0.5') - d('0.2') == d('0.9') and d('0.55') + d('0.35') - d('0.7') == d('0.2') and d('0.55') - d('0.2') == d('0.35') and d('0.35') - d('0.2') == d('0.15')
assert F(10**2, 30**2) == F(1, 9) and [k / 2 for k in range(1, 9) if (k / 2) ** 2 * 4 == 16] == [2.0] and F(60, 500) == d('0.12') and round(F(251, 1000) * 40) == 10
assert d('0.65') + d('0.45') - (1 - d('0.25')) == d('0.35') and d('0.75') - d('0.35') == d('0.4') and 1 - (d('0.5') + d('0.2')) == d('0.3') and d('0.5') - d('0.15') == d('0.35')
n = range(1, 61); assert sum(x % 4 == 0 for x in n) == 15 and sum(x % 10 == 0 for x in n) == 6 and sum(x % 4 == 0 and x % 10 == 0 for x in n) == 3 and P(n, lambda x: x % 4 == 0 or x % 10 == 0) == F(18, 60) == F(3, 10)
print('lesson 1 ok')

# --- 02-table: a table from its row total, column total, whole and one cell
def table(cell, row, col, whole): return cell, row - cell, col - cell, whole - row - col + cell
assert [k for k in range(7, 23) if table(k, 22, 25, 40)[2] == 11] == [14] and min(table(7, 22, 25, 40)) == 0
assert table(22 - 9, 22, 25, 40) == (13, 9, 12, 6) and table(11, 18, 20, 30) == (11, 7, 9, 3)
assert table(6, 45 - 27, 15, 45) == (6, 12, 9, 18)
assert d('0.5') * d('0.4') == d('0.2') and [(g, q) for g in range(20, 81, 10) for q in range(5, 96, 5) if g == 60 and g * q == 2700] == [(60, 45)]
assert d('0.6') * d('0.3') == d('0.18') and d('0.4') * d('0.3') == d('0.12') and table(d('0.18'), d('0.6'), d('0.25'), 1) == (d('0.18'), d('0.42'), d('0.07'), d('0.33'))
assert (1 - d('0.25') - d('0.3')) / 3 == d('0.15')
assert [(a, b) for a in range(0, 25, 2) for b in range(0, 25, 2) if 4 * a == 48 and b == 2 * (48 - a - b)] == [(12, 24)]
assert 50 + 15 - 6 == 59 and 1 - F(30, 80) == F(50, 80) and (1 - d('0.5')) / 5 == d('0.1') and d('0.2') + 3 * d('0.1') == d('0.5')
pups = table(12, 20, 42, 60); assert pups == (12, 8, 30, 10) and F(12, 20) == d('0.6') and pups[1] + pups[3] == 18 and F(8, 18) == F(4, 9) and F(8, 20) == d('0.4') and F(8, 20) > F(10, 40)
grown, child = tree('0.7', '0.5'), tree('0.3', '0.1'); assert (grown, child, grown + child) == (d('0.35'), d('0.03'), d('0.38')) and grown / (grown + child) == F(35, 38) and round(100 * F(35, 38)) == 92
assert (d('0.6') - d('0.36')) / d('0.4') == d('0.6') and 26 - d('0.4') * 30 == 14
print('lesson 2 ok')

# --- 03-conditional
assert F(20, 50) == d('0.4') and [b for b in range(20, 101, 5) if F(20, b) == F(1, 4)] == [80] and d('0.8') * d('0.35') == d('0.28') and (d('0.5') + d('0.4') - d('0.8')) / d('0.5') == d('0.2')
assert (F(12) / d('0.2'), F(12) / d('0.6')) == (60, 20) and d('0.3') * d('0.5') / d('0.6') == d('0.25')
up4 = [x for x in D if x <= 4]; up3 = [x for x in D if x <= 3]; even = lambda x: x % 2 == 0
assert P(up4, even) == P(D, even) == F(1, 2) and P(up3, even) == F(1, 3)
assert [b for b in range(0, 11) if F(b, 10) == F(8, 20)] == [4] and F(18, 30) == d('0.6') and F(50, 80) == d('0.625')
assert d('0.5') + d('0.4') - d('0.2') == d('0.7') == 1 - d('0.5') * d('0.6')
assert table(d('0.12'), d('0.6'), d('0.2'), 1)[2:] == (d('0.08'), d('0.32')) and d('0.4') * d('0.8') == d('0.32') and d('0.6') * d('0.2') == d('0.12')
assert d('0.4') - d('0.5') * d('0.6') == d('0.1') != d('0.4') * d('0.5') and (d('0.6') - d('0.2')) / d('0.8') == d('0.5') and tree('0.3', '0.4') + tree('0.7', '0.4') == d('0.4')
print('lesson 3 ok')

# --- 04-tree
assert tree('0.6', '0.3') + tree('0.4', '0.1') == d('0.22') and tree('0.7', '0.1') == d('0.07') and tree('0.2', '0.5') + tree('0.8', '0.25') == d('0.3')
draws = list(permutations('GGGGYYY', 2)); after = lambda a: [t for t in draws if t[0] == a]
assert P(after('G'), lambda t: t[1] == 'G') == F(3, 6) and P(after('Y'), lambda t: t[1] == 'G') == F(4, 6) and P(after('Y'), lambda t: t[1] == 'Y') == F(2, 6)
assert P(draws, lambda t: t[0] == t[1]) == F(3, 7)
assert [a for a in range(1, 10) if F(a - 1, 9) == F(1, 3)] == [4] and [k for k in range(2, 50) if F(2, k) * F(1, k - 1) == F(1, 10)] == [5]
assert tree('0.75', '0.04') + tree('0.25', '0.12') == d('0.06') and d('0.04') * d('0.25') + d('0.12') * d('0.75') == d('0.1') and tree('0.3', '0.9') + tree('0.7', '0.6') == d('0.69') and d('0.4') * 70 + d('0.6') * 90 == 82
assert (80 * F(1, 10), 20 * F(1, 2)) == (8, 10) and isclose(6 / 13, 0.46, abs_tol=.005) and tree('0.4', '0.9') / (tree('0.4', '0.9') + tree('0.6', '0.4')) == d('0.6')
assert [n for n in range(10, 301, 10) if 9 * n == 1000 - n] == [100]
three = list(product('HT', repeat=3)); assert P(three, lambda t: t.count('H') == 3) == F(1, 8) and P(three, lambda t: t.count('H') == 2) == F(3, 8) and sum(t.count('H') == 1 for t in three) == 3
assert 3 * tree('0.9', '0.9', '0.1') == d('0.243') and 1 - tree('0.5', '0.6', '0.8') == d('0.76')
assert P(list(permutations('WWWBB', 3)), lambda t: t.count('W') == 2) == F(36, 60) and tree(F(3, 5), F(2, 4), F(2, 3)) == F(12, 60)
assert d('0.35') + d('0.2') - (1 - d('0.55')) == d('0.1') and [p for p in (F(k, 100) for k in range(10, 101)) if p * (p - d('0.1')) == d('0.3')] == [d('0.6')]
assert tree('0.6', '0.5') / (tree('0.6', '0.5') + tree('0.4', '0.75')) == F(1, 2) and [p for p in (F(k, 100) for k in range(0, 101)) if 2 * p * (1 - p) == d('0.32') and 1 - p > p] == [d('0.2')]
print('lesson 4 ok')
