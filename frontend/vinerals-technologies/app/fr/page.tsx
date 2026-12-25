import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import ProblemSolution from '@/components/sections/ProblemSolution';
import Services from '@/components/sections/Services';
import IndustriesGrid from '@/components/sections/IndustriesGrid';
import ProjectsGrid from '@/components/sections/ProjectsGrid';
import BlueprintPromo from '@/components/sections/BlueprintPromo';
import WhyUs from '@/components/sections/WhyUs';
import StructuredData, { organizationSchema, localBusinessSchema } from '@/components/shared/StructuredData';
import { getFeaturedProjects } from '@/content/projects';
import { PROJECT_TEXT_FR } from '@/content/fr/data';
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/',
  'Logiciels faits à la main pour les PME',
  'Coopérative montréalaise qui conçoit à la main des logiciels sur mesure et des solutions d’IA pour les PME. Travail d’expérience, code à vous une fois payé, conseils honnêtes.'
);

const homeProjects = getFeaturedProjects()
  .slice(0, 2)
  .map((project) => ({ ...project, ...PROJECT_TEXT_FR[project.slug] }));

export default function FrenchHome() {
  return (
    <>
      <StructuredData data={organizationSchema} />
      <StructuredData data={localBusinessSchema} />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <ProblemSolution />
        <Services />
        <IndustriesGrid />
        <ProjectsGrid
          eyebrow="Avant Vinerals · McGill"
          title={
            <>
              Vinerals est jeune.
              <br />
              <em>Le savoir-faire, lui, ne l’est pas.</em>
            </>
          }
          description="Deux plateformes conçues et développées par notre directeur de la technologie, Emmanuel Amankrah Kwofie, au SASEL Lab de McGill. Ce sont des travaux de recherche antérieurs, et non des projets clients de Vinerals."
          projects={homeProjects}
          moreLink={{ label: 'Voir toutes les plateformes (en anglais)', href: '/work' }}
        />
        <BlueprintPromo />
        <WhyUs />
      </main>
      <Footer />
    </>
  );
}
