import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CapabilitiesSection from '@/components/sections/CapabilitiesSection';
import ProcessSection from '@/components/sections/ProcessSection';
import ProjectsGrid from '@/components/sections/ProjectsGrid';
import ServiceHero from '@/components/sections/ServiceHero';
import WorkExperience from '@/components/sections/WorkExperience';
import { PROCESS_STEPS_FR } from '@/content/fr/data';
import { OWN_PROJECTS_FR, RESEARCH_PROJECTS_FR } from '@/content/fr/projects';
import { CAHIER_PROTOTYPE_URL } from '@/lib/constants';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/work',
  'Nos travaux',
  'Les projets de Vinerals : Morphink, un jeu de mots quotidien, et Cahier, pour les transformateurs alimentaires. Et notre expérience de travail à McGill, dans des projets de recherche financés.'
);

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

export default function FrenchWorkPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Nos projets, Morphink et Cahier"
          description="Morphink est un jeu de mots auquel vous pouvez jouer dès maintenant. Cahier s’adresse aux transformateurs alimentaires et est encore en développement. Plus bas, vous trouverez notre travail antérieur à McGill, dans des projets de recherche financés sur les systèmes alimentaires."
          primaryCTA={{ label: 'Prendre rendez-vous', href: '/fr/contact' }}
          secondaryCTA={{ label: 'Voir les projets', href: '#projects' }}
        />

        <ProjectsGrid
          title="Les projets de Vinerals"
          description="Ce sont nos propres produits. Morphink est en service. Cahier a un prototype, qui utilise une fromagerie fictive, et nous cherchons ses premiers clients."
          projects={OWN_PROJECTS_FR}
          moreLink={{ label: 'Essayer le prototype de Cahier', href: CAHIER_PROTOTYPE_URL }}
        />

        <WorkExperience
          locale="fr"
          title="Expérience de travail à McGill"
          links={[
            { label: 'Technologies du SASEL Lab (en anglais)', href: 'https://www.sasellab.com/technologies' },
          ]}
          projects={RESEARCH_PROJECTS_FR}
        >
          <p>
            Avant Vinerals,{' '}
            <Link
              href="/fr/about/team"
              className="text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
            >
              notre équipe
            </Link>{' '}
            a travaillé à l’Université McGill dans des projets de recherche financés, à bâtir une
            infrastructure numérique durable pour les systèmes alimentaires.
          </p>
          <p>
            Nous avons conçu et développé ces sept plateformes au SASEL Lab, avec des universités,
            des instituts de recherche, des ministères et des entreprises du Canada, d’Europe et
            d’Afrique. Ce sont des travaux de recherche, et non des projets de Vinerals.
          </p>
        </WorkExperience>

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
