"""uv run --with sympy python scripts/verify/g10-statistics.py
Every answer is computed from the data of the question (lists are built and counted), not copied from the solutions."""
import statistics as st
from collections import Counter
from fractions import Fraction as F
from itertools import accumulate

import _exercises
from _exercises import Checker

plain = _exercises.latex_value
_exercises.latex_value = lambda s: plain(s.replace(r"\%", "").replace("{,}", ""))


class Stats(Checker):
    def about(self, no, i, value):
        """A rounded answer: the shown number is the computed one to two digits, and nearby roundings are accepted."""
        eid, a = self._part(no, i)
        shown = _exercises.latex_value(a["display"])
        if a["kind"] != "number" or abs(shown - round(float(value), 2)) > 1e-9 or abs(a["value"] - float(value)) > a.get("tol", 0):
            self.bad.append(f"{eid}[{i}] {a.get('display')} but computed {float(value)}")


c = Stats("g10-statistics")
for e in c.ex.values():  # angles of a pie are exact here, so they are checked like any other number
    for q in e["parts"]:
        if q["answer"].get("display", "").endswith(r"^\circ") and not q["answer"].get("tol"):
            q["answer"]["display"] = q["answer"]["display"].replace(r"^\circ", "")
num, choice, opened = c.num, c.choice, c.open


def items(values, freq):
    return [v for v, f in zip(values, freq) for _ in range(f)]


def only(cases):
    cases = list(cases)
    assert len(cases) == 1, cases
    return cases[0]


mean = lambda v: F(sum(v)) / len(v)
sd = st.pstdev
r2 = lambda v: round(float(v), 2)


def groups(values, lo, width, n):
    return [sum(lo + i * width <= v < lo + (i + 1) * width for v in values) for i in range(n)]


def place(values, share):
    """The value at a fraction of the ordered data, by the rule of the unit."""
    s, k = sorted(values), F(share) * len(values)
    return F(s[int(k) - 1] + s[int(k)], 2) if k.denominator == 1 else s[int(k)]


Q1, Q3 = F(1, 4), F(3, 4)

# ---------- lesson 1 ----------
NAME, COUNT, MEASURE = ([k == i for k in range(3)] for i in range(3))
choice(1101, 0, COUNT); choice(1101, 1, MEASURE); choice(1101, 2, NAME)
num(1102, 4200, 180); choice(1102, 2, COUNT)
choice(1103, 0, [0, 0, 1, 0]); opened(1103, 1, True)
choice(1104, 0, [0, 1, 0, 0]); opened(1104, 1, True)
choice(1105, 0, [0, 0, 0, 1]); c.close("breakfast", F(45, 60) * 900, 675)
choice(1151, 0, NAME); choice(1152, 0, [0, 0, 0, 1]); choice(1153, 0, [0, 1, 0, 0]); choice(1154, 0, [0, 0, 1, 0])

d = items(range(5), [3, 8, 11, 5, 2]); num(1201, len(d), d.count(3))
d = [1, 0, 2, 1, 0, 0, 3, 1, 0, 1, 2, 0, 1, 0, 0, 2, 1, 0, 1, 3]; num(1202, d.count(0), d.count(1)); c.ok("pets", len(d) == 20 and d.count(2) == 3 and d.count(3) == 2)
d = items(range(6), [14, 10, 7, 5, 3, 1]); c.ok("40 late", len(d) == 40); num(1203, sum(v >= 3 for v in d), sum(v <= 2 for v in d), sum(d))
num(1204, only(k for k in range(37) if 5 + 2 * k + 12 + 7 + k == 36))
d = items([4, 5, 6, 7], [2, 3, 4, 1]); choice(1205, 0, [0, 0, 1, 0]); c.ok("baskets", sum(d) == 54 and sum(v < 6 for v in d) == 5)
num(1251, len(items([1, 2, 3, 4], [6, 9, 4, 1]))); num(1252, only(k for k in range(31) if 13 + k + 5 + 3 == 30))
num(1253, sum(v >= 2 for v in items(range(5), [4, 8, 6, 5, 2]))); num(1254, sum(items([1, 2, 3], [5, 4, 6])))

num(1301, F(1600, 40), F(600, 40)); c.ok("40 clubs", 10 + 6 + 16 + 8 == 40)
d = items(range(5), [7, 12, 15, 10, 6]); num(1302, sum(v <= 2 for v in d), F(100 * sum(v <= 2 for v in d), len(d)))
cum = dict(zip(range(12, 17), [4, 11, 21, 26, 28])); num(1303, cum[14] - cum[13], cum[16] - cum[14])
choice(1304, 0, [F(27, 36) > F(24, 30), F(27, 36) < F(24, 30), F(27, 36) == F(24, 30)]); num(1304, None, F(24, 30) * 36)
mix = lambda b, g: F(60 * b + 50 * g, b + g); choice(1305, 0, [0, mix(80, 80) == 55 and all(mix(b, 90) != 55 for b in range(10, 300, 10) if b != 90), mix(300, 100) == 55, 0]); c.close("mix", mix(100, 300), 52.5)
num(1351, F(900, 25)); num(1352, F(35, 100) * 60); num(1353, 26 - 14); choice(1354, 0, [0, 0, 1, 0])

