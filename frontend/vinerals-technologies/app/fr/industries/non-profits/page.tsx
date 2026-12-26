import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import FaqAccordion from '@/components/sections/FaqAccordion';
import Section from '@/components/ui/Section';
import StructuredData, { createFAQSchema, createBreadcrumbSchema } from '@/components/shared/StructuredData';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/industries/non-profits',
  'Logiciels pour OBNL, coopératives et entreprises sociales',
  'Gestion des donateurs, des bénévoles et des membres, mesure d’impact et suivi des subventions pour les OBNL et les coopératives. À Montréal, au Québec et au Canada.'
);

const NON_PROFITS_FAQS = [
  {
    question: 'En quoi la technologie pour les OBNL diffère-t-elle des logiciels d’entreprise?',
    answer: 'Les budgets sont plus petits, et plus de types de personnes utilisent le système : donateurs, bénévoles, bénéficiaires et membres du conseil d’administration. Il doit aussi mesurer l’impact social en plus des revenus, et il faut souvent y prévoir la reddition de comptes sur les subventions, la gestion des dons et la coordination des bénévoles.',
  },
  {
    question: 'Pouvez-vous aider les coopératives à gérer les parts des membres et la gouvernance?',
    answer: 'Oui. Nous pouvons bâtir des systèmes pour le répertoire des membres, le vote, les parts des membres, le calcul des ristournes et les documents de gouvernance, conçus selon la façon dont une coopérative prend ses décisions.',
  },
  {
    question: 'Comment mesurez-vous l’impact social, et comment en rendez-vous compte?',
    answer: 'Nous pouvons bâtir des systèmes qui suivent les résultats des programmes, les données sur les bénéficiaires, le retour social sur investissement (SROI) et les progrès vers les Objectifs de développement durable des Nations Unies. Des tableaux de bord présentent ensuite les résultats à vos bailleurs de fonds, à votre conseil d’administration et au public.',
  },
  {
    question: 'Offrez-vous des tarifs réduits aux OBNL?',
    answer: 'Nous sommes souples avec les OBNL et les entreprises sociales, et nous vous dirons clairement ce que votre budget peut couvrir. Nous n’avons pas de prix minimum, et un gros projet peut se diviser en engagements plus petits. Nous n’avons aucune subvention à offrir en ce moment. Si un programme externe semble convenir à votre projet, nous vous l’indiquerons.',
  },
  {
    question: 'Pouvez-vous intégrer des systèmes de gestion des donateurs et des CRM existants?',
    answer: 'Oui. Nous pouvons intégrer des plateformes répandues chez les OBNL, comme Salesforce Non-Profit Cloud, Blackbaud, CanaDon (CanadaHelps) et d’autres systèmes de gestion des donateurs. Nous pouvons aussi bâtir des portails de donateurs sur mesure, des outils de gestion des bénévoles et un suivi d’impact qui fonctionnent avec vos systèmes existants.',
  },
];

