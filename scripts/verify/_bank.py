"""Load the exact published exercise records. Keep mathematical recomputation in the topic verifiers."""
import json
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[2]


def bank(topic, *, drills=False):
    js = """
import { readFileSync } from 'node:fs';
import { parseBank } from './src/data/exercises/schema.ts';
const topic = process.argv[1];
const data = JSON.parse(readFileSync('src/data/exercises/banks/' + topic + '.json', 'utf8'));
process.stdout.write(JSON.stringify(parseBank(topic, data)));
"""
    out = subprocess.run(["node", "--input-type=module", "-e", js, topic], cwd=ROOT, stdout=subprocess.PIPE, check=True)
    return [e for e in json.loads(out.stdout) if bool(re.search(r"-d\d+$", e["id"])) == drills]


def reading_text(path):
    """Yield plain text to the LaTeX checkers, decoding JSON escapes before matching formulas."""
    text = path.read_text(encoding="utf-8")
    if path.suffix != ".json":
        return text

    def strings(item):
        if isinstance(item, str):
            yield item
        elif isinstance(item, (dict, list)):
            for value in (item.values() if isinstance(item, dict) else item):
                yield from strings(value)

    return "\n".join(strings(json.loads(text)))
