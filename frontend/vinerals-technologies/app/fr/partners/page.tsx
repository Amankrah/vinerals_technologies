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
  '/partners',
  'Partenaires | Bailleurs de fonds, gouvernement, consortiums',
  'Collaborez avec une coopérative de solidarité de Montréal. Pour les bailleurs de fonds, les organismes publics et les consortiums du Québec et du Canada.'
);

const DOORS = [
  {
    title: 'Bailleurs de fonds et fondations',
    description:
      'Financer des logiciels sur mesure pour des entreprises en croissance, avec du capital patient et des livres ouverts sur son utilisation.',
    href: '/fr/partners/funders',
  },
  {
    title: 'Gouvernement',
    description:
      'Un partenaire de réalisation pour les programmes québécois et canadiens destinés à l’économie numérique et aux PME, avec une reddition de comptes adaptée à votre cadre.',
    href: '/fr/partners/government',
  },
  {
    title: 'Consortiums et réseaux',
    description:
      'Un partenaire technique pour des systèmes qu’aucun membre ne pourrait financer ou doter en personnel à lui seul.',
    href: '/fr/partners/consortiums',
  },
] as const;

const WHY = [
  {
    title: 'Un travail qui reste utile',
    body: 'Le code et sa documentation appartiennent au client une fois payés, et le logiciel reste donc en service après la fin du projet.',
  },
  {
    title: 'Une gouvernance coopérative',
    body: 'Nous sommes une coopérative de solidarité. Les excédents, s’il y en a, restent aux travailleurs et à la communauté plutôt que d’aller à des actionnaires externes.',
  },
  {
    title: 'Une réalisation mesurable',
    body: 'Nous convenons des jalons avec vous et rendons compte selon les indicateurs que votre programme utilise déjà.',
  },
  {
    title: 'Des secteurs ciblés',
    body: 'Nous bâtissons pour la santé, l’agroalimentaire, le développement durable et les entreprises sociales.',
  },
] as const;

const PARTNERS_FAQS = [
  {
    question: 'À qui s’adressent ces pages?',
    answer:
      'Aux bailleurs de fonds et aux fondations, aux organismes publics et aux consortiums ou réseaux sectoriels. Si vous êtes une entreprise à la recherche d’un logiciel, commencez par les pages Services ou Contact. Cette section s’adresse aux partenaires institutionnels.',
  },
  {
    question: 'En quoi un partenariat avec une coopérative diffère-t-il d’une relation avec un fournisseur habituel?',
    answer:
      'Les retombées sociales font partie de notre gouvernance : des livres transparents, des décisions démocratiques et des excédents qui restent au service de la mission.',
  },
  {
    question: 'Quels rapports les partenaires reçoivent-ils?',
    answer:
      'Les jalons du projet, une information financière transparente et des mesures d’impact convenues d’avance : emplois, clients servis et indicateurs propres au programme. Nous concevons les rapports selon vos cadres d’évaluation.',
  },
  {
    question: 'Par où commencer?',
    answer:
      'Choisissez la page qui correspond à votre mandat, ou écrivez à contact@vineralstechnologies.com pour nous dire ce que vous cherchez à accomplir.',
  },
];

export default function FrenchPartnersPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
    { name: 'Partenaires', url: 'https://vineralstechnologies.com/fr/partners' },
  ]);
  const faqSchema = createFAQSchema(PARTNERS_FAQS);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Des partenaires pour financer des logiciels qui durent"
          description="Nous sommes une coopérative de solidarité du Québec. Nous bâtissons des logiciels sur mesure pour les entreprises en croissance, et nous voulons collaborer avec des bailleurs de fonds, des organismes publics et des consortiums dont le mandat rejoint ce travail."
          image="/partners-atelier.jpg"
          imageAlt="Mains examinant un travail ensemble à une table d’atelier en bois"
          primaryCTA={{ label: 'Trouver votre page', href: '#doors' }}
          secondaryCTA={{ label: 'Nous joindre', href: '/fr/contact/partner' }}
        />

        <Section background="gray" paddingY="lg" id="doors">
          <div className="mb-10 grid items-end gap-x-10 gap-y-6 md:mb-14 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="section-headline max-w-[16ch]">Trois types de partenaires</h2>
            </div>
            <p className="lead-text max-w-[40ch] md:col-span-5 md:ml-auto">
              Chaque page explique comment nous travaillons avec ce type de partenaire.
            </p>
          </div>

          <div className="border border-gray-400/45">
            {DOORS.map((door, index) => (
              <div key={door.href}>
                <Link
                  href={door.href}
                  className={`group grid gap-4 p-6 transition-colors hover:bg-gray-100/60 md:grid-cols-12 md:items-baseline md:gap-x-8 md:p-8 ${
                    index > 0 ? 'border-t border-gray-400/40' : ''
                  }`}
                >
                  <div className="md:col-span-4">
                    <h3 className="font-display text-2xl text-[var(--ink)] underline decoration-[var(--ink-hairline)] decoration-1 underline-offset-[6px] transition-colors group-hover:text-primary-700 md:text-[1.65rem]">
                      {door.title}
                    </h3>
                  </div>
                  <p className="max-w-[42ch] leading-relaxed text-[var(--ink-muted)] md:col-span-8">
                    {door.description}
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[12ch]">Pourquoi collaborer avec nous</h2>
            </div>
            <ul className="space-y-8 md:col-span-7 md:col-start-6">
              {WHY.map((item) => (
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

        <FaqAccordion
          title="Questions de partenaires"
          description="À qui s’adresse cette section, comment fonctionne un partenariat avec une coopérative et par où commencer."
          faqs={PARTNERS_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}
