import { Fragment, type ReactNode } from 'react';
import { Icon, type IconName } from '@/components/ui/Icon';
import { titleFit } from '@/lib/css';
import { GithubMark } from '../TechLogo';
import { LicenceLogo, licenceOf } from './Licence';
import type { Fact, Link } from '../types';

const FACT_ICONS: [RegExp, IconName][] = [
  [/role/i, 'UserRound'],
  [/team|players?/i, 'Users'],
  [/platform|device/i, 'Smartphone'],
  [/type|genre|kind/i, 'Layers'],
  [/stack|engine|tech|built/i, 'CodeXml'],
  [/version|release/i, 'Tag'],
  [/licen[cs]e/i, 'Scale'],
  [/status/i, 'Activity'],
  [/time|year|date|duration|when/i, 'CalendarDays'],
  [/client|company|for\b/i, 'Building2'],
];
const factIcon = (label: string): IconName => FACT_ICONS.find(([re]) => re.test(label))?.[1] ?? 'Info';
/** A fact that states a licence ("Licence: Open source · MIT", "Data: … (CC BY 4.0)") shows the licence's logo. */
const isLicence = (f: Fact) => (/licen[cs]e|data/i.test(f.label)) && !!licenceOf(f.value);

/** The icon a project link gets from its label: download, source, play or "opens elsewhere". */
export function LinkIcon({ label }: { label: string }) {
  if (/download|apk|install/i.test(label)) return <Icon name="Download" />;
  if (/github|source/i.test(label)) return <GithubMark />;
  if (/^play\b|demo/i.test(label)) return <Icon name="Play" fill="currentColor" />;
  return <Icon name="ArrowUpRight" />;
}

/** The project's links as buttons, the first one filled. */
export function LinkButtons({ links }: { links: Link[] }) {
  return (
    <>
      {links.map((l, i) => (
        <a key={l.href} className={`lx-btn${i === 0 ? ' lx-btn-pri' : ''}`} href={l.href} target="_blank" rel="noopener">
          <LinkIcon label={l.label} />{l.label}
        </a>
      ))}
    </>
  );
}

/**
 * The top of every project page: the project's banner first, large, then the
 * kicker, title, tagline and links, then the fact sheet.
 */
export default function LaunchHero({ cover, alt, title, kicker, tagline, facts, children }: {
  cover: string; alt: string; title: string; kicker: string; tagline: string; facts: Fact[]; children?: ReactNode;
}) {
  return (
    <header className="lx-hero">
      <figure className="lx-banner">
        <div className="lx-frame">
          <img src={cover} alt={alt} width={1920} height={1080} fetchPriority="high" decoding="async" />
          <span className="lx-shine" aria-hidden="true" />
        </div>
      </figure>
      <div className="lx-intro">
        <span className="lx-kick"><i aria-hidden="true" />{kicker}</span>
        <h1 style={titleFit(title)}>
          {/* Each word in its own span, so a hyphenated word never breaks at its hyphen. */}
          {title.split(' ').map((w, i) => <Fragment key={i}>{i > 0 && ' '}<span>{w}</span></Fragment>)}
        </h1>
        <p>{tagline}</p>
        {children && <div className="lx-cta">{children}</div>}
      </div>
      {facts.length > 0 && (
        <dl className="lx-facts">
          {facts.map((f) => (
            <div key={f.label}>
              {isLicence(f) ? (
                <span className="lx-ic lx-ic-lic"><LicenceLogo text={f.value} /></span>
              ) : (
                <span className="lx-ic"><Icon name={factIcon(f.label)} /></span>
              )}
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  );
}
