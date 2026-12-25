import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import CTA from '@/components/sections/CTA';
import { projects, getProjectBySlug } from '@/content/projects';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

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
    },
    alternates: {
      canonical: `https://vineralstechnologies.com/work/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || project.status === 'in-development') {
    notFound();
  }

  const related = projects
    .filter((p) => p.slug !== project.slug && p.status !== 'in-development')
    .slice(0, 3);

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <Section background="white" paddingY="lg">
          <div className="mx-auto max-w-5xl">
            <Link
              href="/work"
              className="mb-8 inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to work
            </Link>

            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.95rem] text-[var(--ink-soft)]">
              {project.status && (
                <span className="border border-gray-400/50 px-2.5 py-1 capitalize text-secondary-600">
                  {project.status}
                </span>
              )}
              <span>{project.partner || project.client}</span>
              
              <span>{project.year}</span>
            </div>

            <h1 className="mb-6 font-display text-[clamp(2.25rem,6vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.022em] text-[var(--ink)]">
              {project.title}
            </h1>

            <p className="lead-text mb-8 max-w-[58ch]">{project.description}</p>

            <dl className="mb-10 space-y-1 text-[0.95rem] text-[var(--ink-muted)]">
              <div>
                <dt className="inline">Type of work: </dt>
                <dd className="inline">{project.services.join(', ')}</dd>
              </div>
              {project.tags && project.tags.length > 0 && (
                <div>
                  <dt className="inline">Subjects: </dt>
                  <dd className="inline">{project.tags.join(', ')}</dd>
                </div>
              )}
            </dl>

            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mb-2 inline-flex items-center justify-center gap-2.5 border border-primary-800 bg-primary-700 px-8 py-4 text-lg text-[var(--cream)] transition-colors hover:bg-primary-800"
              >
                View on SASEL Lab
                <ArrowUpRight className="h-5 w-5" />
              </a>
            )}
          </div>
        </Section>

        {project.image && (
          <section className="relative h-[42vh] min-h-[280px] overflow-hidden bg-primary-950 md:h-[52vh]">
            <Image
              src={project.image}
              alt={project.imageAlt || project.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-primary-950/50 via-transparent to-primary-950/20"
            />
          </section>
        )}

        {(project.challenge || project.solution) && (
          <Section background="gray" paddingY="lg">
            <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
              {project.challenge && (
                <div>
                  <h2 className="mb-4 font-display text-3xl text-[var(--ink)]">Challenge</h2>
                  <p className="leading-relaxed text-[var(--ink-muted)]">{project.challenge}</p>
                </div>
              )}
              {project.solution && (
                <div>
                  <h2 className="mb-4 font-display text-3xl text-[var(--ink)]">Approach</h2>
                  <p className="leading-relaxed text-[var(--ink-muted)]">{project.solution}</p>
                </div>
              )}
            </div>
          </Section>
        )}

        {project.features && project.features.length > 0 && (
          <Section background="white" paddingY="lg">
            <div className="mx-auto max-w-5xl">
              <h2 className="section-headline mb-10">What it does</h2>
              <ul className="grid gap-4 md:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="ml-5 list-disc pl-1 marker:text-secondary-600 border-b border-gray-400/30 pb-4 text-[var(--ink-muted)]"
                  >
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        )}

        <Section background="white" paddingY="lg">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-4 font-display text-3xl text-[var(--ink)]">
              Built by the founder
            </h2>
            <p className="mb-6 max-w-[54ch] leading-relaxed text-[var(--ink-muted)]">
              Engineered by{' '}
              <a
                href="https://www.eakwofie.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
              >
                Emmanuel Amankrah Kwofie
              </a>
              , founder and CTO of Vinerals Technologies, at{' '}
              <a
                href={project.partnerUrl || 'https://www.sasellab.com/technologies'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
              >
                SASEL Lab, McGill University
              </a>
              , with academic and industry partners across Canada, Europe, and Africa.
            </p>
            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
              >
                Full technology page at SASEL
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </Section>

        {related.length > 0 && (
          <Section background="gray" paddingY="lg">
            <div className="mx-auto max-w-5xl">
              <h2 className="section-headline mb-8">More platforms</h2>
              <ul className="divide-y divide-gray-400/35 border-y border-gray-400/35">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/work/${item.slug}`}
                      className="group flex items-baseline justify-between gap-6 py-5"
                    >
                      <span className="font-display text-xl text-[var(--ink)] underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors group-hover:text-primary-700">
                        {item.title}
                      </span>
                      <span className="shrink-0 text-[0.95rem] capitalize text-[var(--ink-faint)]">
                        {item.status || item.year}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        )}

        <CTA />
      </main>
      <Footer />
    </>
  );
}
