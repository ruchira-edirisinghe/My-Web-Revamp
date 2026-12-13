import type { Metadata } from 'next';
import { projectMeta } from '@/lib/seo';
import '@/styles/projects/projects.css';
import '@/styles/projects/project-showcase.css';
import ProjectShowcase from '@/components/pages/showcase/ProjectShowcase';
import { projectBySlug } from '@/components/pages/showcase/data';

export const metadata: Metadata = projectMeta('/projects/development/zendr/', 'zendr', {
  name: 'Zendr',
  title: 'Zendr - Terminals & Coding Agents, Built on Herdr | Ruchira Edirisinghe',
  description: `${projectBySlug('zendr').tagline} An open source desktop and Android app by Ruchira Edirisinghe.`,
});

export default function Page() {
  return <ProjectShowcase slug="zendr" />;
}
