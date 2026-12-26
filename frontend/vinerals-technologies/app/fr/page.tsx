import type { Metadata } from 'next';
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
import { frenchMetadata } from '@/lib/french-metadata';

export const metadata: Metadata = frenchMetadata(
  '/',
  'Logiciels sur mesure et IA pour les PME',
  'Coopérative montréalaise qui bâtit des logiciels sur mesure et des solutions d’IA pour les PME. Le code vous appartient une fois payé.'
);

export default function FrenchHome() {
  return (
    <>
      <StructuredData data={organizationSchema} />
      <StructuredData data={localBusinessSchema} />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Services />
        <MorphinkPromo locale="fr" />
        <BlueprintPromo />
        <IndustriesGrid />
        <BuildOrSubscribe locale="fr" />
        <WhyUs />
      </main>
      <Footer />
    </>
  );
}
