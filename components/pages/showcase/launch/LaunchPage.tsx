'use client';
import { type ReactNode, useEffect } from 'react';
import Link from 'next/link';
import { cssVars } from '@/lib/css';
import { initProjects } from '@/lib/scripts/projects';
import { initCaseStudy } from '@/lib/scripts/case-study';
import { initStackCards } from '@/lib/scripts/stack-cards';
import { initLaunch } from '@/lib/scripts/launch';
import { initBalanceRows } from '@/lib/scripts/balance-rows';
import { Icon } from '@/components/ui/Icon';
import type { Link as ProjectLink } from '../types';
import { type LxSection, Sections } from './parts';
import SectionPill from './SectionPill';
import '@/styles/projects/project-launch.css';

/**
 * The frame every project page shares: back link, hero, the sections, the
 * pager to the next project, the section pill and the screenshot lightbox
 * (#cs-modal, driven by lib/scripts/case-study.ts).
 */
export default function LaunchPage({ accent, accent2, hero, sections, cta, pager, title }: {
  accent: string; accent2: string; hero: ReactNode; sections: LxSection[]; cta?: ProjectLink; pager: ReactNode; title: string;
}) {
  useEffect(() => {
    const disposers = [initProjects(), initCaseStudy(), initStackCards(), initLaunch(), initBalanceRows()];
    return () => disposers.forEach((d) => d && d());
  }, []);

  return (
    <>
      <main>
        <div className="gs-page lx" style={cssVars({ '--gs-a': accent, '--gs-b': accent2 })}>
          <Link href="/projects/development" className="back-link"><span><Icon name="ArrowLeft" /></span> Back to Projects</Link>
          {hero}
          <Sections items={sections} />
          {pager}
          <SectionPill items={sections.map(({ id, nav }) => ({ id, nav }))} cta={cta} />
        </div>
      </main>

      <div id="cs-modal" className="cs-modal-overlay" aria-hidden="true" inert>
        <button id="cs-modal-zoom" className="cs-modal-btn zoom-btn" aria-label="Zoom image">
          <svg viewBox="0 0 24 24"><path d="M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35" /><path d="M11 8v6M8 11h6" /></svg>
        </button>
        <button id="cs-modal-close" className="cs-modal-btn" aria-label="Close modal">
          <svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>
        <button id="cs-modal-prev" className="cs-modal-nav-btn" aria-label="Previous image">
          <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button id="cs-modal-next" className="cs-modal-nav-btn" aria-label="Next image">
          <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg>
        </button>
        <div className="cs-modal-container">
          <div className="cs-modal-content">
            <img id="cs-modal-img" alt={`${title} screen`} loading="lazy" decoding="async" />
            <div className="cs-modal-info">
              <div id="cs-modal-counter" className="cs-modal-counter">0 / 0</div>
              <h3 id="cs-modal-title" className="cs-modal-title"></h3>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
