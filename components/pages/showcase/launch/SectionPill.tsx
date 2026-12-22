'use client';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import type { Link } from '../types';
import { LinkIcon } from './LaunchHero';
import '@/styles/section-pill.css';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Back to the previous page when it was on this site (moving between pages
 * here doesn't reload, so the browser's own history is asked first), else to
 * the page's parent: where its "Back to ..." link goes.
 */
function goBack() {
  const nav = (window as Window & { navigation?: { canGoBack?: boolean } }).navigation;
  let sameSite = false;
  try { sameSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch { /* no referrer */ }
  if (nav?.canGoBack || (nav === undefined && sameSite && history.length > 1)) { history.back(); return; }
  location.href = document.querySelector<HTMLAnchorElement>('.back-link')?.href ?? '/';
}

/** A short word for the pill's action button, from the project's first link. */
function ctaWord(label: string): string {
  if (/download|apk|install/i.test(label)) return 'Get app';
  if (/github|source/i.test(label)) return 'Source';
  if (/play|demo/i.test(label)) return 'Play';
  return 'Open';
}

/**
 * The section navigator: one pill floating at the bottom of the screen with a
 * back button, a button that opens the sections, the current section (number, progress ring
 * and name) and the project's main link. The sections open above it as pills;
 * picking one scrolls there. It appears once the hero has scrolled away and
 * steps aside for the footer.
 *
 * Sections are found by id: `${prefix}${id}` (project pages use `gs-`). The
 * pill shows up once the bottom of `after` (the hero's last part) is past the
 * middle of the screen. `back={false}` leaves out the back button (for
 * top-level pages, where there's nothing to go back to).
 */
export default function SectionPill({ items, cta, prefix = 'gs-', after = '.lx-facts, .lx-intro', back = true }: {
  items: { id: string; nav: string }[]; cta?: Link; prefix?: string; after?: string; back?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const vh = window.innerHeight;
      const els = items.map((s) => document.getElementById(`${prefix}${s.id}`));
      let at = 0;
      els.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= vh * 0.45) at = i; });
      const facts = document.querySelector(after);
      // The site footer is the page's last <footer> (cards can have their own).
      const foots = document.querySelectorAll('footer');
      const foot = foots[foots.length - 1];
      setActive(at);
      setProgress(window.scrollY / Math.max(1, document.documentElement.scrollHeight - vh));
      setShow(!!facts && facts.getBoundingClientRect().bottom < vh * 0.5 && (!foot || foot.getBoundingClientRect().top > vh - 24));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items, prefix, after]);

  // Closes on Escape, on a tap outside, and when the pill hides.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); menuRef.current?.focus(); } };
    const onDown = (e: PointerEvent) => { if (!navRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);
  useEffect(() => { if (!show) setOpen(false); }, [show]);

  const go = (id: string) => {
    setOpen(false);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(`${prefix}${id}`)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const current = items[active];
  return (
    <>
      <div className={`lx-scrim${open ? ' on' : ''}`} aria-hidden="true" />
      <nav ref={navRef} className={`lx-pill${show ? ' show' : ''}${open ? ' open' : ''}${back ? '' : ' no-back'}`} aria-label="Sections on this page"
        style={{ '--p': progress } as CSSProperties} inert={!show}>
        <div className="lx-sheet" id="lx-sheet">
          <small>Jump to a section</small>
          <div className="lx-chips">
            {items.map((s, i) => (
              <button key={s.id} type="button" style={{ '--i': i } as CSSProperties} aria-current={i === active ? 'true' : undefined}
                tabIndex={open ? 0 : -1} onClick={() => go(s.id)}>
                <i>{pad(i + 1)}</i>{s.nav}
              </button>
            ))}
          </div>
        </div>
        <div className="lx-bar">
          {back && <button type="button" className="lx-back" aria-label="Go back" onClick={goBack}><Icon name="ArrowLeft" /></button>}
          <button ref={menuRef} type="button" className="lx-menu" aria-expanded={open} aria-controls="lx-sheet" onClick={() => setOpen((o) => !o)}>
            <span className="lx-bars" aria-hidden="true"><i /><i /><i /></span>
            <span className="lx-menu-t">Sections</span>
          </button>
          <button type="button" className="lx-now" onClick={() => setOpen((o) => !o)} aria-label={`Section ${active + 1} of ${items.length}: ${current?.nav}. Show all sections`}>
            <span className="lx-ring" aria-hidden="true">
              <svg viewBox="0 0 40 40"><circle className="lx-ring-tr" cx="20" cy="20" r="18" pathLength={100} /><circle className="lx-ring-fl" cx="20" cy="20" r="18" pathLength={100} /></svg>
              <b key={active}>{pad(active + 1)}</b>
            </span>
            <span className="lx-now-t" key={current?.id} aria-hidden="true">
              <small>Section {active + 1} of {items.length}</small>
              <b>{current?.nav}</b>
            </span>
          </button>
          {cta ? (
            <a className="lx-go" href={cta.href} target="_blank" rel="noopener" aria-label={cta.label}>
              <span className="lx-go-t">{ctaWord(cta.label)}</span><LinkIcon label={cta.label} />
            </a>
          ) : (
            <button type="button" className="lx-go" aria-label="Back to the top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <span className="lx-go-t">Top</span><Icon name="ArrowUp" />
            </button>
          )}
        </div>
      </nav>
    </>
  );
}