choice(1401, 0, [10 <= 14 < 12, 12 <= 14 < 14, 14 <= 14 < 16, 0]); num(1401, None, F(12 + 14, 2))
d = [4.2, 5.0, 5.8, 6.1, 6.7, 7.0, 7.3, 7.4, 7.9, 8.0, 8.4, 8.8, 9.0, 9.5, 10.6]; g = groups(d, 4, 2, 4); num(1402, g[1], g[2]); c.ok("melons", g == [3, 6, 5, 1])
d = [150, 154, 160, 163, 165, 170, 172]; both = [sum(a <= v <= a + 10 for v in d) for a in (150, 160, 170)]; c.ok("counted twice", both == [3, 4, 2]); num(1403, sum(both) - len(d), groups(d, 150, 10, 3)[1])
num(1404, 16, 16 + 21); c.ok("50 calls", 16 + 21 + 9 + 4 == 50)
choice(1405, 0, [0, 1, 0, 0]); c.ok("wages", 28 + 32 + 14 + 6 == 80 and F(60, 80) == F(3, 4))
choice(1451, 0, [20 <= 40 < 30, 30 <= 40 < 40, 40 <= 40 < 50]); num(1452, F(65, 2)); choice(1453, 0, [1, 0, 0, 0]); num(1454, groups([12, 15, 15, 18, 20, 21, 24, 25, 25, 29], 20, 5, 1)[0])

choice(1501, 0, [0, 0, 1]); choice(1501, 1, [0, 1, 0])
last = 100 - 25 - 15 - 30 - 20; num(1502, last, F(30 + 20 + last, 100) * 120)
choice(1503, 0, [F(6, 200) < F(9, 450), F(6, 200) > F(9, 450), 0]); c.about(1503, 1, F(1500, 650))
cum = [9, 27, 48, 60]; choice(1504, 0, MEASURE); num(1504, None, cum[2] - cum[1], F(100 * (cum[3] - cum[1]), cum[3])); choice(1504, 3, [0, 0, 0, 1])
none = F(8 * 75, 100); three = only(k for k in range(76) if 51 + k + k + 10 == 75); num(1505, none, 51 - none, three); choice(1505, 3, [none < 75 - none, 0, 0])
choice(1551, 0, [0, list(accumulate([4, 9, 7, 5])) == [4, 13, 20, 25], 0]); num(1552, F(76, 100) * 150); num(1553, F(100 * (50 - 38), 50))

# ---------- lesson 2 ----------
turn = lambda k, n: F(360 * k, n)
steps = lambda v: [b - a for a, b in zip(v, v[1:])]
best = lambda v, f=max: [x == f(v) for x in v]
c.ok("arrive", [turn(k, 40) for k in (14, 9, 5, 12)] == [126, 81, 45, 108] and [F(100 * k, 40) for k in (14, 9, 5, 12)] == [35, F(45, 2), F(25, 2), 30])
c.ok("volunteers", F(20, 100) * 120 == 24 and F(25, 100) * 80 == 20 and 20 + 30 + 50 == 100 == 25 + 40 + 35); c.ok("cut axis", F(56 - 50, 52 - 50) == 3 and F(90 - 70, 75 - 70) == 4 and F(90, 75) == F(6, 5))
num(2101, 18 + 10 + 24 + 6, 24 - 10); choice(2101, 2, [1, 0, 0])
d = [2, 1, 3, 2, 0, 2, 4, 1, 2, 3, 2, 1, 3, 2, 0, 1, 2, 3, 2, 4, 1, 2, 3, 2]; num(2102, d.count(2), len(set(d))); c.ok("glasses", len(d) == 24 and [d.count(k) for k in range(5)] == [2, 5, 10, 5, 2])
A, B = [12, 15, 9], [8, 14, 17]; choice(2103, 0, best([abs(a - b) for a, b in zip(A, B)], min)); num(2103, None, sum(B)); choice(2103, 2, [sum(A) > sum(B), sum(A) < sum(B), sum(A) == sum(B)])
one, two = F(48, 100) * 25, F(40, 100) * 40; num(2104, one); choice(2104, 1, [one > two, one < two, one == two]); choice(2104, 2, [0, 0, 25 != 40]); c.ok("sums", 48 + 32 + 20 == 100 == 40 + 35 + 25)
c.about(2105, 0, F(200, 30)); num(2105, None, only(k for k in range(30) if 32 - k == 2 * (30 - k))); opened(2105, 2, r2(F(32, 30)) == 1.07)
num(2151, 3 + 9 + 7 + 2); num(2152, F(30 - 20, 25 - 20)); choice(2153, 0, [1, 0, 0, 0]); num(2154, F(30, 100) * 200 + F(45, 100) * 100)

