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
  'Coopérative montréalaise qui conçoit à la main des logiciels sur mesure et des solutions d’IA pour les PME. Le code vous appartient une fois payé.'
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
        <ProjectsGrid
          title="Deux plateformes bâties avant Vinerals"
          description="Emmanuel Amankrah Kwofie, à la direction de la technologie chez Vinerals, a conçu et développé ces deux plateformes au SASEL Lab de McGill. Ce sont des travaux de recherche antérieurs, et non des projets clients de Vinerals. Leurs fiches sont en anglais."
          projects={homeProjects}
          moreLink={{ label: 'Voir les sept plateformes de McGill (en anglais)', href: '/work' }}
        />
        <BlueprintPromo />
        <IndustriesGrid />
        <WhyUs />
      </main>
      <Footer />
    </>
  );
}
