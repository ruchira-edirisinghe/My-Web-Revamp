'use client';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import type { Challenge } from '../types';

const pad = (n: number) => String(n).padStart(2, '0');
const DWELL = 7000;

/**
 * The challenges, one at a time: each shows its problem, an arrow, the fix and
 * the outcome, then the next one comes in after a few seconds, round and
 * round. The bar filling under the active tab is the timer. It keeps going
 * under the pointer, and pauses only for keyboard focus or off screen; picking
 * a tab shows that one and starts its timer again. Wide screens list the tabs
 * down the side; phones get them as a row of pills above the panel.
 */
export default function ChallengeTabs({ items }: { items: Challenge[] }) {
  const [cur, setCur] = useState(0);
  const [run, setRun] = useState(0);
  const [hold, setHold] = useState({ focus: false, away: true });
  const [still, setStill] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setHold((h) => ({ ...h, away: !e.isIntersecting })), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Keep the active pill in view in the phone row (sideways only, never the page).
  useEffect(() => {
    const row = rowRef.current, tab = tabRefs.current[cur];
    if (!row || !tab || getComputedStyle(row).display !== 'flex') return;
    row.scrollTo({ left: tab.offsetLeft - row.clientWidth / 2 + tab.offsetWidth / 2, behavior: still ? 'auto' : 'smooth' });
  }, [cur, still]);

  const pick = (k: number, focus = false) => {
    setCur(k);
    setRun((r) => r + 1);
    if (focus) tabRefs.current[k]?.focus();
  };
  const paused = hold.focus || hold.away || still;
  const title = (c: Challenge, i: number) => c.title ?? `Challenge ${pad(i + 1)}`;

  return (
    <div ref={rootRef} className={`lx-chal${paused ? ' hold' : ''}`} style={{ '--dwell': `${DWELL}ms` } as CSSProperties}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) setHold((h) => ({ ...h, focus: true })); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold((h) => ({ ...h, focus: false })); }}>
      <div ref={rowRef} className="lx-tabs" role="tablist" aria-label="Challenges">
        {items.map((c, i) => (
          <button key={i} ref={(b) => { tabRefs.current[i] = b; }} type="button" role="tab" id={`lx-tab-${i}`}
            aria-controls={`lx-case-${i}`} aria-selected={i === cur} tabIndex={i === cur ? 0 : -1} onClick={() => pick(i)}
            onKeyDown={(e) => {
              const d = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key];
              if (d) { e.preventDefault(); pick((i + d + items.length) % items.length, true); }
            }}>
            <span className="lx-ic"><Icon name={c.icon ?? 'Wrench'} /></span>
            <span><small>Challenge {pad(i + 1)}</small><b>{title(c, i)}</b></span>
            {i === cur && !still && (
              <i className="lx-tabbar" key={run} aria-hidden="true" onAnimationEnd={() => pick((cur + 1) % items.length)} />
            )}
          </button>
        ))}
      </div>
      <div className="lx-cases">
        {items.map((c, i) => (
          <article key={i} id={`lx-case-${i}`} role="tabpanel" aria-labelledby={`lx-tab-${i}`} className={`lx-case${i === cur ? ' on' : ''}`} inert={i !== cur}>
            <div className="lx-half lx-half-p"><small><Icon name="TriangleAlert" /> The problem</small><p>{c.problem}</p></div>
            <div className="lx-join" aria-hidden="true"><span className="lx-ic"><Icon name="ArrowDown" /></span></div>
            <div className="lx-half lx-half-s"><small><Icon name="Wrench" /> How I fixed it</small><p>{c.solution}</p></div>
            {c.win && <p className="lx-win"><Icon name="CircleCheck" />{c.win}</p>}
          </article>
        ))}
      </div>
    </div>
  );
}
