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
  '/partners/funders',
  'Bailleurs de fonds et fondations | Capital patient',
  'Soutenez une coopérative de solidarité de Montréal qui bâtit des logiciels sur mesure pour les PME, avec des livres ouverts et des rapports convenus d’avance.'
);

const THESIS = [
  {
    title: 'Le problème',
    body: 'Les entreprises en croissance reçoivent souvent des soumissions qu’elles ne peuvent pas justifier, ou se contentent de réalisations sommaires qui deviennent coûteuses à entretenir.',
  },
  {
    title: 'Le travail',
    body: 'Des développeurs d’expérience bâtissent un logiciel qui appartient au client une fois payé, et déconseillent de bâtir quand c’est le meilleur choix.',
  },
  {
    title: 'Ce que fait votre argent',
    body: 'Le capital patient, les subventions et le financement de programmes nous permettent de servir plus de clients avec la même qualité. Les excédents restent dans la coopérative.',
  },
] as const;

const MODEL = [
  {
    title: 'Les projets des clients passent en premier',
    body: 'La coopérative est conçue pour vivre des projets de ses clients. Le capital des partenaires ajoute de la capacité et nous permet d’accepter des projets admissibles.',
  },
  {
    title: 'Le financement de partenaires ouvrirait un volet subventionné',
    body: 'Nous n’avons aucun volet subventionné en ce moment. C’est le financement de partenaires qui permettrait d’en ouvrir un pour les cliniques, les coopératives, les jeunes entreprises en climat et les organismes de bienfaisance.',
  },
  {
    title: 'Une utilisation transparente des fonds',
    body: 'Capacité de développement, réalisation et infrastructure de la coopérative, avec des jalons et une reddition de comptes convenus avant tout versement.',
  },
] as const;

const TARGETS = [
  {
    value: '50+',
    title: 'PME avec leur propre logiciel',
    body: 'Cible d’ici 2027 : des entreprises en croissance qui utilisent un logiciel qui leur appartient. C’est un objectif, et nous n’affirmons pas l’avoir déjà atteint.',
  },
  {
    value: '10+',
    title: 'Emplois de qualité',
    body: 'Cible : des postes bien rémunérés au sein de l’économie sociale montréalaise d’ici 2027.',
  },
] as const;

const IDEAL = [
  'Des fondations axées sur l’inclusion numérique, l’innovation sociale ou la capacité d’un secteur',
  'Des sources de capital patient ou solidaire à l’aise avec la gouvernance coopérative',
  'Des bailleurs de fonds de programmes qui ont besoin de partenaires de réalisation technique crédibles',
  'Des bailleurs de fonds sectoriels en santé, en agroalimentaire, en développement durable ou en entreprise sociale',
] as const;

const FUNDERS_FAQS = [
  {
    question: 'Cherchez-vous du capital de risque?',
    answer:
      'Non. Nous cherchons du capital patient, des subventions et des partenariats de programme qui conviennent à une coopérative de solidarité. Nous ne cherchons pas d’investisseurs en capital-actions qui ont besoin d’une sortie.',
  },
  {
    question: 'Avec quels programmes pourriez-vous travailler?',
    answer:
      'Nous cherchons des programmes qui conviennent à des logiciels sur mesure pour les PME, notamment en santé, en innovation, en technologies propres, en technologies agricoles et en entreprise sociale (par exemple les IRSC, ISDE, le PARI du CNRC, le MAPAQ, le Programme de développement des collectivités, des fondations). Tout dépend du projet. Nous ne prétendons pas avoir une liste de financements en cours.',
  },
  {
    question: 'Comment mesurez-vous l’impact?',
    answer:
      'Selon des indicateurs convenus pour chaque engagement : jalons de réalisation, clients servis, emplois soutenus et résultats qualitatifs. Les rapports suivent votre cadre d’évaluation.',
  },
  {
    question: 'Quelles formes la collaboration peut-elle prendre?',
    answer:
      'Des subventions de projet, un appui pluriannuel à la capacité ou des programmes cofinancés pour des clients. Écrivez à contact@vineralstechnologies.com en précisant votre mandat et vos contraintes.',
  },
];

export default function FrenchFundersPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
    { name: 'Partenaires', url: 'https://vineralstechnologies.com/fr/partners' },
    { name: 'Bailleurs de fonds', url: 'https://vineralstechnologies.com/fr/partners/funders' },
  ]);
  const faqSchema = createFAQSchema(FUNDERS_FAQS);

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Du capital patient pour une coopérative de logiciels"
          description="Soutenez une coopérative de solidarité de Montréal qui bâtit des logiciels sur mesure pour les PME du Québec, avec des livres transparents et une reddition de comptes convenue d’avance."
          image="/partners-atelier.jpg"
          imageAlt="Mains examinant des graphiques imprimés sur une table en bois"
          primaryCTA={{ label: 'Pourquoi financer ce travail', href: '#thesis' }}
          secondaryCTA={{ label: 'Nous joindre', href: '/fr/contact/partner' }}
        />

        <Section background="gray" paddingY="lg" id="thesis">
          <div className="grid items-start gap-x-10 gap-y-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-headline max-w-[14ch]">Pourquoi financer ce travail</h2>
            </div>
            <ul className="space-y-8 md:col-span-7 md:col-start-6">
              {THESIS.map((item) => (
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

        <Section background="white" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">Comment fonctionne le financement</h2>
            <div className="space-y-8 border border-gray-400/45 bg-[var(--paper)] p-8 md:p-10">
              {MODEL.map((item) => (
                <div key={item.title}>
                  <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{item.title}</h3>
                  <p className="leading-relaxed text-[var(--ink-muted)]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="mb-10 md:mb-14">
            <h2 className="section-headline max-w-[18ch]">Nos cibles</h2>
            <p className="lead-text mt-6 max-w-[42ch]">
              Ce sont des objectifs, et nous ne les avons pas encore atteints. Nous sommes une coopérative de solidarité où chaque membre a une voix, et nos livres sont ouverts aux partenaires.
            </p>
          </div>
          <div className="grid gap-x-10 gap-y-12 border-t border-gray-400/40 pt-10 md:grid-cols-2">
            {TARGETS.map((goal) => (
              <div key={goal.title}>
                <div className="mb-3 font-display text-4xl leading-none text-primary-700 md:text-5xl">
                  {goal.value}
                </div>
                <h3 className="mb-2 font-display text-xl text-[var(--ink)]">{goal.title}</h3>
                <p className="max-w-[40ch] leading-relaxed text-[var(--ink-muted)]">
                  {goal.body}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-8">Qui nous cherchons</h2>
            <ul className="mb-10 space-y-4">
              {IDEAL.map((line) => (
                <li
                  key={line}
                  className="ml-5 list-disc pl-1 marker:text-secondary-600 leading-relaxed text-[var(--ink-muted)]"
                >
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/fr/contact/partner"
              className="inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
            >
              Discuter d’un financement
            </Link>
          </div>
        </Section>

        <FaqAccordion
          title="Questions de bailleurs de fonds"
          description="Capital de risque, programmes, mesure et façons de commencer."
          faqs={FUNDERS_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}
