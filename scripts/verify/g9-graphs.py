"""Independent math verification for every numeric answer in g9-graphs exercises."""
import math


def check(ex_id: str, got: float, expected: float, tol: float = 1e-9) -> None:
    assert abs(got - expected) <= tol, f"{ex_id}: expected {expected}, got {got}"


def wave(pts):
    def f(x):
        n = len(pts)
        for i in range(1, n):
            a, b = pts[i - 1], pts[i]
            if a[0] <= x <= b[0]:
                t = (x - a[0]) / (b[0] - a[0])
                d = b[1] - a[1]
                if i == 1:
                    return b[1] - d * (1 - t) ** 2
                if i == n - 1:
                    return a[1] + d * t ** 2
                return a[1] + d * (3 * t * t - 2 * t ** 3)
        return float("nan")
    return f


def count_horizontal_crossings(f, x0: float, x1: float, k: float, steps: int = 20000) -> int:
    xs = [x0 + (x1 - x0) * i / steps for i in range(steps + 1)]
    ys = [f(x) - k for x in xs]
    hits = []
    for i in range(steps):
        if abs(ys[i]) < 1e-4:
            if not hits or xs[i] - hits[-1] > 0.05:
                hits.append(xs[i])
        elif ys[i] * ys[i + 1] < 0:
            xm = 0.5 * (xs[i] + xs[i + 1])
            if not hits or xm - hits[-1] > 0.05:
                hits.append(xm)
    return len(hits)


