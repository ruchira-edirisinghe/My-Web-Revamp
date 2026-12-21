import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { Icon, type IconName } from '@/components/ui/Icon';
import TechLogo, { brandKey } from '../TechLogo';
import type { Item, Metric, StackGroup } from '../types';
import { LicenceLogo, licenceOf } from './Licence';

/*
 * The static building blocks of the project pages. The parts that move on
 * their own (section pill, feature story, screenshot loop, challenge tabs)
 * live in their own files; the light effects (reveal, lit text, count-ups,
 * banner tilt) are lib/scripts/launch.ts.
 */

export interface LxSection { id: string; nav: string; kicker: string; title: string; lede?: string; body: ReactNode }

/** Every section: a centred kicker, title and lede, then its body. */
export function Sections({ items }: { items: LxSection[] }) {
  return (
    <>
      {items.map((s) => (
        <section className="cs-section lx-sec" id={`gs-${s.id}`} key={s.id}>
          <div className="lx-hd lx-rv">
            <small>{s.kicker}</small>
            <h2>{s.title}</h2>
            {s.lede && <p>{s.lede}</p>}
          </div>
          {s.body}
        </section>
      ))}
    </>
  );
}

/** An overview: opening paragraphs, then the last one lit word by word as it is read. */
export function Story({ paragraphs }: { paragraphs: string[] }) {
  if (!paragraphs.length) return null;
  const rest = paragraphs.slice(0, -1);
  const last = paragraphs[paragraphs.length - 1];
  return (
    <>
      {rest.length > 0 && <div className="lx-pitch">{rest.map((t, i) => <p key={i}>{t}</p>)}</div>}
      <p className="lx-lit">{last.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>
    </>
  );
}

/** Icon cards: the problems a project answers, or a game's pillars. */
export function Points({ items, tone = 'b' }: { items: Item[]; tone?: 'a' | 'b' }) {
  return (
    <ul className={`lx-points lx-tone-${tone}`}>
      {items.map((it, i) => (
        <li className="lx-rv" key={it.title} style={{ '--i': i } as CSSProperties}>
          <span className="lx-ic"><Icon name={it.icon ?? 'Sparkles'} /></span>
          <h3>{it.title}</h3>
          <p>{it.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Numbered cards in a grid; on phones a connected line, one step under the other. */
/** A step's head: its number, a rule running across the card, and its icon at the end. */
export function StepHead({ n, icon }: { n: number; icon?: IconName }) {
  return (
    <div className="lx-step" aria-hidden="true">
      <b>{String(n).padStart(2, '0')}</b><i />{icon && <Icon name={icon} />}
    </div>
  );
}

export function Pipeline({ items }: { items: Item[] }) {
  return (
    <div className="lx-pipe">
      {items.map((it, i) => (
        <article className="lx-rv" key={it.title} style={{ '--i': i } as CSSProperties}>
          <StepHead n={i + 1} icon={it.icon} />
          <h3>{it.title}</h3>
          <p>{it.text}</p>
        </article>
      ))}
    </div>
  );
}

/** A list of short statements with a tick each. */
export function Wins({ items }: { items: string[] }) {
  return (
    <ul className="lx-wins">
      {items.map((t) => <li className="lx-rv" key={t}><span className="lx-ic"><Icon name="Check" /></span>{t}</li>)}
    </ul>
  );
}

/** Lessons as quote cards; a sideways swipe on phones. */
export function Lessons({ items }: { items: string[] }) {
  return (
    <div className="lx-learn">
      {items.map((t, i) => (
        <blockquote className="lx-rv" key={t}><small>Lesson {String(i + 1).padStart(2, '0')}</small>{t}</blockquote>
      ))}
    </div>
  );
}

/** Headline numbers; a leading integer counts up when it comes into view. */
export function Counts({ items }: { items: Metric[] }) {
  return (
    <div className="lx-counts">
      {items.map((m) => (
        /licen[cs]e/i.test(m.label) && licenceOf(m.value) ? (
          // A licence shows its logo where the figure goes, and its name joins the label.
          <div className="lx-rv lx-lic" key={m.label}>
            <LicenceLogo text={m.value} tight /><span><strong>{m.value}</strong> {m.label}</span>
          </div>
        ) : (
          // --len lets the CSS shrink a long value ("10,000+") to fit its column instead of cutting it.
          <div className="lx-rv" key={m.label} style={{ '--len': Math.max(3, m.value.length) } as CSSProperties}><b data-v={m.value}>{m.value}</b><span>{m.label}</span></div>
        )
      ))}
    </div>
  );
}

/* ── Tech stack ──────────────────────────────────────────────────────────── */

const itemName = (it: StackGroup['items'][number]) => (typeof it === 'string' ? it : it.name);
const itemUse = (it: StackGroup['items'][number]) => (typeof it === 'string' ? '' : it.use);

const GROUP_ICONS: [RegExp, IconName][] = [
  [/keyboard/i, 'Keyboard'],
  [/widget/i, 'LayoutGrid'],
  [/map/i, 'Map'],
  [/location|alarm/i, 'BellRing'],
  [/\bai\b|machine|model/i, 'Brain'],
  [/quality|test/i, 'FlaskConical'],
  [/release|delivery|deliver/i, 'Rocket'],
  [/infra|host|deploy/i, 'Cloud'],
  [/data|storage/i, 'Database'],
  [/api|backend|server|core/i, 'Server'],
  [/pipeline/i, 'Shuffle'],
  [/overlay|control/i, 'SlidersHorizontal'],
  [/website|marketing|frontend|client/i, 'Globe'],
  [/phone|android|app/i, 'Smartphone'],
  [/sdk/i, 'Blocks'],
  [/design/i, 'Palette'],
];
const groupIcon = (name: string): IconName => GROUP_ICONS.find(([re]) => re.test(name))?.[1] ?? 'Blocks';
const GROUP_COLORS = ['var(--gs-a)', 'var(--gs-b)', '#6dff8a', '#ffc94d', '#5ce0ff', '#ff7ab6'];

/** A white tile with a tool's logo, in the brand's colours. */
export function LogoTile({ name }: { name: string }) {
  return <span className="lx-logo"><TechLogo name={name} tile /></span>;
}

/** Up to eight distinct brands from a list of tools, as labelled logo tiles. */
export function Glance({ names, max = 8 }: { names: string[]; max?: number }) {
  const seen = new Set<string>();
  const picks = names.filter((n) => {
    const k = brandKey(n);
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  }).slice(0, max);
  if (picks.length < 3) return null;
  return (
    <ul className="lx-glance" style={{ '--n': picks.length } as CSSProperties}>
      {picks.map((n) => <li className="lx-rv" key={n}><LogoTile name={n} /><span>{n}</span></li>)}
    </ul>
  );
}

/** The tech stack: the main logos at a glance, then each group with what every tool is for. */
export function StackBoard({ groups }: { groups: StackGroup[] }) {
  return (
    <>
      <Glance names={groups.flatMap((g) => g.items.map(itemName))} />
      <div className="lx-stack">
        {groups.map((g, i) => {
          const described = g.items.some((it) => itemUse(it));
          return (
            <article className="lx-grp lx-rv" key={g.group} style={{ '--c': GROUP_COLORS[i % GROUP_COLORS.length] } as CSSProperties}>
              <header>
                <span className="lx-ic"><Icon name={groupIcon(g.group)} /></span>
                <div>{g.what && <small>{g.what}</small>}<h3>{g.group}</h3></div>
                <b>{g.items.length}</b>
              </header>
              <ul className={`lx-tools${described ? '' : ' lx-tools-compact'}`}>
                {g.items.map((it) => (
                  <li key={itemName(it)}>
                    <LogoTile name={itemName(it)} />
                    <div><h4>{camelBreaks(itemName(it))}</h4>{itemUse(it) && <p>{itemUse(it)}</p>}</div>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </>
  );
}

/** Lets a long camel-case name (InputMethodService) wrap where its words join, not mid-word. */
function camelBreaks(name: string) {
  const parts = name.split(/(?<=[a-z])(?=[A-Z])/);
  return parts.length < 2 ? name : parts.map((w, i) => <Fragment key={i}>{i > 0 && <wbr />}{w}</Fragment>);
}

export { default as ToolTiles } from './ToolTiles';
