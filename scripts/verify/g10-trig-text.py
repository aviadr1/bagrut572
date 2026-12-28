"""Recomputes every numeric equality written in the topic g10-trig: lessons, guided lessons, exercises, formulas, ideas.

A chain such as AC=\\frac{14\\sin36^\\circ}{\\sin55^\\circ}\\approx10.05 is cut at = and \\approx; neighbours that are both numbers must agree
(\\approx: up to the last digit shown). Wrong lines that students are asked to find are listed in WRONG. Usage: python scripts/verify/g10-trig-text.py [-v]
"""
from _bank import reading_text
import math, pathlib, re, sys
sys.stdout.reconfigure(encoding="utf-8")
ROOT = pathlib.Path(__file__).resolve().parents[2]
FILES = [f for g in ("src/content/lessons/g10-trig/**/*.mdx", "src/content/lessons/g10-trig/*.mdx", "src/content/ideas/g10-trig/*.mdx", "src/content/ideas/g10-trig.mdx", "src/content/formulas/g10-trig*.mdx",
         "src/data/exercises/banks/g10-trig.json", "src/data/guides/g10-trig/**/*.json", "src/data/interactive/g10-trig/**/*.ts", "src/data/topics/g10-trig/*.ts", "src/components/ideas/g10-trig/*.ts") for f in ROOT.glob(g)]
# deliberate mistakes: (left, right) as written
WRONG = {(r"\sin60^\circ", r"\frac12"), (r"\sin60^\circ", "1"), (r"\sin20^\circ", r"\sin70^\circ"), (r"\sin20^\circ", r"\cos20^\circ"), (r"\sin60^\circ", r"2\sin30^\circ"),
         (r"\sin40^\circ", r"2\cdot\sin20^\circ"), (r"8\sin60^\circ", "6.93"), (r"\sqrt3", "1.7320508")}


def group(s, i):
    """The {...} group or the single character at i."""
    if s[i] != "{": return s[i], i + 1
    d = 0
    for j in range(i, len(s)):
        d += (s[j] == "{") - (s[j] == "}")
        if d == 0: return s[i + 1 : j], j + 1
    raise ValueError
def py(s):
    """LaTeX to a Python expression; raises when it is not a number."""
    s = re.sub(r"\\left|\\right|\\,|\\;|\\!|&|\s|\\text\{[^{}]*\}", "", s).replace("\\dfrac", "\\frac").replace("\\tfrac", "\\frac").replace("−", "-")
    out, i = "", 0
    def times():
        nonlocal out
        if out and (out[-1].isdigit() or out[-1] in ").") : out += "*"
    while i < len(s):
        if s.startswith("\\frac", i):
            a, j = group(s, i + 5); b, i = group(s, j)
            if out and out[-1].isdigit(): raise ValueError("mixed number")
            times(); out += f"(({py(a)})/({py(b)}))"
        elif s.startswith("\\sqrt", i): a, i = group(s, i + 5); times(); out += f"sqrt({py(a)})"
        elif m := re.match(r"\\(sin|cos|tan)\^\{-1\}", s[i:]):
            i += m.end(); m2 = re.match(r"\(", s[i:])
            if not m2: raise ValueError
            d = 0
            for j in range(i, len(s)):
                d += (s[j] == "(") - (s[j] == ")")
                if d == 0: break
            times(); out += f"a{m[1]}({py(s[i + 1 : j])})"; i = j + 1
        elif m := re.match(r"\\(sin|cos|tan)(\^2)?\(?(-?[\d.]+)(?:\^\\circ|°)\)?", s[i:]):
            times(); out += f"{m[1]}({m[3]})" + ("**2" if m[2] else ""); i += m.end()
        elif s.startswith("\\cdot", i): out += "*"; i += 5
        elif s.startswith("^\\circ", i): i += 6
        elif s[i] == "^": a, i = group(s, i + 1); out += f"**({py(a)})"
        elif s[i] in "(": times(); out += "("; i += 1
        elif s[i].isdigit() or s[i] == ".":
            m = re.match(r"\d*\.?\d+|\d+", s[i:])
            if out and out[-1] == ")": out += "*"
            out += m[0]; i += len(m[0])
        elif s[i] in "+-)": out += s[i]; i += 1
        else: raise ValueError(s[i:])
    return out
ENV = {"sqrt": math.sqrt, "sin": lambda d: math.sin(math.radians(d)), "cos": lambda d: math.cos(math.radians(d)), "tan": lambda d: math.tan(math.radians(d)),
       "asin": lambda v: math.degrees(math.asin(v)), "acos": lambda v: math.degrees(math.acos(v)), "atan": lambda v: math.degrees(math.atan(v)), "__builtins__": {}}
def number(s):
    s = s.strip().rstrip(".,;:")
    if not s: return None
    try: return float(eval(py(s), ENV))
    except Exception: return None


bad, count = [], 0
for f in dict.fromkeys(FILES):
    text = reading_text(f)
    text = re.sub(r"\$\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}", " CODE ", text)
    for block in re.findall(r"\$\$(.+?)\$\$|\$([^$\n]+)\$", text, re.S):
        for line in re.split(r"(?<=[^=x])&(?=[^=\\])|(?<=\d)\s*& (?=\\)|\\\\(?:\[[^\]]*\])?|\\q?quad|\\Rightarrow|\\begin\{\w+\}|\\end\{\w+\}|\\lt|\\gt|\\le|\\ge|(?<!\d),|,(?!\d)", block[0] or block[1]):
            parts = re.split(r"(\\approx|=)", line)
            for k in range(1, len(parts), 2):
                a, b = number(parts[k - 1]), number(parts[k + 1])
                # f(x) = approx: compare with the first number of the chain when the direct neighbour is not a number
                if a is None or b is None: continue
                count += 1; shown = parts[k + 1].strip().rstrip(".,;:").replace("^\\circ", "").strip()
                m = re.fullmatch(r"-?\d+(?:\.(\d+))?(?:\\text.*)?", shown); tol = 0.501 * 10 ** -len(m[1] or "") if parts[k] == "\\approx" and m else 1e-9 * max(1, abs(b)) if parts[k] == "=" else 0.006
                key = (parts[k - 1].strip(), parts[k + 1].strip())
                if "-v" in sys.argv: print(f.name, *key)
                if abs(a - b) > tol and key not in WRONG: bad.append(f"{f.relative_to(ROOT)}: {key[0]} {parts[k]} {key[1]} but {a:.5f} and {b:.5f}")
print(f"{len(dict.fromkeys(FILES))} files, {count} equalities"); print("\n".join(bad) if bad else "ok"); raise SystemExit(1 if bad else 0)
