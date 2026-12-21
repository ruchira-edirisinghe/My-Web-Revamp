'use client';
import StandardShell from '@/components/StandardShell';
import { GAMES, gameBySlug } from './gameData';
import ProjectPager from '@/components/pages/showcase/ProjectPager';
import ProjectJsonLd from '@/components/ProjectJsonLd';
import { Icon } from '@/components/ui/Icon';
import LaunchPage from '@/components/pages/showcase/launch/LaunchPage';
import LaunchHero, { LinkButtons } from '@/components/pages/showcase/launch/LaunchHero';
import { type LxSection, Lessons, Pipeline, Points, Story, ToolTiles, Wins } from '@/components/pages/showcase/launch/parts';
import FeatureStory, { type Device } from '@/components/pages/showcase/launch/FeatureStory';
import ShotLoop from '@/components/pages/showcase/launch/ShotLoop';
import ChallengeTabs from '@/components/pages/showcase/launch/ChallengeTabs';

/**
 * One page per Unity game, on the same launch-page parts as the other
 * projects: the key art first, then the pitch, the screenshots in a loop, the
 * core loop, the features on a device that matches how the game is held,
 * what I built, the tech, the art pipeline, the challenges and the takeaways.
 */
const DEVICE: Record<'portrait' | 'landscape' | 'landscape-phone', Device> = {
  portrait: 'phone', 'landscape-phone': 'phone-wide', landscape: 'browser',
};

export default function GameShowcase({ slug }: { slug: string }) {
  const g = gameBySlug(slug);
  const dir = `/Images/projects/${g.slug}`;
  const shots = g.shots.map((s) => ({ src: `${dir}/${s.file}.webp`, caption: s.caption }));

  const sections: LxSection[] = [
    { id: 'overview', nav: 'The game', kicker: 'The game', title: 'What it is about', body: (
      <>
        <Story paragraphs={g.pitch} />
        <Points items={g.pillars} />
      </>
    ) },
    { id: 'media', nav: 'Screens', kicker: 'Screenshots', title: 'Straight from the game',
      lede: 'They move on by themselves; tap the middle one to see it bigger.',
      body: <ShotLoop groups={[{ orientation: g.orientation, shots }]} title={g.title} /> },
    { id: 'loop', nav: 'Core loop', kicker: 'Core loop', title: 'One round, step by step', body: <Pipeline items={g.loop} /> },
    { id: 'features', nav: 'Features', kicker: 'Key features', title: 'What makes it play well',
      body: <FeatureStory items={g.features} shots={shots} device={DEVICE[g.orientation]} /> },
    { id: 'role', nav: 'My role', kicker: 'What I built', title: 'Made on my own',
      lede: 'I made this game on my own, so I handled the design, the code, the art pipeline, the audio and the release.',
      body: <Wins items={g.role} /> },
    { id: 'tech', nav: 'Tech', kicker: 'Under the hood', title: 'How it is built', body: <Pipeline items={g.tech} /> },
    { id: 'pipeline', nav: 'Art & audio', kicker: 'Art & audio pipeline', title: 'Where the look and sound come from', body: <Pipeline items={g.pipeline} /> },
    { id: 'challenges', nav: 'Challenges', kicker: 'Challenges & solutions', title: 'What went wrong, and the fix', body: <ChallengeTabs items={g.challenges} /> },
    { id: 'learned', nav: 'Takeaways', kicker: 'Tools & takeaways', title: 'What it taught me', body: (
      <>
        <ToolTiles names={g.stack} />
        <Lessons items={g.learned} />
        <p className="lx-credits lx-rv"><Icon name="Info" /><span><b>Credits.</b> {g.credits}</span></p>
      </>
    ) },
  ];

  return (
    <StandardShell active="projects" dataPage="projects"
      tagline={<>Loading <span className="tagline-name">{g.title}</span></>}>
      <ProjectJsonLd slug={g.slug} name={g.title} description={g.tagline} kind="game" />
      <LaunchPage accent={g.accent} accent2={g.accent2} title={g.title} sections={sections} cta={g.links[0]}
        hero={(
          <LaunchHero cover={`${dir}/cover.webp`} alt={`${g.title} key art`} title={g.title} kicker="Unity Game · Solo Project"
            tagline={g.tagline} facts={g.facts}>
            <LinkButtons links={g.links} />
            <a className="lx-btn" href="#gs-media"><Icon name="Camera" />Screenshots</a>
          </LaunchHero>
        )}
        pager={(
          <ProjectPager items={GAMES.map((o) => ({
            slug: o.slug, title: o.title, kicker: 'Unity game', tagline: o.tagline, accent: o.accent,
            cover: `/Images/projects/${o.slug}/cover-card.webp`, thumb: `/Images/projects/${o.slug}/cover-thumb.webp`,
          }))} slug={g.slug} label="Unity games" listHref="/projects/development/?type=unity" />
        )}
      />
    </StandardShell>
  );
}
