import type { ReactNode } from 'react';
import { titleFit } from '@/lib/css';

/* Shared by the project pages (ProjectShowcase) and the Unity game pages (GameShowcase). */

export interface TicketHeroProps {
  /** Cover banner; keeps the #hero-banner / #hero-img ids the parallax in case-study.ts reads. */
  cover: string;
  alt: string;
  title: string;
  kicker: string;
  tagline: string;
  /** Position in its own list, printed on the stub as "№ 02". */
  no: number;
  /** Short code under the barcode, e.g. "DEV · NEARLY". */
  code: string;
  facts: { label: string; value: string }[];
  /** The call-to-action buttons under the ticket. */
  children: ReactNode;
}

/**
 * The page header as an admission ticket: the cover banner is the ticket's art,
 * torn off along a perforation from a dark stub that carries the title, the
 * kicker, every fact and a barcode. The tagline and buttons sit under it.
 */
export default function TicketHero({ cover, alt, title, kicker, tagline, no, code, facts, children }: TicketHeroProps) {
  return (
    <header className="gs-hero">
      <div className="gs-ticket">
        <div className="gs-hero-art" id="hero-banner">
          <img src={cover} alt={alt} id="hero-img" loading="eager" decoding="async" fetchPriority="high" />
        </div>
        <div className="gs-stub">
          <div className="gs-stub-head" aria-hidden="true">
            <span>Admit one</span>
            <span>№ {String(no).padStart(2, '0')}</span>
          </div>
          <div className="gs-kicker">{kicker}</div>
          <h1 className="gs-title" style={titleFit(title)}>{title}</h1>
          <dl className="gs-stub-facts">
            {facts.map((f) => {
              const live = /^status$/i.test(f.label) && /live|ongoing|shipped|playable/i.test(f.value);
              return (
                <div key={f.label}>
                  <dt>{f.label}{live && <span className="gs-fact-live" aria-hidden="true" />}</dt>
                  <dd>{f.value}</dd>
                </div>
              );
            })}
          </dl>
          <div className="gs-stub-code" aria-hidden="true">
            <i />
            <span>{code}</span>
          </div>
        </div>
      </div>
      <div className="gs-hero-copy">
        <p className="gs-tagline">{tagline}</p>
        <div className="gs-cta-row">{children}</div>
      </div>
    </header>
  );
}
