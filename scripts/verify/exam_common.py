"""Loads exercise data through node and compares every answer with an independently computed value."""
import json, subprocess, sys, pathlib
import sympy as sp
ROOT = pathlib.Path(__file__).resolve().parents[2]

def load(rel, export='default'):
    js = f"import({json.dumps((ROOT / rel).as_uri())}).then(m=>process.stdout.write(JSON.stringify(m[{json.dumps(export)}])))"
    out = subprocess.run(['node', '-e', js], capture_output=True, text=True, encoding='utf-8')
    if out.returncode: sys.exit(out.stderr)
    return json.loads(out.stdout)

class Open(list):
    """facts (booleans) behind a proof / sketch part"""
class Choice(list):
    """one computed truth value per option; exactly one must hold"""

def close(a, b): return abs(complex(a) - complex(b)) <= 1e-9 * max(1, abs(complex(b)))

def check(exercises, expected):
    bad, count = [], {'number': 0, 'complex': 0, 'choice': 0, 'open': 0}
    for ex in exercises:
        want = expected.pop(ex['id'], None)
        if want is None: bad.append((ex['id'], 'no verification')); continue
        if len(want) != len(ex['parts']): bad.append((ex['id'], f"{len(ex['parts'])} parts, {len(want)} verified")); continue
        for i, (p, w) in enumerate(zip(ex['parts'], want)):
            a, k = p['answer'], p['answer']['kind']
            count[k] += 1
            if k == 'choice': ok = isinstance(w, Choice) and len(w) == len(a['options']) and [j for j, t in enumerate(w) if bool(t)] == [a['correct']]
            elif k == 'open': ok = isinstance(w, Open) and len(w) > 0 and all(bool(t) for t in w)
            elif isinstance(w, (Open, Choice)): ok = False
            elif k == 'complex': ok = close(a['re'] + 1j * a['im'], sp.N(w, 30))
            else: ok = close(a['value'], sp.N(w, 30))
            if not ok: bad.append((ex['id'], i, a, str(w), None if isinstance(w, list) else str(sp.N(w))))
    if expected: bad.append(('unused', list(expected)))
    for b in bad: print('FAIL', b)
    print('checked', count, 'failures', len(bad))
    return not bad
