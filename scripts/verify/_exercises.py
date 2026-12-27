"""Shared by the vectors / space / analytic checks: loads exercises from TypeScript and compares them with computed answers.

Loading uses node, not Bun (Bun mangles Hebrew inside String.raw).
"""
import json, pathlib, re, subprocess, sys
import sympy as sp

ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.stdout.reconfigure(encoding="utf-8")


def load(topic):
    path = f"topics/{topic}/exercises.ts" if (ROOT / f"src/data/topics/{topic}/exercises.ts").exists() else f"exercises/{topic}.ts"
    code = f"import('./src/data/{path}').then(m=>process.stdout.write(JSON.stringify(m.default)))"
    out = subprocess.run(["node", "--input-type=module", "-e", code], cwd=ROOT, capture_output=True, check=True)
    return {e["id"]: e for e in json.loads(out.stdout.decode("utf-8"))}


def latex_value(s):
    """Value of a display such as \\frac{2\\sqrt{6}}{3} or 74.2^\\circ."""
    s = s.replace(r"^\circ", "").replace(r"\,", "").replace("^3", "")
    for _ in range(6):
        s = re.sub(r"\\sqrt\{([^{}]*)\}", r"*sqrt(\1)", s)
        s = re.sub(r"\\sqrt(\d)", r"*sqrt(\1)", s)
        s = re.sub(r"\\d?frac\{([^{}]*)\}\{([^{}]*)\}", r"*((\1)/(\2))", s)
    s = s.replace(r"\cdot", "*").replace(r"\pi", "*pi")
    s = re.sub(r"(^|[(+\-/*])\s*\*", r"\1", s)
    s = re.sub(r"\(\s*\*", "(", s)
    return float(sp.sympify(s, rational=True))


class Checker:
    def __init__(self, topic):
        self.topic, self.ex, self.seen, self.bad = topic, load(topic), set(), []

    def _part(self, no, i):
        eid = f"{self.topic}-{no:02d}" if isinstance(no, int) else f"{self.topic}-{no}"
        self.seen.add((eid, i))
        return eid, self.ex[eid]["parts"][i]["answer"]

    def num(self, no, *values):
        """values[i] is the computed answer of part i; None skips it (checked with choice/open)."""
        for i, v in enumerate(values):
            if v is None:
                continue
            eid, a = self._part(no, i)
            v = float(v)
            if a["kind"] != "number":
                self.bad.append(f"{eid}[{i}] is {a['kind']}, not number"); continue
            degrees = "circ" in a["display"]
            if abs(a["value"] - v) > (1e-3 if degrees else 1e-9 * max(1, abs(v))):
                self.bad.append(f"{eid}[{i}] value {a['value']} but computed {v}")
            shown = latex_value(a["display"])
            if abs(shown - v) > (0.0501 if degrees else 1e-9 * max(1, abs(v))):
                self.bad.append(f"{eid}[{i}] display {a['display']} = {shown} but computed {v}")
            integer = abs(v - round(v)) < 1e-9
            if degrees and not a.get("tol"):
                self.bad.append(f"{eid}[{i}] rounded answer without tol")

    def choice(self, no, i, truths):
        """truths[j]: whether option j is a correct answer. Exactly one may be."""
        eid, a = self._part(no, i)
        truths = [bool(t) for t in truths]
        if a["kind"] != "choice" or len(truths) != len(a["options"]) or [j for j, t in enumerate(truths) if t] != [a["correct"]]:
            self.bad.append(f"{eid}[{i}] choice mismatch: {truths} vs {a}")

    def open(self, no, i, *claims):
        eid, a = self._part(no, i)
        if a["kind"] != "open" or not claims or not all(bool(c) for c in claims):
            self.bad.append(f"{eid}[{i}] open claim failed: {claims}")

    def ok(self, name, claim):
        """A number used in a worked example of a lesson."""
        self.lesson = getattr(self, "lesson", 0) + 1
        if not bool(claim):
            self.bad.append(f"lesson check failed: {name}")

    def close(self, name, got, want, tol=1e-9):
        self.ok(f"{name}: got {float(got)}, want {float(want)}", abs(float(got) - float(want)) <= tol)

    def done(self):
        every = {(e, i) for e, x in self.ex.items() for i in range(len(x["parts"]))}
        for m in sorted(every - self.seen):
            self.bad.append(f"not verified: {m}")
        for e in self.ex.values():
            for i, p in enumerate(e["parts"]):
                if not p["solution"] or not p["prompt"]:
                    self.bad.append(f"{e['id']}[{i}] has no solution or prompt")
        print(f"{self.topic}: {len(self.ex)} exercises, {len(self.seen)} answers checked, {getattr(self, 'lesson', 0)} lesson numbers checked, {len(self.bad)} problems")
        print("\n".join(self.bad))
        sys.exit(bool(self.bad))
