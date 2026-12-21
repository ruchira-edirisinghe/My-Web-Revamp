'use client';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { cardSrc } from '@/lib/cardSrc';
import { Icon } from '@/components/ui/Icon';
import type { Item, Shot } from '../types';

export type Device = 'phone' | 'phone-wide' | 'browser';
const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Key features told one at a time beside a device that shows each one's
 * screen. On wide screens the device is pinned while the features scroll past
 * and its screen crossfades to match; on phones the features are a deck of
 * cards you swipe, each with its own screen, and dots that follow the swipe.
 * A feature's screen is its `shot`, or the gallery's screens in order.
 */
export default function FeatureStory({ items, shots, device }: { items: Item[]; shots: Shot[]; device: Device }) {
  const srcs = items.map((it, i) => it.shot ?? shots[i % Math.max(1, shots.length)]?.src).filter(Boolean) as string[];
  const [on, setOn] = useState(0);
  const [dot, setDot] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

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
        {items.map((it) => (
          <article className="lx-rv" key={it.title}>
            <span className="lx-ic"><Icon name={it.icon ?? 'Sparkles'} /></span><h3>{it.title}</h3><p>{it.text}</p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className={`lx-story lx-dev-${device}`}>
      <div className="lx-fs" ref={listRef} onScroll={onDeckScroll}>
        {items.map((it, i) => (
          <article key={it.title} className={i === on ? 'on' : ''}>
            <small>{it.icon && <Icon name={it.icon} />}{pad(i + 1)} / {pad(items.length)}</small>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
            <img className="lx-mini" src={cardSrc(srcs[i])} alt="" loading="lazy" decoding="async" />
          </article>
        ))}
      </div>
      <div className="lx-dots" role="group" aria-label="Features">
        {items.map((it, i) => (
          <button key={it.title} type="button" className={i === dot ? 'on' : ''} aria-label={it.title} aria-current={i === dot ? 'true' : undefined} onClick={() => toCard(i)} />
        ))}
      </div>
      <div className="lx-pin" aria-hidden="true">
        <div className={`lx-device lx-device-${device}`}>
          {device === 'browser' && <span className="lx-chrome"><i /><i /><i /></span>}
          <div className="lx-screen">
            {srcs.map((src, i) => (
              <img key={i} src={cardSrc(src)} alt="" loading="lazy" decoding="async" style={{ opacity: i === on ? 1 : 0 } as CSSProperties} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
