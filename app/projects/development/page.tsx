import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import '@/styles/projects/projects.css';
import '@/styles/projects/projects-index.css';
import DevelopmentProjectsClient from '@/components/pages/DevelopmentProjectsClient';

export const metadata: Metadata = pageMeta('/projects/development/', {
  title: 'Development Projects - Ruchira Edirisinghe',
  description:
    'UI/UX case studies, full-stack products, and web and Unity games you can play, all designed and built by Ruchira Edirisinghe.',
});

export default function DevelopmentProjectsPage() {
  return <DevelopmentProjectsClient />;
}
