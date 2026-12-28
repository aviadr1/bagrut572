"""Verify every numeric answer in g9-geometry exercises and interactive lessons."""
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EX_FILES = [
    ROOT / "src/data/topics/g9-geometry/exercises-01.ts",
    ROOT / "src/data/topics/g9-geometry/exercises-02.ts",
    ROOT / "src/data/topics/g9-geometry/exercises-03.ts",
]

# Independent mathematical recomputation of every numeric part (id -> list of numeric answers)
EXPECTED: dict[str, list[float]] = {
    # Lesson 1: Parallel lines
    "g9-geometry-01": [64, 180 - 64],
    "g9-geometry-02": [(180 - 15 - 15) / (3 + 2), 3 * 30 + 15],
    "g9-geometry-03": [(34 + 10) / (4 - 2), 4 * 22 - 10],
    "g9-geometry-04": [112 / 2],
    "g9-geometry-06": [180 - 123],
    "g9-geometry-07": [(18 + 14) / (5 - 3)],
    "g9-geometry-09": [(180 - 8 - 22) / (4 + 2)],
    "g9-geometry-14": [(21 + 7) / (5 - 3)],
    "g9-geometry-15": [42 + 51],
    "g9-geometry-16": [180 - 54 - 63, 54 + (180 - 54 - 63)],
    "g9-geometry-18": [180 - (48 + 65), 48],
    "g9-geometry-19": [29 + 46],
    "g9-geometry-20": [58],

    # Lesson 2: Isosceles triangle
    "g9-geometry-22": [(180 - 48) / 2, 180 - (180 - 48) / 2],
    "g9-geometry-23": [18 / 2, 180 - 90 - 27],
    "g9-geometry-24": [180 / 5, 3 * (180 / 5)],
    "g9-geometry-25": [math.sqrt(13**2 - (10 / 2) ** 2), (10 * 12) / 2],
    "g9-geometry-26": [180 - 2 * 72],
    "g9-geometry-30": [3 * (2 * 4.5)],
    "g9-geometry-31": [(10 + 4) / (3 - 1), 3 * 7 - 4],
    "g9-geometry-32": [(180 - 2 * (34 + 34)) + 34],
    "g9-geometry-36": [14 - 6],
    "g9-geometry-37": [12 + 15],
    "g9-geometry-39": [16 - 7],
    "g9-geometry-41": [11 - 4],
    "g9-geometry-42": [(180 - 50) / 2],

    # Lesson 3: Quadrilaterals & midsegment
    "g9-geometry-43": [(90 - 28) + (90 - 37), (16 * (2 * 4.5)) / 2],
    "g9-geometry-44": [2 * ((180 - 24 - 6) / 5) + 24, ((46 / 2) - 5) / 2 + 5],
    "g9-geometry-46": [3 + 4, 2 * (2 * 7 + 3)],
    "g9-geometry-49": [180 - 67],
    "g9-geometry-50": [(180 - 64) / 2, 90 - (180 - 64) / 2],
    "g9-geometry-51": [math.sqrt((24 / 2) ** 2 + (10 / 2) ** 2), (24 * 10) / 2],
    "g9-geometry-52": [180 - 2 * 34],
    "g9-geometry-54": [90 / 2],
    "g9-geometry-56": [math.sqrt(8**2 + 15**2)],
    "g9-geometry-57": [math.sqrt(17**2 - ((26 - 10) / 2) ** 2), ((26 + 10) * 15) / 2],
    "g9-geometry-58": [180 - 58, 180 - 110],
    "g9-geometry-59": [2 * 36, 180 - 36 - 2 * 36],
    "g9-geometry-61": [((9 + 15) * 6) / 2],
    "g9-geometry-62": [180 - 74],
    "g9-geometry-64": [(10 + 14 + 12) / 2],
    "g9-geometry-65": [(22 + 8) / 2, 22 / 2],
    "g9-geometry-66": [math.sqrt(9**2 + 12**2) / 2, 28 + 28],
    "g9-geometry-67": [2 * 6, 10 / 2],
    "g9-geometry-68": [2 * 14 - 9],
    "g9-geometry-69": [20 / 2],

    # Enriched Track A multi-step (71..76)
    "g9-geometry-71": [56 / 2, 90 - 56 / 2],
    "g9-geometry-72": [(105 - 10 - 20) / (3 + 2), 3 * 15 + 10],
    "g9-geometry-73": [(180 - 100) / 2 + 25, 180 - 2 * ((180 - 100) / 2 + 25)],
    "g9-geometry-74": [math.sqrt(((64 - 24) / 2) ** 2 - (24 / 2) ** 2), (24 * 16) / 2],
    "g9-geometry-75": [15 - 6, 2 * (15 + (15 - 6))],
    "g9-geometry-76": [(24 + 10) / 2, (24 - 10) / 2],
}


