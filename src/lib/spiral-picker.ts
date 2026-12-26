/**
 * The spiral as a picker, used on the home page, the topic pages and the practice page. Browser only.
 * It shows one View at a time: slabs on a canvas, and beside them the chosen one in words, a main button, arrows and a way back.
 * Everything that can be done on the canvas can be done with the buttons, so the canvas is hidden from screen readers.
 */
import '../styles/spiral.css';
import { Shell, type Theme } from './shell';

export interface Slab {
  /** topic id, gives the colour */ topic: string;
  label: string; /** the label is a name */ word?: boolean;
  done: boolean; /** slabs of one group (a lesson) light up together */ group?: string;
  tag?: string; title: string; meta: string;
  /** text of the main button; with href it is a link, without it onAction is called */ action: string; href?: string;
}
export interface View {
  slabs: Slab[];
  /** null: nothing chosen yet, and `prompt` is shown */ at: number | null;
  prompt?: { title: string; meta: string };
  back?: { label: string; run: () => void };
  /** the line at the top: where we are */ context?: string; contextHref?: string;
  onAction?: (i: number) => void;
  /** a tap on a slab acts at once instead of choosing it */ tapActs?: boolean;
  onChoose?: (i: number) => void;
}
const icon = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const TEMPLATE = `
  <div class="sp-bar" hidden><button type="button" class="btn sp-back">${icon('M8 4l9 8-9 8z')}<span></span></button><a class="sp-context"></a></div>
  <div class="sp-stage"><canvas aria-hidden="true"></canvas>
    <div class="sp-text">
      <select class="sp-jump" aria-label="מעבר לשיעור" hidden></select>
      <div class="sp-say" aria-live="polite"><p class="tag plate sp-tag"></p><p class="sp-title"></p><p class="sp-meta"></p></div>
      <div class="sp-go"><a class="btn btn-primary btn-big sp-main" hidden></a><button type="button" class="btn btn-primary btn-big sp-main" hidden></button>
        <button class="btn btn-big sp-step" type="button" aria-label="הקודם">${icon('M8 4l9 8-9 8z')}</button><button class="btn btn-big sp-step" type="button" aria-label="הבא">${icon('M16 4l-9 8 9 8z')}</button></div>
    </div>
  </div>`;
const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const theme = (): Theme => ({ bg: css('--surface'), ink: css('--ink'), bone: css('--bone'), fg: css('--fg'), light: document.documentElement.dataset.theme === 'light' });