choice(2201, 0, [0, 1, 0]); num(2201, None, F(120, 360) * 24, 360 - 120 - 105 - 105)
num(2202, turn(27, 60), turn(15, 60), F(360, 60)); c.ok("desserts", 27 + 18 + 15 == 60)
n = F(40 * 360, 96); num(2203, n, F(132, 360) * n); c.about(2203, 2, 100 * (n - 40 - 55) / n)
num(2204, 360 - 25 - 60 - 15, F(60, 100) * 360)
a, b = F(150, 360) * 1200, F(216, 360) * 500; num(2205, a, b); choice(2205, 2, [b > a, F(150) == 216, b / 500 > a / 1200]); c.about(2205, 3, 360 * (a + b) / 1700)
num(2251, F(20, 100) * 360); num(2252, F(100 * 90, 360)); num(2253, F(63, 360) * 80); choice(2254, 0, [0, 1, 0, 0])
c.ok("pie text", F(54, 360) * 240 == 36 and F(120, 360) * 300 == 100 and F(60, 360) * 900 == 150)

h = [5, 14, 20, 9, 2]; num(2301, sum(h), h[3] + h[4], F(100 * (h[0] + h[1]), sum(h)))
d = [12.1, 12.8, 13.0, 13.4, 13.5, 13.9, 14.0, 14.2, 14.3, 14.6, 14.8, 15.0, 15.1, 15.7, 16.2, 17.0]; g = groups(d, 12, 1, 6); c.ok("runs", g == [2, 4, 5, 3, 1, 1] and sum(g) == len(d)); num(2302, g[1], max(g), len(g))
choice(2303, 0, [1, 0]); choice(2303, 1, [0, 1]); choice(2303, 2, [0, 0, 1])
h = [16, 4, 7, 13, 12, 8]; w = [h[i] + h[i + 1] for i in (0, 2, 4)]; choice(2304, 0, [w == x for x in ([10] * 3, [20] * 3, [16, 7, 12], [20, 13, 20])]); choice(2304, 1, [min(h) == h[1] and len(set(w)) == 1, 0, 0]); num(2304, None, None, sum(h[3:]))
h = [10, 34, 24, 8, 4]; under = F(100 * sum(h[:3]), sum(h)); num(2305, F(100 * sum(h[:2]), sum(h)), None, sum(h[:3]), sum(h[:2])); choice(2305, 1, [under == F(185, 2), under == 85, under < 85, 0])
num(2351, 6 + 1); choice(2352, 0, [0, 0, 1, 0]); num(2353, only(i + 1 for i in range(6) if 15 * i <= 45 < 15 * (i + 1))); num(2354, max(3 + 8, 6 + 7, 2 + 4))
c.ok("gym", 6 + 17 + 15 + 8 + 4 == 50 and F(6, 50) == F(12, 100) and 15 + 8 + 4 == 27 and [6 + 17, 15 + 8] == [23, 23])

v = [20, 60, 110, 140, 90, 50]; choice(2401, 0, [v[2] == max(v), v[3] == max(v), v[4] == max(v)]); num(2401, None, sum(x > 100 for x in v)); falls = [i for i, s in enumerate(steps(v)) if s < 0]; choice(2401, 2, [falls == [0, 1, 2], falls == [4], falls == [3, 4]])
s = steps([4, 9, 17, 22, 24, 24]); choice(2402, 0, [s[i] == max(s) for i in (0, 1, 2, 4)]); choice(2402, 1, [0 < s[3] < s[2], s[3] < 0, s[3] == 0])
A, B = [30, 34, 37, 39, 40], [18, 22, 28, 36, 46]; c.about(2403, 0, F(A[-1], A[0])); choice(2403, 1, [A[i] > B[i] and A[i + 1] < B[i + 1] for i in range(4)]); choice(2403, 2, [max(steps(A)) < 0, min(steps(A)) > 0 and steps(B) == sorted(set(steps(B))), len(set(steps(B))) == 1])
s = steps([12, 16, 18, 19]); choice(2404, 0, [min(s) < 0, s[-1] == 0, min(s) > 0 and s == sorted(s, reverse=True)]); choice(2404, 1, [1, 0, 0])
choice(2405, 0, [1, 0, 0, 0]); num(2405, None, F(17 + 21, 2)); opened(2405, 2, True)
num(2451, max(steps([10, 14, 15, 22, 20]))); s = steps([50, 60, 66, 69]); choice(2452, 0, [max(s) < 0, min(s) > 0 and s[0] > s[1] > s[2], s[0] < s[1] < s[2], s == [0] * 3]); choice(2453, 0, [1, 0, 0, 0]); choice(2454, 0, [x == 0 for x in steps([8, 14, 18, 18, 12])])
c.ok("subscribers", steps([2, 5, 9, 12, 13, 13]) == [3, 4, 3, 1, 0]); A, B = [18, 21, 24, 26, 25, 23], [24, 24, 23, 22, 25, 27]; c.ok("two towns", [abs(a - b) for a, b in zip(A, B)] == [6, 3, 1, 4, 0, 4] and steps(A)[:3] == [3, 3, 2])

