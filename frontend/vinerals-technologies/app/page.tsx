import type { Metadata } from 'next';
import { languageAlternates } from '@/lib/i18n';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import BuildOrSubscribe from '@/components/sections/BuildOrSubscribe';
import Services from '@/components/sections/Services';
import IndustriesGrid from '@/components/sections/IndustriesGrid';
import MorphinkPromo from '@/components/sections/MorphinkPromo';
import BlueprintPromo from '@/components/sections/BlueprintPromo';
import WhyUs from '@/components/sections/WhyUs';
import StructuredData, { organizationSchema, localBusinessSchema } from '@/components/shared/StructuredData';

export const metadata: Metadata = { alternates: languageAlternates('en', '/') };

export default function Home() {
  return (
    <>
      <StructuredData data={organizationSchema} />
      <StructuredData data={localBusinessSchema} />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services />
        <MorphinkPromo locale="en" />
        <BlueprintPromo />
        <IndustriesGrid />
        <BuildOrSubscribe locale="en" />
        <WhyUs />
      </main>
      <Footer />
    </>
  );
}
