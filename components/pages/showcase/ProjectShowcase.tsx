'use client';
import StandardShell from '@/components/StandardShell';
import { cardSrc } from '@/lib/cardSrc';
import type { DesignStudy, DevProject, Item, Project, ShotGroup, WebGame } from './types';
import { PROJECTS, projectBySlug } from './data/index';
import DesignSystem from './DesignSystem';
import ProjectJsonLd from '@/components/ProjectJsonLd';
import ProjectPager from './ProjectPager';
import { Icon } from '@/components/ui/Icon';
import LaunchPage from './launch/LaunchPage';
import LaunchHero, { LinkButtons } from './launch/LaunchHero';
import { type LxSection, Counts, Lessons, Pipeline, Points, StackBoard, Story, ToolTiles, Wins } from './launch/parts';
import FeatureStory, { type Device } from './launch/FeatureStory';
import ShotLoop from './launch/ShotLoop';
import ChallengeTabs from './launch/ChallengeTabs';

/**
 * The project pages. Three templates, one per kind of work (see types.ts),
 * built from the same launch-page parts (launch/) so the whole projects
 * section reads as one site: the banner first, then the story, the features
 * beside a device, the screenshots in a loop, how it is built, the stack, the
 * challenges and what came of it. The lightbox and section reveal are the
 * shared case-study engine's, which is why screenshots are `.ui-card`s and
 * the page carries `#cs-modal`.
 */

const shotCount = (groups: ShotGroup[]) => groups.reduce((n, g) => n + g.shots.length, 0);

/** The set the key features are shown with: the one marked `story`, or the first. */
const storyGroup = (groups: ShotGroup[]) => groups.find((g) => g.story) ?? groups[0];
/** The device the features are shown on, from the shape of that set's screenshots. */
const deviceFor = (groups: ShotGroup[]): Device => (storyGroup(groups)?.orientation === 'portrait' ? 'phone' : 'browser');
/** The screens the feature story steps through. */
const storyShots = (groups: ShotGroup[]) => storyGroup(groups)?.shots ?? [];

/* ── The three templates: what each kind of project shows, in order ──────── */