def extract_exercises() -> dict[str, list[float]]:
    found: dict[str, list[float]] = {}
    all_ids: list[str] = []
    for path in EX_FILES:
        text = path.read_text(encoding="utf-8")
        # Split on exercise id declarations
        blocks = re.split(r"(?=id:\s*'g9-geometry-\d+')", text)
        for block in blocks[1:]:
            m_id = re.search(r"id:\s*'(g9-geometry-\d+)'", block)
            assert m_id
            ex_id = m_id.group(1)
            all_ids.append(ex_id)
            nums = [
                float(m.group(1))
                for m in re.finditer(r"(?:num|deg)\(r`[^`]*`,\s*([0-9]+(?:\.[0-9]+)?)", block)
            ]
            if nums:
                found[ex_id] = nums
    assert len(all_ids) == 76, f"Expected 76 exercises, got {len(all_ids)}"
    assert len(set(all_ids)) == 76, "Duplicate exercise IDs found!"
    return found


def verify_interactive() -> int:
    checks = [
        ("01-parallel-lines/01-angles-on-parallels.ts", (180 - 10 - 20) / (3 + 2)),
        ("01-parallel-lines/02-prove-parallel.ts", (180 - 20 - 10) / (3 + 2)),
        ("01-parallel-lines/03-parallel-combined.ts", 180 - 54 - 68),
        ("02-isosceles/01-properties.ts", (180 - 52) / 2),
        ("02-isosceles/02-prove-isosceles.ts", (9 - 3) / (2 - 1)),
        ("02-isosceles/03-isosceles-combined.ts", 9 + 11),
        ("03-quadrilaterals/01-kite-and-parallelogram.ts", (180 - 36) / 2),
        ("03-quadrilaterals/02-rectangle-rhombus-square.ts", (180 - 74) / 2),
        ("03-quadrilaterals/03-trapezoid.ts", 180 - 68),
        ("03-quadrilaterals/03-trapezoid.ts", math.sqrt(10**2 - ((22 - 10) / 2) ** 2)),
        ("03-quadrilaterals/04-midsegment-and-right.ts", 2 * 13 - 8),
        ("03-quadrilaterals/04-midsegment-and-right.ts", math.sqrt(6**2 + 8**2) / 2),
    ]
    by_file: dict[str, list[float]] = {}
    for rel, val in checks:
        by_file.setdefault(rel, []).append(val)
    count = 0
    for rel, expected_vals in by_file.items():
        text = (ROOT / "src/data/interactive/g9-geometry" / rel).read_text(encoding="utf-8")
        actual_vals = [float(m.group(1)) for m in re.finditer(r"kind:\s*'number',\s*value:\s*([0-9]+(?:\.[0-9]+)?)", text)]
        assert len(actual_vals) == len(expected_vals), f"{rel}: expected {expected_vals}, got {actual_vals}"
        for a, e in zip(actual_vals, expected_vals):
            assert math.isclose(a, e, abs_tol=1e-6), f"{rel}: actual {a} != expected {e}"
            count += 1
    return count


def main() -> None:
    found = extract_exercises()
    assert set(found.keys()) == set(EXPECTED.keys()), (
        f"Mismatch in numeric exercise keys!\n"
        f"Missing from EXPECTED: {set(found.keys()) - set(EXPECTED.keys())}\n"
        f"Extra in EXPECTED: {set(EXPECTED.keys()) - set(found.keys())}"
    )
    total_parts = 0
    for ex_id in sorted(EXPECTED.keys()):
        act = found[ex_id]
        exp = EXPECTED[ex_id]
        assert len(act) == len(exp), f"{ex_id}: count mismatch {act} vs {exp}"
        for idx, (a, e) in enumerate(zip(act, exp), 1):
            assert math.isclose(a, e, abs_tol=1e-6), f"{ex_id} part {idx}: {a} != {e}"
            total_parts += 1
    interactive_count = verify_interactive()
    print(f"OK: verified 76 unique exercises ({total_parts} numeric parts) and {interactive_count} interactive numeric inputs — 100% pass.")


if __name__ == "__main__":
    main()
