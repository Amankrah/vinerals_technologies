import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ProjectsGrid from '@/components/sections/ProjectsGrid';
import WorkExperience from '@/components/sections/WorkExperience';
import CapabilitiesSection from '@/components/sections/CapabilitiesSection';
import ProcessSection from '@/components/sections/ProcessSection';
import CTA from '@/components/sections/CTA';
import { CAHIER_PROTOTYPE_URL, CAPABILITIES, PROCESS_STEPS } from '@/lib/constants';
import { ownProjects, researchProjects } from '@/content/projects';

export default function WorkPage() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Our projects, Morphink and Cahier"
          description="Morphink is a word game you can play today. Cahier is for food processors and is still in development. Below them is our earlier work at McGill, on research-funded projects in food systems."
          primaryCTA={{ label: 'Book a consultation', href: '/contact' }}
          secondaryCTA={{ label: 'See the projects', href: '#projects' }}
        />

        <ProjectsGrid
          title="Vinerals projects"
          description="Both are our own products. Morphink is live. Cahier has a prototype, which runs on a fictional cheese plant, and we are looking for its first clients."
          projects={ownProjects}
          moreLink={{ label: 'Try the Cahier prototype', href: CAHIER_PROTOTYPE_URL }}
        />

        <WorkExperience
          locale="en"
          title="Work experience at McGill"
          links={[
            { label: 'SASEL Lab technologies', href: 'https://www.sasellab.com/technologies' },
          ]}
          projects={researchProjects}
        >
          <p>
            Before Vinerals,{' '}
            <Link
              href="/about/team"
              className="text-primary-700 underline decoration-[var(--ink-hairline)] underline-offset-4 hover:text-secondary-600"
            >
              our team
            </Link>{' '}
            worked on research-funded projects at McGill University, building sustainable digital
            infrastructure for food systems.
          </p>
          <p>
            We designed and developed these seven platforms at the SASEL Lab, with universities,
            research institutes, government ministries, and industry across Canada, Europe, and
            Africa. They are research work, not Vinerals projects.
          </p>
        </WorkExperience>

        <CapabilitiesSection capabilities={CAPABILITIES} />
        <ProcessSection
          title="How we work"
          description="Four steps from first conversation to handover. You see a working demo every two weeks."
          steps={PROCESS_STEPS}
        />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
