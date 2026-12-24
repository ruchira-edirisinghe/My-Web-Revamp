'use client';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { cardSrc } from '@/lib/cardSrc';
import { Icon } from '@/components/ui/Icon';
import type { Item, Shot } from '../types';
import { StepHead } from './parts';

export type Device = 'phone' | 'phone-wide' | 'browser';
const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Key features told one at a time beside a device that shows each one's
 * screen. On wide screens the device is pinned while the features scroll past
 * and its screen crossfades to match; on phones the features are a deck of
 * cards you swipe, each with its own screen, and dots that follow the swipe.
 * A feature's screen is its `shot`, or the gallery's screens in order.
 *
 * On phones the deck also moves on by itself, like a carousel: each card stays
 * long enough to read (longer for longer text), the active dot fills up as its
 * timer, and after the last card it goes back to the first. A finger on the
 * deck, keyboard focus or scrolling it off screen pauses it, and it carries on
 * with the time it had left (a tap doesn't start the card over); hovering
 * doesn't pause it.
 */
export default function FeatureStory({ items, shots, device }: { items: Item[]; shots: Shot[]; device: Device }) {
  const srcs = items.map((it, i) => it.shot ?? shots[i % Math.max(1, shots.length)]?.src).filter(Boolean) as string[];
  const [on, setOn] = useState(0);
  const [dot, setDot] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);
  const [hold, setHold] = useState({ away: true, touch: false, focus: false });
  /** Set or clear a reason to pause. */
  const pause = (k: keyof typeof hold, v: boolean) => setHold((h) => (h[k] === v ? h : { ...h, [k]: v }));
  /** Reading time for a card: 3 s, plus a little for every letter, up to 5.5 s. */
  const dwell = (i: number) => Math.min(5500, Math.max(3000, 1000 + (items[i]?.text.length ?? 0) * 20));
  const left = useRef(0);
  const timedDot = useRef(-1);
  /**
   * The screenshots' own shape, so the browser frame shows a screen-shaped
   * shot (Sihela's 3:2 keyboard) whole instead of cropping it to 16:9. Tall
   * full-page captures keep the 16:9 window onto their top, so the frame
   * doesn't grow into a whole page.
   */
  const [ratio, setRatio] = useState<string>();
  const fit = (img: HTMLImageElement | null) => {
    if (!img?.naturalWidth) return;
    const r = img.naturalWidth / img.naturalHeight;
    if (r >= 1.3 && r <= 2.4) setRatio(`${img.naturalWidth} / ${img.naturalHeight}`);
  };

  // Wide screens: the feature crossing 55% of the viewport is the one shown.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const wide = window.matchMedia('(min-width: 901px)');
    let raf = 0;
    const measure = () => {
      raf = 0;
      if (!wide.matches) return;
      let at = 0;
      Array.from(list.children).forEach((a, i) => { if (a.getBoundingClientRect().top < window.innerHeight * 0.55) at = i; });
      setOn(at);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  // Phones: the deck, and whether it is on screen.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mq = window.matchMedia('(max-width: 900px)');
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    const io = new IntersectionObserver(([e]) => pause('away', !e.isIntersecting), { threshold: 0.5 });
    io.observe(list);
    return () => { mq.removeEventListener('change', sync); io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Phones: move on to the next card once this one has had its reading time.
  const auto = narrow && items.length > 1 && !hold.away && !hold.touch && !hold.focus;
  useEffect(() => {
    // A new card gets its full reading time; a paused one keeps what it had left.
    if (timedDot.current !== dot) { timedDot.current = dot; left.current = dwell(dot); }
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    const t = window.setTimeout(() => toCard((dot + 1) % items.length), left.current);
    return () => { window.clearTimeout(t); left.current = Math.max(0, left.current - (performance.now() - start)); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, dot, items.length]);

  const step = () => {
    const kids = listRef.current?.children;
    return kids && kids.length > 1 ? (kids[1] as HTMLElement).offsetLeft - (kids[0] as HTMLElement).offsetLeft : 1;
  };
  const onDeckScroll = () => { if (listRef.current) setDot(Math.round(listRef.current.scrollLeft / step())); };
  const toCard = (i: number) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    listRef.current?.scrollTo({ left: i * step(), behavior: reduce ? 'auto' : 'smooth' });
  };

  if (!srcs.length) {
    return (
      <div className="lx-pipe">
        {items.map((it, i) => (
          <article className="lx-rv" key={it.title} style={{ '--i': i } as CSSProperties}>
            <StepHead n={i + 1} icon={it.icon} /><h3>{it.title}</h3><p>{it.text}</p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className={`lx-story lx-dev-${device}${auto ? '' : ' hold'}`}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) pause('focus', true); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) pause('focus', false); }}>
      <div className="lx-fs" ref={listRef} onScroll={onDeckScroll}
        onTouchStart={() => pause('touch', true)} onTouchEnd={() => pause('touch', false)} onTouchCancel={() => pause('touch', false)}>
        {items.map((it, i) => (
          <article key={it.title} className={i === on ? 'on' : ''}>
            <small>{it.icon && <Icon name={it.icon} />}{pad(i + 1)} / {pad(items.length)}</small>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
            <img className="lx-mini" src={cardSrc(srcs[i])} alt="" loading="lazy" decoding="async" style={it.shotAt && { objectPosition: it.shotAt }} />
          </article>
        ))}
      </div>
      <div className="lx-dots" role="group" aria-label="Features" style={{ '--dwell': `${dwell(dot)}ms` } as CSSProperties}>
        {items.map((it, i) => (
          <button key={it.title} type="button" className={i === dot ? 'on' : ''} aria-label={it.title} aria-current={i === dot ? 'true' : undefined} onClick={() => toCard(i)} />
        ))}
      </div>
      <div className="lx-pin" aria-hidden="true">
        <div className={`lx-device lx-device-${device}`}>
          {device === 'browser' && <span className="lx-chrome"><i /><i /><i /></span>}
          <div className="lx-screen" style={device === 'browser' && ratio ? { aspectRatio: ratio } : undefined}>
            {srcs.map((src, i) => (
              <img key={i} src={cardSrc(src)} alt="" loading="lazy" decoding="async" style={{ opacity: i === on ? 1 : 0 } as CSSProperties}
                ref={i === 0 ? (el) => { if (el?.complete) fit(el); } : undefined} onLoad={i === 0 ? (e) => fit(e.currentTarget) : undefined} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
