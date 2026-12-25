import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServicesGrid from '@/components/sections/ServicesGrid';
import ProcessSection from '@/components/sections/ProcessSection';
import PricingSection from '@/components/sections/PricingSection';
import FaqAccordion from '@/components/sections/FaqAccordion';
import StructuredData, { createBreadcrumbSchema, createFAQSchema } from '@/components/shared/StructuredData';
import { ENGAGEMENT_MODELS_FR, PROCESS_STEPS_FR } from '@/content/fr/data';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/services',
  'Services de développement logiciel',
  'Logiciels sur mesure, IA, applications mobiles et systèmes de données faits à la main à Montréal. Une équipe d’expérience pour les PME. Le code vous appartient une fois payé.'
);

const SERVICE_FAQS = [
  {
    question: 'Combien de temps dure un projet typique?',
    answer:
      'Tout dépend de la portée. Une application Web ciblée prend généralement de 4 à 8 semaines. Un système plus lourd demande de 3 à 6 mois. Vous sortez de la découverte avec un échéancier.',
  },
  {
    question: 'Travaillez-vous avec des clients à l’extérieur de Montréal?',
    answer:
      'Oui. Nous sommes à Montréal et pouvons travailler avec des clients partout au Canada et ailleurs. La collaboration à distance fait partie de nos habitudes, et nous avons les façons de faire qui la rendent efficace.',
  },
  {
    question: 'Quelles technologies utilisez-vous?',
    answer:
      'Des outils modernes que nous connaissons bien : React, Next.js, Node.js, Python, PostgreSQL et les grands services infonuagiques (AWS, GCP, Vercel). Nous choisissons l’outil qui convient au travail.',
  },
  {
    question: 'Le code que vous écrivez m’appartiendra-t-il?',
    answer:
      'Oui. Une fois un livrable payé, le code, les maquettes et la propriété intellectuelle que nous avons produits pour ce livrable vous appartiennent. Nous vous remettons le code source complet et la documentation, et nous assurons la passation. Si nous utilisons des outils ou des bibliothèques que nous avions déjà, nous en restons propriétaires et vous accordons une licence dans le cadre de votre système.',
  },
  {
    question: 'Y a-t-il une taille minimale de projet?',
    answer:
      'Non. Les petits projets sont les bienvenus, et un gros projet peut se diviser en engagements plus petits. Dites-nous la portée et ce que vous pouvez dépenser, et nous vous dirons clairement ce qui est possible.',
  },
  {
    question: 'Offrez-vous un soutien continu?',
    answer:
      'Oui. Après le lancement, nous pouvons nous occuper des correctifs, des mises à jour et des nouvelles fonctions. Nous pouvons aussi former votre équipe pour qu’elle prenne le relais quand elle sera prête.',
  },
];

export default function FrenchServicesPage() {
  return (
    <>
      <StructuredData
        data={createBreadcrumbSchema([
          { name: 'Accueil', url: 'https://vineralstechnologies.com/fr' },
          { name: 'Services', url: 'https://vineralstechnologies.com/fr/services' },
        ])}
      />
      <StructuredData data={createFAQSchema(SERVICE_FAQS)} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Logiciels sur mesure, IA, applications mobiles et systèmes de données"
          description="Des développeurs d’expérience font le travail, et le code vous appartient une fois payé. Nous n’avons pas de prix minimum."
        />
        <ServicesGrid />
        <ProcessSection
          description="Quatre étapes, de la première conversation à la remise du logiciel. Vous voyez une démonstration fonctionnelle toutes les deux semaines."
          steps={PROCESS_STEPS_FR}
        />
        <PricingSection
          title="Formules de collaboration"
          description="Trois façons de travailler, selon votre stade de croissance et votre façon d’acheter. Nous n’avons pas de prix minimum."
          tiers={ENGAGEMENT_MODELS_FR}
        />
        <FaqAccordion
          title="Questions fréquentes"
          description="Échéanciers, technologies, propriété et soutien."
          faqs={SERVICE_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}
