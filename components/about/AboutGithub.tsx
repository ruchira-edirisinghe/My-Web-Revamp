'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Activity, ArrowUpRight, CalendarCheck, CircleDot, Eye, Flame, FolderGit2, GitPullRequest, Star,
} from 'lucide-react';
import { cssVars } from '@/lib/css';
import { BRAND } from '@/components/BentoCard';
import data from '@/components/about/github-stats.json';

/* About: life on GitHub. Six stat tiles and the contribution calendar, for all
   time or one year at a time. The numbers come from a snapshot made at build
   time (scripts/github-stats.mjs), since the page can't call GitHub itself.
   Styles: styles/about/github.css (.gh-). */

type Year = { total: number; prs: number; issues: number; repos: number; start: string; days: number[] };
const YEARS = data.years as Record<string, Year>;
const YEAR_KEYS = Object.keys(YEARS).sort().reverse();
const PROFILE = `https://github.com/${data.login}`;

const DAY = 86400000;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// Dates are handled as UTC midnights, so the server and the browser agree.
const ms = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
const fmtDate = (t: number) => { const d = new Date(t); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const fmt = (n: number) => n.toLocaleString('en-US');
const TODAY = ms(data.updated);

type Day = { t: number; c: number };

/** Every recorded day, oldest first. */
const ALL_DAYS: Day[] = YEAR_KEYS.slice().reverse().flatMap((y) => {
  const s = ms(YEARS[y].start);
  return YEARS[y].days.map((c, i) => ({ t: s + i * DAY, c }));
});

function streaks(days: Day[]) {
  let best = 0, run = 0, top: Day | null = null;
  for (const d of days) {
    run = d.c > 0 ? run + 1 : 0;
    if (run > best) best = run;
    if (d.c > 0 && (!top || d.c > top.c)) top = d;
  }
  // The current streak may still be alive today even if today has none yet.
  let cur = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].c > 0) cur++;
    else if (i === days.length - 1) continue;
    else break;
  }
  return { best, cur, top, active: days.filter((d) => d.c > 0).length };
}

type Range = 'all' | string;
type Tile = { key: string; label: string; value: number; icon: LucideIcon; c: string; note?: string };

function rangeDays(range: Range): Day[] {
  if (range === 'all') return ALL_DAYS;
  const s = ms(YEARS[range].start);
  return YEARS[range].days.map((c, i) => ({ t: s + i * DAY, c }));
}

/** The calendar for a range: week columns from Sunday, cells null for padding. */
function calendar(range: Range) {
  let from: number, to: number;
  if (range === 'all') { to = TODAY; from = TODAY - 52 * 7 * DAY - new Date(TODAY).getUTCDay() * DAY; }
  else { from = Date.UTC(+range, 0, 1); to = Date.UTC(+range, 11, 31); }
  const counts = new Map(ALL_DAYS.map((d) => [d.t, d.c]));
  const first = from - new Date(from).getUTCDay() * DAY;
  const weeks: ({ t: number; c: number; future: boolean } | null)[][] = [];
  for (let w = first; w <= to; w += 7 * DAY) {
    const col = [];
    for (let i = 0; i < 7; i++) {
      const t = w + i * DAY;
      col.push(t < from || t > to ? null : { t, c: counts.get(t) ?? 0, future: t > TODAY });
    }
    weeks.push(col);
  }
  // Level thresholds: quartiles of the days that had any contributions.
  const lit = weeks.flat().filter((d) => d && d.c > 0).map((d) => d!.c).sort((a, b) => a - b);
  const q = (p: number) => lit[Math.min(lit.length - 1, Math.floor(lit.length * p))] ?? 1;
  const cuts = [q(0.25), q(0.5), q(0.75)];
  const level = (c: number) => (c <= 0 ? 0 : c <= cuts[0] ? 1 : c <= cuts[1] ? 2 : c <= cuts[2] ? 3 : 4);
  // A month label over the first week that starts in it.
  const months: { w: number; m: string }[] = [];
  weeks.forEach((col, w) => {
    const d = col.find(Boolean);
    if (!d) return;
    const day = new Date(d.t);
    if (day.getUTCDate() <= 7 && (w > 0 || day.getUTCDate() === 1)) months.push({ w, m: MONTHS[day.getUTCMonth()] });
    else if (w === 0 && range === 'all') months.push({ w, m: MONTHS[day.getUTCMonth()] });
  });
  if (months.length > 1 && months[1].w - months[0].w < 3) months.shift();
  return { weeks, level, months };
}

