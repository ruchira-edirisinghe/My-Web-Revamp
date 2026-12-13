import type { Metadata } from 'next';
import { projectMeta } from '@/lib/seo';
import '@/styles/projects/projects.css';
import '@/styles/projects/project-showcase.css';
import GameShowcase from '@/components/pages/games/GameShowcase';
import { gameBySlug } from '@/components/pages/games/gameData';

export const metadata: Metadata = projectMeta('/projects/development/flip-wars/', 'flip-wars', {
  name: 'Flip Wars',
  title: 'Flip Wars - Unity Game | Ruchira Edirisinghe',
  description: `${gameBySlug('flip-wars').tagline} A Unity game by Ruchira Edirisinghe.`,
});

export default function Page() {
  return <GameShowcase slug="flip-wars" />;
}
