'use client';
import { type CSSProperties, type ReactNode, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import StandardShell from '@/components/StandardShell';
import { initProjects } from '@/lib/scripts/projects';
import { Icon } from '@/components/ui/Icon';
import { DEVELOPMENT_PROJECTS, type DevelopmentProject } from '@/components/pages/developmentProjects';
import { whenRevealed } from '@/lib/cosmic/controller';

/**
 * How many covers are fetched up front: the featured row plus the first row
 * of the grid. Everything below is lazy - twenty-nine thumbnails used to be
 * about 3.5 MB requested before the page had finished laying out.
 */
const EAGER_CARDS = 3;

/* ── What kind of work each project is ─────────────────────────────────────── */

type Kind = 'dev' | 'design' | 'game' | 'unity';

interface KindMeta { id: Kind; label: string; short: string; badge: string; blurb: string; cta: string }

const KINDS: KindMeta[] = [
  { id: 'dev', label: 'Development', short: 'Development', badge: 'Development', blurb: 'Live products, apps and full-stack projects I have built, ranging from a machine learning phishing detector to Android home screen widgets.', cta: 'View project' },
  { id: 'design', label: 'UI/UX Case Studies', short: 'UI/UX Design', badge: 'UI/UX Case Study', blurb: 'Interface design for web and mobile that starts with research, from personas and user flows all the way to complete design systems.', cta: 'Read case study' },
  { id: 'unity', label: 'Unity Games', short: 'Unity Games', badge: 'Unity Game', blurb: 'Games I built in Unity 6 that run in the browser through WebGL, with single-player modes, AI opponents and online multiplayer.', cta: 'View game' },
  { id: 'game', label: 'Web Games', short: 'Web Games', badge: 'Web Game', blurb: 'Browser games from my Game Engine arcade, with 3D scenes, real-time game loops and maths that can be proven fair.', cta: 'View game' },
];
const KIND = Object.fromEntries(KINDS.map((k) => [k.id, k])) as Record<Kind, KindMeta>;

const kindOf = (p: DevelopmentProject): Kind => {
  const cats = p.cat.split(' ');
  if (cats.includes('unity')) return 'unity';
  if (cats.includes('games')) return 'game';
  if (cats.includes('dev')) return 'dev';
  return 'design';
};

type Cat = 'all' | Kind;
/** Design work can be narrowed further to the studies that also ship a mobile layout. */
type Platform = 'all' | 'mobile';

const isMobile = (p: DevelopmentProject) => p.cat.split(' ').includes('mobile');

const pad = (n: number) => String(n).padStart(2, '0');

const matchesQuery = (p: DevelopmentProject, q: string) => {
  if (!q) return true;
  const hay = `${p.title} ${p.label} ${p.tag} ${p.desc} ${p.tags.join(' ')}`.toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
};

/** Line icons for the type chips, drawn on a 20px grid in the chip's accent. */
const CAT_ICONS: Record<Cat, ReactNode> = {
  all: <><rect x="3" y="3" width="6" height="6" rx="1.5" /><rect x="11" y="3" width="6" height="6" rx="1.5" /><rect x="3" y="11" width="6" height="6" rx="1.5" /><rect x="11" y="11" width="6" height="6" rx="1.5" /></>,
  dev: <><path d="m7 6-4 4 4 4" /><path d="m13 6 4 4-4 4" /><path d="m11 4-2 12" /></>,
  design: <><path d="M10 3 15 9.5 10 17 5 9.5Z" /><circle cx="10" cy="10.5" r="1.6" /><path d="M10 3v5.9" /></>,
  unity: <><path d="M10 2.5 16.5 6v8L10 17.5 3.5 14V6Z" /><path d="M3.5 6 10 9.5 16.5 6" /><path d="M10 9.5v8" /></>,
  game: <><path d="M6.5 6h7A3.5 3.5 0 0 1 17 9.5l.5 3.6a1.9 1.9 0 0 1-3.3 1.5L12.5 13h-5l-1.7 1.6a1.9 1.9 0 0 1-3.3-1.5L3 9.5A3.5 3.5 0 0 1 6.5 6Z" /><path d="M7 8.3v3M5.5 9.8h3" /><circle cx="13" cy="9" r=".6" /><circle cx="14.5" cy="10.6" r=".6" /></>,
};

/* ── Gallery card ──────────────────────────────────────────────────────────── */

/** What each stack tag is, so its colour says it at a glance. Anything not
 *  listed (a new tool) shows in the neutral "other" colour until it's added. */
type StackKind = 'code' | 'data' | 'platform' | 'ai' | 'tools' | 'fair' | 'design' | 'other';
const STACK_KINDS: { id: StackKind; label: string }[] = [
  { id: 'code', label: 'Framework & language' },
  { id: 'data', label: 'Data & network' },
  { id: 'platform', label: 'Platform' },
  { id: 'ai', label: 'AI' },
  { id: 'tools', label: 'Tools & pipeline' },
  { id: 'fair', label: 'Fairness & security' },
  { id: 'design', label: 'Design' },
  { id: 'other', label: 'Project' },
];
const STACK_KIND_LABEL = Object.fromEntries(STACK_KINDS.map((k) => [k.id, k.label])) as Record<StackKind, string>;
const STACK: Record<string, StackKind> = Object.fromEntries(([
  ['code', ['Unity 6', 'Unity', 'C#', 'React', 'React.js', 'Vue.js', 'Kotlin', 'Compose', 'three.js', 'TypeScript', 'TS', 'Next.js', 'Express 5', 'Rust', 'Node.js', 'Django', 'Glance Widgets']],
  ['data', ['PostgreSQL', 'SignalR', 'SignalR Arenas', 'WebSocket', 'WebSockets', 'OpenStreetMap', 'Open Data', 'Online Multiplayer', 'Shared Table']],
  ['platform', ['Android', 'IME', 'WebGL', 'Web', 'Web + Mobile', 'Windows', 'macOS', 'Netlify', 'Live Website', 'Web Portal', 'OBS Overlays']],
  ['ai', ['Gemini AI', 'Machine Learning', 'Monte Carlo AI', 'Alpha-Beta AI']],
  ['tools', ['Figma', 'Blender Pipeline', 'Procedural Blender', 'Custom Shaders', 'Synthesised Audio', 'Rope Physics', 'Zero Image Files', 'Herdr']],
  ['fair', ['HMAC Fairness', 'SHA-256 Fairness', 'Provably Fair', 'Commit-Reveal', 'Derived Paytable', 'Security']],
  ['design', ['UI/UX', 'Research', 'Dark + Light']],
] as [StackKind, string[]][]).flatMap(([k, list]) => list.map((t) => [t, k])));
const stackKind = (t: string): StackKind => STACK[t] ?? 'other';
const stackOf = (p: DevelopmentProject) => p.tags.flatMap((t) => t.split(' · '));

/**
 * Ambient poster: the cover, blurred, is the card's own backdrop, and the
 * cover itself sits on it in full - nothing is laid over the banner except the
 * go-ring, and that only on hover. Above the title, the kind chip filters the
 * page to that kind and a playable game's chip starts it; under the
 * description the stack tags are coloured by what each tool is.
 */
function Card({ p, onKind }: { p: DevelopmentProject; onKind: (k: Kind) => void }) {
  const kind = kindOf(p);
  return (
    <article className={`pc pc-${kind} px-${kind}`} data-rv-off="" style={{ '--img': `url(${p.img})` } as CSSProperties}>
      <div className="pc-media">
        <img src={p.img} alt={p.alt} loading={p.idx < EAGER_CARDS ? 'eager' : 'lazy'} decoding="async" />
      </div>
      <span className="pc-go" aria-hidden="true"><Icon name="ArrowUpRight" /></span>
      <div className="pc-body">
        <div className="pc-chips">
          <button type="button" className="pc-chip pc-chip-kind" onClick={() => onKind(kind)}
            aria-label={`Show all ${KIND[kind].label}`} title={`Show all ${KIND[kind].label}`}>
            <svg className="pc-chip-ico" viewBox="0 0 20 20" aria-hidden="true">{CAT_ICONS[kind]}</svg>
            <span>{KIND[kind].badge}</span>
            <svg className="pc-chip-go" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M11 6l4 4-4 4" /></svg>
          </button>
          {p.play ? (
            <a href={p.play} target="_blank" rel="noopener" className="pc-chip pc-chip-play" aria-label={`Play ${p.title} (opens in a new tab)`}>
              <span className="pc-chip-live" aria-hidden="true"><Icon name="Play" fill="currentColor" /></span>Playable
            </a>
          ) : p.status && (
            <span className={`pc-chip pc-chip-status${p.status === 'Live' ? ' is-live' : ''}`}>
              <span className="pc-chip-live" aria-hidden="true" />{p.status}
            </span>
          )}
        </div>
        <h3 className="pc-title"><Link href={p.href} className="px-stretch">{p.title}</Link></h3>
        <p className="pc-desc">{p.desc}</p>
        <ul className="pc-tags" aria-label="Built with">
          {stackOf(p).map((t) => {
            const k = stackKind(t);
            return <li key={t} className={`st-${k}`} title={STACK_KIND_LABEL[k]}>{t}</li>;
          })}
        </ul>
      </div>
    </article>
  );
}

/* ── Index list with a cursor-following cover preview ──────────────────────── */

function IndexList({ items }: { items: DevelopmentProject[] }) {
  const box = useRef<HTMLDivElement>(null);
  const peek = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<DevelopmentProject | null>(null);
  const move = (e: React.MouseEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (r && peek.current) peek.current.style.transform = `translate3d(${e.clientX - r.left + 28}px, ${e.clientY - r.top - 96}px, 0)`;
  };
  return (
    <div className="px-index" ref={box} onMouseMove={move} onMouseLeave={() => setHover(null)}>
      <div className="px-index-head" aria-hidden="true">
        <span>No.</span><span>Project</span><span>Type</span><span>Built with</span><span />
      </div>
      <ol>
        {items.map((p, i) => {
          const kind = kindOf(p);
          return (
            <li key={p.href} className={`px-row px-${kind}`} style={{ '--i': i } as CSSProperties} onMouseEnter={() => setHover(p)}>
              <span className="px-row-no">{pad(i + 1)}</span>
              <img className="px-row-thumb" src={p.img} alt="" loading="lazy" decoding="async" />
              <div className="px-row-main">
                <h3><Link href={p.href} className="px-stretch"><span className="px-row-t">{p.title}</span></Link></h3>
                <p>{p.label}</p>
              </div>
              <span className="px-row-kind"><i aria-hidden="true" />{KIND[kind].short}</span>
              <span className="px-row-tags">{p.tags.join(' · ')}</span>
              <span className="px-row-end">
                {p.play && (
                  <a href={p.play} target="_blank" rel="noopener" className="px-row-play" aria-label={`Play ${p.title} (opens in a new tab)`}><Icon name="Play" fill="currentColor" /> Play</a>
                )}
                <span className="px-row-arrow"><Icon name="ArrowRight" /></span>
              </span>
            </li>
          );
        })}
      </ol>
      <div ref={peek} className={`px-peek${hover ? ' on' : ''}${hover ? ` px-${kindOf(hover)}` : ''}`} aria-hidden="true">
        {hover && <img src={hover.img} alt="" />}
      </div>
    </div>
  );
}

/**
 * Cards rise in as they scroll into view, those arriving together one after
 * another. The site-wide ScrollReveal leaves them alone (data-rv-off) so this
 * can also animate the new set after a filter change. On the page's first
 * render (`ready` still false) the cards already on screen stay as they are,
 * unless the intro or a page transition covers the page: then they come in as
 * it lifts.
 */
function useCardReveal(box: React.RefObject<HTMLDivElement | null>, key: string, ready: boolean) {
  useLayoutEffect(() => {
    const el = box.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const html = document.documentElement;
    const covered = ['intro', 'pt-busy', 'pt-cover'].some((c) => html.classList.contains(c));
    const vh = window.innerHeight;
    const todo = Array.from(el.querySelectorAll<HTMLElement>('.pc')).filter((c) => {
      if (c.dataset.pc === 'in' || c.dataset.pc === 'shown') return false;
      if (!ready && !covered && c.getBoundingClientRect().top < vh * 0.96) { c.dataset.pc = 'shown'; return false; }
      c.dataset.pc = 'wait';
      return true;
    });
    if (!todo.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, n) => {
        const c = e.target as HTMLElement;
        io.unobserve(c);
        c.style.setProperty('--pc-d', `${Math.min(n, 5) * 90}ms`);
        c.dataset.pc = 'in';
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    const unwait = whenRevealed(() => todo.forEach((c) => io.observe(c)));
    return () => { unwait(); io.disconnect(); };
  }, [box, key]);
}

function Results({ items, index, ready, onKind }: { items: DevelopmentProject[]; index: boolean; ready: boolean; onKind: (k: Kind) => void }) {
  const box = useRef<HTMLDivElement>(null);
  useCardReveal(box, `${index}|${items.map((p) => p.href).join()}`, ready);
  return index
    ? <IndexList items={items} />
    : <div ref={box} className="px-gallery">{items.map((p) => <Card key={p.href} p={p} onKind={onKind} />)}</div>;
}

/* ── Page ──────────────────────────────────────────────────────────────────── */

export default function DevelopmentProjectsClient() {
  const [cat, setCat] = useState<Cat>('all');
  const [platform, setPlatform] = useState<Platform>('all');
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(false);
  const resultsTop = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLSpanElement>(null);
  const moreRef = useRef<HTMLSpanElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [ind, setInd] = useState<{ x: number; w: number } | null>(null);
  const [stuck, setStuck] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => initProjects(), []);
  // Past the first render: galleries mounted from now on (a filter or layout
  // change) animate every card in, on screen or not.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  // The glowing pill behind the active type chip slides to whichever chip is
  // on. Measured after layout, and again on resize because chip widths follow
  // the font size.
  useLayoutEffect(() => {
    const measure = () => {
      const on = chipsRef.current?.querySelector<HTMLElement>('.px-chip-btn.on');
      if (on) setInd({ x: on.offsetLeft, w: on.offsetWidth });
    };
    measure();
    window.addEventListener('resize', measure);
    // On a phone, All stays put and the other types scroll sideways as icons,
    // the picked one opening up to show its name. Once it has opened, centre
    // it in that strip without ever moving the page itself.
    const strip = moreRef.current;
    const on = strip?.querySelector<HTMLElement>('.px-chip-btn.on');
    const centre = window.setTimeout(() => {
      if (!strip || !on || strip.scrollWidth <= strip.clientWidth) return;
      const left = on.offsetLeft - (strip.clientWidth - on.offsetWidth) / 2;
      strip.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }, 380);
    return () => { window.removeEventListener('resize', measure); window.clearTimeout(centre); };
  }, [cat]);

  // When the type strip scrolls sideways, fade whichever edge has more types past it.
  useEffect(() => {
    const strip = moreRef.current;
    if (!strip) return;
    const edges = () => {
      const more = strip.scrollWidth - strip.clientWidth;
      strip.toggleAttribute('data-more-l', more > 1 && strip.scrollLeft > 1);
      strip.toggleAttribute('data-more-r', more > 1 && strip.scrollLeft < more - 1);
    };
    edges();
    strip.addEventListener('scroll', edges, { passive: true });
    strip.addEventListener('transitionend', edges);
    window.addEventListener('resize', edges);
    return () => {
      strip.removeEventListener('scroll', edges);
      strip.removeEventListener('transitionend', edges);
      window.removeEventListener('resize', edges);
    };
  }, []);

  // Phones get a shorter placeholder so it isn't cut off.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 600px)');
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // The bar takes a heavier shadow once it is pinned under the navbar, which
  // is shorter on phones (the bar's `top` in projects-index.css).
  useEffect(() => {
    const el = resultsTop.current;
    if (!el) return;
    const mq = window.matchMedia('(max-width: 900px)');
    let io: IntersectionObserver | null = null;
    const watch = () => {
      io?.disconnect();
      const top = mq.matches ? 85 : 105;
      io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < top + 7), {
        rootMargin: `-${top}px 0px 0px 0px`,
      });
      io.observe(el);
    };
    watch();
    mq.addEventListener('change', watch);
    return () => { io?.disconnect(); mq.removeEventListener('change', watch); };
  }, []);

  // While the bar is pinned, the page's top shade reaches down past it (on
  // phones, projects-index.css), so cards scrolling under it fade out first.
  useEffect(() => {
    const body = document.body;
    const root = document.documentElement;
    const mark = () => {
      const bar = barRef.current;
      if (bar) root.style.setProperty('--px-bar-end', `${Math.round(bar.getBoundingClientRect().bottom)}px`);
    };
    body.toggleAttribute('data-px-stuck', stuck);
    if (stuck) mark();
    window.addEventListener('resize', mark);
    return () => { window.removeEventListener('resize', mark); body.removeAttribute('data-px-stuck'); };
  }, [stuck]);

  // "/" jumps to search from anywhere on the page, as on most catalogues.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Category, search and layout live in the URL, so Back from a project
  // returns to the same view and a filtered list can be shared. The old
  // ?type=web / ?type=mobile links map onto the design category.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const t = sp.get('type');
    if (t === 'web') setCat('design');
    else if (t === 'mobile') { setCat('design'); setPlatform('mobile'); }
    else if (t && KINDS.some((k) => k.id === t)) setCat(t as Kind);
    if (sp.get('platform') === 'mobile') setPlatform('mobile');
    if (sp.get('q')) setQuery(sp.get('q')!);
    if (sp.get('view') === 'index' || sp.get('view') === 'list') setIndex(true);
  }, []);
  useEffect(() => {
    const sp = new URLSearchParams();
    if (cat !== 'all') sp.set('type', cat);
    if (cat === 'design' && platform === 'mobile') sp.set('platform', 'mobile');
    if (query) sp.set('q', query);
    if (index) sp.set('view', 'index');
    const qs = sp.toString();
    window.history.replaceState(window.history.state, '', qs ? `?${qs}` : window.location.pathname);
  }, [cat, platform, query, index]);

  const byKind = useMemo(
    () => Object.fromEntries(KINDS.map((k) => [k.id, DEVELOPMENT_PROJECTS.filter((p) => kindOf(p) === k.id)])) as Record<Kind, DevelopmentProject[]>,
    [],
  );
  const results = useMemo(
    () => DEVELOPMENT_PROJECTS.filter((p) =>
      (cat === 'all' || kindOf(p) === cat) &&
      (cat !== 'design' || platform === 'all' || isMobile(p)) &&
      matchesQuery(p, query)),
    [cat, platform, query],
  );

  const grouped = cat === 'all' && !query;

  const pickCat = (c: Cat) => {
    setCat(c);
    setPlatform('all');
    // The bar is sticky, so a chip can be pressed deep in a long list; jump
    // back to the top of the results so the new set starts in view.
    const el = resultsTop.current;
    if (el && el.getBoundingClientRect().top < 0) {
      el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
  };
  // From the hero: filter to one kind and bring its results into view.
  const jumpTo = (c: Cat) => {
    pickCat(c);
    requestAnimationFrame(() => resultsTop.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start',
    }));
  };
  const reset = () => { setCat('all'); setPlatform('all'); setQuery(''); };

  const chips: { id: Cat; label: string; n: number }[] = [
    { id: 'all', label: 'All', n: DEVELOPMENT_PROJECTS.length },
    ...KINDS.map((k) => ({ id: k.id, label: k.short, n: byKind[k.id].length })),
  ];

  const renderChip = (c: { id: Cat; label: string; n: number }) => (
    <button key={c.id} type="button" aria-pressed={cat === c.id} aria-label={`${c.label}, ${c.n} projects`}
      className={`px-chip-btn px-${c.id}${cat === c.id ? ' on' : ''}`} onClick={() => pickCat(c.id)}>
      <svg className="px-ico" viewBox="0 0 20 20" aria-hidden="true">{CAT_ICONS[c.id]}</svg>
      <b className="px-chip-t">{c.label}</b><span>{c.n}</span>
    </button>
  );

  return (
    <StandardShell
      active="projects"
      dataPage="projects"
      tagline={<>Architecting the <span className="tagline-name">Digital Cosmos</span></>}
    >
      <main className="pj-page">
        <header className="pj-hero">
          <Link href="/projects" className="back-link"><span><Icon name="ArrowLeft" /></span> Back to Project Categories</Link>
          <p className="section-label">Digital Craft</p>
          <h1 className="page-title">Development Projects</h1>
          <p className="pj-intro">
            Here you&apos;ll find the things I&apos;ve designed and built over the years. There are UI/UX case studies
            that walk through my research and design process, full-stack apps that people are using today, and browser
            games you can jump into and play right now.
          </p>
          {/* The portfolio's make-up: the total, then one tile per kind of work
              with a dot per project, so the split reads at a glance. Each tile
              filters the list below to that kind. */}
          <div className="pj-mix">
            <div className="pj-mix-total">
              <b>{DEVELOPMENT_PROJECTS.length}</b>
              <span>Projects in<br />the portfolio</span>
            </div>
            <ul className="pj-mix-kinds">
              {KINDS.map((k, i) => {
                const n = byKind[k.id].length;
                return (
                  <li key={k.id}>
                    <button type="button" className={`pj-kind px-${k.id}`} style={{ '--d': i } as CSSProperties}
                      onClick={() => jumpTo(k.id)} aria-label={`${n} ${k.label} - show them`}>
                      <span className="pj-kind-top">
                        <svg className="pj-kind-ico" viewBox="0 0 20 20" aria-hidden="true">{CAT_ICONS[k.id]}</svg>
                        <svg className="pj-kind-go" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M7 5h8v8" /></svg>
                      </span>
                      <b>{n}</b>
                      <span className="pj-kind-label">{k.short}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </header>

        <div ref={resultsTop} className="px-anchor" />
        <div ref={barRef} className={`px-bar px-${cat}${stuck ? ' stuck' : ''}`}>
          <div className="px-bar-status">
            <span ref={chipsRef} className={`px-chips${ind ? ' ready' : ''}`} role="group" aria-label="Filter projects by type"
              style={ind ? ({ '--x': `${ind.x}px`, '--w': `${ind.w}px` } as CSSProperties) : undefined}>
              <span className="px-chips-ind" aria-hidden="true" />
              {renderChip(chips[0])}
              <i className="px-chips-sep" aria-hidden="true" />
              <span ref={moreRef} className="px-chips-more">{chips.slice(1).map(renderChip)}</span>
            </span>
          </div>
          <div className="px-tools">
            <label className={`px-search${query ? ' has' : ''}`}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4 4" /></svg>
              <input ref={searchRef} type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder={narrow ? 'Search projects…' : 'Search projects, tools, tags…'} aria-label="Search projects" aria-keyshortcuts="/" />
              <kbd aria-hidden="true">/</kbd>
              {query && (
                <button type="button" className="px-search-clear" aria-label="Clear search"
                  onClick={() => { setQuery(''); searchRef.current?.focus(); }}>
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m6 6 8 8M14 6l-8 8" /></svg>
                </button>
              )}
            </label>
            <div className="px-view" role="group" aria-label="Layout">
              <button type="button" title="Gallery view" aria-label="Gallery view" aria-pressed={!index} className={!index ? 'on' : ''} onClick={() => setIndex(false)}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" /></svg>
                <span className="px-view-label">Gallery</span>
              </button>
              <button type="button" title="Index view" aria-label="Index view" aria-pressed={index} className={index ? 'on' : ''} onClick={() => setIndex(true)}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 2h14v2H1zM1 7h14v2H1zM1 12h14v2H1z" /></svg>
                <span className="px-view-label">Index</span>
              </button>
            </div>
          </div>
        </div>
        <p className="pj-sr" aria-live="polite">{results.length} projects shown</p>

        {grouped ? (
          KINDS.map((k, n) => (
            <section key={k.id} className={`px-chapter px-${k.id}`} aria-labelledby={`px-h-${k.id}`}>
              <header className="px-chapter-head">
                <span className="px-chapter-no" aria-hidden="true">{pad(n + 1)}</span>
                <div>
                  <h2 id={`px-h-${k.id}`}>{k.label}</h2>
                  <p>{k.blurb}</p>
                </div>
                <span className="px-chapter-count">{byKind[k.id].length} projects</span>
              </header>
              <Results items={byKind[k.id]} index={index} ready={ready} onKind={jumpTo} />
            </section>
          ))
        ) : results.length ? (
          <section key={cat + query} className={`px-chapter${cat !== 'all' ? ` px-${cat}` : ''}`} aria-label="Matching projects">
            <header className="px-chapter-head px-chapter-head-sm">
              <div>
                <h2>{query ? <>Results for “{query}”</> : cat === 'all' ? 'All work' : KIND[cat].label}</h2>
                {cat !== 'all' && !query && <p>{KIND[cat].blurb}</p>}
              </div>
              <div className="px-chapter-side">
                {cat === 'design' && (
                  <span className="px-sub" role="group" aria-label="Screens">
                    <button type="button" aria-pressed={platform === 'all'} className={platform === 'all' ? 'on' : ''} onClick={() => setPlatform('all')}>
                      All screens
                    </button>
                    <button type="button" aria-pressed={platform === 'mobile'} className={platform === 'mobile' ? 'on' : ''} onClick={() => setPlatform('mobile')}>
                      With mobile
                    </button>
                  </span>
                )}
                <span className="px-chapter-count">{results.length} projects</span>
              </div>
            </header>
            <Results items={results} index={index} ready={ready} onKind={jumpTo} />
          </section>
        ) : (
          <div className="pj-empty">
            <p>No projects match {query ? <>“{query}”</> : 'this filter'}.</p>
            <button type="button" className="px-btn" onClick={reset}>Clear filters</button>
          </div>
        )}
      </main>
    </StandardShell>
  );
}
