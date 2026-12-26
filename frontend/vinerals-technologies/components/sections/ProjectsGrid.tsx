'use client';

import Link from 'next/link';
import Section from '@/components/ui/Section';
import PhotoCardGrid from '@/components/ui/PhotoCardGrid';
import { COPY } from '@/content/copy';
import { useLocale } from '@/hooks/useLocale';
import { localHref } from '@/lib/i18n';
import type { Project } from '@/types/project';

interface ProjectsGridProps {
  title: string;
  description: string;
  projects: readonly Project[];
  moreLink?: { label: string; href: string };
}

/** Vinerals' own projects. A card opens the project's page on this site. */
const ProjectsGrid = ({ title, description, projects, moreLink }: ProjectsGridProps) => {
  const locale = useLocale();
  const { projectStatus } = COPY[locale];

  return (
    <Section background="white" paddingY="lg" id="projects">
      <div className="mb-10 max-w-3xl md:mb-14">
        <h2 className="section-headline mb-6">{title}</h2>
        <p className="lead-text">{description}</p>
      </div>

      <PhotoCardGrid
        cards={projects.map((project) => ({
          // Cahier has a full page of its own. Other projects have a brief under /work.
          href: localHref(
            locale,
            project.externalUrl?.startsWith('/') ? project.externalUrl : `/work/${project.slug}`
          ),
          title: project.title,
          description: project.description,
          image: project.image,
          imageAlt: project.imageAlt ?? project.title,
          note: [project.partner || project.client, project.year, project.status && projectStatus[project.status]]
            .filter(Boolean)
            .join(', '),
        }))}
      />

      {moreLink && (
        <p className="mt-12">
          <Link
            href={moreLink.href}
            className="inline-block py-1 text-lg text-primary-700 underline underline-offset-4 hover:text-secondary-600"
          >
            {moreLink.label}
          </Link>
        </p>
      )}
    </Section>
  );
};

export default ProjectsGrid;
