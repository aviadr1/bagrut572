"""Shared runner. Each topic script computes every answer from the problem data, then run() compares with the site's data."""
import json, math, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def load(topic):
    js = f"import('./src/data/exercises/{topic}.ts').then(m=>process.stdout.write(JSON.stringify(m.default)))"
    out = subprocess.run(["node", "--experimental-strip-types", "--no-warnings", "-e", js], cwd=ROOT, capture_output=True, check=True)
    return json.loads(out.stdout.decode("utf8"))


def run(topic, answers, examples):
    """answers: {'<nn>/<part index>': value}. A choice answer is given as the correct option index; open parts as True after a check."""
    sys.stdout.reconfigure(encoding="utf8")
    bad, seen, kinds = [], set(), {}
    for ex in load(topic):
        for i, part in enumerate(ex["parts"]):
            key = f"{ex['id'].rsplit('-', 1)[1]}/{i}"
            seen.add(key)
            a = part["answer"]
            kinds[a["kind"]] = kinds.get(a["kind"], 0) + 1
            if key not in answers:
                bad.append(f"{key}: no independent computation")
                continue
            got = answers[key]
            if a["kind"] == "open":
                ok = got is True
            elif a["kind"] == "choice":
                ok = got == a["correct"]
            else:
                want = complex(a["re"], a["im"]) if a["kind"] == "complex" else complex(a["value"])
                ok = abs(complex(got) - want) <= max(a.get("tol") or 0, 1e-9 * max(1, abs(want)))
            if not ok:
                bad.append(f"{key}: computed {got}, stored {a}")
    bad += [f"{k}: computed but not on the site" for k in answers if k not in seen]
    bad += [f"example: {name}" for name, ok in examples.items() if not ok]
    print(f"{topic}: {len(seen)} parts {kinds}, {len(examples)} lesson facts, {len(bad)} problems")
    for b in bad:
        print("  ", b)
    sys.exit(bool(bad))


def close(a, b, tol=1e-9):
    return abs(complex(a) - complex(b)) <= tol * max(1, abs(complex(b)))


def cis(deg):
    d = math.radians(deg)
    return complex(math.cos(d), math.sin(d))
