/** Milliseconds the tones take. */
export const toneTime = (hz: number[]) => hz.length * 600 + 50;
/** Plays short pure tones one after another. Does nothing where sound is not available; the pages never depend on it. */
let ctx: AudioContext | undefined;
export function playTones(hz: number[]): void {
  try {
    ctx ??= new AudioContext(); void ctx.resume(); const t0 = ctx.currentTime + 0.05;
    hz.forEach((f, i) => {
      const o = ctx!.createOscillator(), g = ctx!.createGain(), t = t0 + i * 0.6; o.frequency.value = f; o.connect(g).connect(ctx!.destination);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.03); g.gain.setValueAtTime(0.12, t + 0.4); g.gain.linearRampToValueAtTime(0, t + 0.55); o.start(t); o.stop(t + 0.58);
    });
  } catch { /* no sound: the numbers carry the idea */ }
}
