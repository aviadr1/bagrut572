"""Shared runner for the short exercises in src/data/exercises/drills.
run('sequences', {'d01': value, ...}): every answer is computed from the problem data.
A choice item is given as a list with the truth of each option; exactly one must be true and it must be the stored one.
The LaTeX that the student sees is evaluated too, and compared with the stored value."""
import json, re, subprocess, sys
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[3]
sys.stdout.reconfigure(encoding="utf8")
sys.path.insert(0, str(ROOT / "scripts" / "verify"))


def load(topic):
    js = f"import('./src/data/exercises/drills/{topic}.ts').then(m=>process.stdout.write(JSON.stringify(m.default)))"
    out = subprocess.run(["node", "--no-warnings", "-e", js], cwd=ROOT, capture_output=True, check=True)
    return json.loads(out.stdout.decode("utf8"))


def latex_value(s):
    deg = "circ" in s
    s = re.sub(r"\\text\{cis\}\\?,?", " cis", s)
    s = re.sub(r"\^\{?\\circ\}?|\\[,;!%]|\\left|\\right", "", s)
    s = re.sub(r"\\(dfrac|tfrac)", r"\\frac", s)
    s = re.sub(r"\\sqrt(\d)", r"\\sqrt{\1}", s)
    s = re.sub(r"\\frac(\d)(\d)", r"\\frac{\1}{\2}", s)
    s = re.sub(r"\\sqrt\[(\d+)\]\{([^{}]*)\}", r"((\2)**(1/(\1)))", s)
    for _ in range(8):
        s = re.sub(r"\\sqrt\{([^{}]*)\}", r"(sqrt(\1))", s)
        s = re.sub(r"\\frac\{([^{}]*)\}\{([^{}]*)\}", r"((\1)/(\2))", s)
        s = re.sub(r"\^\{([^{}]*)\}", r"**(\1)", s)
        s = re.sub(r"e\^(\w)", r"e**\1", s)
        s = re.sub(r"\\log_\{?(\d+)\}?\s*\{?(\d+)\}?", r"(log(\2)/log(\1))", s)
        s = re.sub(r"\\ln\s*(\d+)", r"(log(\1))", s)
    s = re.sub(r"\\ln\s*\(", "log(", s).replace(r"\cdot", "*").replace(r"\pi", "(pi)").replace("^", "**")
    s = re.sub(r"\\(sin|cos|tan)\s*\(?(\d+)\)?", r"(\1(pi*\2/180))", s)
    s = re.sub(r"cis\s*\(?(-?\d+)\)?", r"(cos(pi*(\1)/180)+I*sin(pi*(\1)/180))", s)
    s = re.sub(r"(?<![a-z])i(?![a-z])", "(I)", s)
    s = re.sub(r"(?<![a-z])e(?![a-z])", "(E)", s)
    s = re.sub(r"(\d|\)|(?<![a-z])[a-z](?![a-z]))\s*(?=\()", r"\1*", s)
    s = re.sub(r"\)\s*(\d)", r")*\1", s)
    return complex(sp.N(sp.sympify(s, rational=not deg))), deg


def run(topic, answers, extra=()):
    bad, seen, kinds = [], set(), {}
    data = load(topic)
    for ex in data:
        key = ex["id"].rsplit("-", 1)[1]
        seen.add(key)
        a = ex["parts"][0]["answer"]
        kinds[a["kind"]] = kinds.get(a["kind"], 0) + 1
        if key not in answers:
            bad.append(f"{key}: not verified"); continue
        got = answers[key]
        if a["kind"] == "choice":
            t = [bool(x) for x in got] if isinstance(got, (list, tuple)) else None
            if t is None or len(t) != len(a["options"]) or [i for i, x in enumerate(t) if x] != [a["correct"]]:
                bad.append(f"{key}: options {got}, stored {a['correct']} of {len(a['options'])}")
            continue
        got = complex(got)
        want = complex(a["re"], a["im"]) if a["kind"] == "complex" else complex(a["value"])
        tol = max(a.get("tol") or 0, 1e-9 * max(1, abs(want)))
        if abs(got - want) > tol:
            bad.append(f"{key}: computed {got}, stored {want}")
        try:
            shown, _ = latex_value(a["display"])
        except Exception as e:
            bad.append(f"{key}: cannot read display {a['display']}: {str(e)[:80]}"); continue
        if abs(shown - want) > tol:
            bad.append(f"{key}: shown {a['display']} = {shown}, stored {want}")
    bad += [f"{k}: computed but not on the site" for k in answers if k not in seen]
    bad += [f"extra check failed: {name}" for name, ok in extra if not ok]
    split = len({e["from"] for e in data if e.get("from")})
    print(f"drills/{topic}: {len(seen)} exercises {kinds}, {split} long exercises split, {len(bad)} problems")
    for b in bad:
        print("  ", b)
    sys.exit(bool(bad))


def smallest(cond, start=1, stop=10**6):
    return next(n for n in range(start, stop) if cond(n))


def same(f, options, tests=(0.3, 1.7, 2.4)):
    """Truth of each option: equal to f at all test points."""
    return [all(abs(complex(f(t)) - complex(g(t))) < 1e-9 * max(1, abs(complex(f(t)))) for t in tests) for g in options]