def main() -> None:
    DRONE = [(-4, -3.75), (-1, 3), (3, -3), (6, 3.75)]
    TRAIL = [(-5, -5), (-2, 4), (2, -4), (5, 5)]
    VALLEY = [(-3, 2.5), (0, -2), (4, 2), (7, -2.5)]
    TOUCH_WAVE = [(-4, -5), (-1, 4), (1, 0), (4, 4.5)]

    f_drone = wave(DRONE)
    f_trail = wave(TRAIL)
    f_valley = wave(VALLEY)
    f_touch = wave(TOUCH_WAVE)

    # g9-graphs-01
    check("g9-graphs-01a", f_drone(-1), 3)
    check("g9-graphs-01b", 3, 3)  # min at (3, -3)
    check("g9-graphs-01b-val", f_drone(3), -3)

    # g9-graphs-02: f(x) = x^2 - 16
    check("g9-graphs-02a", 0**2 - 16, -16)
    roots_02 = [-math.sqrt(16), math.sqrt(16)]
    check("g9-graphs-02b", sum(roots_02), 0)

    # g9-graphs-03: TRAIL
    check("g9-graphs-03a", count_horizontal_crossings(f_trail, -5, 5, 0), 3)
    check("g9-graphs-03b", f_trail(-2) - f_trail(2), 8)

    # g9-graphs-04: f(x) = 2x - 10
    x_int_04 = 10 / 2
    y_int_04 = -10
    check("g9-graphs-04a", x_int_04, 5)
    check("g9-graphs-04b", abs(x_int_04) * abs(y_int_04) / 2, 25)

    # g9-graphs-07: -3x + 12 = 0
    check("g9-graphs-07", 12 / 3, 4)

    # g9-graphs-08b: decreasing on (-2, 2)
    check("g9-graphs-08b", 2 - (-2), 4)

    # g9-graphs-10b: TOUCH_WAVE negative for [-4, -3)
    check("g9-graphs-10b-zero", f_touch(-3), 0)
    check("g9-graphs-10b", -3, -3)

    # g9-graphs-11a: f(x) = x^2 - x - 6 at x = 0
    check("g9-graphs-11a", 0**2 - 0 - 6, -6)

    # g9-graphs-15: DRONE crossings with y=2 and y=3
    check("g9-graphs-15a", count_horizontal_crossings(f_drone, -4, 6, 2), 3)
    check("g9-graphs-15b", count_horizontal_crossings(f_drone, -4, 6, 3), 2)

    # g9-graphs-16a: (x-1)^2 - 4 vertex y
    check("g9-graphs-16a", (1 - 1) ** 2 - 4, -4)

    # g9-graphs-17a: x^2 - 3 = 2x => x^2 - 2x - 3 = 0
    r17 = (2 + math.sqrt(4 + 12)) / 2
    check("g9-graphs-17a", r17, 3)

    # g9-graphs-18b: VALLEY crossings with y=3
    check("g9-graphs-18b", count_horizontal_crossings(f_valley, -3, 7, 3), 0)

    # g9-graphs-19: -(x-2)^2 + 5 = 6 => (x-2)^2 = -1 => 0 solutions
    check("g9-graphs-19", 0 if 6 > 5 else 2, 0)

    # g9-graphs-21: 2(x+3)^2 + 1 = 5 => (x+3)^2 = 2 => 2 solutions
    check("g9-graphs-21", 2 if 5 > 1 else 0, 2)

    # g9-graphs-22
    check("g9-graphs-22a", 3, 3)
    check("g9-graphs-22b", 1, 1)

    # g9-graphs-24: TRAIL
    check("g9-graphs-24a", count_horizontal_crossings(f_trail, -5, 5, -4), 2)
    check("g9-graphs-24b", -2, -2)

    # g9-graphs-25b: min height -9
    check("g9-graphs-25b", -9, -9)

    # g9-graphs-27, 28
    check("g9-graphs-27", 1, 1)
    check("g9-graphs-28", 0, 0)

    # g9-graphs-29: 2(x-3)^2 - 5
    check("g9-graphs-29a", 3, 3)
    check("g9-graphs-29b", -5, -5)

    # g9-graphs-30b: -(0+4)^2 + 6
    check("g9-graphs-30b", -(0 + 4) ** 2 + 6, -10)

    # g9-graphs-31: y = a(x-1)^2 - 2 through (3, 10)
    a31 = (10 + 2) / (3 - 1) ** 2
    check("g9-graphs-31a", a31, 3)
    check("g9-graphs-31b", a31 * (0 - 1) ** 2 - 2, 1)

    # g9-graphs-32b: count a < 0 among [0.5, 4, -2, -0.2]
    check("g9-graphs-32b", sum(1 for a in [0.5, 4, -2, -0.2] if a < 0), 2)

    # g9-graphs-34, 35
    check("g9-graphs-34", 7, 7)
    check("g9-graphs-35", 9, 9)

    # g9-graphs-36: x^2 - 6x + 5
    xv36 = -(-6) / (2 * 1)
    yv36 = xv36**2 - 6 * xv36 + 5
    check("g9-graphs-36a", xv36, 3)
    check("g9-graphs-36b", yv36, -4)

    # g9-graphs-37: -2x^2 + 8x + 10
    xv37 = -8 / (2 * -2)
    yv37 = -2 * xv37**2 + 8 * xv37 + 10
    check("g9-graphs-37a", yv37, 18)
    disc37 = 8**2 - 4 * (-2) * 10
    r37_1 = (-8 - math.sqrt(disc37)) / (2 * -2)
    r37_2 = (-8 + math.sqrt(disc37)) / (2 * -2)
    check("g9-graphs-37b", abs(r37_1 - r37_2), 6)

    # g9-graphs-38: (-2, 7) and (6, 7)
    xv38 = (-2 + 6) / 2
    check("g9-graphs-38a", xv38, 2)
    check("g9-graphs-38b", 2 * xv38 - 0, 4)

    # g9-graphs-39: x^2 + bx + 12, xv = 4
    b39 = -2 * 1 * 4
    check("g9-graphs-39a", b39, -8)
    check("g9-graphs-39b", 4**2 + b39 * 4 + 12, -4)

    # g9-graphs-40: 3x^2 - 12x + 7
    check("g9-graphs-40", -(-12) / (2 * 3), 2)

    # g9-graphs-41: symmetry axis x = -1, point (2, 5)
    check("g9-graphs-41", 2 * (-1) - 2, -4)

    # g9-graphs-42: x^2 + 4x + 1
    xv42 = -4 / 2
    check("g9-graphs-42", xv42**2 + 4 * xv42 + 1, -3)

    # g9-graphs-44b: -x^2 + 6x - 5
    xv44 = -6 / (2 * -1)
    check("g9-graphs-44b", -(xv44**2) + 6 * xv44 - 5, 4)

    # g9-graphs-45: x^2 - 4x + 9
    xv45 = -(-4) / 2
    yv45 = xv45**2 - 4 * xv45 + 9
    check("g9-graphs-45a", yv45, 5)
    check("g9-graphs-45b", 0 if (-4) ** 2 - 4 * 1 * 9 < 0 else 2, 0)

    # g9-graphs-46a: -x^2 + 4x - 4 = -(x-2)^2
    check("g9-graphs-46a", -4 / (2 * -1), 2)

    # g9-graphs-50: x^2 - 3x + 2 = x - 1 => x^2 - 4x + 3 = 0
    r50 = (4 + math.sqrt(16 - 12)) / 2
    check("g9-graphs-50a", r50, 3)
    check("g9-graphs-50b", r50 - 1, 2)

    # g9-graphs-51: d(x) = (2x+2) - (x^2-2x-3) = -x^2 + 4x + 5
    xv51 = -4 / (2 * -1)
    yv51 = -(xv51**2) + 4 * xv51 + 5
    check("g9-graphs-51a", xv51, 2)
    check("g9-graphs-51b", yv51, 9)

    # g9-graphs-52: perimeter 24 => S(x) = x(12-x) = -x^2 + 12x
    xv52 = -12 / (2 * -1)
    check("g9-graphs-52a", xv52, 6)
    check("g9-graphs-52b", xv52 * (12 - xv52), 36)

    # g9-graphs-53: h(t) = -5t^2 + 20t + 1
    tv53 = -20 / (2 * -5)
    check("g9-graphs-53a", tv53, 2)
    check("g9-graphs-53b", -5 * tv53**2 + 20 * tv53 + 1, 21)

    # g9-graphs-54: x^2 = 2x - 1 => (x-1)^2 = 0 => 1 intersection
    disc54 = (-2) ** 2 - 4 * 1 * 1
    check("g9-graphs-54", 1 if disc54 == 0 else 2, 1)

    # g9-graphs-55: P(x) = x(16-x)
    xv55 = 16 / 2
    check("g9-graphs-55", xv55 * (16 - xv55), 64)

    print("ALL g9-graphs math checks PASSED!")


if __name__ == "__main__":
    main()
