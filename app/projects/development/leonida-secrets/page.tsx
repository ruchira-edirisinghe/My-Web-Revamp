import type { Metadata } from 'next';
import { projectMeta } from '@/lib/seo';
import '@/styles/projects/projects.css';
import '@/styles/projects/project-showcase.css';
import ProjectShowcase from '@/components/pages/showcase/ProjectShowcase';
import { projectBySlug } from '@/components/pages/showcase/data';

export const metadata: Metadata = projectMeta('/projects/development/leonida-secrets/', 'leonida-secrets', {
  name: 'Leonida Secrets',
  title: 'Leonida Secrets - 3D GTA VI Secrets Map | Ruchira Edirisinghe',
  description: `${projectBySlug('leonida-secrets').tagline} A fan-made web app by Ruchira Edirisinghe.`,
});

export default function Page() {
  return <ProjectShowcase slug="leonida-secrets" />;
}
