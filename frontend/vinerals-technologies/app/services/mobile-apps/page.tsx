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
  title: 'Mobile App Development Montreal | iOS & Android',
  description: 'Cross-platform mobile applications for iOS and Android. React Native, Progressive Web Apps, and native development. Montreal-based mobile app developers.',
  alternates: languageAlternates('en', '/services/mobile-apps'),
};

const serviceSchema = createServiceSchema({
  name: 'Mobile Application Development',
  description: 'Cross-platform mobile applications for iOS and Android. React Native development and Progressive Web Apps for business needs.',
});

export default function MobileAppsPage() {
  const serviceDetails = {
    whatWeOffer: {
      title: 'Mobile Solutions',
      items: [
        'Cross-platform apps (iOS + Android)',
        'Progressive Web Apps (PWAs)',
        'Native iOS and Android development',
        'Mobile-first web applications',
        'App Store submission and support',
        'Backend API development',
      ],
    },
    technologies: {
      title: 'Mobile Technologies',
      items: [
        'React Native, Expo',
        'Flutter (Dart)',
        'Swift, SwiftUI (iOS)',
        'Kotlin (Android)',
        'Progressive Web App (PWA)',
        'Firebase, Supabase',
      ],
    },
    deliverables: {
      title: 'What You Get',
      items: [
        'Fully functional iOS and Android apps',
        'App Store and Play Store presence',
        'Push notification setup',
        'Offline functionality',
        'Analytics integration',
        'Maintenance and update support',
      ],
    },
  };

  const processSteps = [
    {
      number: 1,
      title: 'Platform strategy',
      subtitle: 'Clear choice',
      description: 'Cross-platform, native, or a PWA. We pick based on your users, timeline, and what the build can carry.',
    },
    {
      number: 2,
      title: 'Design & prototype',
      subtitle: 'On your phone',
      description: 'Mobile-first screens and interactive prototypes you can tap through before production code starts.',
    },
    {
      number: 3,
      title: 'Development',
      subtitle: 'Visible progress',
      description: 'Two-week sprints with TestFlight and beta builds early, so feedback starts before launch.',
    },
    {
      number: 4,
      title: 'Launch',
      subtitle: 'Supported',
      description: 'Store submission, help with review notes when they come, and monitoring once you are live.',
    },
  ];

  return (
    <>
      <StructuredData data={serviceSchema} />
      <Header />
      <main id="main" tabIndex={-1} className="pt-16">
        <ServiceHero
          title="Mobile apps for field teams and customers"
          description="Field tools and customer apps for iOS, Android, and the web, built to load fast and stay in use after launch week."
          image="/service-mobile.jpg"
          imageAlt="Hands holding a young plant and a phone in a field"
        />

        <Section background="gray" paddingY="lg">
          <div className="max-w-5xl">
            <h2 className="section-headline mb-6">
              Which platform makes sense for you?
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="border-t border-[var(--ink-hairline)] pt-5">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Cross-platform</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  One codebase gives you both an iOS and an Android app.
                </p>
                <div>
                  <div className="text-secondary-700 font-medium mb-1">Best for:</div>
                  <ul className="text-gray-600 space-y-1">
                    <li className="ml-5 list-disc marker:text-secondary-600">Standard app functionality</li>
                    <li className="ml-5 list-disc marker:text-secondary-600">Most business use cases</li>
                    <li className="ml-5 list-disc marker:text-secondary-600">Getting to market quickly</li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-[var(--ink-hairline)] pt-5">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Progressive Web App</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  A web app that behaves like a native one, without an App Store review or, for many users, an install.
                </p>
                <div>
                  <div className="text-secondary-700 font-medium mb-1">Best for:</div>
                  <ul className="text-gray-600 space-y-1">
                    <li className="ml-5 list-disc marker:text-secondary-600">Content-heavy apps</li>
                    <li className="ml-5 list-disc marker:text-secondary-600">Frequent updates</li>
                    <li className="ml-5 list-disc marker:text-secondary-600">When search visibility matters</li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-[var(--ink-hairline)] pt-5">
                <h3 className="mb-2 font-display text-2xl leading-tight text-[var(--ink)]">Native apps</h3>
                <p className="leading-relaxed text-[var(--ink-muted)] mb-4">
                  Separate iOS and Android codebases when you need the deepest hardware access or the tightest performance.
                </p>
                <div>
                  <div className="text-secondary-700 font-medium mb-1">Best for:</div>
                  <ul className="text-gray-600 space-y-1">
                    <li className="ml-5 list-disc marker:text-secondary-600">Complex animations</li>
                    <li className="ml-5 list-disc marker:text-secondary-600">Deep hardware integration</li>
                    <li className="ml-5 list-disc marker:text-secondary-600">Performance-critical apps</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <ServiceDetails {...serviceDetails} />
        <ProcessSection steps={processSteps} />

        <Section background="white" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Engagement models</h2>
            <div className="border-t border-[var(--ink-hairline)] pt-6">
              <div className="mb-6">
                <div className="mb-1 font-display text-2xl text-[var(--ink)]">No minimum price</div>
                <div className="text-gray-600">Scoped to what you need and what you can spend.</div>
              </div>
              <div className="space-y-4 text-gray-700">
                <p>
                  We can phase larger work into smaller commitments. We have no subsidy to offer right now. If an outside programme looks like a fit for your project, we will point you to it.
                </p>
                <p>
                  The first decision is cross-platform, PWA, or native. We help you choose based on your users and constraints, even when another option would be easier for us.
                </p>
                <p className="text-[0.95rem] text-[var(--ink-muted)] pt-4 border-t border-gray-200">
                  Book a consultation. We reply within 24 hours, and the first conversation has no fee.
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section background="gray" paddingY="lg">
          <div className="max-w-3xl">
            <h2 className="section-headline mb-6">Features we can build</h2>
            <div>
              <div className="grid md:grid-cols-2 gap-4 leading-relaxed text-[var(--ink-muted)]">
                <div className="flex items-start gap-2">
                  <span className="text-secondary-600">✓</span>
                  <span>User authentication (email, social, biometric)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary-600">✓</span>
                  <span>Push notifications and in-app messaging</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary-600">✓</span>
                  <span>Payment processing (Stripe, Apple Pay, etc.)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary-600">✓</span>
                  <span>Real-time data sync and offline mode</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary-600">✓</span>
                  <span>Camera, location, and sensor access</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary-600">✓</span>
                  <span>Social sharing and deep linking</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary-600">✓</span>
                  <span>Analytics and crash reporting</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary-600">✓</span>
                  <span>Admin dashboards and content management</span>
                </div>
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