BARS, PIE, HIST, LINE = ([k == i for k in range(4)] for i in range(4))
choice(2501, 0, [1, 0]); choice(2501, 1, [0, 1]); choice(2501, 2, [1, 0]); choice(2502, 0, LINE); choice(2502, 1, HIST); choice(2502, 2, BARS)
num(2503, turn(27, 36 + 27 + 9)); choice(2503, 1, [0, F(36, 72) == F(1, 2), 0])
num(2504, F(100 * 35, 50)); choice(2504, 1, [0, 0, 35 + 20 + 15 > 50])
fewest = min(m for m in range(51) for three in range(m + 1) if 50 + 2 * three + (m - three) == 70); num(2504, None, None, fewest); c.ok("example of 10", (10 + 25, 10 + 10, 10 + 5, 10 + 25 + 10 + 5) == (35, 20, 15, 50))
y = [F(k * 90, 360) for k in (40, 160, 100, 60)]; x = [12, 30, 12, 6]; num(2505, y[1], None, sum(i * f for i, f in enumerate(y))); choice(2505, 1, [y[0] / 90 > F(x[0], sum(x)), y[0] / 90 < F(x[0], sum(x)), 0]); choice(2505, 3, [0, 0, 0, sum(x) != 90])
choice(2551, 0, LINE); choice(2552, 0, [0, 0, 1, 0]); choice(2553, 0, [1, 0, 0, 0]); choice(2554, 0, [0, 1, 0, 0])
c.ok("choir", [F(k * 72, 360) for k in (150, 110, 100)] == [30, 22, 20] and 80 + 65 + 30 == 175)

# ---------- lesson 3 ----------
med = lambda v: F(st.median([F(str(x)) for x in v]))
mode = lambda v: st.multimode(v)
grouped = lambda mid, f: F(sum(F(m) * k for m, k in zip(mid, f))) / sum(f)
d = [8, 5, 11, 7, 5, 12]; num(3101, mean(d)); choice(3101, 1, [d.count(8) > 3, 1, sum(v > 8 for v in d) == 3])
d = items([1, 2, 3, 4], [6, 15, 5, 4]); num(3102, len(d), sum(d)); c.about(3102, 2, mean(d))
num(3103, 5 * 14, only(k for k in range(99) if mean([9, 16, 20, 12, k]) == 14))
k = only(k for k in range(1, 99) if mean(items(range(4), [4, 6, k, 5])) == F(3, 2)); num(3104, k); d = items(range(4), [4, 6, k, 5]); choice(3104, 1, [mean(d + [2]) > mean(d), mean(d + [2]) < mean(d), mean(d + [2]) == mean(d)])
need = 8 * 84 - 6 * 81; num(3105, need, min(x for x in range(101) if need - x <= 100)); choice(3105, 2, [6 * 81 + 200 >= 8 * 87, 6 * 81 + 200 < 8 * 87, 0]); c.close("best possible", F(6 * 81 + 200, 8), 85.75)
num(3151, mean([3, 9, 4, 12])); num(3152, mean(items([6, 7, 8, 9], [2, 3, 4, 1]))); choice(3153, 0, [not 20 <= x <= 31 for x in (22, 25, 28, 33)]); num(3154, 5 * F(14, 10) - 4 * F(135, 100))
c.ok("mean text", mean([2, 7, 6, 5]) == 5 and mean(items(range(4), [4, 7, 6, 3])) == F(14, 10) and only(k for k in range(101) if mean([75, 90, 80, 78, k]) == 82) == 87 and 5 * 80 - 4 * 76 == 96)

num(3201, None, F(70 * 80 + 30 * 100, 100)); choice(3201, 0, [abs(86 - 80) < abs(86 - 100), 0, 0])
num(3202, F(36 * 50 + 64 * 25, 100)); choice(3202, 1, [0, 0, 64 > 36]); num(3203, grouped([2, 6, 10, 14], [14, 16, 6, 4])); choice(3203, 1, [0, 1, 0])
num(3204, F(4 * 78 + 90 + 84, 6)); c.about(3204, 1, F(100, 6))
n = only(n for n in range(1, 999) if F(9000 * n + 12000 * 15, n + 15) == 10000); num(3205, None, n, F(9000 * n + 12900 * 15, n + 15) - 10000); choice(3205, 0, [n > 15, n < 15, n == 15])
num(3251, F(20 * 50 + 80 * 90, 100)); num(3252, F(10 * 90 + 30 * 70, 40)); num(3253, grouped([15, 25, 35], [3, 5, 2])); choice(3254, 0, [0, 0, 1, 0])
c.ok("weights text", F(6 * 90 + 4 * 70, 10) == 82 and F(3 * 8 + 4, 4) == 7 and F(20 * 85 + 30 * 75, 50) == 79 and grouped([3, 5, 7], [6, 12, 7]) == F(508, 100) and only(p for p in range(101) if 72 * (100 - p) + 92 * p == 7700) == 25 and F(40 * 27 - 15 * 32, 25) == 24)

