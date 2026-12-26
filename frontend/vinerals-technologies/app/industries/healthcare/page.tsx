'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import CTA from '@/components/sections/CTA';
import FaqAccordion from '@/components/sections/FaqAccordion';
import Section from '@/components/ui/Section';
import StructuredData, { createFAQSchema, createBreadcrumbSchema } from '@/components/shared/StructuredData';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

const HEALTHCARE_FAQS = [
  {
    question: 'How do you handle health privacy law, such as PHIPA and HIPAA?',
    answer: 'We design to the requirements that apply to you, such as Québec’s health information law, PHIPA in Ontario, and HIPAA in the US, and we document how. That can include encryption, role-based access, audit logging, and alerts for potential security incidents. We do not certify compliance. Some products used in Québec’s health network also need provincial certification before they are deployed, and we would check that with you first. Compliance also depends on how your organization runs the system, so have your legal or privacy adviser confirm the final position.',
  },
  {
    question: 'Can you integrate with existing EMR/EHR systems?',
    answer: 'We can connect to EMR/EHR systems that support standards such as FHIR and HL7. What is possible depends on the system and the access its vendor allows, so we check that with you before we quote.',
  },
  {
    question: 'Do you work with small clinics or only large healthcare organizations?',
    answer: 'We can work with healthcare organizations of all sizes, from independent clinics to multi-site healthcare networks. We set no minimum price and can phase larger work into smaller commitments. We have no subsidy to offer right now. If an outside programme looks like a fit for your project, we will point you to it.',
  },
  {
    question: 'Can you build a telehealth platform?',
    answer: 'It is work we can take on. We would map the visit with your clinicians first, then scope what you need, such as secure video or online booking. Software meant to help diagnose, triage, or monitor patients can count as a medical device in Canada, so we would settle that with you and a regulatory adviser first. If an existing telehealth product would serve you better, we will say so.',
  },
  {
    question: 'How do you ensure patient data security?',
    answer: 'We plan security with you at the start, based on the data involved and the rules that apply. Typical measures are encryption in transit and at rest, multi-factor authentication, role-based permissions, and access logs. No system is perfectly secure, so we also agree who monitors it and what happens if something goes wrong.',
  },
];

