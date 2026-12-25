import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/sections/ServiceHero';
import ServiceDetails from '@/components/sections/ServiceDetails';
import ProcessSection from '@/components/sections/ProcessSection';
import CTA from '@/components/sections/CTA';
import Section from '@/components/ui/Section';
import StructuredData, { createServiceSchema } from '@/components/shared/StructuredData';

export const metadata: Metadata = {
  title: 'AI Integration for Small Business | Practical AI Solutions',
  description: 'Implement AI in your business without the hype. Automation, analytics, LLM integration, and machine learning for specific jobs, with results you can measure.',
  alternates: languageAlternates('en', '/services/ai-integration'),
};

export default function AIIntegrationPage() {
  const serviceDetails = {
    whatWeOffer: {
      title: 'Practical AI Applications',
      items: [
        'Document processing and data extraction',
        'Customer support chatbots with LLMs',
        'Predictive analytics and forecasting',
        'Content generation and summarization',
        'Workflow automation with AI decision-making',
        'Custom AI model development',
      ],
    },
    technologies: {
      title: 'AI Technologies',
      items: [
        'OpenAI GPT-4, Claude, Gemini',
        'LangChain, LlamaIndex',
        'TensorFlow, PyTorch',
        'Hugging Face models',
        'Vector databases (Pinecone, Weaviate)',
        'Fine-tuning and RAG systems',
      ],
    },
    deliverables: {
      title: 'What You Get',
      items: [
        'ROI-focused implementation',
        'Custom AI workflows',
        'API integrations',
        'Usage monitoring dashboard',
        'Cost optimization strategies',
        'Training and documentation',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Use case discovery',
      subtitle: 'What is worth doing',
      description: 'We find where AI can save time or money in your work, and we name the places where it will not.',
    },
    {
      number: 2,
      title: 'Proof of concept',
      subtitle: 'On your data',
      description: 'A small prototype on your own data before anyone commits to a full build.',
    },
    {
      number: 3,
      title: 'Implementation',
      subtitle: 'Production-ready',
      description: 'Error handling, fallbacks when the model fails, and a clear line of sight on API usage costs.',
    },
    {
      number: 4,
      title: 'Tuning',
      subtitle: 'Ongoing',
      description: 'We watch how the team uses it, trim waste, and improve it based on how it performs in production.',
    },
  ];

  const serviceSchema = createServiceSchema({
    name: 'AI & Machine Learning Integration',
    description: 'Practical AI solutions for business automation, analytics, and intelligent workflows. Implementations sized to the job, with results you can measure.',
  });

  return (
    <>
      <StructuredData data={serviceSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="AI integration for the jobs where it pays"
          description="We find the few jobs where a model saves you time or money, build those, and tell you when AI is the wrong tool."
          image="/service-ai.jpg"
          imageAlt="Notebook diagrams beside a laptop with soft abstract AI nodes"
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-5xl">
            <h2 className="section-headline mb-6">
              Jobs where AI usually pays back
            </h2>
            <p className="lead-text mb-10 max-w-[60ch]">
              We do not build AI for its own sake. Every project has to answer a plain question: will this save time, cut costs, or improve outcomes you can measure? If the answer is no, we say so upfront.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border-t border-[var(--ink-hairline)] pt-5">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Document processing</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-3">
                  Pull fields from invoices, contracts, and forms so nobody re-types them row by row. A person still checks the uncertain ones.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  The aim: hours back each week on intake work
                </p>
              </div>

              <div className="border-t border-[var(--ink-hairline)] pt-5">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Support triage</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-3">
                  Sort and draft replies for common questions, then hand off to a human when the answer is unclear or high-stakes.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  The aim: fewer repetitive tickets on the team&apos;s plate
                </p>
              </div>

              <div className="border-t border-[var(--ink-hairline)] pt-5">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">First drafts</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-3">
                  Product descriptions, email drafts, report summaries. The model starts; a person edits before anything ships.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  The aim: faster path from blank page to a usable draft
                </p>
              </div>

              <div className="border-t border-[var(--ink-hairline)] pt-5">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Forecasting and flags</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-3">
                  Demand signals, anomaly alerts, and patterns in data you already collect, when the history is clean enough to trust.
                </p>
                <p className="text-[0.95rem] text-secondary-700">
                  The aim: fewer surprises in inventory and planning
                </p>
              </div>
            </div>
          </div>
        </Section>

        <ServiceDetails {...serviceDetails} />
        <ProcessSection steps={processSteps} />

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Engagement models</h2>
            <div>
              <div className="mb-6">
                <div className="mb-1 font-display text-2xl text-[var(--ink)]">No minimum price</div>
                <div className="text-gray-600">Scoped to what you need and what you can spend.</div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  We can phase larger work into smaller commitments. We have no subsidy to offer right now. If an outside programme looks like a fit for your project, we will point you to it.
                </p>
                <p>
                  You can start with a small proof of concept on your data, then expand only if the results hold.
                </p>
                <p className="text-[0.95rem] text-[var(--ink-muted)]">
                  Model API usage (OpenAI, Anthropic, and the rest) is billed at usage and stays separate from project fees.
                </p>
                <p className="text-[0.95rem] text-[var(--ink-muted)] pt-4 border-t border-gray-200">
                  Book a consultation. We reply within 24 hours, and the first conversation has no fee.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