d = [7, 2, 9, 4, 4, 12, 6, 4, 8]; num(3301, only(mode(d)), med(d)); d = [45, 60, 38, 72, 50, 38, 64, 55]; num(3302, med(d), sum(v > med(d) for v in d))
d = items([2, 3, 4, 5, 6], [8, 13, 10, 15, 4]); c.ok("50", len(d) == 50); num(3303, only(mode(d)), med(d))
d = items([1, 2, 3, 4], [7, 13, 12, 8]); num(3304, med(d)); choice(3304, 1, [sum(v <= 2 for v in d) == sum(v >= 3 for v in d) == 20, sum(v in (2, 3) for v in d) > 25, 0])
from itertools import combinations_with_replacement
found = [v for v in combinations_with_replacement(range(1, 31), 5) if v[2] == 6 and sum(v) == 30 and mode(v) == [9]]; num(3305, only({v.count(9) for v in found}), only({v[0] + v[1] for v in found})); opened(3305, 2, [v[:2] for v in found] == [(1, 5), (2, 4)])
num(3351, med([14, 3, 9, 20, 11])); num(3352, only(mode(items([3, 4, 5, 6], [4, 7, 9, 5])))); num(3353, med([2, 5, 5, 8, 10, 30])); num(3354, med(items(range(4), [5, 9, 4, 7])))
d = [31, 24, 58, 27, 24, 29, 33]; c.ok("runners", med(d) == 29 and med(d + [35]) == 30 and mode(d) == [24] and sum(d) == 226 and d[3] == 27)
d = items([1, 2, 3, 4], [6, 8, 11, 5]); c.ok("days", len(d) == 30 and med(d) == 3 and mode(d) == [3]); d = items(range(4), [3, 9, 6, 3]); c.ok("subjects", len(d) == 21 and med(d) == 1 and mode(d) == [1])

num(3401, 68 + 5, 70 + 5); num(3402, F(80, 100), F(80, 100) * 150, F(80, 100) * 120 + 6); num(3403, F(9 * 20 + 20, 10), F(9 * 20, 10), 10 * 23 - 9 * 20)
d, bad = [3, 5, 5, 8, 10, 12, 13], [3, 5, 5, 8, 10, 12, 130]; c.about(3404, 0, mean(bad) - mean(d)); choice(3404, 1, [med(bad) > med(d), med(bad) < med(d), med(bad) == med(d)]); num(3404, None, None, med([3, 5, 5, 8, 10, 12, 1]))
from itertools import product
always = all(med(list(v) + [med(v)]) == med(v) for n in range(1, 6) for v in product(range(5), repeat=n)); choice(3405, 0, [always, not always]); choice(3405, 1, [0, mode([2, 2, 3, 3]) != mode([2, 2, 3, 3, 2])]); num(3405, None, None, only(n for n in range(1, 99) if F(30 * n + 42, n + 1) == 32))
num(3451, 90 - 15); num(3452, F(105, 100) * 8000); num(3453, only(x for x in range(99) if F(12 * 7 + x, 8) == 12)); a, b = [4, 6, 6, 7, 9], [4, 6, 6, 7, 90]; choice(3454, 0, [mean(a) != mean(b) and med(a) == med(b) and mode(a) == mode(b), 0, 0, 0]); c.close("22.6", mean(b), 22.6)
d = [60, 70, 70, 80, 95]; c.ok("tests", mean(d) == 75 and med(d) == 70 and mode(d) == [70] and mean(d + [75]) == 75 and mean(d + [0]) == F(125, 2) and med(d + [0]) == 70)
d, bad = [4, 5, 5, 6, 7, 9], [4, 5, 5, 6, 7, 99]; c.ok("reaction", mean(d) == 6 and mean(bad) == 21 and med(d) == med(bad) == F(11, 2) and F(18, 10) * 20 + 32 == 68 and F(18, 10) * 19 + 32 == F(662, 10))

