import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PhoneScreens from '@/components/sections/PhoneScreens';
import NewTabNote from '@/components/shared/NewTabNote';
import Section from '@/components/ui/Section';
import { COPY } from '@/content/copy';
import { localHref, type Locale } from '@/lib/i18n';
import type { Project } from '@/types/project';

interface ProjectText {
  back: string;
  services: string;
  subjects: string;
  view: string;
  challenge: string;
  approach: string;
  features: string;
  experienceTitle: string;
  /** The sentence around two links: before the team, between the links, after the lab. */
  experience: readonly [string, string, string];
  team: string;
  lab: string;
  fullPage: string;
  more: string;
  screens: string;
  /** Used in place of the labels above when the project is our own product. */
  product: { view: string; challenge: string; approach: string; features: string };
}

const TEXT: Record<Locale, ProjectText> = {
  en: {
    back: 'Back to work',
    services: 'Type of work:',
    subjects: 'Subjects:',
    view: 'View on SASEL Lab',
    challenge: 'Challenge',
    approach: 'Approach',
    features: 'What it does',
    experienceTitle: 'Work experience at McGill',
    team: 'our team',
    experience: [
      'Research work, not a Vinerals project. Designed and developed by',
      ' at',
      ', with academic and industry partners across Canada, Europe, and Africa.',
    ],
    lab: 'SASEL Lab, McGill University',
    fullPage: 'Full technology page at SASEL',
    more: 'More work at McGill',
    screens: 'Screens from the app',
    product: {
      view: 'Play Morphink',
      challenge: 'The game',
      approach: 'How it is built',
      features: 'What is in it',
    },
  },
  fr: {
    back: 'Retour aux travaux',
    services: 'Type de travail :',
    subjects: 'Sujets :',
    view: 'Voir la plateforme au SASEL Lab (en anglais)',
    challenge: 'Problème',
    approach: 'Approche',
    features: 'Ce que fait la plateforme',
    experienceTitle: 'Expérience de travail à McGill',
    team: 'notre équipe',
    experience: [
      'Un travail de recherche, et non un projet de Vinerals. Plateforme conçue et développée par',
      ' au',
      ', avec des partenaires universitaires et industriels du Canada, d’Europe et d’Afrique.',
    ],
    lab: 'SASEL Lab de l’Université McGill',
    fullPage: 'Page complète de la technologie au SASEL Lab (en anglais)',
    more: 'Autres travaux à McGill',
    screens: 'Écrans de l’application',
    product: {
      view: 'Jouer à Morphink',
      challenge: 'Le jeu',
      approach: 'Comment il est bâti',
      features: 'Ce qu’il contient',
    },
  },
};

/** The brief for one project: a product of ours, or a research platform from McGill. */
export default function ProjectView({
  project,
  related,
  locale,
}: {
  project: Project;
  related: readonly Project[];
  locale: Locale;
}) {
  const isProduct = project.kind === 'product';
  const text = isProduct ? { ...TEXT[locale], ...TEXT[locale].product } : TEXT[locale];
  const status = COPY[locale].projectStatus;

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <Section background="white" paddingY="lg">
          <div className="mx-auto max-w-5xl">
            <Link
              href={localHref(locale, '/work')}
              className="mb-8 inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
            >
              <ArrowLeft className="h-4 w-4" />
              {text.back}
            </Link>

            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.95rem] text-[var(--ink-soft)]">
              {project.status && (
                <span className="border border-gray-400/50 px-2.5 py-1 first-letter:uppercase text-secondary-600">
                  {status[project.status]}
                </span>
              )}
              <span>{project.partner || project.client}</span>
              <span>{project.year}</span>
            </div>

            {project.icon && (
              <Image src={project.icon} alt="" width={512} height={512} sizes="96px" className="mb-6 h-20 w-20 md:h-24 md:w-24" />
            )}
            <h1 className="mb-6 font-display text-[clamp(min(2.25rem,12vw),6vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.022em] text-[var(--ink)]">
              {project.title}
            </h1>

            <p className="lead-text mb-8 max-w-[58ch]">{project.description}</p>

            <dl className="mb-10 space-y-1 text-[0.95rem] text-[var(--ink-muted)]">
              <div>
                <dt className="inline">{text.services} </dt>
                <dd className="inline">{project.services.join(', ')}</dd>
              </div>
              {project.tags && project.tags.length > 0 && (
                <div>
                  <dt className="inline">{text.subjects} </dt>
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
                {text.view}
                <ArrowUpRight aria-hidden className="h-5 w-5" />
                <NewTabNote />
              </a>
            )}
          </div>
        </Section>

        {/* Our own product shows its screens whole. The research photographs fill a band. */}
        {project.screens && (
          <div className="bg-[var(--cream)] pb-16 md:pb-24">
            <PhoneScreens screens={project.screens} label={text.screens} />
          </div>
        )}
        {project.image && !isProduct && (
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
                  <h2 className="mb-4 font-display text-3xl text-[var(--ink)]">{text.challenge}</h2>
                  <p className="leading-relaxed text-[var(--ink-muted)]">{project.challenge}</p>
                </div>
              )}
              {project.solution && (
                <div>
                  <h2 className="mb-4 font-display text-3xl text-[var(--ink)]">{text.approach}</h2>
                  <p className="leading-relaxed text-[var(--ink-muted)]">{project.solution}</p>
                </div>
              )}
            </div>
          </Section>
        )}

        {project.features && project.features.length > 0 && (
          <Section background="white" paddingY="lg">
            <div className="mx-auto max-w-5xl">
              <h2 className="section-headline mb-10">{text.features}</h2>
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

        {!isProduct && (
          <Section background="white" paddingY="lg">
            <div className="mx-auto max-w-5xl">
              <h2 className="mb-4 font-display text-3xl text-[var(--ink)]">
                {text.experienceTitle}
              </h2>
              <p className="mb-6 max-w-[54ch] leading-relaxed text-[var(--ink-muted)]">
                {text.experience[0]}{' '}
                <Link
                  href={localHref(locale, '/about/team')}
                  className="text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                >
                  {text.team}
                </Link>
                {text.experience[1]}{' '}
                <a
                  href={project.partnerUrl || 'https://www.sasellab.com/technologies'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                >
                  {text.lab}
                  <NewTabNote />
                </a>
                {text.experience[2]}
              </p>
              {project.externalUrl && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
                >
                  {text.fullPage}
                  <ArrowUpRight aria-hidden className="h-4 w-4" />
                  <NewTabNote />
                </a>
              )}
            </div>
          </Section>
        )}

        {related.length > 0 && (
          <Section background="gray" paddingY="lg">
            <div className="mx-auto max-w-5xl">
              <h2 className="section-headline mb-8">{text.more}</h2>
              <ul className="divide-y divide-gray-400/35 border-y border-gray-400/35">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={localHref(locale, `/work/${item.slug}`)}
                      className="group flex items-baseline justify-between gap-6 py-5"
                    >
                      <span className="font-display text-xl text-[var(--ink)] underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors group-hover:text-primary-700">
                        {item.title}
                      </span>
                      <span className="shrink-0 text-[0.95rem] first-letter:uppercase text-[var(--ink-faint)]">
                        {item.status ? status[item.status] : item.year}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        )}
      </main>
      <Footer />
    </>
  );
}
