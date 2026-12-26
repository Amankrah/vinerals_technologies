import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Logo concepts (internal)',
  description: 'Internal reference for the Vinerals logo and the concepts we set aside. Not for public indexing.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function DesignLogoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