export class Spiral {
  private shell: Shell; private view!: View; private now = -1; private stop = new AbortController();
  private $: <T extends HTMLElement>(s: string) => T;
  constructor(private root: HTMLElement) {
    root.classList.add('spiral'); root.innerHTML = TEMPLATE;
    this.$ = (s) => root.querySelector(s)!;
    const cv = this.$<HTMLCanvasElement>('canvas'), signal = this.stop.signal;
    this.shell = new Shell(cv, theme(), matchMedia('(prefers-reduced-motion: reduce)').matches, () => innerWidth >= 992);
    void document.fonts.load("700 40px 'Karantina Site'", 'א1').then(() => this.shell.paint());
    document.addEventListener('themechange', () => { this.shell.theme = theme(); this.shell.plates = this.plates(); this.shell.paint(); }, { signal });
    const [prev, next] = root.querySelectorAll<HTMLButtonElement>('.sp-step');
    prev.addEventListener('click', () => this.move(-1)); next.addEventListener('click', () => this.move(1));
    this.$('.sp-back').addEventListener('click', () => { this.view.back?.run(); });
    this.$('button.sp-main').addEventListener('click', () => { this.act(); });
    const jump = this.$<HTMLSelectElement>('.sp-jump');
    jump.addEventListener('change', () => {
      const { slabs } = this.view, mine = (x: Slab) => x.group === jump.value, open = slabs.findIndex((x) => mine(x) && !x.done);
      this.choose(open < 0 ? slabs.findIndex(mine) : open);
    });
    root.addEventListener('keydown', (e) => {
      if (e.target === jump) return;
      const d = { ArrowLeft: 1, ArrowDown: 1, ArrowRight: -1, ArrowUp: -1 }[e.key];
      if (d && !e.ctrlKey && !e.altKey && !e.metaKey) { e.preventDefault(); this.move(d); }
      if (e.key === 'Escape' && this.view.back) this.view.back.run();
    });
    this.pointer(cv);
  }
  destroy() { this.stop.abort(); this.root.replaceChildren(); }
  /** `from`: 'in' opens out of the slab that was tapped, 'out' goes back. Without it the picture is only brought up to date. */
  show(view: View, from?: 'in' | 'out') {
    const same = !from && this.view?.slabs.length === view.slabs.length;
    const inside = this.root.contains(document.activeElement);
    this.view = view; this.now = view.at ?? -1;
    if (same) { this.shell.plates = this.plates(); if (this.shell.sel === this.now) this.shell.paint(); else this.shell.go(this.now); }
    else this.shell.show(this.plates(), this.now, from === 'in' ? -6 : from === 'out' ? 5 : 0);
    this.root.classList.toggle('is-moving', !this.shell.ring);
    this.write();
    if (inside) this.focusMain();
  }
  private plates() {
    const { slabs } = this.view, group = slabs[this.now]?.group;
    return slabs.map((s) => ({ color: css(`--t-${s.topic}`), label: s.label, word: s.word, done: s.done, near: s.group === undefined || s.group === group }));
  }
  private move(d: number) { this.choose(this.now < 0 ? (d > 0 ? 0 : this.view.slabs.length - 1) : this.now + d); }
  private choose(i: number) {
    const to = Math.max(0, Math.min(this.view.slabs.length - 1, i));
    if (to !== this.now) { this.now = to; this.shell.plates = this.plates(); this.write(); this.view.onChoose?.(to); }
    this.shell.go(to);
  }
  private act() { if (this.now >= 0) this.view.onAction?.(this.now); }
  /** After a view changed under the focus, the focus goes to the main button instead of getting lost. */
  private focusMain() {
    const lost = !this.root.contains(document.activeElement) || (document.activeElement as HTMLElement).offsetParent === null;
    if (lost) (this.root.querySelector<HTMLElement>('.sp-main:not([hidden])') ?? this.root.querySelectorAll<HTMLElement>('.sp-step')[1]).focus({ preventScroll: true });
  }
  private write() {
    const { slabs, prompt, back, context, contextHref } = this.view, s = slabs[this.now];
    this.$('.sp-bar').hidden = !back && !context;
    this.$('.sp-back').hidden = !back; this.$('.sp-back span').textContent = back?.label ?? '';
    const c = this.$<HTMLAnchorElement>('.sp-context'); c.textContent = context ?? '';
    if (contextHref) c.href = contextHref; else c.removeAttribute('href');
    // With several lessons their name is a menu, so a far lesson is one choice away and not thirty steps.
    const groups = new Map(slabs.filter((x) => x.group !== undefined).map((x) => [x.group!, x.tag!])), jump = this.$<HTMLSelectElement>('.sp-jump');
    jump.hidden = groups.size < 2;
    if (!jump.hidden) {
      const key = [...groups.values()].join('|');
      if (jump.dataset.key !== key) { jump.dataset.key = key; jump.replaceChildren(...[...groups].map(([value, text]) => new Option(text, value))); }
      jump.value = s?.group ?? '';
    }
    const tag = this.$('.sp-tag'); tag.hidden = !s?.tag || groups.size > 1; tag.textContent = s?.tag ?? '';
    this.root.dataset.topic = s?.topic ?? slabs[0]?.topic ?? '';
    this.root.classList.toggle('is-open', !!slabs[0]?.tag);
    this.$('.sp-title').textContent = s?.title ?? prompt?.title ?? '';
    this.$('.sp-meta').textContent = s?.meta ?? prompt?.meta ?? '';
    const [link, button] = this.root.querySelectorAll<HTMLElement>('.sp-main') as unknown as [HTMLAnchorElement, HTMLButtonElement];
    link.hidden = !s?.href; button.hidden = !s || !!s.href;
    if (s?.href) link.href = s.href;
    link.textContent = button.textContent = s?.action ?? '';
    const [prev, next] = this.root.querySelectorAll<HTMLButtonElement>('.sp-step');
    // Not `disabled`: that would drop the focus, and the arrow keys would stop working at either end.
    prev.setAttribute('aria-disabled', String(this.now === 0)); next.setAttribute('aria-disabled', String(this.now === slabs.length - 1));
  }
  private pointer(cv: HTMLCanvasElement) {
    let tap = false;
    const at = (e: MouseEvent) => { const b = cv.getBoundingClientRect(); return this.shell.hit(e.clientX - b.left, e.clientY - b.top); };
    // Sideways drag turns a long spiral; vertical movement still scrolls the page.
    let from: { x: number; y: number; at: number; id: number; moved: boolean; t: number } | null = null;
    cv.addEventListener('pointerdown', (e) => { from = { x: e.clientX, y: e.clientY, at: this.shell.at, id: e.pointerId, moved: false, t: e.timeStamp }; });
    cv.addEventListener('pointermove', (e) => {
      if (!from) {
        const i = e.pointerType === 'mouse' ? at(e) : null;
        cv.style.cursor = i !== null ? 'pointer' : this.shell.ring ? '' : 'grab';
        if (i !== null && this.view.tapActs && !this.view.onChoose) this.choose(i);
        return;
      }
      if (e.pointerId !== from.id || this.shell.ring) return;
      const dx = e.clientX - from.x;
      if (!from.moved && Math.abs(dx) > 6) { from.moved = true; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; }
      if (from.moved) this.shell.drag(from.at + dx / this.shell.pitch);
    });
    const end = (e: PointerEvent) => {
      if (!from) return;
      const { moved, x, y, at: was, t } = from; from = null;
      if (moved) {
        const dx = e.clientX - x, fling = Math.max(-6, Math.min(6, (dx / Math.max(1, e.timeStamp - t)) * 1.6));
        let to = Math.round(this.shell.at + fling);
        if (to === Math.round(was) && Math.abs(dx) > 24) to += Math.sign(dx);
        this.choose(to);
      } else tap = e.type === 'pointerup' && Math.hypot(e.clientX - x, e.clientY - y) < 12;
    };
    // The tap acts on the click, not before it: a view that opens earlier would get the same click on whatever it puts under the finger.
    cv.addEventListener('click', (e) => {
      const i = tap ? at(e) : null;
      tap = false;
      if (i === null) return;
      this.choose(i);
      if (this.view.tapActs) this.act();
    });
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  }
}
