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
  '/industries/sustainability',
  'Logiciels de suivi du carbone et rapports ESG à Montréal',
  'Suivi du carbone, rapports ESG, économie circulaire et surveillance de l’énergie renouvelable pour les entreprises et les organisations du Québec et du Canada.'
);

const SUSTAINABILITY_FAQS = [
  {
    question: 'Qu’est-ce que le suivi de l’empreinte carbone, et comment fonctionne-t-il?',
    answer: 'Le suivi de l’empreinte carbone mesure les émissions de gaz à effet de serre (GES) de vos activités, y compris les émissions directes (portée 1), la consommation d’énergie (portée 2) et les activités de la chaîne d’approvisionnement (portée 3). Nous pouvons bâtir un logiciel qui recueille les données des factures de services publics, du suivi de la flotte et des fournisseurs, puis calcule les émissions selon des méthodes reconnues comme le GHG Protocol (Protocole des GES).',
  },
  {
    question: 'Pouvez-vous aider à produire des rapports ESG pour les investisseurs et les parties prenantes?',
    answer: 'Oui. Nous pouvons bâtir des tableaux de bord qui suivent des indicateurs environnementaux, sociaux et de gouvernance selon des cadres comme GRI, SASB et TCFD. Ils peuvent produire des rapports pour les investisseurs, des rapports annuels de développement durable et des déclarations au CDP, en indiquant d’où vient chaque chiffre.',
  },
  {
    question: 'Travaillez-vous avec de petites entreprises ou seulement avec de grandes sociétés?',
    answer: 'Nous pouvons travailler avec des organisations de toutes tailles. Nous n’avons pas de prix minimum, et un gros projet peut se diviser en engagements plus petits. Nous n’avons aucune subvention à offrir en ce moment. Si un programme externe semble convenir à votre projet, nous vous l’indiquerons.',
  },
  {
    question: 'Comment les plateformes d’économie circulaire réduisent-elles les déchets?',
    answer: 'Les plateformes d’économie circulaire suivent les flux de matières, repèrent les occasions de réemploi, mettent les flux de déchets en lien avec les utilisateurs qui ont besoin de ces matières et mesurent l’effet de la réduction des déchets. Le but est de garder en usage des matières qui seraient autrement jetées.',
  },
  {
    question: 'Pouvez-vous intégrer des systèmes d’énergie renouvelable et des capteurs IdO?',
    answer: 'Oui. Nous pouvons intégrer des systèmes de surveillance solaire, des compteurs intelligents, des capteurs environnementaux et des systèmes de gestion de bâtiments pour suivre en temps réel la production et la consommation d’énergie, les émissions et les conditions environnementales.',
  },
];