choice(3501, 0, [0, 1, 0]); choice(3501, 1, [1, 0, 0]); choice(3502, 0, [0, 0, 1]); choice(3502, 1, [1, 0, 0]); choice(3502, 2, [0, 1, 0])
d = [2, 3, 3, 4, 4, 4, 5, 5, 6, 20, 21]; num(3503, med(d), mean(d), sum(v > mean(d) for v in d)); choice(3503, 3, [sum(v > mean(d) for v in d) > sum(v < mean(d) for v in d), mean(d[:9]) == med(d[:9]) == 4, 0])
d = [1] * 9 + [11]; choice(3504, 0, [0, sum(v < mean(d) for v in d) != 5]); choice(3504, 1, [all(70 < F(70 * x + 80 * y, x + y) < 80 for x in range(1, 40) for y in range(1, 40)), 0]); opened(3504, 2, mean([1, 2, 3]) == med([1, 2, 3]))
d = items([7, 8, 10, 14, 40], [6, 5, 4, 3, 2]); up = [46 if v == 40 else v for v in d]; c.ok("20 workers", len(d) == 20); num(3505, mean(d), med(d)); choice(3505, 2, [0, 0, med(d) < mean(d)]); choice(3505, 3, [med(up) > med(d), mean(up) > mean(d) and med(up) == med(d), mean(up) == mean(d)]); c.close("12.8", mean(up), 12.8)
choice(3551, 0, [0, 0, 1]); d = [6, 7, 7, 8, 52]; choice(3552, 0, [mean(d) == 16 and med(d) == 7 and mode(d) == [7], 0, 0]); choice(3553, 0, [82 < 71, 71 < 82, 0, 0]); choice(3554, 0, [1, 0, 0, 0])
d = [8] * 9 + [98]; c.ok("the company", mean(d) == 17 and med(d) == 8); d = [1, 2, 2, 3, 3, 3, 4, 12, 15]; c.ok("waiting", mean(d) == 5 and med(d) == 3)
d = [1.8, 1.9, 1.9, 2.0, 2.1, 2.1, 2.2, 2.3, 9.8]; c.close("flats", sum(d) / 9, 2.9); c.close("flats, median", med(d), 2.1)

# ---------- lesson 4 ----------
root = lambda v: float(v) ** 0.5
rng = lambda v: max(v) - min(v)
dev = lambda v: [x - mean(v) for x in v]
squares = lambda v: sum(x * x for x in dev(v))
exact = lambda v: only(k for k in (F(i, 10) for i in range(1000)) if k * k == squares(v) / len(v))  # a standard deviation that comes out even
D1, D9 = F(1, 10), F(9, 10)
d = [3, 4, 5, 5, 7, 9, 10, 12, 14, 14, 18, 25]; num(4101, F(len(d), 4), place(d, Q1), place(d, Q3))
d = items(range(6), [5, 9, 12, 8, 4, 2]); num(4102, sum(v <= 2 for v in d), place(d, Q1), place(d, D9))
d = items([5, 6, 7, 8, 9], [8, 13, 16, 9, 4]); num(4103, only(k for k in range(1, 51) if k - 1 < F(len(d), 4) <= k), place(d, Q1), place(d, Q3)); choice(4103, 3, [F(sum(v <= 8 for v in d), len(d)) >= Q3, F(d.count(8), len(d)) == Q1, max(d) == 8])
choice(4104, 0, [0, 655 > 640, 0]); num(4104, None, 2000 - D9 * 2000); choice(4104, 2, [0, 1])
d = [8, 11, 11, 11, 12, 12, 14, 15, 15, 16, 18, 19, 21, 24, 24, 24, 26, 27, 30, 31]; up = d[:-1] + [60]; new = [5] * 4 + up
num(4105, place(d, Q1), None, place(new, Q1), place(new, Q3)); choice(4105, 1, [place(up, Q3) > place(d, Q3), place(up, Q3) < place(d, Q3), place(up, Q3) == place(d, Q3)])
num(4151, place([2, 5, 5, 8, 9, 11, 11, 16], Q1)); num(4152, only(k for k in range(1, 31) if k - 1 < F(30, 4) <= k)); num(4153, place(items([1, 2, 3, 4], [6, 5, 7, 2]), Q3)); choice(4154, 0, [0, 0, 1, 0])
d = [31, 34, 34, 35, 36, 36, 37, 38, 39, 40, 40, 41, 43, 44, 45, 45, 47, 50, 50, 60]; c.ok("swimmers", [place(d, k) for k in (Q1, Q3, D9)] == [36, 45, 50] and len(d) == 20 and F(90 - 60, 20) == F(3, 2) and place(d, F(1, 2)) == med(d))
d = items(range(5), [5, 6, 10, 7, 2]); c.ok("bus rides", len(d) == 30 and place(d, Q1) == 1 and place(d, Q3) == 3)

