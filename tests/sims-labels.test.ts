import { describe, expect, it } from 'vitest';
import { settle, type Input, type LabelIn } from '../src/lib/plot/labels';
import { textWidth, type Spot } from '../src/lib/plot/phone-text';

const label = (text: string, x: number, y: number, more: Partial<LabelIn> = {}): LabelIn => ({ text, size: 16, at: [x, y], home: { x: x + 9, y: y - 9, anchor: 'start' }, ...more });
const run = (o: Partial<Input>) => settle({ width: 300, height: 300, labels: [], names: [], ticks: [], handles: [], ...o });
const box = (text: string, size: number, s: Spot) => { const w = textWidth(text, size); const l = s.anchor === 'start' ? s.x : s.anchor === 'end' ? s.x - w : s.x - w / 2; return [l, l + w, s.y - size * 0.7, s.y]; };
const meet = (a: number[], b: number[]) => a[0] < b[1] && b[0] < a[1] && a[2] < b[3] && b[2] < a[3];

describe('text of a live plot', () => {
  it('leaves a label with free space where the author put it', () => expect(run({ labels: [label('A', 100, 100)] }).labels[0]).toMatchObject({ x: 109, y: 91, spot: 0 }));
  it('drops an axis number under a label and keeps the others', () => {
    const at = (x: number): Spot => ({ x, y: 164, anchor: 'middle' });
    expect(run({ labels: [label('F1', 60, 150, { home: { x: 46, y: 172, anchor: 'start' } })], ticks: [{ text: '−5', size: 12, at: at(60) }, { text: '5', size: 12, at: at(240) }] }).ticks).toEqual([false, true]);
  });
  it('moves the name of an axis to its other side', () => expect(run({ labels: [label('a', 272, 150)], names: [{ text: 'Re', size: 14, spots: [{ x: 295, y: 143, anchor: 'end' }, { x: 295, y: 170, anchor: 'end' }] }] }).names[0]?.spot).toBe(1));
  it('the label of a handle has priority over other labels', () => { const s = run({ labels: [label('z2', 100, 100), label('z', 101, 100, { handle: true })] }).labels; expect(s[1]!.spot).toBe(0); expect(s[0]!.spot).not.toBe(0); });
  it('stays at its last spot when nothing is in the way', () => expect(run({ labels: [label('A', 100, 100, { last: 2 })] }).labels[0]!.spot).toBe(2));
  it('separates two labels that the top edge pushed onto their points', () => {
    const s = run({ labels: [label("A'", 122, 18, { home: { x: 119, y: 14, anchor: 'middle' } }), label("D'", 135, 8, { home: { x: 134, y: 14, anchor: 'middle' } })] }).labels;
    expect(s[0]).not.toBeNull(); if (s[1]) expect(meet(box("A'", 16, s[0]!), box("D'", 16, s[1]))).toBe(false);
  });
  it('no two labels meet while one point passes another', () => {
    let last: number[] = [0, 0], moves = 0;
    for (let x = 60; x <= 240; x += 2) {
      const labels = [label('z', x, 150, { handle: true, last: last[0] }), label('w', 150, 150, { last: last[1] })]; const s = run({ labels }).labels.map((q) => q!);
      expect(meet(box('z', 16, s[0]), box('w', 16, s[1])), `x=${x}`).toBe(false);
      moves += Number(s[0].spot !== last[0]) + Number(s[1].spot !== last[1]); last = s.map((q) => q.spot);
    }
    expect(moves).toBeLessThanOrEqual(3);
  });
});
