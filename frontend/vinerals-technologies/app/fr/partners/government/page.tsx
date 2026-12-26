import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import ServiceHero from '@/components/sections/ServiceHero';
import FaqAccordion from '@/components/sections/FaqAccordion';
import StructuredData, {
  createFAQSchema,
  createBreadcrumbSchema,
} from '@/components/shared/StructuredData';
import Link from 'next/link';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/partners/government',
  'Gouvernement | Réalisation de mandats numériques et PME',
  'Des logiciels pour les programmes québécois et canadiens destinés à l’économie numérique et aux PME. Approvisionnement social, jalons clairs et rapports adaptés à votre cadre.'
);

const ALIGNMENT = [
  {
    title: 'Compétitivité des PME',
    body: 'Des logiciels sur mesure et une IA pratique que les entreprises en croissance peuvent mettre en service et exploiter, avec des systèmes façonnés selon leur manière de travailler.',
  },
  {
    title: 'Emplois de qualité',
    body: 'Des postes bien rémunérés en développement au sein de l’économie sociale montréalaise, avec une gouvernance coopérative et des livres transparents.',
  },
  {
    title: 'Adoption du numérique',
    body: 'Les clients reçoivent la documentation, une passation et la propriété du code une fois celui-ci payé. Nous mesurons l’adoption au nombre de systèmes utilisés.',
  },
  {
    title: 'Priorités sectorielles',
    body: 'Nous bâtissons pour la santé, l’agroalimentaire, le développement durable et les entreprises sociales.',
  },
] as const;

const ASK = [
  {
    title: 'Partenaire de mise en œuvre approuvé',
    body: 'Inscrivez-nous sur votre liste pour les bénéficiaires de subventions qui ont besoin d’une réalisation technique crédible avec des jalons clairs, et à qui la propriété intellectuelle appartient une fois le travail payé.',
  },
  {
    title: 'Voies d’approvisionnement social',
    body: 'Faites appel à une coopérative de solidarité du Québec dans le cadre des programmes d’approvisionnement social et de fournisseurs coopératifs, là où ils s’appliquent.',
  },
  {
    title: 'Recommandation et adéquation aux programmes',
    body: 'Dirigez vers nous les PME admissibles quand votre mandat demande une équipe d’expérience et une reddition de comptes adaptée à votre cadre d’évaluation.',
  },
] as const;

const FIT = [
  'Les organismes fédéraux, provinciaux et municipaux qui ont un mandat en économie numérique ou auprès des PME',
  'Les responsables de programmes qui ont besoin d’un partenaire de réalisation pour des logiciels qui seront mis en service',
  'Les voies d’approvisionnement social et de fournisseurs coopératifs',
  'Les initiatives sectorielles en santé, en agroalimentaire, en technologies propres ou en entreprise sociale',
] as const;

const GOVERNMENT_FAQS = [
  {
    question: 'Comment soutenez-vous les mandats en économie numérique et auprès des PME?',
    answer:
      'Nous bâtissons des logiciels sur mesure qui appartiennent aux PME une fois payés et qu’elles peuvent continuer d’exploiter, ce qui soutient à la fois la compétitivité et l’adoption du numérique.',
  },
  {
    question: 'Pourquoi collaborer avec une coopérative de solidarité?',
    answer:
      'Les retombées sociales sont inscrites dans la gouvernance : des livres transparents, des décisions démocratiques et des excédents qui vont à la mission et aux travailleurs. Vous obtenez une équipe d’expérience dont les intérêts correspondent aux objectifs de l’économie sociale et de l’approvisionnement social.',
  },
  {
    question: 'Les organismes publics peuvent-ils acheter vos services?',
    answer:
      'Oui. Comme coopérative de solidarité immatriculée au Québec, nous visons l’approvisionnement social, le statut de fournisseur coopératif et les contrats technologiques habituels, là où nous sommes admissibles, aux échelons fédéral, provincial et municipal.',
  },
  {
    question: 'Quels rapports fournissez-vous?',
    answer:
      'Les jalons, une information financière transparente et des indicateurs convenus d’avance : clients servis, emplois soutenus et résultats propres au programme. Les rapports sont conçus selon votre cadre d’évaluation.',
  },
  {
    question: 'Comment les programmes peuvent-ils nous adresser des PME?',
    answer:
      'Inscrivez-nous comme partenaire de mise en œuvre approuvé pour les bénéficiaires de subventions, dirigez vers nous les entreprises qui ont besoin d’une équipe d’expérience, ou ajoutez-nous aux répertoires d’approvisionnement social. Commencez par écrire à contact@vineralstechnologies.com.',
  },
];

export default function FrenchGovernmentPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
    { name: 'Partenaires', url: 'https://vineralstechnologies.com/fr/partners' },
    { name: 'Gouvernement', url: 'https://vineralstechnologies.com/fr/partners/government' },
  ]);
  const faqSchema = createFAQSchema(GOVERNMENT_FAQS);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="La réalisation de logiciels pour les mandats publics"
          description="Nous pouvons réaliser des logiciels pour les programmes québécois et canadiens destinés à l’économie numérique et aux PME, avec une reddition de comptes adaptée à votre cadre. Le code appartient au client une fois payé."
          image="/government-atelier.jpg"
          imageAlt="Professionnels assis le long d’une table de conférence pendant une réunion"
          primaryCTA={{ label: 'Façons de collaborer', href: '#ask' }}
          secondaryCTA={{ label: 'Nous joindre', href: '/fr/contact/partner' }}
        />

        <Section background="gray" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[14ch]">Où notre travail rejoint les mandats publics</h2>
            </div>
            <ul className="space-y-8 md:col-span-7 md:col-start-6">
              {ALIGNMENT.map((item) => (
                <li key={item.title}>
                  <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{item.title}</h3>
                  <p className="max-w-[48ch] leading-relaxed text-[var(--ink-muted)]">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section background="white" paddingY="lg" id="ask">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-4">Trois façons de collaborer</h2>
            <p className="lead-text mb-10 max-w-[48ch]">
              Nous aimerions être le partenaire de réalisation quand votre programme a besoin d’un logiciel.
            </p>
            <div className="space-y-8 border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10">
              {ASK.map((item) => (
                <div key={item.title}>
                  <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{item.title}</h3>
                  <p className="leading-relaxed text-[var(--ink-muted)]">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link
                href="/fr/contact/partner"
                className="inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
              >
                Discuter d’un mandat public
              </Link>
            </div>
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">À qui s’adresse cette page</h2>
            <ul className="space-y-4">
              {FIT.map((line) => (
                <li
                  key={line}
                  className="ml-5 list-disc pl-1 marker:text-secondary-600 leading-relaxed text-[var(--ink-muted)]"
                >
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <FaqAccordion
          title="Questions d’organismes publics"
          description="Mandats, approvisionnement, reddition de comptes et façon de nous adresser des PME."
          faqs={GOVERNMENT_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}
