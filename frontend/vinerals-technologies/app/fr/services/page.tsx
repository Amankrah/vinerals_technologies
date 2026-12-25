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
  'Logiciels sur mesure, IA, applications mobiles et systèmes de données faits à la main à Montréal. Une équipe d’expérience pour les PME, à des conditions prévisibles.'
);

const SERVICE_FAQS = [
  {
    question: 'Combien de temps dure un projet typique?',
    answer:
      'Tout dépend de la portée. Une application Web ciblée prend généralement de 4 à 8 semaines. Un système plus lourd demande de 3 à 6 mois. Vous sortez de la découverte avec un véritable échéancier, pas une estimation au hasard.',
  },
  {
    question: 'Travaillez-vous avec des clients à l’extérieur de Montréal?',
    answer:
      'Oui. Nous sommes à Montréal et pouvons travailler avec des clients partout au Canada et ailleurs. La collaboration à distance fait partie de nos habitudes, et nous avons les façons de faire qui la rendent efficace.',
  },
  {
    question: 'Quelles technologies utilisez-vous?',
    answer:
      'Des outils modernes que nous connaissons bien : React, Next.js, Node.js, Python, PostgreSQL et les grands services infonuagiques (AWS, GCP, Vercel). Nous choisissons l’outil pour le travail, pas pour notre CV.',
  },
  {
    question: 'Le code que vous écrivez m’appartiendra-t-il?',
    answer:
      'Oui. Une fois un livrable payé, le code, la conception et la propriété intellectuelle que nous avons produits pour ce livrable vous appartiennent, avec le code source complet, la documentation et le transfert. Si nous utilisons des outils ou des bibliothèques que nous avions déjà, nous en restons propriétaires et vous accordons une licence dans le cadre de votre système.',
  },
  {
    question: 'Y a-t-il une taille minimale de projet?',
    answer:
      'Non. Les petits projets sont les bienvenus, et un gros projet peut se diviser en engagements plus petits. Dites-nous la portée et ce que vous pouvez dépenser, et nous vous dirons franchement ce qui est possible.',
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
          badge="Nos services"
          title="Des logiciels sur lesquels compter."
          highlightedWord="sur lesquels compter."
          description="Logiciels sur mesure, IA, applications mobiles et systèmes de données. Des gens d’expérience, une portée claire et un code qui vous appartient une fois payé."
          image="/service-software.jpg"
          imageAlt="Mains tapant sur un ordinateur portable posé sur un établi en bois"
        />
        <ServicesGrid />
        <ProcessSection
          description="Quatre étapes, de la première conversation à la remise des clés. Vous restez au courant sans crouler sous les suivis."
          steps={PROCESS_STEPS_FR}
        />
        <PricingSection
          title="Formules de collaboration"
          description="Trois façons de travailler, selon votre étape et votre façon d’acheter. Aucun prix minimum."
          tiers={ENGAGEMENT_MODELS_FR}
        />
        <FaqAccordion
          title="Les questions qui reviennent."
          description="Celles que l’on se pose avant une première rencontre, avec nos réponses."
          faqs={SERVICE_FAQS}
        />
      </main>
      <Footer />
    </>
  );
}
