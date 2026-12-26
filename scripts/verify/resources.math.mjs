// Checks the numeric claims in COMPLEX_SEQ_PATTERNS and the structure of EXAM_MAP. Run: node scripts/verify/resources.math.mjs
import assert from 'node:assert/strict';
import { EXAM_MAP, COMPLEX_SEQ_PATTERNS } from '../../src/data/exam-map.ts';
const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
const add = ([a, b], [c, d]) => [a + c, b + d];
const div = (z, [c, d]) => mul(z, [c / (c * c + d * d), -d / (c * c + d * d)]);
const cis = (t, r = 1) => [r * Math.cos(t * Math.PI / 180), r * Math.sin(t * Math.PI / 180)];
const pow = (z, n) => { let p = [1, 0]; while (n--) p = mul(p, z); return p; };
const abs = (z) => Math.hypot(...z);
const near = (a, b, m) => assert.ok(abs([a[0] - b[0], a[1] - b[1]]) < 1e-7 * (1 + abs(b)), `${m}: ${a} vs ${b}`);
const terms = (a, q, n) => Array.from({ length: n }, (_, k) => mul(a, pow(q, k)));
const sum = (t) => t.reduce(add, [0, 0]);
const area = (p) => Math.abs(p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0)) / 2;

// all ratios from a5 = 2 a1, and the real sequence |z|^2
for (let k = 0; k < 4; k++) {
  const t = terms([3, 4], cis(90 * k, 2 ** 0.25), 10);
  near(t[4], [6, 8], 'a5'); near([t.reduce((s, z) => s + abs(z) ** 2, 0), 0], [775 * (Math.SQRT2 + 1), 0], 'sum |z|^2');
}
// roots as consecutive terms: cyclic, congruent triangles
{ const t = terms(cis(60), cis(120), 18); t.slice(0, 3).forEach((z) => near(pow(z, 3), [-1, 0], 'root')); near(t[4], t[1], 'cyclic'); near([area(t.slice(12, 15)), 0], [area(t.slice(0, 3)), 0], 'congruent'); }
// S_n = 0
for (let m = 1; m <= 40; m++) assert.equal(abs(sum(terms([2, 1], [0, 1], m))) < 1e-9, m % 4 === 0);
for (let a = 1; a < 90; a++) assert.equal(abs(sum(terms(cis(-a), cis(2 * a), 5))) < 1e-9, a === 36 || a === 72);
// polynomial as a sum; z^5 = -i without z = -i leaves 4 roots
const P = (z) => sum(terms([1, 0], mul([0, 1], z), 5));
near(P([0.3, 0.7]), div(add(pow([0.3, 0.7], 5), [0, 1]), add([0.3, 0.7], [0, 1])), 'identity');
{ const r = [0, 1, 2, 3, 4].map((k) => cis((270 + 360 * k) / 5)); r.forEach((z) => near(pow(z, 5), [0, -1], 'z^5')); assert.equal(r.filter((z) => abs(P(z)) < 1e-9).length, 4); near(P([0, -1]), [5, 0], 'excluded root'); }
// blocks of four terms, q = 2i
{ const t = terms(cis(60), [0, 2], 8); near([area(t.slice(0, 4)), 0], [25, 0], 'area'); near([area(t.slice(4)) / area(t.slice(0, 4)), 0], [256, 0], 'ratio'); }
// z1 = 1+i, q = z1 or -z1: z3 = z1^3, conj(z3) = -2 z1, real / imaginary terms, normalized sum
for (const s of [1, -1]) {
  const t = terms([1, 1], [s, s], 64);
  near(t[2], pow([1, 1], 3), 'z3'); near([t[2][0], -t[2][1]], [-2, -2], 'conj');
  t.forEach((z, i) => { const n = i + 1; if (n % 4 === 0) assert.ok(Math.abs(z[1]) < 1e-6 * abs(z)); if (n % 4 === 2) assert.ok(Math.abs(z[0]) < 1e-6 * abs(z)); });
  near(sum(t.map((z) => div(z, [abs(z), 0]))), [0, 0], 'normalized sum');
}
// structure: 5 questions each, and pattern labels point at sittings marked complex-sequences (and cover all of them)
const label = (e) => `${e.exam} ${e.season === 'winter' ? 'חורף' : 'קיץ'} ${e.year}${e.season === 'summer' ? ' ' + e.moed : ''}`;
const combined = new Set(EXAM_MAP.filter((e) => e.questions.some((q) => q.topic === 'complex-sequences')).map(label));
for (const e of EXAM_MAP) assert.ok(e.questions.length === 5 && e.questions.every((q) => q.skills.length && q.skills.every(Boolean)));
assert.deepEqual(new Set(COMPLEX_SEQ_PATTERNS.flatMap((p) => p.exams)), combined);
assert.equal(new Set(EXAM_MAP.map((e) => e.url)).size, EXAM_MAP.length);
console.log(`math ok; ${EXAM_MAP.length} sittings, ${combined.size} with complex + geometric sequence, ${COMPLEX_SEQ_PATTERNS.length} patterns`);
