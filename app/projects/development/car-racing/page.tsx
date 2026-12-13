import type { Metadata } from 'next';
import { projectMeta } from '@/lib/seo';
import '@/styles/projects/projects.css';
import '@/styles/projects/project-showcase.css';
import GameShowcase from '@/components/pages/games/GameShowcase';
import { gameBySlug } from '@/components/pages/games/gameData';

export const metadata: Metadata = projectMeta('/projects/development/car-racing/', 'car-racing', {
  name: 'Nitro Nights',
  title: 'Nitro Nights - Unity Game | Ruchira Edirisinghe',
  description: `${gameBySlug('car-racing').tagline} A Unity game by Ruchira Edirisinghe.`,
});

export default function Page() {
  return <GameShowcase slug="car-racing" />;
}
