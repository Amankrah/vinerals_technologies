import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Section from '@/components/ui/Section';
import { localHref, type Locale } from '@/lib/i18n';
import type { Project } from '@/types/project';

interface WorkExperienceProps {
  locale: Locale;
  title: string;
  /** Who did the work, where, and that it is not a Vinerals project. */
  children: ReactNode;
  links: readonly { label: string; href: string }[];
  projects: readonly Project[];
}

/** Research platforms the team built at McGill, listed as work experience. Each title opens its brief. */
export default function WorkExperience({ locale, title, children, links, projects }: WorkExperienceProps) {
  return (
    <Section background="gray" paddingY="lg" id="experience">
      <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
        <div className="md:col-span-5 lg:col-span-4">
          <h2 className="section-headline mb-6">{title}</h2>
          <div className="max-w-[48ch] space-y-5 leading-relaxed text-[var(--ink-muted)]">{children}</div>
          <ul className="mt-6 space-y-2 text-[0.95rem]">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-1 text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ul className="divide-y divide-gray-400/45 border-y border-gray-400/45 md:col-span-7 lg:col-start-6">
          {projects.map((project) => (
            <li key={project.slug} className="py-7">
              <h3 className="font-display text-2xl leading-tight">
                <Link
                  href={localHref(locale, `/work/${project.slug}`)}
                  className="text-[var(--ink)] underline decoration-[var(--ink-hairline)] decoration-1 underline-offset-[6px] transition-colors hover:text-primary-700 hover:decoration-primary-700"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-2 text-[0.95rem] text-[var(--ink-soft)]">
                {project.client}, {project.year}
              </p>
              <p className="mt-3 max-w-[62ch] leading-relaxed text-[var(--ink-muted)]">{project.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