export default function HealthcarePage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: 'Home', url: 'https://vineralstechnologies.com' },
    { name: 'Industries', url: 'https://vineralstechnologies.com/industries' },
    { name: 'Healthcare', url: 'https://vineralstechnologies.com/industries/healthcare' },
  ]);
  const faqSchema = createFAQSchema(HEALTHCARE_FAQS);
  const serviceDetails = {
    whatWeOffer: {
      title: 'What we can build',
      items: [
        'Patient portals and management systems',
        'Telehealth and virtual care platforms',
        'Clinical workflow automation',
        'Health data analytics and reporting',
        'EMR/EHR integrations',
        'Appointment scheduling systems',
      ],
    },
    technologies: {
      title: 'Technologies',
      items: [
        'FHIR (Fast Healthcare Interoperability Resources)',
        'HL7 messaging standards',
        'Infrastructure designed for health privacy requirements',
        'Secure video conferencing (WebRTC)',
        'PostgreSQL with encryption at rest',
        'AWS HIPAA-eligible services',
      ],
    },
    deliverables: {
      title: 'What we can include',
      items: [
        'Source code and technical documentation',
        'Notes on how privacy requirements were addressed',
        'Data privacy controls',
        'User access management',
        'Staff training, scoped with you',
        'Support after launch, if you want it',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Requirements review',
      subtitle: 'Week 1',
      description: 'We go through your data handling, patient privacy needs, and the rules you work under (Québec’s health information law, PHIPA, HIPAA, or whichever apply to you), with your privacy adviser where you have one.',
    },
    {
      number: 2,
      title: 'Clinical workflow mapping',
      subtitle: 'Week 2',
      description: 'We spend time with your clinical staff to understand current workflows, pain points, and where software could help.',
    },
    {
      number: 3,
      title: 'Secure development',
      subtitle: 'Weeks 3-8',
      description: 'We build with security in mind throughout: encryption, access controls, audit logging, and testing along the way.',
    },
    {
      number: 4,
      title: 'Training and handoff',
      subtitle: 'Final week',
      description: 'Training for clinical and administrative staff, with documentation for the roles that need it.',
    },
  ] as const;

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Healthcare software shaped around patient care"
          description="We would build with the clinicians and patients who will use the software, and design around the privacy rules that apply to you from the start."
          image="/sector-healthcare.jpg"
          imageAlt="Clinic staff member showing a tablet to a visitor at a reception desk"
        />

        <Section background="gray" paddingY="lg">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">
              The healthcare software problem
            </motion.h2>
            <div className="space-y-4 text-gray-700">
              <motion.p variants={fadeInUp} className="leading-relaxed">
                Too much healthcare software feels like it was designed far from the clinic. Its interfaces slow clinicians down, its compliance features feel like a tick-box exercise, and it does not fit the workflows already in place.
              </motion.p>
              <motion.p variants={fadeInUp} className="leading-relaxed">
                We start with the people on the floor: how patients move through a visit, how clinical notes get written, and what patient privacy rules mean day to day. Design comes after that.
              </motion.p>
              <motion.p variants={fadeInUp} className="leading-relaxed">
                The aim is healthcare software that helps the people using it, as well as meeting the specification.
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
            className="max-w-5xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-8">
              Where healthcare software helps
            </motion.h2>
            <motion.div variants={staggerContainer} className="grid md:grid-cols-2 gap-6">
              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Patient portals</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Secure patient access to health records, test results, appointment booking,
                  and secure messaging with providers.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Could look like: a patient portal for a community clinic
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Telehealth platforms</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Video consultations, online booking, secure messages, and intake forms for
                  primary and specialty care.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Could look like: virtual care for a rural health network
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Clinical workflow tools</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Patient intake, referral management, and care coordination dashboards.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Could look like: one operations dashboard across several clinics
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Health data analytics</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Population health dashboards, clinical outcomes tracking, quality improvement
                  metrics, and public health reporting.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  Could look like: reporting that brings regional health data together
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
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">
              Privacy and security
            </motion.h2>
            <motion.div variants={fadeInUp} className="mb-6">
              <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">How we plan for privacy</h3>
              <p className="leading-relaxed text-[var(--ink-muted)]">
                We design to the requirements that
                apply to you, such as Québec’s health information law, PHIPA in Ontario, and HIPAA in
                the US, and we document how. We do not certify
                compliance, so your own adviser confirms the final position. Typical measures:
              </p>
            </motion.div>
            <motion.ul variants={staggerContainer} className="space-y-3 text-gray-700">
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Encryption:</strong> Data encrypted at rest and in transit</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Access Controls:</strong> Role-based permissions, multi-factor authentication, session management</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Audit Logging:</strong> Records of who viewed or changed patient information</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Data Retention:</strong> Configurable retention periods, set to the rules that apply to you</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Incident Alerts:</strong> Alerts for potential security incidents, so your team can respond</span>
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
            className="max-w-3xl"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6">Engagement models</motion.h2>
            <motion.div variants={fadeInUp}>
              <div className="mb-6">
                <div className="mb-1 font-display text-2xl text-[var(--ink)]">No minimum price</div>
                <div className="text-gray-600">Scoped to what you need and what you can spend.</div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  We can phase larger work into smaller commitments. We have no subsidy to offer right now. If an outside programme looks like a fit for your project, we will point you to it.
                </p>
                <p>
                  <strong>Healthcare projects we can take on.</strong> Patient portals, telehealth platforms, clinical workflow systems, EMR integrations. Privacy requirements are part of the scope from the start.
                </p>
                <p className="text-[0.95rem] text-[var(--ink-muted)] pt-4 border-t border-gray-200">
                  Documentation, security testing, and staff training are scoped with you and written into the quote. Book a consultation. We reply within 24 hours, and the first conversation has no fee.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </Section>

        <FaqAccordion
          title="Common questions"
          description="Privacy law, existing record systems, telehealth, and security."
          faqs={HEALTHCARE_FAQS}
        />

        <CTA />
      </main>
      <Footer />
    </>
  );
}
