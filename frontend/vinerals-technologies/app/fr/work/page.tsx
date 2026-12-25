import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CapabilitiesSection from '@/components/sections/CapabilitiesSection';
import ProcessSection from '@/components/sections/ProcessSection';
import ProjectsGrid from '@/components/sections/ProjectsGrid';
import ServiceHero from '@/components/sections/ServiceHero';
import Section from '@/components/ui/Section';
import { PROCESS_STEPS_FR } from '@/content/fr/data';
import { PROJECTS_FR } from '@/content/fr/projects';
import { CAHIER_PROTOTYPE_URL } from '@/lib/constants';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/work',
  'Nos travaux',
  'Sept plateformes de recherche bâties au SASEL Lab de McGill par Emmanuel Amankrah Kwofie, avant Vinerals : EcoDish365, ProteinProcessIO, SoyaFlow, FSFI Rwanda et d’autres.'
);

const shippedProjects = PROJECTS_FR.filter((project) => project.status !== 'in-development');
const inDevelopmentProjects = PROJECTS_FR.filter((project) => project.status === 'in-development');

const CAPABILITIES = [
  {
    title: 'Logiciels sur mesure',
    description:
      'Applications Web, outils internes, portails clients et systèmes administratifs que votre équipe utilise tous les jours.',
  },
  {
    title: 'Intégration de l’IA',
    description:
      'Traitement de documents, tri des demandes, automatisation et prévisions, quand la tâche et les données sont claires.',
  },
  {
    title: 'Applications mobiles',
    description:
      'Applications iOS, Android et Web progressives pour les équipes de terrain, les clients et le travail en déplacement.',
  },
  {
    title: 'Systèmes de données',
    description:
      'Tableaux de bord, analytique, pipelines ETL et l’entrepôt de données qui les alimente. Ils transforment des données éparses en chiffres fiables.',
  },
  {
    title: 'Intégrations',
    description:
      'Nous relions votre DME, votre PGI (ERP), votre système de paiement et les outils SaaS qui ne communiquent pas encore entre eux.',
  },
  {
    title: 'Conformité',
    description:
      'Confidentialité en santé, RGPD, salubrité des aliments, rapports environnementaux. Nous concevons selon les règles qui s’appliquent à vous dès le départ, plutôt que la semaine avant un audit.',
  },
];

const linkClassName =
  'text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600';

export default function FrenchWorkPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Sept plateformes de recherche bâties à McGill"
          description="Emmanuel Amankrah Kwofie, à la direction de la technologie chez Vinerals, a bâti ces plateformes au SASEL Lab de McGill, avec des partenaires universitaires et industriels du Canada, d’Europe et d’Afrique. Ce sont des travaux de recherche antérieurs, et non des projets clients de Vinerals."
          primaryCTA={{ label: 'Prendre rendez-vous', href: '/fr/contact' }}
          secondaryCTA={{ label: 'Voir les plateformes', href: '#projects' }}
        />

        <Section background="gray" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-8 md:grid-cols-12">
            <h2 className="section-headline max-w-[16ch] md:col-span-5">
              D’où viennent ces plateformes
            </h2>
            <div className="md:col-span-6 md:col-start-7">
              <p className="mb-5 max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                <a
                  href="https://www.eakwofie.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  Emmanuel Amankrah Kwofie
                </a>{' '}
                a cofondé Vinerals Technologies et en dirige la technologie. Au{' '}
                <a
                  href="https://www.sasellab.com/technologies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClassName}
                >
                  SASEL Lab de l’Université McGill
                </a>
                , Emmanuel a conçu et développé les plateformes ci-dessous : des logiciels de
                recherche pour les systèmes alimentaires durables, les finances publiques, la
                logistique et l’évaluation environnementale.
              </p>
              <p className="mb-8 max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                Ces travaux s’inscrivent dans des partenariats avec des universités, des instituts
                de recherche, des ministères et des entreprises du Canada, d’Europe et d’Afrique.
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-3 text-[0.95rem]">
                <a
                  href="https://www.sasellab.com/technologies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 ${linkClassName}`}
                >
                  Technologies du SASEL Lab (en anglais)
                  <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://www.eakwofie.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 ${linkClassName}`}
                >
                  Portfolio d’Emmanuel (en anglais)
                  <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Section>

        <ProjectsGrid
          title="Les plateformes"
          description="Chaque carte mène à une courte fiche, avec un lien vers la page complète de la technologie au SASEL Lab."
          projects={shippedProjects}
        />

        {inDevelopmentProjects.length > 0 && (
          <Section background="gray" paddingY="lg" id="in-development">
            <div className="mb-12 max-w-3xl">
              <h2 className="section-headline mb-6">Ce que nous bâtissons maintenant</h2>
              <p className="lead-text">
                Cahier est notre premier produit, et il n’est pas encore terminé. Vous pouvez{' '}
                <a
                  href={CAHIER_PROTOTYPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-700 underline underline-offset-4 hover:text-secondary-600"
                >
                  essayer le prototype
                </a>
                , qui utilise une fromagerie fictive, et nous cherchons nos premiers clients.
              </p>
            </div>

            <div className="grid grid-cols-1 border border-gray-400/45 bg-[var(--paper)]">
              {inDevelopmentProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/fr${project.externalUrl}`}
                  className="group flex h-full flex-col p-8 md:p-10"
                >
                  <div className="mb-4 flex flex-wrap items-center gap-3 text-[0.95rem] text-[var(--ink-soft)]">
                    <span className="border border-gray-400/60 px-2.5 py-1 text-secondary-600">
                      En développement
                    </span>
                    <span>{project.year}</span>
                    <span className="first-letter:uppercase">{project.services[0]}</span>
                  </div>
                  <h3 className="mb-4 font-display text-3xl leading-tight text-[var(--ink)] transition-colors group-hover:text-primary-700 md:text-[2.1rem]">
                    {project.title}
                  </h3>
                  <p className="mb-6 max-w-[62ch] leading-relaxed text-[var(--ink-muted)]">
                    {project.description}
                  </p>
                  <p className="mb-6 text-[0.95rem] text-[var(--ink-faint)] first-letter:uppercase">
                    {project.tags?.join(', ')}
                  </p>
                  <span className="text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4">
                    En savoir plus sur Cahier
                  </span>
                </Link>
              ))}
            </div>
          </Section>
        )}

        <CapabilitiesSection title="Ce que nous bâtissons" capabilities={CAPABILITIES} />
        <ProcessSection
          description="Quatre étapes, de la première conversation à la remise du logiciel. Vous voyez une démonstration fonctionnelle toutes les deux semaines."
          steps={PROCESS_STEPS_FR}
        />
      </main>
      <Footer />
    </>
  );
}
