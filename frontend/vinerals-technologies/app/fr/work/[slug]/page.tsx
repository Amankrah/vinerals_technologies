import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectView from '@/components/sections/ProjectView';
import { PROJECTS_FR } from '@/content/fr/projects';
import { frenchMetadata } from '@/lib/french-metadata';

interface PageProps {
  params: Promise<{ slug: string }>;
}


// Projects still in development have no brief.
const withBrief = PROJECTS_FR.filter((project) => project.status !== 'in-development');

export function generateStaticParams() {
  return withBrief.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = withBrief.find((item) => item.slug === slug);
  if (!project) return {};
  return frenchMetadata(`/work/${slug}`, `${project.title} | Travaux`, project.description);
}

export default async function FrenchProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = withBrief.find((item) => item.slug === slug);
  if (!project) notFound();

  const related =
    project.kind === 'research'
      ? withBrief.filter((item) => item.kind === 'research' && item.slug !== slug).slice(0, 3)
      : [];
  return <ProjectView project={project} related={related} locale="fr" />;
}