/** Counts a number up from where it was to its new value. */
function useCount(target: number, run: boolean) {
  const [n, setN] = useState(target);
  const from = useRef<number | null>(null);
  useEffect(() => {
    if (!run) { from.current = 0; setN(0); return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(target); from.current = target; return; }
    const a = from.current ?? 0;
    let raf = 0, t0 = 0;
    const step = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / 1100, 1);
      const v = Math.round(a + (target - a) * (1 - Math.pow(1 - p, 3)));
      setN(v);
      from.current = v;
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  return n;
}

function StatTile({ tile, run, i }: { tile: Tile; run: boolean; i: number }) {
  const n = useCount(tile.value, run);
  const Ico = tile.icon;
  return (
    <li className="gh-tile" style={cssVars({ '--c': tile.c, '--j': i })}>
      <span className="gh-tile-ico" aria-hidden="true"><Ico size={18} strokeWidth={1.8} /></span>
      <span className="gh-tile-num" aria-hidden="true">{fmt(n)}</span>
      <span className="gh-tile-label">
        <span className="gh-sr">{fmt(tile.value)} </span>{tile.label}
      </span>
      {tile.note && <span className="gh-tile-note">{tile.note}</span>}
    </li>
  );
}

export default function AboutGithub() {
  const [range, setRange] = useState<Range>('all');
  const [seen, setSeen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);

  const days = useMemo(() => rangeDays(range), [range]);
  const s = useMemo(() => streaks(days), [days]);
  const cal = useMemo(() => calendar(range), [range]);
  const all = range === 'all';
  const yr = all ? null : YEARS[range];
  const total = all ? data.totals.contributions : yr!.total;

  const tiles: Tile[] = all
    ? [
        { key: 'c', label: 'Lifetime contributions', value: data.totals.contributions, icon: Activity, c: '#5ce0ff' },
        { key: 'r', label: 'Public repositories', value: data.totals.repos, icon: FolderGit2, c: '#a78bfa' },
        { key: 's', label: 'Stars earned', value: data.totals.stars, icon: Star, c: '#ffcc66' },
        { key: 'p', label: 'Pull requests', value: data.totals.prs, icon: GitPullRequest, c: '#4ade80' },
        { key: 'i', label: 'Issues opened', value: data.totals.issues, icon: CircleDot, c: '#ff7ab6' },
        { key: 'v', label: 'Profile views', value: data.totals.views, icon: Eye, c: '#60a5fa' },
      ]
    : [
        { key: 'c', label: `Contributions in ${range}`, value: yr!.total, icon: Activity, c: '#5ce0ff' },
        { key: 'p', label: 'Pull requests', value: yr!.prs, icon: GitPullRequest, c: '#4ade80' },
        { key: 'i', label: 'Issues opened', value: yr!.issues, icon: CircleDot, c: '#ff7ab6' },
        { key: 'r', label: 'New repositories', value: yr!.repos, icon: FolderGit2, c: '#a78bfa' },
        { key: 'a', label: 'Active days', value: s.active, icon: CalendarCheck, c: '#60a5fa' },
        { key: 'l', label: 'Longest streak (days)', value: s.best, icon: Flame, c: '#ffcc66' },
      ];

  // The numbers count up the first time the panel is on screen. (A data
  // attribute, not a class: the reveal script adds .is-in to this element.)
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setSeen(true);
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // On a narrow screen the calendar scrolls sideways; show the latest weeks.
  useEffect(() => {
    const sc = scroller.current;
    if (!sc || sc.scrollWidth <= sc.clientWidth) return;
    const last = sc.querySelector<HTMLElement>('[data-last]');
    sc.scrollLeft = last ? last.offsetLeft - sc.clientWidth + 48 : sc.scrollWidth;
  }, [range]);

  // One shared tooltip, moved by delegation so the grid never re-renders.
  const showTip = (target: EventTarget | null) => {
    const t = tip.current, sc = scroller.current;
    const cell = (target as HTMLElement | null)?.closest?.<HTMLElement>('[data-t]');
    if (!t || !sc) return;
    if (!cell) { t.classList.remove('is-on'); return; }
    const c = +cell.dataset.c!;
    t.innerHTML = cell.dataset.f
      ? `<b>${fmtDate(+cell.dataset.t!)}</b><span>Still to come</span>`
      : `<b>${c ? fmt(c) : 'No'} contribution${c === 1 ? '' : 's'}</b><span>${fmtDate(+cell.dataset.t!)}</span>`;
    const box = sc.parentElement!.getBoundingClientRect();
    const r = cell.getBoundingClientRect();
    const x = Math.max(70, Math.min(box.width - 70, r.left - box.left + r.width / 2));
    t.style.setProperty('--x', `${x}px`);
    t.style.setProperty('--y', `${r.top - box.top}px`);
    t.classList.add('is-on');
  };

  const lastActive = (() => {
    const flat = cal.weeks.flat();
    for (let i = flat.length - 1; i >= 0; i--) { const d = flat[i]; if (d && !d.future) return d.t; }
    return -1;
  })();

  const since = ms(data.since);
  const summary = all
    ? `${fmt(total)} contributions since ${MONTHS[new Date(since).getUTCMonth()]} ${new Date(since).getUTCFullYear()}; the calendar shows the last 12 months.`
    : `${fmt(total)} contributions in ${range} across ${s.active} active days.`;

  return (
    <section className="ab-sec gh" aria-labelledby="ab-gh-t">
      <header className="ab-head ab-rv">
        <p className="ab-kicker">Shipped in public</p>
        <h2 className="ab-title" id="ab-gh-t">Life on <span className="ab-glow">GitHub</span></h2>
        <p className="ab-lede">
          Most of what I build lives on GitHub, from client work and side projects to the tools I make for myself. Here&rsquo;s
          how that adds up. Pick a year to see how busy it was and how the work spread across the months.
        </p>
      </header>

      <div ref={panel} className="gh-panel ab-spot ab-rv" data-live={seen ? '' : undefined} style={cssVars({ '--c': '#5ce0ff' })}>
        <div className="gh-top">
          <a className="gh-who" href={PROFILE} target="_blank" rel="noopener noreferrer">
            <span className="gh-who-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d={BRAND.github} /></svg>
            </span>
            <span className="gh-who-text">
              <span className="gh-who-name">@{data.login}</span>
              <span className="gh-who-since">On GitHub since {MONTHS[new Date(since).getUTCMonth()]} {new Date(since).getUTCFullYear()} &middot; {fmt(data.totals.followers)} followers</span>
            </span>
            <ArrowUpRight className="gh-who-go" size={18} aria-hidden="true" />
          </a>

          <div className="gh-years" role="group" aria-label="Show stats for">
            {(['all', ...YEAR_KEYS] as Range[]).map((k) => (
              <button
                key={k}
                type="button"
                className="gh-year"
                aria-pressed={range === k}
                onClick={() => setRange(k)}
              >
                <span className="gh-year-k">{k === 'all' ? 'All time' : k}</span>
                <span className="gh-year-n">{fmt(k === 'all' ? data.totals.contributions : YEARS[k].total)}</span>
              </button>
            ))}
          </div>
        </div>

        <ul className="gh-tiles" aria-live="polite">
          {tiles.map((t, i) => <StatTile key={`${range}-${t.key}`} tile={t} run={seen} i={i} />)}
        </ul>

        <div className="gh-cal">
          <div className="gh-cal-head">
            <p className="gh-cal-title">
              <b>{fmt(total)}</b> {all ? 'lifetime contributions' : `contributions in ${range}`}
              {all && <span> &middot; {fmt(cal.weeks.flat().reduce((a, d) => a + (d?.c ?? 0), 0))} in the last 12 months</span>}
            </p>
            <span className="gh-legend" aria-hidden="true">
              Less <i className="l0" /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /> More
            </span>
          </div>

          <div className="gh-cal-frame">
            <div
              ref={scroller}
              className="gh-cal-scroll"
              onPointerOver={(e) => showTip(e.target)}
              onPointerLeave={() => tip.current?.classList.remove('is-on')}
              onScroll={() => tip.current?.classList.remove('is-on')}
            >
              <div
                key={range}
                className="gh-grid"
                role="img"
                aria-label={summary}
                style={cssVars({ '--weeks': cal.weeks.length })}
              >
                {cal.months.map((m) => (
                  <span key={`m${m.w}`} className="gh-month" style={{ gridColumn: `${m.w + 2} / span 4` }}>{m.m}</span>
                ))}
                <span className="gh-dows" aria-hidden="true">
                  {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((d, i) => <span key={i}>{d}</span>)}
                </span>
                {cal.weeks.map((col, w) =>
                  col.map((d, i) =>
                    d ? (
                      <i
                        key={d.t}
                        className={`gh-cell l${d.future ? 'f' : cal.level(d.c)}`}
                        style={cssVars({ gridColumn: w + 2, gridRow: i + 2, '--w': w })}
                        data-t={d.t}
                        data-c={d.c}
                        data-f={d.future ? '1' : undefined}
                        data-last={d.t === lastActive ? '' : undefined}
                      />
                    ) : null,
                  ),
                )}
              </div>
            </div>
            <div ref={tip} className="gh-tip" role="presentation" />
          </div>

          <ul className="gh-facts">
            <li><Flame size={15} aria-hidden="true" /> Longest streak <b>{s.best} day{s.best === 1 ? '' : 's'}</b></li>
            {s.top && <li><Star size={15} aria-hidden="true" /> Best day <b>{fmt(s.top.c)}</b> on {fmtDate(s.top.t)}</li>}
            {all && <li><Activity size={15} aria-hidden="true" /> Current streak <b>{s.cur} day{s.cur === 1 ? '' : 's'}</b></li>}
            <li className="gh-updated">Updated {fmtDate(TODAY)}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
