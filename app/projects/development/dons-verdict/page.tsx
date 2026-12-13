import type { Metadata } from 'next';
import { projectMeta } from '@/lib/seo';
import '@/styles/projects/projects.css';
import '@/styles/projects/project-showcase.css';
import GameShowcase from '@/components/pages/games/GameShowcase';
import { gameBySlug } from '@/components/pages/games/gameData';

export const metadata: Metadata = projectMeta('/projects/development/dons-verdict/', 'dons-verdict', {
  name: 'The Don’s Verdict',
  title: 'The Don’s Verdict - Unity Game | Ruchira Edirisinghe',
  description: `${gameBySlug('dons-verdict').tagline} A Unity game by Ruchira Edirisinghe.`,
});

export default function Page() {
  return <GameShowcase slug="dons-verdict" />;
}
