import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { languageAlternates } from '@/lib/i18n';
import { SHARE_IMAGE } from '@/lib/share-image';
import ProjectView from '@/components/sections/ProjectView';
import { projects, getProjectBySlug } from '@/content/projects';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projects
    .filter((project) => project.status !== 'in-development')
    .map((project) => ({
      slug: project.slug,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found | Vinerals Technologies',
    };
  }

  return {
    title: `${project.title} | Work | Vinerals Technologies`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: 'article',
      url: `https://vineralstechnologies.com/work/${project.slug}`,
      images: [SHARE_IMAGE],
    },
    alternates: languageAlternates('en', `/work/${project.slug}`),
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || project.status === 'in-development') {
    notFound();
  }

  // Only the research platforms have more of their kind to read.
  const related = (project.kind === 'research' ? projects : [])
    .filter((p) => p.slug !== project.slug && p.kind === 'research')
    .slice(0, 3);

  return <ProjectView project={project} related={related} locale="en" />;
}