function designSections(p: DesignStudy): LxSection[] {
  const r = p.research;
  const outcome: Item[] = [
    { icon: 'TrendingUp', title: 'Outcome', text: p.outcome.summary },
    { icon: 'Mountain', title: 'Hardest part', text: p.outcome.challenge },
    { icon: 'Lightbulb', title: 'What I learned', text: p.outcome.learned },
    ...(p.outcome.next ? [{ icon: 'Rocket' as const, title: 'Next steps', text: p.outcome.next }] : []),
  ];
  return [
    { id: 'overview', nav: 'Brief', kicker: 'The brief', title: 'Why it was designed', body: (
      <>
        <Story paragraphs={p.brief} />
        <Points items={[
          { icon: 'TriangleAlert', title: 'Problem', text: p.problem.statement },
          { icon: 'Target', title: 'Goal', text: p.problem.goal },
          { icon: 'Users', title: 'Audience', text: p.problem.audience },
        ]} />
        {p.problem.quote && <blockquote className="lx-quote lx-rv">{p.problem.quote}</blockquote>}
      </>
    ) },
    { id: 'research', nav: 'Research', kicker: 'Research', title: 'What I found out', lede: r.summary, body: (
      <>
        {r.compare && (
          <div className="gs-compare">
            <div className="gs-compare-side gs-before"><b>{r.compare.before.label}</b><ul className="gs-role">{r.compare.before.items.map((t) => <li key={t}>{t}</li>)}</ul></div>
            <div className="gs-compare-side gs-after"><b>{r.compare.after.label}</b><ul className="gs-learned">{r.compare.after.items.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
        )}
        {r.personas && (
          <div className="gs-personas">
            {r.personas.map((u) => (
              <div className="gs-persona" key={u.name}>
                <div className="gs-persona-head">
                  <span className="gs-persona-icon"><Icon name={u.icon} /></span>
                  <div><h3>{u.name}</h3><div className="gs-persona-role">{u.role}</div></div>
                </div>
                <div className="gs-persona-traits">{u.traits.map((t) => <span key={t}>{t}</span>)}</div>
                <p>“{u.quote}”</p>
              </div>
            ))}
          </div>
        )}
        {r.insights && <Points items={r.insights} tone="a" />}
      </>
    ) },
    { id: 'structure', nav: 'Structure', kicker: 'Structure & flows', title: 'How it fits together', lede: p.structure.note, body: (
      <>
        {p.structure.flow && (
          <div className="gs-flow">
            {p.structure.flow.map((f, i) => (
              <span key={f}>{i > 0 && <i><Icon name="ArrowRight" /></i>}<b>{f}</b></span>
            ))}
          </div>
        )}
        <Pipeline items={p.structure.ia} />
      </>
    ) },
    { id: 'system', nav: 'System', kicker: 'Visual design system', title: 'The look, in parts', lede: p.system.summary, body: (
      <>
        <DesignSystem system={p.system} title={p.title} />
        {p.system.notes && <Points items={p.system.notes} tone="a" />}
      </>
    ) },
    { id: 'screens', nav: 'Screens', kicker: 'Key screens', title: 'The final design',
      lede: `${shotCount(p.screens)} high-fidelity screens. They move on by themselves; tap the middle one to see it full size.`,
      body: <ShotLoop groups={p.screens} title={p.title} /> },
    { id: 'interactions', nav: 'Interactions', kicker: 'Interaction details', title: 'The small things that matter',
      body: <FeatureStory items={p.interactions} shots={storyShots(p.screens)} device={deviceFor(p.screens)} /> },
    { id: 'outcome', nav: 'Outcome', kicker: 'Outcome & reflection', title: 'What came of it', body: (
      <>
        {p.outcome.metrics && <Counts items={p.outcome.metrics} />}
        {p.outcome.quote && <blockquote className="lx-quote lx-rv">{p.outcome.quote}</blockquote>}
        <Points items={outcome} tone="a" />
      </>
    ) },
  ];
}

function devSections(p: DevProject): LxSection[] {
  return [
    { id: 'overview', nav: 'Overview', kicker: 'Overview', title: 'Why it exists', body: (
      <>
        <Story paragraphs={p.overview} />
        <Points items={p.problem} />
      </>
    ) },
    { id: 'features', nav: 'Features', kicker: 'Key features', title: 'What it does',
      body: <FeatureStory items={p.features} shots={storyShots(p.screens)} device={deviceFor(p.screens)} /> },
    { id: 'screens', nav: 'Screens', kicker: 'Screenshots', title: 'The real thing',
      lede: 'Screens from the real product. They move on by themselves; tap the middle one to see it full size.',
      body: <ShotLoop groups={p.screens} title={p.title} /> },
    { id: 'architecture', nav: 'Architecture', kicker: 'Architecture', title: 'How it is built', lede: p.architecture.summary,
      body: <Pipeline items={p.architecture.parts} /> },
    { id: 'stack', nav: 'Tech stack', kicker: 'Tech stack', title: 'What it runs on', lede: 'Every tool in the project, grouped by the part of it they power.',
      body: <StackBoard groups={p.stack} /> },
    ...(p.extras || []).map((x) => ({ id: x.id, nav: x.title, kicker: x.title, title: x.title, lede: x.lede, body: <Points items={x.items} tone="a" /> })),
    { id: 'challenges', nav: 'Challenges', kicker: 'Engineering challenges', title: 'What went wrong, and the fix',
      body: <ChallengeTabs items={p.challenges} /> },
    { id: 'results', nav: 'Results', kicker: 'Results & learnings', title: 'What came of it', body: (
      <>
        {p.results.metrics && <Counts items={p.results.metrics} />}
        <Wins items={p.results.points} />
        <h3 className="lx-h3">What I learned</h3>
        <Lessons items={p.learned} />
      </>
    ) },
  ];
}

function gameSections(p: WebGame): LxSection[] {
  return [
    { id: 'overview', nav: 'The game', kicker: 'The game', title: 'What it is about', body: (
      <>
        <Story paragraphs={p.pitch} />
        <Points items={p.pillars} />
      </>
    ) },
    { id: 'screens', nav: 'Screens', kicker: 'Screenshots', title: 'Straight from the game',
      lede: 'They move on by themselves; tap the middle one to see it bigger.', body: <ShotLoop groups={p.screens} title={p.title} /> },
    { id: 'loop', nav: 'Core loop', kicker: 'Core loop', title: 'One round, step by step', body: <Pipeline items={p.loop} /> },
    { id: 'features', nav: 'Features', kicker: 'Key features', title: 'What makes it play well',
      body: <FeatureStory items={p.features} shots={storyShots(p.screens)} device={deviceFor(p.screens)} /> },
    { id: 'math', nav: 'The maths', kicker: 'The maths', title: 'Why it is fair', lede: p.math.summary, body: <Pipeline items={p.math.items} /> },
    { id: 'tech', nav: 'Tech', kicker: 'Under the hood', title: 'How it is built', body: <Pipeline items={p.tech} /> },
    { id: 'challenges', nav: 'Challenges', kicker: 'Challenges & solutions', title: 'What went wrong, and the fix', body: <ChallengeTabs items={p.challenges} /> },
    { id: 'results', nav: 'Results', kicker: 'Results & takeaways', title: 'What came of it', body: (
      <>
        {p.results.metrics && <Counts items={p.results.metrics} />}
        <ToolTiles names={p.stack} />
        <Wins items={p.results.points} />
        <h3 className="lx-h3">What I learned</h3>
        <Lessons items={p.learned} />
      </>
    ) },
  ];
}

const KIND_LABEL = { design: 'UI/UX case studies', dev: 'development projects', game: 'web games' } as const;

/* ── Page ────────────────────────────────────────────────────────────────── */

export default function ProjectShowcase({ slug }: { slug: string }) {
  const p: Project = projectBySlug(slug);
  const sections = p.kind === 'design' ? designSections(p) : p.kind === 'dev' ? devSections(p) : gameSections(p);
  const siblings = PROJECTS.filter((x) => x.kind === p.kind).map((x) => ({
    slug: x.slug, title: x.title, kicker: x.kicker, tagline: x.tagline, accent: x.accent,
    cover: cardSrc(x.cover), thumb: x.cover.replace(/\.webp$/i, '-thumb.webp'),
  }));

  return (
    <StandardShell active="projects" dataPage="projects"
      tagline={<>Loading <span className="tagline-name">{p.title}</span></>}>
      <ProjectJsonLd slug={p.slug} name={p.title} description={p.tagline} kind={p.kind} />
      <LaunchPage accent={p.accent} accent2={p.accent2} title={p.title} sections={sections} cta={p.links[0]}
        hero={(
          <LaunchHero cover={p.cover} alt={`${p.title} cover`} title={p.title} kicker={p.kicker} tagline={p.tagline} facts={p.facts}>
            <LinkButtons links={p.links} />
            <a className="lx-btn" href="#gs-screens"><Icon name="Camera" />{p.kind === 'design' ? 'See the screens' : 'Screenshots'}</a>
          </LaunchHero>
        )}
        pager={<ProjectPager items={siblings} slug={p.slug} label={KIND_LABEL[p.kind]} listHref={`/projects/development/?type=${p.kind}`} />}
      />
    </StandardShell>
  );
}
