"""Recomputes the answer of every `input` step in the guided lessons of g10-trig, with coordinates or by search, and compares value and display.
Numbers inside the texts are checked by scripts/verify/g10-trig-text.py. Usage: python scripts/verify/interactive/g10-trig.py"""
import json, pathlib, subprocess, sys
from math import acos, asin, atan, atan2, cos, degrees, hypot, radians, sin, sqrt, tan
sys.stdout.reconfigure(encoding="utf-8")
ROOT = pathlib.Path(__file__).resolve().parents[3]
# bun, because these files import each other without an extension; only numbers are read, so its problem with Hebrew does not matter
code = """const fs=require('fs');const d='./src/data/interactive/g10-trig/';const o={};for(const l of fs.readdirSync(d))for(const f of fs.readdirSync(d+l)){const g=(await import(d+l+'/'+f)).default;o[l+'/'+f.replace('.ts','')]=g.steps.filter(s=>s.kind==='input').map(s=>s.answer);}process.stdout.write(JSON.stringify(o));"""
got = json.loads(subprocess.run(["bun", "-e", code], cwd=ROOT, capture_output=True, check=True).stdout)
S, C, T = (lambda d: sin(radians(d))), (lambda d: cos(radians(d))), (lambda d: tan(radians(d)))
def find(f, lo, hi):
    up = f(hi) > f(lo)
    for _ in range(200):
        m = (lo + hi) / 2
        if (f(m) > 0) == up: hi = m
        else: lo = m
    return lo
def ang(a, o, b):
    d = abs(degrees(atan2(a[1] - o[1], a[0] - o[0]) - atan2(b[1] - o[1], b[0] - o[0]))) % 360
    return min(d, 360 - d)

want = {
    "01-ratios/01-why-fixed": [],
    "01-ratios/02-find-a-side": [sqrt(121 - (11 * S(42)) ** 2), find(lambda x: atan(x / 4) - radians(58), 0, 99)],
    "01-ratios/03-find-an-angle": [ang((10, 0), (0, 0), (10, 6)), ang((4, 0), (0, 0), (4, sqrt(17**2 - 16)))],
    "02-values/01-growing-angle": [],
    "02-values/02-special-angles": [sqrt(18**2 - 81)],
    "02-values/03-identities": [cos(asin(.28))],
    "02-values/04-combined": [find(lambda h: ang((99, 0), (0, 0), (5, h)) - 60, 0, 99)],
    "03-shapes/01-isosceles": [hypot(12 - 12 * C(50), 12 * S(50)), find(lambda d: d - ang((2.5, sqrt(49 - 6.25)), (0, 0), (5, 0)), 0, 180)],
    "03-shapes/02-rectangle-and-rhombus": [ang((8, 5), (0, 0), (8, 0)), ang((0, 5), (-8, 0), (0, -5))],
    "03-shapes/03-trapezoid": [hypot(2.5, find(lambda y: ang((2.5, y), (0, 0), (12, 0)) - 64, 0, 99)), ang((9, 6), (13, 0), (0, 0))],
    "03-shapes/04-area-with-sine": [5 * 8 * S(180 - 100 - 38) / 2, find(lambda d: 7 * 10 * S(d) / 2 - 28, 0, 90)],
    "03-shapes/05-obtuse-angle": [12 * 7 * S(115) / 2, find(lambda d: 10 * 13 * S(d) / 2 - 39, 90, 180)],
    "03-shapes/06-with-letters": [hypot(9 - 9 * C(60), 9 * S(60))],
    "03-shapes/07-combined": [ang((0, 12), (5, 0), (0, 0)) + 35],
    "01-ratios/04-combined": [sqrt(81 - (9 * C(48)) ** 2), ang((0, 0), (11, 0), (0, 9 * S(48)))],
}
bad = [f"{k}: not checked" for k in got if k not in want] + [f"{k}: no such unit" for k in want if k not in got]
n = 0
for k, w in want.items():
    g = got.get(k, [])
    if len(g) != len(w): bad.append(f"{k}: {len(g)} inputs, {len(w)} checked"); continue
    for i, (a, v) in enumerate(zip(g, w)):
        n += 1; tol = a.get("tol", 0); text = a["display"].replace("^\\circ", "")
        if abs(a["value"] - v) > 1e-9 * max(1, abs(v)): bad.append(f"{k}[{i}]: {a['value']} but computed {v}")
        try: shown = float(text)
        except ValueError: continue
        if abs(shown - v) > (0.00501 if tol else 1e-9): bad.append(f"{k}[{i}]: shows {shown}, computed {v}")
print(f"{len(got)} guided lessons, {n} answers"); print("\n".join(bad) if bad else "ok"); raise SystemExit(1 if bad else 0)
