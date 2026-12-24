import type { Metadata } from 'next';
import { projectMeta } from '@/lib/seo';
import '@/styles/projects/projects.css';
import '@/styles/projects/project-showcase.css';
import ProjectShowcase from '@/components/pages/showcase/ProjectShowcase';
import { projectBySlug } from '@/components/pages/showcase/data';

export const metadata: Metadata = projectMeta('/projects/development/memotack/', 'memotack', {
  name: 'Memotack',
  title: 'Memotack - Task and Reminder App | Ruchira Edirisinghe',
  description: `${projectBySlug('memotack').tagline} A free, open source app by Ruchira Edirisinghe.`,
});

export default function Page() {
  return <ProjectShowcase slug="memotack" />;
}
