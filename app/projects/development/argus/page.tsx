import type { Metadata } from 'next';
import { projectMeta } from '@/lib/seo';
import '@/styles/projects/projects.css';
import '@/styles/projects/project-showcase.css';
import ProjectShowcase from '@/components/pages/showcase/ProjectShowcase';
import { projectBySlug } from '@/components/pages/showcase/data';

export const metadata: Metadata = projectMeta('/projects/development/argus/', 'argus', {
  name: 'A.R.G.U.S.',
  title: 'A.R.G.U.S. - Anti-Cheat SDK | Ruchira Edirisinghe',
  description: `${projectBySlug('argus').tagline} A private anti-cheat SDK by Ruchira Edirisinghe.`,
});

export default function Page() {
  return <ProjectShowcase slug="argus" />;
}
