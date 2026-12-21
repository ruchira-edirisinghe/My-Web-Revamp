'use client';
import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import { cardSrc } from '@/lib/cardSrc';
import type { Shot } from '../types';

export type Orientation = 'portrait' | 'landscape' | 'landscape-phone';
export interface LoopGroup { label?: string; orientation: Orientation; shots: Shot[] }
const pad = (n: number) => String(n).padStart(2, '0');
const TICK = 2800;

/** Card size and spacing for a ring of screenshots this wide. */
function dims(o: Orientation, w: number) {
  const small = w < 600;
  if (o === 'portrait') {
    const cw = small ? 210 : 280;
    return { cw, ch: cw * 19.5 / 9, step: small ? 116 : 196 };
  }
  const ratio = o === 'landscape' ? 16 / 9 : 19.5 / 9;
  const cw = Math.min(small ? w * 0.82 : 760, w * 0.8);
  return { cw, ch: cw / ratio, step: cw * (small ? 0.3 : 0.42) };
}

/**
 * One group of screenshots as an endless ring: the middle screen faces you,
 * its neighbours turn away on each side, and it moves on by itself every few
 * seconds. Past the last screen it carries on with the first, so it never
 * ends. A screen that wraps round to the far side jumps there while hidden.
 * It keeps moving under the pointer; only the lightbox or scrolling away pauses it. Tapping a side
 * screen brings it to the middle; tapping the middle one opens the lightbox
 * (the cards are the shared `.ui-card`s, see lib/scripts/case-study.ts).
 * Two screens or fewer just sit side by side.
 *
 * Loading: the cards start loading well before the ring scrolls into view
 * (`near`), and the screen in the middle and its neighbours swap their card
 * image for the full-size capture once it has downloaded and decoded, so the
 * screen you look at is sharp and the lightbox opens it straight from cache.
 */
