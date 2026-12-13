import type { Metadata } from 'next';
import { projectMeta } from '@/lib/seo';
import '@/styles/projects/projects.css';
import '@/styles/projects/project-showcase.css';
import ProjectShowcase from '@/components/pages/showcase/ProjectShowcase';
import { projectBySlug } from '@/components/pages/showcase/data';

export const metadata: Metadata = projectMeta('/projects/development/nearly/', 'nearly', {
  name: 'Nearly',
  title: 'Nearly - Android Location Alarm | Ruchira Edirisinghe',
  description: `${projectBySlug('nearly').tagline} An open source Android app by Ruchira Edirisinghe.`,
});

export default function Page() {
  return <ProjectShowcase slug="nearly" />;
}
