"""Read the actual formulas from the JSON records, with escapes decoded once."""
import json


def guide_text(path):
    def strings(item):
        if isinstance(item, str):
            yield item
        elif isinstance(item, list):
            for child in item:
                yield from strings(child)
        elif isinstance(item, dict):
            for child in item.values():
                yield from strings(child)

    return '\n'.join(strings(json.loads(path.read_text(encoding='utf-8'))))
