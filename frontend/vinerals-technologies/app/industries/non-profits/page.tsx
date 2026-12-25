'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import IndustryHero from '@/components/sections/IndustryHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import CTA from '@/components/sections/CTA';
import Section from '@/components/ui/Section';
import StructuredData, { createFAQSchema, createBreadcrumbSchema } from '@/components/shared/StructuredData';
import { Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

const NON_PROFITS_FAQS = [
  {
    question: 'What makes technology for non-profits different from business software?',
    answer: 'Non-profit technology must balance limited budgets with high impact needs, support diverse stakeholder groups (donors, volunteers, beneficiaries, board members), measure social impact not just revenue, and often requires specialized features like grant reporting, donation management, and volunteer coordination.',
  },
  {
    question: 'Can you help cooperatives manage member ownership and governance?',
    answer: 'Yes. We build cooperative management systems that handle member directories, voting and decision-making processes, equity/ownership tracking, dividend calculations, governance documentation, and democratic participation tools designed specifically for cooperative organizational structures.',
  },
  {
    question: 'How do you measure and report social impact?',
    answer: 'We create impact measurement systems that track program outcomes, beneficiary data, social return on investment (SROI), and alignment with UN Sustainable Development Goals. Our dashboards help you report impact to funders, boards, and the public with compelling data visualization.',
  },
  {
    question: 'Do you offer discounted rates for non-profits?',
    answer: 'Our subsidised track is meant for non-profits, cooperatives, and social enterprises, but it is not automatic. Funding can sometimes cover part of a qualifying build. It depends on your organisation, the project, and which programmes are open at the time. We tell you within a week whether one realistically fits, or that none does.',
  },
  {
    question: 'Can you integrate with existing donor management and CRM systems?',
    answer: 'Absolutely. We integrate with popular non-profit platforms like Salesforce Non-Profit Cloud, Blackbaud, Canada Helps, and other donor management systems. We can also build custom donor portals, volunteer management tools, and impact tracking that complement your existing systems.',
  },
];

export default function NonProfitsPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Industries', url: 'https://vineralstechnologies.com/industries' },
    { name: 'Non-Profits & Social Enterprise', url: 'https://vineralstechnologies.com/industries/non-profits' },
  ]);
  const faqSchema = createFAQSchema(NON_PROFITS_FAQS);
  const serviceDetails = {
    whatWeOffer: {
      title: 'Social Sector Solutions',
      items: [
        'Cooperative management systems',
        'Impact measurement and reporting',
        'Donor and volunteer management',
        'Grant application and tracking',
        'Membership and governance platforms',
        'Community engagement tools',
      ],
    },
    technologies: {
      title: 'Non-Profit Tech Stack',
      items: [
        'Member portal and authentication',
        'Payment processing (donations, fees)',
        'CRM integration (Salesforce, HubSpot)',
        'Email automation and communications',
        'Voting and decision-making tools',
        'Impact data visualization',
      ],
    },
    deliverables: {
      title: 'What You Get',
      items: [
        'Member self-service portals',
        'Impact reporting dashboards',
        'Automated workflows',
        'Stakeholder communications',
        'Governance documentation',
        'Training for staff and volunteers',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Mission Alignment',
      subtitle: 'Week 1',
      description: 'We start by understanding your mission, governance structure, and how technology can amplify your impact.',
    },
    {
      number: 2,
      title: 'Stakeholder Co-Design',
      subtitle: 'Weeks 2-3',
      description: 'Involve staff, board members, volunteers, and beneficiaries in designing solutions that work for everyone.',
    },
    {
      number: 3,
      title: 'Phased Implementation',
      subtitle: 'Weeks 4-10',
      description: 'Build in stages to respect budget constraints and allow for learning and iteration.',
    },
    {
      number: 4,
      title: 'Capacity Building',
      subtitle: 'Final Phase',
      description: 'Train your team to manage and evolve the system, reducing long-term dependency on consultants.',
    },
  ] as const;

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main className="pt-16">
        <IndustryHero
          badge="Non-Profit & Social Enterprise"
          title="Software for mission-driven organisations."
          description="Built by a cooperative, for cooperatives. We understand governance, impact measurement, and how to build software that serves a community instead of a shareholder."
          icon={<Users className="w-16 h-16" />}
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6 text-center">
              The non-profit technology gap
            </motion.h2>
            <div className="space-y-4 text-gray-700">
              <motion.p variants={fadeInUp} className="leading-relaxed">
                Non-profits and social enterprises are expected to run with the efficiency of a for-profit
                company, with a fraction of the resources. Off-the-shelf software doesn’t fit cooperative
                governance. SaaS subscriptions quietly eat into the programme line.
              </motion.p>
              <motion.p variants={fadeInUp} className="leading-relaxed">
                We’re a solidarity cooperative ourselves. We know what it’s like to balance democratic
                decision-making with operational efficiency. Your software needs to serve the mission,
                not invent a new administrative burden.
              </motion.p>
              <motion.p variants={fadeInUp} className="leading-relaxed">
                <strong>We build tools that amplify your impact.</strong> Not software that ticks a box.
                And on terms that respect social sector realities.
              </motion.p>
            </div>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8 text-center">
              Where social sector software helps
            </motion.h2>
            <motion.div variants={staggerContainer} className="grid md:grid-cols-2 gap-6">
              <motion.div variants={fadeInUp} className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-3">Cooperative Management Systems</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Member portals, democratic voting, profit-sharing calculations, governance
                  documentation, and meeting management for worker and multi-stakeholder co-ops.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
                  Could look like: a member and voting portal for a worker co-op
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-3">Impact Measurement Tools</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Theory of change tracking, outcome measurement, stakeholder surveys,
                  social return on investment (SROI) calculations, and funder reporting.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
                  Could look like: an impact dashboard a social enterprise shares with funders
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-3">Donor & Volunteer Management</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Donation processing, recurring giving, tax receipts, volunteer scheduling,
                  hour tracking, and communications for community-based organizations.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
                  Could look like: one volunteer and donor CRM for a community centre
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-900 mb-3">Grant Management Systems</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Grant opportunity tracking, application workflows, budget management,
                  milestone reporting, and multi-funder compliance for non-profits.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
                  Could look like: grant deadlines and reports tracked in one place
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </Section>

        <ServiceDetails {...serviceDetails} />

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6 text-center">
              Built for Democratic Governance
            </motion.h2>
            <motion.div variants={fadeInUp} className="bg-accent-100 border-l-4 border-accent-600 rounded-lg p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-2">We Understand Co-op Principles</h3>
              <p className="text-sm text-gray-700">
                As a solidarity cooperative, we design technology that respects the seven
                cooperative principles and supports democratic decision-making:
              </p>
            </motion.div>
            <motion.ul variants={staggerContainer} className="space-y-3 text-gray-700">
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Democratic Member Control:</strong> Voting systems, proposal workflows, consensus tools</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Member Economic Participation:</strong> Patronage tracking, profit distribution calculators</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Education & Training:</strong> Member onboarding, knowledge management, training tracking</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Cooperation Among Cooperatives:</strong> Inter-cooperative platforms and networks</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Concern for Community:</strong> Impact tracking and stakeholder engagement tools</span>
              </motion.li>
            </motion.ul>
          </motion.div>
        </Section>

        <ProcessSection steps={processSteps} />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6 text-center">Engagement models</motion.h2>
            <motion.div variants={fadeInUp} className="bg-white rounded-xl p-8 shadow-md">
              <div className="mb-6">
                <div className="text-2xl font-bold text-primary-900 mb-2">Subsidised tracks available</div>
                <div className="text-gray-600">Mission-aligned funding for non-profits and social enterprises.</div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  We run several tracks depending on your stage and eligibility. Government programmes and impact funding can cover part of qualifying builds for non-profits, cooperatives, and social enterprises.
                </p>
                <p>
                  <strong>The social sector projects we see most often.</strong> Member portals, cooperative management systems, impact measurement platforms, donor and volunteer CRMs, and the kind of community engagement tools nobody else wants to build.
                </p>
                <p className="text-sm text-gray-600 pt-4 border-t border-gray-200">
                  <strong>Priority eligibility.</strong> Non-profits, certified cooperatives, and social enterprises get first call on our most subsidised tracks. We can also structure payment terms around the grant-funded revenue cycles you actually live with. Book a consultation to talk it through.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </Section>

        <Section background="white" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">
              Built by a cooperative, for cooperatives.
            </motion.h2>
            <motion.p variants={fadeInUp} className="lead-text mb-8">
              Vinerals Technologies is a solidarity cooperative. Worker-owned, democratically governed,
              and committed to the social economy. Hiring us is a small act of support for the cooperative
              movement, in addition to a software project.
            </motion.p>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-6 py-3 bg-primary-100 text-primary-700 rounded-lg">
              <Users className="w-5 h-5" />
              <span className="font-semibold">Member of the Quebec Cooperative Network</span>
            </motion.div>
          </motion.div>
        </Section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
