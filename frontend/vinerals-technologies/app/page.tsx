import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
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

export const metadata: Metadata = { alternates: languageAlternates('en', '/') };

// An even number keeps the two-column grid square.
const homeProjects = getFeaturedProjects().slice(0, 2);

export default function Home() {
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
          eyebrow="Before Vinerals · McGill"
          title={
            <>
              Vinerals is young.
              <br />
              <em>The craft behind it is not.</em>
            </>
          }
          description="Two platforms our CTO, Emmanuel Amankrah Kwofie, designed and engineered at McGill’s SASEL Lab. They are earlier research work, not Vinerals client projects."
          projects={homeProjects}
          moreLink={{ label: 'See all the platforms', href: '/work' }}
        />
        <BlueprintPromo />
        <WhyUs />
      </main>
      <Footer />
    </>
  );
}
