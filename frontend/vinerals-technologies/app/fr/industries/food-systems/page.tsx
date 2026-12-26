import type { Metadata } from 'next';
import Link from 'next/link';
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
  '/industries/food-systems',
  'Logiciels agroalimentaires et traçabilité à Montréal',
  'Traçabilité, gestion agricole, salubrité des aliments et plateformes nutritionnelles pour les agriculteurs, les transformateurs et les distributeurs du Canada.'
);

const FOOD_SYSTEMS_FAQS = [
  {
    question: 'Qu’est-ce que la traçabilité de la chaîne d’approvisionnement, et pourquoi est-elle importante?',
    answer: 'La traçabilité de la chaîne d’approvisionnement permet de suivre les produits alimentaires de la ferme à la table, en consignant chaque étape de la production, de la transformation et de la distribution. Elle vous aide à respecter les règles de salubrité, à répondre aux questions des acheteurs et à retrouver vite les lots touchés en cas de contamination ou de rappel.',
  },
  {
    question: 'Vos logiciels peuvent-ils aider à la conformité en salubrité des aliments?',
    answer: 'Oui. Nous pouvons bâtir des systèmes qui vous aident à répondre aux exigences de l’Agence canadienne d’inspection des aliments (ACIA), aux protocoles HACCP et à la réglementation provinciale sur la salubrité des aliments. Il peut s’agir d’automatiser les documents de conformité, la surveillance des températures et les pistes d’audit.',
  },
  {
    question: 'Travaillez-vous avec de petites fermes ou seulement avec de grands transformateurs alimentaires?',
    answer: 'Nous pouvons travailler avec des organisations du système alimentaire de toutes tailles, des fermes individuelles et des coopératives d’agriculteurs aux transformateurs et aux distributeurs alimentaires. Nous n’avons pas de prix minimum, et un gros projet peut se diviser en engagements plus petits. Nous n’avons aucune subvention à offrir en ce moment. Si un programme externe semble convenir à votre projet, nous vous l’indiquerons.',
  },
  {
    question: 'Pouvez-vous intégrer des capteurs IdO pour surveiller la température et l’humidité?',
    answer: 'Oui. Nous pouvons raccorder des capteurs de l’Internet des objets (IdO) qui suivent en temps réel les conditions d’entreposage, envoyer une alerte quand une lecture sort des limites et conserver les registres pour les audits de salubrité des aliments. C’est surtout utile pour l’entreposage au froid et le transport réfrigéré.',
  },
  {
    question: 'Comment soutenez-vous les pratiques d’agriculture durable?',
    answer: 'Nous pouvons bâtir un logiciel qui suit l’eau, l’énergie et les intrants, réduit le gaspillage alimentaire par une meilleure gestion des stocks, permet aux fermes de vendre directement aux consommateurs et recueille les données que demandent les rapports de développement durable et les certifications.',
  },
];