function Loop({ group, title, active, near }: { group: LoopGroup; title: string; active: boolean; near: boolean }) {
  const n = group.shots.length;
  const [cur, setCur] = useState(0);
  const [w, setW] = useState(0);
  const [hold, setHold] = useState({ away: true });
  const [tick, setTick] = useState(0);
  const [sharp, setSharp] = useState<ReadonlySet<number>>(() => new Set());
  const asked = useRef(new Set<number>());
  const wrapRef = useRef<HTMLDivElement>(null);
  const prevD = useRef<number[]>([]);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const curRef = useRef(cur);
  curRef.current = cur;

  const go = useCallback((k: number) => setCur(((k % n) + n) % n), [n]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setHold((h) => ({ ...h, away: !e.isIntersecting })), { threshold: 0.2 });
    io.observe(el);
    // A side card is brought to the middle instead of opening the lightbox (capture runs before the card's own listener).
    const onClick = (e: MouseEvent) => {
      const fig = (e.target as Element).closest<HTMLElement>('figure[data-i]');
      if (!fig) return;
      const i = Number(fig.dataset.i);
      if (drag.current?.moved || i !== curRef.current) {
        e.stopPropagation();
        e.preventDefault();
        if (!drag.current?.moved) setCur(i);
      }
    };
    el.addEventListener('click', onClick, true);
    return () => { ro.disconnect(); io.disconnect(); el.removeEventListener('click', onClick, true); };
  }, []);

  // Full-size captures for the middle screen and its neighbours, swapped in once decoded.
  useEffect(() => {
    if (!near || !active || n < 3) return;
    [cur, (cur + 1) % n, (cur + n - 1) % n].forEach((i) => {
      if (asked.current.has(i)) return;
      asked.current.add(i);
      const im = new Image();
      im.src = group.shots[i].src;
      im.decode().then(() => setSharp((s) => new Set(s).add(i)), () => {});
    });
  }, [near, active, cur, n, group.shots]);

  // The clock: restarts whenever the screen changes, so a manual move gets a full turn.
  useEffect(() => {
    if (!active || n < 3 || hold.away || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // While the lightbox is open the ring waits, checking again a turn later.
    const t = window.setTimeout(() => { if (document.body.classList.contains('modal-open')) setTick((x) => x + 1); else go(curRef.current + 1); }, TICK);
    return () => window.clearTimeout(t);
  }, [active, n, hold, cur, tick, go]);

  if (n < 3) {
    return (
      <div className={`lx-few lx-o-${group.orientation} cs-panel`} hidden={!active}>
        {group.shots.map((s) => (
          <figure className="ui-card" key={s.src} data-full={s.src}>
            <img src={near ? s.src : cardSrc(s.src)} alt={`${title} - ${s.caption}`} loading={near ? 'eager' : 'lazy'} decoding="async" />
            <figcaption className="ui-card-label">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    );
  }

  const { cw, ch, step } = dims(group.orientation, w || 1100);
  const ring = (i: number) => { let d = (((i - cur) % n) + n) % n; if (d > n / 2) d -= n; return d; };

  return (
    <div className="lx-loop-wrap" hidden={!active}>
      <div ref={wrapRef} className={`lx-loop lx-o-${group.orientation} cs-panel`} style={{ '--cw': `${cw}px`, height: `${ch + 24}px` } as CSSProperties}
        onPointerDown={(e) => { drag.current = { x: e.clientX, moved: false }; }}
        onPointerMove={(e) => { if (drag.current && Math.abs(e.clientX - drag.current.x) > 10) drag.current.moved = true; }}
        onPointerUp={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
          setTimeout(() => { drag.current = null; }, 0);
        }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); }}>
        {group.shots.map((s, i) => {
          const d = ring(i), a = Math.abs(d), far = a > 3;
          const jump = far && Math.abs(d - (prevD.current[i] ?? d)) > 3;
          prevD.current[i] = d;
          return (
            <figure key={s.src} data-i={i} data-full={s.src} className={`ui-card${d === 0 ? ' on' : ''}`} aria-hidden={far || undefined}
              style={{
                transform: `translateX(${d * step}px) translateZ(${-a * 120}px) rotateY(${d === 0 ? 0 : d > 0 ? -38 : 38}deg)`,
                // Cards behind the front one darken and fade the further back they sit.
                zIndex: 50 - a, opacity: far ? 0 : [1, 0.55, 0.3, 0.12][a], filter: a ? `brightness(${[1, 0.5, 0.35, 0.25][a]})` : undefined,
                transition: jump ? 'none' : undefined, pointerEvents: far ? 'none' : undefined,
              }}>
              <img src={sharp.has(i) ? s.src : cardSrc(s.src)} alt={`${title} - ${s.caption}`} loading={near ? 'eager' : 'lazy'}
                fetchPriority={a === 0 ? 'high' : 'auto'} decoding="async" draggable={false} />
              <figcaption className="ui-card-label">{s.caption}</figcaption>
            </figure>
          );
        })}
      </div>
      <div className="lx-fnav">
        <button type="button" onClick={() => go(cur - 1)} aria-label="Previous screenshot"><svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg></button>
        <p aria-live="polite"><b>{pad(cur + 1)} / {pad(n)}</b><span>{group.shots[cur].caption}</span></p>
        <button type="button" onClick={() => go(cur + 1)} aria-label="Next screenshot"><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg></button>
      </div>
    </div>
  );
}

/** The screenshots: one endless ring per group, with pills to switch groups. */
export default function ShotLoop({ groups, title }: { groups: LoopGroup[]; title: string }) {
  const [g, setG] = useState(0);
  const [near, setNear] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  // Start loading every set (the hidden tabs too) about two screens before the ring arrives.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '200% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="lx-shots" ref={rootRef}>
      {groups.length > 1 && (
        <div className="lx-gtabs" role="tablist" aria-label={`${title} screenshots`}>
          {groups.map((x, i) => (
            <button key={i} type="button" role="tab" aria-selected={i === g} onClick={() => setG(i)}>{x.label || `Set ${i + 1}`}</button>
          ))}
        </div>
      )}
      {groups.map((x, i) => <Loop key={i} group={x} title={title} active={i === g} near={near} />)}
    </div>
  );
}
