/* ════════════════════════════════════════
   stack-comb.ts - the About page's tech stack combs (components/about/AboutStack.tsx).

   Under the pointer, the nearest tile swells and the tiles round it bulge
   away from it, easing off with distance, like pressing on wax; the line under
   the comb names that tile's tool. A tap ripples the comb for a moment on a
   phone, and focusing a tile (the arrow keys walk them) does the same.

   Only `scale` and `translate` move, which the compositor handles alone, and
   at most once a frame. Nothing is set on the comb or the card, so a move
   never restyles more than the comb's own tiles. With reduced motion the
   tiles stay put and only the lit tile and its name change.
   ════════════════════════════════════════ */
import { makeBag, prefersReducedMotion } from './_util';

const REACH = 1.8;   // how far the ripple spreads, in tile widths
const SWELL = 0.24;  // how much the tile right under the pointer grows
const PUSH = 10;     // how far its neighbours are pushed, in px
const HOLD = 1200;   // how long a tap keeps the comb rippled, in ms

export function initStackComb(): () => void {
  const bag = makeBag();

  document.querySelectorAll<HTMLElement>('.ts-card').forEach((card) => {
    const comb = card.querySelector<HTMLElement>('.ts-comb');
    const name = card.querySelector<HTMLElement>('.ts-read b');
    if (!comb || !name) return;
    const cells = Array.from(comb.children) as HTMLElement[];
    const tools = cells.filter((el) => el.dataset.name);

    // Tile centres, from offsetLeft/Top: the ripple's own scale and translate
    // don't change those, so they stay true while the comb moves.
    let centres: Array<[number, number]> = [];
    let tile = 1;
    const measure = () => {
      centres = cells.map((el) => [el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2]);
      tile = cells[0].offsetWidth || 1;
    };

    let hot: HTMLElement | null = null;
    const light = (el: HTMLElement | null) => {
      if (el === hot) return;
      hot?.classList.remove('is-hot');
      el?.classList.add('is-hot');
      hot = el;
      name.textContent = el?.dataset.name ?? '';
    };

    const ripple = (x: number, y: number) => {
      const still = prefersReducedMotion();
      let near: HTMLElement | null = null;
      let best = tile * 0.5;
      cells.forEach((el, k) => {
        const dx = centres[k][0] - x, dy = centres[k][1] - y, d = Math.hypot(dx, dy);
        if (d < best && el.dataset.name) { best = d; near = el; }
        if (still) return;
        const t = Math.max(0, 1 - d / (tile * REACH)), e = t * t * (3 - 2 * t);
        const push = d > 1 ? (PUSH * e) / d : 0;
        el.style.scale = e ? (1 + SWELL * e).toFixed(3) : '';
        el.style.translate = push ? `${(dx * push).toFixed(1)}px ${(dy * push).toFixed(1)}px` : '';
      });
      light(near);
    };

    const calm = () => {
      cells.forEach((el) => { el.style.scale = ''; el.style.translate = ''; });
      light(null);
    };

    // Pointer: once a frame at most.
    let raf = 0, px = 0, py = 0, timer = 0;
    const paint = () => {
      raf = 0;
      const r = comb.getBoundingClientRect();
      ripple(px - r.left, py - r.top);
    };
    bag.on(comb, 'pointerenter', measure);
    bag.on(comb, 'pointermove', (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    });
    bag.on(comb, 'pointerleave', (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      cancelAnimationFrame(raf); raf = 0;
      if (!comb.contains(document.activeElement)) calm();
    });
    // A tap ripples from where it landed and settles again on its own.
    bag.on(comb, 'pointerdown', (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      measure();
      const r = comb.getBoundingClientRect();
      ripple(e.clientX - r.left, e.clientY - r.top);
      clearTimeout(timer);
      timer = window.setTimeout(calm, HOLD);
    });

    // Keys: one stop per comb (the lit tile keeps it), arrows walk the tools.
    bag.on(comb, 'focusin', (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      const k = cells.indexOf(el);
      if (k < 0) return;
      tools.forEach((t) => { t.tabIndex = t === el ? 0 : -1; });
      measure();
      ripple(centres[k][0], centres[k][1]);
    });
    bag.on(comb, 'focusout', (e: FocusEvent) => {
      if (!comb.contains(e.relatedTarget as Node)) calm();
    });
    bag.on(comb, 'keydown', (e: KeyboardEvent) => {
      const k = tools.indexOf(document.activeElement as HTMLElement);
      if (k < 0) return;
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      const to = e.key === 'Home' ? 0 : e.key === 'End' ? tools.length - 1 : step ? (k + step + tools.length) % tools.length : -1;
      if (to < 0) return;
      e.preventDefault();
      tools[to].focus();
    });

    bag.add(() => { cancelAnimationFrame(raf); clearTimeout(timer); });
  });

  return () => bag.dispose();
}
