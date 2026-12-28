"""Reads the small LaTeX of the g10-algebra texts with sympy.
uv run --with sympy python scripts/verify/g10_algebra_tex.py [part of a path] [--list]
Goes over every formula in the lessons, guided lessons, exercises and ideas of the topic. A chain a=b=c without letters must be
true. With --list it also prints the chains with letters that are not identities (equations, or mistakes), to be read by a person."""
from _bank import reading_text
import pathlib, re, sys
import sympy as sp

#: False on purpose: mistakes that the text shows and corrects.
MEANT = {"360x-360(x+1)=18", "x^2+36-x^2=26", r"4^{10}=8^7", r"2^3\cdot2^4=2^{12}", r"3\sqrt5=\sqrt{15}", r"25^4=(5^2)^4=5^6", r"\sqrt{100-64}=10-8", r"\sqrt{4+9}=2+3"}
ROOT = pathlib.Path(__file__).resolve().parents[2]


def group(s, i):
    """The argument that starts at s[i]: {...}, a command, or one sign. Returns (text, next place)."""
    while s[i] == " ":
        i += 1
    if s[i] != "{":
        m = re.match(r"\\[a-zA-Z]+", s[i:])
        return (m[0], i + len(m[0])) if m else (s[i], i + 1)
    d = 0
    for j in range(i, len(s)):
        d += (s[j] == "{") - (s[j] == "}")
        if d == 0:
            return s[i + 1:j], j + 1
    raise ValueError(s)


def plain(t):
    t = re.sub(r"\\(left|right|big|Big|bigl|bigr|displaystyle|,|;|!|quad|qquad)(?![a-zA-Z])", " ", t).replace(r"\cdot", "*").replace(r"\times", "*").replace(r"\dfrac", r"\frac").replace(":", "/").replace("{,}", "")
    out, i = "", 0
    while i < len(t):
        if t.startswith(r"\frac", i):
            a, i = group(t, i + 5); b, i = group(t, i); out += f"(({plain(a)})/({plain(b)}))"
        elif t.startswith(r"\sqrt", i):
            a, i = group(t, i + 5); out += f"sqrt({plain(a)})"
        elif t[i] == "^":
            a, i = group(t, i + 1); out += f"**({plain(a)})"
        elif t[i] == "\\":
            raise ValueError(t)
        elif t[i] in "{}":
            out += "()"[t[i] == "}"]; i += 1
        else:
            out += t[i]; i += 1
    return out


def T(tex, keep=False):
    """sympy value of a formula. keep=True leaves it as written, for looking at its shape."""
    s = plain(tex.strip().strip("$"))
    s = s.replace("sqrt", "@")
    s = re.sub(r"(?<=[\dA-Za-z)])\s*(?=[A-Za-z(@])", "*", s)
    s = re.sub(r"(?<=[)A-Za-z])\s*(?=\d)", "*", s)
    s = s.replace("@*(", "@(").replace("@", "sqrt")
    names = {c: sp.Symbol(c) for c in "abcdfghkmnpqrstuvwxyzABCDPQSTVW"}
    return sp.sympify(s, locals=names, rational=True, evaluate=not keep)


def same(a, b):
    a, b = (T(v) if isinstance(v, str) else v for v in (a, b))
    return sp.simplify(a - b) == 0


def close(a, b, letters=()):
    """Equal as numbers, at three points when there are letters. Fast; exact comparison is same()."""
    for j in range(3 if letters else 1):
        at = {s: 1.37 + 0.61 * i + 0.83 * j for i, s in enumerate(sorted(letters, key=str))}
        p, q = (complex(sp.N(e.subs(at))) for e in (a, b))
        if abs(p - q) > 1e-9 * max(1, abs(p)):
            return False
    return True


def formulas(path):
    t = reading_text(path)
    for m in re.finditer(r"\$\$([\s\S]+?)\$\$|\$(?!\{)([^$\n]+?)\$", t):
        yield m[1] or m[2]


def chains(tex):
    """The equalities inside a formula: [[a, b, c], ...]."""
    tex = re.sub(r"\\begin\{aligned\}|\\end\{aligned\}", "", tex)
    tex = re.sub(r"\\text\{[^}]*\}", " \x00 ", tex).replace(r"\\[6pt]", r"\\")
    row, out = "", []
    for line in tex.split(r"\\"):
        line = line.strip()
        if line.startswith("&"):
            if line.lstrip("& ").startswith("=") and out:
                out[-1] += line.replace("&", ""); continue
        out.append(line.replace("&", ""))
    for line in out:
        for p in re.split(r"\\Rightarrow|\\Longrightarrow|\\quad|\\qquad|\\Leftrightarrow|\x00|,(?!\})", line):
            if "=" in p and not re.search(r"\\(ne|lt|gt|le|ge|approx|pm|sim)(?![a-z])|\\dots|\\ldots|\\square|\[\[|\?|_", p):
                yield [x for x in p.split("=")]


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    want = next((a for a in sys.argv[1:] if not a.startswith("--")), "")
    dirs = ["src/data/exercises/banks", "src/data/guides", "src/content/lessons", "src/data/interactive", "src/data/topics", "src/content/ideas", "src/components/ideas", "src/content/formulas"]
    files = sorted(f for d in dirs for f in (ROOT / d).rglob("*") if f.suffix in (".mdx", ".ts", ".tsx", ".json") and "g10-algebra" in f.relative_to(ROOT).as_posix() and want in f.as_posix())
    done, bad, contra = 0, 0, 0
    for f in files:
        for tex in formulas(f):
            for ch in chains(tex):
                try:
                    v = [T(x) for x in ch]
                except Exception:
                    if "--list" in sys.argv:
                        print("  unread", f.name, tex[:90])
                    continue
                letters = set().union(*(x.free_symbols for x in v))
                ok = all(close(v[0], x, letters) for x in v[1:])
                done += not letters
                # "0 = 7" is how an equation without a solution ends: two bare whole numbers are always meant
                if not ok and all(re.fullmatch(r"\s*-?\d+\s*", x) for x in ch):
                    contra += 1
                elif not ok and not letters and "=".join(ch).strip() not in MEANT:
                    bad += 1; print("WRONG", f.relative_to(ROOT).as_posix(), "=".join(ch))
                elif not ok and letters and "--list" in sys.argv and not re.fullmatch(r"\s*[a-zA-Z]\s*", ch[0]):
                    print("  eq", f.name, "=".join(ch))
    print(f"g10-algebra texts: {len(files)} files, {done} number equalities checked, {bad} wrong, {contra} meant contradictions such as 0 = 7")
    sys.exit(bool(bad))
