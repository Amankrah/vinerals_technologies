'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import IndustryHero from '@/components/sections/IndustryHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import CTA from '@/components/sections/CTA';
import Section from '@/components/ui/Section';
import StructuredData, { createFAQSchema, createBreadcrumbSchema } from '@/components/shared/StructuredData';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/hooks/useScrollAnimation';

const HEALTHCARE_FAQS = [
  {
    question: 'How do you handle health privacy law, such as PHIPA and HIPAA?',
    answer: 'We design to the requirements that apply to you, such as Québec’s health information law, PHIPA in Ontario, and HIPAA in the US, and we document how. That includes encryption at rest and in transit, role-based access controls, audit logging, and alerts for potential security incidents. Compliance also depends on how your organisation runs the system, so have your legal or privacy adviser confirm the final position.',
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
    answer: 'It is work we can take on. We would map the visit with your clinicians first, then scope what you need, such as secure video or remote monitoring. If an existing telehealth product would serve you better, we will say so.',
  },
  {
    question: 'How do you ensure patient data security?',
    answer: 'We implement multiple layers of security: TLS 1.3 and AES-256 encryption, multi-factor authentication, role-based permissions, complete audit trails, automated security monitoring, and regular security audits. Patient data security is our highest priority.',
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
      title: 'Healthcare Solutions',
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
      title: 'Healthcare Technologies',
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
      title: 'What You Get',
      items: [
        'Compliance documentation',
        'Security audit reports',
        'Data privacy controls',
        'User access management',
        'Clinical staff training',
        'Ongoing compliance support',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Compliance Assessment',
      subtitle: 'Week 1',
      description: 'We review your data handling requirements, patient privacy needs, and regulatory obligations (Québec’s health information law, PHIPA, HIPAA, or whichever apply to you).',
    },
    {
      number: 2,
      title: 'Clinical Workflow Mapping',
      subtitle: 'Week 2',
      description: 'We spend time with your clinical staff to understand current workflows, pain points, and how technology can improve patient care.',
    },
    {
      number: 3,
      title: 'Secure Development',
      subtitle: 'Weeks 3-8',
      description: 'Build with security-first architecture: encryption, access controls, audit logging, and regular security testing.',
    },
    {
      number: 4,
      title: 'Training & Handoff',
      subtitle: 'Final Week',
      description: 'Comprehensive training for clinical and administrative staff, with documentation tailored to different user roles.',
    },
  ] as const;

  return (
    <>
      <StructuredData data={breadcrumbSchema} />
      <StructuredData data={faqSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <IndustryHero
          badge="Healthcare Technology"
          title="Software that actually improves patient care."
          description="Healthcare technology clinicians want to use, and patients trust. Designed around the privacy rules that apply to you from the start, not bolted on at audit."
          icon={<Heart className="w-16 h-16" />}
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
              The healthcare software problem
            </motion.h2>
            <div className="space-y-4 text-gray-700">
              <motion.p variants={fadeInUp} className="leading-relaxed">
                Most healthcare software is written by people who’ve never set foot in a clinic.
                You can feel it. Clunky interfaces that slow down clinicians. Compliance features
                that feel like a tick-box exercise. Systems that don’t integrate with the workflows
                already running the floor.
              </motion.p>
              <motion.p variants={fadeInUp} className="leading-relaxed">
                We come at it differently. We start with the people on the floor: how patients move
                through a visit, how clinical notes get written, and what patient privacy rules look
                like in the actual day-to-day. Design comes after that.
              </motion.p>
              <motion.p variants={fadeInUp} className="leading-relaxed">
                <strong>We build healthcare software that solves real problems.</strong> Not
                software that meets a spec sheet and ignores the people using it.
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
              Where healthcare software helps
            </motion.h2>
            <motion.div variants={staggerContainer} className="grid md:grid-cols-2 gap-6">
              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="font-bold text-gray-900 mb-3">Patient Portals</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Secure patient access to health records, test results, appointment booking,
                  and secure messaging with providers.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
                  Could look like: a patient portal for a community clinic
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="font-bold text-gray-900 mb-3">Telehealth Platforms</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Video consultations, e-prescriptions, remote monitoring, and virtual triage
                  systems for primary and specialty care.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
                  Could look like: virtual care for a rural health network
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="font-bold text-gray-900 mb-3">Clinical Workflow Tools</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Automated patient intake, clinical decision support, referral management,
                  and care coordination dashboards.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
                  Could look like: one operations dashboard across several clinics
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="border-t border-gray-400/60 pt-6">
                <h3 className="font-bold text-gray-900 mb-3">Health Data Analytics</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Population health dashboards, clinical outcomes tracking, quality improvement
                  metrics, and public health reporting.
                </p>
                <p className="text-xs text-secondary-700 font-medium">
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
            className="max-w-3xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="section-headline mb-6 text-center">
              Compliance & Security
            </motion.h2>
            <motion.div variants={fadeInUp} className="bg-accent-100 border-l-4 border-accent-600 rounded-lg p-6 mb-6">
              <h3 className="font-bold text-gray-900 mb-2">Compliance, built in.</h3>
              <p className="text-sm text-gray-700">
                Compliance isn’t bolted on at audit. We design to the requirements that
                apply to you, such as Québec’s health information law, PHIPA in Ontario, and HIPAA in
                the US, and we document how. That includes:
              </p>
            </motion.div>
            <motion.ul variants={staggerContainer} className="space-y-3 text-gray-700">
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Encryption:</strong> Data encrypted at rest and in transit (TLS 1.3, AES-256)</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Access Controls:</strong> Role-based permissions, multi-factor authentication, session management</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Audit Logging:</strong> Complete audit trails of all PHI access and modifications</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Data Retention:</strong> Configurable retention periods, set to the rules that apply to you</span>
              </motion.li>
              <motion.li variants={fadeInUp} className="flex items-start">
                <span className="text-secondary-600 mr-3 mt-1">✓</span>
                <span><strong>Breach Notification:</strong> Automated alerting systems for potential security incidents</span>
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
                <div className="text-2xl font-bold text-primary-900 mb-2">No minimum price</div>
                <div className="text-gray-600">Scoped to what you need and what you can spend.</div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  We can phase larger work into smaller commitments. We have no subsidy to offer right now. If an outside programme looks like a fit for your project, we will point you to it.
                </p>
                <p>
                  <strong>Healthcare projects we can take on.</strong> Patient portals, telehealth platforms, clinical workflow systems, EMR integrations. Privacy requirements designed for from the start, not retrofitted.
                </p>
                <p className="text-sm text-gray-600 pt-4 border-t border-gray-200">
                  Every project includes compliance documentation, security audits, and staff training. Book a consultation. We reply within 24 hours, and the first conversation has no fee.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </Section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