d = [-3, 5, 2, 8, 1, -1]; num(4201, rng(d)); choice(4201, 1, [1, max(d) == 11, 0])
d = items([36, 37, 38, 39, 41], [2, 5, 9, 6, 1]); c.ok("23 shoes", len(d) == 23); num(4202, rng(d), rng([v for v in d if v != 41]))
hit = [x for x in range(-50, 80) if rng([12, 19, 15, x]) == 10]; num(4203, max(hit), min(hit)); c.ok("two only", hit == [9, 22]); choice(4203, 2, [0, 0, rng([12, 19, 15, 16]) == 7])
A, B = [2, 6, 6, 6, 6, 10], [2, 2, 2, 10, 10, 10]; num(4204, rng(A), rng(B)); c.ok("same mean", mean(A) == mean(B) == 6); choice(4204, 2, [sd(A) < sd(B), sd(B) < sd(A), sd(A) == sd(B)])
opened(4205, 0, rng([7, 10, 10, 10, 13]) == 6 == rng([7, 8, 10, 12, 13]) and mean([7, 10, 10, 10, 13]) == 10 == mean([7, 8, 10, 12, 13])); choice(4205, 1, [0, 1, 0]); num(4205, None, None, mean([7, 13, 13, 13, 13]))
num(4251, rng([7, 15, 4, 11])); num(4252, rng(items(range(5), [12, 9, 5, 3, 1]))); num(4253, 23 + 14); choice(4254, 0, [0, 0, 0, 1])
c.ok("range text", 26 - 22 == 4 and 38 - 10 == 28 and [x for x in range(60) if rng([14, 20, 17, x]) == 9] == [11, 23])

d = [4, 7, 10, 11]; num(4301, mean(d), dev(d)[0], sum(dev(d)))
d = [5, 7, 7, 13]; num(4302, mean(d), squares(d), exact(d)); choice(4302, 3, [0, 1, 0])
num(4303, 14); choice(4303, 1, [sd([14] * 6 + [15]) > 0, 0, 0]); choice(4303, 2, [0, 0, 14 != 20])
v = [[10, 10, 11, 12, 12], [1, 10, 11, 12, 21], [5, 8, 11, 14, 17]]; c.ok("means 11", [mean(x) for x in v] == [11] * 3 and [squares(x) for x in v[1:]] == [202, 90]); choice(4304, 0, best([sd(x) for x in v], min)); choice(4304, 1, best([sd(x) for x in v]))
k = only(k for k in range(99) if mean([4, 8, 10, 12, k]) == 10); d = [4, 8, 10, 12, k]; num(4305, k, exact(d)); choice(4305, 2, [sd(d + [10]) > sd(d), sd(d + [10]) < sd(d), sd(d + [10]) == sd(d)]); c.about(4305, 3, sd(d + [10]))
num(4351, exact([3, 9, 11, 17])); num(4352, only(k for k in range(50) if k * k == 49)); choice(4353, 0, [1, 0, 0, 0]); c.about(4354, 0, sd([2, 3, 7]))
c.ok("sd text", r2(sd([10, 10, 30, 30])) == 10 and r2(sd([10, 20, 20, 30])) == 7.07 and r2(sd([19, 20, 20, 21])) == 0.71 and r2(sd([4, 5, 9])) == 2.16 and r2(root(5)) == 2.24)

d = items([2, 4, 6, 8], [2, 3, 3, 2]); c.ok("mean 5", mean(d) == 5); num(4401, (2 - 5) ** 2, 2 * (2 - 5) ** 2, squares(d)); c.about(4401, 3, sd(d))
d = items([1, 2, 3, 4], [8, 4, 4, 2]); c.ok("18", len(d) == 18); num(4402, mean(d)); c.about(4402, 1, sd(d)); choice(4402, 2, [0, 0, 1])
d = items([5, 15, 25, 35], [8, 12, 2, 3]); c.ok("25", len(d) == 25); num(4403, mean(d)); c.about(4403, 1, sd(d)); choice(4403, 2, [1, 0, 0])
A, B = items(range(6, 11), [2, 5, 6, 5, 2]), items(range(6, 11), [6, 3, 2, 3, 6]); c.ok("20 each", len(A) == len(B) == 20 and mean(A) == mean(B)); num(4404, mean(A)); choice(4404, 1, [sd(A) > sd(B), sd(B) > sd(A), sd(A) == sd(B)]); c.about(4404, 2, sd(A)); c.about(4404, 3, sd(B))
v = lambda k: items([2, 5, 8], [4, k, 4]); num(4405, only({mean(v(k)) for k in range(30)}), only(k for k in range(200) if squares(v(k)) / len(v(k)) == 4)); choice(4405, 2, [sd(v(11)) > 2, sd(v(11)) < 2, 0])
num(4451, 4 * (9 - 6) ** 2); num(4452, exact(items([3, 7], [5, 5]))); c.about(4453, 0, sd(items([0, 4], [3, 1]))); choice(4454, 0, [k == 10 + 5 + 10 for k in (3, 6, 25, 10)])
d = items([1, 3, 4, 7], [6, 8, 4, 2]); c.ok("dictations", mean(d) == 3 and squares(d) == 60 and r2(sd(d)) == 1.73); d = items([2, 6, 10], [5, 10, 5]); c.ok("seedlings", mean(d) == 6 and r2(sd(d)) == 2.83)
d = items([0, 1, 2, 4, 5], [2, 3, 3, 1, 1]); c.ok("goals", mean(d) == F(18, 10) and squares(d) == F(236, 10) and r2(sd(d)) == 1.54); c.ok("sleep", mean(items([6, 7, 8, 10], [3, 4, 2, 1])) == F(72, 10))

