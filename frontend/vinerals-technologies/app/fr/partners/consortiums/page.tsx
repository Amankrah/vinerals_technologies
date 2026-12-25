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
  '/partners/consortiums',
  'Consortiums et réseaux | Plateformes partagées',
  'Partenaire technique pour les associations et les réseaux sectoriels, pour bâtir des plateformes partagées qu’aucun membre ne pourrait financer seul.'
);

const WHY = [
  {
    title: 'Un coût partagé, un système partagé',
    body: 'Les membres obtiennent une plateforme complète sans que chacun en paie une. L’architecture et la propriété sont pensées pour le réseau.',
  },
  {
    title: 'Un seul partenaire technique',
    body: 'Des développeurs d’expérience de la découverte à la réalisation et à la passation, avec une documentation et des accès clairs. Le système appartient au consortium une fois payé.',
  },
  {
    title: 'Une affinité coopérative',
    body: 'Des livres transparents et des intérêts qui placent la mission en premier correspondent à la façon dont les associations et les fédérations travaillent déjà.',
  },
] as const;

const MODELS = [
  {
    title: 'Plateforme partagée',
    body: 'Un seul système pour le réseau : outils d’adhésion, couches de données et portails pour les membres, avec une portée définie pour que chaque participant en profite.',
  },
  {
    title: 'Programme pour les membres',
    body: 'Des réalisations pour les membres dans le cadre d’une entente avec le consortium : conditions préférentielles, guides pratiques partagés et apprentissage collectif.',
  },
  {
    title: 'Initiative sectorielle',
    body: 'Des réalisations conjointes pour les priorités de la santé, de l’agroalimentaire, des technologies propres ou de l’économie sociale, financées et gouvernées par le consortium.',
  },
] as const;

const FIT = [
  'Des associations sectorielles et des alliances de secteur',
  'Des grappes d’innovation et des réseaux de recherche qui ont besoin d’une capacité de mise en œuvre',
  'Des fédérations de coopératives et des réseaux d’économie sociale',
  'Des consortiums qui prévoient une infrastructure numérique partagée pour leurs membres',
] as const;

const CONSORTIUMS_FAQS = [
  {
    question: 'Avec quels types de réseaux cherchez-vous à collaborer?',
    answer:
      'Des associations sectorielles, des grappes d’innovation, des fédérations de coopératives, des réseaux de recherche et des alliances de secteur, surtout quand les membres ont besoin de plateformes partagées ou de réalisations qu’aucune PME ne pourrait financer seule.',
  },
  {
    question: 'Qu’est-ce que les membres y gagnent?',
    answer:
      'Une infrastructure partagée, une propriété plus claire et l’accès à des développeurs d’expérience aux conditions du consortium, en plus de guides pratiques et d’apprentissages qui restent dans le réseau.',
  },
  {
    question: 'Pouvez-vous participer à des projets de recherche ou d’innovation?',
    answer:
      'Oui. Nous apportons une capacité de mise en œuvre et une expérience de recherche en systèmes alimentaires, et nous pouvons participer à des travaux en santé, en développement durable et en entreprise sociale, aux côtés de partenaires universitaires ou industriels.',
  },
  {
    question: 'Comment partagez-vous les connaissances?',
    answer:
      'Tout est ouvert par défaut au sein du partenariat : groupes de travail, documentation et modèles réutilisables. Ce que nous apprenons reste à la disposition du réseau.',
  },
  {
    question: 'Par où commencer?',
    answer:
      'Présentez-nous un mandat, un besoin de vos membres ou une description de plateforme partagée. Écrivez à contact@vineralstechnologies.com et nous verrons ce qui convient : une plateforme partagée, un programme pour les membres ou une initiative sectorielle.',
  },
];

export default function FrenchConsortiumsPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
    { name: 'Partenaires', url: 'https://vineralstechnologies.com/fr/partners' },
    { name: 'Consortiums', url: 'https://vineralstechnologies.com/fr/partners/consortiums' },
  ]);
  const faqSchema = createFAQSchema(CONSORTIUMS_FAQS);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Des plateformes partagées pour les associations et les réseaux"
          description="Nous pouvons bâtir des systèmes qu’aucun membre ne pourrait financer ou doter en personnel à lui seul, et ils appartiennent au réseau une fois payés."
          image="/consortiums-atelier.jpg"
          imageAlt="Mains travaillant ensemble autour d’ordinateurs portables et de carnets, à une table commune"
          primaryCTA={{ label: 'Voir les formules de collaboration', href: '#models' }}
          secondaryCTA={{ label: 'Nous joindre', href: '/fr/contact/partner' }}
        />

        <Section background="gray" paddingY="lg">
          <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[14ch]">Ce qu’un réseau reçoit</h2>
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

        <Section background="white" paddingY="lg" id="models">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">Façons de structurer le travail</h2>
            <div className="space-y-8 border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10">
              {MODELS.map((item) => (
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
                Discuter d’un consortium
              </Link>
            </div>
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">Qui nous cherchons</h2>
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
          title="Questions de réseaux"
          description="Les réseaux que nous cherchons, les avantages pour les membres, la recherche et par où commencer."
          faqs={CONSORTIUMS_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}
