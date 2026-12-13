import type { Metadata } from 'next';
import { projectMeta } from '@/lib/seo';
import '@/styles/projects/projects.css';
import '@/styles/projects/project-showcase.css';
import ProjectShowcase from '@/components/pages/showcase/ProjectShowcase';
import { projectBySlug } from '@/components/pages/showcase/data';

export const metadata: Metadata = projectMeta('/projects/development/sihela/', 'sihela', {
  name: 'සිhela',
  title: 'සිhela - Sinhala & Singlish Keyboard for Android | Ruchira Edirisinghe',
  description: `${projectBySlug('sihela').tagline} An open source Android keyboard by Ruchira Edirisinghe.`,
});

export default function Page() {
  return <ProjectShowcase slug="sihela" />;
}