export default function FrenchNonProfitsPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
    { name: 'Secteurs', url: 'https://vineralstechnologies.com/fr/industries' },
    { name: 'OBNL et entreprises sociales', url: 'https://vineralstechnologies.com/fr/industries/non-profits' },
  ]);
  const faqSchema = createFAQSchema(NON_PROFITS_FAQS);
  const serviceDetails = {
    whatWeOffer: {
      title: 'Ce que nous pouvons bâtir',
      items: [
        'Systèmes de gestion de coopératives',
        'Mesure d’impact et rapports',
        'Gestion des donateurs et des bénévoles',
        'Demandes de subvention et suivi',
        'Plateformes d’adhésion et de gouvernance',
        'Outils de mobilisation de la communauté',
      ],
    },
    technologies: {
      title: 'Technologies',
      items: [
        'Portail des membres et authentification',
        'Traitement des paiements (dons, cotisations)',
        'Intégration aux CRM (Salesforce, HubSpot)',
        'Automatisation des courriels et communications',
        'Outils de vote et de prise de décision',
        'Visualisation des données d’impact',
      ],
    },
    deliverables: {
      title: 'Ce que vous recevez',
      items: [
        'Portails libre-service pour les membres',
        'Tableaux de bord pour les rapports d’impact',
        'Flux de travail automatisés',
        'Communications avec les parties prenantes',
        'Documentation de gouvernance',
        'Formation du personnel et des bénévoles',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Mission et gouvernance',
      subtitle: 'Semaine 1',
      description: 'Nous commençons par votre mission, votre gouvernance et les endroits où un logiciel pourrait vous épargner du travail.',
    },
    {
      number: 2,
      title: 'Conception avec vos gens',
      subtitle: 'Semaines 2 et 3',
      description: 'Le personnel, les membres du conseil d’administration, les bénévoles et les bénéficiaires participent à la conception du système qu’ils utiliseront.',
    },
    {
      number: 3,
      title: 'Réalisation par étapes',
      subtitle: 'Semaines 4 à 10',
      description: 'Nous bâtissons par étapes, pour que vous respectiez votre budget et puissiez changer de direction en cours de route.',
    },
    {
      number: 4,
      title: 'Formation',
      subtitle: 'Dernière étape',
      description: 'Nous formons votre équipe à exploiter et à modifier le système, pour que vous dépendiez moins de consultants.',
    },
  ] as const;

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Des logiciels pour les OBNL et les entreprises sociales"
          description="Nous sommes nous-mêmes une coopérative : nous connaissons donc la gouvernance et la mesure d’impact de l’intérieur."
          image="/sector-nonprofits.jpg"
          imageAlt="Bénévoles déchargeant des caisses de fraises d’un camion"
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Le fossé technologique des OBNL</h2>
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
                On attend des OBNL et des entreprises sociales qu’ils soient aussi efficaces qu’une
                entreprise à but lucratif, avec une fraction des ressources. Les logiciels prêts à l’emploi
                ne conviennent pas à la gouvernance coopérative. Les abonnements SaaS (logiciel-service)
                entament le budget des programmes.
              </p>
              <p className="leading-relaxed">
                Nous sommes nous-mêmes une coopérative de solidarité. Nous savons ce que c’est que de
                concilier la prise de décision démocratique et l’efficacité opérationnelle. Votre logiciel
                ne devrait pas ajouter de travail administratif.
              </p>
              <p className="leading-relaxed">
                Nous divisons le travail en étapes et fixons des modalités de paiement qui conviennent aux
                budgets du secteur social.
              </p>
            </div>
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="max-w-5xl">
            <h2 className="section-headline mb-8">Là où un logiciel est utile au secteur social</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Systèmes de gestion de coopératives</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Portails des membres, vote démocratique, calcul du partage des excédents, documentation de
                  gouvernance et gestion des réunions pour les coopératives de travail et de solidarité.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : un portail des membres, avec vote, pour une coopérative de travail
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Outils de mesure d’impact</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Suivi de la théorie du changement, mesure des résultats, sondages auprès des parties
                  prenantes, calcul du retour social sur investissement (SROI) et reddition de comptes aux
                  bailleurs de fonds.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : un tableau de bord d’impact qu’une entreprise sociale partage avec
                  ses bailleurs de fonds
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Gestion des donateurs et des bénévoles</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Traitement des dons, dons récurrents, reçus fiscaux, horaires des bénévoles, suivi des
                  heures et communications pour les organismes communautaires.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : un seul CRM pour les bénévoles et les donateurs d’un centre
                  communautaire
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Systèmes de gestion des subventions</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Suivi des occasions de subvention, processus de demande, gestion budgétaire, rapports
                  d’étape et conformité aux exigences de plusieurs bailleurs de fonds, pour les OBNL.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : les échéances et les rapports de subvention suivis au même endroit
                </p>
              </div>
            </div>
          </div>
        </Section>

        <ServiceDetails {...serviceDetails} />

        <Section background="white" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Conçu pour la gouvernance démocratique</h2>
            <div className="mb-6">
              <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Des outils qui suivent les principes coopératifs</h3>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                En tant que coopérative de solidarité, nous concevons une technologie qui respecte les sept
                principes coopératifs et soutient la prise de décision démocratique :
              </p>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Pouvoir démocratique exercé par les membres :</strong> systèmes de vote, processus de proposition, outils de consensus</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Participation économique des membres :</strong> suivi des ristournes, outils de calcul de la répartition des excédents</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Éducation et formation :</strong> accueil des membres, gestion des connaissances, suivi des formations</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Coopération entre les coopératives :</strong> plateformes et réseaux intercoopératifs</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Engagement envers la communauté :</strong> suivi d’impact et outils de mobilisation des parties prenantes</span>
              </li>
            </ul>
          </div>
        </Section>

        <ProcessSection steps={processSteps} />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Formules de collaboration</h2>
            <div>
              <div className="mb-6">
                <div className="mb-1 font-display text-2xl text-[var(--ink)]">Aucun prix minimum</div>
                <div className="text-gray-600">Selon vos besoins et ce que vous pouvez dépenser.</div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  Un gros projet peut se diviser en engagements plus petits. Nous n’avons aucune
                  subvention à offrir en ce moment. Si un programme externe semble convenir à votre
                  projet, nous vous l’indiquerons.
                </p>
                <p>
                  <strong>Les projets du secteur social que nous pouvons entreprendre.</strong> Portails des
                  membres, systèmes de gestion de coopératives, plateformes de mesure d’impact, CRM pour les
                  donateurs et les bénévoles, et outils de mobilisation de la communauté.
                </p>
                <p className="text-[0.95rem] text-[var(--ink-muted)] pt-4 border-t border-gray-200">
                  <strong>Des paiements adaptés à votre année.</strong> Nous pouvons établir les modalités de
                  paiement en fonction des cycles de revenus provenant de subventions. Prenez rendez-vous
                  pour en discuter.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <FaqAccordion
          title="Questions fréquentes"
          description="La gouvernance, la mesure d’impact, les coûts et les outils que vous utilisez déjà."
          faqs={NON_PROFITS_FAQS}
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Bâti par une coopérative</h2>
            <p className="lead-text mb-8">
              Vinerals Technologies est une coopérative de solidarité. Elle appartient à ses travailleurs et
              à sa communauté, et sa gouvernance est démocratique. Retenir nos services soutient donc aussi
              le mouvement coopératif.
            </p>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