export default function FrenchSustainabilityPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
    { name: 'Secteurs', url: 'https://vineralstechnologies.com/fr/industries' },
    { name: 'Développement durable et technologies propres', url: 'https://vineralstechnologies.com/fr/industries/sustainability' },
  ]);
  const faqSchema = createFAQSchema(SUSTAINABILITY_FAQS);
  const serviceDetails = {
    whatWeOffer: {
      title: 'Ce que nous pouvons bâtir',
      items: [
        'Suivi de l’empreinte carbone et rapports',
        'Tableaux de bord ESG (environnement, société, gouvernance)',
        'Plateformes d’économie circulaire et de réduction des déchets',
        'Mesure de l’impact environnemental',
        'Surveillance de l’énergie renouvelable',
        'Automatisation des rapports de développement durable',
      ],
    },
    technologies: {
      title: 'Technologies',
      items: [
        'Intégration de capteurs IdO (énergie, déchets, émissions)',
        'Données géospatiales et cartographie',
        'Intégrations par API (données des services publics, bases de données d’émissions)',
        'Tableaux de bord de surveillance en temps réel',
        'Apprentissage automatique pour les prévisions',
        'Normes de déclaration du GHG Protocol et du CDP',
      ],
    },
    deliverables: {
      title: 'Ce que vous recevez',
      items: [
        'Collecte de données automatisée',
        'Tableaux de bord de développement durable en temps réel',
        'Rapports ESG pour les parties prenantes',
        'Piste d’audit de la comptabilité carbone',
        'Pages d’impact destinées au public',
        'Intégration aux systèmes existants',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Indicateurs et exigences',
      subtitle: 'Semaine 1',
      description: 'Nous dressons la liste de vos principaux indicateurs environnementaux, de vos sources de données et de vos exigences de déclaration (GRI, CDP, TCFD, B Corp).',
    },
    {
      number: 2,
      title: 'Architecture des données',
      subtitle: 'Semaines 2 et 3',
      description: 'Nous planifions comment les données de vos activités, de votre chaîne d’approvisionnement et de tiers seront recueillies, vérifiées et regroupées.',
    },
    {
      number: 3,
      title: 'Développement des tableaux de bord',
      subtitle: 'Semaines 4 à 8',
      description: 'Nous réalisons des tableaux de bord en temps réel pour vos équipes, et des rapports pour les personnes de l’extérieur de l’entreprise.',
    },
    {
      number: 4,
      title: 'Poursuivre l’amélioration',
      subtitle: 'En continu',
      description: 'Des rapports automatisés, la détection des anomalies et le suivi des objectifs vous permettent d’agir sur les chiffres pendant l’année, avant le rapport annuel.',
    },
  ] as const;

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Des logiciels pour mesurer, réduire et déclarer votre empreinte"
          description="Suivi du carbone, rapports ESG et mesure de l’impact environnemental, dans un système adapté à votre entreprise."
          image="/sector-sustainability.jpg"
          imageAlt="Travailleur casqué en train d’installer un champ de panneaux solaires"
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Le problème des données de développement durable</h2>
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
                Les organisations s’engagent à atteindre des cibles de carboneutralité, puis peinent à
                mesurer leur empreinte. Les données sont dispersées entre des chiffriers, des factures de services
                publics et des estimations de fournisseurs, et le rapport annuel demande des mois de
                travail manuel.
              </p>
              <p className="leading-relaxed">
                Les investisseurs, les clients et les organismes de réglementation veulent des données ESG
                qu’ils peuvent vérifier. Les logiciels de développement durable existants sont soit trop
                chers (plus de 50 000 $ par année), soit trop génériques pour correspondre au
                fonctionnement de vos activités.
              </p>
              <p className="leading-relaxed">
                Nous pouvons bâtir un système autour de vos activités, que vous soyez un fabricant qui suit
                ses émissions de portées 1, 2 et 3, un parc immobilier qui surveille l’énergie de ses
                bâtiments ou un détaillant qui mesure l’impact de sa chaîne d’approvisionnement.
              </p>
            </div>
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="max-w-5xl">
            <h2 className="section-headline mb-8">Là où un logiciel de développement durable est utile</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Suivi de l’empreinte carbone</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Comptabilité carbone automatisée des émissions de portées 1, 2 et 3, avec importation des
                  données énergétiques, facteurs d’émission des fournisseurs et calculs conçus pour
                  répondre aux exigences du GHG Protocol.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : la comptabilité carbone d’un fabricant
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Tableaux de bord pour les rapports ESG</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Collecte centralisée des données ESG et rapports alignés sur les normes GRI, SASB, TCFD ou
                  B Corp, pour les investisseurs et les parties prenantes.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : les données ESG d’une entreprise B Corp réunies au même endroit
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Plateformes d’économie circulaire</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Suivi des flux de matières, mesure des déchets détournés de l’élimination, gestion du
                  cycle de vie des produits et marchés en ligne pour le réemploi et le recyclage.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : le suivi du cycle de vie d’appareils électroniques remis à neuf
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Surveillance de l’énergie renouvelable</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Surveillance en temps réel de la production solaire et éolienne, optimisation du stockage
                  d’énergie, intégration au réseau électrique et suivi des certificats d’énergie
                  renouvelable (CER).
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : la surveillance d’un parc solaire communautaire
                </p>
              </div>
            </div>
          </div>
        </Section>

        <ServiceDetails {...serviceDetails} />

        <Section background="white" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Normes et cadres que nous pouvons prendre en compte</h2>
            <div className="mb-6">
              <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Normes de déclaration</h3>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                Nous pouvons bâtir des systèmes alignés sur :
              </p>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>GHG Protocol :</strong> méthode de comptabilité carbone pour les portées 1, 2 et 3</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Normes GRI :</strong> rapports de développement durable de la Global Reporting Initiative</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>CDP :</strong> déclarations sur la plateforme de divulgation consacrée au climat, à l’eau et aux forêts</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>TCFD :</strong> Groupe de travail sur l’information financière relative aux changements climatiques</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>B Corp :</strong> suivi du questionnaire B Impact Assessment et collecte des preuves</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>SASB :</strong> cadre d’importance relative du Sustainability Accounting Standards Board</span>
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
                  <strong>Les projets de développement durable que nous pouvons entreprendre.</strong>{' '}
                  Tableaux de bord de suivi du carbone, plateformes de rapports ESG, systèmes d’économie
                  circulaire et outils de conformité environnementale.
                </p>
                <p className="text-[0.95rem] text-[var(--ink-muted)] pt-4 border-t border-gray-200">
                  Prenez rendez-vous. Nous répondons dans les 24 heures, et la première conversation est
                  sans frais.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <FaqAccordion
          title="Questions fréquentes"
          description="Le suivi du carbone, les rapports ESG, l’économie circulaire et les données énergétiques."
          faqs={SUSTAINABILITY_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}