export default function FrenchFoodSystemsPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
    { name: 'Secteurs', url: 'https://vineralstechnologies.com/fr/industries' },
    { name: 'Agroalimentaire', url: 'https://vineralstechnologies.com/fr/industries/food-systems' },
  ]);
  const faqSchema = createFAQSchema(FOOD_SYSTEMS_FAQS);
  const serviceDetails = {
    whatWeOffer: {
      title: 'Ce que nous pouvons bâtir',
      items: [
        'Plateformes de traçabilité de la chaîne d’approvisionnement',
        'Systèmes de gestion agricole',
        'Plateformes de nutrition et de recettes',
        'Outils de conformité en salubrité des aliments',
        'Systèmes d’inventaire et de commande',
        'Marchés en ligne pour agriculteurs',
      ],
    },
    technologies: {
      title: 'Technologies',
      items: [
        'Intégration de capteurs IdO (température, humidité)',
        'Chaîne de blocs pour la traçabilité (facultatif)',
        'Cartographie SIG et données géospatiales',
        'Conception pensée d’abord pour le mobile, pour le travail sur le terrain',
        'Lecture de codes à barres et de codes QR',
        'Intégrations par API (distributeurs, détaillants)',
      ],
    },
    deliverables: {
      title: 'Ce que vous recevez',
      items: [
        'Tableaux de bord de suivi en temps réel',
        'Applications mobiles pour le terrain',
        'Rapports de conformité',
        'Exportation des données pour les audits',
        'Formation des agriculteurs et des fournisseurs',
        'Intégration aux systèmes existants',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Cartographie de la chaîne d’approvisionnement',
      subtitle: 'Semaines 1 et 2',
      description: 'Nous cartographions votre chaîne d’approvisionnement actuelle, de la ferme à la table, et notons où il manque des données et ce que vous devez pouvoir retracer.',
    },
    {
      number: 2,
      title: 'Conception du système',
      subtitle: 'Semaine 3',
      description: 'Nous concevons des modèles de données pour les cultures, les lots, les fournisseurs et la logistique qui correspondent à votre façon de travailler.',
    },
    {
      number: 3,
      title: 'Essais sur le terrain',
      subtitle: 'Semaines 4 à 6',
      description: 'Nous menons un projet pilote avec une partie de vos agriculteurs ou de vos fournisseurs pour voir si le logiciel est utilisable sur le terrain.',
    },
    {
      number: 4,
      title: 'Déploiement et soutien',
      subtitle: 'En continu',
      description: 'Nous déployons le système dans tout le réseau et soutenons les agriculteurs, les distributeurs et les clients qui l’utilisent.',
    },
  ] as const;

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Des logiciels pour l’agriculture et l’alimentation, de la ferme à la table"
          description="Des outils de traçabilité et de chaîne d’approvisionnement que les petits producteurs peuvent utiliser aussi bien que les grands."
          image="/sector-food.jpg"
          imageAlt="Ligne de production alimentaire avec de l’équipement de remplissage et un schéma du procédé"
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Le problème des systèmes alimentaires</h2>
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
                L’industrie alimentaire fonctionne encore avec des chiffriers, des appels téléphoniques
                et des factures papier. Quand un problème de salubrité survient, remonter à la source des
                produits peut prendre des jours ou des semaines. Les petits agriculteurs n’ont pas les
                systèmes qu’il faut pour rivaliser avec l’agriculture industrielle, ni sur le prix ni
                sur la confiance.
              </p>
              <p className="leading-relaxed">
                Notre équipe a bâti des plateformes sur les systèmes alimentaires au SASEL Lab de McGill,
                et l’une des personnes qui ont fondé Vinerals a dirigé une entreprise de transformation
                alimentaire au Ghana. Nous concevons en tenant compte des saisons, des denrées périssables et des
                nombreuses composantes changeantes d’une chaîne d’approvisionnement agricole.
              </p>
              <p className="leading-relaxed">
                Nous pensons que la technologie devrait aider les petits producteurs alimentaires autant
                qu’elle aide les grandes entreprises agroalimentaires.
              </p>
            </div>
          </div>
        </Section>

        <Section background="white" paddingY="lg">
          <div className="max-w-5xl">
            <h2 className="section-headline mb-8">Là où un logiciel agroalimentaire est utile</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Traçabilité de la chaîne d’approvisionnement</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Suivre les produits de la ferme au consommateur grâce aux codes de lot, aux données
                  d’origine, aux registres de manutention et à la gestion des rappels, pour la conformité
                  en salubrité des aliments.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : le suivi des lots pour une coopérative maraîchère régionale
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Logiciels de gestion agricole</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Planification des cultures, calendriers de semis, suivi des récoltes, gestion de la
                  main-d’œuvre et collecte de données au champ pour les petites et moyennes fermes.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : une planification commune pour un programme d’agriculture
                  soutenue par la communauté (ASC) qui réunit plusieurs fermes
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Marchés en ligne pour agriculteurs</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Commandes en ligne pour les acheteurs en gros, vente directe aux consommateurs,
                  traitement des paiements et coordination logistique pour les réseaux alimentaires locaux.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : la commande en ligne pour un pôle alimentaire régional
                </p>
              </div>

              <div className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Plateformes de nutrition et de recettes</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Bases de données de recettes, analyse nutritionnelle, planification des repas, suivi des
                  allergènes et approvisionnement en ingrédients pour les producteurs alimentaires et les
                  établissements.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Pourrait ressembler à : le suivi nutritionnel pour des cafétérias scolaires
                </p>
              </div>
            </div>
          </div>
        </Section>

        <ServiceDetails {...serviceDetails} />

        <Section background="white" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Salubrité des aliments et conformité</h2>
            <div className="mb-6">
              <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">HACCP, BPA et certification biologique</h3>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                Les systèmes que nous bâtissons peuvent vous aider pour :
              </p>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>La conformité HACCP :</strong> suivi des points critiques à maîtriser, registres de température, mesures correctives</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>La certification biologique :</strong> suivi des intrants, gestion des zones tampons, documentation de la piste d’audit</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Les BPA (bonnes pratiques agricoles) :</strong> hygiène des travailleurs, analyse de l’eau, protocoles de récolte</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>La gestion des rappels :</strong> localisation rapide des produits, isolement des lots, avis aux clients</span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Le suivi des allergènes :</strong> provenance des ingrédients, risque de contamination croisée, conformité de l’étiquetage</span>
              </li>
            </ul>
          </div>
        </Section>

        <ProcessSection steps={processSteps} />

        <Section background="white" paddingY="lg">
          <div className="max-w-4xl">
            <div className="border border-gray-400/45 bg-[var(--cream)] p-8 md:p-12">
              <h3 className="mb-6 font-display text-3xl leading-tight text-[var(--ink)] md:text-[2.25rem]">
                Cahier, notre produit pour les transformateurs alimentaires
              </h3>
              <p className="mb-4 leading-relaxed text-[var(--ink-muted)]">
                Pour les transformateurs qui vendent dans d’autres pays ou d’autres provinces sans équipe
                de conformité commerciale. Une seule carte de vos fournisseurs, de vos lots, de vos
                produits et de vos clients, comparée aux changements touchant les droits de douane, les
                marchés et les règles, avec des registres FSMA 204 et RSAC que vous pouvez exporter.
              </p>
              <p className="mb-8 leading-relaxed text-[var(--ink-muted)]">
                Le produit est encore en développement. Vous pouvez essayer le prototype, qui repose sur
                une fromagerie fictive, et nous cherchons nos premiers clients.
              </p>
              <Link
                href="/fr/blueprints/cahier"
                className="inline-flex items-center gap-2 text-[0.95rem] text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 transition-colors hover:text-secondary-600"
              >
                <span className="underline decoration-[var(--ink-hairline)] underline-offset-4">Voir ce que fait Cahier</span>
              </Link>
            </div>
          </div>
        </Section>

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
                  <strong>Les projets agroalimentaires que nous pouvons entreprendre.</strong> Systèmes de
                  traçabilité, plateformes de gestion agricole, marchés en ligne régionaux et outils de
                  coordination de la chaîne d’approvisionnement. Nous définissons la portée de chacun avec
                  les producteurs qui l’utiliseront.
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
          description="La traçabilité, la salubrité des aliments, les capteurs et les petites fermes."
          faqs={FOOD_SYSTEMS_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}
