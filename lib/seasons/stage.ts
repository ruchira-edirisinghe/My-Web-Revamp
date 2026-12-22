/* ════════════════════════════════════════
   stage.ts - runs one seasonal scene on the fixed canvas behind the page.

   Sizes the canvas to the screen (device pixels, capped so big screens stay
   cheap), runs the scene's frame loop, and stops it while the tab is hidden.
   With reduced motion the scene draws one still frame and nothing moves.
   ════════════════════════════════════════ */

export interface View {
  ctx: CanvasRenderingContext2D;
  /** Size in CSS pixels. */
  w: number;
  h: number;
  /** A phone-sized screen: scenes draw less. */
  small: boolean;
  /** Reduced motion: only one frame is drawn. */
  still: boolean;
}

export interface Scene {
  /** Called after every resize (and once at the start). */
  resize?(v: View): void;
  /** Draws one frame. `t` is seconds since the start, `dt` seconds since the last frame. */
  frame(v: View, t: number, dt: number): void;
  dispose?(): void;
}

export const rand = (a: number, b: number) => a + Math.random() * (b - a);
export const pickOne = <T,>(a: readonly T[]): T => a[(Math.random() * a.length) | 0];

/** A soft round glow, drawn once and stamped with drawImage (much cheaper than shadowBlur). */
export function glowSprite(color: string, size = 64): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const r = size / 2;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, color);
  grad.addColorStop(0.35, color.replace(/[\d.]+\)$/, (m) => `${parseFloat(m) * 0.35})`));
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export function runStage(canvas: HTMLCanvasElement, scene: Scene): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const view: View = { ctx, w: 0, h: 0, small: false, still };

  const size = () => {
    const w = window.innerWidth;
    // A phone's address bar showing and hiding changes the height while
    // scrolling: keep the tallest height for the same width, so the scene
    // isn't rebuilt mid-scroll.
    const h = w === view.w ? Math.max(window.innerHeight, view.h) : window.innerHeight;
    canvas.style.height = `${h}px`;
    view.small = w < 700;
    const dpr = Math.min(window.devicePixelRatio || 1, view.small ? 1.5 : 1.75);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    view.w = w;
    view.h = h;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scene.resize?.(view);
  };
  size();

  let raf = 0;
  let last = 0;
  let t = 0;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    t += dt;
    scene.frame(view, t, dt);
  };

  let resizeT = 0;
  const onResize = () => {
    if (window.innerWidth === view.w && window.innerHeight <= view.h) return;
    clearTimeout(resizeT);
    resizeT = window.setTimeout(() => { size(); if (still) scene.frame(view, 6, 0); }, 120);
  };
  const onVis = () => {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
    else if (!raf && !still) { last = 0; raf = requestAnimationFrame(tick); }
  };

  if (still) scene.frame(view, 6, 0);
  else raf = requestAnimationFrame(tick);
  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', onVis);

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(resizeT);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVis);
    scene.dispose?.();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}