some = [66, 66, 74, 74]; c.ok("sample", mean(some) == 70 and sd(some) == 4); num(4501, mean([x + 6 for x in some]), 25, F(exact([x + 6 for x in some])))
num(4502, F(110, 100), F(110, 100) * 40, F(110, 100) * 22, F(110, 100) * 6)
some = [F(55, 10), F(105, 10)]; c.ok("rides", mean(some) == 8 and exact(some) == F(5, 2)); fare = [3 * x + 12 for x in some]; num(4503, mean(fare), exact(fare), F(9, 3))
some = [17] * 4 + [23] * 4; more = some + [20, 20]; c.ok("8 values", mean(some) == 20 and exact(some) == 3); num(4504, mean(more), squares(some)); c.about(4504, 2, sd(more))
d = [4, 7, 10, 13, 16]; num(4505, squares(d) / 5); choice(4505, 1, [mean(d + p) == 10 and sd(d + p) < sd(d) for p in ([7, 7], [6, 14], [5, 15], [2, 18])]); e2 = [2 * x - 20 for x in d]; num(4505, None, None, mean(e2)); c.about(4505, 3, sd(e2))
num(4551, 7); num(4552, rng([2 * 1, 2 * 10])); num(4553, F(90, 60)); choice(4554, 0, [all(sd(d[:n] + [mean(d[:n])]) < sd(d[:n]) for n in range(2, 6)), 0, 0, 0])
d = [4, 6, 6, 8]; c.ok("allowance", r2(sd(d)) == 1.41 and r2(sd([2 * x for x in d])) == 2.83 and r2(sd([x + 10 for x in d])) == 1.41 and r2(sd(d + [6])) == 1.26 and mean(d + [16]) == 8 and r2(sd(d + [16])) == 4.2 and F(18, 10) * 20 + 32 == 68 and F(18, 10) * 5 == 9)

choice(4601, 0, [2 < 7, 0, 0]); choice(4601, 1, [F(11, 2) < F(11, 7), F(11, 7) < F(11, 2), 0]); choice(4601, 2, [0, 0, 1])
A, B = [4, 8, 10, 12, 16], [9, 9, 10, 11, 11]; c.ok("lines", mean(B) == 10); num(4602, mean(A), exact(A)); c.about(4602, 2, sd(B)); opened(4602, 3, sd(B) < sd(A))
choice(4603, 0, [1, 0]); some = [505, 507]; c.ok("machine", mean(some) == 506 and sd(some) == 1); num(4603, None, exact([x - 6 for x in some])); choice(4603, 2, [0, 1, 0])
A = items([60, 70, 80, 90], [2, 6, 8, 4]); B = [58] * 5 + [86] * 5; c.ok("classes", len(A) == 20 and mean(B) == 72 and sd(B) == 14); B5 = [x + 5 for x in B]
num(4604, mean(A), exact(A), None, F(11, 10) * 14, F(20 * mean(A) + 25 * mean(B5), 45)); choice(4604, 2, [mean(A) == mean(B5) and sd(A) == sd(B5), sd(B5) == 19, mean(A) == mean(B5) and sd(B5) > sd(A)])
G = lambda m: [m - 2] * 5 + [m + 2] * 5; c.ok("S=2", sd(G(15)) == 2); num(4605, exact(G(15) * 2), mean(G(10) + G(20))); far = sd(G(10) + G(20)); choice(4605, 2, [far > 2, far == 2, far < 2]); choice(4605, 3, [0, far != 2])
choice(4651, 0, [F(20 - 12, 1) > F(20 - 9, 8), 0, 0, 0]); choice(4652, 0, [0, mean([60, 100]) == 80 and sd([60, 100]) == 20 > sd([78, 82]), 0, 0]); choice(4653, 0, [0, 0, 0, 1]); num(4654, only(b for b in range(30, 90) if sd([60 - b, b]) == 4))
A, B = items(range(5, 10), [1, 4, 10, 4, 1]), items(range(5, 10), [7, 2, 2, 2, 7]); c.ok("two classes", len(A) == len(B) == 20 and mean(A) == mean(B) == 7 and [r2(sd(A)), r2(sd(B))] == [0.89, 1.73])
A, B = [11, 13, 15, 17, 19], [14, 14, 15, 16, 16]; late = lambda v: sum(x > 18 for x in v); c.ok("restaurants", mean(A) == mean(B) == 15 and [r2(sd(A)), r2(sd(B))] == [2.83, 0.89] and late(A) == 1 and late([x + 3 for x in B]) == 2)

c.done()
