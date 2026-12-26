import { describe, expect, it } from 'vitest';
import { checkAnswer, parseAnswer, preview } from '../src/lib/answers';

const val = (s: string) => { const p = parseAnswer(s); if (!p.ok) throw new Error(`${s}: ${p.error}`); return p.value; };
const near = (s: string, re: number, im = 0) => { const v = val(s); expect(v.re, s).toBeCloseTo(re, 9); expect(v.im, s).toBeCloseTo(im, 9); };
const r2 = Math.SQRT1_2, r3 = Math.sqrt(3);

describe('parseAnswer: real', () => {
  it.each([
    ['3/4', 0.75], ['-3/4', -0.75], ['2√3', 2 * r3], ['2*sqrt(3)', 2 * r3], ['sqrt2', Math.SQRT2], ['√12/2', r3], ['2^5', 32], ['-2^2', -4], ['(-2)^2', 4],
    ['2^-3', 0.125], ['2^(1/2)', Math.SQRT2], ['2^3^2', 512], ['e^2', Math.E ** 2], ['ln(3)', Math.log(3)], ['ln3', Math.log(3)], ['2ln(3)', 2 * Math.log(3)], ['log_2(8)', 3], ['log(100)', 2],
    ['pi', Math.PI], ['2π', 2 * Math.PI], ['5%', 0.05], ['0,5', 0.5], ['1,000', 1000], ['12,345,678', 12345678], ['.5', 0.5], ['2³', 8], ['½', 0.5], ['−3', -3], ['a_5 = 48', 48], ['x=2', 2], ['|z| = 5', 5],
    ['\\frac{1}{2}', 0.5], ['\\sqrt{2}', Math.SQRT2], ['sin(30)', 0.5], ['cos 60°', 0.5], ['tan(45)', 1], ['|3+4i|', 5], ['3(1-2^10)/(1-2)', 3069], ['1-(2-3)', 2], ['8/2/2', 2],
  ] as [string, number][])('%s', (s, v) => near(s, v));
});
describe('parseAnswer: complex', () => {
  it.each([
    ['3+2i', 3, 2], ['-i', 0, -1], ['i', 0, 1], ['3 - i', 3, -1], ['2i+3', 3, 2], ['2cis(30)', r3, 1], ['2cis30°', r3, 1], ['2 cis 30', r3, 1], ['2\\text{cis}30^\\circ', r3, 1],
    ['cis90', 0, 1], ['cis(-90)', 0, -1], ['cis-90', 0, -1], ['cis(pi/2)', 0, 1], ['sqrt(2)/2+sqrt(2)/2i', r2, r2], ['sqrt(2)/2 + i*sqrt(2)/2', r2, r2], ['i^2', -1, 0], ['(1+i)^8', 16, 0],
    ['1/i', 0, -1], ['(3+2i)/(1-i)', 0.5, 2.5], ['z = -1+√3i', -1, r3], ['sqrt(-4)', 0, 2], ['i√3', 0, r3], ['4cis(360*2/3)', -2, -2 * r3],
  ] as [string, number, number][])('%s', (s, re, im) => near(s, re, im));
});
describe('parseAnswer: rejects', () => {
  it.each(['', '3+', '(2+1', '2+1)', 'abc', '3 או 4', '1/0', 'ln(-1)', '3;4', 'cis', '2 3', '*3', 'alert(1)', '('.repeat(150), '9^9^9^9'])('%s', (s) => {
    const p = parseAnswer(s); expect(p.ok).toBe(false); if (!p.ok) expect(p.error).toMatch(/[א-ת]/);
  });
});
describe('preview', () => {
  const pv = (s: string) => { const p = parseAnswer(s); return p.ok ? preview(p) : ''; };
  it('shows how input was understood', () => {
    expect(pv('5')).toBe('5');
    expect(pv('3/4')).toBe('\\frac{3}{4} = 0.75');
    expect(pv('2cis30')).toBe('2 \\text{cis}\\,30^\\circ \\approx 1.732 + i');
    expect(pv('1/2√3')).toContain('\\frac{1}{2} \\sqrt{3}');
    expect(pv('3-(1+i)')).toContain('\\left(1 + i\\right)');
  });
});
describe('checkAnswer', () => {
  const n = (value: number, tol?: number) => ({ kind: 'number' as const, value, tol, display: '' });
  const z = (re: number, im: number, tol?: number) => ({ kind: 'complex' as const, re, im, tol, display: '' });
  const st = (s: string, a: Parameters<typeof checkAnswer>[1]) => checkAnswer(s, a);
  it('numbers', () => {
    expect(st('1/3', n(1 / 3)).status).toBe('correct');
    expect(st('0.33', n(1 / 3)).status).toBe('correct');
    expect(st('0.3', n(1 / 3)).status).toBe('wrong');
    expect(st('4.99', n(5)).status).toBe('near');
    expect(st('-5', n(5)).message).toContain('הסימן');
    expect(st('1/4', n(4)).message).toContain('ההופכי');
    expect(st('5%', n(5)).status).toBe('correct');
    expect(st('5%', n(0.05)).status).toBe('correct');
    expect(st('5', n(0.05)).message).toContain('100');
    expect(st('0', n(0)).status).toBe('correct');
    expect(st('0.002', n(1 / 512)).status).toBe('wrong');
    expect(st('5+i', n(5)).message).toContain('ממשי');
    expect(st('12.4', n(12.35, 0.1)).status).toBe('correct');
    expect(st('foo(', n(1)).status).toBe('unparseable');
  });
  it('complex', () => {
    expect(st('2cis30', z(r3, 1)).status).toBe('correct');
    expect(st('1.73+i', z(r3, 1)).status).toBe('correct');
    expect(st('2cis390', z(r3, 1)).status).toBe('correct');
    expect(st('3-2i', z(3, 2)).message).toContain('הצמוד');
    expect(st('-3-2i', z(3, 2)).message).toContain('הנגדי');
    expect(st('2+3i', z(3, 2)).message).toContain('התחלפו');
    expect(st('2cis50', z(r3, 1)).message).toContain('המודול נכון');
    expect(st('5cis30', z(r3, 1)).message).toContain('הארגומנט נכון');
    expect(st('3+7i', z(3, 2)).message).toContain('הממשי נכון');
    expect(st('5', z(5, 0)).status).toBe('correct');
    expect(st('0', z(3, 2)).status).toBe('wrong');
  });
});
